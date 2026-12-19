# 08 — Encaissement sans abonnement fixe (0 €/mois) et webhook Stripe sécurisé

> **Date de vérification :** 19 décembre 2026
> **Avertissement légal :** Document technique et opérationnel — ne constitue pas un conseil juridique, fiscal ou comptable (Loi du 31/12/1971). Les grilles tarifaires, conditions d'éligibilité et règles fiscales évoluent : vérifiez toujours les pages officielles des prestataires avant activation en production.
> **Principe budgétaire :** Aucun abonnement mensuel fixe (`0,00 €/mois` avant la 1re vente). En revanche, **0 € fixe ≠ 0 € de frais après vente** : les commissions variables de paiement et les cotisations sociales micro-entreprise (`URSSAF + CFP`) s'appliquent dès le premier euro encaissé.

---

## 1. Comparatif France (décembre 2026) — Solutions sans abonnement mensuel fixe

| Solution | Coût fixe / mois | Grille variable indicative (France, déc. 2026) | Statut pour ConformKit FR | Incertitudes / réserves à vérifier |
| :--- | :--- | :--- | :--- | :--- |
| **Stripe Checkout / Payment Links** | **0 €** | • Cartes EEE standard : **1,5 % + 0,25 €**<br>• Cartes EEE premium / pro : **2,8 % + 0,25 €**<br>• Cartes UK : **2,5 % + 0,25 €**<br>• Cartes hors EEE / UK : **3,15 % + 0,25 €**<br>• Conversion devise : **+2 %**<br>• Litige / chargeback : **20 €** (remboursé si gagné) | **Principal (Pack Pro 29 € & carte Audit Express 149 €)** | Pas de frais mensuels pour Checkout et Payment Links. Stripe reste **processeur** (pas MoR) : vous émettez les factures et gérez la TVA/franchise art. 293 B CGI. Le simulateur retient un preset prudent `stripe_commercial` à **2,9 % + 0,25 €** (intermédiaire indicatif selon pays d'émission). |
| **Virement SEPA direct sur facture B2B** | **0 €** | **0 € de commission processeur** (hors éventuels frais bancaires du compte pro dédié micro-entreprise) | **Principal pour Audit Express 149 € B2B** (et optionnel Pack Pro B2B) | Encaissement non instantané (rapprochement manuel requis) ; obligation d'ouvrir un compte bancaire dédié si CA > 10 000 € pendant 2 années civiles consécutives (art. L613-10 CSS). À vérifier : frais de virement entrant de votre banque. |
| **Paddle (MoR)** | **0 €** | **5 % + 0,50 $** par transaction (référence tarifaire globale USD)<br>• Conversion devise : env. **+2 à 3 %**<br>• Litige : jusqu'à ~20 €/£/$ | **Option MoR secondaire** (si ventes B2C internationales hors FR/UE) | Éligibilité micro-entreprise FR, devise de règlement (EUR vs USD) et conformité contractuelle (vente de contenus « conformité ») à valider avant soumission KYC. Vérifier les grilles actualisées en EUR sur paddle.com. |
| **Polar.sh — offre Starter (MoR)** | **0 €** *(Pro à 20 $/mois)* | **5 % + 0,50 $** par transaction<br>• Cartes hors US : **+1,5 %**<br>• Litige : **15 $** (non remboursable)<br>• Retraits (Stripe Express) : frais mensuel d'activité payout (~2 $/mois actif) + **0,25 % + 0,25 $** par retrait | **Option MoR secondaire** (open-source / dev) | Surcoûts additionnels pour cartes non-US et retraits bancaires hors USD : **le coût réel effectif sur une vente FR en euros peut dépasser nettement 5 % + 0,50 €**. À vérifier dans le tableau de bord Polar avant activation. |
| **Stripe Managed Payments (MoR)** | **0 €** | **+3,5 %** en sus des frais Stripe de traitement standard (soit env. **5,0 % + 0,25 €** sur carte EEE standard, davantage sur cartes pro/internationales ; certains add-ons comme Billing facturés séparément) | **Option MoR future** (si besoin TVA mondiale B2C) | **Disponibilité restreinte** (~37 pays/régions) et périmètre réduit par rapport aux anciens MoR (pas de livraison de fichiers numériques intégrée ni de clés de licence natives). Éligibilité exacte d'une micro-entreprise FR à vérifier directement dans le Dashboard Stripe. |
| **PayPal Business (standard)** | **0 €** | • Bouton / Checkout PayPal EEE : **2,9 % + 0,35 €**<br>• Carte directe via PayPal (national) : **1,2 % + 0,35 €**<br>• Change : **+3,0 %**<br>• Litige : **14,00 €** | **Écarté au lancement (secondaire)** | Frais Checkout plus élevés que Stripe EEE standard (`2,9 % + 0,35 €` vs `1,5 % + 0,25 €`), frais de change plus lourds et risque de blocage préventif de trésorerie (réserves) sur comptes récents. |
| **SumUp (liens de paiement en ligne)** | **0 €** *(l'abonnement Plus ~16–19 €/mois ne réduit pas le tarif en ligne)* | **2,50 %** fixe par lien de paiement / facture en ligne (vs 1,75 % sur TPE physique) | **Écarté au lancement (secondaire)** | Intéressant sur panier élevé en face-à-face, mais plus cher que Stripe EEE standard pour le Pack Pro `29 €` (`0,73 €` vs `0,69 €`) et l'Audit Express `149 €` (`3,73 €` vs `2,49 €`), sans écosystème webhook/Checkout développeur équivalent. |

### Note historique courte — Lemon Squeezy (désactivé dans le code)
Lemon Squeezy a **fermé les nouvelles inscriptions le 16/11/2026** et annoncé l'**arrêt complet du traitement des paiements au 31/03/2027** (migration proposée vers Stripe Managed Payments pour les marchands éligibles, avec perte de plusieurs fonctions intégrées comme la livraison de fichiers, les clés de licence ou les abonnements PayPal). Toute intégration active Lemon Squeezy (`api/lemon-webhook.ts`, `tests/lemonWebhook.test.ts`, identifiant `lemon_squeezy`) a été **supprimée** de ConformKit FR.

---

## 2. Arithmétique unitaire exacte par vente (zéro projection de revenus)

Hypothèse de référence du simulateur : **micro-entreprise libérale BNC hors CIPAV (`liberal_bnc_ssi`)** :
- Cotisations sociales URSSAF (`25,6 %`) + CFP (`0,2 %`) = **`25,8 %` du CA BRUT encaissé** (les frais de paiement ne sont **jamais** déduits de l'assiette URSSAF en micro-entreprise).
- Statut franchise en base : mention obligatoire **`TVA non applicable, art. 293 B du CGI`** (pas de `TTC`).
- Les montants ci-dessous sont **unitaires par vente** (avant impôt sur le revenu). Aucune prévision de volume de ventes n'est supposée.

### Pack Pro — `29,00 €` (TVA non applicable, art. 293 B du CGI)

| Canal (0 €/mois fixe) | Brut encaissé | Frais processeur (exact / arrondi 2 déc.) | URSSAF + CFP `25,8 %` sur brut | Net avant IR (arrondi ligne à ligne) |
| :--- | ---: | ---: | ---: | ---: |
| **Virement SEPA B2B** (`none`) | 29,00 € | 0,00 € | 7,48 € *(7,482 €)* | **21,52 €** *(21,518 €)* |
| **Stripe EEE standard** (`1,5 % + 0,25 €`) | 29,00 € | 0,69 € *(0,685 €)* | 7,48 € *(7,482 €)* | **20,83 €** *(20,833 €)* |
| **Stripe pro / hors EEE indicatif** (`2,9 % + 0,25 €`) | 29,00 € | 1,09 € *(1,091 €)* | 7,48 € *(7,482 €)* | **20,43 €** *(20,427 €)* |
| **MoR indicatif** (`5,0 % + 0,50 €`) | 29,00 € | 1,95 € *(1,950 €)* | 7,48 € *(7,482 €)* | **19,57 €** *(19,568 €)* |

### Audit Express — `149,00 €` (TVA non applicable, art. 293 B du CGI)

Périmètre aligné : **1 site web + 1 à 2 modèles de factures + rapport écrit priorisé avec citations légales + suivi écrit 7 j sous 48–72 h ouvrées, hors conseil juridique (Loi du 31/12/1971)**.

| Canal (0 €/mois fixe) | Brut encaissé | Frais processeur (exact / arrondi 2 déc.) | URSSAF + CFP `25,8 %` sur brut | Net avant IR (arrondi ligne à ligne) |
| :--- | ---: | ---: | ---: | ---: |
| **Virement SEPA B2B** (`none`) | 149,00 € | 0,00 € | 38,44 € *(38,442 €)* | **110,56 €** *(110,558 €)* |
| **Stripe EEE standard** (`1,5 % + 0,25 €`) | 149,00 € | 2,49 € *(2,485 €)* | 38,44 € *(38,442 €)* | **108,07 €** *(108,073 €)* |
| **Stripe pro / hors EEE indicatif** (`2,9 % + 0,25 €`) | 149,00 € | 4,57 € *(4,571 €)* | 38,44 € *(38,442 €)* | **105,99 €** *(105,987 €)* |
| **MoR indicatif** (`5,0 % + 0,50 €`) | 149,00 € | 7,95 € *(7,950 €)* | 38,44 € *(38,442 €)* | **102,61 €** *(102,608 €)* |

> **Rappels fiscaux unitaires :**
> - Option **VFL** (versement libératoire de l'IR, si éligible) : **`+2,2 %` du CA brut** en BNC (soit `0,64 €` sur `29 €` ; `3,28 €` sur `149 €`).
> - Option **ACRE** (si éligible 1re année) : taux social réduit **`12,8 %` + `0,2 %` CFP = `13,0 %`** en BNC SSI (soit `3,77 €` sur `29 €` ; `19,37 €` sur `149 €`).
> - En **BIC achat/revente**, le CFP est `0,1 %` (total `12,3 % + 0,1 % = 12,4 %`).
> - **Repère tarifaire Stripe FR publié :** sur carte EEE commerciale/premium (`2,8 % + 0,25 €`), les frais valent `1,06 €` (`29 €`) et `4,42 €` (`149 €`) ; sur carte hors EEE/UK (`3,15 % + 0,25 €`), `1,16 €` (`29 €`) et `4,94 €` (`149 €`).

---

## 3. Architecture de `api/stripe-webhook.ts`

En mode **0 € lancement**, ConformKit FR reste déployable **100 % statique** avec de simples **Stripe Payment Links** (aucun serveur nécessaire au jour 1). Dès que la livraison ou l'émission de clés doit être automatisée via webhook, le module [`api/stripe-webhook.ts`](../api/stripe-webhook.ts) fournit un handler TypeScript strict (**syntaxe erasable only**, compatible `node --test` natif Node 22.18+/26, zéro dépendance npm externe — uniquement `node:crypto`, `node:fs/promises`, `node:path`).

### Chaîne de contrôle exécutée dans l'ordre
1. **Méthode HTTP** (optionnelle) : si `req.method` est renseignée et différente de `POST` → **`405 METHOD_NOT_ALLOWED`**.
2. **Rate-limiting borné en mémoire** (`BoundedRateLimiter`, max clients & fenêtre configurables) → **`429 RATE_LIMITED`**.
3. **Configuration secret** : si `options.secret` est vide → **`500 MISCONFIGURED`** (sans divulguer de détail interne).
4. **Taille maximale du corps brut** (`DEFAULT_MAX_PAYLOAD_BYTES = 1 Mio`) → **`413 PAYLOAD_TOO_LARGE`**.
5. **Présence et parsing de `Stripe-Signature`** (`t=<unix_sec>,v1=<hex>[,v1=<hex2>]`, support natif de la rotation de secrets) :
   - En-tête absent → **`401 INVALID_SIGNATURE`**.
   - Paramètre `t` absent → **`400 MISSING_TIMESTAMP`**.
   - Paramètre `t` non entier ou `<= 0` → **`400 INVALID_TIMESTAMP`**.
6. **Anti-replay obligatoire** (`±300 s` par défaut, vérifié sur `Math.abs(nowSeconds - t)`) : timestamp expiré ou trop futur → **`400 REPLAY_DETECTED`**.
7. **Vérification HMAC-SHA256 en temps constant** sur `${t}.${rawBody}` (préservant les octets bruts du `Buffer`) via `crypto.timingSafeEqual` ; rejette toute signature non-64-hex ou de longueur différente → **`401 INVALID_SIGNATURE`**.
8. **Parsing JSON & validation stricte du schéma Stripe Event** (`id` commençant par `evt_` et longueur > 4, `type` chaîne non vide, `data.object` objet plain) → **`400 INVALID_JSON`** ou **`400 INVALID_SCHEMA`**.
9. **Idempotence persistante sûre (at-least-once → effectively-once)** :
   - Lecture `store.has(event.id)` : si déjà traité (dans la fenêtre TTL) → **`200 DUPLICATE_IGNORED`** (`duplicate: true`).
   - Exécution de `options.onVerifiedEvent(event)` **avant** toute écriture d'idempotence.
   - En cas d'exception du handler → **`500 HANDLER_ERROR`** **sans marquer** l'événement (Stripe réessaiera proprement avec un nouvel horodatage et une nouvelle signature) et **sans fuite** de message d'erreur, de secret ni de stack trace.
   - Seulement après succès du handler → `store.markProcessed(event.id, nowMs)` → **`200 PROCESSED`** (`duplicate: false`).
   - Si le store échoue en lecture/écriture → **`500 STORE_ERROR`**.

### Codes HTTP retournés

| Code HTTP | `body.code` | Signification | Comportement Stripe attendu |
| :--- | :--- | :--- | :--- |
| `200` | `PROCESSED` | Événement vérifié, exécuté et persisté | Stoppe les retries |
| `200` | `DUPLICATE_IGNORED` | Événement déjà présent dans le store persistant | Stoppe les retries |
| `400` | `MISSING_TIMESTAMP` / `INVALID_TIMESTAMP` / `REPLAY_DETECTED` / `INVALID_JSON` / `INVALID_SCHEMA` | En-tête `t` ou corps non conforme / hors fenêtre `±300 s` | Rejet définitif (ou diagnostic) |
| `401` | `INVALID_SIGNATURE` | `Stripe-Signature` manquant, altéré ou mauvaise longueur hex | Rejet immédiat |
| `405` | `METHOD_NOT_ALLOWED` | Méthode HTTP ≠ `POST` | Rejet |
| `413` | `PAYLOAD_TOO_LARGE` | Corps brut > `maxPayloadBytes` | Rejet |
| `429` | `RATE_LIMITED` | Trop de requêtes depuis la même clé client | Temporaire |
| `500` | `MISCONFIGURED` / `HANDLER_ERROR` / `STORE_ERROR` | Erreur interne ; **événement non marqué** si `HANDLER_ERROR` | **Retry automatique Stripe** |

---

## 4. Limites de `FileIdempotencyStore` vs store serverless gratuit (KV / D1)

`FileIdempotencyStore` implémente `PersistentIdempotencyStore` avec :
- Purge TTL (`7 jours` par défaut) et plafond strict `maxEntries` (`10 000` par défaut).
- Sérialisation des écritures concurrentes au sein du même processus Node.
- Écriture atomique crash-safe : création d'un fichier temporaire unique dans le même dossier puis `rename`, avec retry borné en cas d'erreur Windows transitoire (`EPERM` / `EBUSY` / `EACCES`) et nettoyage du `.tmp` en cas d'échec.

| Critère | `FileIdempotencyStore` (disque local) | Cloudflare **D1** (SQL, offre gratuite) | Cloudflare **KV** (offre gratuite) |
| :--- | :--- | :--- | :--- |
| **Usage adapté** | Serveur Node / VPS **mono-instance** avec volume persistant | **Serverless multi-instance** (Pages Functions / Workers) | Serverless multi-instance *(usage prudent)* |
| **Cohérence concurrente** | Forte **dans 1 seul processus** (non atomique entre 2 conteneurs/processus) | **Forte** (contrainte `PRIMARY KEY` / `UNIQUE` transactionnelle) | **Éventuelle** (risque de course sur deux retries simultanés) |
| **Risque en serverless éphémère** | **Élevé** : système de fichiers en lecture seule ou détruit à chaque cold start | Adapté (persistant et répliqué) | Persistant, mais non transactionnel |
| **Coût d'entrée** | 0 € (si hébergement déjà existant) | 0 € (quota gratuit généreux pour petits volumes) | 0 € (quota gratuit pour petits volumes) |

> **Recommandation de déploiement :**
> - **Avant les premières ventes (0 €/mois) :** utilisez **Stripe Payment Links** (hébergés par Stripe) + **virement SEPA B2B** sur facture pour l'Audit Express `149 €`, sans aucun endpoint serveur à maintenir.
> - **Si vous déployez le webhook en serverless (Cloudflare Pages Functions / Workers) :** injectez un adaptateur `PersistentIdempotencyStore` adossé à **Cloudflare D1** (insertion atomique `INSERT OR IGNORE` sur `event_id`). Ne déployez pas `FileIdempotencyStore` sur un runtime sans disque persistant partagé.
