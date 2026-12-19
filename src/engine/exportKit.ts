import { escapeHtml, sanitizeFilename, sanitizeUrl } from '../utils/escape.ts';
import { LEGAL_CONSTANTS } from './types.ts';

export interface CheckoutLinks {
  proUrl: string;
  auditUrl: string;
  contactUrl: string;
}

/**
 * Lit les liens de paiement externes configurés via variables d'environnement Vite.
 * Aucune URL de paiement ni clé API codée en dur.
 */
export function getCheckoutLinks(): CheckoutLinks {
  const env = (import.meta as { env?: Record<string, string | undefined> }).env ?? {};
  return {
    proUrl: sanitizeUrl(env.VITE_CHECKOUT_URL_PRO),
    auditUrl: sanitizeUrl(env.VITE_CHECKOUT_URL_AUDIT),
    contactUrl: sanitizeUrl(env.VITE_CONTACT_URL),
  };
}

export interface LicenseCheckResult {
  validFormat: boolean;
  message: string;
}

/**
 * Vérification locale de FORMAT d'une clé Pack Pro (NON cryptographique côté client).
 *
 * Honnêteté sécurité : une application 100 % statique client-side sans serveur ne peut
 * pas empêcher le contournement d'une clé de licence. Cette fonction sert uniquement à
 * éviter les fautes de saisie et à déverrouiller les gabarits locaux Pack Pro.
 * La validation de paiement faisant foi est assurée par le webhook serveur (api/stripe-webhook.ts).
 */
export function checkProLicenseFormat(rawKey: string): LicenseCheckResult {
  const normalized = rawKey.trim().toUpperCase();
  const re = /^CKFR-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/;
  if (!normalized) {
    return {
      validFormat: false,
      message: 'Saisissez votre clé au format CKFR-XXXX-XXXX-XXXX.',
    };
  }
  if (!re.test(normalized)) {
    return {
      validFormat: false,
      message: 'Format invalide. Attendu : CKFR-XXXX-XXXX-XXXX (caractères alphanumériques majuscules).',
    };
  }
  return {
    validFormat: true,
    message:
      'Format de clé reconnu localement (vérification de format non cryptographique côté client).',
  };
}

export function triggerDownload(filename: string, content: string, mimeType: string): void {
  const safeName = sanitizeFilename(filename, 'export.txt');
  const blob = new Blob([content], { type: `${mimeType};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = safeName;
  anchor.rel = 'noopener';
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function buildPrintableReportHtml(title: string, sections: Array<{ heading: string; body: string }>): string {
  const safeTitle = escapeHtml(title);
  const bodyHtml = sections
    .map(
      (section) =>
        `<section><h2>${escapeHtml(section.heading)}</h2><pre>${escapeHtml(section.body)}</pre></section>`,
    )
    .join('\n');

  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${safeTitle} — ConformKit FR</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; color: #0f172a; max-width: 820px; margin: 2rem auto; padding: 0 1.25rem; line-height: 1.5; }
    header { border-bottom: 2px solid #0f766e; padding-bottom: 0.75rem; margin-bottom: 1.5rem; }
    .badge { display: inline-block; font-size: 0.8rem; background: #ecfdf5; color: #065f46; border: 1px solid #a7f3d0; padding: 0.2rem 0.6rem; border-radius: 4px; }
    section { margin-bottom: 1.25rem; border: 1px solid #e2e8f0; border-radius: 8px; padding: 1rem; background: #f8fafc; }
    h1 { margin: 0 0 0.4rem; font-size: 1.5rem; }
    h2 { margin: 0 0 0.6rem; font-size: 1.1rem; color: #0f766e; }
    pre { margin: 0; white-space: pre-wrap; word-break: break-word; font-family: ui-monospace, SFMono-Regular, monospace; font-size: 0.88rem; }
    footer { margin-top: 2rem; padding-top: 0.75rem; border-top: 1px solid #cbd5e1; font-size: 0.82rem; color: #475569; }
    @media print { body { margin: 0; } section { break-inside: avoid; } }
  </style>
</head>
<body>
  <header>
    <h1>${safeTitle}</h1>
    <span class="badge">${escapeHtml(LEGAL_CONSTANTS.privacyStatement)}</span>
  </header>
  ${bodyHtml}
  <footer>
    <p><strong>Avertissement :</strong> ${escapeHtml(LEGAL_CONSTANTS.disclaimer)}</p>
  </footer>
</body>
</html>
`;
}
