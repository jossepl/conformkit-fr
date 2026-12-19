import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { generateFacturxXml } from '../src/engine/facturxXml.ts';
import { validateInvoice } from '../src/engine/invoiceValidator.ts';
import { auditSiteCompliance } from '../src/engine/siteCompliance.ts';
import { LEGAL_CONSTANTS } from '../src/engine/types.ts';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => {
    switch (ch) {
      case '&':
        return '&amp;';
      case '<':
        return '&lt;';
      case '>':
        return '&gt;';
      case '"':
        return '&quot;';
      case "'":
        return '&#39;';
      default:
        return ch;
    }
  });
}

function escapeMdInline(value) {
  return String(value ?? '').replace(/[\r\n]+/g, ' ').replace(/[<>]/g, (ch) => (ch === '<' ? '&lt;' : '&gt;'));
}

function formatDateFr(iso) {
  return String(iso || new Date().toISOString().slice(0, 10));
}

export function buildAuditExpressReport({
  clientName,
  reportDate,
  site,
  invoices,
}) {
  const safeClient = String(clientName || 'Client B2B').trim();
  const dateStr = formatDateFr(reportDate);
  const siteResult = site ? auditSiteCompliance(site) : null;
  const invoiceResults = (Array.isArray(invoices) ? invoices : []).map((inv, idx) => {
    const validation = validateInvoice(inv);
    let xmlValid = false;
    let xmlLength = 0;
    try {
      const xml = generateFacturxXml(inv);
      xmlValid = xml.includes('CrossIndustryInvoice') && xml.includes('urn:factur-x.eu:1p0:minimum');
      xmlLength = xml.length;
    } catch {
      xmlValid = false;
    }
    return {
      label: inv?.invoiceNumber || `Facture #${idx + 1}`,
      validation,
      xmlValid,
      xmlLength,
    };
  });

  const p0 = [];
  const p1 = [];
  const p2 = [];

  for (const ir of invoiceResults) {
    for (const issue of ir.validation.issues) {
      const entry = {
        source: `Facture ${ir.label}`,
        code: issue.ruleId,
        title: issue.title,
        action: issue.fix,
        citation: issue.citation,
      };
      if (issue.severity === 'error') p0.push(entry);
      else if (issue.severity === 'warning') p1.push(entry);
      else p2.push(entry);
    }
  }

  if (siteResult) {
    for (const item of siteResult.items) {
      if (item.applicable && !item.passed) {
        const entry = {
          source: `Site ${site.siteName || site.siteUrl || ''}`.trim(),
          code: item.id,
          title: item.label,
          action: item.recommendation,
          citation: item.citation,
        };
        if (item.severity === 'error') p0.push(entry);
        else if (item.severity === 'warning') p1.push(entry);
        else p2.push(entry);
      }
    }
  }

  const mdLines = [
    `# Rapport d'Audit Express — ${escapeMdInline(safeClient)}`,
    '',
    `> **Date :** ${dateStr} · **Périmètre :** 1 site web + 1 à 2 modèles de factures + suivi écrit 7 jours (livraison 48–72 h ouvrées)`,
    `> **Confidentialité :** ${LEGAL_CONSTANTS.privacyStatement} · Suppression des pièces jointes clients sous 90 jours.`,
    `> **Avertissement légal :** ${LEGAL_CONSTANTS.disclaimer}`,
    '',
    '## Checklist QA humaine obligatoire (à supprimer avant envoi au client)',
    '- [ ] Vérifier manuellement les captures/URLs du site client et confirmer chaque constat P0/P1.',
    '- [ ] Vérifier l’absence de toute formulation interdite (« garanti conforme », « validé juridiquement »).',
    '- [ ] Confirmer que la recommandation reste strictement documentaire/technique (Loi du 31/12/1971).',
    '- [ ] Supprimer cette section avant d’expédier le rapport au client (PDF ou Markdown).',
    '',
    '## 1. Synthèse exécutive',
    '',
    `| Constat | Nombre |`,
    `| :--- | :---: |`,
    `| **P0 — Bloquants à corriger en priorité** | **${p0.length}** |`,
    `| **P1 — Avertissements / points de vigilance** | **${p1.length}** |`,
    `| **P2 — Bonnes pratiques** | **${p2.length}** |`,
    '',
  ];

  if (invoiceResults.length > 0) {
    mdLines.push('### Résultats factures analysées');
    for (const ir of invoiceResults) {
      mdLines.push(
        `- **${escapeMdInline(ir.label)}** : **${ir.validation.score}/100** (\`${ir.validation.status}\`) — Total TTC : \`${ir.validation.totals.totalTtc.toFixed(2)} €\` — XML Factur-X EN16931 Minimum : ${ir.xmlValid ? `généré (${ir.xmlLength} octets)` : 'erreur de génération'}`,
      );
    }
    mdLines.push('');
  }

  if (siteResult) {
    mdLines.push('### Résultat audit site (LCEN / RGPD / CGV)');
    mdLines.push(
      `- **${escapeMdInline(site.siteName || 'Site web')}** (\`${escapeMdInline(site.siteUrl || 'N/A')}\`) : **${siteResult.score}/100** (\`${siteResult.status}\`) — Validés : ${siteResult.passedCount} · À corriger : ${siteResult.failedCount}`,
    );
    mdLines.push('');
  }

  const renderGroupMd = (title, items) => {
    mdLines.push(`## ${title}`);
    if (items.length === 0) {
      mdLines.push('- Aucun point détecté dans cette catégorie.');
    } else {
      for (const item of items) {
        mdLines.push(
          `- **[${escapeMdInline(item.source)} · ${escapeMdInline(item.code)}]** ${escapeMdInline(item.title)} — *Action :* ${escapeMdInline(item.action)} (*Réf. :* ${escapeMdInline(item.citation)})`,
        );
      }
    }
    mdLines.push('');
  };

  renderGroupMd('2. Priorité P0 — Anomalies bloquantes', p0);
  renderGroupMd('3. Priorité P1 — Avertissements', p1);
  renderGroupMd('4. Priorité P2 — Bonnes pratiques', p2);

  mdLines.push('## 5. Suivi écrit inclus (7 jours)');
  mdLines.push(
    'Après réception de ce rapport, vous disposez d’un **suivi écrit par e-mail pendant 7 jours calendaires** pour toute question de compréhension sur les points relevés ou re-vérification rapide d’une correction appliquée.',
  );
  mdLines.push('');
  mdLines.push(
    `*Note importante : la génération d'un aperçu XML Factur-X EN16931 Minimum est un pré-contrôle technique pédagogique et ne remplace pas l'envoi via une Plateforme Agréée (PA) immatriculée.*`,
  );

  const renderGroupHtml = (title, items, badgeClass) => `
    <section class="card">
      <h2>${escapeHtml(title)} (${items.length})</h2>
      ${
        items.length === 0
          ? '<p class="muted">Aucun point détecté dans cette catégorie.</p>'
          : `<ul>${items
              .map(
                (i) =>
                  `<li><span class="badge ${badgeClass}">${escapeHtml(i.code)}</span> <strong>${escapeHtml(i.source)} — ${escapeHtml(i.title)}</strong><br />Action : ${escapeHtml(i.action)}<br /><span class="cite">Référence : ${escapeHtml(i.citation)}</span></li>`,
              )
              .join('')}</ul>`
      }
    </section>`;

  const html = `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Audit Express — ${escapeHtml(safeClient)} | ConformKit FR</title>
  <style>
    :root { color-scheme: light; }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: 'Segoe UI', system-ui, -apple-system, sans-serif; background: #f4f7f8; color: #0f172a; line-height: 1.55; }
    .wrap { max-width: 880px; margin: 0 auto; padding: 24px 16px 40px; }
    .header { background: #0f172a; color: #f8fafc; border-radius: 10px; padding: 20px 24px; margin-bottom: 16px; }
    .header h1 { margin: 0 0 6px; font-size: 1.5rem; }
    .header p { margin: 0; font-size: 0.9rem; color: #cbd5e1; }
    .card { background: #ffffff; border: 1px solid #d8e1e8; border-radius: 10px; padding: 18px 20px; margin-bottom: 14px; }
    .warn { background: #fffbeb; border: 1px solid #fde68a; border-radius: 8px; padding: 12px 14px; margin-bottom: 14px; font-size: 0.88rem; color: #78350f; }
    .kpis { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
    .kpi { border: 1px solid #d8e1e8; border-radius: 8px; padding: 12px; text-align: center; }
    .kpi strong { display: block; font-size: 1.45rem; }
    h2 { margin: 0 0 10px; font-size: 1.1rem; color: #0f766e; }
    ul { margin: 0; padding-left: 18px; }
    li { margin-bottom: 10px; }
    .badge { display: inline-block; font-size: 0.72rem; font-weight: 700; padding: 2px 7px; border-radius: 999px; margin-right: 6px; }
    .p0 { background: #fee2e2; color: #991b1b; }
    .p1 { background: #fef3c7; color: #92400e; }
    .p2 { background: #e0f2fe; color: #075985; }
    .cite { font-size: 0.82rem; color: #475569; }
    .muted { color: #475569; margin: 0; }
    footer { font-size: 0.8rem; color: #475569; margin-top: 20px; border-top: 1px solid #d8e1e8; padding-top: 12px; }
    @media print { body { background: #fff; } .card, .header { break-inside: avoid; } }
  </style>
</head>
<body>
  <main class="wrap">
    <header class="header">
      <h1>Rapport d'Audit Express — ${escapeHtml(safeClient)}</h1>
      <p>ConformKit FR · Date : ${escapeHtml(dateStr)} · Périmètre : 1 site web + 1 à 2 modèles de factures + suivi écrit 7 j</p>
    </header>
    <div class="warn" role="note">
      <strong>Avertissement légal :</strong> ${escapeHtml(LEGAL_CONSTANTS.disclaimer)}<br />
      <strong>Confidentialité :</strong> ${escapeHtml(LEGAL_CONSTANTS.privacyStatement)} Les pièces reçues par e-mail pour cet audit sont supprimées sous 90 jours.
    </div>
    <section class="card">
      <h2>1. Synthèse exécutive</h2>
      <div class="kpis">
        <div class="kpi"><strong>${p0.length}</strong><span>P0 Bloquants</span></div>
        <div class="kpi"><strong>${p1.length}</strong><span>P1 Avertissements</span></div>
        <div class="kpi"><strong>${p2.length}</strong><span>P2 Bonnes pratiques</span></div>
      </div>
      <ul>
        ${invoiceResults
          .map(
            (ir) =>
              `<li><strong>${escapeHtml(ir.label)}</strong> : ${ir.validation.score}/100 (<code>${escapeHtml(ir.validation.status)}</code>) — Total TTC : ${escapeHtml(ir.validation.totals.totalTtc.toFixed(2))} € — XML Factur-X Minimum : ${ir.xmlValid ? `généré (${ir.xmlLength} octets)` : 'erreur'}</li>`,
          )
          .join('')}
        ${
          siteResult
            ? `<li><strong>Site ${escapeHtml(site.siteName || site.siteUrl || '')}</strong> : ${siteResult.score}/100 (<code>${escapeHtml(siteResult.status)}</code>) — ${siteResult.passedCount} validés / ${siteResult.failedCount} à corriger</li>`
            : ''
        }
      </ul>
    </section>
    ${renderGroupHtml('2. Priorité P0 — Anomalies bloquantes', p0, 'p0')}
    ${renderGroupHtml('3. Priorité P1 — Avertissements', p1, 'p1')}
    ${renderGroupHtml('4. Priorité P2 — Bonnes pratiques', p2, 'p2')}
    <section class="card">
      <h2>5. Suivi écrit inclus (7 jours)</h2>
      <p class="muted">Vous disposez d'un suivi écrit par e-mail pendant 7 jours calendaires après envoi de ce rapport pour clarifier tout point relevé ou re-contrôler une correction appliquée.</p>
    </section>
    <footer>
      <p>Ce document est une vérification technique et documentaire destinée à un usage interne. Pour tout conseil juridique ou fiscal personnalisé, consultez un avocat ou un expert-comptable. L'aperçu XML Factur-X EN16931 Minimum ne remplace pas une Plateforme Agréée (PA).</p>
    </footer>
  </main>
</body>
</html>
`;

  return {
    markdown: mdLines.join('\n'),
    html,
    counts: {
      p0: p0.length,
      p1: p1.length,
      p2: p2.length,
      invoices: invoiceResults.length,
      siteAudited: Boolean(siteResult),
    },
  };
}

