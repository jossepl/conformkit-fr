# Architecture Zéro Cash — ConformKit FR (`0,00 €` avant le 1er encaissement)

> **Date de vérification documentaire :** 19 décembre 2026
> **Principe directeur :** **0,00 € de dépenses sortantes** avant le premier encaissement net disponible — **aucun nom de domaine acheté, aucun abonnement SaaS fixe, aucun serveur, aucune base de données.**
>
> **Avertissement :** outil technique — ne constitue pas un conseil juridique ou fiscal (Loi du 31/12/1971). Les quotas et CGU des fournisseurs tiers évoluent ; les points à recontrôler avant mise en ligne sont listés en section 6.

---

## 1. Schéma textuel de l'architecture `0 €`

```text
                       [ Visiteur / Prospect / Client ]
                                      |
                                      | HTTPS (TLS gratuit automatique)
                                      v
+--------------------------------------------------------------------------+
|  PRIMAIRE (0 €) : Cloudflare Pages — https://conformkit-fr.pages.dev     |
|  - Site statique pur (dist/) + 8 guides /metiers/* + sitemap + robots    |
|  - Application native de public/_headers (CSP stricte, HSTS/XFO/CORP)    |
|  - 100 % client-side : aucune PII ni facture envoyée sur un serveur      |
|  - Zéro analytics tiers activé par défaut (connect-src 'self')           |
+--------------------------------------------------------------------------+
        |                                                |
        | Clic externe volontaire                        | Fallback manuel
        | (aucune donnée CB sur le site)                 | (miroir/doc open-source)
        v                                                v
+-----------------------------------+   +----------------------------------+
|  ENCAISSEMENT (0 €/mois fixe)     |   |  FALLBACK (0 €) : GitHub Pages   |
|  - Stripe Payment Links hébergé   |   |  - *.github.io (dépôt public)    |
|    (frais uniquement à la vente)  |   |  - Workflow deploy-pages.yml     |
|  - Virement SEPA direct (0 €)     |   |    (workflow_dispatch manuel)    |
|  - Hors périmètre J1 statique :   |   |  - LIMITATION CRITIQUE :         |
|    api/stripe-webhook.ts          |   |    public/_headers NON appliqué  |
+-----------------------------------+   +----------------------------------+

+--------------------------------------------------------------------------+
|  CI/CD (0 €) : GitHub Actions sur dépôt public                           |
|  - ci.yml : push/PR -> Node 22.x (>= 22.18.0) -> validate, typecheck,    |
|    test, build, audit:sample                                             |
|  - weekly-freshness.yml : cron hebdo -> npm run validate                 |
|  - deploy-pages.yml : workflow_dispatch manuel -> fallback GitHub Pages  |
+--------------------------------------------------------------------------+

+--------------------------------------------------------------------------+
|  CONTACT (0 €) : Adresse dédiée gratuite (ex. Proton Mail Free)          |
|  - Injectée via VITE_CONTACT_URL (optionnelle au build)                  |
|  - Migration vers contact sur domaine .fr uniquement post-encaissement   |
+--------------------------------------------------------------------------+
```

**Note paiement (rappel historique) :** Lemon Squeezy a fermé les nouvelles inscriptions le **16/11/2026** et annoncé l'arrêt du traitement des paiements le **31/03/2027**. Le dépôt utilise uniquement des liens externes **Stripe Payment Links / Checkout** et/ou **virement SEPA** au lancement, sans abonnement fixe mensuel. Le fichier `api/stripe-webhook.ts` (HMAC-SHA256 `${t}.${rawBody}`, `timingSafeEqual`, multi-`v1`, anti-replay ±300 s, idempotence persistante atomique sur disque après succès) n'est **pas** déployé en phase statique J1.

---

## 2. Quotas, limites gratuites 2026 & coûts cachés potentiels

> Les chiffres ci-dessous synthétisent les documentations publiques consultées en décembre 2026. Ils restent susceptibles d'évoluer et doivent être vérifiés sur les pages officielles au moment de la création des comptes.

