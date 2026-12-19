import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';
import { buildAuditExpressReport } from '../scripts/generate-audit-report.mjs';

const sampleInvoiceOk = JSON.parse(readFileSync(resolve('samples/sample-invoice.json'), 'utf8'));
const sampleInvoiceKo = JSON.parse(readFileSync(resolve('samples/sample-invoice-noncompliant.json'), 'utf8'));
const sampleSite = JSON.parse(readFileSync(resolve('samples/sample-site.json'), 'utf8'));

test('buildAuditExpressReport aggregates site + 2 invoices with P0/P1 counts and legal disclaimer', () => {
  const report = buildAuditExpressReport({
    clientName: 'Studio Alpha SAS',
    reportDate: '2026-12-19',
    site: sampleSite,
    invoices: [sampleInvoiceOk, sampleInvoiceKo],
  });

  assert.equal(report.counts.invoices, 2);
  assert.equal(report.counts.siteAudited, true);
  assert.ok(report.counts.p0 >= 9, `Expected >= 9 P0 issues, got ${report.counts.p0}`);
  assert.ok(report.markdown.includes('Loi n°') || report.markdown.includes('31/12/1971'));
  assert.ok(report.markdown.includes('Checklist QA humaine obligatoire'));
  assert.ok(report.markdown.includes('suivi écrit par e-mail pendant 7 jours'));
  assert.ok(report.html.includes('Audit Express — Studio Alpha SAS'));
  assert.ok(report.html.includes('<!DOCTYPE html>'));
});

test('buildAuditExpressReport escapes HTML/XSS payloads in client and site names', () => {
  const maliciousName = '<script>alert("xss")</script>';
  const report = buildAuditExpressReport({
    clientName: maliciousName,
    reportDate: '2026-12-19',
    site: { ...sampleSite, siteName: '<img src=x onerror=alert(1)>' },
    invoices: [sampleInvoiceOk],
  });

  assert.ok(!report.html.includes('<script>alert("xss")</script>'));
  assert.ok(!report.html.includes('<img src=x onerror=alert(1)>'));
  assert.ok(report.html.includes('&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;'));
  assert.ok(!report.markdown.includes('<script>'));
});
