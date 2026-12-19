export interface ValidateRulesResult {
  valid: boolean;
  errors: string[];
  ageDays: number | null;
}

export function parseIsoDate(dateStr: string): Date | null;
export function isHttpsUrl(value: unknown): boolean;
export function validateRulesPayload(
  rules: unknown,
  professions: unknown,
  nowDate?: Date,
): ValidateRulesResult;