| Composant | Offre gratuite | Quotas / limites clés | En-têtes HTTP (`_headers`) | Usage commercial / CGU | Coûts cachés ou risques à surveiller |
|---|---|---|---|---|---|
| **Cloudflare Pages** *(primaire)* | Free (`*.pages.dev`, HTTPS auto) | **Bande passante & requêtes statiques : illimitées** · **500 builds/mois** (1 build concurrent, timeout 20 min) · **20 000 fichiers** max par déploiement · **25 MiB** max par fichier · jusqu'à 100 projets et 100 domaines personnalisés | **Oui (natif)** : max **100 règles**, max **2 000 caractères/ligne** *(notre fichier : 1 règle, max 248 caractères)* | Autorisé par le *Self-Serve Subscription Agreement*, **sous réserve de ne pas collecter/traiter de numéros de carte bancaire** directement sur un site en plan Free (OK ici via redirection externe Stripe Payment Links) | Pas de SLA de disponibilité ni support ticket (communauté uniquement). Si des *Pages Functions* dynamiques étaient ajoutées plus tard : bascule dans le quota Workers Free (100 000 req/j, 10 ms CPU). |
| **Cloudflare Web Analytics** *(optionnel, désactivé par défaut)* | Gratuit, sans cookie | Pages vues, referrers, pays, appareils, Core Web Vitals. Pas d'événements custom/funnels. Concurrence dashboard : 1 000 sites (API GraphQL sinon). Rétention courte ; échantillonnage possible à très fort trafic | Non applicable (beacon JS tiers) | Autorisé pour usage commercial sans palier payant | **Impact CSP** : activer le beacon JS nécessite d'autoriser le domaine Cloudflare Insights dans `script-src` et `connect-src` de `public/_headers`. Désactivé par défaut pour garder `script-src 'self'` et `connect-src 'self'`. |
| **GitHub Pages** *(fallback manuel)* | Gratuit sur **dépôt public** (`*.github.io`) | **Site publié : 1 Go** max (limite stricte) · **Bande passante : 100 Go/mois** (limite indicative souple → `429` possible) · **Builds : 10/h** (non appliqué aux déploiements via GitHub Actions) · Timeout déploiement : 10 min | **NON** : GitHub Pages ignore totalement `public/_headers` (aucun header HTTP CSP/XFO/CORP personnalisé imposé) | **Restriction explicite des CGU GitHub Pages** : interdit pour héberger directement une boutique e-commerce, un SaaS commercial ou une activité dont l'objet principal est de faciliter des transactions commerciales. OK uniquement comme **documentation / miroir open-source**. | Perte des en-têtes HTTP de sécurité en fallback + risque de désactivation si utilisé comme site commercial principal. Ne pas y collecter de données sensibles. |
| **GitHub Actions** *(CI/CD)* | Gratuit sur **dépôt public** | **Illimité / non facturé** sur les **runners GitHub-hosted standards** (Linux/Windows/macOS 2 cores) et runners auto-hébergés | Sans objet | Autorisé sur dépôt public | **Coût caché critique :** les **larger runners** (> 2 cores) sont facturés dès la 1re minute, même en dépôt public. Si le dépôt passe en **privé**, la consommation bascule sur le quota mensuel gratuit limité. |
| **Proton Mail Free** *(contact gratuit option 1)* | Free (1 utilisateur, 1 adresse) | **1 Go** max (500 Mo au départ, 1 Go après checklist onboarding) · **150 messages/jour** (50/heure) · pas de domaine personnalisé | Sans objet | Usage commercial/pro **à revérifier dans les CGU Proton** (offre conçue pour usage personnel) | Adresse générique (`@proton.me`), pas de SPF/DKIM/DMARC sur domaine de marque → crédibilité B2B réduite et risque accru en filtre spam sur prospection. |
| **Gmail gratuit `@gmail.com`** *(contact gratuit option 2)* | Free | Espace partagé compte Google, pas de domaine personnalisé | Sans objet | **Risque CGU** : les comptes `@gmail.com` grand public sont destinés à un usage personnel non commercial (Google peut demander le passage à Google Workspace payant ou suspendre). | Délivrabilité B2B faible, image peu professionnelle en prospection, absence de DPA entreprise Workspace. **Option Proton Mail Free ou formulaire externe dédié préférable temporairement** en attendant le domaine `.fr`. |
| **Stripe Payment Links / Virement SEPA** | `0 €/mois` fixe | Frais **variables uniquement à la vente** (ex. carte EEE standard `1,5 % + 0,25 €` indicatif ; carte pro/hors EEE plus élevée ; virement SEPA `0 €`). Voir `docs/08-payment-zero-fixed.md`. | Hébergé hors site | Autorisé (après validation KYC Stripe) | **0 € cash au départ ≠ 0 € de frais après vente** : frais processeur, cotisations URSSAF/CFP sur le CA brut, IR, et charges différées (CFE année 2+ si CA > 5 000 €, éventuelle RC Pro). |

