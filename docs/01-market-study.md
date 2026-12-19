# Étude de marché et de monétisation — France 2026 (`ConformKit FR`)

> **Date de référence :** décembre 2026  
> **Auteur :** `@market-scout` (alignement cycle strict `0 €` par `@compliance-0eur`)  
> **Objet :** Évaluation pragmatique, sourcée et sans promesses de revenus de 5 modèles de monétisation à **0 € décaissé avant le 1er encaissement** en France, puis justification (et limites) de l'architecture hybride retenue **`ConformKit FR`**.  
> **Avertissement :** Cette étude analyse des opportunités commerciales et des contraintes réglementaires publiques ; elle ne constitue ni un conseil juridique, ni un conseil fiscal, ni une recommandation d'investissement (Loi n° 71-1130 du 31/12/1971).

---

## 1. Cadrage macroéconomique et réglementaire (France, décembre 2026)

Tout modèle économique solo/assisté par agents lancé depuis zéro en France fin 2026 s'inscrit dans six contraintes réelles et mesurables :

1. **Vivier cible massif mais sensible au prix :**
   - Environ **3,0 à 3,2 millions** de micro-entrepreneurs inscrits administrativement auprès de l'URSSAF, dont environ **1,6 million** d'actifs trimestriels déclarant un CA positif (l'INSEE recense ~2 millions de micro-entrepreneurs économiquement actifs selon les millésimes).
   - **758 500 créations** de micro-entreprises en 2025 (sur 1 165 800 créations d'entreprises totales, INSEE), tendance haussière confirmée en 2026. Plus de **6 millions** d'unités légales actives tous statuts confondus.
   - *Implication pragmatique :* le volume de cibles est large, mais la survie à 5 ans des micro-entreprises plafonne autour de **28–39 %** et le panier moyen acceptable pour un outil utilitaire reste faible (**19–49 €** en achat unique pour les indépendants, **99–299 €** pour une prestation/audit ponctuel B2B).

2. **Fiscalité et charges micro-entreprise (barèmes 2026–2028) :**
   - Plafonds de CA micro-entreprise (2026–2028) : **203 100 €** (vente de marchandises / hébergement BIC), **83 600 €** (prestations de services BIC/BNC).
   - Franchise en base de TVA (distincte des plafonds micro) : **37 500 €** (seuil majoré **41 250 €**) pour les prestations de services ; **85 000 €** (seuil majoré **93 500 €**) pour la vente de marchandises. En dessous du seuil : mention obligatoire *« TVA non applicable, art. 293 B du CGI »*. *(Incertitude annuelle : vérifier la Loi de Finances chaque 1er janvier suite aux projets de réforme successifs.)*
   - **Cotisations sociales URSSAF + CFP 2026** (prélevées sur le **CA brut encaissé**, sans déduction des frais Stripe ni du temps humain) :
     - **`25,8 %`** pour les prestations libérales non réglementées **BNC SSI** (`25,6 %` cotisations sociales + `0,2 %` CFP) — *`23,4 %` si CIPAV (`23,2 % + 0,2 %`)* ;
     - **`21,3–21,5 %`** pour les prestations de services **BIC** (`21,2 %` + `0,1 %` CFP commercial ou `0,3 %` CFP artisanal) ;
     - **`12,4 %`** pour l'achat/revente de marchandises **BIC** (`12,3 %` + `0,1 %` CFP).
     - *Hors versement libératoire IR optionnel (`+2,2 %` BNC / `+1,7 %` BIC services / `+1,0 %` BIC vente) et hors CFE (exonérée l'année 1 civile, puis due année 2+ si CA annuel > 5 000 € selon commune).*
   - *Implication pragmatique :* tout modèle à forte commission de plateforme ou à faible marge brute est lourdement pénalisé en micro-entreprise, car l'URSSAF + CFP taxe le CA **avant** frais Stripe/hébergement/pub.

3. **Urgence réglementaire réelle : la réforme de la facturation électronique :**
   - **Depuis le 1er septembre 2026** : obligation de **réception** de factures électroniques pour **toutes** les entreprises assujetties à la TVA (y compris TPE/PME et micro-entreprises) ; obligation d'**émission** et d'*e-reporting* pour les grandes entreprises et ETI.
   - **Au 1er septembre 2027** : obligation d'**émission** et d'*e-reporting* étendue aux **PME, TPE et micro-entreprises**.
   - **Nouvelles mentions B2B** (numéro SIREN du client, adresse de livraison si différente, nature des opérations bien/service/mixte, option paiement d'après les débits le cas échéant) en plus du socle art. L441-9 C. com. et art. 242 nonies A CGI.
   - **Sanctions encourues** :
     - **15 €** par mention manquante ou inexacte (plafonné à 25 % du montant de la facture, art. 1737 CGI).
     - Jusqu'à **75 000 €** (personne physique) / **375 000 €** (personne morale) d'amende administrative DGCCRF pour manquement grave à l'art. L441-9 C. com.
     - **50 €** par facture émise hors circuit électronique requis (plafonné à **15 000 €/an**), et amendes progressives (500–1 000 €/trimestre) pour défaut de désignation de plateforme après mise en demeure.
   - **Incertitudes explicites (décembre 2026) :**
     - *Tolérance administrative initiale :* des mesures de bienveillance sont appliquées pour les primo-difficultés techniques documentées ; il ne faut donc **pas** vendre sur la peur irrationnelle, mais sur la réduction de friction opérationnelle.
     - *Gratuité réelle des Plateformes Agréées (PA) :* le Portail Public de Facturation (PPF) s'étant recentré sur l'annuaire sans interface universelle d'échange direct, **la gratuité réelle et pérenne des offres PA privées (2026/2027) n'est pas garantie** et reste susceptible d'évoluer.

4. **Transparence fiscale DAC7 (art. 1649 ter A CGI) :**
   - Depuis la campagne 2025 (revenus 2024) et la campagne **2026 (revenus 2025, déposée au plus tard le 31 janvier 2026)**, toutes les plateformes numériques (marketplaces de templates, freelancing, biens, location) transmettent automatiquement à la DGFiP les revenus de leurs vendeurs/prestataires.
   - **Point critique pour les services et produits numériques :** le seuil d'exclusion (< 30 transactions ET ≤ 2 000 €) ne s'applique **qu'à la vente de biens physiques**, pas aux prestations de services. Tout euro encaissé en ligne doit être déclaré en micro-entreprise dès le 1er euro.

5. **RGPD, LCEN et frontière du conseil juridique :**
   - **RGPD** : tout outil envoyant des factures PDF/XML (contenant noms, adresses, SIREN, IBAN, prix) sur un serveur tiers impose un registre de traitements, une base légale, un DPA avec les sous-traitants et une sécurisation lourde. Le **traitement 100 % client-side** élimine structurellement le risque de fuite de factures.
   - **LCEN (`art. 1-1 LCEN`, loi SREN n° 2024-449 du 21 mai 2024 ; sanctions `art. 1-2 LCEN`)** : sanctions pénales jusqu'à 1 an d'emprisonnement et **75 000 €** d'amende (personne physique) / **375 000 €** (personne morale) en cas d'absence de mentions légales conformes.
   - **Loi du 31/12/1971 (art. 54)** : interdiction absolue d'exercer le conseil juridique ou de rédiger des actes à titre habituel et rémunéré sans habilitation. Tout outil ou audit vendu par un non-avocat doit impérativement être cadré comme **outillage technique déterministe et diagnostic documentaire informatif**.

6. **Évolution majeure des rails de paiement fin 2026 (coût fixe `0 €`) :**
   - **Stripe Payment Links / Checkout direct (France)** : **0 €/mois fixe**, **`1,5 % + 0,25 €`** sur cartes EEE standard *(tarifs majorés selon carte pro/UK/hors EEE — vérifier la grille active sur `stripe.com/fr/pricing`, sujette à révision)*, +2 % conversion devise, litiges payants. Stripe n'est **pas** Merchant of Record (MoR) : le vendeur gère ses factures et sa franchise TVA (simple en B2B strict France sous le seuil art. 293 B CGI). **Canal complémentaire `0 €` de frais :** **virement SEPA direct B2B** sur facture (notamment pour l'Audit Express `149 €`).
   - **Note historique factuelle — Lemon Squeezy (non retenu) :** racheté par Stripe, Lemon Squeezy a **fermé les nouvelles inscriptions le 16 novembre 2026** et cessera définitivement tout traitement de paiement le **31 mars 2027**. Il n'est donc **plus une option active** pour un lancement en décembre 2026.

---

## 2. Comparaison des 5 modèles concrets (coût de démarrage strict `0 €` avant 1er encaissement)

### Définition des 5 modèles étudiés
- **(a) Micro-SaaS / outils web monétisés** : application web freemium (abonnement ou achat unique via Stripe Payment Links / sponsors GitHub).
- **(b) Templates / boilerplates & scripts techniques en direct** : kits de code, CLI, validateurs, scripts et gabarits documentaires vendus en paiement unique (direct Stripe Payment Links / virement SEPA).
- **(c) Moteurs de niche programmatiques (pSEO)** : annuaires, comparateurs ou calculatrices générés automatiquement, monétisés par affiliation ou lead-gen.
- **(d) Pipelines de contenu technique / documentaire multilingue** : production industrialisée de guides/docs techniques sourcés et vérifiables (hors spam IA), monétisés par pub/affiliation/newsletter/sponsors.
- **(e) Automatisation de workflows / audits packagés pour TPE & indépendants** : prestation à périmètre fixe (`149 €`, *TVA non applicable, art. 293 B du CGI*), livraison préparée par agents + contrôle qualité et closing humains.

### Tableau comparatif global (départ de zéro audience, France, fin 2026)

| Critère | (a) Micro-SaaS / Outils web | (b) Templates / Boilerplates & scripts | (c) Moteurs de niche programmatiques (pSEO) | (d) Contenu technique multilingue vérifiable | (e) Workflows / Audits packagés TPE |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Dépense avant 1er euro** | **0 €** (`*.pages.dev` + Stripe Payment Links + email dédié gratuit) | **0 €** (idem) | **0 €** (mais forte pénalité de confiance sans domaine dédié) | **0 €** (idem) | **0 €** (prospection manuelle + Stripe Payment Links / SEPA) |
| **Délai observé usuel avant 1er euro (non garanti)** | Long (dépend confiance/SEO/usage répété ; souvent > 30–90 j) | Moyen (si douleur précise + démo publique accessible) | Très long (sandbox SEO + validation affiliation) | Très long (autorité + volume nécessaires) | Court (prospection directe B2B manuelle sans attendre Google) |
| **Part réellement automatisable par agents Antigravity** | **70–80 %** (code, tests, UI, CI, doc) / **20–30 % humain** (KYC Stripe, SAV, QA juridique, distribution) | **75–85 %** (architecture, scripts, tests, packaging, landing) / **15–25 % humain** (support, licences, promo directe) | **65–75 %** (pipeline de données, templates, déploiement) / **25–35 % humain** (curation data propriétaire, anti-thin content, contrats affiliés) | **50–65 %** (recherche, drafts, traduction technique, tests de snippets) / **35–50 % humain** (fact-checking, E-E-A-T, édition, relations) | **55–70 %** (audit technique automatisé, rapport, livrables) / **30–45 % humain** (closing, QA finale, relation client, encaissement) |
| **Risque plateforme / DMCA / ban / pénalité Google** | **Faible à Moyen** (risque PSP/chargeback si promesse floue ; faible dépendance algo si produit utile) | **Faible** (si vente en direct et code original ; risque DMCA/clones modéré) | **Élevé** (cible prioritaire des mises à jour Google *Scaled Content Abuse* 2024–2026 ; dépendance aux programmes d'affiliation révocables) | **Moyen à Élevé** (pénalité Google *thin/AI content* si information gain faible ; risque hallucination technique/juridique) | **Faible** (acquisition directe email/LinkedIn/communautés ; risque modéré de blocage cold email si non conforme CNIL/LCEN) |
| **Barrière à l'entrée & différenciation** | **Faible → Moyenne** (code UI facile à cloner par IA ; vraie barrière = fiabilité déterministe, confidentialité, intégration métier) | **Faible → Moyenne** (forte saturation des *starter kits SaaS* génériques ; différenciation uniquement sur une norme locale précise) | **Très faible** pour les annuaires simples ; **Élevée** uniquement si base de données propriétaire unique (*pSEO 2.0*) | **Faible** (le contenu générique est devenu commodité à coût ~0 €) ; **Élevée** si benchmarks/données réelles testées | **Moyenne** (le closing humain + la confiance locale FR + la clarté du périmètre font barrière aux générateurs anonymes) |
| **Hypothèses de sensibilité paramétriques illustratives J1–J90** *(non garanties — 0 vente possible)* | Très sensible au trafic initial (scénario `0 vente` fréquent sans distribution directe) | Très sensible à la conversion d'une audience existante ou GitHub (`0 vente` possible) | Très dépendant de l'indexation Google (scénario `0 €` dominant sur J1–J90) | Très dépendant de l'autorité éditoriale (scénario `0 €` dominant sur J1–J90) | Uniquement piloté par le volume d'envois B2B qualifiés manuels et le taux de réponse (`0 vente` possible si offre ou ciblage inadapté) |

> [!IMPORTANT]
> **Mise en garde anti-promesse (remplacement de tout prévisionnel chiffré) :** aucun modèle ne garantit de chiffre d'affaires sur J1–J90. En partant de zéro audience et sur un sous-domaine gratuit (`*.pages.dev`), le scénario **`0 vente / 0 €`** est parfaitement plausible. Les calculs économiques doivent être suivis uniquement via des **hypothèses de sensibilité paramétriques illustratives** (unit economics par vente exacte après frais Stripe `1,5 % + 0,25 €` ou `0 €` SEPA et URSSAF+CFP **`25,8 %`** BNC SSI sur le brut encaissé, voir `docs/06-verification-and-14day-plan.md`), jamais comme des revenus promis.

### Grille de scoring qualitative pondérée (/100)

Pondération alignée sur la contrainte : *0 € décaissé avant 1er encaissement, départ de zéro audience, conformité France 2026, recherche d'un signal marché réel ≤ 90 jours*.

| Modèle | Rapidité 1er test payant (25 %) | Automatisabilité réaliste (20 %) | Sécurité plateforme / SEO / légal (20 %) | Différenciation durable (15 %) | Potentiel sans budget média (20 %) | **Score / 100** |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **(a) Micro-SaaS / Outils web** | 5/10 | 8/10 | 7/10 | 6/10 | 5/10 | **61,5** |
| **(b) Templates / Scripts directs** | 7/10 | 8/10 | 8/10 | 5/10 | 6/10 | **69,0** |
| **(c) Moteurs pSEO** | 2/10 | 7/10 | 3/10 | 4/10 | 3/10 | **37,0** |
| **(d) Contenu multilingue** | 2/10 | 6/10 | 4/10 | 4/10 | 2/10 | **35,0** |
| **(e) Audits / Workflows packagés** | 9/10 | 6/10 | 8/10 | 7/10 | 9/10 | **78,5** |
| **Hybride `(a) + (b) + (e)` — `ConformKit FR`** | **8/10** | **7,5/10** | **8/10** | **8/10** | **8,5/10** | **80,0** |

*Lecture critique du score :* `(e)` domine nettement pour obtenir un premier signal payant (J1 → J90) car il ne dépend pas du SEO. En revanche, `(e)` seul ne capitalise aucun actif réutilisable (revenu purement linéaire). L'hybride `(a) + (b) + (e)` offre le meilleur compromis car `(e)` valide la douleur terrain sans stock ni pub, `(b)` monétise les visiteurs pressés sans abonnement récurrent, et `(a)` construit l'actif d'acquisition organique et de confiance.

---

## 3. Analyse des modes d'échec concrets (*failure modes*) en 2026

En 2026, les projets solo échouent rarement par manque de code (les agents génèrent un MVP en quelques heures), mais presque toujours sur cinq mécanismes précis :

### (a) Micro-SaaS / Outils web monétisés
- **Churn massif et fatigue d'abonnement :** les indépendants français refusent un abonnement supplémentaire pour un utilitaire ponctuel (vérifier une facture ou des mentions légales une fois par trimestre).
- **Écrasement par le gratuit financé par la comptabilité :** Tiime, Indy, Abby et Henrri offrent déjà des modules de facturation Factur-X gratuits en produit d'appel pour vendre de l'abonnement comptable, du compte pro ou des services partenaires.
- **Coût d'acquisition (CAC) prohibitif :** la publicité payante (Google Ads sur « facture électronique » / « logiciel facturation ») est saturée par des acteurs fortement financés (Pennylane, Qonto, Sage, Cegid, Indy) — impossible à utiliser avec un budget `0 €`.
- **Responsabilité / support serveur :** stocker des factures clients (PII sensibles) en SaaS crée une exposition RGPD et un coût de maintenance sécurité/sauvegarde disproportionné.

### (b) Templates / Boilerplates & scripts techniques en direct
- **Saturation *AI slop* et commoditisation :** les *boilerplates Next.js/SaaS* génériques et packs de prompts sont massivement dévalorisés en 2026.
- **Dépendance aux plateformes tierces :** fermeture de Lemon Squeezy (arrêt définitif 31/03/2027), évolution des commissions de marketplaces, suspension soudaine d'un compte tiers ou exigences KYC/DAC7.
- **Piratage / fuite immédiate :** un ZIP statique se redistribue sans friction ; la valeur doit résider dans la **rigueur des règles à jour, la documentation et l'usage pro sans risque**, pas dans un DRM illusoire.
- **Absence de récurrence :** chaque mois repart à 0 € de CA sans flux d'acquisition régulier.

### (c) Moteurs de niche programmatiques (pSEO)
- **Pénalité algorithmique *Scaled Content Abuse* (Google 2024–2026) :** les mises à jour spam successives de Google (mars 2024, puis vagues 2025 et 2026) déclassent brutalement les templates « chercher-remplacer » (*ville*, *métier*, *outil*) sans données propriétaires uniques (*information gain* nul).
- **Déluge d'*AI Overview* et de zéro-clic :** les comparateurs simples et calculatrices génériques perdent du trafic au profit des réponses directes intégrées aux SERP et aux assistants IA.
- **Révocation des programmes d'affiliation :** modification unilatérale des commissions ou fermeture du programme sans préavis après des mois d'efforts SEO.
- **Délai de retour inacceptable :** des mois de travail invisible avant un éventuel 1er euro.

### (d) Pipelines de contenu technique / documentaire multilingue
- **Déluge d'AI slop multilingue :** la traduction et la synthèse de documentations publiques ne créent plus aucune rareté. Un site neuf sur sous-domaine gratuit sans notoriété reste relégué.
- **Hallucinations coûteuses sur des sujets techniques ou réglementaires :** une seule erreur de taux URSSAF, d'article du CGI ou de référence LCEN détruit immédiatement la crédibilité.
- **Monétisation pub dérisoire sans volume massif** : très loin de couvrir les heures de fact-checking humain.
- **Coût caché de maintenance :** garder plusieurs langues synchronisées dès que la loi française change (PLF annuel, seuils TVA, URSSAF) multiplie la charge de QA humaine.

### (e) Automatisation de workflows / audits packagés TPE
- **Plafond de scalabilité (piège du freelancing déguisé) :** sans livrables pré-automatisés, chaque mission à `149 €` consomme trop d'heures de prospection + exécution + SAV, dégradant le taux horaire net après URSSAF + CFP (`25,8 %` BNC SSI).
- **Risque juridique majeur (exercice illégal du droit) :** dès qu'un audit vendu à `149 €` « rédige les mentions légales » ou prétend « valider la conformité juridique définitive », il bascule dans le champ de la **Loi du 31/12/1971** (art. 54).
- **Risque de conformité en prospection :** démarchage email B2B non ciblé ou mal structuré (intérêt légitime art. 6.1.f, pertinence pro, identité/SIRET et droit d'opposition STOP obligatoires sous contrôle CNIL).
- **Longueur de décision & friction sous-domaine gratuit :** sans domaine `.fr` ni preuve sociale au lancement `0 €`, la prudence des TPE est accentuée ; elles reportent la dépense tant qu'elles ne subissent pas un blocage concret.

---

## 4. Pourquoi l'architecture hybride **(a) + (b) + (e)** — `ConformKit FR` — est le meilleur compromis

### 4.1 Logique économique de la combinaison

Plutôt que de parier sur un seul modèle fragile, **`ConformKit FR`** articule trois étages complémentaires partageant le **même moteur déterministe** :

1. **Étage (a) — Acquisition & confiance (Gratuit, 100 % client-side, open-core MIT) :**
   - Validateur déterministe de facture FR 2026 (mentions L441-9 C. com. + CGI + nouvelles mentions réforme 2026).
   - Validateur / générateur **Factur-X EN16931 profil Minimum XML** côté navigateur.
   - Audit technique de site **LCEN (`art. 1-1 LCEN`) / RGPD** (éléments observables).
   - Simulateur **Micro-Entreprise 2026** (URSSAF+CFP BNC SSI **`25,8 %`**, BIC services `21,3–21,5 %`, BIC vente `12,4 %`, seuils CA 2026–2028, alertes franchise TVA 37 500 € / 85 000 €).
   - **CLI open-core MIT** (crédibilité développeur, lien entrant naturel, zéro coût serveur).
   - *Rôle :* démontrer la compétence sans demander ni carte bancaire, ni création de compte, ni envoi de données sensibles sur un serveur.

2. **Étage (b) — Monétisation asynchrone sans churn (`Pack Pro 29 €`, *TVA non applicable, art. 293 B du CGI*, paiement unique) :**
   - Pas d'abonnement forcé : adapté à la sensibilité prix des indépendants français.
   - Contenu orienté gain de temps immédiat et reproductible (export avancé de rapports, batch CLI/règles complètes, checklists versionnées, scripts d'intégration, modèles de trames techniques à compléter/valider).
   - *Rôle :* convertir une fraction des utilisateurs techniques/autonomes sans créer de dette de support mensuel.

3. **Étage (e) — Test de cash-flow court terme (`Audit Express 149 €`, *TVA non applicable, art. 293 B du CGI*) :**
   - **Périmètre exact :** **1 site web + 1 à 2 modèles de factures + rapport écrit priorisé avec citations légales + suivi écrit 7 j sous 48–72 h ouvrées, hors conseil juridique (Loi du 31/12/1971)**.
   - **Livraison préparée par les scripts/agents** (~60–70 % automatisée) + **relecture QA humaine obligatoire et cadrage non-juridique** (~30–40 % humain, cible ≤ 60–75 min tout compris une fois le workflow rodé).
   - *Rôle :* tester la disposition à payer dès J14–J30 par prospection directe B2B manuelle conforme CNIL (sans attendre le SEO) et recueillir des objections réelles qui améliorent l'outil gratuit et le `Pack Pro`.

### 4.2 Positionnement face aux concurrents existants (décembre 2026)

| Catégorie d'acteur | Exemples vérifiés | Modèle économique | Ce qu'ils font mieux que nous | Angle mort couvert par `ConformKit FR` |
| :--- | :--- | :--- | :--- | :--- |
| **Logiciels de facturation / compta** | Tiime, Indy, Abby, Freebe, Henrri | Freemium → abo compta / banque / services | Émission, archivage légal, réception PA, déclaration URSSAF/2035 | Nécessitent création de compte et migration d'outil ; ne servent pas de *pre-flight* neutre, local-first et scriptable en CLI/CI pour valider des factures existantes ou un site vitrine. |
| **Validateurs Factur-X en ligne** | Facture-Obligatoire / FacturX API, OdocPilot | Gratuit (lead-gen B2B / API payante) | Validation XSD/Schematron EN16931 complète parfois côté serveur ou API | Peu d'outils réunissent en **un seul poste local-first** : facture FR 2026 + XML Minimum + signaux LCEN/RGPD + simulateur micro-entreprise + CLI open-core + audit packagé à prix transparent (`149 €`). |
| **Experts-comptables & avocats** | Cabinets traditionnels / Legaltechs | Honoraires (300–2 500 €+) | **Seuls habilités** à donner un conseil juridique/fiscal engageant et à représenter le client | Trop chers et trop lents pour un premier contrôle technique avant émission ou avant refonte d'un site TPE/indépendant. (`ConformKit FR` prépare le terrain avant consultation si nécessaire.) |

### 4.3 Stack strict **`0 €` décaissé avant le 1er encaissement** (zéro domaine requis)

- **Hébergement statique = `0 €/mois`** (`*.pages.dev` sur Cloudflare Pages avec support natif de `public/_headers` et CSP `style-src 'self'` ; fallback `*.github.io` sur GitHub Pages, *sans application HTTP de `_headers`*).
- **Nom de domaine = `0 €` avant le 1er euro encaissé** : l'achat d'un `.fr` (~10–12 €/an) est explicitement **reporté après validation des premiers encaissements**. *(Incertitude assumée : un sous-domaine gratuit réduit la confiance perçue B2B et la portabilité SEO ; une migration 301 ultérieure ne s'effectuera qu'après validation marchande.)*
- **Base de données = `0 €/mois`** (zéro backend PII, traitement 100 % navigateur).
- **Contact email = `0 €/mois`** (adresse dédiée gratuite, sans domaine payant requis — *risque de moindre délivrabilité/crédibilité B2B à surveiller*).
- **Paiement = `0 €/mois fixe`** (**Stripe Payment Links** : frais uniquement à la transaction, `1,5 % + 0,25 €` carte EEE std ; **virement SEPA direct B2B : `0 €`**).
- *Rappel important :* `0 €` cash au départ **≠ `0 €` de charges après encaissement** (URSSAF + CFP **`25,8 %`** BNC SSI sur brut encaissé, IR/VFL, CFE an 2+ si CA > 5 000 €, médiateur B2C si sortie du B2B strict, RC Pro recommandée, coût potentiel PA 2026/2027).

---

## 5. Limites honnêtes et conditions d'échec à surveiller

Cette architecture **n'est pas une machine à revenus passifs**. Ses limites réelles doivent être assumées dès J1 :

1. **Zéro trafic SEO significatif avant 3 à 6 mois (et encore moins sur sous-domaine gratuit) :** même avec 8 guides métiers propres (`public/metiers/`), un sous-domaine neuf met des mois à se positionner. **Sans prospection directe B2B manuelle / réponses communautaires utiles en J1–J30, les ventes sur J1–J90 seront très probablement nulles (`0 €`).**
2. **Effet plafond des outils gratuits :** un visiteur qui trouve OdocPilot, Henrri ou Abby suffisant ne paiera pas `29 €`. Le `Pack Pro 29 €` ne convertit que s'il résout un gain de temps concret (CLI/batch/checklists/gabarits prêts à adapter).
3. **Risque d'obsolescence réglementaire et incertitudes fournisseurs :**
   - Règles micro-entreprise, TVA et facturation électronique évolutives (jalon du **1er septembre 2027** pour l'émission des TPE/micro).
   - Incertitude sur la gratuité réelle des **Plateformes Agréées (PA)** en 2026/2027.
   - Évolution possible des quotas gratuits (Cloudflare Pages, GitHub Actions) et des grilles tarifaires Stripe.
   - Discipline `maxAgeDays: 90` + vérification humaine contre `impots.gouv.fr` / `service-public.gouv.fr` / `urssaf.fr` obligatoire.
4. **Démarcation juridique stricte (ligne rouge non négociable) :**
   - `ConformKit FR` est un **outil technique de pré-vérification** et **un diagnostic documentaire informatif**.
   - **Interdit :** promettre une conformité absolue, rédiger des actes juridiques sur mesure payants, se substituer à une Plateforme Agréée (PA) officielle, ou laisser entendre une couverture d'assurance de type conseil juridique (Loi du 31/12/1971).
   - **Note technique sur Factur-X :** le profil **Minimum** XML généré sert au contrôle pédagogique/technique de base ; il ne remplace pas un PDF/A-3 certifié transmis via une Plateforme Agréée immatriculée par la DGFiP.
5. **Risque de dilution du temps humain sur le `149 €` :** si chaque audit dépasse ~75 minutes tout compris (échanges écrits, contrôle, rapport, suivi écrit 7 j, facturation), la rentabilité horaire nette après **`25,8 %`** d'URSSAF+CFP devient insuffisante. Il faudra alors mieux automatiser la génération du rapport, ajuster le prix ou restreindre encore le périmètre.
6. **Critère de décision / pivot (aucune promesse de vente) :** un démarrage à **`0 vente` sur J1–J30 voire J1–J90** est un scénario normal sans audience existante. Porte de décision recommandée : après **50 prises de contact B2B manuelles qualifiées** + **200 sessions outil réel**, si **`0` achat `29 €` et `0` audit `149 €`** ne sont conclus, réévaluer le message, la cible ou le packaging avant de développer de nouvelles fonctionnalités ou d'acheter un nom de domaine.

---

## 6. Sources et références vérifiées (décembre 2026)

- **Réforme facturation électronique 2026–2027 & mentions obligatoires :**
  - `economie.gouv.fr` & `service-public.gouv.fr` (obligation de réception généralisée au 1er septembre 2026, émission GE/ETI au 1er septembre 2026, émission PME/TPE/micro au 1er septembre 2027, 4 nouvelles mentions B2B).
  - `impots.gouv.fr` (annuaire des Plateformes Agréées, tolérance d'accompagnement initiale ; recentrage du PPF sans portail public d'échange universel).
  - Code de commerce art. L441-9 & CGI art. 242 nonies A annexe II et art. 1737 (sanctions 15 €/mention plafonné 25 %, amendes administratives 75 000 € / 375 000 €, amende 50 €/facture hors circuit plafonnée 15 000 €/an).
- **Micro-entreprise, plafonds & URSSAF + CFP 2026 :**
  - `impots.gouv.fr` (plafonds 2026–2028 : 203 100 € / 83 600 € ; franchise TVA : 37 500 € / 41 250 € services, 85 000 € / 93 500 € ventes ; CFE exonérée an 1, seuil 5 000 €).
  - Barèmes URSSAF + CFP 2026 : **`12,4 %`** BIC vente (`12,3 % + 0,1 %`), **`21,3–21,5 %`** BIC services (`21,2 % + 0,1/0,3 %`), **`25,8 %`** BNC SSI (`25,6 % + 0,2 %`), **`23,4 %`** BNC CIPAV (`23,2 % + 0,2 %`).
  - INSEE / URSSAF (758 500 créations micro en 2025 sur 1 165 800 ; ~3–3,2 M inscrits, ~1,6 M actifs trimestriels URSSAF).
- **DAC7, LCEN & Loi du 31/12/1971 :**
  - Directive européenne DAC7 transposée art. 1649 ter A CGI (campagne revenus 2025 déposée au plus tard le 31/01/2026 ; seuil d'exclusion limité aux ventes de biens).
  - **LCEN n° 2004-575 modifiée par la loi SREN n° 2024-449 du 21 mai 2024 — `art. 1-1 LCEN`** (mentions obligatoires) et **`art. 1-2 LCEN`** (sanctions pénales jusqu'à 1 an / 75 000 € PP, 375 000 € PM).
  - Loi n° 71-1130 du 31/12/1971 art. 54 et 66-1 (encadrement de la consultation juridique et rédaction d'actes).
- **Paiements (fin 2026) :**
  - `stripe.com/fr/pricing` (Payment Links sans abonnement fixe ; carte EEE standard `1,5 % + 0,25 €` ; majorations pro/UK/hors EEE susceptibles d'évoluer).
  - Note historique factuelle : fermeture des nouvelles inscriptions Lemon Squeezy le 16/11/2026 ; arrêt définitif des paiements le 31/03/2027.
- **Concurrence & SEO 2026 :**
  - Offres publiques Tiime, Indy, Abby, Freebe, Henrri, Facture-Obligatoire/FacturX API, OdocPilot.
  - Google Search Spam Policies (*Scaled Content Abuse*, mises à jour core/spam 2024–2026) et directives *Search Quality Rater Guidelines* (*Information Gain* / E-E-A-T).
