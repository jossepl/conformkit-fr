import assert from 'node:assert/strict';
import test from 'node:test';
import { calculateUrssaf } from '../src/engine/urssafCalculator.ts';

test('calculateUrssaf computes BNC contributions on gross revenue without deducting Stripe fees', () => {
  const res = calculateUrssaf({
    annualGrossRevenue: 10000,
    averageTicketEur: 1000,
    activityId: 'liberal_bnc_ssi',
    hasAcre: false,
    hasVfl: false,
    paymentProcessor: 'stripe_eea',
    includeCfeEstimate: false,
  });

  assert.equal(res.transactionCount, 10);
  assert.equal(res.socialContributions, 2560); // 25.6% sur CA brut
  assert.equal(res.cfpContribution, 20); // 0.2%
  assert.equal(res.totalUrssaf, 2580);
  assert.equal(res.paymentFees, 152.5); // 10000*0.015 + 10*0.25
  assert.equal(res.netBeforeIncomeTax, 7267.5);
});

test('calculateUrssaf applies ACRE, VFL and triggers TVA proximity alert', () => {
  const res = calculateUrssaf({
    annualGrossRevenue: 35000,
    averageTicketEur: 500,
    activityId: 'liberal_bnc_ssi',
    hasAcre: true,
    hasVfl: true,
    paymentProcessor: 'none',
    includeCfeEstimate: true,
    customCfeEstimate: 400,
  });

  assert.equal(res.socialRateApplied, 12.8);
  assert.equal(res.vflContribution, 770); // 2.2%
  assert.equal(res.cfeEstimate, 400);
  assert.ok(res.alerts.some((a) => a.includes('proximité seuil TVA')));
});

test('calculateUrssaf respects custom editable thresholds and mor_percent preset', () => {
  const res = calculateUrssaf({
    annualGrossRevenue: 40000,
    averageTicketEur: 1000,
    activityId: 'service_bic',
    hasAcre: false,
    hasVfl: false,
    paymentProcessor: 'mor_percent',
    includeCfeEstimate: false,
    customTvaThreshold: 30000,
    customTvaThresholdEnhanced: 35000,
  });

  assert.equal(res.tvaThresholdUsed, 30000);
  assert.equal(res.paymentFees, 2020); // 40000*0.05 + 40*0.50
  assert.ok(res.alerts.some((a) => a.includes('Seuil majoré de franchise TVA')));
});

test('calculateUrssaf supports stripe_commercial indicative preset and SEPA B2B zero fee', () => {
  const commercial = calculateUrssaf({
    annualGrossRevenue: 1490,
    averageTicketEur: 149,
    activityId: 'liberal_bnc_ssi',
    hasAcre: false,
    hasVfl: false,
    paymentProcessor: 'stripe_commercial',
    includeCfeEstimate: false,
  });
  assert.equal(commercial.transactionCount, 10);
  assert.equal(commercial.paymentFees, 45.71); // 1490*0.029 + 10*0.25

  const sepa = calculateUrssaf({
    annualGrossRevenue: 1490,
    averageTicketEur: 149,
    activityId: 'liberal_bnc_ssi',
    hasAcre: false,
    hasVfl: false,
    paymentProcessor: 'none',
    includeCfeEstimate: false,
  });
  assert.equal(sepa.paymentFees, 0);
  assert.equal(sepa.totalUrssaf, 384.42); // 1490 * (0.256 + 0.002)
});
