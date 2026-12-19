import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { generateFacturxXml } from '../src/engine/facturxXml.ts';
import { validateInvoice } from '../src/engine/invoiceValidator.ts';
import { auditSiteCompliance } from '../src/engine/siteCompliance.ts';
import { LEGAL_CONSTANTS } from '../src/engine/types.ts';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');

function printUsage() {
  console.log(`Usage : node scripts/audit-cli.mjs [options]

Options :
  --sample             Audite samples/sample-invoice.json et samples/sample-site.json
  --invoice <fichier>  Audite une facture JSON
  --site <fichier>     Audite une checklist de site JSON
  --xml                Affiche aussi le XML Factur-X (avec --invoice ou --sample)
  --format md|json     Format de sortie (défaut : md)
  --help               Affiche cette aide

Codes sortie :
  0  Conforme (aucune erreur bloquante)
  2  Anomalies bloquantes détectées
  1  Erreur d'usage ou d'entrée/sortie

${LEGAL_CONSTANTS.privacyStatement}
${LEGAL_CONSTANTS.disclaimer}`);
}

function parseArgs(argv) {
  const opts = {
    sample: false,
    invoicePath: null,
    sitePath: null,
    includeXml: false,
    format: 'md',
    help: false,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') {
      opts.help = true;
    } else if (arg === '--sample') {
      opts.sample = true;
    } else if (arg === '--xml') {
      opts.includeXml = true;
    } else if (arg === '--invoice') {
      i += 1;
      if (!argv[i]) throw new Error('Option --invoice requiert un chemin de fichier.');
      opts.invoicePath = argv[i];
    } else if (arg === '--site') {
      i += 1;
      if (!argv[i]) throw new Error('Option --site requiert un chemin de fichier.');
      opts.sitePath = argv[i];
    } else if (arg === '--format') {
      i += 1;
      const fmt = argv[i];
      if (fmt !== 'md' && fmt !== 'json') {
        throw new Error(`Format invalide "${String(fmt)}" (attendu : md ou json).`);
      }
      opts.format = fmt;
    } else {
      throw new Error(`Argument inconnu : ${arg}`);
    }
  }
  return opts;
}

function readJson(filePath) {
  return JSON.parse(readFileSync(resolve(filePath), 'utf8'));
}

function renderMarkdown(report) {
  const lines = [
    '# Rapport ConformKit FR (CLI locale)',
    '',
    `> **Confidentialité :** ${LEGAL_CONSTANTS.privacyStatement}`,
    `> **Avertissement :** ${LEGAL_CONSTANTS.disclaimer}`,
    '',
  ];

  if (report.invoice) {
    const inv = report.invoice;
    lines.push('## Facture 2026');
    lines.push(`- **Score :** ${inv.score}/100 (\`${inv.status}\`)`);
    lines.push(`- **Total HT :** ${inv.totals.totalHt.toFixed(2)} €`);
    lines.push(`- **Total TVA :** ${inv.totals.totalTva.toFixed(2)} €`);
    lines.push(`- **Total TTC :** ${inv.totals.totalTtc.toFixed(2)} €`);
    lines.push(`- **Erreurs bloquantes :** ${inv.errorCount} · **Avertissements :** ${inv.warningCount}`);
    if (inv.issues.length > 0) {
      lines.push('');
      for (const issue of inv.issues) {
        lines.push(`- **[${issue.severity.toUpperCase()} · ${issue.ruleId}]** ${issue.title} — ${issue.fix} (${issue.citation})`);
      }
    }
    lines.push('');
  }

  if (report.site) {
    const s = report.site;
    lines.push('## Audit Site LCEN / RGPD');
    lines.push(`- **Score déclaratif :** ${s.score}/100 (\`${s.status}\`)`);
    lines.push(`- **Validés :** ${s.passedCount} · **À corriger :** ${s.failedCount}`);
    const failed = s.items.filter((item) => item.applicable && !item.passed);
    if (failed.length > 0) {
      lines.push('');
      for (const item of failed) {
        lines.push(`- **[${item.severity.toUpperCase()} · ${item.id}]** ${item.label} — ${item.recommendation} (${item.citation})`);
      }
    }
    lines.push('');
  }

  if (report.facturxXml) {
    lines.push('## Aperçu XML Factur-X (EN16931 Minimum)');
    lines.push('```xml');
    lines.push(report.facturxXml.trimEnd());
    lines.push('```');
    lines.push('');
  }

  return lines.join('\n');
}

try {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    printUsage();
    process.exit(0);
  }
  if (!opts.sample && !opts.invoicePath && !opts.sitePath) {
    printUsage();
    process.exit(1);
  }

  const invoiceFile = opts.invoicePath ?? (opts.sample ? resolve(rootDir, 'samples/sample-invoice.json') : null);
  const siteFile = opts.sitePath ?? (opts.sample ? resolve(rootDir, 'samples/sample-site.json') : null);

  const report = {
    privacyStatement: LEGAL_CONSTANTS.privacyStatement,
    disclaimer: LEGAL_CONSTANTS.disclaimer,
    invoice: null,
    site: null,
    facturxXml: null,
  };

  let hasBlocking = false;

  if (invoiceFile) {
    const invData = readJson(invoiceFile);
    const invResult = validateInvoice(invData);
    report.invoice = invResult;
    if (!invResult.compliant) {
      hasBlocking = true;
    }
    if (opts.includeXml) {
      report.facturxXml = generateFacturxXml(invData);
    }
  }

  if (siteFile) {
    const siteData = readJson(siteFile);
    const siteResult = auditSiteCompliance(siteData);
    report.site = siteResult;
    if (siteResult.status === 'non_conforme') {
      hasBlocking = true;
    }
  }

  if (opts.format === 'json') {
    console.log(JSON.stringify(report, null, 2));
  } else {
    console.log(renderMarkdown(report));
  }

  process.exit(hasBlocking ? 2 : 0);
} catch (err) {
  console.error(`[audit-cli] Erreur : ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
}
