import professionsData from '../data/professions.json' with { type: 'json' };
import rulesData from '../data/rules-fr.json' with { type: 'json' };
import {
  buildPrintableReportHtml,
  checkProLicenseFormat,
  getCheckoutLinks,
  triggerDownload,
} from './engine/exportKit.ts';
import { generateFacturxXml } from './engine/facturxXml.ts';
import { validateInvoice } from './engine/invoiceValidator.ts';
import { auditSiteCompliance } from './engine/siteCompliance.ts';
import {
  DEFAULT_ACTIVITY_PRESETS,
  PAYMENT_PROCESSORS,
  calculateUrssaf,
} from './engine/urssafCalculator.ts';
import {
  LEGAL_CONSTANTS,
  type ActivityId,
  type ClientType,
  type InvoiceInput,
  type OperationType,
  type PaymentProcessorId,
  type SiteAuditInput,
  type TvaRegime,
  type UrssafInput,
} from './engine/types.ts';
import { escapeHtml, sanitizeUrl } from './utils/escape.ts';

type TabId = 'invoice' | 'site' | 'urssaf' | 'pricing';

const state: {
  activeTab: TabId;
  invoice: InvoiceInput;
  site: SiteAuditInput;
  urssaf: UrssafInput;
  licenseInput: string;
  licenseMessage: string;
  licenseValid: boolean;
} = {
  activeTab: 'invoice',
  invoice: {
    invoiceNumber: 'FAC-2026-0001',
    issueDate: '2026-12-19',
    dueDate: '2027-01-18',
    serviceDate: '2026-12-15',
    currency: 'EUR',
    clientType: 'b2b',
    operationType: 'services',
    tvaRegime: 'franchise_293b',
    tvaMention: 'TVA non applicable, art. 293 B du CGI',
    paymentMethod: 'Virement bancaire',
    paymentTermsText: 'Paiement par virement sous 30 jours à réception de facture',
    latePenaltyText: 'Pénalités de retard : taux BCE + 10 points (minimum 3x taux légal)',
    recoveryFeeMentioned: true,
    deliveryAddressDifferent: false,
    deliveryAddress: '',
    purchaseOrderRef: 'BC-2026-42',
    insuranceMention: '',
    seller: {
      name: 'Atelier Exemple EI',
      address: '12 rue des Lilas',
      postalCode: '69003',
      city: 'Lyon',
      countryCode: 'FR',
      siret: '55210055400013',
      siren: '552100554',
      vatNumber: '',
    },
    buyer: {
      name: 'Société Client SAS',
      address: '45 avenue de la République',
      postalCode: '75011',
      city: 'Paris',
      countryCode: 'FR',
      siren: '732829320',
      vatNumber: '',
    },
    lines: [
      {
        description: 'Développement module web & audit technique (hors conseil juridique)',
        quantity: 3,
        unitPriceHt: 550,
        vatRate: 0,
        unitCode: 'DAY',
      },
    ],
  },
  site: {
    siteName: 'Mon Activité Indépendante',
    siteUrl: 'https://exemple-independant.fr',
    entityType: 'micro_entrepreneur',
    sellsToConsumers: true,
    sellsDigitalContent: true,
    usesAnalyticsOrAdsCookies: false,
    hasContactForm: true,
    hasLegalNoticePage: true,
    hasPublisherIdentity: true,
    hasPublisherContact: true,
    hasHostDetails: false,
    hasSiretInLegalNotice: true,
    hasPrivacyPolicy: true,
    hasRgpdPurposesAndRetention: false,
    hasRgpdRightsAndContact: true,
    hasCookieBannerRefuseEasy: true,
    hasNoPriorTrackerLoading: true,
    hasCgv: false,
    hasWithdrawalNoticeOrWaiver: false,
    hasMediatorInfo: false,
    hasClearPricesAndTva: true,
    hasLegalDisclaimerIfTool: true,
  },
  urssaf: {
    annualGrossRevenue: 32000,
    averageTicketEur: 1200,
    activityId: 'liberal_bnc_ssi',
    hasAcre: false,
    hasVfl: false,
    paymentProcessor: 'stripe_eea',
    includeCfeEstimate: true,
    customCfeEstimate: undefined,
    customSocialRate: undefined,
    customTvaThreshold: undefined,
    customTvaThresholdEnhanced: undefined,
    customCaMaxThreshold: undefined,
  },
  licenseInput: '',
  licenseMessage: '',
  licenseValid: false,
};

