export interface AuditExpressCounts {
  p0: number;
  p1: number;
  p2: number;
  invoices: number;
  siteAudited: boolean;
}

export interface AuditExpressResult {
  markdown: string;
  html: string;
  counts: AuditExpressCounts;
}

export function buildAuditExpressReport(input: {
  clientName: string;
  reportDate?: string;
  site: Record<string, unknown> | null;
  invoices: Record<string, unknown>[];
}): AuditExpressResult;
