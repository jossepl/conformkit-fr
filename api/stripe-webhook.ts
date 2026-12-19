import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { mkdir, readFile, rename, unlink, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';

/**
 * Handler webhook Stripe sécurisé (Node.js 22.18+ / 26 — syntaxe TypeScript erasable only).
 *
 * Fonctionnalités de sécurité :
 * - Vérification de méthode HTTP optionnelle (405 si fournie et !== POST)
 * - Limite stricte de taille du corps brut (413)
 * - Rate-limiter borné en mémoire (429)
 * - Parsing strict de l'en-tête `Stripe-Signature` (`t=<unix_sec>,v1=<hex>[,v1=<hex2>]`)
 *   avec support natif de la rotation de secrets
 * - Vérification HMAC-SHA256 sur `${t}.${rawBody}` en temps constant (`timingSafeEqual`)
 * - Anti-replay obligatoire (±300 s par défaut ; 400 si `t` absent, invalide, expiré ou futur)
 * - Validation stricte du schéma Stripe Event (`id` commençant par `evt_`, `type` non vide, `data.object` objet)
 * - Idempotence persistante réelle (`PersistentIdempotencyStore` + `FileIdempotencyStore` atomique)
 *   enregistrée UNIQUEMENT APRÈS succès de `onVerifiedEvent` (500 sans marquage si échec, retry sûr).
 *
 * Aucune fuite de secret, de payload brut ou de stack trace dans les réponses HTTP.
 */

const HEX_SHA256_RE = /^[0-9a-f]{64}$/i;
const UNIX_SEC_RE = /^\d+$/;

export const DEFAULT_MAX_REPLAY_AGE_SECONDS = 300;
export const DEFAULT_MAX_PAYLOAD_BYTES = 1_048_576; // 1 Mio
export const DEFAULT_MAX_STORE_ENTRIES = 10_000;
export const DEFAULT_IDEMPOTENCY_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 jours
export const DEFAULT_RATE_LIMIT_MAX = 60;
export const DEFAULT_RATE_LIMIT_WINDOW_MS = 60_000;
const DEFAULT_RATE_LIMIT_MAX_CLIENTS = 1000;
const RENAME_MAX_ATTEMPTS = 5;

export interface StripeEvent {
  id: string;
  object?: string;
  type: string;
  api_version?: string | null;
  created?: number;
  livemode?: boolean;
  data: {
    object: Record<string, unknown>;
    previous_attributes?: Record<string, unknown>;
  };
  [key: string]: unknown;
}

export interface ParsedStripeSignature {
  timestampRaw: string | null;
  timestampSeconds: number | null;
  signatures: string[];
  hasTimestampParam: boolean;
  hasValidTimestamp: boolean;
}

/**
 * Interface d'idempotence persistante compatible avec :
 * - Fichier JSON atomique local (`FileIdempotencyStore`) pour déploiement Node mono-instance
 * - Cloudflare KV / D1 / Redis / Postgres en déploiement serverless multi-instance
 */
export interface PersistentIdempotencyStore {
  has(eventId: string, nowMs?: number): boolean | Promise<boolean>;
  markProcessed(eventId: string, processedAtMs?: number): void | Promise<void>;
}

interface PersistedStoreSnapshot {
  version: 1;
  entries: Record<string, number>;
}

export interface FileIdempotencyStoreOptions {
  filePath: string;
  ttlMs?: number;
  maxEntries?: number;
}

function isRetryableRenameError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const code = (err as { code?: unknown }).code;
  return code === 'EPERM' || code === 'EBUSY' || code === 'EACCES';
}

function sleepMs(ms: number): Promise<void> {
  return new Promise((res) => {
    setTimeout(res, ms);
  });
}

/**
 * Store d'idempotence persistant sur disque avec :
 * - Purge TTL des événements expirés
 * - Plafond strict `maxEntries` (éviction des plus anciens)
 * - Sérialisation des écritures concurrentes au sein du processus
 * - Écriture atomique crash-safe (fichier temporaire unique dans le même dossier + `rename`)
 * - Fallback retry court sous Windows si `EPERM` / `EBUSY` / `EACCES` transitoire
 *
 * Limite d'architecture : destiné aux déploiements Node mono-instance avec système de fichiers
 * persistant. En environnement serverless multi-instance (Cloudflare Workers/Pages Functions),
 * implémentez `PersistentIdempotencyStore` avec D1 (contrainte UNIQUE) ou KV/Redis.
 */