function formatEur(value: number): string {
  return value.toLocaleString('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function renderStatusLabel(status: string): string {
  switch (status) {
    case 'conforme':
      return 'Conforme (aucune erreur bloquante)';
    case 'a_corriger':
      return 'Presque conforme (avertissements)';
    case 'partiel':
      return 'Partiel (recommandations)';
    default:
      return 'Non conforme (erreurs bloquantes)';
  }
}

function renderInvoiceTab(): string {
  const inv = state.invoice;
  const result = validateInvoice(inv);
  const xml = generateFacturxXml(inv);

  const linesHtml = inv.lines
    .map(
      (line, idx) => `
      <div class="line-row" data-line-index="${idx}">
        <div class="field desc-col">
          <label for="line-desc-${idx}">Désignation</label>
          <input id="line-desc-${idx}" type="text" data-line-field="description" data-index="${idx}" value="${escapeHtml(line.description)}" />
        </div>
        <div class="field">
          <label for="line-qty-${idx}">Qté</label>
          <input id="line-qty-${idx}" type="number" step="0.01" min="0" data-line-field="quantity" data-index="${idx}" value="${escapeHtml(line.quantity)}" />
        </div>
        <div class="field">
          <label for="line-pu-${idx}">PU HT (€)</label>
          <input id="line-pu-${idx}" type="number" step="0.01" min="0" data-line-field="unitPriceHt" data-index="${idx}" value="${escapeHtml(line.unitPriceHt)}" />
        </div>
        <div class="field">
          <label for="line-vat-${idx}">TVA %</label>
          <input id="line-vat-${idx}" type="number" step="0.1" min="0" max="30" data-line-field="vatRate" data-index="${idx}" value="${escapeHtml(line.vatRate)}" />
        </div>
        <button type="button" class="btn btn-danger" data-action="remove-line" data-index="${idx}" aria-label="Supprimer ligne ${idx + 1}">✕</button>
      </div>`,
    )
    .join('');

  const issuesHtml =
    result.issues.length === 0
      ? '<li class="issue-item ok"><div class="issue-title">Toutes les vérifications déterministes sont passées.</div><div>Pensez tout de même à vérifier votre XML auprès de votre PDP / Chorus Pro.</div></li>'
      : result.issues
          .map((issue) => {
            const safeUrl = sanitizeUrl(issue.officialUrl);
            const sourceLink = safeUrl
              ? ` · <a href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener noreferrer">Source officielle</a>`
              : '';
            return `
            <li class="issue-item ${escapeHtml(issue.severity)}">
              <div class="issue-title">[${escapeHtml(issue.ruleId)}] ${escapeHtml(issue.title)}</div>
              <div>${escapeHtml(issue.message)}</div>
              <div><strong>Correctif :</strong> ${escapeHtml(issue.fix)}</div>
              <div class="issue-meta">${escapeHtml(issue.citation)}${sourceLink}</div>
            </li>`;
          })
          .join('');

  return `
  <div class="grid-2">
    <div>
      <section class="card">
        <h2>Paramètres généraux de la facture 2026</h2>
        <div class="form-grid">
          <div class="field">
            <label for="inv-number">Numéro de facture</label>
            <input id="inv-number" data-inv="invoiceNumber" value="${escapeHtml(inv.invoiceNumber)}" />
          </div>
          <div class="field">
            <label for="inv-po">Réf. bon de commande (PO)</label>
            <input id="inv-po" data-inv="purchaseOrderRef" value="${escapeHtml(inv.purchaseOrderRef ?? '')}" />
          </div>
          <div class="field">
            <label for="inv-issue">Date d'émission</label>
            <input id="inv-issue" type="date" data-inv="issueDate" value="${escapeHtml(inv.issueDate)}" />
          </div>
          <div class="field">
            <label for="inv-due">Date d'échéance</label>
            <input id="inv-due" type="date" data-inv="dueDate" value="${escapeHtml(inv.dueDate)}" />
          </div>
          <div class="field">
            <label for="inv-service">Date réalisation / livraison</label>
            <input id="inv-service" type="date" data-inv="serviceDate" value="${escapeHtml(inv.serviceDate ?? '')}" />
          </div>
          <div class="field">
            <label for="inv-client-type">Type de client</label>
            <select id="inv-client-type" data-inv="clientType">
              <option value="b2b" ${inv.clientType === 'b2b' ? 'selected' : ''}>B2B (Professionnel)</option>
              <option value="b2c" ${inv.clientType === 'b2c' ? 'selected' : ''}>B2C (Particulier)</option>
            </select>
          </div>
          <div class="field">
            <label for="inv-op">Catégorie d'opération (2026)</label>
            <select id="inv-op" data-inv="operationType">
              <option value="services" ${inv.operationType === 'services' ? 'selected' : ''}>Prestations de services</option>
              <option value="biens" ${inv.operationType === 'biens' ? 'selected' : ''}>Livraison de biens</option>
              <option value="mixte" ${inv.operationType === 'mixte' ? 'selected' : ''}>Opération mixte</option>
            </select>
          </div>
          <div class="field">
            <label for="inv-tva-regime">Régime TVA</label>
            <select id="inv-tva-regime" data-inv="tvaRegime">
              <option value="franchise_293b" ${inv.tvaRegime === 'franchise_293b' ? 'selected' : ''}>Franchise en base (art. 293 B CGI)</option>
              <option value="standard" ${inv.tvaRegime === 'standard' ? 'selected' : ''}>TVA standard (assujetti)</option>
              <option value="autoliquidation_ue" ${inv.tvaRegime === 'autoliquidation_ue' ? 'selected' : ''}>Autoliquidation B2B UE</option>
              <option value="autoliquidation_btp" ${inv.tvaRegime === 'autoliquidation_btp' ? 'selected' : ''}>Autoliquidation sous-traitance BTP</option>
            </select>
          </div>
          <div class="field full">
            <label for="inv-tva-mention">Mention TVA affichée</label>
            <input id="inv-tva-mention" data-inv="tvaMention" value="${escapeHtml(inv.tvaMention)}" />
          </div>
          <div class="field full">
            <label for="inv-penalty">Pénalités de retard (obligatoire B2B)</label>
            <input id="inv-penalty" data-inv="latePenaltyText" value="${escapeHtml(inv.latePenaltyText ?? '')}" />
          </div>
          <div class="field full">
            <label class="checkbox-row">
              <input type="checkbox" data-inv-bool="recoveryFeeMentioned" ${inv.recoveryFeeMentioned ? 'checked' : ''} />
              <span>Mentionner l'indemnité forfaitaire de recouvrement de 40 € (art. D441-5 Code de commerce)</span>
            </label>
            <label class="checkbox-row">
              <input type="checkbox" data-inv-bool="deliveryAddressDifferent" ${inv.deliveryAddressDifferent ? 'checked' : ''} />
              <span>Adresse de livraison / chantier différente de l'adresse de facturation</span>
            </label>
          </div>
          ${
            inv.deliveryAddressDifferent
              ? `<div class="field full">
                  <label for="inv-deliv">Adresse de livraison / chantier</label>
                  <input id="inv-deliv" data-inv="deliveryAddress" value="${escapeHtml(inv.deliveryAddress ?? '')}" />
                </div>`
              : ''
          }
        </div>
      </section>

      <section class="card">
        <h2>Vendeur &amp; Acheteur</h2>
        <div class="grid-even">
          <div class="form-grid">
            <div class="field full"><h3>Vendeur</h3></div>
            <div class="field full"><label>Nom / Raison sociale</label><input data-party="seller.name" value="${escapeHtml(inv.seller.name)}" /></div>
            <div class="field full"><label>Adresse</label><input data-party="seller.address" value="${escapeHtml(inv.seller.address)}" /></div>
            <div class="field"><label>Code postal</label><input data-party="seller.postalCode" value="${escapeHtml(inv.seller.postalCode)}" /></div>
            <div class="field"><label>Ville</label><input data-party="seller.city" value="${escapeHtml(inv.seller.city)}" /></div>
            <div class="field"><label>Pays (ISO)</label><input data-party="seller.countryCode" value="${escapeHtml(inv.seller.countryCode)}" /></div>
            <div class="field"><label>SIRET (14 chiffres)</label><input data-party="seller.siret" value="${escapeHtml(inv.seller.siret ?? '')}" /></div>
            <div class="field full"><label>N° TVA intracom. (si assujetti)</label><input data-party="seller.vatNumber" value="${escapeHtml(inv.seller.vatNumber ?? '')}" /></div>
          </div>
          <div class="form-grid">
            <div class="field full"><h3>Acheteur</h3></div>
            <div class="field full"><label>Nom / Raison sociale</label><input data-party="buyer.name" value="${escapeHtml(inv.buyer.name)}" /></div>
            <div class="field full"><label>Adresse</label><input data-party="buyer.address" value="${escapeHtml(inv.buyer.address)}" /></div>
            <div class="field"><label>Code postal</label><input data-party="buyer.postalCode" value="${escapeHtml(inv.buyer.postalCode)}" /></div>
            <div class="field"><label>Ville</label><input data-party="buyer.city" value="${escapeHtml(inv.buyer.city)}" /></div>
            <div class="field"><label>Pays (ISO)</label><input data-party="buyer.countryCode" value="${escapeHtml(inv.buyer.countryCode)}" /></div>
            <div class="field"><label>SIREN client (9 chiffres)</label><input data-party="buyer.siren" value="${escapeHtml(inv.buyer.siren ?? '')}" /></div>
            <div class="field full"><label>N° TVA UE client (si applicable)</label><input data-party="buyer.vatNumber" value="${escapeHtml(inv.buyer.vatNumber ?? '')}" /></div>
          </div>
        </div>
      </section>

      <section class="card">
        <h2>Lignes de facturation</h2>
        ${linesHtml}
        <button type="button" class="btn" data-action="add-line">+ Ajouter une ligne</button>
      </section>
    </div>

    <div>
      <section class="card">
        <h2>Résultat de vérification (en direct)</h2>
        <div class="score-box ${escapeHtml(result.status)}">
          <div>
            <div class="score-label">${escapeHtml(renderStatusLabel(result.status))}</div>
            <div class="muted">${result.errorCount} erreur(s) bloquante(s) · ${result.warningCount} avertissement(s)</div>
          </div>
          <div class="score-value">${result.score}/100</div>
        </div>
        <div class="kpi-grid">
          <div class="kpi"><div class="kpi-label">Total HT</div><div class="kpi-value">${escapeHtml(formatEur(result.totals.totalHt))}</div></div>
          <div class="kpi"><div class="kpi-label">Total TVA</div><div class="kpi-value">${escapeHtml(formatEur(result.totals.totalTva))}</div></div>
          <div class="kpi highlight kpi-full"><div class="kpi-label">Net à payer TTC</div><div class="kpi-value">${escapeHtml(formatEur(result.totals.totalTtc))}</div></div>
        </div>
        <ul class="issue-list">${issuesHtml}</ul>
        <div class="btn-row">
          <button type="button" class="btn btn-primary" data-action="export-xml">Télécharger XML Factur-X</button>
          <button type="button" class="btn" data-action="export-inv-json">Export JSON</button>
          <button type="button" class="btn" data-action="export-inv-md">Export Markdown</button>
          <button type="button" class="btn" data-action="export-inv-html">Rapport imprimable HTML</button>
        </div>
      </section>

      <section class="card">
        <h2>Aperçu XML Factur-X (EN16931 Minimum)</h2>
        <p class="muted m-0">Échappement XML strict actif. À tester auprès de votre PDP / Chorus Pro avant transmission officielle.</p>
        <pre class="code-preview"><code>${escapeHtml(xml)}</code></pre>
      </section>
    </div>
  </div>`;
}

function renderSiteTab(): string {
  const s = state.site;
  const audit = auditSiteCompliance(s);

  const checks: Array<{ key: keyof SiteAuditInput; label: string }> = [
    { key: 'hasLegalNoticePage', label: 'Page « Mentions légales » accessible en pied de page' },
    { key: 'hasPublisherIdentity', label: 'Identité complète éditeur / directeur de publication' },
    { key: 'hasPublisherContact', label: 'Email / contact direct de l’éditeur' },
    { key: 'hasHostDetails', label: 'Coordonnées complètes de l’hébergeur (LCEN art. 1-1, ex-art. 6 III-1)' },
    { key: 'hasSiretInLegalNotice', label: 'Numéro SIREN / SIRET affiché' },
    { key: 'hasPrivacyPolicy', label: 'Politique de confidentialité publiée' },
    { key: 'hasRgpdPurposesAndRetention', label: 'Finalités, bases légales, sous-traitants et durées RGPD' },
    { key: 'hasRgpdRightsAndContact', label: 'Droits des personnes + réclamation CNIL indiqués' },
    { key: 'hasCookieBannerRefuseEasy', label: 'Bandeau cookies avec « Tout refuser » équivalent à « Tout accepter »' },
    { key: 'hasNoPriorTrackerLoading', label: 'Aucun traceur non essentiel chargé avant consentement' },
    { key: 'hasCgv', label: 'CGV accessibles avant commande / paiement' },
    { key: 'hasWithdrawalNoticeOrWaiver', label: 'Rétractation 14 jours ou renonciation expresse (art. L221-28)' },
    { key: 'hasMediatorInfo', label: 'Coordonnées d’un médiateur de la consommation B2C (art. L612-1)' },
    { key: 'hasClearPricesAndTva', label: 'Prix clairs et mention TVA / art. 293 B CGI affichée' },
    { key: 'hasLegalDisclaimerIfTool', label: 'Avertissement « outil technique — non-conseil juridique »' },
  ];

  const issuesHtml = audit.items
    .filter((i) => i.applicable)
    .map(
      (item) => `
      <li class="issue-item ${item.passed ? 'ok' : item.severity}">
        <div class="issue-title">${item.passed ? '✓' : '✕'} ${escapeHtml(item.label)}</div>
        <div>${item.passed ? 'Point validé.' : escapeHtml(item.recommendation)}</div>
        <div class="issue-meta">${escapeHtml(item.citation)}</div>
      </li>`,
    )
    .join('');

  return `
  <div class="grid-2">
    <div>
      <section class="card">
        <h2>Contexte du site audité</h2>
        <div class="form-grid">
          <div class="field">
            <label for="site-name">Nom du site</label>
            <input id="site-name" data-site-text="siteName" value="${escapeHtml(s.siteName)}" />
          </div>
          <div class="field">
            <label for="site-url">URL du site</label>
            <input id="site-url" data-site-text="siteUrl" value="${escapeHtml(s.siteUrl)}" />
          </div>
          <div class="field full">
            <label for="site-entity">Statut juridique</label>
            <select id="site-entity" data-site-text="entityType">
              <option value="micro_entrepreneur" ${s.entityType === 'micro_entrepreneur' ? 'selected' : ''}>Micro-entrepreneur (EI)</option>
              <option value="societe" ${s.entityType === 'societe' ? 'selected' : ''}>Société (SASU, EURL, SAS...)</option>
            </select>
          </div>
          <div class="field full">
            <label class="checkbox-row"><input type="checkbox" data-site-bool="sellsToConsumers" ${s.sellsToConsumers ? 'checked' : ''} /><span>Vend à des particuliers (B2C)</span></label>
            <label class="checkbox-row"><input type="checkbox" data-site-bool="sellsDigitalContent" ${s.sellsDigitalContent ? 'checked' : ''} /><span>Vend des contenus numériques / templates / logiciels</span></label>
            <label class="checkbox-row"><input type="checkbox" data-site-bool="usesAnalyticsOrAdsCookies" ${s.usesAnalyticsOrAdsCookies ? 'checked' : ''} /><span>Utilise des cookies analytics ou pixels publicitaires</span></label>
            <label class="checkbox-row"><input type="checkbox" data-site-bool="hasContactForm" ${s.hasContactForm ? 'checked' : ''} /><span>Collecte des données via formulaire de contact</span></label>
          </div>
        </div>
      </section>

      <section class="card">
        <h2>Checklist LCEN / RGPD / Cookies / CGV</h2>
        ${checks
          .map(
            (c) => `
          <label class="checkbox-row">
            <input type="checkbox" data-site-bool="${escapeHtml(c.key)}" ${s[c.key] ? 'checked' : ''} />
            <span>${escapeHtml(c.label)}</span>
          </label>`,
          )
          .join('')}
      </section>
    </div>

    <div>
      <section class="card">
        <h2>Score déclaratif LCEN / RGPD</h2>
        <div class="score-box ${escapeHtml(audit.status)}">
          <div>
            <div class="score-label">${escapeHtml(renderStatusLabel(audit.status))}</div>
            <div class="muted">${audit.passedCount} validé(s) · ${audit.failedCount} point(s) à traiter</div>
          </div>
          <div class="score-value">${audit.score}/100</div>
        </div>
        <ul class="issue-list">${issuesHtml}</ul>
        <div class="btn-row">
          <button type="button" class="btn btn-primary" data-action="export-site-md">Télécharger brouillon Markdown</button>
          <button type="button" class="btn" data-action="export-site-html">Exporter HTML imprimable</button>
        </div>
      </section>

      <section class="card">
        <h2>Aperçu du brouillon Markdown</h2>
        <pre class="code-preview"><code>${escapeHtml(audit.markdownDraft)}</code></pre>
      </section>
    </div>
  </div>`;
}

function renderUrssafTab(): string {
  const u = state.urssaf;
  const preset = DEFAULT_ACTIVITY_PRESETS[u.activityId];
  const sim = calculateUrssaf(u);
  const progressPct = Math.min(100, sim.tvaRatioPercent);
  const progressClass =
    sim.annualGrossRevenue > sim.tvaThresholdUsed
      ? 'danger'
      : sim.tvaRatioPercent >= 85
        ? 'warn'
        : '';

  return `
  <div class="grid-2">
    <section class="card">
      <h2>Paramètres de simulation micro-entreprise</h2>
      <div class="form-grid">
        <div class="field full">
          <label for="u-activity">Catégorie d'activité</label>
          <select id="u-activity" data-urssaf="activityId">
            ${Object.values(DEFAULT_ACTIVITY_PRESETS)
              .map(
                (p) =>
                  `<option value="${escapeHtml(p.id)}" ${u.activityId === p.id ? 'selected' : ''}>${escapeHtml(p.label)}</option>`,
              )
              .join('')}
          </select>
        </div>
        <div class="field">
          <label for="u-ca">Chiffre d'affaires annuel brut (€)</label>
          <input id="u-ca" type="number" min="0" step="100" data-urssaf-num="annualGrossRevenue" value="${escapeHtml(u.annualGrossRevenue)}" />
        </div>
        <div class="field">
          <label for="u-ticket">Panier moyen par transaction (€)</label>
          <input id="u-ticket" type="number" min="1" step="1" data-urssaf-num="averageTicketEur" value="${escapeHtml(u.averageTicketEur)}" />
        </div>
        <div class="field full">
          <label for="u-proc">Processeur de paiement</label>
          <select id="u-proc" data-urssaf="paymentProcessor">
            ${(Object.keys(PAYMENT_PROCESSORS) as PaymentProcessorId[])
              .map(
                (id) =>
                  `<option value="${escapeHtml(id)}" ${u.paymentProcessor === id ? 'selected' : ''}>${escapeHtml(PAYMENT_PROCESSORS[id].label)}</option>`,
              )
              .join('')}
          </select>
        </div>
        <div class="field full">
          <label class="checkbox-row"><input type="checkbox" data-urssaf-bool="hasAcre" ${u.hasAcre ? 'checked' : ''} /><span>ACRE active (taux réduit 1re année, sous réserve d'éligibilité URSSAF)</span></label>
          <label class="checkbox-row"><input type="checkbox" data-urssaf-bool="hasVfl" ${u.hasVfl ? 'checked' : ''} /><span>Versement libératoire de l'impôt sur le revenu (option VFL)</span></label>
          <label class="checkbox-row"><input type="checkbox" data-urssaf-bool="includeCfeEstimate" ${u.includeCfeEstimate ? 'checked' : ''} /><span>Inclure une provision CFE indicative (année 2+ selon commune)</span></label>
        </div>

        <div class="field full"><h3>Seuils &amp; taux éditables (Loi de Finances)</h3></div>
        <div class="field">
          <label for="u-tva-base">Seuil base franchise TVA (€)</label>
          <input id="u-tva-base" type="number" min="1000" step="100" data-urssaf-opt="customTvaThreshold" placeholder="${escapeHtml(preset.tvaThreshold)}" value="${u.customTvaThreshold ?? ''}" />
        </div>
        <div class="field">
          <label for="u-tva-maj">Seuil majoré TVA (€)</label>
          <input id="u-tva-maj" type="number" min="1000" step="100" data-urssaf-opt="customTvaThresholdEnhanced" placeholder="${escapeHtml(preset.tvaThresholdEnhanced)}" value="${u.customTvaThresholdEnhanced ?? ''}" />
        </div>
        <div class="field">
          <label for="u-ca-max">Plafond micro-entreprise (€)</label>
          <input id="u-ca-max" type="number" min="1000" step="100" data-urssaf-opt="customCaMaxThreshold" placeholder="${escapeHtml(preset.caMaxThreshold)}" value="${u.customCaMaxThreshold ?? ''}" />
        </div>
        <div class="field">
          <label for="u-cfe">Provision CFE manuelle (€)</label>
          <input id="u-cfe" type="number" min="0" step="10" data-urssaf-opt="customCfeEstimate" placeholder="${escapeHtml(Math.round((preset.cfeEstimateMin + preset.cfeEstimateMax) / 2))}" value="${u.customCfeEstimate ?? ''}" />
        </div>
      </div>
      <div class="note-info">
        <strong>Note fiscale :</strong> ${escapeHtml(rulesData.urssafPresets.noteFiscale)}
        <br /><strong>Encaissement 0 €/mois fixe :</strong> privilégiez <strong>Stripe Payment Links / Checkout</strong> pour la carte en ligne et le <strong>virement SEPA direct sur facture B2B</strong> (0 € de frais processeur) pour l'Audit Express. Les taux carte pro / hors EEE et MoR sans abonnement fixe sont indicatifs (dépendent du pays d'émission et de la grille en vigueur).
      </div>
    </section>

    <section class="card">
      <h2>Estimation nette avant impôt sur le revenu</h2>
      <div class="kpi-grid">
        <div class="kpi"><div class="kpi-label">Cotisations URSSAF (${sim.socialRateApplied} % + CFP)</div><div class="kpi-value">${escapeHtml(formatEur(sim.socialContributions + sim.cfpContribution))}</div></div>
        <div class="kpi"><div class="kpi-label">Versement libératoire IR</div><div class="kpi-value">${escapeHtml(formatEur(sim.vflContribution))}</div></div>
        <div class="kpi"><div class="kpi-label">Frais paiement (${sim.transactionCount} tx)</div><div class="kpi-value">${escapeHtml(formatEur(sim.paymentFees))}</div></div>
        <div class="kpi"><div class="kpi-label">CFE estimative indicative</div><div class="kpi-value">${escapeHtml(formatEur(sim.cfeEstimate))}</div></div>
        <div class="kpi highlight kpi-full">
          <div class="kpi-label">Net estimé avant IR (hors VFL déjà déduit) — prélèvement global ${sim.effectiveDeductionRate} %</div>
          <div class="kpi-value">${escapeHtml(formatEur(sim.netBeforeIncomeTax))}</div>
        </div>
      </div>

      <h3>Proximité seuil franchise TVA (${sim.tvaRatioPercent.toFixed(1)} %)</h3>
      <progress class="tva-progress ${progressClass}" max="100" value="${progressPct}" aria-label="Proximité du seuil de franchise TVA">${progressPct.toFixed(1)} %</progress>
      <p class="muted mt-0">
        Base : ${escapeHtml(sim.tvaThresholdUsed.toLocaleString('fr-FR'))} € · Majoré : ${escapeHtml(sim.tvaThresholdEnhancedUsed.toLocaleString('fr-FR'))} € · Plafond micro : ${escapeHtml(sim.caMaxThresholdUsed.toLocaleString('fr-FR'))} €
      </p>

      <h3>Alertes &amp; rappels</h3>
      <ul class="alert-list">
        ${sim.alerts.map((a) => `<li>${escapeHtml(a)}</li>`).join('')}
      </ul>
      <div class="btn-row">
        <button type="button" class="btn btn-primary" data-action="export-urssaf-json">Exporter simulation JSON</button>
      </div>
    </section>
  </div>`;
}

function renderPricingTab(): string {
  const links = getCheckoutLinks();
  const proButton = links.proUrl
    ? `<a class="btn btn-primary" href="${escapeHtml(links.proUrl)}" target="_blank" rel="noopener noreferrer">Commander le Pack Pro — 29 €</a>`
    : `<button type="button" class="btn btn-primary" disabled>Checkout Stripe non configuré (mode aperçu)</button>`;

  const auditButton = links.auditUrl
    ? `<a class="btn btn-primary" href="${escapeHtml(links.auditUrl)}" target="_blank" rel="noopener noreferrer">Réserver l'Audit Express — 149 €</a>`
    : `<button type="button" class="btn btn-primary" disabled>Checkout Stripe non configuré (mode aperçu)</button>`;

  return `
  <div class="grid-3">
    <section class="card pricing-card">
      <div>
        <span class="status-pill">Open-core local</span>
        <div class="price">0 € <small>/ illimité</small></div>
        <p class="muted">Code moteur &amp; CLI sous licence MIT.</p>
        <ul class="feature-list">
          <li>Validateur Facture 2026 &amp; score /100 en direct</li>
          <li>Générateur XML Factur-X EN16931 Minimum</li>
          <li>Audit déclaratif LCEN / RGPD / CNIL</li>
          <li>Simulateur micro-entreprise configurable</li>
          <li>100 % local dans le navigateur</li>
        </ul>
      </div>
      <button type="button" class="btn" data-action="go-invoice">Utiliser l'outil gratuit</button>
    </section>

    <section class="card pricing-card featured">
      <div>
        <span class="status-pill primary">Paiement unique</span>
        <div class="price">29 € <small>TVA non applicable, art. 293 B du CGI</small></div>
        <p class="muted"><strong>Pack Pro</strong> — modèles prêts à personnaliser.</p>
        <ul class="feature-list">
          <li>Modèles Mentions légales, Politique RGPD &amp; CGV annotés</li>
          <li>Pack de modèles Facture B2B/B2C &amp; Avoir 2026</li>
          <li>Checklist contrôle qualité PA / PDP / Chorus Pro</li>
          <li>Scripts CLI prêts pour CI locale</li>
          <li>Livraison numérique immédiate</li>
        </ul>
      </div>
      <div>
        ${proButton}
        <p class="muted card-footnote">Paiement sans abonnement fixe : <strong>Stripe Payment Link</strong> (ou virement SEPA B2B sur facture). En B2C, renonciation expresse à la rétractation requise pour contenu numérique immédiat (art. L221-28 13°).</p>
      </div>
    </section>

    <section class="card pricing-card">
      <div>
        <span class="status-pill">Accompagnement humain</span>
        <div class="price">149 € <small>TVA non applicable, art. 293 B du CGI</small></div>
        <p class="muted"><strong>Audit Express</strong> — vérification documentaire complète.</p>
        <ul class="feature-list">
          <li>1 site web + 1 à 2 modèles de factures</li>
          <li>Rapport écrit priorisé avec citations légales</li>
          <li>Suivi écrit 7 jours sous 48–72 h ouvrées</li>
          <li>Relecture humaine systématique avant envoi</li>
          <li>Hors conseil juridique (Loi du 31/12/1971)</li>
        </ul>
      </div>
      <div>
        ${auditButton}
        <p class="muted card-footnote">Encaissement sans abonnement fixe : virement SEPA B2B sur facture (0 € de frais processeur) ou Stripe Payment Link.</p>
      </div>
    </section>
  </div>

  <section class="card">
    <h2>Activer une clé Pack Pro locale (vérification de format)</h2>
    <p class="muted mt-0">
      <strong>Transparence sécurité :</strong> cette application étant 100 % statique sans serveur, la vérification ci-dessous contrôle uniquement le <em>format</em> de la clé (<code>CKFR-XXXX-XXXX-XXXX</code>) et n'est pas cryptographique.
    </p>
    <div class="license-row">
      <input id="license-key" class="license-input" type="text" placeholder="CKFR-XXXX-XXXX-XXXX" value="${escapeHtml(state.licenseInput)}" />
      <button type="button" class="btn btn-primary" data-action="check-license">Vérifier le format</button>
    </div>
    ${
      state.licenseMessage
        ? `<div class="note-info ${state.licenseValid ? 'ok' : 'warn'}">${escapeHtml(state.licenseMessage)}</div>`
        : ''
    }
  </section>`;
}

function renderApp(): void {
  const root = document.getElementById('app');
  if (!root) {
    return;
  }

  let bodyHtml = '';
  switch (state.activeTab) {
    case 'invoice':
      bodyHtml = renderInvoiceTab();
      break;
    case 'site':
      bodyHtml = renderSiteTab();
      break;
    case 'urssaf':
      bodyHtml = renderUrssafTab();
      break;
    case 'pricing':
      bodyHtml = renderPricingTab();
      break;
  }

  const metiersLinks = professionsData.professions
    .map(
      (p) =>
        `<a class="metier-link" href="./metiers/${encodeURIComponent(p.slug)}/">${escapeHtml(p.name)}</a>`,
    )
    .join('');

  root.innerHTML = `
  <div class="topbar">
    <strong>Confidentialité garantie :</strong> ${escapeHtml(LEGAL_CONSTANTS.privacyStatement)} · Règles vérifiées le ${escapeHtml(rulesData.lastVerifiedDate)} (v${escapeHtml(rulesData.version)}).
  </div>
  <div class="shell">
    <header class="hero">
      <div>
        <div class="brand">
          <div class="brand-mark" aria-hidden="true">CK</div>
          <h1>ConformKit FR</h1>
        </div>
        <p class="hero-sub">
          Vérification technique des mentions factures 2026, export XML Factur-X EN16931 Minimum, audit LCEN/RGPD et simulateur micro-entreprise — exécuté intégralement sur votre appareil.
        </p>
      </div>
      <div class="privacy-badge">● Zéro serveur · Zéro tracking</div>
    </header>

    <div class="disclaimer-banner" role="note">
      <strong>Avertissement légal :</strong> ${escapeHtml(LEGAL_CONSTANTS.disclaimer)}
    </div>

    <nav class="tabs" role="tablist" aria-label="Modules ConformKit FR">
      <button type="button" role="tab" class="tab-btn" data-tab="invoice" aria-selected="${state.activeTab === 'invoice'}">Facture 2026 &amp; Factur-X</button>
      <button type="button" role="tab" class="tab-btn" data-tab="site" aria-selected="${state.activeTab === 'site'}">Audit Site LCEN / RGPD</button>
      <button type="button" role="tab" class="tab-btn" data-tab="urssaf" aria-selected="${state.activeTab === 'urssaf'}">Simulateur Micro-Entreprise</button>
      <button type="button" role="tab" class="tab-btn" data-tab="pricing" aria-selected="${state.activeTab === 'pricing'}">Pack Pro 29 € / Audit 149 €</button>
    </nav>

    <main>${bodyHtml}</main>

    <section class="card mt-lg">
      <h2>Guides de conformité par métier</h2>
      <p class="muted m-0">Checklists dédiées, pièges fréquents, exemples chiffrés et FAQ par profession :</p>
      <div class="metiers-grid">${metiersLinks}</div>
    </section>

    <footer class="footer">
      <p><a href="./mentions-legales/">Mentions légales</a> · <a href="./confidentialite/">Confidentialité (RGPD)</a> · <a href="./cgv/">CGV B2B</a></p>
      <p><strong>${escapeHtml(LEGAL_CONSTANTS.privacyStatement)}</strong> · ${escapeHtml(LEGAL_CONSTANTS.disclaimer)}</p>
      <p>Sources officielles : <a href="https://www.legifrance.gouv.fr" target="_blank" rel="noopener noreferrer">Légifrance</a> · <a href="https://www.impots.gouv.fr" target="_blank" rel="noopener noreferrer">impots.gouv.fr</a> · <a href="https://www.service-public.fr" target="_blank" rel="noopener noreferrer">service-public.fr</a> · <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">CNIL</a> · <a href="https://www.autoentrepreneur.urssaf.fr" target="_blank" rel="noopener noreferrer">URSSAF</a></p>
    </footer>
  </div>`;

  bindEvents(root);
}

function bindEvents(root: HTMLElement): void {
  root.querySelectorAll<HTMLButtonElement>('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab as TabId | undefined;
      if (tab) {
        state.activeTab = tab;
        renderApp();
      }
    });
  });

  root.querySelectorAll<HTMLInputElement | HTMLSelectElement>('[data-inv]').forEach((el) => {
    el.addEventListener('change', () => {
      const key = el.dataset.inv as keyof InvoiceInput | undefined;
      if (!key) return;
      if (key === 'clientType') {
        state.invoice.clientType = el.value as ClientType;
      } else if (key === 'operationType') {
        state.invoice.operationType = el.value as OperationType;
      } else if (key === 'tvaRegime') {
        state.invoice.tvaRegime = el.value as TvaRegime;
        if (state.invoice.tvaRegime === 'franchise_293b') {
          state.invoice.tvaMention = 'TVA non applicable, art. 293 B du CGI';
        } else if (state.invoice.tvaRegime === 'autoliquidation_ue') {
          state.invoice.tvaMention = 'Autoliquidation — art. 283-2 du CGI';
        } else if (state.invoice.tvaRegime === 'autoliquidation_btp') {
          state.invoice.tvaMention = 'Autoliquidation — art. 283-2 nonies du CGI';
        } else {
          state.invoice.tvaMention = 'TVA applicable selon taux indiqué';
        }
      } else if (key === 'invoiceNumber') {
        state.invoice.invoiceNumber = el.value;
      } else if (key === 'issueDate') {
        state.invoice.issueDate = el.value;
      } else if (key === 'dueDate') {
        state.invoice.dueDate = el.value;
      } else if (key === 'serviceDate') {
        state.invoice.serviceDate = el.value;
      } else if (key === 'tvaMention') {
        state.invoice.tvaMention = el.value;
      } else if (key === 'latePenaltyText') {
        state.invoice.latePenaltyText = el.value;
      } else if (key === 'purchaseOrderRef') {
        state.invoice.purchaseOrderRef = el.value;
      } else if (key === 'deliveryAddress') {
        state.invoice.deliveryAddress = el.value;
      }
      renderApp();
    });
  });

  root.querySelectorAll<HTMLInputElement>('[data-inv-bool]').forEach((el) => {
    el.addEventListener('change', () => {
      const key = el.dataset.invBool;
      if (key === 'recoveryFeeMentioned') {
        state.invoice.recoveryFeeMentioned = el.checked;
      } else if (key === 'deliveryAddressDifferent') {
        state.invoice.deliveryAddressDifferent = el.checked;
      }
      renderApp();
    });
  });

  root.querySelectorAll<HTMLInputElement>('[data-party]').forEach((el) => {
    el.addEventListener('change', () => {
      const spec = el.dataset.party;
      if (!spec) return;
      const [partyKey, fieldKey] = spec.split('.') as ['seller' | 'buyer', keyof InvoiceInput['seller']];
      if ((partyKey === 'seller' || partyKey === 'buyer') && fieldKey) {
        state.invoice[partyKey][fieldKey] = el.value;
        if (partyKey === 'seller' && fieldKey === 'siret') {
          state.invoice.seller.siren = el.value.replace(/\s+/g, '').slice(0, 9);
        }
        renderApp();
      }
    });
  });

  root.querySelectorAll<HTMLInputElement>('[data-line-field]').forEach((el) => {
    el.addEventListener('change', () => {
      const idx = Number(el.dataset.index);
      const field = el.dataset.lineField;
      const line = state.invoice.lines[idx];
      if (!line || !field) return;
      if (field === 'description') line.description = el.value;
      if (field === 'quantity') line.quantity = Number(el.value);
      if (field === 'unitPriceHt') line.unitPriceHt = Number(el.value);
      if (field === 'vatRate') line.vatRate = Number(el.value);
      renderApp();
    });
  });

  root.querySelectorAll<HTMLInputElement | HTMLSelectElement>('[data-site-text]').forEach((el) => {
    el.addEventListener('change', () => {
      const key = el.dataset.siteText;
      if (key === 'siteName') state.site.siteName = el.value;
      if (key === 'siteUrl') state.site.siteUrl = el.value;
      if (key === 'entityType') state.site.entityType = el.value as SiteAuditInput['entityType'];
      renderApp();
    });
  });

  root.querySelectorAll<HTMLInputElement>('[data-site-bool]').forEach((el) => {
    el.addEventListener('change', () => {
      const key = el.dataset.siteBool as keyof SiteAuditInput | undefined;
      if (key && typeof state.site[key] === 'boolean') {
        (state.site[key] as boolean) = el.checked;
        renderApp();
      }
    });
  });

  root.querySelectorAll<HTMLSelectElement>('[data-urssaf]').forEach((el) => {
    el.addEventListener('change', () => {
      const key = el.dataset.urssaf;
      if (key === 'activityId') state.urssaf.activityId = el.value as ActivityId;
      if (key === 'paymentProcessor') state.urssaf.paymentProcessor = el.value as PaymentProcessorId;
      renderApp();
    });
  });

  root.querySelectorAll<HTMLInputElement>('[data-urssaf-num]').forEach((el) => {
    el.addEventListener('change', () => {
      const key = el.dataset.urssafNum;
      const val = Number(el.value);
      if (key === 'annualGrossRevenue') state.urssaf.annualGrossRevenue = Number.isFinite(val) ? val : 0;
      if (key === 'averageTicketEur') state.urssaf.averageTicketEur = Number.isFinite(val) && val > 0 ? val : 1;
      renderApp();
    });
  });

  root.querySelectorAll<HTMLInputElement>('[data-urssaf-opt]').forEach((el) => {
    el.addEventListener('change', () => {
      const key = el.dataset.urssafOpt;
      const raw = el.value.trim();
      const val = raw === '' ? undefined : Number(raw);
      if (key === 'customTvaThreshold') state.urssaf.customTvaThreshold = val;
      if (key === 'customTvaThresholdEnhanced') state.urssaf.customTvaThresholdEnhanced = val;
      if (key === 'customCaMaxThreshold') state.urssaf.customCaMaxThreshold = val;
      if (key === 'customCfeEstimate') state.urssaf.customCfeEstimate = val;
      renderApp();
    });
  });

  root.querySelectorAll<HTMLInputElement>('[data-urssaf-bool]').forEach((el) => {
    el.addEventListener('change', () => {
      const key = el.dataset.urssafBool;
      if (key === 'hasAcre') state.urssaf.hasAcre = el.checked;
      if (key === 'hasVfl') state.urssaf.hasVfl = el.checked;
      if (key === 'includeCfeEstimate') state.urssaf.includeCfeEstimate = el.checked;
      renderApp();
    });
  });

  root.querySelectorAll<HTMLButtonElement>('[data-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const action = btn.dataset.action;
      if (action === 'add-line') {
        state.invoice.lines.push({
          description: 'Nouvelle prestation',
          quantity: 1,
          unitPriceHt: 250,
          vatRate: state.invoice.tvaRegime === 'standard' ? 20 : 0,
          unitCode: 'C62',
        });
        renderApp();
      } else if (action === 'remove-line') {
        const idx = Number(btn.dataset.index);
        if (state.invoice.lines.length > 1) {
          state.invoice.lines.splice(idx, 1);
          renderApp();
        }
      } else if (action === 'export-xml') {
        const xml = generateFacturxXml(state.invoice);
        triggerDownload(`facturx-${state.invoice.invoiceNumber}.xml`, xml, 'application/xml');
      } else if (action === 'export-inv-json') {
        const res = validateInvoice(state.invoice);
        triggerDownload(
          `audit-facture-${state.invoice.invoiceNumber}.json`,
          JSON.stringify({ invoice: state.invoice, validation: res }, null, 2),
          'application/json',
        );
      } else if (action === 'export-inv-md') {
        const res = validateInvoice(state.invoice);
        const md = [
          `# Audit Facture — ${state.invoice.invoiceNumber}`,
          '',
          `> ${LEGAL_CONSTANTS.privacyStatement}`,
          `> ${LEGAL_CONSTANTS.disclaimer}`,
          '',
          `- **Score :** ${res.score}/100 (${res.status})`,
          `- **Total HT :** ${formatEur(res.totals.totalHt)}`,
          `- **Total TVA :** ${formatEur(res.totals.totalTva)}`,
          `- **Total TTC :** ${formatEur(res.totals.totalTtc)}`,
          '',
          '## Anomalies et recommandations',
          ...(res.issues.length === 0
            ? ['- Aucune anomalie détectée.']
            : res.issues.map((i) => `- **[${i.ruleId}]** ${i.title} : ${i.fix} (${i.citation})`)),
          '',
        ].join('\n');
        triggerDownload(`audit-facture-${state.invoice.invoiceNumber}.md`, md, 'text/markdown');
      } else if (action === 'export-inv-html') {
        const res = validateInvoice(state.invoice);
        const html = buildPrintableReportHtml(`Audit Facture ${state.invoice.invoiceNumber}`, [
          {
            heading: 'Synthèse',
            body: `Score : ${res.score}/100 (${res.status})\nTotal HT : ${formatEur(res.totals.totalHt)}\nTotal TVA : ${formatEur(res.totals.totalTva)}\nTotal TTC : ${formatEur(res.totals.totalTtc)}`,
          },
          {
            heading: 'Points vérifiés',
            body:
              res.issues.length === 0
                ? 'Aucune anomalie détectée sur les règles vérifiées.'
                : res.issues.map((i) => `[${i.severity.toUpperCase()}] ${i.ruleId} — ${i.title}\n  ${i.message}\n  Correctif : ${i.fix}\n  Réf. : ${i.citation}`).join('\n\n'),
          },
        ]);
        triggerDownload(`audit-facture-${state.invoice.invoiceNumber}.html`, html, 'text/html');
      } else if (action === 'export-site-md') {
        const audit = auditSiteCompliance(state.site);
        triggerDownload(`audit-site-${state.site.siteName}.md`, audit.markdownDraft, 'text/markdown');
      } else if (action === 'export-site-html') {
        const audit = auditSiteCompliance(state.site);
        const html = buildPrintableReportHtml(`Audit Site LCEN/RGPD — ${state.site.siteName}`, [
          { heading: 'Synthèse', body: `Score déclaratif : ${audit.score}/100 (${audit.status})\nValidés : ${audit.passedCount}\nÀ traiter : ${audit.failedCount}` },
          { heading: 'Brouillon structuré', body: audit.markdownDraft },
        ]);
        triggerDownload(`audit-site-${state.site.siteName}.html`, html, 'text/html');
      } else if (action === 'export-urssaf-json') {
        const sim = calculateUrssaf(state.urssaf);
        triggerDownload(
          'simulation-micro-entreprise.json',
          JSON.stringify({ input: state.urssaf, result: sim }, null, 2),
          'application/json',
        );
      } else if (action === 'go-invoice') {
        state.activeTab = 'invoice';
        renderApp();
      } else if (action === 'check-license') {
        const inputEl = document.getElementById('license-key') as HTMLInputElement | null;
        state.licenseInput = inputEl?.value ?? '';
        const check = checkProLicenseFormat(state.licenseInput);
        state.licenseValid = check.validFormat;
        state.licenseMessage = check.message;
        renderApp();
      }
    });
  });
}

renderApp();
