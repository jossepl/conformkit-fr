/**
 * Types partagés du moteur ConformKit FR (syntaxe TypeScript strictement erasable).
 * Aucun enum, aucun namespace, aucune parameter property.
 */

export type OperationType = 'biens' | 'services' | 'mixte';
export type ClientType = 'b2b' | 'b2c';
export type TvaRegime = 'franchise_293b' | 'standard' | 'autoliquidation_ue' | 'autoliquidation_btp';
export type Severity = 'error' | 'warning' | 'info';

export interface InvoiceParty {
  name: string;
  address: string;
  city: string;
  postalCode: string;
  countryCode: string;
  siren?: string;
  siret?: string;
  vatNumber?: string;
  legalForm?: string;
  email?: string;
}

export interface InvoiceLine {
  description: string;
  quantity: number;
  unitPriceHt: number;
  vatRate: number;
  unitCode?: string;
}

export interface InvoiceInput {
  invoiceNumber: string;
  issueDate: string; // YYYY-MM-DD
  dueDate: string; // YYYY-MM-DD
  serviceDate?: string; // YYYY-MM-DD
  currency: string;
  clientType: ClientType;
  operationType: OperationType;
  tvaRegime: TvaRegime;
  tvaMention: string;
  paymentMethod?: string;
  paymentTermsText?: string;
  latePenaltyText?: string;
  recoveryFeeMentioned: boolean;
  deliveryAddressDifferent?: boolean;
  deliveryAddress?: string;
  purchaseOrderRef?: string;
  insuranceMention?: string;
  seller: InvoiceParty;
  buyer: InvoiceParty;
  lines: InvoiceLine[];
  declaredTotalHt?: number;
  declaredTotalTva?: number;
  declaredTotalTtc?: number;
}

export interface ValidationIssue {
  ruleId: string;
  severity: Severity;
  title: string;
  message: string;
  fix: string;
  citation: string;
  officialUrl: string;
  penaltyWeight: number;
}

export interface InvoiceTotals {
  totalHt: number;
  totalTva: number;
  totalTtc: number;
  linesCount: number;
}

export interface InvoiceValidationResult {
  score: number;
  compliant: boolean;
  status: 'conforme' | 'a_corriger' | 'non_conforme';
  totals: InvoiceTotals;
  issues: ValidationIssue[];
  errorCount: number;
  warningCount: number;
  disclaimer: string;
  privacyStatement: string;
}

export interface SiteAuditInput {
  siteName: string;
  siteUrl: string;
  entityType: 'micro_entrepreneur' | 'societe';
  sellsToConsumers: boolean;
  sellsDigitalContent: boolean;
  usesAnalyticsOrAdsCookies: boolean;
  hasContactForm: boolean;
  // Éléments présents
  hasLegalNoticePage: boolean;
  hasPublisherIdentity: boolean;
  hasPublisherContact: boolean;
  hasHostDetails: boolean;
  hasSiretInLegalNotice: boolean;
  hasPrivacyPolicy: boolean;
  hasRgpdPurposesAndRetention: boolean;
  hasRgpdRightsAndContact: boolean;
  hasCookieBannerRefuseEasy: boolean;
  hasNoPriorTrackerLoading: boolean;
  hasCgv: boolean;
  hasWithdrawalNoticeOrWaiver: boolean;
  hasMediatorInfo: boolean;
  hasClearPricesAndTva: boolean;
  hasLegalDisclaimerIfTool: boolean;
}

export interface SiteAuditItem {
  id: string;
  category: 'lcen' | 'rgpd' | 'cookies' | 'cgv' | 'transparence';
  label: string;
  passed: boolean;
  applicable: boolean;
  severity: Severity;
  citation: string;
  recommendation: string;
  officialUrl: string;
}

export interface SiteAuditResult {
  score: number;
  status: 'conforme' | 'partiel' | 'non_conforme';
  passedCount: number;
  failedCount: number;
  items: SiteAuditItem[];
  markdownDraft: string;
  disclaimer: string;
  privacyStatement: string;
}

export type ActivityId = 'vente_bic' | 'service_bic' | 'liberal_bnc_ssi' | 'liberal_bnc_cipav';
export type PaymentProcessorId = 'stripe_eea' | 'stripe_commercial' | 'mor_percent' | 'none';

export interface ActivityPreset {
  id: ActivityId;
  label: string;
  socialRate: number;
  acreRate: number;
  vflRate: number;
  cfpRate: number;
  tvaThreshold: number;
  tvaThresholdEnhanced: number;
  caMaxThreshold: number;
  cfeEstimateMin: number;
  cfeEstimateMax: number;
}

export interface UrssafInput {
  annualGrossRevenue: number;
  averageTicketEur: number;
  activityId: ActivityId;
  hasAcre: boolean;
  hasVfl: boolean;
  paymentProcessor: PaymentProcessorId;
  includeCfeEstimate: boolean;
  customCfeEstimate?: number;
  customSocialRate?: number;
  customTvaThreshold?: number;
  customTvaThresholdEnhanced?: number;
  customCaMaxThreshold?: number;
}

export interface UrssafResult {
  annualGrossRevenue: number;
  transactionCount: number;
  socialRateApplied: number;
  socialContributions: number;
  cfpContribution: number;
  vflContribution: number;
  totalUrssaf: number;
  paymentFees: number;
  paymentFeeLabel: string;
  cfeEstimate: number;
  netBeforeIncomeTax: number;
  effectiveDeductionRate: number;
  tvaThresholdUsed: number;
  tvaThresholdEnhancedUsed: number;
  caMaxThresholdUsed: number;
  tvaRatioPercent: number;
  alerts: string[];
  disclaimer: string;
}

export interface LegalConstants {
  disclaimer: string;
  privacyStatement: string;
}

export const LEGAL_CONSTANTS: LegalConstants = {
  disclaimer:
    'Outil technique d\'aide à la vérification — ne constitue pas un conseil juridique ou fiscal (Loi du 31/12/1971).',
  privacyStatement: '100 % local dans votre navigateur — aucune donnée envoyée.',
};
