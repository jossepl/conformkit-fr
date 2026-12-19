import {
  LEGAL_CONSTANTS,
  type InvoiceInput,
  type InvoiceTotals,
  type InvoiceValidationResult,
  type ValidationIssue,
} from './types.ts';

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const DIGITS_9_RE = /^\d{9}$/;
const DIGITS_14_RE = /^\d{14}$/;
const VAT_FR_RE = /^FR[0-9A-Z]{2}\d{9}$/i;
const COUNTRY_CODE_RE = /^[A-Z]{2}$/;
const CURRENCY_RE = /^[A-Z]{3}$/;

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

function isValidIsoDate(dateStr: string): boolean {
  if (!ISO_DATE_RE.test(dateStr)) {
    return false;
  }
  const [yStr, mStr, dStr] = dateStr.split('-');
  const y = Number(yStr);
  const m = Number(mStr);
  const d = Number(dStr);
  if (!Number.isInteger(y) || !Number.isInteger(m) || !Number.isInteger(d)) {
    return false;
  }
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

function cleanDigits(value: string | undefined): string {
  return (value ?? '').replace(/\s+/g, '');
}

/**
 * Vérification algorithme de Luhn (utilisée en France pour SIREN/SIRET, sauf exceptions La Poste).
 */
export function isValidLuhn(digits: string): boolean {
  if (!/^\d+$/.test(digits)) {
    return false;
  }
  let sum = 0;
  let shouldDouble = false;
  for (let i = digits.length - 1; i >= 0; i -= 1) {
    const ch = digits[i];
    if (ch === undefined) {
      return false;
    }
    let digit = Number(ch);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }
  return sum % 10 === 0;
}

export function computeInvoiceTotals(invoice: InvoiceInput): InvoiceTotals {
  let totalHt = 0;
  let totalTva = 0;
  for (const line of invoice.lines) {
    const qty = Number.isFinite(line.quantity) ? line.quantity : 0;
    const pu = Number.isFinite(line.unitPriceHt) ? line.unitPriceHt : 0;
    const rate = Number.isFinite(line.vatRate) ? line.vatRate : 0;
    const lineHt = round2(qty * pu);
    const lineTva = round2(lineHt * (rate / 100));
    totalHt += lineHt;
    totalTva += lineTva;
  }
  totalHt = round2(totalHt);
  totalTva = round2(totalTva);
  const totalTtc = round2(totalHt + totalTva);
  return {
    totalHt,
    totalTva,
    totalTtc,
    linesCount: invoice.lines.length,
  };
}

/**
 * Validateur déterministe des mentions légales de facturation France 2026
 * (Code de commerce art. L441-9, CGI art. 242 nonies A, Décret n°2022-1299, art. 293 B CGI).
 */
export function validateInvoice(invoice: InvoiceInput): InvoiceValidationResult {
  const issues: ValidationIssue[] = [];
  const totals = computeInvoiceTotals(invoice);

  const pushIssue = (issue: ValidationIssue): void => {
    issues.push(issue);
  };

  // 1. Numéro de facture
  const num = invoice.invoiceNumber.trim();
  if (!num || num.length < 3 || !/\d/.test(num)) {
    pushIssue({
      ruleId: 'INV-NUM-001',
      severity: 'error',
      title: 'Numéro de facture absent ou insuffisant',
      message: 'Un numéro unique fondé sur une séquence chronologique continue est obligatoire (ex. FAC-2026-0001).',
      fix: 'Renseignez un identifiant alphanumérique séquentiel sans rupture.',
      citation: 'CGI art. 242 nonies A, I-1° ; Code de commerce art. L441-9',
      officialUrl: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000046287074',
      penaltyWeight: 10,
    });
  }

  // 2. Dates et devise
  if (!isValidIsoDate(invoice.issueDate)) {
    pushIssue({
      ruleId: 'INV-DATE-001',
      severity: 'error',
      title: "Date d'émission invalide",
      message: "La date d'émission doit respecter le format ISO AAAA-MM-JJ.",
      fix: "Corrigez la date d'émission de la facture.",
      citation: 'CGI art. 242 nonies A, I-2°',
      officialUrl: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000046287074',
      penaltyWeight: 8,
    });
  }

  if (!isValidIsoDate(invoice.dueDate)) {
    pushIssue({
      ruleId: 'INV-DATE-002',
      severity: 'error',
      title: "Date d'échéance invalide ou manquante",
      message: 'La date de règlement attendue doit être précisée.',
      fix: "Ajoutez une date d'échéance valide (AAAA-MM-JJ).",
      citation: 'Code de commerce art. L441-9, I',
      officialUrl: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044139134',
      penaltyWeight: 7,
    });
  } else if (isValidIsoDate(invoice.issueDate) && invoice.dueDate < invoice.issueDate) {
    pushIssue({
      ruleId: 'INV-DATE-003',
      severity: 'error',
      title: "Échéance antérieure à la date d'émission",
      message: `La date d'échéance (${invoice.dueDate}) est antérieure à la date d'émission (${invoice.issueDate}).`,
      fix: "Fixez une échéance égale ou postérieure à la date d'émission (plafond B2B légal : 60 jours date de facture ou 45 jours fin de mois).",
      citation: 'Code de commerce art. L441-10',
      officialUrl: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044139134',
      penaltyWeight: 8,
    });
  }

  if (!CURRENCY_RE.test(invoice.currency.trim().toUpperCase())) {
    pushIssue({
      ruleId: 'INV-CUR-001',
      severity: 'warning',
      title: 'Code devise ISO non standard',
      message: 'La devise doit utiliser un code ISO 4217 à 3 lettres (ex. EUR).',
      fix: 'Renseignez EUR (ou le code ISO 4217 pertinent).',
      citation: 'EN 16931 / Factur-X',
      officialUrl: 'https://www.impots.gouv.fr/professionnel/je-passe-la-facturation-electronique',
      penaltyWeight: 3,
    });
  }

  // 3. Vendeur
  const sellerSiren = cleanDigits(invoice.seller.siren);
  const sellerSiret = cleanDigits(invoice.seller.siret);
  if (
    !invoice.seller.name.trim() ||
    !invoice.seller.address.trim() ||
    !invoice.seller.postalCode.trim() ||
    !invoice.seller.city.trim()
  ) {
    pushIssue({
      ruleId: 'INV-SEL-001',
      severity: 'error',
      title: 'Identité ou adresse du vendeur incomplète',
      message: 'Le nom / raison sociale, adresse, code postal et ville du vendeur sont obligatoires.',
      fix: 'Complétez tous les champs postaux et la dénomination du vendeur.',
      citation: 'Code de commerce art. L441-9 et R123-237',
      officialUrl: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044139134',
      penaltyWeight: 12,
    });
  }

  if (!COUNTRY_CODE_RE.test(invoice.seller.countryCode.trim().toUpperCase())) {
    pushIssue({
      ruleId: 'INV-SEL-002',
      severity: 'warning',
      title: 'Code pays vendeur manquant ou invalide',
      message: 'Utilisez un code ISO 3166-1 alpha-2 (ex. FR) pour la compatibilité Factur-X.',
      fix: 'Renseignez FR ou le code pays à 2 lettres.',
      citation: 'EN 16931 / Factur-X',
      officialUrl: 'https://www.impots.gouv.fr/professionnel/je-passe-la-facturation-electronique',
      penaltyWeight: 3,
    });
  }

  const effectiveSellerSiren = sellerSiren || (DIGITS_14_RE.test(sellerSiret) ? sellerSiret.slice(0, 9) : '');
  if (!effectiveSellerSiren && !sellerSiret) {
    pushIssue({
      ruleId: 'INV-SEL-003',
      severity: 'error',
      title: 'SIREN / SIRET du vendeur manquant',
      message: "Le numéro d'identification unique (SIREN 9 chiffres ou SIRET 14 chiffres) doit apparaître sur la facture.",
      fix: 'Indiquez votre SIRET à 14 chiffres (ou SIREN à 9 chiffres).',
      citation: 'Code de commerce art. R123-237 ; Décret n°2022-1299',
      officialUrl: 'https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000046394127',
      penaltyWeight: 12,
    });
  } else {
    if (sellerSiret && !DIGITS_14_RE.test(sellerSiret)) {
      pushIssue({
        ruleId: 'INV-SEL-004',
        severity: 'error',
        title: 'Format SIRET vendeur invalide',
        message: 'Le SIRET doit contenir exactement 14 chiffres.',
        fix: 'Vérifiez et corrigez le SIRET (14 chiffres sans lettres).',
        citation: 'Code de commerce art. R123-237',
        officialUrl: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044139134',
        penaltyWeight: 8,
      });
    } else if (sellerSiret && !isValidLuhn(sellerSiret)) {
      pushIssue({
        ruleId: 'INV-SEL-005',
        severity: 'warning',
        title: 'Clé de contrôle Luhn du SIRET vendeur atypique',
        message: 'Le SIRET ne passe pas la vérification Luhn standard (possible erreur de saisie).',
        fix: 'Vérifiez votre SIRET sur annuaire-entreprises.data.gouv.fr (exception rare : certains établissements La Poste).',
        citation: 'Code de commerce art. R123-237',
        officialUrl: 'https://www.service-public.fr/professionnels-entreprises/vosdroits/F31808',
        penaltyWeight: 3,
      });
    } else if (effectiveSellerSiren && (!DIGITS_9_RE.test(effectiveSellerSiren) || !isValidLuhn(effectiveSellerSiren))) {
      pushIssue({
        ruleId: 'INV-SEL-006',
        severity: 'warning',
        title: 'SIREN vendeur au format ou clé suspecte',
        message: 'Le SIREN doit comporter 9 chiffres valides selon la clé de Luhn.',
        fix: 'Vérifiez le numéro SIREN sur votre avis de situation INSEE.',
        citation: 'Code de commerce art. R123-237',
        officialUrl: 'https://www.service-public.fr/professionnels-entreprises/vosdroits/F31808',
        penaltyWeight: 4,
      });
    }
  }

  // 4. Acheteur
  if (
    !invoice.buyer.name.trim() ||
    !invoice.buyer.address.trim() ||
    !invoice.buyer.postalCode.trim() ||
    !invoice.buyer.city.trim()
  ) {
    pushIssue({
      ruleId: 'INV-BUY-001',
      severity: 'error',
      title: "Identité ou adresse de l'acheteur incomplète",
      message: "La dénomination et l'adresse complète de facturation du client sont obligatoires.",
      fix: "Complétez nom, rue, code postal et ville de l'acheteur.",
      citation: 'Code de commerce art. L441-9 ; CGI art. 242 nonies A',
      officialUrl: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044139134',
      penaltyWeight: 10,
    });
  }

  const buyerSiren = cleanDigits(invoice.buyer.siren);
  const buyerCountry = invoice.buyer.countryCode.trim().toUpperCase();
  if (invoice.clientType === 'b2b' && buyerCountry === 'FR') {
    if (!buyerSiren) {
      pushIssue({
        ruleId: 'INV-2026-001',
        severity: 'error',
        title: 'SIREN client B2B manquant (réforme 2026)',
        message: "La facturation électronique 2026 impose le numéro SIREN de l'acheteur assujetti en France.",
        fix: "Ajoutez le SIREN à 9 chiffres du client (vérifiable sur annuaire-entreprises.data.gouv.fr).",
        citation: 'Décret n°2022-1299 du 7 octobre 2022 ; CGI art. 242 nonies A',
        officialUrl: 'https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000046394127',
        penaltyWeight: 10,
      });
    } else if (!DIGITS_9_RE.test(buyerSiren)) {
      pushIssue({
        ruleId: 'INV-2026-002',
        severity: 'error',
        title: 'Format SIREN client invalide',
        message: 'Le SIREN client doit contenir exactement 9 chiffres.',
        fix: 'Corrigez le SIREN client (9 chiffres sans SIRET complet si non demandé).',
        citation: 'Décret n°2022-1299',
        officialUrl: 'https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000046394127',
        penaltyWeight: 8,
      });
    } else if (!isValidLuhn(buyerSiren)) {
      pushIssue({
        ruleId: 'INV-2026-003',
        severity: 'warning',
        title: 'Clé Luhn du SIREN client invalide',
        message: 'Le SIREN client indiqué ne passe pas le contrôle Luhn.',
        fix: 'Vérifiez le SIREN du client avant émission.',
        citation: 'Décret n°2022-1299',
        officialUrl: 'https://www.impots.gouv.fr/professionnel/je-passe-la-facturation-electronique',
        penaltyWeight: 4,
      });
    }
  }

  // 5. Réforme 2026 : catégorie d'opération & adresse de livraison
  if (!['biens', 'services', 'mixte'].includes(invoice.operationType)) {
    pushIssue({
      ruleId: 'INV-2026-004',
      severity: 'error',
      title: "Catégorie d'opération absente (réforme 2026)",
      message: "Il faut préciser s'il s'agit de livraison de biens, de prestation de services ou d'une opération mixte.",
      fix: 'Sélectionnez biens, services ou mixte.',
      citation: 'Décret n°2022-1299 ; CGI art. 242 nonies A',
      officialUrl: 'https://www.impots.gouv.fr/professionnel/je-passe-la-facturation-electronique',
      penaltyWeight: 8,
    });
  }

  if (invoice.deliveryAddressDifferent && !invoice.deliveryAddress?.trim()) {
    pushIssue({
      ruleId: 'INV-2026-005',
      severity: 'error',
      title: 'Adresse de livraison différente non renseignée',
      message: "Si l'adresse de livraison diffère de l'adresse de facturation, elle doit figurer distinctement.",
      fix: "Saisissez l'adresse de livraison/chantier complète.",
      citation: 'Décret n°2022-1299 art. 1er',
      officialUrl: 'https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000046394127',
      penaltyWeight: 6,
    });
  }

  // 6. Régime TVA & mentions obligatoires
  const tvaMentionLower = invoice.tvaMention.toLowerCase();
  if (invoice.tvaRegime === 'franchise_293b') {
    if (!tvaMentionLower.includes('293 b') && !tvaMentionLower.includes('293b')) {
      pushIssue({
        ruleId: 'INV-TVA-001',
        severity: 'error',
        title: 'Mention « TVA non applicable, art. 293 B du CGI » absente',
        message: 'En franchise en base de TVA, la référence exacte à l\'article 293 B du CGI est obligatoire.',
        fix: 'Ajoutez la mention exacte : « TVA non applicable, art. 293 B du CGI ».',
        citation: 'CGI art. 293 B',
        officialUrl: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000048844618',
        penaltyWeight: 12,
      });
    }
    const hasNonZeroVat = invoice.lines.some((l) => l.vatRate > 0);
    if (hasNonZeroVat) {
      pushIssue({
        ruleId: 'INV-TVA-002',
        severity: 'error',
        title: 'Taux de TVA positif sur facture en franchise art. 293 B',
        message: 'En franchise en base, toutes les lignes doivent avoir un taux de TVA égal à 0 %.',
        fix: 'Passez les taux de TVA de chaque ligne à 0 % ou changez le régime TVA.',
        citation: 'CGI art. 293 B',
        officialUrl: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000048844618',
        penaltyWeight: 12,
      });
    }
  } else if (invoice.tvaRegime === 'standard') {
    const sellerVat = (invoice.seller.vatNumber ?? '').replace(/\s+/g, '');
    if (!sellerVat) {
      pushIssue({
        ruleId: 'INV-TVA-003',
        severity: 'error',
        title: 'Numéro de TVA intracommunautaire vendeur manquant',
        message: 'Un assujetti facturant de la TVA doit mentionner son numéro individuel d\'identification TVA.',
        fix: 'Renseignez votre numéro TVA intracommunautaire (format FRXX123456789).',
        citation: 'CGI art. 242 nonies A, I-3°',
        officialUrl: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000046287074',
        penaltyWeight: 10,
      });
    } else if (invoice.seller.countryCode.toUpperCase() === 'FR' && !VAT_FR_RE.test(sellerVat)) {
      pushIssue({
        ruleId: 'INV-TVA-004',
        severity: 'warning',
        title: 'Format de numéro TVA français atypique',
        message: 'Un numéro TVA français suit généralement le format FR + 2 caractères + SIREN (9 chiffres).',
        fix: 'Vérifiez votre numéro TVA sur votre espace professionnel impots.gouv.fr.',
        citation: 'CGI art. 286 ter',
        officialUrl: 'https://www.impots.gouv.fr',
        penaltyWeight: 4,
      });
    }
  } else if (invoice.tvaRegime === 'autoliquidation_ue') {
    if (!tvaMentionLower.includes('autoliquidation') && !tvaMentionLower.includes('283-2')) {
      pushIssue({
        ruleId: 'INV-TVA-005',
        severity: 'error',
        title: "Mention d'autoliquidation UE absente",
        message: 'En prestation B2B UE, la mention « Autoliquidation — art. 283-2 du CGI » est obligatoire.',
        fix: 'Ajoutez la mention autoliquidation et vérifiez le numéro TVA du client.',
        citation: 'CGI art. 283-2 et 242 nonies A',
        officialUrl: 'https://www.service-public.fr/professionnels-entreprises/vosdroits/F31808',
        penaltyWeight: 10,
      });
    }
    if (!invoice.buyer.vatNumber?.trim()) {
      pushIssue({
        ruleId: 'INV-TVA-006',
        severity: 'error',
        title: 'Numéro TVA intracommunautaire client manquant',
        message: 'L\'autoliquidation B2B UE requiert le numéro de TVA intracommunautaire valide du preneur.',
        fix: 'Demandez et renseignez le numéro TVA UE du client (vérification VIES recommandée).',
        citation: 'CGI art. 242 nonies A, I-4°',
        officialUrl: 'https://www.service-public.fr/professionnels-entreprises/vosdroits/F31808',
        penaltyWeight: 10,
      });
    }
  } else if (invoice.tvaRegime === 'autoliquidation_btp') {
    if (!tvaMentionLower.includes('autoliquidation') && !tvaMentionLower.includes('283-2 nonies')) {
      pushIssue({
        ruleId: 'INV-TVA-007',
        severity: 'error',
        title: "Mention d'autoliquidation BTP absente",
        message: 'En sous-traitance BTP entre assujettis, indiquez « Autoliquidation — art. 283-2 nonies du CGI ».',
        fix: 'Ajoutez la mention légale et passez la TVA à 0 %.',
        citation: 'CGI art. 283-2 nonies',
        officialUrl: 'https://www.impots.gouv.fr',
        penaltyWeight: 10,
      });
    }
  }

  // 7. Pénalités de retard et indemnité forfaitaire B2B 40 €
  if (invoice.clientType === 'b2b') {
    if (!invoice.latePenaltyText?.trim()) {
      pushIssue({
        ruleId: 'INV-PAY-001',
        severity: 'error',
        title: 'Taux des pénalités de retard manquant',
        message: 'Toute facture B2B doit mentionner le taux des pénalités exigibles le jour suivant la date de règlement.',
        fix: "Indiquez par exemple : « Pénalités de retard : taux BCE + 10 points (minimum 3 fois le taux d'intérêt légal) ».",
        citation: 'Code de commerce art. L441-9, I',
        officialUrl: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044139134',
        penaltyWeight: 8,
      });
    }
    if (!invoice.recoveryFeeMentioned) {
      pushIssue({
        ruleId: 'INV-PAY-002',
        severity: 'error',
        title: 'Indemnité forfaitaire de recouvrement de 40 € absente',
        message: 'La mention de l\'indemnité forfaitaire pour frais de recouvrement de 40 € est obligatoire en B2B.',
        fix: 'Ajoutez : « Indemnité forfaitaire pour frais de recouvrement : 40 € (art. D441-5 du Code de commerce) ».',
        citation: 'Code de commerce art. L441-9 et D441-5',
        officialUrl: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000026486049',
        penaltyWeight: 8,
      });
    }
  }

  // 8. Lignes et cohérence arithmétique
  if (invoice.lines.length === 0) {
    pushIssue({
      ruleId: 'INV-LINES-001',
      severity: 'error',
      title: 'Aucune ligne de facturation',
      message: 'La facture doit détailler au moins une prestation ou un produit.',
      fix: 'Ajoutez au moins une ligne avec désignation, quantité et prix unitaire HT.',
      citation: 'CGI art. 242 nonies A, I-7°',
      officialUrl: 'https://www.service-public.fr/professionnels-entreprises/vosdroits/F31808',
      penaltyWeight: 15,
    });
  } else {
    invoice.lines.forEach((line, idx) => {
      const n = idx + 1;
      if (!line.description.trim()) {
        pushIssue({
          ruleId: 'INV-LINES-002',
          severity: 'error',
          title: `Désignation manquante sur la ligne ${n}`,
          message: 'Chaque ligne doit comporter une dénomination précise des biens ou services.',
          fix: `Renseignez la désignation détaillée de la ligne ${n}.`,
          citation: 'CGI art. 242 nonies A, I-7°',
          officialUrl: 'https://www.service-public.fr/professionnels-entreprises/vosdroits/F31808',
          penaltyWeight: 6,
        });
      }
      if (!Number.isFinite(line.quantity) || line.quantity <= 0) {
        pushIssue({
          ruleId: 'INV-LINES-003',
          severity: 'error',
          title: `Quantité invalide sur la ligne ${n}`,
          message: 'La quantité doit être un nombre strictement positif.',
          fix: `Corrigez la quantité de la ligne ${n}.`,
          citation: 'CGI art. 242 nonies A, I-7°',
          officialUrl: 'https://www.service-public.fr/professionnels-entreprises/vosdroits/F31808',
          penaltyWeight: 6,
        });
      }
      if (!Number.isFinite(line.unitPriceHt) || line.unitPriceHt < 0) {
        pushIssue({
          ruleId: 'INV-LINES-004',
          severity: 'error',
          title: `Prix unitaire invalide sur la ligne ${n}`,
          message: 'Le prix unitaire HT doit être un nombre positif ou nul (utilisez un avoir pour les déductions).',
          fix: `Corrigez le prix unitaire HT de la ligne ${n}.`,
          citation: 'CGI art. 242 nonies A, I-7°',
          officialUrl: 'https://www.service-public.fr/professionnels-entreprises/vosdroits/F31808',
          penaltyWeight: 6,
        });
      }
      if (!Number.isFinite(line.vatRate) || line.vatRate < 0 || line.vatRate > 30) {
        pushIssue({
          ruleId: 'INV-LINES-005',
          severity: 'error',
          title: `Taux de TVA incohérent sur la ligne ${n}`,
          message: 'Le taux de TVA doit être compris entre 0 % et 30 %.',
          fix: `Saisissez un taux de TVA français valide (0, 2.1, 5.5, 10 ou 20 %).`,
          citation: 'CGI art. 278 et suivants',
          officialUrl: 'https://www.impots.gouv.fr',
          penaltyWeight: 6,
        });
      }
    });
  }

  // Vérification des totaux déclarés si fournis
  if (
    invoice.declaredTotalHt !== undefined &&
    (!Number.isFinite(invoice.declaredTotalHt) ||
      Math.abs(round2(invoice.declaredTotalHt) - totals.totalHt) > 0.02)
  ) {
    pushIssue({
      ruleId: 'INV-TOT-001',
      severity: 'error',
      title: 'Écart arithmétique sur le total HT',
      message: Number.isFinite(invoice.declaredTotalHt)
        ? `Total HT déclaré (${invoice.declaredTotalHt.toFixed(2)}) différent du total calculé (${totals.totalHt.toFixed(2)}).`
        : 'Total HT déclaré invalide (valeur non numérique).',
      fix: 'Recalculez le total HT à partir des lignes.',
      citation: 'CGI art. 242 nonies A, I-10°',
      officialUrl: 'https://www.service-public.fr/professionnels-entreprises/vosdroits/F31808',
      penaltyWeight: 8,
    });
  }
  if (
    invoice.declaredTotalTva !== undefined &&
    (!Number.isFinite(invoice.declaredTotalTva) ||
      Math.abs(round2(invoice.declaredTotalTva) - totals.totalTva) > 0.02)
  ) {
    pushIssue({
      ruleId: 'INV-TOT-002',
      severity: 'error',
      title: 'Écart arithmétique sur le total TVA',
      message: Number.isFinite(invoice.declaredTotalTva)
        ? `Total TVA déclaré (${invoice.declaredTotalTva.toFixed(2)}) différent du total calculé (${totals.totalTva.toFixed(2)}).`
        : 'Total TVA déclaré invalide (valeur non numérique).',
      fix: 'Recalculez le montant de TVA ligne par ligne.',
      citation: 'CGI art. 242 nonies A, I-10°',
      officialUrl: 'https://www.service-public.fr/professionnels-entreprises/vosdroits/F31808',
      penaltyWeight: 8,
    });
  }
  if (
    invoice.declaredTotalTtc !== undefined &&
    (!Number.isFinite(invoice.declaredTotalTtc) ||
      Math.abs(round2(invoice.declaredTotalTtc) - totals.totalTtc) > 0.02)
  ) {
    pushIssue({
      ruleId: 'INV-TOT-003',
      severity: 'error',
      title: 'Écart arithmétique sur le total TTC',
      message: Number.isFinite(invoice.declaredTotalTtc)
        ? `Total TTC déclaré (${invoice.declaredTotalTtc.toFixed(2)}) différent du total calculé (${totals.totalTtc.toFixed(2)}).`
        : 'Total TTC déclaré invalide (valeur non numérique).',
      fix: 'Alignez le net à payer TTC avec Total HT + Total TVA.',
      citation: 'CGI art. 242 nonies A, I-10°',
      officialUrl: 'https://www.service-public.fr/professionnels-entreprises/vosdroits/F31808',
      penaltyWeight: 8,
    });
  }

  // Recommandation optionnelle date de réalisation
  if (!invoice.serviceDate?.trim()) {
    pushIssue({
      ruleId: 'INV-OPT-001',
      severity: 'warning',
      title: 'Date de réalisation / livraison non précisée',
      message: 'Préciser la date d\'exécution ou de livraison est requis si elle diffère de la date d\'émission.',
      fix: 'Indiquez la date de fin de prestation ou de livraison si applicable.',
      citation: 'CGI art. 242 nonies A, I-6°',
      officialUrl: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000046287074',
      penaltyWeight: 2,
    });
  }

  const totalPenalty = issues.reduce((acc, item) => acc + item.penaltyWeight, 0);
  const score = Math.max(0, Math.min(100, Math.round(100 - totalPenalty)));
  const errorCount = issues.filter((i) => i.severity === 'error').length;
  const warningCount = issues.filter((i) => i.severity === 'warning').length;
  const compliant = errorCount === 0;
  const status = compliant ? (warningCount === 0 ? 'conforme' : 'a_corriger') : 'non_conforme';

  return {
    score,
    compliant,
    status,
    totals,
    issues,
    errorCount,
    warningCount,
    disclaimer: LEGAL_CONSTANTS.disclaimer,
    privacyStatement: LEGAL_CONSTANTS.privacyStatement,
  };
}
