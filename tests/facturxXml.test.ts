import assert from 'node:assert/strict';
import test from 'node:test';
import { generateFacturxXml } from '../src/engine/facturxXml.ts';
import type { InvoiceInput } from '../src/engine/types.ts';

test('generateFacturxXml emits Factur-X CII Minimum header and strictly escapes XML injection payloads', () => {
  const payload = `<script>&"'</script>\u0000\u0007`;
  const invoice: InvoiceInput = {
    invoiceNumber: 'FAC-2026-0099',
    issueDate: '2026-12-19',
    dueDate: '2027-01-18',
    currency: 'EUR',
    clientType: 'b2b',
    operationType: 'services',
    tvaRegime: 'franchise_293b',
    tvaMention: 'TVA non applicable, art. 293 B du CGI',
    latePenaltyText: 'Taux BCE + 10 pts',
    recoveryFeeMentioned: true,
    seller: {
      name: `Studio ${payload}`,
      address: '1 rue <Test> & "Demo"',
      postalCode: '75001',
      city: "L'Haÿ-les-Roses",
      countryCode: 'FR',
      siret: '55210055400013',
    },
    buyer: {
      name: 'Client & Co <SAS>',
      address: '2 av. Principale',
      postalCode: '69002',
      city: 'Lyon',
      countryCode: 'FR',
      siren: '732829320',
    },
    lines: [
      {
        description: `Audit XML ${payload}`,
        quantity: 2,
        unitPriceHt: 450,
        vatRate: 0,
      },
    ],
  };

  const xml = generateFacturxXml(invoice);
  assert.ok(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>'));
  assert.ok(xml.includes('urn:factur-x.eu:1p0:minimum'));
  assert.ok(xml.includes('<ram:TaxBasisTotalAmount>900.00</ram:TaxBasisTotalAmount>'));
  assert.ok(xml.includes('<ram:DuePayableAmount>900.00</ram:DuePayableAmount>'));

  // Aucune balise injectée brute ni caractère de contrôle interdit
  assert.ok(!xml.includes('<script>'));
  assert.ok(!xml.includes('<Test>'));
  assert.ok(!xml.includes('<SAS>'));
  assert.ok(!/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/.test(xml));

  // Entités XML correctement échappées
  assert.ok(xml.includes('&lt;script&gt;&amp;&quot;&apos;&lt;/script&gt;'));
  assert.ok(xml.includes('L&apos;Haÿ-les-Roses'));
  assert.ok(xml.includes('Client &amp; Co &lt;SAS&gt;'));
});
