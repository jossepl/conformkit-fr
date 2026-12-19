import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const SLUG_RE = /^[a-z0-9-]+$/;

export function parseIsoDate(dateStr) {
  if (typeof dateStr !== 'string' || !ISO_DATE_RE.test(dateStr)) {
    return null;
  }
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) {
    return null;
  }
  return dt;
}

export function isHttpsUrl(value) {
  if (typeof value !== 'string') return false;
  try {
    const u = new URL(value);
    return u.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * Validation pure des règles JSON et de leur fraîcheur (testable unitairement).
 */
export function validateRulesPayload(rules, professions, nowDate = new Date()) {
  const errors = [];

  if (!rules || typeof rules !== 'object') {
    return { valid: false, errors: ['rules-fr.json doit être un objet JSON.'], ageDays: null };
  }

  for (const field of ['version', 'lastVerifiedDate', 'legalDisclaimer', 'privacyStatement']) {
    if (typeof rules[field] !== 'string' || !rules[field].trim()) {
      errors.push(`Champ obligatoire manquant ou vide dans rules-fr.json : ${field}`);
    }
  }

  if (typeof rules.maxAgeDays !== 'number' || !Number.isFinite(rules.maxAgeDays) || rules.maxAgeDays <= 0) {
    errors.push('maxAgeDays doit être un nombre strictement positif.');
  }

  const verifiedDate = parseIsoDate(rules.lastVerifiedDate);
  let ageDays = null;
  if (!verifiedDate) {
    errors.push(`lastVerifiedDate invalide (attendu AAAA-MM-JJ) : ${String(rules.lastVerifiedDate)}`);
  } else {
    const todayUtc = Date.UTC(nowDate.getUTCFullYear(), nowDate.getUTCMonth(), nowDate.getUTCDate());
    ageDays = Math.floor((todayUtc - verifiedDate.getTime()) / 86400000);
    if (typeof rules.maxAgeDays === 'number' && ageDays > rules.maxAgeDays) {
      errors.push(
        `Règles expirées : lastVerifiedDate (${rules.lastVerifiedDate}) a ${ageDays} jours (> maxAgeDays=${rules.maxAgeDays}). Revérifiez les textes officiels avant de publier.`,
      );
    }
  }

  if (!Array.isArray(rules.invoiceRules) || rules.invoiceRules.length < 5) {
    errors.push('invoiceRules doit contenir au moins 5 règles documentées.');
  } else {
    const seenIds = new Set();
    for (const rule of rules.invoiceRules) {
      if (!rule.id || seenIds.has(rule.id)) {
        errors.push(`ID de règle facture manquant ou dupliqué : ${String(rule.id)}`);
      }
      seenIds.add(rule.id);
      if (typeof rule.citation !== 'string' || !rule.citation.trim()) {
        errors.push(`Citation légale vide pour ${String(rule.id)}`);
      }
      if (!isHttpsUrl(rule.officialUrl)) {
        errors.push(`URL officielle invalide (https requis) pour ${String(rule.id)} : ${String(rule.officialUrl)}`);
      }
      if (typeof rule.title !== 'string' || !rule.title.trim()) {
        errors.push(`Titre vide pour ${String(rule.id)}`);
      }
    }
  }

  if (!Array.isArray(rules.siteRules) || rules.siteRules.length < 4) {
    errors.push('siteRules doit contenir au moins 4 règles LCEN/RGPD/Cookies/CGV.');
  } else {
    for (const rule of rules.siteRules) {
      if (typeof rule.citation !== 'string' || !rule.citation.trim()) {
        errors.push(`Citation légale vide pour ${String(rule.id)}`);
      }
      if (!isHttpsUrl(rule.officialUrl)) {
        errors.push(`URL officielle invalide pour ${String(rule.id)}`);
      }
    }
  }

  if (!rules.urssafPresets || !Array.isArray(rules.urssafPresets.activities) || rules.urssafPresets.activities.length < 3) {
    errors.push('urssafPresets.activities doit contenir au moins 3 catégories.');
  }

  if (!professions || !Array.isArray(professions.professions) || professions.professions.length < 8) {
    errors.push('professions.json doit contenir au moins 8 métiers distincts.');
  } else {
    const seenSlugs = new Set();
    const seenHeadlines = new Set();
    for (const p of professions.professions) {
      if (typeof p.slug !== 'string' || !SLUG_RE.test(p.slug) || seenSlugs.has(p.slug)) {
        errors.push(`Slug métier invalide ou dupliqué : ${String(p.slug)}`);
      }
      seenSlugs.add(p.slug);
      if (typeof p.headline !== 'string' || !p.headline.trim() || seenHeadlines.has(p.headline)) {
        errors.push(`Headline manquant ou dupliqué pour ${String(p.slug)}`);
      }
      seenHeadlines.add(p.headline);
      if (!Array.isArray(p.obligations) || p.obligations.length < 3) {
        errors.push(`Obligations insuffisantes pour ${String(p.slug)}`);
      }
      if (!Array.isArray(p.pitfalls) || p.pitfalls.length < 2) {
        errors.push(`Pièges insuffisants pour ${String(p.slug)}`);
      }
      if (!Array.isArray(p.faqs) || p.faqs.length < 2) {
        errors.push(`FAQ insuffisante pour ${String(p.slug)}`);
      }
      if (!p.example || typeof p.example.grossRevenue !== 'number') {
        errors.push(`Exemple chiffré manquant pour ${String(p.slug)}`);
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    ageDays,
  };
}

function runCli() {
  const __dirname = dirname(fileURLToPath(import.meta.url));
  const rootDir = resolve(__dirname, '..');
  const rulesPath = resolve(rootDir, 'data/rules-fr.json');
  const professionsPath = resolve(rootDir, 'data/professions.json');

  let rules;
  let professions;
  try {
    rules = JSON.parse(readFileSync(rulesPath, 'utf8'));
    professions = JSON.parse(readFileSync(professionsPath, 'utf8'));
  } catch (err) {
    console.error(`[validate-rules] Erreur de lecture JSON : ${err instanceof Error ? err.message : String(err)}`);
    process.exit(1);
  }

  const check = validateRulesPayload(rules, professions);
  if (!check.valid) {
    console.error(`[validate-rules] ÉCHEC (${check.errors.length} erreur(s)) :`);
    for (const msg of check.errors) {
      console.error(`  - ${msg}`);
    }
    process.exit(1);
  }

  console.log(
    `[validate-rules] OK — version=${rules.version}, lastVerifiedDate=${rules.lastVerifiedDate}, age=${check.ageDays}j/${rules.maxAgeDays}j, ${rules.invoiceRules.length} règles facture, ${rules.siteRules.length} règles site, ${professions.professions.length} métiers.`,
  );
}

const isDirectExecution = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirectExecution) {
  runCli();
}
