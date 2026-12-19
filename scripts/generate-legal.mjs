import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');
const publicDir = resolve(rootDir, 'public');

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

function loadConfig() {
  const examplePath = resolve(rootDir, 'operator.config.example.json');
  const localPath = resolve(rootDir, 'operator.config.json');
  const base = JSON.parse(readFileSync(examplePath, 'utf8'));
  const local = existsSync(localPath) ? JSON.parse(readFileSync(localPath, 'utf8')) : {};

  const merged = {
    ...base,
    ...local,
  };

  if (process.env.SITE_URL && process.env.SITE_URL.trim()) {
    merged.siteUrl = process.env.SITE_URL.trim().replace(/\/+$/, '');
  } else {
    merged.siteUrl = String(merged.siteUrl || 'https://conformkit-fr.pages.dev').replace(/\/+$/, '');
  }
  if (process.env.OPERATOR_NAME && process.env.OPERATOR_NAME.trim()) {
    merged.operatorName = process.env.OPERATOR_NAME.trim();
    merged.publicationDirector = process.env.OPERATOR_NAME.trim();
  }
  if (process.env.OPERATOR_SIRET && process.env.OPERATOR_SIRET.trim()) {
    merged.siret = process.env.OPERATOR_SIRET.trim();
  }
  if (process.env.OPERATOR_ADDRESS && process.env.OPERATOR_ADDRESS.trim()) {
    merged.address = process.env.OPERATOR_ADDRESS.trim();
  }
  if (process.env.OPERATOR_EMAIL && process.env.OPERATOR_EMAIL.trim()) {
    merged.email = process.env.OPERATOR_EMAIL.trim();
  }
  if (process.env.OPERATOR_HOST && process.env.OPERATOR_HOST.trim()) {
    merged.hostName = process.env.OPERATOR_HOST.trim();
  }

  return merged;
}

const rules = JSON.parse(readFileSync(resolve(rootDir, 'data/rules-fr.json'), 'utf8'));
const config = loadConfig();

const requiredValues = [
  config.operatorName,
  config.siret,
  config.address,
  config.email,
  config.publicationDirector,
];
const hasIncompleteFields = requiredValues.some((v) => String(v || '').includes('[Champ opérateur obligatoire'));

function renderContactEmail(emailValue) {
  const email = String(emailValue || '').trim();
  if (email.includes('[') || !email.includes('@')) {
    return escapeHtml(email);
  }
  return `<a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a>`;
}

function renderPreLaunchBanner() {
  if (!hasIncompleteFields) {
    return '';
  }
  return `
    <div class="warn" role="alert">
      <strong>Mode pré-lancement :</strong> certains champs obligatoires de l'éditeur ne sont pas encore renseignés. Avant toute ouverture commerciale, copiez <code>operator.config.example.json</code> vers <code>operator.config.json</code> (ignoré par Git) ou définissez les variables d'environnement <code>OPERATOR_NAME</code>, <code>OPERATOR_SIRET</code>, <code>OPERATOR_ADDRESS</code> et <code>OPERATOR_EMAIL</code> dans Cloudflare Pages, puis relancez <code>npm run build</code>.
    </div>`;
}

