import assert from 'node:assert/strict';
import test from 'node:test';
import { isValidLuhn, validateInvoice } from '../src/engine/invoiceValidator.ts';
import type { InvoiceInput } from '../src/engine/types.ts';

function makeValidInvoice(): InvoiceInput {
  return {
    invoiceNumber: 'FAC-2026-0001',
    issueDate: '2026-12-19',
    dueDate: '2027-01-18',
    serviceDate: '2026-12-15',
    currency: 'EUR',
    clientType: 'b2b',
    operationType: 'services',
    tvaRegime: 'franchise_293b',
    tvaMention: 'TVA non applicable, art. 293 B du CGI',
    latePenaltyText: 'Pénalités de retard : taux BCE + 10 points',
    recoveryFeeMentioned: true,
    seller: {
      name: 'Atelier Exemple EI',
      address: '12 rue des Lilas',
      postalCode: '69003',
      city: 'Lyon',
      countryCode: 'FR',
      siret: '55210055400013',
      siren: '552100554',
    },
    buyer: {
      name: 'Client SAS',
      address: '45 avenue de la République',
      postalCode: '75011',
      city: 'Paris',
      countryCode: 'FR',
      siren: '732829320',
    },
    lines: [
      {
        description: 'Prestation développement API',
        quantity: 2,
        unitPriceHt: 600,
        vatRate: 0,
      },
    ],
    declaredTotalHt: 1200,
    declaredTotalTva: 0,
    declaredTotalTtc: 1200,
  };
}

test('isValidLuhn validates known SIREN/SIRET numbers', () => {
  assert.equal(isValidLuhn('552100554'), true);
  assert.equal(isValidLuhn('732829320'), true);
  assert.equal(isValidLuhn('55210055400013'), true);
  assert.equal(isValidLuhn('123456789'), false);
});

test('validateInvoice returns 100 and compliant for a complete B2B franchise invoice', () => {
  const res = validateInvoice(makeValidInvoice());
  assert.equal(res.score, 100);
  assert.equal(res.compliant, true);
  assert.equal(res.errorCount, 0);
  assert.equal(res.warningCount, 0);
  assert.equal(res.status, 'conforme');
  assert.equal(res.totals.totalHt, 1200);
  assert.equal(res.totals.totalTva, 0);
  assert.equal(res.totals.totalTtc, 1200);
  assert.ok(res.disclaimer.includes('Loi du 31/12/1971'));
  assert.ok(res.privacyStatement.includes('100 % local'));
});

test('validateInvoice catches missing art. 293 B mention, missing B2B 40 EUR fee and missing buyer SIREN', () => {
  const inv = makeValidInvoice();
  inv.tvaMention = 'Sans TVA';
  inv.recoveryFeeMentioned = false;
  inv.buyer.siren = '';
  const res = validateInvoice(inv);
  assert.equal(res.compliant, false);
  assert.equal(res.status, 'non_conforme');
  const ids = res.issues.map((i) => i.ruleId);
  assert.ok(ids.includes('INV-TVA-001'));
  assert.ok(ids.includes('INV-PAY-002'));
  assert.ok(ids.includes('INV-2026-001'));
  assert.equal(res.score, 70);
});

test('validateInvoice detects positive VAT rate under franchise_293b and arithmetic mismatch including NaN', () => {
  const inv = makeValidInvoice();
  inv.lines[0]!.vatRate = 20;
  inv.declaredTotalHt = Number.NaN;
  inv.declaredTotalTtc = 9999;
  const res = validateInvoice(inv);
  assert.equal(res.compliant, false);
  const ids = res.issues.map((i) => i.ruleId);
  assert.ok(ids.includes('INV-TVA-002'));
  assert.ok(ids.includes('INV-TOT-001'));
  assert.ok(ids.includes('INV-TOT-003'));
});
