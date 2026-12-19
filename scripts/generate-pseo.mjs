import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');
const publicDir = resolve(rootDir, 'public');
const metiersDir = resolve(publicDir, 'metiers');

const siteUrl = (process.env.SITE_URL || 'https://conformkit-fr.pages.dev').replace(/\/+$/, '');
const rules = JSON.parse(readFileSync(resolve(rootDir, 'data/rules-fr.json'), 'utf8'));
const professionsData = JSON.parse(readFileSync(resolve(rootDir, 'data/professions.json'), 'utf8'));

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

function escapeXml(value) {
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
        return '&apos;';
      default:
        return ch;
    }
  });
}

function safeJsonLd(obj) {
  return JSON.stringify(obj).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
}

function formatEur(n) {
  return Number(n).toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
}

const standaloneCss = `:root {
  --bg: #f4f7f8;
  --surface: #ffffff;
  --border: #d8e1e8;
  --text: #0f172a;
  --muted: #475569;
  --primary: #0f766e;
  --primary-soft: #ecfdf5;
  --warn-bg: #fffbeb;
  --warn-border: #fde68a;
}
* { box-sizing: border-box; }
body { margin: 0; font-family: 'Segoe UI', system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); line-height: 1.6; }
a { color: var(--primary); text-decoration: none; }
a:hover { text-decoration: underline; }
.topbar { background: #0f172a; color: #f8fafc; text-align: center; padding: 0.55rem 1rem; font-size: 0.85rem; }
.wrap { max-width: 900px; margin: 0 auto; padding: 1.5rem 1rem 3rem; }
.card { background: var(--surface); border: 1px solid var(--border); border-radius: 10px; padding: 1.25rem; margin-bottom: 1rem; }
.warn { background: var(--warn-bg); border: 1px solid var(--warn-border); border-radius: 8px; padding: 0.8rem 1rem; font-size: 0.88rem; color: #78350f; margin-bottom: 1rem; }
h1 { margin: 0.4rem 0 0.6rem; font-size: 1.7rem; line-height: 1.25; }
h2 { margin: 0 0 0.65rem; font-size: 1.18rem; color: var(--primary); }
ul { margin: 0.3rem 0; padding-left: 1.2rem; }
li { margin-bottom: 0.35rem; }
.kpi { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0.75rem; margin: 0.75rem 0; }
.kpi > div { background: var(--primary-soft); border: 1px solid #99f6e4; border-radius: 8px; padding: 0.75rem; }
.kpi strong { display: block; font-size: 1.15rem; color: #065f46; }
.note { font-size: 0.86rem; color: var(--muted); margin-bottom: 0; }
.cta { display: inline-block; background: var(--primary); color: #fff; padding: 0.65rem 1.1rem; border-radius: 8px; font-weight: 600; margin-top: 0.5rem; }
.cta:hover { background: #115e59; text-decoration: none; }
.links { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 0.5rem; }
.links a { background: #fff; border: 1px solid var(--border); border-radius: 6px; padding: 0.35rem 0.65rem; font-size: 0.85rem; }
.faq dt { font-weight: 700; margin-top: 0.75rem; }
.faq dd { margin: 0.25rem 0 0; color: var(--muted); }
footer { margin-top: 2rem; font-size: 0.82rem; color: var(--muted); border-top: 1px solid var(--border); padding-top: 1rem; }
@media (max-width: 640px) { .kpi { grid-template-columns: 1fr; } }
`;

mkdirSync(metiersDir, { recursive: true });
writeFileSync(resolve(metiersDir, 'styles.css'), standaloneCss, 'utf8');

const generatedUrls = [
  `${siteUrl}/`,
  `${siteUrl}/mentions-legales/`,
  `${siteUrl}/confidentialite/`,
  `${siteUrl}/cgv/`,
];