function wrapPage({ slug, title, description, bodyHtml }) {
  const canonicalUrl = `${config.siteUrl}/${slug}/`;
  const html = `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)} | ConformKit FR</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
  <link rel="stylesheet" href="../metiers/styles.css" />
</head>
<body>
  <div class="topbar"><strong>${escapeHtml(rules.privacyStatement)}</strong> · Mis à jour le ${escapeHtml(config.lastUpdated)}</div>
  <main class="wrap">
    <nav aria-label="Fil d'Ariane"><a href="../">← Retour à l'outil ConformKit FR</a> / <span>${escapeHtml(title)}</span></nav>
    <h1>${escapeHtml(title)}</h1>
    ${renderPreLaunchBanner()}
    <div class="warn" role="note">
      <strong>Avertissement :</strong> ${escapeHtml(rules.legalDisclaimer)}
    </div>
    ${bodyHtml}
    <footer>
      <p>
        <a href="../mentions-legales/">Mentions légales</a> ·
        <a href="../confidentialite/">Confidentialité (RGPD)</a> ·
        <a href="../cgv/">CGV B2B</a> ·
        <a href="../">Outil ConformKit FR</a>
      </p>
      <p>${escapeHtml(rules.privacyStatement)} · ${escapeHtml(rules.legalDisclaimer)}</p>
    </footer>
  </main>
</body>
</html>
`;

  if (/\sstyle\s*=\s*["']/i.test(html)) {
    throw new Error(`Attribut style inline détecté dans ${slug}/index.html (incompatible CSP style-src 'self').`);
  }

  const outDir = resolve(publicDir, slug);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(resolve(outDir, 'index.html'), html, 'utf8');
}

wrapPage({
  slug: 'mentions-legales',
  title: 'Mentions légales',
  description: 'Mentions légales ConformKit FR conformément à l’article 1-1 de la LCEN (loi SREN n° 2024-449).',
  bodyHtml: `
    <section class="card">
      <h2>1. Éditeur du site</h2>
      <p>Conformément à l'article 1-1 de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l'économie numérique (LCEN, telle que recodifiée par la loi SREN n° 2024-449 du 21 mai 2024) :</p>
      <ul>
        <li><strong>Identité / Dénomination :</strong> ${escapeHtml(config.operatorName)}</li>
        <li><strong>Statut :</strong> ${escapeHtml(config.operatorStatus)}</li>
        <li><strong>SIRET :</strong> ${escapeHtml(config.siret)}</li>
        <li><strong>Adresse de domiciliation :</strong> ${escapeHtml(config.address)}</li>
        <li><strong>Contact e-mail :</strong> ${renderContactEmail(config.email)}</li>
        <li><strong>Directeur de la publication :</strong> ${escapeHtml(config.publicationDirector)}</li>
      </ul>
    </section>

    <section class="card">
      <h2>2. Hébergement</h2>
      <ul>
        <li><strong>Hébergeur principal :</strong> ${escapeHtml(config.hostName)}</li>
        <li><strong>Adresse :</strong> ${escapeHtml(config.hostAddress)}</li>
        <li><strong>Site web :</strong> <a href="${escapeHtml(config.hostUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(config.hostUrl)}</a></li>
      </ul>
      <p class="note">Hébergement statique sur sous-domaine gratuit sans base de données serveur ni stockage des fichiers analysés par l'utilisateur.</p>
    </section>

    <section class="card">
      <h2>3. Propriété intellectuelle</h2>
      <p>Le code source du moteur technique et de la CLI ouverte (<code>ConformKit FR</code>) est publié sous licence <strong>MIT</strong>. Les textes réglementaires cités proviennent de sources publiques françaises officielles (Légifrance, impots.gouv.fr, service-public.fr, CNIL, URSSAF) diffusées sous Licence Ouverte 2.0. Les modèles payants du Pack Pro font l'objet d'une licence d'utilisation interne non cessible.</p>
    </section>

    <section class="card">
      <h2>4. Nature de l'outil &amp; responsabilité</h2>
      <p><strong>ConformKit FR est un outil technique d'aide à la vérification documentaire</strong> fondé sur un moteur déterministe. Il ne fournit ni conseil juridique, ni conseil fiscal, ni expertise comptable au sens de la loi n° 71-1130 du 31 décembre 1971 et ne remplace en aucun cas un avocat, un expert-comptable ou une Plateforme Agréée (PA) pour la facturation électronique.</p>
    </section>
  `,
});

wrapPage({
  slug: 'confidentialite',
  title: 'Politique de confidentialité (RGPD)',
  description: 'Politique de confidentialité ConformKit FR : fonctionnement 100 % local, zéro cookie publicitaire, conformité RGPD.',
  bodyHtml: `
    <section class="card">
      <h2>1. Responsable de traitement</h2>
      <p>${escapeHtml(config.operatorName)} — SIRET : ${escapeHtml(config.siret)} — Contact : ${renderContactEmail(config.email)}.</p>
    </section>

    <section class="card">
      <h2>2. Principe : minimisation maximale (100 % local)</h2>
      <ul>
        <li><strong>Outils gratuits en ligne :</strong> le validateur Facture 2026, le générateur XML Factur-X, l'audit LCEN/RGPD et le simulateur micro-entreprise s'exécutent <strong>exclusivement dans votre navigateur</strong>. Aucune facture, donnée client, SIREN ou montant saisi n'est transmis ni stocké sur un serveur de ConformKit FR.</li>
        <li><strong>Cookies et traceurs :</strong> aucun cookie publicitaire, aucun traceur tiers et aucun outil de profilage n'est déposé.</li>
        <li><strong>Journaux techniques d'hébergement :</strong> l'hébergeur statique (${escapeHtml(config.hostName)}) traite les métadonnées HTTP techniques strictement nécessaires à la livraison HTTPS et à la protection anti-DDoS (intérêt légitime, art. 6.1.f RGPD).</li>
      </ul>
    </section>

    <section class="card">
      <h2>3. Traitements en cas d'achat ou de contact volontaire</h2>
      <ul>
        <li><strong>Paiement :</strong> en cas de commande via Stripe Payment Links / Checkout, les données bancaires sont collectées directement par <strong>Stripe</strong> en tant que prestataire de paiement (jamais accessibles par ConformKit FR). En cas de virement SEPA B2B, seules les références comptables légales sont traitées.</li>
        <li><strong>Support &amp; Audit Express (149 €) :</strong> les documents transmis volontairement par e-mail pour réalisation d'un Audit Express sont utilisés uniquement pour produire le rapport commandé, puis <strong>supprimés dans un délai maximal de 90 jours</strong> après clôture du suivi écrit de 7 jours.</li>
        <li><strong>Facturation légale :</strong> les factures émises sont conservées <strong>10 ans</strong> (Code de commerce art. L123-22).</li>
      </ul>
    </section>

    <section class="card">
      <h2>4. Vos droits (RGPD &amp; CNIL)</h2>
      <p>Conformément au RGPD et à la loi Informatique et Libertés, vous disposez des droits d'accès, de rectification, d'effacement, d'opposition et de limitation en écrivant à ${renderContactEmail(config.email)}. Vous pouvez également saisir la <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">CNIL</a>.</p>
    </section>
  `,
});

wrapPage({
  slug: 'cgv',
  title: 'Conditions Générales de Vente (B2B)',
  description: 'CGV B2B ConformKit FR : Pack Pro 29 €, Audit Express 149 €, TVA non applicable art. 293 B CGI, paiement Stripe ou SEPA.',
  bodyHtml: `
    <section class="card">
      <h2>1. Champ d'application &amp; clientèle</h2>
      <p>Les présentes Conditions Générales de Vente régissent exclusivement les ventes conclues entre <strong>${escapeHtml(config.operatorName)}</strong> (SIRET : ${escapeHtml(config.siret)}) et tout acheteur <strong>professionnel</strong> agissant pour les besoins de son activité (clientèle <strong>${escapeHtml(config.scopeMode)}</strong>).</p>
      <p class="note">Les ventes aux consommateurs particuliers (B2C) ne sont pas ouvertes dans la version actuelle de lancement. Si une offre B2C est ouverte ultérieurement, un médiateur de la consommation agréé (art. L612-1 C. conso.) et le recueil de renonciation expresse à la rétractation (art. L221-28 13° C. conso.) seront activés au préalable.</p>
    </section>

    <section class="card">
      <h2>2. Offres, périmètre exact et prix</h2>
      <ul>
        <li><strong>Outil gratuit &amp; CLI open-core :</strong> <strong>0 €</strong> (licence MIT).</li>
        <li><strong>Pack Pro — 29 €</strong> <em>(TVA non applicable, art. 293 B du CGI)</em> : archive numérique téléchargeable comprenant modèles de factures 2026 et avoir HTML/PDF, exemple JSON/XML Factur-X EN16931 Minimum, gabarits annotés (mentions légales art. 1-1 LCEN, RGPD, CGV B2B), checklist PA/Chorus Pro et guide CLI locale.</li>
        <li><strong>Audit Express — 149 €</strong> <em>(TVA non applicable, art. 293 B du CGI)</em> : vérification documentaire portant sur <strong>1 site web + 1 à 2 modèles de factures + rapport écrit priorisé avec citations légales + suivi écrit 7 j sous 48–72 h ouvrées, hors conseil juridique (Loi du 31/12/1971)</strong>.</li>
      </ul>
    </section>

    <section class="card">
      <h2>3. Modalités de paiement et facturation</h2>
      <p>Le règlement s'effectue comptant à la commande par <strong>${escapeHtml(config.paymentMethods)}</strong>. Une facture mentionnant <em>« TVA non applicable, art. 293 B du CGI »</em> est transmise par e-mail après encaissement.</p>
      <p>En cas de retard de paiement B2B sur facture payable à échéance, des pénalités égales à 3 fois le taux d'intérêt légal (ou taux BCE + 10 points) ainsi que l'indemnité forfaitaire pour frais de recouvrement de <strong>40 €</strong> (Code de commerce art. L441-10 et D441-5) sont exigibles de plein droit.</p>
    </section>

    <section class="card">
      <h2>4. Livraison &amp; droit de rétractation</h2>
      <p>Le Pack Pro est livré par lien numérique après confirmation de paiement. L'Audit Express est livré par e-mail sous <strong>48 à 72 heures ouvrées</strong> après réception complète des éléments du client (URL du site + 1 à 2 factures).</p>
      <p>S'agissant de ventes <strong>B2B</strong> (hors droit de rétractation consommateur), les commandes confirmées et exécutées ne donnent pas lieu à rétractation. En cas d'erreur technique avérée rendant le fichier inutilisable et non corrigée sous 5 jours ouvrés, un remboursement intégral est effectué.</p>
    </section>

    <section class="card">
      <h2>5. Limitation de responsabilité (Loi du 31/12/1971)</h2>
      <p>Les outils, modèles et rapports produits constituent une <strong>aide technique et documentaire</strong> fondée sur les textes publics cités à la date de vérification. Ils ne constituent ni un conseil juridique, ni une validation fiscale opposable. La responsabilité de l'éditeur ne saurait excéder le montant effectivement payé par le client pour la commande concernée, sauf faute lourde ou dolosive.</p>
    </section>

    <section class="card">
      <h2>6. Droit applicable et juridiction</h2>
      <p>Les présentes CGV sont soumises au <strong>droit français</strong>. Tout litige entre professionnels fera l'objet d'une tentative préalable de résolution amiable par écrit (${renderContactEmail(config.email)}) avant saisine du tribunal compétent du ressort du domicile de l'éditeur.</p>
    </section>
  `,
});

console.log(
  `[generate-legal] OK — 3 pages légales générées dans public/ (mentions-legales, confidentialite, cgv) — mode=${hasIncompleteFields ? 'pré-lancement (champs opérateur à compléter)' : 'complet'}.`,
);
