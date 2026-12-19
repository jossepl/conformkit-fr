import {
  LEGAL_CONSTANTS,
  type ActivityId,
  type ActivityPreset,
  type PaymentProcessorId,
  type UrssafInput,
  type UrssafResult,
} from './types.ts';

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

export const DEFAULT_ACTIVITY_PRESETS: Readonly<Record<ActivityId, ActivityPreset>> = {
  vente_bic: {
    id: 'vente_bic',
    label: 'Achat / revente de marchandises (BIC)',
    socialRate: 0.123,
    acreRate: 0.062,
    vflRate: 0.01,
    cfpRate: 0.001,
    tvaThreshold: 85000,
    tvaThresholdEnhanced: 93500,
    caMaxThreshold: 203100,
    cfeEstimateMin: 240,
    cfeEstimateMax: 600,
  },
  service_bic: {
    id: 'service_bic',
    label: 'Prestations de services commerciales / artisanales (BIC)',
    socialRate: 0.212,
    acreRate: 0.106,
    vflRate: 0.017,
    cfpRate: 0.003,
    tvaThreshold: 37500,
    tvaThresholdEnhanced: 41250,
    caMaxThreshold: 83600,
    cfeEstimateMin: 240,
    cfeEstimateMax: 750,
  },
  liberal_bnc_ssi: {
    id: 'liberal_bnc_ssi',
    label: 'Prestations libérales / conseil (BNC hors CIPAV)',
    socialRate: 0.256,
    acreRate: 0.128,
    vflRate: 0.022,
    cfpRate: 0.002,
    tvaThreshold: 37500,
    tvaThresholdEnhanced: 41250,
    caMaxThreshold: 83600,
    cfeEstimateMin: 240,
    cfeEstimateMax: 850,
  },
  liberal_bnc_cipav: {
    id: 'liberal_bnc_cipav',
    label: 'Professions libérales réglementées (CIPAV)',
    socialRate: 0.232,
    acreRate: 0.116,
    vflRate: 0.022,
    cfpRate: 0.002,
    tvaThreshold: 37500,
    tvaThresholdEnhanced: 41250,
    caMaxThreshold: 83600,
    cfeEstimateMin: 240,
    cfeEstimateMax: 900,
  },
};

export const PAYMENT_PROCESSORS: Readonly<
  Record<PaymentProcessorId, { label: string; percentRate: number; fixedFeeEur: number }>
> = {
  stripe_eea: {
    label: 'Stripe Checkout / Payment Links EEE standard (1,5 % + 0,25 €)',
    percentRate: 0.015,
    fixedFeeEur: 0.25,
  },
  stripe_commercial: {
    label: 'Stripe carte pro / hors EEE indicatif (2,9 % + 0,25 € — dépend du pays d’émission)',
    percentRate: 0.029,
    fixedFeeEur: 0.25,
  },
  mor_percent: {
    label: 'MoR sans abonnement fixe type Paddle / Polar / Stripe Managed Payments (5,0 % + 0,50 € indicatif)',
    percentRate: 0.05,
    fixedFeeEur: 0.5,
  },
  none: {
    label: 'Virement SEPA direct sur facture B2B (0 € frais processeur)',
    percentRate: 0,
    fixedFeeEur: 0,
  },
};

/**
 * Simulateur indicatif micro-entreprise France (URSSAF, ACRE, VFL, seuils TVA configurables,
 * frais paiement sans abonnement fixe : Stripe, MoR indicatif, virement SEPA B2B, CFE estimative).
 * Important : en micro-entreprise, les cotisations URSSAF s'appliquent sur le CA BRUT encaissé
 * sans déduction des frais de paiement ou de fonctionnement.
 */
