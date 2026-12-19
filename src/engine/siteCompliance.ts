import {
  LEGAL_CONSTANTS,
  type SiteAuditInput,
  type SiteAuditItem,
  type SiteAuditResult,
} from './types.ts';

/**
 * Audit checklist déterministe LCEN / RGPD / Cookies CNIL / CGV & médiation B2C.
 * Génère également un brouillon structuré Markdown avec champs [À COMPLÉTER].
 */
export function auditSiteCompliance(input: SiteAuditInput): SiteAuditResult {
  const items: SiteAuditItem[] = [
    {
      id: 'SITE-LCEN-001',
      category: 'lcen',
      label: 'Page « Mentions légales » accessible en un clic',
      passed: input.hasLegalNoticePage,
      applicable: true,
      severity: 'error',
      citation: 'Loi n°2004-575 (LCEN) art. 1-1 (ex-art. 6 III-1, loi SREN n°2024-449)',
      recommendation: 'Ajoutez un lien permanent « Mentions légales » dans le pied de page.',
      officialUrl: 'https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000049604586',
    },
    {
      id: 'SITE-LCEN-002',
      category: 'lcen',
      label: 'Identité complète de l’éditeur / directeur de publication',
      passed: input.hasPublisherIdentity,
      applicable: true,
      severity: 'error',
      citation: 'Loi n°2004-575 (LCEN) art. 1-1-1° (ex-art. 6 III-1-1°)',
      recommendation:
        input.entityType === 'micro_entrepreneur'
          ? 'Indiquez vos nom, prénom, adresse du domicile professionnel et mention Entrepreneur Individuel (EI).'
          : 'Indiquez la dénomination sociale, forme juridique, capital social, RCS et nom du directeur de publication.',
      officialUrl: 'https://www.service-public.fr/professionnels-entreprises/vosdroits/F31228',
    },
    {
      id: 'SITE-LCEN-003',
      category: 'lcen',
      label: 'Coordonnées directes de contact (email / téléphone)',
      passed: input.hasPublisherContact,
      applicable: true,
      severity: 'error',
      citation: 'LCEN art. 1-1 (ex-art. 6 III-1) ; Directive commerce électronique',
      recommendation: 'Publiez une adresse email professionnelle fonctionnelle et un moyen de contact direct.',
      officialUrl: 'https://www.service-public.fr/professionnels-entreprises/vosdroits/F31228',
    },
    {
      id: 'SITE-LCEN-004',
      category: 'lcen',
      label: 'Coordonnées complètes de l’hébergeur (nom, raison sociale, adresse, téléphone)',
      passed: input.hasHostDetails,
      applicable: true,
      severity: 'error',
      citation: 'LCEN art. 1-1-2° (ex-art. 6 III-1-2°)',
      recommendation: 'Indiquez l’identité et l’adresse exacte de votre hébergeur (ex. Cloudflare, Netlify, GitHub, OVH).',
      officialUrl: 'https://www.service-public.fr/professionnels-entreprises/vosdroits/F31228',
    },
    {
      id: 'SITE-LCEN-005',
      category: 'lcen',
      label: 'Numéro SIREN / SIRET visible dans les mentions légales',
      passed: input.hasSiretInLegalNotice,
      applicable: true,
      severity: 'error',
      citation: 'Code de commerce art. R123-237',
      recommendation: 'Faites figurer votre numéro SIREN/SIRET et votre inscription RNE (ou RCS/RM).',
      officialUrl: 'https://www.service-public.fr/professionnels-entreprises/vosdroits/F31228',
    },
    {
      id: 'SITE-RGPD-001',
      category: 'rgpd',
      label: 'Politique de confidentialité dédiée',
      passed: input.hasPrivacyPolicy,
      applicable: true,
      severity: input.hasContactForm || input.usesAnalyticsOrAdsCookies ? 'error' : 'warning',
      citation: 'RGPD art. 13 et 14',
      recommendation: 'Publiez une page Politique de confidentialité décrivant les traitements réellement effectués.',
      officialUrl: 'https://www.cnil.fr/fr/reglement-europeen-protection-donnees/chapitre3#Article13',
    },
    {
      id: 'SITE-RGPD-002',
      category: 'rgpd',
      label: 'Finalités, base légale, sous-traitants et durées de conservation',
      passed: input.hasRgpdPurposesAndRetention,
      applicable: input.hasContactForm || input.usesAnalyticsOrAdsCookies || input.sellsToConsumers,
      severity: 'error',
      citation: 'RGPD art. 13-1 et 13-2',
      recommendation:
        'Listez chaque finalité (contact, paiement, hébergement), la base légale, les éventuels transferts hors UE et les durées de conservation.',
      officialUrl: 'https://www.cnil.fr/fr/reglement-europeen-protection-donnees/chapitre3#Article13',
    },
    {
      id: 'SITE-RGPD-003',
      category: 'rgpd',
      label: 'Information sur les droits des personnes et réclamation CNIL',
      passed: input.hasRgpdRightsAndContact,
      applicable: true,
      severity: 'warning',
      citation: 'RGPD art. 15 à 22 ; art. 77',
      recommendation: 'Précisez les droits (accès, rectification, effacement, opposition) et le lien vers cnil.fr.',
      officialUrl: 'https://www.cnil.fr/fr/les-droits-pour-maitriser-vos-donnees-personnelles',
    },
    {
      id: 'SITE-CNIL-001',
      category: 'cookies',
      label: 'Bandeau cookies avec refus aussi simple que l’acceptation',
      passed: input.hasCookieBannerRefuseEasy,
      applicable: input.usesAnalyticsOrAdsCookies,
      severity: 'error',
      citation: 'Loi Informatique et Libertés art. 82 ; Lignes directrices CNIL',
      recommendation: 'Ajoutez un bouton « Tout refuser » au même niveau visuel que « Tout accepter ».',
      officialUrl: 'https://www.cnil.fr/fr/cookies-et-autres-traceurs/regles/cookies/que-dit-la-loi',
    },
    {
      id: 'SITE-CNIL-002',
      category: 'cookies',
      label: 'Aucun traceur non essentiel chargé avant consentement explicite',
      passed: input.hasNoPriorTrackerLoading,
      applicable: input.usesAnalyticsOrAdsCookies,
      severity: 'error',
      citation: 'Loi Informatique et Libertés art. 82',
      recommendation: 'Bloquez les scripts analytics/pixels jusqu’à l’action positive de l’utilisateur (ou utilisez zéro traceur).',
      officialUrl: 'https://www.cnil.fr/fr/cookies-et-autres-traceurs/regles/cookies/que-dit-la-loi',
    },
    {
      id: 'SITE-CGV-001',
      category: 'cgv',
      label: 'Conditions Générales de Vente (CGV) accessibles avant paiement',
      passed: input.hasCgv,
      applicable: input.sellsToConsumers || input.sellsDigitalContent,
      severity: 'error',
      citation: 'Code de commerce art. L441-1 ; Code de la consommation art. L111-1',
      recommendation: 'Publiez des CGV précisant objet, prix, paiement, exécution, responsabilité et droit applicable.',
      officialUrl: 'https://www.service-public.fr/professionnels-entreprises/vosdroits/F33527',
    },
    {
      id: 'SITE-CGV-002',
      category: 'cgv',
      label: 'Droit de rétractation 14 jours ou renonciation expresse contenu numérique',
      passed: input.hasWithdrawalNoticeOrWaiver,
      applicable: input.sellsToConsumers,
      severity: 'error',
      citation: 'Code de la consommation art. L221-18 et L221-28 13°',
      recommendation:
        'Pour un contenu numérique immédiat vendu en B2C, recueillez un accord préalable exprès + renonciation au délai de rétractation.',
      officialUrl: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044563170',
    },
    {
      id: 'SITE-CGV-003',
      category: 'cgv',
      label: 'Coordonnées d’un médiateur de la consommation B2C',
      passed: input.hasMediatorInfo,
      applicable: input.sellsToConsumers,
      severity: 'error',
      citation: 'Code de la consommation art. L612-1 et L616-1',
      recommendation: 'Souscrivez à un médiateur agréé CECMC et affichez son nom, adresse et URL sur le site et les CGV.',
      officialUrl: 'https://www.economie.gouv.fr/mediation-conso',
    },
    {
      id: 'SITE-CGV-004',
      category: 'cgv',
      label: 'Prix clairs et régime TVA affiché (HT/TTC ou art. 293 B CGI)',
      passed: input.hasClearPricesAndTva,
      applicable: input.sellsToConsumers || input.sellsDigitalContent,
      severity: 'error',
      citation: 'Code de la consommation art. L112-1 ; CGI art. 293 B',
      recommendation: 'Affichez le prix total en euros et précisez « TVA non applicable, art. 293 B du CGI » si en franchise.',
      officialUrl: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000048844618',
    },
    {
      id: 'SITE-TR-001',
      category: 'transparence',
      label: 'Avertissement clair « outil technique — non-conseil juridique »',
      passed: input.hasLegalDisclaimerIfTool,
      applicable: true,
      severity: 'warning',
      citation: 'Loi n°71-1130 du 31 décembre 1971',
      recommendation: 'Indiquez visiblement que le service n’est pas une prestation de conseil juridique ou fiscal.',
      officialUrl: 'https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000508793',
    },
  ];

  const applicableItems = items.filter((item) => item.applicable);
  const passedCount = applicableItems.filter((item) => item.passed).length;
  const failedCount = applicableItems.length - passedCount;
  const score =
    applicableItems.length === 0 ? 100 : Math.round((passedCount / applicableItems.length) * 100);

  const hasBlockingError = applicableItems.some((item) => !item.passed && item.severity === 'error');
  const status = !hasBlockingError && failedCount === 0 ? 'conforme' : hasBlockingError ? 'non_conforme' : 'partiel';

  const markdownDraft = buildLegalDraftMarkdown(input, items, score);

  return {
    score,
    status,
    passedCount,
    failedCount,
    items,
    markdownDraft,
    disclaimer: LEGAL_CONSTANTS.disclaimer,
    privacyStatement: LEGAL_CONSTANTS.privacyStatement,
  };
}

