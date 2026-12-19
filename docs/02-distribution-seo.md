# Stratégie de Distribution & Acquisition Organique (Budget 0 €) — ConformKit FR

> **Contexte d'exploitation (décembre 2026)** : budget média, SaaS et nom de domaine **strictement égal à 0,00 € avant le 1er encaissement**, audience initiale **0**, marché **France (indépendants, freelances, TPE en micro-entreprise — lancement B2B strict)**.
> **Principe directeur** : 100 % manuel, zéro spam, zéro bot de publication, zéro création automatisée de comptes, zéro faux avis, zéro promesse chiffrée non mesurée.
> **Déclencheur réglementaire observable** : depuis le **1er septembre 2026**, toutes les entreprises françaises (micro-entreprises incluses) doivent pouvoir **recevoir** des factures électroniques via une plateforme agréée ; l'obligation d'**émission** et d'**e-reporting** pour les micro-entreprises intervient au **1er septembre 2027**. Cette fenêtre crée une demande réelle d'information et de vérification technique avant migration.

---

## 1. Architecture d'acquisition 0 € en 4 leviers purement manuels

Aucun budget d'acquisition ni d'outillage payant n'est engagé avant le premier euro encaissé (paiement via **Stripe Payment Links** — sans abonnement fixe — ou **virement SEPA direct sur facture B2B**). Toute la traction initiale repose sur **4 leviers organiques et manuels** :

| Levier | Actif / Canal | Effort humain | Rôle exact |
| :--- | :--- | :--- | :--- |
| **1. Open-core GitHub** | Dépôt public (`audit-cli` MIT + `src/engine/` + `data/rules-fr.json`) | Mise à jour ponctuelle des règles & releases | Prouver la transparence technique (« zéro boîte noire, zéro fuite de données »), obtenir des retours techniques et des liens naturels. |
| **2. Réponses techniques ciblées** | `r/freelance_fr`, LinkedIn (profil fondateur), GitHub Discussions | Court créneau hebdomadaire, lecture manuelle des questions | Apporter une réponse factuelle, sourcée et complète **sans auto-promo brute** ; ne citer l'outil que lorsqu'un vérificateur gratuit ou open-source répond directement au besoin. |
| **3. Prospection B2B manuelle conforme CNIL** | Adresse professionnelle publique + vérification manuelle du site + email individuel | Liste courte qualifiée, un envoi humain par prospect | Générer les premières discussions commerciales **Audit Express 149 €** (*TVA non applicable, art. 293 B du CGI*) sur la base d'un **constat factuel réel** + mention **STOP**. |
| **4. 8 guides métiers sobres (`public/metiers/`)** | Hub outil (`/`) + **8 pages statiques uniquement**, aucune génération de masse pSEO | Revue éditoriale manuelle & ajustements après indexation GSC | Capter à moyen terme des recherches longue traîne ultra-précises (métier + obligation + 2026) sans diluer la qualité ni déclencher de pénalité *scaled content abuse*. |

### Périmètre commercial aligné (sans frais fixes)

| Offre | Prix (*franchise en base*) | Contenu exact |
| :--- | :--- | :--- |
| **Gratuit (Open-Core)** | **0 €** | Outil web 100 % local (facture 2026, XML Factur-X EN16931 Minimum, checklist site LCEN/RGPD, simulateur micro-entreprise) + CLI `audit-cli` (MIT). |
| **Pack Pro** | **29 €** (*TVA non applicable, art. 293 B du CGI*) | Tout le gratuit + gabarits structurés prêts à personnaliser (factures types par métier, trames de brouillons LCEN / RGPD / CGV avec champs à compléter, checklists imprimables, guide Factur-X 2026–2027). |
| **Audit Express** | **149 €** (*TVA non applicable, art. 293 B du CGI*) | **1 site web + 1 à 2 modèles de factures + rapport écrit priorisé avec citations légales + suivi écrit 7 j sous 48–72 h ouvrées**, hors conseil juridique (Loi du 31/12/1971). |

---

## 2. Levier 1 — Open-core GitHub (`audit-cli` MIT)

Pour un outil de vérification technique sans marque établie ni nom de domaine propre, **le code vérifiable remplace le budget publicitaire et renforce la confiance**.

### 2.1 Séparation ouvert / payant