export class FileIdempotencyStore implements PersistentIdempotencyStore {
  readonly filePath: string;
  private readonly ttlMs: number;
  private readonly maxEntries: number;
  private writeChain: Promise<void> = Promise.resolve();

  constructor(options: FileIdempotencyStoreOptions) {
    this.filePath = resolve(options.filePath);
    this.ttlMs = Math.max(1_000, options.ttlMs ?? DEFAULT_IDEMPOTENCY_TTL_MS);
    this.maxEntries = Math.max(10, options.maxEntries ?? DEFAULT_MAX_STORE_ENTRIES);
  }

  private async readEntries(): Promise<Record<string, number>> {
    try {
      const content = await readFile(this.filePath, 'utf8');
      const parsed = JSON.parse(content) as Partial<PersistedStoreSnapshot>;
      if (!parsed || typeof parsed !== 'object' || parsed.version !== 1 || !parsed.entries || typeof parsed.entries !== 'object' || Array.isArray(parsed.entries)) {
        throw new Error('Format du store d’idempotence invalide.');
      }
      const clean: Record<string, number> = {};
      for (const [k, v] of Object.entries(parsed.entries)) {
        if (typeof v === 'number' && Number.isFinite(v) && v > 0) {
          clean[k] = v;
        }
      }
      return clean;
    } catch (err) {
      if (err && typeof err === 'object' && (err as { code?: unknown }).code === 'ENOENT') {
        return {};
      }
      throw err;
    }
  }

  private pruneEntries(entries: Record<string, number>, nowMs: number): Record<string, number> {
    const alive: Array<[string, number]> = [];
    for (const [eventId, ts] of Object.entries(entries)) {
      if (nowMs - ts <= this.ttlMs) {
        alive.push([eventId, ts]);
      }
    }
    alive.sort((a, b) => a[1] - b[1]);
    const bounded = alive.length > this.maxEntries ? alive.slice(alive.length - this.maxEntries) : alive;
    const result: Record<string, number> = {};
    for (const [eventId, ts] of bounded) {
      result[eventId] = ts;
    }
    return result;
  }

  private async writeSnapshotAtomically(entries: Record<string, number>): Promise<void> {
    const dir = dirname(this.filePath);
    await mkdir(dir, { recursive: true });
    const tmpPath = `${this.filePath}.${process.pid}.${randomBytes(8).toString('hex')}.tmp`;
    const payload: PersistedStoreSnapshot = {
      version: 1,
      entries,
    };
    const serialized = JSON.stringify(payload);
    let renamed = false;
    try {
      await writeFile(tmpPath, serialized, 'utf8');
      for (let attempt = 1; attempt <= RENAME_MAX_ATTEMPTS; attempt += 1) {
        try {
          await rename(tmpPath, this.filePath);
          renamed = true;
          break;
        } catch (err) {
          if (attempt < RENAME_MAX_ATTEMPTS && isRetryableRenameError(err)) {
            await sleepMs(15 * attempt);
            continue;
          }
          throw err;
        }
      }
    } finally {
      if (!renamed) {
        try {
          await unlink(tmpPath);
        } catch {
          // Nettoyage best-effort du fichier temporaire orphelin.
        }
      }
    }
  }

  async has(eventId: string, nowMs = Date.now()): Promise<boolean> {
    await this.writeChain;
    const entries = await this.readEntries();
    const ts = entries[eventId];
    if (ts === undefined) {
      return false;
    }
    return nowMs - ts <= this.ttlMs;
  }

  async markProcessed(eventId: string, processedAtMs = Date.now()): Promise<void> {
    const run = async (): Promise<void> => {
      const current = await this.readEntries();
      const pruned = this.pruneEntries(current, processedAtMs);
      pruned[eventId] = processedAtMs;
      const bounded = this.pruneEntries(pruned, processedAtMs);
      await this.writeSnapshotAtomically(bounded);
    };

    const next = this.writeChain.then(run, run);
    this.writeChain = next.catch(() => {
      // Empêche qu'un rejet isolé ne bloque définitivement la file d'écriture suivante.
    });
    return next;
  }
}