for (const prof of professionsData.professions) {
  const dir = resolve(metiersDir, prof.slug);
  mkdirSync(dir, { recursive: true });
  const canonicalUrl = `${siteUrl}/metiers/${prof.slug}/`;
  generatedUrls.push(canonicalUrl);

  const jsonLdGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: `ConformKit FR — ${prof.name}`,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        inLanguage: 'fr-FR',
        description: prof.metaDescription,
        url: canonicalUrl,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'EUR',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: prof.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  const relatedLinks = professionsData.professions
    .filter((other) => other.slug !== prof.slug)
    .slice(0, 4)
    .map((other) => `<a href="../${encodeURIComponent(other.slug)}/">${escapeHtml(other.name)}</a>`)
    .join('\n          ');

  const html = `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(prof.headline)} | ConformKit FR</title>
  <meta name="description" content="${escapeHtml(prof.metaDescription)}" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
  <link rel="stylesheet" href="../styles.css" />
  <script type="application/ld+json">${safeJsonLd(jsonLdGraph)}</script>
</head>
<body>
  <div class="topbar"><strong>${escapeHtml(rules.privacyStatement)}</strong> · Mis à jour le ${escapeHtml(rules.lastVerifiedDate)}</div>
  <main class="wrap">
    <nav aria-label="Fil d'Ariane"><a href="../../">← Retour à l'outil ConformKit FR</a> / <span>${escapeHtml(prof.name)}</span></nav>
    <h1>${escapeHtml(prof.headline)}</h1>
    <p>${escapeHtml(prof.summary)}</p>

    <div class="warn" role="note">
      <strong>Avertissement :</strong> ${escapeHtml(rules.legalDisclaimer)}
    </div>

    <section class="card">
      <h2>Obligations clés (${escapeHtml(prof.name)})</h2>
      <ul>
        ${prof.obligations.map((o) => `<li>${escapeHtml(o)}</li>`).join('\n        ')}
      </ul>
    </section>

    <section class="card">
      <h2>Pièges fréquents à éviter</h2>
      <ul>
        ${prof.pitfalls.map((p) => `<li>${escapeHtml(p)}</li>`).join('\n        ')}
      </ul>
    </section>

    <section class="card">
      <h2>Exemple chiffré réaliste (indicatif)</h2>
      <p>${escapeHtml(prof.example.scenario)}</p>
      <div class="kpi">
        <div><span>CA brut encaissé</span><strong>${escapeHtml(formatEur(prof.example.grossRevenue))}</strong></div>
        <div><span>Estimation URSSAF / CFP</span><strong>${escapeHtml(formatEur(prof.example.urssafEstimate))}</strong></div>
        <div><span>Reste avant IR / CFE</span><strong>${escapeHtml(formatEur(prof.example.netBeforeTax))}</strong></div>
      </div>
      <p class="note">${escapeHtml(prof.example.note)}</p>
    </section>

    <section class="card">
      <h2>Questions fréquentes — ${escapeHtml(prof.name)}</h2>
      <dl class="faq">
        ${prof.faqs.map((f) => `<dt>${escapeHtml(f.question)}</dt><dd>${escapeHtml(f.answer)}</dd>`).join('\n        ')}
      </dl>
    </section>

    <section class="card">
      <h2>Vérifier vos documents en local (0 €)</h2>
      <p>Testez votre facture 2026, générez un XML Factur-X EN16931 Minimum et simulez vos seuils TVA directement dans votre navigateur — sans aucune création de compte.</p>
      <a class="cta" href="../../">Ouvrir le vérificateur ConformKit FR</a>
    </section>

    <section class="card">
      <h2>Autres guides métiers</h2>
      <div class="links">
          ${relatedLinks}
      </div>
    </section>

    <footer>
      <p><a href="../../mentions-legales/">Mentions légales</a> · <a href="../../confidentialite/">Confidentialité (RGPD)</a> · <a href="../../cgv/">CGV B2B</a></p>
      <p>${escapeHtml(rules.privacyStatement)} · ${escapeHtml(rules.legalDisclaimer)}</p>
      <p>Sources : <a href="https://www.legifrance.gouv.fr" target="_blank" rel="noopener noreferrer">Légifrance</a> · <a href="https://www.impots.gouv.fr" target="_blank" rel="noopener noreferrer">impots.gouv.fr</a> · <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">CNIL</a></p>
    </footer>
  </main>
</body>
</html>
`;

  if (/\sstyle\s*=/i.test(html)) {
    throw new Error(`[generate-pseo] Attribut style inline interdit (CSP style-src 'self') détecté dans ${prof.slug}`);
  }
  writeFileSync(resolve(dir, 'index.html'), html, 'utf8');
}

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${generatedUrls
  .map(
    (url) => `  <url>
    <loc>${escapeXml(url)}</loc>
    <lastmod>${escapeXml(rules.lastVerifiedDate)}</lastmod>
  </url>`,
  )
  .join('\n')}
</urlset>
`;
writeFileSync(resolve(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');

const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;
writeFileSync(resolve(publicDir, 'robots.txt'), robotsTxt, 'utf8');

console.log(
  `[generate-pseo] OK — ${professionsData.professions.length} pages générées dans public/metiers/, sitemap.xml (${generatedUrls.length} URLs) et robots.txt mis à jour.`,
);
