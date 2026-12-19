import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';
import { validateRulesPayload } from '../scripts/validate-rules.mjs';

const rules = JSON.parse(readFileSync(resolve('data/rules-fr.json'), 'utf8'));
const professions = JSON.parse(readFileSync(resolve('data/professions.json'), 'utf8'));

test('validateRulesPayload passes on current repository data', () => {
  const res = validateRulesPayload(rules, professions, new Date('2026-12-19T00:00:00Z'));
  assert.equal(res.valid, true, res.errors.join('\n'));
  assert.equal(res.ageDays, 0);
});

test('validateRulesPayload fails when lastVerifiedDate exceeds maxAgeDays', () => {
  const futureDate = new Date('2027-04-15T00:00:00Z'); // > 90 jours après 2026-12-19
  const res = validateRulesPayload(rules, professions, futureDate);
  assert.equal(res.valid, false);
  assert.ok(res.errors.some((e: string) => e.includes('Règles expirées')));
});

test('validateRulesPayload fails on missing citation or invalid date format', () => {
  const broken = structuredClone(rules);
  broken.lastVerifiedDate = '19/12/2026';
  broken.invoiceRules[0].citation = '';
  const res = validateRulesPayload(broken, professions, new Date('2026-12-19T00:00:00Z'));
  assert.equal(res.valid, false);
  assert.ok(res.errors.some((e: string) => e.includes('lastVerifiedDate invalide')));
  assert.ok(res.errors.some((e: string) => e.includes('Citation légale vide')));
});