export interface RateLimitEntry {
  count: number;
  windowStart: number;
}

export class BoundedRateLimiter {
  private readonly maxRequests: number;
  private readonly windowMs: number;
  private readonly maxClients: number;
  private readonly buckets: Map<string, RateLimitEntry>;

  constructor(
    maxRequests = DEFAULT_RATE_LIMIT_MAX,
    windowMs = DEFAULT_RATE_LIMIT_WINDOW_MS,
    maxClients = DEFAULT_RATE_LIMIT_MAX_CLIENTS,
  ) {
    this.maxRequests = Math.max(1, maxRequests);
    this.windowMs = Math.max(1000, windowMs);
    this.maxClients = Math.max(10, maxClients);
    this.buckets = new Map<string, RateLimitEntry>();
  }

  allow(clientKey: string, nowMs = Date.now()): boolean {
    const existing = this.buckets.get(clientKey);
    if (!existing || nowMs - existing.windowStart >= this.windowMs) {
      if (this.buckets.size >= this.maxClients) {
        const oldestKey = this.buckets.keys().next().value;
        if (oldestKey !== undefined) {
          this.buckets.delete(oldestKey);
        }
      }
      this.buckets.set(clientKey, { count: 1, windowStart: nowMs });
      return true;
    }
    if (existing.count >= this.maxRequests) {
      return false;
    }
    existing.count += 1;
    return true;
  }
}

export interface StripeWebhookRequest {
  method?: string;
  rawBody: string | Buffer;
  headers: Readonly<Record<string, string | undefined>>;
  clientIp?: string;
}

export interface StripeWebhookResponse {
  status: number;
  body: {
    ok: boolean;
    code: string;
    message: string;
    duplicate?: boolean;
    eventId?: string;
    eventType?: string;
  };
}

export interface StripeWebhookHandlerOptions {
  secret: string;
  nowMs?: () => number;
  maxReplayAgeSeconds?: number;
  maxPayloadBytes?: number;
  idempotencyStore?: PersistentIdempotencyStore;
  rateLimiter?: BoundedRateLimiter;
  onVerifiedEvent?: (event: StripeEvent) => void | Promise<void>;
}

function getHeader(headers: Readonly<Record<string, string | undefined>>, name: string): string | undefined {
  const target = name.toLowerCase();
  for (const [k, v] of Object.entries(headers)) {
    if (k.toLowerCase() === target) {
      return v;
    }
  }
  return undefined;
}

function toRawBuffer(rawBody: string | Buffer): Buffer {
  return Buffer.isBuffer(rawBody) ? rawBody : Buffer.from(rawBody, 'utf8');
}

export function computeStripeSignatureHex(
  timestampSeconds: number | string,
  rawBody: string | Buffer,
  secret: string,
): string {
  const prefix = Buffer.from(`${String(timestampSeconds)}.`, 'utf8');
  const bodyBuf = toRawBuffer(rawBody);
  return createHmac('sha256', secret).update(prefix).update(bodyBuf).digest('hex');
}

export function buildStripeSignatureHeader(
  timestampSeconds: number,
  rawBody: string | Buffer,
  secrets: string | readonly string[],
): string {
  const list = Array.isArray(secrets) ? secrets : [secrets];
  const parts = [`t=${Math.floor(timestampSeconds)}`];
  for (const secret of list) {
    parts.push(`v1=${computeStripeSignatureHex(Math.floor(timestampSeconds), rawBody, secret)}`);
  }
  return parts.join(',');
}