---

## 3. Sécurité HTTP, CSP & vérification d'absence de style inline

Le fichier `public/_headers` (appliqué nativement par Cloudflare Pages) impose :

- `Content-Security-Policy`: `default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests`
- `X-Frame-Options: DENY`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()`
- `Cross-Origin-Opener-Policy: same-origin`
- `Cross-Origin-Resource-Policy: same-origin`

Contrôles techniques vérifiés :

1. **Zéro style inline :** `index.html`, `src/styles.css`, `scripts/generate-pseo.mjs` et les 8 pages générées dans `public/metiers/` n'utilisent aucun attribut `style="..."`. Le script `scripts/generate-pseo.mjs` intègre désormais un **garde-fou bloquant** qui fait échouer `npm run pseo` / `npm run build` si un `style=` inline apparaît dans une page métier générée.
2. **Compatibilité JSON-LD (`<script type="application/ld+json">`) :** ce bloc est une donnée structurée non exécutable, autorisée sous `script-src 'self'` par les navigateurs conformes CSP.
3. **Liens externes Stripe Payment Links :** la directive `form-action 'self'` ne bloque que les soumissions `<form action="...">`, pas les liens hypertextes `<a href="https://buy.stripe.com/...">`.
4. **Zéro ressource payante ou CDN tiers :** aucune police Google Fonts, aucun script CDN, aucun tracker publicitaire.
5. **Compatibilité sous-chemin (fallback GitHub Pages) :** `vite.config.ts` configure `base: './'` et les pages `public/metiers/` utilisent des liens relatifs (`../styles.css`, `../../`). Le workflow `.github/workflows/deploy-pages.yml` injecte `SITE_URL` dynamiquement pour les balises `<link rel="canonical">`, `sitemap.xml` et `robots.txt` (via variables `env:` sans interpolation directe non filtrée dans le shell).

---

## 4. Stratégie de contact gratuit avant achat de domaine

Avant le 1er encaissement, **ne pas acheter de domaine ni de boîte Google Workspace / Microsoft 365** :

- Utiliser une adresse dédiée gratuite séparée de l'adresse personnelle (ex. Proton Mail Free), renseignée dans `VITE_CONTACT_URL` au build.
- Limiter son usage aux **réponses entrantes, livraisons d'Audit Express et petits volumes B2B manuels** (rester largement sous le plafond de 150 messages/jour et 50/heure).
- **Risque assumé :** crédibilité B2B moindre face à une adresse professionnelle personnalisée, et pas d'authentification DNS dédiée (`SPF`/`DKIM`/`DMARC` sur domaine propre), ce qui peut pénaliser la délivrabilité sur les passerelles d'entreprise strictes (Microsoft Defender, Proofpoint, Barracuda).
- **Conformité LCEN / RGPD :** quelle que soit l'adresse choisie, les mentions légales et la politique de confidentialité doivent fournir un moyen de contact fonctionnel et l'identité exacte de l'éditeur (micro-entrepreneur).

---

## 5. Règle stricte de déclenchement d'achat du domaine `.fr`

**Interdiction d'acheter un nom de domaine avant d'avoir encaissé du chiffre d'affaires réel.**

### Seuil de déclenchement recommandé

Acheter un `.fr` **uniquement lorsque la trésorerie nette disponible issue des ventes encaissées** (après provision URSSAF/CFP `25,8 %` BNC SSI sur brut, frais Stripe réels et provision IR éventuelle) couvre **au minimum : création + 1 an de renouvellement + marge**, soit **au moins ~20 € nets disponibles dédiés** (à titre d'ordre de grandeur, **1 vente d'Audit Express à `149 €`** ou **2 ventes de Pack Pro à `29 €`** permettent de couvrir largement ce seuil).

### Repères tarifaires `.fr` relevés en décembre 2026 (indicatifs, à revérifier avant achat)

| Registrar (exemple) | Création 1re année | Renouvellement annuel | Remarque |
|---|---|---|---|
| **OVHcloud** | ~4,99 € HT (~5,99 € TTC) | ~7,79 € HT (~9,35 € TTC) | Tarif renouvellement raisonnable ; DNS transférable gratuitement vers Cloudflare |
| **Gandi** | ~7,20 € TTC (promo variable) | ~28,78 € TTC | Renouvellement nettement plus élevé ; éviter si l'objectif est la sobriété budgétaire |

*(Rappel : en franchise en base de TVA art. 293 B du CGI, la TVA facturée par le registrar n'est pas récupérable — budgéter en **TTC**.)*

### Procédure de migration sans surcoût hébergement (une fois le seuil atteint)

1. Acheter le `.fr` chez le registrar choisi (sans pack hébergement/email payant inutile si non nécessaire immédiatement).
2. Ajouter la zone DNS sur **Cloudflare Free (0 €)** et attacher le domaine personnalisé sur **Cloudflare Pages Free (0 €, TLS auto gratuit)**.
3. Mettre à jour `SITE_URL` vers le nouveau domaine dans Cloudflare Pages et GitHub, puis relancer `npm run build` (régénère `canonical`, `sitemap.xml` et `robots.txt`).
4. Conserver `https://conformkit-fr.pages.dev` actif ou rediriger en `301` vers le domaine `.fr` pour préserver les liens existants.
5. Optionnel (uniquement quand les encaissements récurrents le justifient) : configurer une redirection email entrante ou une boîte pro authentifiée `SPF`/`DKIM`/`DMARC`.