function parseCliArgs(argv) {
  const opts = {
    sample: false,
    clientName: 'Client Démo SAS',
    sitePath: null,
    invoicePaths: [],
    outDir: null,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--sample') {
      opts.sample = true;
    } else if (arg === '--client') {
      opts.clientName = argv[++i];
    } else if (arg === '--site') {
      opts.sitePath = argv[++i];
    } else if (arg === '--invoice' || arg === '--invoice2') {
      opts.invoicePaths.push(argv[++i]);
    } else if (arg === '--out') {
      opts.outDir = argv[++i];
    } else if (arg === '--help' || arg === '-h') {
      console.log(`Usage :
  node scripts/generate-audit-report.mjs --sample
  node scripts/generate-audit-report.mjs --client "Société X" --site site.json --invoice inv1.json [--invoice2 inv2.json] --out audits-clients/societe-x`);
      process.exit(0);
    } else {
      throw new Error(`Argument inconnu : ${arg}`);
    }
  }
  return opts;
}

const isMain = process.argv[1] && resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url));
if (isMain) {
  const opts = parseCliArgs(process.argv.slice(2));
  const sitePath = opts.sitePath ?? (opts.sample ? resolve(rootDir, 'samples/sample-site.json') : null);
  const invoicePaths =
    opts.invoicePaths.length > 0
      ? opts.invoicePaths
      : opts.sample
        ? [
            resolve(rootDir, 'samples/sample-invoice.json'),
            resolve(rootDir, 'samples/sample-invoice-noncompliant.json'),
          ]
        : [];
  const outDir = resolve(opts.outDir ?? (opts.sample ? resolve(rootDir, 'audits-clients/sample-audit') : 'audits-clients/rapport'));

  if (!sitePath && invoicePaths.length === 0) {
    throw new Error('Fournissez --sample ou au moins --site / --invoice.');
  }

  const site = sitePath ? JSON.parse(readFileSync(resolve(sitePath), 'utf8')) : null;
  const invoices = invoicePaths.map((p) => JSON.parse(readFileSync(resolve(p), 'utf8')));
  const report = buildAuditExpressReport({
    clientName: opts.sample ? 'Société Démo (Échantillon Audit Express)' : opts.clientName,
    reportDate: new Date().toISOString().slice(0, 10),
    site,
    invoices,
  });

  mkdirSync(outDir, { recursive: true });
  writeFileSync(resolve(outDir, 'rapport-audit-express.md'), report.markdown, 'utf8');
  writeFileSync(resolve(outDir, 'rapport-audit-express.html'), report.html, 'utf8');
  console.log(
    `[generate-audit-report] OK — ${outDir} (P0=${report.counts.p0}, P1=${report.counts.p1}, P2=${report.counts.p2}, factures=${report.counts.invoices})`,
  );
}