| Couche | Licence / Accès | Rôle |
| :--- | :--- | :--- |
| **`audit-cli` + moteur `src/engine/` + `data/rules-fr.json`** | **MIT (Open Source)** | Vérifiabilité intégrale (« 100 % local, aucune donnée envoyée »), adoption par les devs/freelances techniques, citations organiques. |
| **Outil web statique (`/`)** | Gratuit, sans compte | Activation immédiate sur navigateur, sans installation Node. |
| **Pack Pro — 29 €** (*TVA non applicable, art. 293 B du CGI*) | Paiement unique (Stripe Payment Link ou virement SEPA B2B) | Gain de temps opérationnel sur les gabarits et trames documentaires prêtes à compléter. |
| **Audit Express — 149 €** (*TVA non applicable, art. 293 B du CGI*) | Prestation B2B manuelle (Stripe Payment Link ou virement SEPA B2B) | Revue concrète : **1 site web + 1 à 2 modèles de factures + rapport écrit priorisé avec citations légales + suivi écrit 7 j sous 48–72 h ouvrées**, hors conseil juridique (Loi du 31/12/1971). |

### 2.2 Hygiène du dépôt pour l'adoption naturelle

1. **`README.md` orienté usage immédiat** :
   - Phrase claire (problème France 2026 + exécution locale).
   - Commandes copiables : `node scripts/audit-cli.mjs --sample --format md` et `--invoice ma-facture.json --format json`.
   - Codes de sortie utiles en CI : `0` (conforme), `2` (anomalies bloquantes), `1` (erreur d'usage / I/O).
   - Avertissement légal (Loi du 31/12/1971) et lien vers la démo hébergée sur sous-domaine gratuit (`https://conformkit-fr.pages.dev` ou URL effective du déploiement).
2. **`data/rules-fr.json` ouvert aux corrections sourcées** :
   - Toute PR modifiant une règle doit citer l'article officiel (`legifrance.gouv.fr`, `service-public.fr`, `impots.gouv.fr`), actualiser `lastVerifiedDate` et passer `npm run validate && npm test`.
   - Le contrôle de fraîcheur (`maxAgeDays: 90`) rend visible le maintien actif du référentiel.
3. **Releases sobres et datées** : versioning sémantique (`v0.1.0`, `v0.2.0`…), notes factuelles liées aux évolutions légales (réception e-facture sept. 2026, émission micro-entreprise sept. 2027, `art. 1-1 LCEN`).
4. **Sujets GitHub (`Topics`)** : `factur-x`, `en16931`, `france`, `micro-entreprise`, `lcen`, `rgpd`, `cli`, `typescript`, `local-first`.

---

## 3. Levier 2 — Réponses techniques ciblées (zéro auto-promo brute)

**Règle absolue** : chaque intervention est écrite, vérifiée et publiée manuellement par l'opérateur humain depuis son vrai compte identifiable. Zéro bot, zéro multi-compte, zéro achat d'engagement, zéro lien collé hors sujet.

| Canal | Angle autorisé | Cadence soutenable | Ce qui est interdit |
| :--- | :--- | :--- | :--- |
| **`r/freelance_fr`** | **1 seul post de présentation transparente** au lancement (flair outil/retour, mention MIT + 100 % local + appel aux retours métier), puis uniquement des réponses factuelles à des questions concrètes sur la facturation, la LCEN (`art. 1-1`), Factur-X ou l'URSSAF. | 1 post initial + réponses ponctuelles ciblées | Auto-promo répétée, lien systématique en fin de réponse, post d'un compte sans historique d'entraide. |
| **LinkedIn (profil personnel fondateur)** | Retours techniques transparents (ce qu'implique un XML Factur-X EN16931 Minimum, erreur courante de mention B2B, écart sept. 2026 / sept. 2027, retour d'audit anonymisé) et commentaires utiles sous des questions de freelances/TPE. Lien placé en premier commentaire si pertinent. | 1 à 2 notes sobres/semaine + quelques commentaires utiles | Posts sensationnalistes IA, DM froids automatisés, promesses de conformité garantie. |
| **GitHub Discussions / Issues pertinentes** | Répondre techniquement aux questions `factur-x`, `en16931`, validation XML `CrossIndustryInvoice`, CSP stricte ou règles de facturation FR. Mentionner `audit-cli` uniquement s'il résout précisément le problème posé. | Opportuniste (sur veille hebdomadaire) | Commentaires promotionnels sur des dépôts sans rapport avec la question. |
| **Note sur `r/vosfinances`** | Pas d'auto-promo. Participer seulement si une réponse juridique/fiscale sourcée sur la micro-entreprise apporte de la valeur ; ne citer l'outil open-source qu'en réponse à une demande explicite d'outil gratuit. | Opportuniste, très rare | Post top-level promotionnel (suppression / ban immédiat). |

*Voir les gabarits prêts à copier-coller (post LinkedIn, post `r/freelance_fr`, 3 réponses techniques courtes) dans [`docs/03-copywriting-funnel.md`](./03-copywriting-funnel.md).*

---

## 4. Levier 3 — Prospection B2B manuelle conforme CNIL

Pour un lancement à **0,00 €**, la prospection B2B manuelle et ciblée est le seul levier capable d'apporter des retours commerciaux rapides avant que le SEO n'existe.

### 4.1 Protocole obligatoire avant chaque envoi

1. **Adresse professionnelle publique uniquement** (`contact@entreprise.fr`, `prenom.nom@entreprise.fr`). **Jamais** d'adresse personnelle non professionnelle (`@gmail.com`, `@orange.fr`, etc.) sans consentement préalable.
2. **Vérification manuelle réelle** du site public du prospect avant d'écrire (aucun scraping automatisé, aucun envoi de masse, aucun outil payant d'emailing).
3. **Constat factuel précis et vérifiable** dans les 3 premières lignes (ex. omission de l'hébergeur au titre de l'`art. 1-1 LCEN`, absence de médiateur B2C dans des CGV, absence de notice RGPD sous un formulaire de devis).
4. **Base légale explicite** : intérêt légitime en B2B (**art. 6.1.f RGPD**), lien direct avec l'activité professionnelle du destinataire.
5. **Transparence totale & opposition simple** : identité complète de l'expéditeur (nom, dénomination, SIRET, ville, email pro), **zéro pixel invisible de suivi d'ouverture**, et mention **STOP** permettant un retrait immédiat en liste repoussoir.
6. **Durée de conservation** : **3 ans maximum** après le dernier contact sans réponse.
7. **Traçabilité sobre** : un simple tableur local suffit (date d'envoi, URL publique, constat factuel observé, réponse reçue, statut `STOP` / `A suivre` / `Clos`, aucune donnée personnelle inutile).

*Les 3 emails complets prêts à copier-coller (Artisan BTP/TPE, E-commerçant, Freelance/Agence) figurent dans [`docs/03-copywriting-funnel.md`](./03-copywriting-funnel.md).*

---

## 5. Levier 4 — SEO & Google Search Console sur sous-domaine gratuit (`*.pages.dev` / `*.github.io`)

### 5.1 Hébergement gratuit & vérification Google Search Console

Avant le premier encaissement, aucun nom de domaine payant (`.fr` ou `.com`) n'est acheté. Le site est déployé sur un **sous-domaine gratuit** :

- **Recommandé : Cloudflare Pages (`https://<projet>.pages.dev`)** — gratuit, HTTPS automatique, et surtout **applique nativement `public/_headers`** (CSP stricte `default-src 'self'`, `style-src 'self'`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`).
- **Alternative : GitHub Pages (`https://<user>.github.io/<repo>/`)** — gratuit, mais **n'applique pas les en-têtes personnalisés de `public/_headers`** (à réserver en secours si nécessaire, avec vigilance sur la configuration du chemin de base Vite et `robots`/`sitemap`).

**Vérification Google Search Console sans domaine propre** :
- La vérification par enregistrement **DNS TXT est impossible** sans propriété de la zone DNS racine (`pages.dev` ou `github.io`).
- Utiliser une **propriété de type « Préfixe de l'URL »** (`https://conformkit-fr.pages.dev/`) et valider par l'une des **2 méthodes gratuites** :
  1. **Fichier HTML** : déposer le fichier `googleXXXXXXXXXXXX.html` fourni par GSC dans `public/` puis redéployer.
  2. **Balise meta** : ajouter `<meta name="google-site-verification" content="..." />` dans `<head>` de `index.html` puis redéployer.
- Soumettre ensuite manuellement `sitemap.xml` (qui ne référence que les URLs en `200 OK`).

### 5.2 Limites réelles d'un sous-domaine gratuit (bilan honnête)

| Limite | Impact concret au lancement | Atténuation pragmatique à 0 € |
| :--- | :--- | :--- |
| **Moindre confiance perçue en B2B** | Une URL `*.pages.dev` paraît plus « projet technique » qu'un `.fr` face à un artisan ou une TPE peu familier de Cloudflare. | S'appuyer sur le dépôt GitHub transparent, l'identité civile/SIRET complète dans l'email et le footer, et proposer un exemple PDF anonymisé lors des échanges B2B. |
| **Autorité SEO liée au sous-domaine** | Pas de capital de domaine propre réutilisable hors plateforme ; éventuels freins à l'indexation de nouveaux sous-domaines partagés et délais d'indexation longs (souvent plusieurs mois). | Ne pas dépendre du SEO pour J1–J30 ; concentrer l'effort sur les leviers 1, 2 et 3. |
| **Pas d'e-mail personnalisé `@domaine.fr`** | Les envois partent d'une adresse gratuite dédiée (risque accru de classement en « Promotions » / méfiance si l'adresse semble jetable). | Utiliser une adresse nominative sobre et claire, signature légale complète (Nom, SIRET, ville, lien site), volume manuel très faible et texte brut sans HTML lourd ni liens raccourcis. |
| **Risque de dépendance hébergeur** | Changement de plateforme ultérieur plus pénible sans domaine propre. | Préparer le code pour un basculement simple via variable d'URL de base dès le passage en `.fr`. |

### 5.3 Migration ultérieure vers un domaine `.fr` (UNIQUEMENT après premiers encaissements)

Ne **pas** acheter de domaine `.fr` tant que l'offre n'a pas prouvé au moins un premier encaissement réel. Une fois ce seuil atteint (et la dépense autofinancée) :
1. Acheter le domaine `.fr` et le rattacher au projet Cloudflare Pages.
2. Mettre en place des **redirections permanentes `301`** de chaque URL `*.pages.dev/*` vers `https://<domaine>.fr/*` (route par route, pas tout vers l'accueil).
3. Mettre à jour les balises `<link rel="canonical">`, `public/sitemap.xml`, `public/robots.txt`, les URLs JSON-LD et les variables de build / `README.md`.
4. Utiliser l'outil **Changement d'adresse** de Google Search Console (avec les deux propriétés vérifiées) et conserver les `301` actives durablement.
5. Vérifier dans GSC qu'il n'y a ni chaîne de redirections ni erreurs `404`.

### 5.4 Architecture SEO sobre : 8 guides métiers uniquement (zéro pSEO de masse)

Aucune génération programmatique de masse (pas de centaines de pages ville × métier ni de pages quasi identiques pénalisées par les politiques *scaled content abuse* de Google). Le site conserve strictement :
- **1 Hub outil (`/`)** : validateur facture 2026, générateur XML Factur-X EN16931 Minimum, checklist site LCEN/RGPD/CGV, simulateur micro-entreprise.
- **8 pages métiers (`public/metiers/<slug>/`)** alignées sur `data/professions.json` :
  1. `developpeur-freelance`
  2. `consultant-it`
  3. `graphiste-designer`
  4. `photographe`
  5. `artisan-btp`
  6. `e-commercant`
  7. `coach-formateur`
  8. `redacteur-seo`

#### Table de mots-clés priorisés (longue traîne, sans outil payant)

> *Note méthodologique* : sans outil SEO payant, la priorisation repose sur l'intention utilisateur et la densité d'acteurs dominants observée sur les SERP FR (`service-public.fr`, `impots.gouv.fr`, banques pro, logiciels de facturation). On évite les requêtes génériques pour viser les **requêtes hybrides métier + norme + 2026**.

| Priorité | Mot-clé cible (FR) | Intention | Page cible | CTA principal |
| :--- | :--- | :--- | :--- | :--- |
| **P1** | `mentions obligatoires facture développeur freelance 2026` | Informationnelle → Outil | `/metiers/developpeur-freelance/` | Tester sa facture localement |
| **P1** | `factur-x micro-entreprise xml` | Technique / Pratique | `/` (onglet Facture 2026) | Générer un XML EN16931 Minimum |
| **P1** | `mentions légales LCEN art 1-1 site vitrine artisan` | Pratique / Urgence | `/metiers/artisan-btp/` | Lancer la checklist LCEN/RGPD locale |
| **P1** | `vérifier conformité facture freelance gratuit sans inscription` | Outil | `/` (onglet Facture 2026) | Vérifier sa facture (100 % navigateur) |
| **P1** | `audit factur-x cli open source` | Technique / Dev | Dépôt GitHub `audit-cli` + `/` | Copier la commande CLI |
| **P2** | `mentions obligatoires facture consultant IT 2026` | Informationnelle → Outil | `/metiers/consultant-it/` | Vérifier sa facture B2B + XML |
| **P2** | `simulateur net micro-entreprise BNC 2026` | Calcul | `/` (onglet Simulateur) | Simuler net après URSSAF + frais Stripe |
| **P2** | `facture graphiste freelance cession droits 2026` | Métier spécifique | `/metiers/graphiste-designer/` | Tester les mentions + Pack Pro 29 € |
| **P2** | `mentions obligatoires facture artisan BTP décennale 2026` | Métier spécifique | `/metiers/artisan-btp/` | Checklist BTP + Audit Express 149 € |
| **P2** | `facture photographe micro-entreprise mixte tirages 2026` | Métier spécifique | `/metiers/photographe/` | Vérifier la facture + catégorie mixte |
| **P3** | `CGV e-commerce micro-entreprise médiation consommation 2026` | Conformité site | `/metiers/e-commercant/` | Audit site + Audit Express 149 € |
| **P3** | `facture formateur indépendant exonération TVA article 261` | Métier spécifique | `/metiers/coach-formateur/` | Tester la mention + Pack Pro 29 € |
| **P3** | `mentions obligatoires facture rédacteur SEO freelance 2026` | Métier spécifique | `/metiers/redacteur-seo/` | Tester sa facture gratuitement |
| **P3** | `générer xml crossindustryinvoice en16931 minimum` | Technique / Dev | `/` + GitHub | Exporter le XML + voir le code MIT |
| **P3** | `simulateur net micro-entreprise frais stripe 2026` | Comparaison / Calcul | `/` (onglet Simulateur) | Voir l'impact URSSAF sur CA brut |

#### Exigences anti-thin-content sur les 8 pages métiers

Chaque page doit rester substantiellement différente des autres (obligations propres, pièges concrets du métier, cas pratique chiffré cohérent avec `data/professions.json` — ex. développeur freelance 6 000 € BNC hors CIPAV sans ACRE ; artisan BTP chantier 4 800 € BIC artisanal ; e-commerçant 100 commandes à 45 € = 4 500 € BIC achat/revente avec URSSAF+CFP 12,4 % sur le CA brut — FAQ spécifique, lien `art. 1-1 LCEN` loi SREN n° 2024-449 et date `lastVerifiedDate` issue de `data/rules-fr.json`).

- **JSON-LD sobre et honnête** : `SoftwareApplication` (prix `0` EUR pour l'outil gratuit, **sans** `aggregateRating` inventé) + `FAQPage` fidèle au texte visible.
- **Cadence** : **0 nouvelle page** tant que les 8 pages existantes ne sont pas indexées et analysées dans GSC. Toute extension ultérieure éventuelle reste manuelle (1 page à la fois, revue humaine obligatoire, uniquement sur besoin terrain prouvé).

---

## 6. Indicateurs observables réels & critères d'arrêt / pivot (zéro prévision inventée)

Aucune prévision fictive de trafic, de taux de conversion ou de chiffre d'affaires n'est retenue ici : tant que le produit n'a pas été mis devant de vrais utilisateurs, tout pourcentage serait arbitraire. Le pilotage repose uniquement sur des **données réellement observables sans cookie traceur** et sur des **portes de décision explicites**.

### 6.1 Tableau de bord minimal (mesure compatible « local-first »)

| Dimension | Indicateur réel à relever | Source gratuite (zéro cookie site) |
| :--- | :--- | :--- |
| **Prospection B2B manuelle** | Nombre d'emails pro envoyés, réponses reçues (positives / neutres / `STOP`), objections citées verbatim | Tableur local |
| **Adoption outil / open-core** | Sessions / pages vues (si Cloudflare Web Analytics activé), téléchargements / clones / étoiles GitHub, issues / PR ouvertes | Cloudflare Web Analytics (optionnel, agrégé sans cookie) + GitHub Insights |
| **Intention commerciale** | Clics vers Stripe Payment Links, demandes de facture pour virement SEPA, questions reçues par email | Tableau de bord Stripe + boîte email pro dédiée |
| **Ventes effectives** | Nombre de commandes payées **Pack Pro 29 €** et **Audit Express 149 €** (*TVA non applicable, art. 293 B du CGI*), temps humain réel passé par livraison Audit Express | Stripe + relevé bancaire + suivi manuel |
| **Visibilité SEO** | Pages indexées (`/8` guides + hub), impressions, clics et requêtes exactes | Google Search Console (`*.pages.dev`) |

*Note sur l'arithmétique unitaire post-vente (frais Stripe, URSSAF+CFP `25,8 %` BNC SSI / `12,4 %` BIC vente sur brut, charges différées CFE / RC Pro / domaine `.fr`) : se reporter au tableau exact dans [`docs/06-verification-and-14day-plan.md`](./06-verification-and-14day-plan.md).*

### 6.2 Porte de décision principale : **50 prises de contact B2B qualifiées + 200 sessions outil**

Ne **pas** ajouter de nouvelles fonctionnalités techniques ni acheter de nom de domaine avant d'avoir atteint **au moins 50 prises de contact B2B qualifiées (avec constat factuel réel)** **et** **200 sessions outil observées** (ou un bilan d'étape à J30 si le rythme est plus lent).

| Constat observé à la porte de décision | Décision immédiate | Action concrète |
| :--- | :--- | :--- |
| **0 réponse positive sur 50 emails B2B** (et plusieurs refus / silence total) | **Pivot message / cible** | Stopper le template actuel. Relire les refus / vérifier si le constat factuel était assez concret, si le sous-domaine `*.pages.dev` freine le clic, ou si la cible (ex. artisan BTP vs e-commerçant vs agence) ne ressent pas d'urgence. Changer d'angle ou de verticale sur la tranche suivante de 20 contacts. |
| **Réponses intéressées mais 0 achat** (sur 50 contacts + 200 sessions) | **Ajuster l'offre / le prix / la réassurance** | Noter les objections exactes : le gratuit suffit-il déjà ? Le périmètre 29 € est-il flou ? Le paiement par virement SEPA B2B est-il préféré à Stripe ? Enlever toute friction inutile avant de coder quoi que ce soit. |
| **Au moins 1 encaissement réel (29 € ou 149 €)** | **Continuer & réinvestir prudemment** | Chronométrer le temps humain réel passé sur la livraison (surtout Audit Express 149 €). **Seulement après encaissements cumulés couvrant la dépense**, envisager l'achat d'un nom de domaine `.fr` (avec redirections `301` + canonicals). |
| **Taux de `STOP` anormalement élevé ou retour négatif sur l'approche** | **Arrêt immédiat de la séquence email** | Stopper la prospection par email sur ce segment, vérifier la qualité de la sélection des adresses publiques et basculer sur les leviers 1 (GitHub) et 2 (réponses techniques sur demande). |
| **À M3 : < 8 pages indexées ou quasi aucune impression dans GSC** | **Diagnostic SEO avant tout nouveau contenu** | Vérifier `sitemap.xml`, balises `canonical`, `robots.txt` et logs GSC. **Ne pas publier de 9e page métier** tant que les 8 premières ne sont pas correctement indexées et diagnostiquées. |
| **Temps de livraison Audit Express 149 € trop lourd** | **Resserrer le périmètre ou la grille** | Limiter strictement l'analyse au périmètre prévu (**1 site web + 1 à 2 modèles de factures**) et documenter une checklist de QA interne pour ne pas dériver en conseil sur mesure non facturé. |

---

*Document rédigé pour ConformKit FR — aucune prévision garantie de trafic, de classement Google ou de revenus. Outil technique d'aide à la vérification, ne constitue pas un conseil juridique ou fiscal (Loi du 31/12/1971).*
