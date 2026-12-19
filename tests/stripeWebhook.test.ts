import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import {
  BoundedRateLimiter,
  FileIdempotencyStore,
  buildStripeSignatureHeader,
  computeStripeSignatureHex,
  handleStripeWebhook,
  parseStripeSignatureHeader,
  verifyStripeHmacSignatures,
} from '../api/stripe-webhook.ts';

const SECRET_CURRENT = 'whsec_test_current_secret_2026';
const SECRET_OLD = 'whsec_test_previous_secret_2026';
const FIXED_NOW_MS = Date.UTC(2026, 11, 19, 12, 0, 0);
const FIXED_TS_SEC = Math.floor(FIXED_NOW_MS / 1000);

function makeEventPayload(overrides: Record<string, unknown> = {}): string {
  return JSON.stringify({
    id: 'evt_1234567890abcdef',
    type: 'checkout.session.completed',
    data: {
      object: {
        id: 'cs_test_123',
        amount_total: 2900,
        currency: 'eur',
        payment_status: 'paid',
      },
    },
    ...overrides,
  });
}

async function withTempStorePath(fn: (storePath: string) => Promise<void>): Promise<void> {
  const dir = await mkdtemp(join(tmpdir(), 'conformkit-stripe-webhook-'));
  try {
    await fn(join(dir, 'events.json'));
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

test('Stripe-Signature parsing and HMAC-SHA256 verification support rotation and reject bad hex', () => {
  const body = makeEventPayload();
  const singleHeader = buildStripeSignatureHeader(FIXED_TS_SEC, body, SECRET_CURRENT);
  const parsed = parseStripeSignatureHeader(singleHeader);
  assert.equal(parsed.timestampSeconds, FIXED_TS_SEC);
  assert.equal(parsed.hasValidTimestamp, true);
  assert.equal(parsed.signatures.length, 1);
  assert.equal(verifyStripeHmacSignatures(parsed.timestampRaw!, body, parsed.signatures, SECRET_CURRENT), true);

  // Rotation de secrets : plusieurs v1=... dans l'en-tête
  const rotatedHeader = buildStripeSignatureHeader(FIXED_TS_SEC, body, [SECRET_OLD, SECRET_CURRENT]);
  const rotated = parseStripeSignatureHeader(rotatedHeader);
  assert.equal(rotated.signatures.length, 2);
  assert.equal(verifyStripeHmacSignatures(rotated.timestampRaw!, body, rotated.signatures, SECRET_CURRENT), true);
  assert.equal(verifyStripeHmacSignatures(rotated.timestampRaw!, body, rotated.signatures, 'whsec_wrong'), false);

  // Rejet hex invalide / mauvaise longueur
  assert.equal(verifyStripeHmacSignatures(String(FIXED_TS_SEC), body, ['short'], SECRET_CURRENT), false);
  assert.equal(verifyStripeHmacSignatures(String(FIXED_TS_SEC), body, ['z'.repeat(64)], SECRET_CURRENT), false);
  assert.equal(verifyStripeHmacSignatures(String(FIXED_TS_SEC), body, ['0'.repeat(62)], SECRET_CURRENT), false);
  assert.equal(verifyStripeHmacSignatures(String(FIXED_TS_SEC), body, ['0'.repeat(64)], SECRET_CURRENT), false);
});

test('handleStripeWebhook rejects invalid signature, tampered body and bad-length hex with 401', async () => {
  await withTempStorePath(async (storePath) => {
    const store = new FileIdempotencyStore({ filePath: storePath });
    const limiter = new BoundedRateLimiter(20, 60_000);
    const body = makeEventPayload();
    const validHeader = buildStripeSignatureHeader(FIXED_TS_SEC, body, SECRET_CURRENT);

    // Corps altéré après signature
    const tamperedRes = await handleStripeWebhook(
      {
        method: 'POST',
        rawBody: body.replace('2900', '100'),
        headers: { 'stripe-signature': validHeader },
        clientIp: '127.0.0.1',
      },
      { secret: SECRET_CURRENT, nowMs: () => FIXED_NOW_MS, idempotencyStore: store, rateLimiter: limiter },
    );
    assert.equal(tamperedRes.status, 401);
    assert.equal(tamperedRes.body.code, 'INVALID_SIGNATURE');

    // Signature mauvaise longueur
    const shortRes = await handleStripeWebhook(
      {
        method: 'POST',
        rawBody: body,
        headers: { 'stripe-signature': `t=${FIXED_TS_SEC},v1=deadbeef` },
        clientIp: '127.0.0.1',
      },
      { secret: SECRET_CURRENT, nowMs: () => FIXED_NOW_MS, idempotencyStore: store, rateLimiter: limiter },
    );
    assert.equal(shortRes.status, 401);
    assert.equal(shortRes.body.code, 'INVALID_SIGNATURE');

    // En-tête manquant
    const missingRes = await handleStripeWebhook(
      {
        method: 'POST',
        rawBody: body,
        headers: {},
        clientIp: '127.0.0.1',
      },
      { secret: SECRET_CURRENT, nowMs: () => FIXED_NOW_MS, idempotencyStore: store, rateLimiter: limiter },
    );
    assert.equal(missingRes.status, 401);
  });
});

test('handleStripeWebhook enforces mandatory anti-replay (±300s) with 400', async () => {
  await withTempStorePath(async (storePath) => {
    const store = new FileIdempotencyStore({ filePath: storePath });
    const limiter = new BoundedRateLimiter(20, 60_000);
    const body = makeEventPayload();

    // Timestamp manquant
    const noTs = await handleStripeWebhook(
      {
        rawBody: body,
        headers: { 'stripe-signature': `v1=${computeStripeSignatureHex(FIXED_TS_SEC, body, SECRET_CURRENT)}` },
        clientIp: '127.0.0.2',
      },
      { secret: SECRET_CURRENT, nowMs: () => FIXED_NOW_MS, idempotencyStore: store, rateLimiter: limiter },
    );
    assert.equal(noTs.status, 400);
    assert.equal(noTs.body.code, 'MISSING_TIMESTAMP');

    // Timestamp invalide
    const badTs = await handleStripeWebhook(
      {
        rawBody: body,
        headers: { 'stripe-signature': `t=not-a-number,v1=${'a'.repeat(64)}` },
        clientIp: '127.0.0.2',
      },
      { secret: SECRET_CURRENT, nowMs: () => FIXED_NOW_MS, idempotencyStore: store, rateLimiter: limiter },
    );
    assert.equal(badTs.status, 400);
    assert.equal(badTs.body.code, 'INVALID_TIMESTAMP');

    // Timestamp expiré (-301 s)
    const oldTs = FIXED_TS_SEC - 301;
    const expired = await handleStripeWebhook(
      {
        rawBody: body,
        headers: { 'stripe-signature': buildStripeSignatureHeader(oldTs, body, SECRET_CURRENT) },
        clientIp: '127.0.0.2',
      },
      { secret: SECRET_CURRENT, nowMs: () => FIXED_NOW_MS, idempotencyStore: store, rateLimiter: limiter },
    );
    assert.equal(expired.status, 400);
    assert.equal(expired.body.code, 'REPLAY_DETECTED');

    // Timestamp trop futur (+301 s)
    const futureTs = FIXED_TS_SEC + 301;
    const future = await handleStripeWebhook(
      {
        rawBody: body,
        headers: { 'stripe-signature': buildStripeSignatureHeader(futureTs, body, SECRET_CURRENT) },
        clientIp: '127.0.0.2',
      },
      { secret: SECRET_CURRENT, nowMs: () => FIXED_NOW_MS, idempotencyStore: store, rateLimiter: limiter },
    );
    assert.equal(future.status, 400);
    assert.equal(future.body.code, 'REPLAY_DETECTED');
  });
});

test('handleStripeWebhook enforces method (405), payload limit (413), JSON and schema validation (400)', async () => {
  await withTempStorePath(async (storePath) => {
    const store = new FileIdempotencyStore({ filePath: storePath });
    const limiter = new BoundedRateLimiter(20, 60_000);
    const body = makeEventPayload();

    const getRes = await handleStripeWebhook(
      {
        method: 'GET',
        rawBody: body,
        headers: { 'stripe-signature': buildStripeSignatureHeader(FIXED_TS_SEC, body, SECRET_CURRENT) },
        clientIp: '127.0.0.3',
      },
      { secret: SECRET_CURRENT, nowMs: () => FIXED_NOW_MS, idempotencyStore: store, rateLimiter: limiter },
    );
    assert.equal(getRes.status, 405);
    assert.equal(getRes.body.code, 'METHOD_NOT_ALLOWED');

    const tooLargeBody = makeEventPayload({ padding: 'x'.repeat(2048) });
    const largeRes = await handleStripeWebhook(
      {
        method: 'POST',
        rawBody: tooLargeBody,
        headers: { 'stripe-signature': buildStripeSignatureHeader(FIXED_TS_SEC, tooLargeBody, SECRET_CURRENT) },
        clientIp: '127.0.0.3',
      },
      {
        secret: SECRET_CURRENT,
        nowMs: () => FIXED_NOW_MS,
        maxPayloadBytes: 512,
        idempotencyStore: store,
        rateLimiter: limiter,
      },
    );
    assert.equal(largeRes.status, 413);
    assert.equal(largeRes.body.code, 'PAYLOAD_TOO_LARGE');

    const badJson = '{invalid-json';
    const jsonRes = await handleStripeWebhook(
      {
        method: 'POST',
        rawBody: badJson,
        headers: { 'stripe-signature': buildStripeSignatureHeader(FIXED_TS_SEC, badJson, SECRET_CURRENT) },
        clientIp: '127.0.0.3',
      },
      { secret: SECRET_CURRENT, nowMs: () => FIXED_NOW_MS, idempotencyStore: store, rateLimiter: limiter },
    );
    assert.equal(jsonRes.status, 400);
    assert.equal(jsonRes.body.code, 'INVALID_JSON');

    const badSchemaBody = JSON.stringify({ id: 'not_evt_123', type: 'checkout.session.completed', data: { object: {} } });
    const schemaRes = await handleStripeWebhook(
      {
        method: 'POST',
        rawBody: badSchemaBody,
        headers: { 'stripe-signature': buildStripeSignatureHeader(FIXED_TS_SEC, badSchemaBody, SECRET_CURRENT) },
        clientIp: '127.0.0.3',
      },
      { secret: SECRET_CURRENT, nowMs: () => FIXED_NOW_MS, idempotencyStore: store, rateLimiter: limiter },
    );
    assert.equal(schemaRes.status, 400);
    assert.equal(schemaRes.body.code, 'INVALID_SCHEMA');
  });
});

test('FileIdempotencyStore persists across two distinct instances and handles TTL purge', async () => {
  await withTempStorePath(async (storePath) => {
    const limiter = new BoundedRateLimiter(20, 60_000);
    const body = makeEventPayload({ id: 'evt_persist_001' });
    const header = buildStripeSignatureHeader(FIXED_TS_SEC, body, [SECRET_OLD, SECRET_CURRENT]);
    let processedCount = 0;

    // Instance 1 traite et persiste sur disque
    const store1 = new FileIdempotencyStore({ filePath: storePath, ttlMs: 10_000 });
    const first = await handleStripeWebhook(
      { method: 'POST', rawBody: body, headers: { 'stripe-signature': header }, clientIp: '10.0.0.1' },
      {
        secret: SECRET_CURRENT,
        nowMs: () => FIXED_NOW_MS,
        idempotencyStore: store1,
        rateLimiter: limiter,
        onVerifiedEvent: () => {
          processedCount += 1;
        },
      },
    );
    assert.equal(first.status, 200);
    assert.equal(first.body.duplicate, false);
    assert.equal(processedCount, 1);

    // Instance 2 (totalement distincte) doit retrouver l'événement déjà traité sur disque
    const store2 = new FileIdempotencyStore({ filePath: storePath, ttlMs: 10_000 });
    assert.equal(await store2.has('evt_persist_001', FIXED_NOW_MS + 1000), true);
    const duplicate = await handleStripeWebhook(
      { method: 'POST', rawBody: body, headers: { 'stripe-signature': header }, clientIp: '10.0.0.1' },
      {
        secret: SECRET_CURRENT,
        nowMs: () => FIXED_NOW_MS,
        idempotencyStore: store2,
        rateLimiter: limiter,
        onVerifiedEvent: () => {
          processedCount += 1;
        },
      },
    );
    assert.equal(duplicate.status, 200);
    assert.equal(duplicate.body.duplicate, true);
    assert.equal(duplicate.body.code, 'DUPLICATE_IGNORED');
    assert.equal(processedCount, 1);

    // Après expiration TTL, l'événement n'est plus considéré comme déjà vu
    assert.equal(await store2.has('evt_persist_001', FIXED_NOW_MS + 10_001), false);
  });
});

test('handleStripeWebhook does NOT mark event when onVerifiedEvent throws (500) so retry succeeds (200)', async () => {
  await withTempStorePath(async (storePath) => {
    const store = new FileIdempotencyStore({ filePath: storePath });
    const limiter = new BoundedRateLimiter(20, 60_000);
    const body = makeEventPayload({ id: 'evt_retry_001' });
    const header = buildStripeSignatureHeader(FIXED_TS_SEC, body, SECRET_CURRENT);

    let attempts = 0;
    const failingRes = await handleStripeWebhook(
      { method: 'POST', rawBody: body, headers: { 'stripe-signature': header }, clientIp: '10.0.0.2' },
      {
        secret: SECRET_CURRENT,
        nowMs: () => FIXED_NOW_MS,
        idempotencyStore: store,
        rateLimiter: limiter,
        onVerifiedEvent: () => {
          attempts += 1;
          throw new Error(`secret-leak-check-${SECRET_CURRENT}`);
        },
      },
    );
    assert.equal(failingRes.status, 500);
    assert.equal(failingRes.body.code, 'HANDLER_ERROR');
    assert.equal(failingRes.body.message.includes(SECRET_CURRENT), false);
    assert.equal(await store.has('evt_retry_001', FIXED_NOW_MS), false);

    // Retry suivant réussit et marque l'événement
    const retryRes = await handleStripeWebhook(
      { method: 'POST', rawBody: body, headers: { 'stripe-signature': header }, clientIp: '10.0.0.2' },
      {
        secret: SECRET_CURRENT,
        nowMs: () => FIXED_NOW_MS,
        idempotencyStore: store,
        rateLimiter: limiter,
        onVerifiedEvent: () => {
          attempts += 1;
        },
      },
    );
    assert.equal(retryRes.status, 200);
    assert.equal(retryRes.body.duplicate, false);
    assert.equal(attempts, 2);
    assert.equal(await store.has('evt_retry_001', FIXED_NOW_MS), true);
  });
});

test('handleStripeWebhook enforces bounded rate limiting (429)', async () => {
  await withTempStorePath(async (storePath) => {
    const store = new FileIdempotencyStore({ filePath: storePath });
    const limiter = new BoundedRateLimiter(1, 60_000);
    const body = makeEventPayload({ id: 'evt_ratelimit_1' });
    const header = buildStripeSignatureHeader(FIXED_TS_SEC, body, SECRET_CURRENT);

    const r1 = await handleStripeWebhook(
      { method: 'POST', rawBody: body, headers: { 'stripe-signature': header }, clientIp: '198.51.100.7' },
      { secret: SECRET_CURRENT, nowMs: () => FIXED_NOW_MS, idempotencyStore: store, rateLimiter: limiter },
    );
    const r2 = await handleStripeWebhook(
      { method: 'POST', rawBody: body, headers: { 'stripe-signature': header }, clientIp: '198.51.100.7' },
      { secret: SECRET_CURRENT, nowMs: () => FIXED_NOW_MS, idempotencyStore: store, rateLimiter: limiter },
    );
    assert.equal(r1.status, 200);
    assert.equal(r2.status, 429);
    assert.equal(r2.body.code, 'RATE_LIMITED');
  });
});