export function calculateUrssaf(input: UrssafInput): UrssafResult {
  const preset = DEFAULT_ACTIVITY_PRESETS[input.activityId];
  const gross = Number.isFinite(input.annualGrossRevenue) ? Math.max(0, input.annualGrossRevenue) : 0;
  const ticket = Number.isFinite(input.averageTicketEur) && input.averageTicketEur > 0 ? input.averageTicketEur : gross || 1;
  const transactionCount = gross > 0 ? Math.max(1, Math.ceil(gross / ticket)) : 0;

  const baseSocialRate =
    input.customSocialRate !== undefined && Number.isFinite(input.customSocialRate) && input.customSocialRate >= 0
      ? input.customSocialRate
      : input.hasAcre
        ? preset.acreRate
        : preset.socialRate;

  const socialContributions = round2(gross * baseSocialRate);
  const cfpContribution = round2(gross * preset.cfpRate);
  const vflContribution = input.hasVfl ? round2(gross * preset.vflRate) : 0;
  const totalUrssaf = round2(socialContributions + cfpContribution + vflContribution);

  const processor = PAYMENT_PROCESSORS[input.paymentProcessor];
  const paymentFees =
    gross > 0 && processor.percentRate + processor.fixedFeeEur > 0
      ? round2(gross * processor.percentRate + transactionCount * processor.fixedFeeEur)
      : 0;

  const defaultCfeMid = Math.round((preset.cfeEstimateMin + preset.cfeEstimateMax) / 2);
  const cfeEstimate = input.includeCfeEstimate
    ? round2(
        input.customCfeEstimate !== undefined && Number.isFinite(input.customCfeEstimate) && input.customCfeEstimate >= 0
          ? input.customCfeEstimate
          : defaultCfeMid,
      )
    : 0;

  const netBeforeIncomeTax = round2(gross - totalUrssaf - paymentFees - cfeEstimate);
  const totalDeductions = round2(totalUrssaf + paymentFees + cfeEstimate);
  const effectiveDeductionRate = gross > 0 ? round2((totalDeductions / gross) * 100) : 0;

  const tvaThresholdUsed =
    input.customTvaThreshold !== undefined && Number.isFinite(input.customTvaThreshold) && input.customTvaThreshold > 0
      ? input.customTvaThreshold
      : preset.tvaThreshold;
  const tvaThresholdEnhancedUsed =
    input.customTvaThresholdEnhanced !== undefined &&
    Number.isFinite(input.customTvaThresholdEnhanced) &&
    input.customTvaThresholdEnhanced > 0
      ? input.customTvaThresholdEnhanced
      : preset.tvaThresholdEnhanced;
  const caMaxThresholdUsed =
    input.customCaMaxThreshold !== undefined && Number.isFinite(input.customCaMaxThreshold) && input.customCaMaxThreshold > 0
      ? input.customCaMaxThreshold
      : preset.caMaxThreshold;

  const tvaRatioPercent = tvaThresholdUsed > 0 ? round2((gross / tvaThresholdUsed) * 100) : 0;

  const alerts: string[] = [];
  if (gross >= caMaxThresholdUsed) {
    alerts.push(
      `Plafond micro-entreprise (${caMaxThresholdUsed.toLocaleString('fr-FR')} €) atteint ou dépassé : risque de sortie du régime micro (à vérifier selon les règles pluriannuelles en vigueur).`,
    );
  }
  if (gross > tvaThresholdEnhancedUsed) {
    alerts.push(
      `Seuil majoré de franchise TVA (${tvaThresholdEnhancedUsed.toLocaleString('fr-FR')} €) dépassé : assujettissement à la TVA dès le jour du dépassement.`,
    );
  } else if (gross > tvaThresholdUsed) {
    alerts.push(
      `Seuil de base de franchise TVA (${tvaThresholdUsed.toLocaleString('fr-FR')} €) dépassé (zone de tolérance jusqu'à ${tvaThresholdEnhancedUsed.toLocaleString('fr-FR')} €) : anticipez la facturation TTC.`,
    );
  } else if (gross >= tvaThresholdUsed * 0.85) {
    alerts.push(
      `Alerte proximité seuil TVA : vous êtes à ${tvaRatioPercent.toFixed(1)} % du seuil de base (${tvaThresholdUsed.toLocaleString('fr-FR')} €).`,
    );
  }

  if (input.paymentProcessor !== 'none' && gross > 0) {
    alerts.push(
      'Rappel micro-entreprise : les cotisations URSSAF sont calculées sur le CA brut encaissé (sans déduction des frais de paiement Stripe / MoR).',
    );
  }

  if (input.includeCfeEstimate && gross <= 5000 && gross > 0) {
    alerts.push('Exonération CFE possible si le CA annuel est inférieur ou égal à 5 000 € (selon conditions légales).');
  }

  alerts.push(
    'Note fiscale : les taux et seuils sont indicatifs et modifiables manuellement — vérifiez la Loi de Finances en vigueur sur impots.gouv.fr et urssaf.fr.',
  );

  return {
    annualGrossRevenue: round2(gross),
    transactionCount,
    socialRateApplied: round2(baseSocialRate * 100),
    socialContributions,
    cfpContribution,
    vflContribution,
    totalUrssaf,
    paymentFees,
    paymentFeeLabel: processor.label,
    cfeEstimate,
    netBeforeIncomeTax,
    effectiveDeductionRate,
    tvaThresholdUsed,
    tvaThresholdEnhancedUsed,
    caMaxThresholdUsed,
    tvaRatioPercent,
    alerts,
    disclaimer: LEGAL_CONSTANTS.disclaimer,
  };
}