---

## 6. Points incertains & vérifications humaines obligatoires avant mise en ligne

1. **Disponibilité du sous-domaine** : vérifier que `conformkit-fr.pages.dev` est libre lors de la création du projet Cloudflare Pages ; sinon ajuster `SITE_URL` et la valeur par défaut de `scripts/generate-pseo.mjs`.
2. **Statut public/privé du dépôt GitHub** : confirmer que le dépôt sera **public** (sans aucun secret ni donnée personnelle client) pour bénéficier gratuitement de GitHub Actions et, en fallback, de GitHub Pages.
3. **Quotas & CGU 2026 en vigueur le jour J** : revérifier sur les pages officielles Cloudflare (Pages Limits, Self-Serve Subscription Agreement), GitHub (Pages Limits, Acceptable Use / commercial use, Actions Billing) et Proton Mail (CGU Free, usage commercial/indépendant, quotas d'envoi).
4. **Compte Stripe & KYC** : valider la création et la vérification d'identité du compte Stripe (pays France, micro-entreprise / EI) et tester les liens Payment Links + l'envoi de reçu/facture en franchise TVA (`TVA non applicable, art. 293 B du CGI`).
5. **Adresse de contact publiée** : choisir l'adresse dédiée gratuite et vérifier la réception effective des messages (dossier spam inclus) avant de la renseigner dans `VITE_CONTACT_URL` et dans les mentions légales.
6. **Cloudflare Web Analytics** : décider si vous laissez l'outil **sans aucune mesure d'audience** (recommandé au lancement pour préserver `script-src 'self'` et `connect-src 'self'`) ; sinon mettre à jour `public/_headers` explicitement avant activation.
7. **Tarifs réels du registrar `.fr`** : les prix indiqués en section 5 sont des relevés indicatifs de décembre 2026 et devront être recontrôlés **uniquement après** franchissement du seuil d'encaissement net.
