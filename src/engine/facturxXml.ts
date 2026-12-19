import { escapeXml } from '../utils/escape.ts';
import { computeInvoiceTotals } from './invoiceValidator.ts';
import type { InvoiceInput } from './types.ts';

function formatCompactDate(isoDate: string): string {
  return isoDate.replace(/-/g, '').replace(/[^0-9]/g, '').slice(0, 8) || '20260101';
}

function formatMoney(amount: number): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  return safe.toFixed(2);
}

function sellerIdentifier(invoice: InvoiceInput): { scheme: string; value: string } {
  const siret = (invoice.seller.siret ?? '').replace(/\s+/g, '');
  const siren = (invoice.seller.siren ?? '').replace(/\s+/g, '');
  if (siret) {
    return { scheme: '0002', value: siret.slice(0, 9) };
  }
  if (siren) {
    return { scheme: '0002', value: siren };
  }
  return { scheme: '0002', value: 'NON-RENSEIGNE' };
}

function buyerIdentifier(invoice: InvoiceInput): { scheme: string; value: string } | null {
  const siren = (invoice.buyer.siren ?? '').replace(/\s+/g, '');
  if (siren) {
    return { scheme: '0002', value: siren };
  }
  return null;
}

/**
 * Génère un document XML Factur-X (CrossIndustryInvoice — profil EN16931 Minimum)
 * strictement échappé contre toute injection XML.
 *
 * Remarque : la conformité sémantique complète auprès d'une Plateforme de Dématérialisation
 * Partenaire (PDP) ou de Chorus Pro doit être testée sur leur validateur officiel.
 */