export function parseStripeSignatureHeader(header: string | undefined): ParsedStripeSignature {
  const empty: ParsedStripeSignature = {
    timestampRaw: null,
    timestampSeconds: null,
    signatures: [],
    hasTimestampParam: false,
    hasValidTimestamp: false,
  };
  if (!header || typeof header !== 'string') {
    return empty;
  }

  let timestampRaw: string | null = null;
  let hasTimestampParam = false;
  const signatures: string[] = [];

  for (const rawPart of header.split(',')) {
    const part = rawPart.trim();
    if (!part) continue;
    const eqIndex = part.indexOf('=');
    if (eqIndex <= 0) continue;
    const key = part.slice(0, eqIndex).trim();
    const val = part.slice(eqIndex + 1).trim();

    if (key === 't') {
      hasTimestampParam = true;
      if (timestampRaw === null) {
        timestampRaw = val;
      }
    } else if (key === 'v1' && val.length > 0) {
      signatures.push(val);
    }
  }

  let timestampSeconds: number | null = null;
  let hasValidTimestamp = false;
  if (timestampRaw !== null && UNIX_SEC_RE.test(timestampRaw)) {
    const parsed = Number(timestampRaw);
    if (Number.isSafeInteger(parsed) && parsed > 0) {
      timestampSeconds = parsed;
      hasValidTimestamp = true;
    }
  }

  return {
    timestampRaw,
    timestampSeconds,
    signatures,
    hasTimestampParam,
    hasValidTimestamp,
  };
}

export function verifyStripeHmacSignatures(
  timestampRaw: string,
  rawBody: string | Buffer,
  signatures: readonly string[],
  secret: string,
): boolean {
  if (!secret || signatures.length === 0) {
    return false;
  }
  const expectedHex = computeStripeSignatureHex(timestampRaw, rawBody, secret);
  const expectedBuf = Buffer.from(expectedHex, 'hex');
  let matched = false;

  for (const candidate of signatures) {
    const normalized = candidate.trim();
    if (!HEX_SHA256_RE.test(normalized)) {
      continue;
    }
    const actualBuf = Buffer.from(normalized.toLowerCase(), 'hex');
    if (actualBuf.length !== expectedBuf.length) {
      continue;
    }
    if (timingSafeEqual(actualBuf, expectedBuf)) {
      matched = true;
    }
  }

  return matched;
}

