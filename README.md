# ConformKit FR

Suite **100 % locale** de vérification technique pour indépendants et micro-entreprises en France :

1. **Facture 2026 & Factur-X** : validation déterministe des mentions légales (score `/100`, citations officielles) et génération XML **CrossIndustryInvoice (EN16931 Minimum)** strictement échappé.
2. **Audit Site LCEN / RGPD / Cookies / CGV** : checklist déclarative + génération d'un brouillon Markdown structuré (`[À COMPLÉTER]`).
3. **Simulateur Micro-Entreprise** : calcul URSSAF BIC/BNC sur CA brut, ACRE, versement libératoire, proximité seuil franchise TVA, CFE indicative et frais de paiement (`Stripe EEE standard`, `carte pro / hors EEE indicatif`, `MoR sans abonnement fixe indicatif`, `virement SEPA B2B 0 €`).
4. **CLI open-core (MIT)** : exécutable en local ou en CI sans transpileur externe (`node scripts/audit-cli.mjs`).
5. **Pages guides métiers statiques (8 professions)** : générées automatiquement dans `public/metiers/` avec JSON-LD (`SoftwareApplication` + `FAQPage`), `sitemap.xml` et `robots.txt`.

> **Confidentialité :** 100 % local dans votre navigateur — aucune donnée envoyée sur un serveur tiers.
>
> **Avertissement légal :** Outil technique d'aide à la vérification — ne constitue pas un conseil juridique ou fiscal (Loi du 31/12/1971).

## Stack 0 € (aucune dépense avant le 1er encaissement)