export function generateFacturxXml(invoice: InvoiceInput): string {
  const totals = computeInvoiceTotals(invoice);
  const currency = escapeXml((invoice.currency || 'EUR').trim().toUpperCase().slice(0, 3));
  const issueDateCompact = escapeXml(formatCompactDate(invoice.issueDate));
  const dueDateCompact = escapeXml(formatCompactDate(invoice.dueDate));
  const invoiceNumber = escapeXml(invoice.invoiceNumber.trim() || 'BROUILLON');
  const sellerId = sellerIdentifier(invoice);
  const buyerId = buyerIdentifier(invoice);

  const noteParts: string[] = [];
  noteParts.push(`Catégorie opération : ${invoice.operationType}`);
  if (invoice.tvaMention.trim()) {
    noteParts.push(invoice.tvaMention.trim());
  }
  if (invoice.clientType === 'b2b') {
    if (invoice.latePenaltyText?.trim()) {
      noteParts.push(invoice.latePenaltyText.trim());
    }
    if (invoice.recoveryFeeMentioned) {
      noteParts.push('Indemnité forfaitaire pour frais de recouvrement : 40 EUR (art. D441-5 C. com.).');
    }
  }
  if (invoice.deliveryAddressDifferent && invoice.deliveryAddress?.trim()) {
    noteParts.push(`Adresse de livraison : ${invoice.deliveryAddress.trim()}`);
  }
  if (invoice.insuranceMention?.trim()) {
    noteParts.push(`Assurance : ${invoice.insuranceMention.trim()}`);
  }
  noteParts.push('Généré localement par ConformKit FR — ne constitue pas un conseil juridique ou fiscal.');

  const notesXml = noteParts
    .map(
      (note) =>
        `    <ram:IncludedNote>\n      <ram:Content>${escapeXml(note)}</ram:Content>\n    </ram:IncludedNote>`,
    )
    .join('\n');

  const sellerVatBlock = invoice.seller.vatNumber?.trim()
    ? `\n        <ram:SpecifiedTaxRegistration>\n          <ram:ID schemeID="VA">${escapeXml(invoice.seller.vatNumber.trim())}</ram:ID>\n        </ram:SpecifiedTaxRegistration>`
    : '';

  const buyerIdBlock = buyerId
    ? `\n        <ram:SpecifiedLegalOrganization>\n          <ram:ID schemeID="${escapeXml(buyerId.scheme)}">${escapeXml(buyerId.value)}</ram:ID>\n        </ram:SpecifiedLegalOrganization>`
    : '';

  const buyerVatBlock = invoice.buyer.vatNumber?.trim()
    ? `\n        <ram:SpecifiedTaxRegistration>\n          <ram:ID schemeID="VA">${escapeXml(invoice.buyer.vatNumber.trim())}</ram:ID>\n        </ram:SpecifiedTaxRegistration>`
    : '';

  const poBlock = invoice.purchaseOrderRef?.trim()
    ? `\n      <ram:BuyerOrderReferencedDocument>\n        <ram:IssuerAssignedID>${escapeXml(invoice.purchaseOrderRef.trim())}</ram:IssuerAssignedID>\n      </ram:BuyerOrderReferencedDocument>`
    : '';

  const lineTaxes = invoice.lines
    .map((line, index) => {
      const rate = Number.isFinite(line.vatRate) ? line.vatRate : 0;
      const lineHt = Math.round(((line.quantity || 0) * (line.unitPriceHt || 0) + Number.EPSILON) * 100) / 100;
      const categoryCode = rate > 0 ? 'S' : invoice.tvaRegime === 'franchise_293b' ? 'O' : 'AE';
      return [
        '    <ram:IncludedSupplyChainTradeLineItem>',
        '      <ram:AssociatedDocumentLineDocument>',
        `        <ram:LineID>${index + 1}</ram:LineID>`,
        '      </ram:AssociatedDocumentLineDocument>',
        '      <ram:SpecifiedTradeProduct>',
        `        <ram:Name>${escapeXml(line.description.trim() || `Ligne ${index + 1}`)}</ram:Name>`,
        '      </ram:SpecifiedTradeProduct>',
        '      <ram:SpecifiedLineTradeAgreement>',
        '        <ram:NetPriceProductTradePrice>',
        `          <ram:ChargeAmount>${formatMoney(line.unitPriceHt)}</ram:ChargeAmount>`,
        '        </ram:NetPriceProductTradePrice>',
        '      </ram:SpecifiedLineTradeAgreement>',
        '      <ram:SpecifiedLineTradeDelivery>',
        `        <ram:BilledQuantity unitCode="${escapeXml(line.unitCode || 'HUR')}">${formatMoney(line.quantity)}</ram:BilledQuantity>`,
        '      </ram:SpecifiedLineTradeDelivery>',
        '      <ram:SpecifiedLineTradeSettlement>',
        '        <ram:ApplicableTradeTax>',
        '          <ram:TypeCode>VAT</ram:TypeCode>',
        `          <ram:CategoryCode>${categoryCode}</ram:CategoryCode>`,
        `          <ram:RateApplicablePercent>${formatMoney(rate)}</ram:RateApplicablePercent>`,
        '        </ram:ApplicableTradeTax>',
        '        <ram:SpecifiedTradeSettlementLineMonetarySummation>',
        `          <ram:LineTotalAmount>${formatMoney(lineHt)}</ram:LineTotalAmount>`,
        '        </ram:SpecifiedTradeSettlementLineMonetarySummation>',
        '      </ram:SpecifiedLineTradeSettlement>',
        '    </ram:IncludedSupplyChainTradeLineItem>',
      ].join('\n');
    })
    .join('\n');

  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rsm:CrossIndustryInvoice xmlns:rsm="urn:un:unece:uncefact:data:standard:CrossIndustryInvoice:100" xmlns:ram="urn:un:unece:uncefact:data:standard:ReusableAggregateBusinessInformationEntity:100" xmlns:udt="urn:un:unece:uncefact:data:standard:UnqualifiedDataType:100">',
    '  <rsm:ExchangedDocumentContext>',
    '    <ram:BusinessProcessSpecifiedDocumentContextParameter>',
    '      <ram:ID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</ram:ID>',
    '    </ram:BusinessProcessSpecifiedDocumentContextParameter>',
    '    <ram:GuidelineSpecifiedDocumentContextParameter>',
    '      <ram:ID>urn:factur-x.eu:1p0:minimum</ram:ID>',
    '    </ram:GuidelineSpecifiedDocumentContextParameter>',
    '  </rsm:ExchangedDocumentContext>',
    '  <rsm:ExchangedDocument>',
    `    <ram:ID>${invoiceNumber}</ram:ID>`,
    '    <ram:TypeCode>380</ram:TypeCode>',
    '    <ram:IssueDateTime>',
    `      <udt:DateTimeString format="102">${issueDateCompact}</udt:DateTimeString>`,
    '    </ram:IssueDateTime>',
    notesXml,
    '  </rsm:ExchangedDocument>',
    '  <rsm:SupplyChainTradeTransaction>',
    '    <ram:ApplicableHeaderTradeAgreement>',
    '      <ram:SellerTradeParty>',
    `        <ram:Name>${escapeXml(invoice.seller.name.trim())}</ram:Name>`,
    '        <ram:SpecifiedLegalOrganization>',
    `          <ram:ID schemeID="${escapeXml(sellerId.scheme)}">${escapeXml(sellerId.value)}</ram:ID>`,
    '        </ram:SpecifiedLegalOrganization>',
    '        <ram:PostalTradeAddress>',
    `          <ram:PostcodeCode>${escapeXml(invoice.seller.postalCode.trim())}</ram:PostcodeCode>`,
    `          <ram:LineOne>${escapeXml(invoice.seller.address.trim())}</ram:LineOne>`,
    `          <ram:CityName>${escapeXml(invoice.seller.city.trim())}</ram:CityName>`,
    `          <ram:CountryID>${escapeXml((invoice.seller.countryCode || 'FR').trim().toUpperCase().slice(0, 2))}</ram:CountryID>`,
    `        </ram:PostalTradeAddress>${sellerVatBlock}`,
    '      </ram:SellerTradeParty>',
    '      <ram:BuyerTradeParty>',
    `        <ram:Name>${escapeXml(invoice.buyer.name.trim())}</ram:Name>${buyerIdBlock}`,
    '        <ram:PostalTradeAddress>',
    `          <ram:PostcodeCode>${escapeXml(invoice.buyer.postalCode.trim())}</ram:PostcodeCode>`,
    `          <ram:LineOne>${escapeXml(invoice.buyer.address.trim())}</ram:LineOne>`,
    `          <ram:CityName>${escapeXml(invoice.buyer.city.trim())}</ram:CityName>`,
    `          <ram:CountryID>${escapeXml((invoice.buyer.countryCode || 'FR').trim().toUpperCase().slice(0, 2))}</ram:CountryID>`,
    `        </ram:PostalTradeAddress>${buyerVatBlock}`,
    `      </ram:BuyerTradeParty>${poBlock}`,
    '    </ram:ApplicableHeaderTradeAgreement>',
    '    <ram:ApplicableHeaderTradeDelivery />',
    '    <ram:ApplicableHeaderTradeSettlement>',
    `      <ram:InvoiceCurrencyCode>${currency}</ram:InvoiceCurrencyCode>`,
    '      <ram:SpecifiedTradePaymentTerms>',
    `        <ram:Description>${escapeXml(invoice.paymentTermsText?.trim() || 'Paiement à échéance')}</ram:Description>`,
    '        <ram:DueDateDateTime>',
    `          <udt:DateTimeString format="102">${dueDateCompact}</udt:DateTimeString>`,
    '        </ram:DueDateDateTime>',
    '      </ram:SpecifiedTradePaymentTerms>',
    '      <ram:SpecifiedTradeSettlementHeaderMonetarySummation>',
    `        <ram:TaxBasisTotalAmount>${formatMoney(totals.totalHt)}</ram:TaxBasisTotalAmount>`,
    `        <ram:TaxTotalAmount currencyID="${currency}">${formatMoney(totals.totalTva)}</ram:TaxTotalAmount>`,
    `        <ram:GrandTotalAmount>${formatMoney(totals.totalTtc)}</ram:GrandTotalAmount>`,
    `        <ram:DuePayableAmount>${formatMoney(totals.totalTtc)}</ram:DuePayableAmount>`,
    '      </ram:SpecifiedTradeSettlementHeaderMonetarySummation>',
    '    </ram:ApplicableHeaderTradeSettlement>',
    lineTaxes,
    '  </rsm:SupplyChainTradeTransaction>',
    '</rsm:CrossIndustryInvoice>',
  ];

  return `${lines.join('\n')}\n`;
}