export function isPlainObject(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

export function validateStripeEventSchema(value: unknown): value is StripeEvent {
  if (!isPlainObject(value)) {
    return false;
  }
  if (typeof value.id !== 'string' || !value.id.startsWith('evt_') || value.id.length <= 4) {
    return false;
  }
  if (typeof value.type !== 'string' || value.type.trim().length === 0) {
    return false;
  }
  if (!isPlainObject(value.data)) {
    return false;
  }
  if (!isPlainObject(value.data.object)) {
    return false;
  }
  return true;
}

const defaultRateLimiter = new BoundedRateLimiter();
let lazyDefaultStore: FileIdempotencyStore | null = null;

function getDefaultStore(): FileIdempotencyStore {
  if (!lazyDefaultStore) {
    lazyDefaultStore = new FileIdempotencyStore({
      filePath: resolve(process.cwd(), '.data', 'stripe-webhook-idempotency.json'),
    });
  }
  return lazyDefaultStore;
}

export async function handleStripeWebhook(
  req: StripeWebhookRequest,
  options: StripeWebhookHandlerOptions,
): Promise<StripeWebhookResponse> {
  const nowMs = options.nowMs ? options.nowMs() : Date.now();
  const maxReplayAgeSeconds = options.maxReplayAgeSeconds ?? DEFAULT_MAX_REPLAY_AGE_SECONDS;
  const maxPayloadBytes = options.maxPayloadBytes ?? DEFAULT_MAX_PAYLOAD_BYTES;
  const rateLimiter = options.rateLimiter ?? defaultRateLimiter;
  const clientKey = req.clientIp || getHeader(req.headers, 'x-forwarded-for') || 'unknown';

  if (req.method !== undefined && req.method.toUpperCase() !== 'POST') {
    return {
      status: 405,
      body: { ok: false, code: 'METHOD_NOT_ALLOWED', message: 'Seule la méthode HTTP POST est autorisée.' },
    };
  }

  if (!rateLimiter.allow(clientKey, nowMs)) {
    return {
      status: 429,
      body: { ok: false, code: 'RATE_LIMITED', message: 'Trop de requêtes webhook.' },
    };
  }

  if (!options.secret) {
    return {
      status: 500,
      body: { ok: false, code: 'MISCONFIGURED', message: 'Configuration webhook incomplète.' },
    };
  }

  const rawBuf = toRawBuffer(req.rawBody);
  if (rawBuf.byteLength > maxPayloadBytes) {
    return {
      status: 413,
      body: { ok: false, code: 'PAYLOAD_TOO_LARGE', message: 'Corps de requête webhook trop volumineux.' },
    };
  }

  const signatureHeader = getHeader(req.headers, 'stripe-signature');
  if (!signatureHeader) {
    return {
      status: 401,
      body: { ok: false, code: 'INVALID_SIGNATURE', message: 'En-tête Stripe-Signature manquant.' },
    };
  }

  const parsedSig = parseStripeSignatureHeader(signatureHeader);
  if (!parsedSig.hasTimestampParam || parsedSig.timestampRaw === null) {
    return {
      status: 400,
      body: { ok: false, code: 'MISSING_TIMESTAMP', message: 'Horodatage (t) absent de Stripe-Signature.' },
    };
  }

  if (!parsedSig.hasValidTimestamp || parsedSig.timestampSeconds === null) {
    return {
      status: 400,
      body: { ok: false, code: 'INVALID_TIMESTAMP', message: 'Horodatage (t) invalide dans Stripe-Signature.' },
    };
  }

  const nowSeconds = Math.floor(nowMs / 1000);
  const deltaSeconds = Math.abs(nowSeconds - parsedSig.timestampSeconds);
  if (deltaSeconds > maxReplayAgeSeconds) {
    return {
      status: 400,
      body: { ok: false, code: 'REPLAY_DETECTED', message: 'Webhook hors fenêtre anti-replay autorisée.' },
    };
  }

  if (!verifyStripeHmacSignatures(parsedSig.timestampRaw, rawBuf, parsedSig.signatures, options.secret)) {
    return {
      status: 401,
      body: { ok: false, code: 'INVALID_SIGNATURE', message: 'Signature Stripe-Signature invalide.' },
    };
  }

  let parsedPayload: unknown;
  try {
    parsedPayload = JSON.parse(rawBuf.toString('utf8'));
  } catch {
    return {
      status: 400,
      body: { ok: false, code: 'INVALID_JSON', message: 'Corps JSON invalide.' },
    };
  }

  if (!validateStripeEventSchema(parsedPayload)) {
    return {
      status: 400,
      body: { ok: false, code: 'INVALID_SCHEMA', message: 'Schéma d’événement Stripe non conforme.' },
    };
  }

  const store = options.idempotencyStore ?? getDefaultStore();
  let alreadyProcessed: boolean;
  try {
    alreadyProcessed = await store.has(parsedPayload.id, nowMs);
  } catch {
    return {
      status: 500,
      body: { ok: false, code: 'STORE_ERROR', message: 'Erreur interne de vérification d’idempotence.' },
    };
  }

  if (alreadyProcessed) {
    return {
      status: 200,
      body: {
        ok: true,
        code: 'DUPLICATE_IGNORED',
        message: 'Événement déjà traité (idempotence).',
        duplicate: true,
        eventId: parsedPayload.id,
        eventType: parsedPayload.type,
      },
    };
  }

  if (options.onVerifiedEvent) {
    try {
      await options.onVerifiedEvent(parsedPayload);
    } catch {
      // Règle de sûreté : NE PAS marquer l'événement comme traité afin que Stripe réessaie.
      return {
        status: 500,
        body: { ok: false, code: 'HANDLER_ERROR', message: 'Erreur interne lors du traitement de l’événement.' },
      };
    }
  }

  try {
    await store.markProcessed(parsedPayload.id, nowMs);
  } catch {
    return {
      status: 500,
      body: { ok: false, code: 'STORE_ERROR', message: 'Erreur interne d’enregistrement d’idempotence.' },
    };
  }

  return {
    status: 200,
    body: {
      ok: true,
      code: 'PROCESSED',
      message: 'Événement Stripe vérifié et traité.',
      duplicate: false,
      eventId: parsedPayload.id,
      eventType: parsedPayload.type,
    },
  };
}