**Objectif budgétaire strict : `0,00 €` décaissé au lancement** (aucun abonnement mensuel, aucun serveur, aucun achat de nom de domaine avant d'avoir encaissé un net suffisant). Voir le détail complet des quotas, CGU et risques dans [`docs/07-zero-cash-architecture.md`](./docs/07-zero-cash-architecture.md).

- **Hébergement primaire (0 €)** : **Cloudflare Pages** sur sous-domaine HTTPS gratuit (`https://conformkit-fr.pages.dev`), avec application native de [`public/_headers`](./public/_headers) (CSP stricte `default-src 'self'`, `script-src 'self'`, `style-src 'self'`, `connect-src 'self'`).
- **Hébergement de repli / miroir (0 €)** : **GitHub Pages** (`*.github.io` sur dépôt public) via le workflow manuel [`.github/workflows/deploy-pages.yml`](./.github/workflows/deploy-pages.yml) (`workflow_dispatch`). **Limite critique :** GitHub Pages **n'applique pas** `public/_headers` (en-têtes HTTP de sécurité/CSP non imposés en fallback) et ses CGU limitent l'usage commercial direct (à réserver à la doc/miroir open-source).
- **CI/CD (0 €)** : **GitHub Actions** sur dépôt public (runners Linux standards gratuits, Node `22.x >= 22.18.0`).
- **Contact (0 €)** : adresse email dédiée gratuite sans achat de domaine (ex. Proton Mail Free) ou formulaire externe gratuit — migration vers un domaine `.fr` déclenchée uniquement après encaissement net suffisant.

## Paiement sans abonnement fixe (mise à jour décembre 2026)

- **0 €/mois d'abonnement fixe** : utilisez **Stripe Payment Links / Checkout** (`1,5 % + 0,25 €` indicatif carte EEE standard, hors frais carte pro/hors EEE) via `VITE_CHECKOUT_URL_PRO` et `VITE_CHECKOUT_URL_AUDIT`, et/ou le **virement SEPA** (`0 €` de frais processeur).
- Offres en franchise de TVA (`TVA non applicable, art. 293 B du CGI`) : Pack Pro `29 €` et Audit Express `149 €` (1 site web + 1 à 2 modèles de factures + rapport écrit priorisé + suivi écrit 7 j sous 48–72 h ouvrées, hors conseil juridique Loi du 31/12/1971).
- **Note historique Lemon Squeezy :** les nouvelles inscriptions sont fermées depuis le **16/11/2026** et l'arrêt du traitement des paiements est annoncé pour le **31/03/2027**. Le dépôt n'intègre plus de handler Lemon Squeezy.
- **Automatisation ultérieure (hors J1 statique) :** [`api/stripe-webhook.ts`](./api/stripe-webhook.ts) fournit un handler de référence vérifiant la signature HMAC-SHA256 Stripe (`${t}.${rawBody}`, `timingSafeEqual`, multi-`v1`, anti-replay ±300 s), les statuts `400`/`405`/`413`/`429`, et une **idempotence persistante atomique sur disque** écrite uniquement après succès du traitement.

## Prérequis

- Node.js `>= 22.18.0` (testé sur Node `v26.13.0`, compatible CI Node `22.x`)
- npm `>= 10`

## Installation & commandes

```bash
npm install
npm run validate      # Valide data/rules-fr.json + data/professions.json + fraîcheur (maxAgeDays)
npm run typecheck     # tsc --noEmit (strict, erasableSyntaxOnly)
npm test              # Tests unitaires natifs node --test (sans transpileur)
npm run pseo          # Génère public/metiers/* (8 pages) + sitemap.xml + robots.txt + contrôle zéro style inline
npm run build         # validate + pseo + vite build -> dist/
npm run audit:sample  # Lance la CLI sur samples/sample-invoice.json & samples/sample-site.json
```

### Utilisation CLI

```bash
node scripts/audit-cli.mjs --sample --format md
node scripts/audit-cli.mjs --invoice samples/sample-invoice-noncompliant.json --format json
node scripts/audit-cli.mjs --invoice ma-facture.json --xml --format md
node scripts/audit-cli.mjs --site mon-site.json --format md
```

Codes de sortie :
- `0` : conforme (aucune erreur bloquante)
- `2` : anomalies bloquantes détectées
- `1` : erreur d'usage ou d'entrée/sortie

## Déploiement statique (coût 0 €)

### Primaire : Cloudflare Pages (`https://conformkit-fr.pages.dev`)
- Commande de build : `npm run build`
- Dossier publié : `dist/`
- Variable d'environnement optionnelle : `SITE_URL=https://conformkit-fr.pages.dev` (valeur par défaut intégrée dans [`scripts/generate-pseo.mjs`](./scripts/generate-pseo.mjs))
- En-têtes de sécurité appliqués nativement depuis [`public/_headers`](./public/_headers) (`Content-Security-Policy` stricte `default-src 'self'; script-src 'self'; style-src 'self'; connect-src 'self'`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `COOP`, `CORP`)
- Variables optionnelles : copiez `.env.example` (ne préfixez **jamais** un secret serveur par `VITE_`).

### Fallback manuel : GitHub Pages (dépôt public uniquement)
- Déclenchement manuel via GitHub Actions : workflow [`.github/workflows/deploy-pages.yml`](./.github/workflows/deploy-pages.yml) (`workflow_dispatch`).
- Exécute `npm run validate`, `npm run typecheck`, `npm test` et `npm run build` avec `SITE_URL` avant upload de l'artefact `dist/`.
- **Attention :** GitHub Pages ignore `public/_headers` ; utilisez Cloudflare Pages pour le déploiement principal en production.

## Sécurité & transparence

- Zéro base de données serveur, zéro cookie publicitaire, zéro CDN ou police externe, zéro analytics tiers activé par défaut.
- Échappement HTML systématique contre XSS, zéro attribut `style="..."` inline (compatible `style-src 'self'`), et échappement XML strict (y compris suppression des caractères de contrôle XML 1.0) dans Factur-X.
- Aucune donnée de carte bancaire traitée sur le site statique (redirection externe vers Stripe Payment Links hébergé ou paiement par virement SEPA).
- La vérification de clé Pack Pro dans l'interface statique (`CKFR-XXXX-XXXX-XXXX`) est une vérification de **format non cryptographique** destinée à éviter les fautes de saisie.
- Les taux et seuils micro-entreprise sont **indicatifs et éditables** : vérifiez systématiquement la Loi de Finances en vigueur sur [impots.gouv.fr](https://www.impots.gouv.fr) et [urssaf.fr](https://www.autoentrepreneur.urssaf.fr).

## Licence

Code moteur, interface et CLI sous licence **MIT** ([`LICENSE`](./LICENSE)).
