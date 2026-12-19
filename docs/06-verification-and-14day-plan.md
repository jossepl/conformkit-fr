# 06 — Contre-audit indépendant, arithmétique unitaire & plan d'exécution J1–J14 (cycle budget strict `0 €`)

> **Date du contre-audit :** 19 décembre 2026  
> **Auditeur indépendant (red-team) :** `@verifier-0eur`  
> **Dépôt vérifié :** `C:\Users\Josse\.gemini\antigravity\scratch\conformkit-fr`  
> **Avertissement légal :** Outil technique d'aide à la vérification — ne constitue pas un conseil juridique ou fiscal (Loi n° 71-1130 du 31/12/1971).

---

## 1. Verdict final : **`GO avec réserves`**

Le dépôt passe intégralement la vérification technique, sécurité, CSP, paiement sans abonnement fixe et cohérence inter-documents pour un **lancement statique à `0,00 €` décaissé** (zéro achat de nom de domaine, zéro serveur, zéro abonnement SaaS avant encaissement).

Deux vrais résidus obsolètes détectés lors du premier passage red-team ont été signalés aux propriétaires (#24), corrigés (#25, #26) et **revérifiés** :
1. **`README.md` l. 7** (`@zero-cash-architect`) : retirait encore mal la comparaison `Stripe Checkout vs Lemon Squeezy` → mis à jour vers les 4 presets actifs (`Stripe EEE standard`, `carte pro / hors EEE indicatif`, `MoR sans abonnement fixe indicatif`, `virement SEPA B2B 0 €`).
2. **`src/engine/exportKit.ts` l. 34** (`@payment-zero-fixed`) : commentaire JSDoc pointant encore vers le fichier supprimé `api/lemon-webhook.ts` → mis à jour vers `api/stripe-webhook.ts`.

### Pourquoi « avec réserves » (aucun bloquant technique) ?
Les réserves restantes sont **strictement humaines, administratives et pré-lancement** (aucune ne peut être résolue par du code) :
- Renseigner l'identité légale réelle, le SIRET, l'adresse de domiciliation et l'hébergeur effectivement retenu (`Cloudflare Inc.` primaire / `GitHub Inc.` miroir) dans les templates de `docs/05-mentions-cgv-templates.md`.
- Créer et tester en mode réel les **Stripe Payment Links** (`29 €` et `149 €`, *TVA non applicable, art. 293 B du CGI*), injecter `VITE_CHECKOUT_URL_PRO`, `VITE_CHECKOUT_URL_AUDIT`, `VITE_CONTACT_URL` (sans exposer `STRIPE_WEBHOOK_SECRET`).
- Rester en **B2B strict** au lancement (sinon souscrire un médiateur de la consommation `art. L612-1 C. conso.` **avant** toute 1re vente B2C).
- Faire relire/valider les mentions légales, CGV et le statut fiscal/PA e-facture selon sa situation réelle (voir § 5).

---

## 2. Bilan honnête : « `0 €` cash au départ ≠ `0 €` de charges après vente »

Un budget initial de **`0,00 €` décaissé** supprime le risque de perte fixe avant validation marchande, **mais ne supprime ni les commissions variables de paiement, ni les prélèvements sociaux/fiscaux, ni les obligations réglementaires post-ventes ou à seuils**.

| Poste | Coût avant le 1er euro encaissé | Coût / obligation après encaissement ou à seuil |
| :--- | ---: | :--- |
| Hébergement statique `*.pages.dev` (Cloudflare Pages Free + `_headers` CSP) | **0,00 €** | `0,00 €` dans les limites du quota gratuit *(domaine `.fr` optionnel uniquement post-encaissement)* |
| Fallback miroir `*.github.io` (GitHub Pages dépôt public) | **0,00 €** | `0,00 €` *(limite : n'applique **pas** `public/_headers` et CGU restrictives pour le commerce direct)* |
| CI/CD GitHub Actions (dépôt public) | **0,00 €** | `0,00 €` sur runners Linux standards publics |
| Email dédié gratuit (ex. Proton Mail Free) | **0,00 €** | `0,00 €` *(crédibilité/délivrabilité B2B réduites ; vérifier les CGU d'usage pro)* |
| Stripe (création compte + Payment Links) / Virement SEPA | **0,00 €/mois** | Commission variable à la transaction uniquement (voir tableau ci-dessous) ; SEPA `0 €` processeur |
| **Cotisations URSSAF + CFP (micro BNC SSI)** | **0,00 €** *(déclaration à 0 € obligatoire)* | **`25,8 %` du CA BRUT encaissé** (`25,6 % + 0,2 % CFP`) **sans déduction des frais Stripe** |
| **IR / Option Versement Libératoire (VFL)** | **0,00 €** | Barème IR après abattement micro **ou** VFL **`+2,2 %`** (BNC, sous conditions RFR N-2) |
| **CFE (année 2+)** | **0,00 €** *(exonération année 1 civile)* | Due dès l'année 2 si CA annuel **`> 5 000 €`** (montant communal variable ; indicatif `240–900 €`) |
| **Médiateur de la consommation B2C (`art. L612-1`)** | **0,00 €** *(si **B2B strict** uniquement)* | Obligatoire **avant la 1re vente B2C** (~50 à 120 €/an indicatif selon organisme agréé CECMC) |
| **RC Pro** | **0,00 €** *(non imposée légalement ici)* | Fortement recommandée dès ventes régulières d'Audits Express *(ordre indicatif ~150–300 €/an)* |
| **Plateforme Agréée (PA) — e-facture** | **0,00 € uniquement si offre gratuite disponible** | Réception obligatoire depuis **01/09/2026** ; émission/e-reporting micro dès **01/09/2027** *(gratuité pérenne non garantie)* |
| **Nom de domaine `.fr`** | **0,00 €** *(non acheté avant ventes)* | Reporté jusqu'à disposer d'au moins **~20 € nets dédiés** post-encaissement (création + renouvellement + marge) |

### Arithmétique unitaire exacte par vente (aucune projection de revenus)

> **Important :** ce document ne contient **aucune prévision ni promesse de volume de ventes ou de revenus** sur J1–J90. Un scénario **`0 vente / 0 €`** est possible en partant de zéro audience. Les calculs ci-dessous donnent exclusivement l'économie **unitaire exacte pour 1 vente** en micro-entreprise libérale BNC hors CIPAV (`liberal_bnc_ssi` : **`25,8 %` URSSAF+CFP sur brut** ; *TVA non applicable, art. 293 B du CGI*).

#### Pack Pro — `29,00 €` *(TVA non applicable, art. 293 B du CGI)*

| Canal (`0 €/mois` fixe) | Brut encaissé | Frais processeur *(exact / arrondi)* | URSSAF + CFP `25,8 %` sur brut *(exact / arrondi)* | Net avant IR *(arrondi ligne / exact)* |
| :--- | ---: | ---: | ---: | ---: |
| **Stripe EEE standard** (`1,5 % + 0,25 €`) | 29,00 € | 0,69 € *(0,685 €)* | 7,48 € *(7,482 €)* | **20,83 €** *(20,833 €)* |
| **Stripe pro / hors EEE indicatif** (`2,9 % + 0,25 €`) | 29,00 € | 1,09 € *(1,091 €)* | 7,48 € *(7,482 €)* | **20,43 €** *(20,427 €)* |
| **Virement SEPA B2B** (`0 €`) | 29,00 € | 0,00 € | 7,48 € *(7,482 €)* | **21,52 €** *(21,518 €)* |
| *Pour repère : MoR indicatif (`5,0 % + 0,50 €`)* | *29,00 €* | *1,95 € (1,950 €)* | *7,48 € (7,482 €)* | ***19,57 €** (19,568 €)* |

#### Audit Express — `149,00 €` *(TVA non applicable, art. 293 B du CGI)*

Périmètre unique aligné partout : **1 site web + 1 à 2 modèles de factures + rapport écrit priorisé avec citations légales + suivi écrit 7 j sous 48–72 h ouvrées, hors conseil juridique (Loi du 31/12/1971)**.

| Canal (`0 €/mois` fixe) | Brut encaissé | Frais processeur *(exact / arrondi)* | URSSAF + CFP `25,8 %` sur brut *(exact / arrondi)* | Net avant IR *(arrondi ligne / exact)* |
| :--- | ---: | ---: | ---: | ---: |
| **Stripe EEE standard** (`1,5 % + 0,25 €`) | 149,00 € | 2,49 € *(2,485 €)* | 38,44 € *(38,442 €)* | **108,07 €** *(108,073 €)* |
| **Stripe pro / hors EEE indicatif** (`2,9 % + 0,25 €`) | 149,00 € | 4,57 € *(4,571 €)* | 38,44 € *(38,442 €)* | **105,99 €** *(105,987 €)* |
| **Virement SEPA B2B** (`0 €`) | 149,00 € | 0,00 € | 38,44 € *(38,442 €)* | **110,56 €** *(110,558 €)* |
| *Pour repère : MoR indicatif (`5,0 % + 0,50 €`)* | *149,00 €* | *7,95 € (7,950 €)* | *38,44 € (38,442 €)* | ***102,61 €** (102,608 €)* |

**Rappels d'options fiscales (unitaires) :**
- **Option VFL (`+2,2 %` BNC sur brut, si éligible) :** `-0,64 €` *(0,638 €)* sur `29 €` ; `-3,28 €` *(3,278 €)* sur `149 €`.
- **Option ACRE (1re année, si éligible) — BNC SSI `12,8 % + 0,2 % CFP = 13,0 %` :** cotisations réduites à `3,77 €` sur `29 €` *(au lieu de 7,48 €)* et `19,37 €` sur `149 €` *(au lieu de 38,44 €)*.
- **Repère BIC vente de marchandises :** `12,3 %` cotisations + **`0,1 %` CFP** = **`12,4 %`** total *(VFL `+1,0 %` → `13,4 %`)*.
- **Repère grille Stripe FR publiée** (voir `docs/08-payment-zero-fixed.md`) : cartes EEE pro/premium `2,8 % + 0,25 €` (`1,06 €` sur `29 €` / `4,42 €` sur `149 €`) ; UK `2,5 % + 0,25 €` ; hors EEE/UK `3,15 % + 0,25 €` (`1,16 €` / `4,94 €`) ; conversion devise `+2 %`.

---

## 3. Preuves d'exécution réelles & contre-audit croisé

### 3.1 Sorties exactes des commandes (après corrections finales #25 et #26)

| Commande | Exit | Sortie exacte observée |
| :--- | :---: | :--- |
| `npm run validate` | **`0`** | `[validate-rules] OK — version=2026.12.1, lastVerifiedDate=2026-12-19, age=0j/90j, 9 règles facture, 5 règles site, 8 métiers.` |
| `npm run typecheck` | **`0`** | `tsc --noEmit` — aucune erreur TypeScript strict (`erasableSyntaxOnly`) |
| `npm test` | **`0`** | `ℹ tests 21` · `ℹ pass 21` · `ℹ fail 0` · `ℹ skipped 0` · `ℹ duration_ms 448.8938` (1er passage : `220.6046 ms`) |
| `npm run build` | **`0`** | `[generate-pseo] OK — 8 pages générées dans public/metiers/, sitemap.xml (9 URLs) et robots.txt mis à jour.` · `dist/index.html 0.78 kB` · `dist/assets/index-CDQ80HnC.css 10.40 kB` · `dist/assets/index-I7IBa3cI.js 103.21 kB` |
| `npm run audit:sample` | **`0`** | Facture `100/100 (conforme)` (`1800.00 €`, 0 erreur) · Site `100/100 (conforme)` (`13` validés, 0 à corriger) |
| `node scripts/audit-cli.mjs --invoice samples/sample-invoice-noncompliant.json --format md` | **`2`** | `Score : 6/100 (non_conforme)` · `Total HT : 500.00 €` · `Total TVA : 100.00 €` · `Total TTC : 600.00 €` · `Erreurs bloquantes : 9 · Avertissements : 1` (`INV-NUM-001`, `INV-DATE-003`, `INV-SEL-001`, `INV-SEL-003`, `INV-2026-001`, `INV-TVA-001`, `INV-TVA-002`, `INV-PAY-001`, `INV-PAY-002`, `INV-OPT-001`) |

### 3.2 Contre-audit sécurité, webhook Stripe, CSP & secrets

| Contrôle | Résultat | Preuve / observation |
| :--- | :---: | :--- |
| Suppression `api/lemon-webhook.ts` | **PASS** | `Test-Path 'api/lemon-webhook.ts'` → `False` |
| Suppression `tests/lemonWebhook.test.ts` | **PASS** | `Test-Path 'tests/lemonWebhook.test.ts'` → `False` |
| Présence & revue de `api/stripe-webhook.ts` | **PASS** | HMAC-SHA256 sur `Buffer` exact `${t}.${rawBody}`, `timingSafeEqual` (longueur 64 hex vérifiée), multi-`v1` (rotation), anti-replay obligatoire `±300 s` (`400`), méthode ≠ `POST` (`405`), payload > 1 Mio (`413`), rate-limiter borné (`429`), validation schéma `evt_`/`type`/`data.object` (`400`), `FileIdempotencyStore` (TTL + plafond + écriture atomique `.tmp` unique + `rename` avec retry Windows `EPERM`/`EBUSY`/`EACCES`), **marquage uniquement APRÈS succès de `onVerifiedEvent`** (`500 HANDLER_ERROR` sans marquage pour retry Stripe sûr). *Note technique mineure : en cas de deux requêtes simultanées strictement concurrentes pour le même `evt_id`, un adaptateur serverless D1 (`INSERT OR IGNORE` transactionnel) ou un verrou in-flight complètera utilement le schéma.* |
| `tests/stripeWebhook.test.ts` | **PASS** | 7/7 tests passés, incluant persistance disque entre **2 instances distinctes** de `FileIdempotencyStore` + purge TTL (`os.tmpdir()`), échec handler `500` → retry `200`, `401`/`400`/`405`/`413`/`429`. |
| `INLINE_STYLE_HITS` (`src/main.ts`, `scripts/generate-pseo.mjs`, `index.html`, `public/metiers/`, `dist/`) | **PASS** | **`INLINE_STYLE_HITS=0`** (100 % compatible CSP `style-src 'self'`) |
| `public/_headers` | **PASS** | `default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests` + `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `COOP`, `CORP` |
| Secrets en dur (`sk_live`, `sk_test`, `whsec_`, `pk_live`, `AIza`, `ghp_`, `Bearer`) | **PASS** | **`SECRET_HITS=0`** sur tout le dépôt (hors `node_modules`/`.git`/`dist`/`package-lock.json`) |
| `deploy-pages.yml` & `ci.yml` | **PASS** | `ci.yml` gratuit dépôt public (Node `22`, `timeout-minutes: 10`, `concurrency`) ; `deploy-pages.yml` fallback manuel `workflow_dispatch` utilisant `env:` sans interpolation shell directe, exécute `validate`, `typecheck`, `test`, `build` avant upload. |

### 3.3 Matrice de cohérence inter-documents (`src/main.ts`, `README.md`, `.env.example`, `data/rules-fr.json`, `docs/01`–`08`)

| Règle vérifiée | Résultat | Détail |
| :--- | :---: | :--- |
| Zéro achat de domaine avant le 1er euro | **PASS** | Défaut `https://conformkit-fr.pages.dev` partout ; achat `.fr` explicitement reporté post-encaissement (~20 € nets dédiés). Seul hit `12 €` : mention explicite du report dans `docs/01:167`. |
| Zéro Lemon Squeezy actif | **PASS** | `CODE_LEMON_HITS=0` sur `src/`, `api/`, `tests/`, `scripts/`. Toutes les mentions restantes (`.env.example`, `README.md:28`, `data/professions.json:295`, `data/rules-fr.json:210`, `docs/01`, `04`, `07`, `08`) sont strictement des **notes historiques** (`16/11/2026 → 31/03/2027`). |
| Périmètre Audit Express `149 €` identique partout | **PASS** | Partout : **1 site web + 1 à 2 modèles de factures + rapport écrit priorisé avec citations légales + suivi écrit 7 j sous 48–72 h ouvrées, hors conseil juridique (Loi 31/12/1971)**. Zéro mention résiduelle `3 factures` / `call 20 min` *(le seul hit regex `20 min` est le timeout de build Cloudflare Pages dans `docs/07:62`)*. |
| `art. 1-1 LCEN` comme référence active | **PASS** | Aucune occurrence de `6 III-1` utilisée seule comme référence active (les 9 hits citent `art. 1-1` en premier avec parenthèse informative `ex-art. 6 III-1, loi SREN n°2024-449`). |
| `0,1 %` CFP BIC vente (`12,4 %`) & `25,8 %` BNC SSI | **PASS** | `OLD_BIC_13_3=0` ; `data/rules-fr.json` (`cfpRate: 0.001` → `12,4 %`, BNC SSI `0.256 + 0.002 = 25,8 %`) aligné avec `docs/01`, `02`, `03`, `04`, `05`, `08`. |
| `TVA non applicable, art. 293 B du CGI` (sans `TTC` sur `29 €`/`149 €`) | **PASS** | **`TTC_PRICE=0`** partout. |
| Zéro faux chiffre de revenus / zéro lien RLL fermé / zéro mot interdit en copy | **PASS** | **`RLL_ODR=0`** ; **`UNSAFE_INLINE=0`** ; les 2 hits `FORBIDDEN_CLAIM` (`docs/03:6`, `docs/04:118`) figurent uniquement dans des encadrés interdisant ces expressions. Les placeholders `[À COMPLÉTER]` restants se trouvent uniquement dans le brouillon Markdown généré pour l'utilisateur final (`src/engine/siteCompliance.ts` + description `README.md:6`) ; les docs opérateur utilisent des balises explicites `[Champ opérateur obligatoire : ...]`. |

*Note de précision mineure (non bloquante) :* dans `docs/05-mentions-cgv-templates.md:132`, la clause d'indemnité forfaitaire de recouvrement `40 €` cite `art. L441-10` du Code de commerce ; elle est exacte et peut également mentionner `art. D441-5` pour précision maximale (comme `src/engine/invoiceValidator.ts`).

### 3.4 Arborescence réelle vérifiée (`conformkit-fr/`)

```text
.env.example
.gitignore
.github/workflows/ci.yml
.github/workflows/deploy-pages.yml
.github/workflows/weekly-freshness.yml
api/stripe-webhook.ts
data/professions.json
data/rules-fr.json
docs/01-market-study.md
docs/02-distribution-seo.md
docs/03-copywriting-funnel.md
docs/04-risk-compliance.md
docs/05-mentions-cgv-templates.md
docs/06-verification-and-14day-plan.md
docs/07-zero-cash-architecture.md
docs/08-payment-zero-fixed.md
index.html
LICENSE
package.json
package-lock.json
public/_headers
public/robots.txt
public/sitemap.xml
public/metiers/<8 professions>/index.html + styles.css
README.md
samples/sample-invoice.json
samples/sample-invoice-noncompliant.json
samples/sample-site.json
scripts/audit-cli.mjs
scripts/generate-pseo.mjs
scripts/validate-rules.d.mts
scripts/validate-rules.mjs
src/engine/exportKit.ts
src/engine/facturxXml.ts
src/engine/invoiceValidator.ts
src/engine/siteCompliance.ts
src/engine/types.ts
src/engine/urssafCalculator.ts
src/main.ts
src/styles.css
src/utils/escape.ts
src/vite-env.d.ts
tests/facturxXml.test.ts
tests/invoiceValidator.test.ts
tests/siteCompliance.test.ts
tests/stripeWebhook.test.ts
tests/urssafCalculator.test.ts
tests/validateRules.test.ts
tsconfig.json
vite.config.ts
```
*(Générés au build : `dist/` avec `_headers`, `index.html`, `assets/`, `metiers/`, `robots.txt`, `sitemap.xml`.)*

---

## 4. Checklist opérationnelle J1–J14 à **`0,00 €` décaissé** (30–60 min/jour)

> **Règle absolue J1–J14 :** **`0,00 €` dépensé** — aucun achat de domaine `.fr`, aucun SaaS payant, aucune publicité payante, aucun bot de prospection.

| Jour | Temps | Action concrète | Agents | Humain | Sortie vérifiable |
| :---: | :---: | :--- | :---: | :---: | :--- |
| **J1** | 45 min | Publier le dépôt GitHub **public** (CI gratuite) et vérifier le passage vert de `.github/workflows/ci.yml`. | Préparer release note / README | Créer le repo, pousser, vérifier l'onglet Actions | CI verte (Node `22`, `validate`/`typecheck`/`test`/`build`) |
| **J2** | 45 min | Déployer sur **Cloudflare Pages Free** (`*.pages.dev`, **0 €**). Vérifier que `public/_headers` est bien servi (`curl -I`). | Contrôler la liste d'en-têtes attendus | Connecter repo → `npm run build` / `dist/` | URL HTTPS active + CSP `style-src 'self'` confirmée |
| **J3** | 45 min | Créer l'adresse email dédiée gratuite (ex. Proton Mail Free) et compléter les champs `[Champ opérateur obligatoire : ...]` de `docs/05`. | Vérifier absence de placeholder oublié | Saisir identité légale, SIRET, adresse, hébergeur | Mentions `art. 1-1 LCEN`, RGPD, CGV B2B strict prêts |
| **J4** | 45 min | Créer le compte **Stripe** (`0 €/mois` fixe, KYC) et 2 **Payment Links** (`29 €` et `149 €`, mention `TVA non applicable, art. 293 B du CGI`). Préparer RIB pour virement SEPA B2B. | Mettre à jour gabarits d'emails `docs/03` | Valider KYC Stripe + générer liens + définir env Vite `VITE_CHECKOUT_URL_*` et `VITE_CONTACT_URL` | 2 liens testés en aperçu + rebuild Cloudflare Pages |
| **J5** | 30 min | Vérifier le site dans **Google Search Console** via balise meta ou fichier HTML gratuit (DNS impossible sans domaine propre) et soumettre `sitemap.xml` (9 URLs). | Vérifier `canonical` et `sitemap.xml` | Ajouter propriété préfixe URL + valider | Propriété vérifiée + sitemap soumis |
| **J6** | 45 min | Tester un parcours complet de bout en bout (facture non conforme → `EXIT 2` CLI, export Factur-X XML, simulateur URSSAF, liens Tarifs, page métier). | Lister bugs éventuels | Tester sur desktop + mobile réel | Checklist QA signée, 0 erreur console/CSP |
| **J7** | 45 min | Publier le **post LinkedIn fondateur** sobre (`docs/03`) + 1 commentaire utile sur un fil freelance/facturation (zéro auto-promo brute). | Ajuster le texte selon retours | Publier manuellement depuis profil personnel | Post en ligne + liens propres |
| **J8** | 45 min | Constituer une liste manuelle de **15 prospects B2B qualifiés** (freelances/TPE avec email pro public + constat réel vérifié sur leur site via l'outil). | Pré-structurer les constats factuels fournis | Vérifier chaque site, sélectionner les 15 | Tableau 15 prospects + constats vérifiés |
| **J9** | 45 min | Envoyer manuellement **10 emails B2B conformes CNIL** (gabarit `docs/03` : constat réel + `art. 6.1.f` + SIRET + `STOP`). | Relecture conformité/ton des brouillons | Envoi manuel (1 par 1, rythme lent) | 10 emails envoyés + journal de suivi (`STOP` respectés) |
| **J10** | 45 min | Répondre aux retours/questions + publier **1 post transparent `r/freelance_fr`** (`docs/03`) si les règles du subreddit l'autorisent. | Rédiger réponses techniques sourcées | Valider règles subreddit + publier/répondre | Retours utilisateurs consignés |
| **J11** | 45 min | Identifier **15 nouveaux prospects B2B** et envoyer **10 emails manuels** ciblés (total cumulé : 20 envois). | Résumer objections récurrentes | Vérifier constats + envoyer manuellement | 20 envois cumulés, tracking réponses |
| **J12** | 45 min | Si 1re commande `29 €` ou `149 €` : livrer proprement (Pack Pro via email / Audit Express sous **48–72 h ouvrées** avec relecture humaine). Sinon : envoyer **10 nouveaux emails B2B** qualifiés. | Pré-générer le brouillon de rapport technique | **Relecture humaine obligatoire** avant tout envoi client | 1re livraison impeccable ou 30 envois cumulés |
| **J13** | 45 min | Corriger les frictions UX/copy signalées par les premiers visiteurs ou prospects ; vérifier fraîcheur des règles (`npm run validate`). | Patches ciblés + tests | Relecture et validation déploiement | Déploiement propre + 0 régression |
| **J14** | 45 min | **Bilan intermédiaire à `0 €` décaissé** : compter sessions, exécutions CLI/outil, réponses B2B, demandes et ventes réelles (sans extrapoler). Continuer vers la porte de décision **50 contacts qualifiés + 200 sessions** (`docs/02`). | Synthétiser signaux observables | Décider : poursuivre, ajuster le message/cible, ou arrêter | Décision factuelle consignée |

---

## 5. Incertitudes & statuts à vérifier par l'humain avant lancement

1. **Gratuité et disponibilité réelle des Plateformes Agréées (PA) e-facture (2026–2027)** : réception obligatoire depuis le **01/09/2026**, émission/e-reporting micro dès le **01/09/2027**. Vérifier sur l'annuaire officiel `impots.gouv.fr` quelles PA proposent effectivement une offre gratuite pérenne adaptée à votre volume et votre statut.
2. **Taux & seuils fiscaux Loi de Finances en vigueur** : les prélèvements (`25,8 %` BNC SSI, `12,4 %` BIC vente, seuils TVA `37 500 €` / `85 000 €`, plafonds micro, CFE) doivent être revérifiés sur `autoentrepreneur.urssaf.fr` et `impots.gouv.fr` avant facturation.
3. **Grilles tarifaires exactes Stripe France et éligibilité KYC** : les majorations cartes pro/UK/hors EEE, litiges (`20 €`) et conversion devise (`+2 %`) peuvent évoluer sur `stripe.com/fr/pricing`. Vérifier également l'éligibilité de l'activité « outils/audits de conformité documentaire » dans les activités restreintes Stripe.
4. **CGU commerciales des tiers gratuits** :
   - **Cloudflare Pages Free** : autorisé tant qu'aucune donnée de carte bancaire n'est collectée/traitée directement sur le site (redirection externe Stripe OK).
   - **GitHub Pages** : usage commercial direct restreint par les CGU GitHub et **absence totale de `public/_headers`** — à limiter au miroir/documentation open-source.
   - **Proton Mail Free / Gmail gratuit** : conçus à l'origine pour un usage personnel ; vérifier les CGU et le risque de filtrage spam B2B (absence de `SPF`/`DKIM`/`DMARC` sur domaine propre).
5. **Périmètre B2B strict vs B2C** : en cas d'acceptation de la moindre commande particulière B2C, la souscription d'un **médiateur de la consommation agréé CECMC** (`art. L612-1 C. conso.`) et l'application stricte de la renonciation expresse à la rétractation (`art. L221-28 13°`) deviennent obligatoires **avant** encaissement.
6. **Qualification juridique des livrables (Loi n° 71-1130 du 31/12/1971)** : vérifier que chaque rapport d'Audit Express reste strictement un **constat technique et documentaire** (mentions présentes/absentes, citations de textes publics) sans rédaction juridique sur mesure ni garantie de conformité.
7. **Assurance RC Pro & obligation de compte bancaire dédié** : la RC Pro est recommandée dès ventes régulières d'Audits Express ; un compte bancaire dédié est obligatoire si le CA dépasse **`10 000 €` pendant 2 années civiles consécutives** (`art. L613-10 CSS`).