function buildLegalDraftMarkdown(input: SiteAuditInput, items: SiteAuditItem[], score: number): string {
  const safeName = input.siteName.trim() || '[NOM DU SITE]';
  const safeUrl = input.siteUrl.trim() || '[URL DU SITE]';
  const failed = items.filter((i) => i.applicable && !i.passed);

  const actionsLines =
    failed.length === 0
      ? '- Aucune anomalie détectée sur la checklist déclarative.'
      : failed.map((i) => `- **[${i.severity === 'error' ? 'BLOQUANT' : 'RECO'}]** ${i.label} (${i.citation}) : ${i.recommendation}`).join('\n');

  const cookiesSection = input.usesAnalyticsOrAdsCookies
    ? 'Des traceurs analytiques ou publicitaires sont déclarés : un recueil préalable de consentement (bandeau CNIL avec bouton « Tout refuser ») est obligatoire avant tout chargement.'
    : 'Ce site fonctionne sans cookie publicitaire ni traceur de suivi soumis à consentement préalable.';

  const cgvSection =
    input.sellsToConsumers || input.sellsDigitalContent
      ? [
          '### 3. Brouillon de clause CGV (à faire relire par un juriste)',
          '- Prix exprimés en euros : `[À COMPLÉTER : TTC ou "TVA non applicable, art. 293 B du CGI"]`.',
          '- Exécution et rétractation B2C : `[À COMPLÉTER : délai de 14 jours ou case de renonciation expresse art. L221-28 13° pour contenu numérique immédiat]`.',
          '- Médiation de la consommation B2C (art. L612-1) : `[NOM, ADRESSE ET URL DU MÉDIATEUR RÉFÉRENCÉ]`.',
        ].join('\n')
      : '### 3. CGV\nSite déclaré sans vente directe en ligne : adaptez cette section si vous activez une offre payante.';

  return [
    `# Brouillon conformité LCEN / RGPD — ${safeName}`,
    '',
    `> **Avertissement :** ${LEGAL_CONSTANTS.disclaimer}`,
    `> **Confidentialité :** ${LEGAL_CONSTANTS.privacyStatement}`,
    '',
    `- **URL auditée :** ${safeUrl}`,
    `- **Score déclaratif :** ${score}/100`,
    '',
    '## Actions prioritaires',
    actionsLines,
    '',
    '## Gabarit à compléter (valider avant mise en ligne)',
    '',
    '### 1. Mentions légales (LCEN art. 1-1, ex-art. 6 III-1)',
    input.entityType === 'micro_entrepreneur'
      ? '- **Éditeur :** `[PRÉNOM NOM]`, Entrepreneur Individuel (EI), micro-entrepreneur'
      : '- **Éditeur :** `[DÉNOMINATION SOCIALE]`, `[FORME JURIDIQUE]`, capital `[MONTANT] €`, RCS `[VILLE + NUMÉRO]`',
    '- **Adresse :** `[ADRESSE POSTALE COMPLÈTE]`',
    '- **SIREN / SIRET :** `[NUMÉRO SIRET 14 CHIFFRES]`',
    '- **Contact :** `[EMAIL@DOMAINE.FR]`',
    '- **Directeur de la publication :** `[PRÉNOM NOM]`',
    '- **Hébergeur :** `[NOM, ADRESSE POSTALE ET CONTACT DE L’HÉBERGEUR]`',
    '',
    '### 2. Politique de confidentialité (RGPD art. 13)',
    '- **Finalités et bases légales :** `[À COMPLÉTER : exécution du contrat, réponse formulaire contact, obligation légale facturation]`.',
    '- **Données collectées & durées de conservation :** `[À COMPLÉTER : ex. 3 ans prospects, 10 ans pièces comptables]`.',
    '- **Sous-traitants & hébergement :** `[À COMPLÉTER : hébergeur, processeur de paiement Stripe le cas échéant]`.',
    `- **Cookies & traceurs :** ${cookiesSection}`,
    '- **Droits des personnes :** accès, rectification, effacement, opposition auprès de `[EMAIL@DOMAINE.FR]`, et réclamation auprès de la CNIL (https://www.cnil.fr).',
    '',
    cgvSection,
    '',
  ].join('\n');
}
