> [!CAUTION]
> **AVERTISSEMENT JURIDIQUE ET FISCAL — DOCUMENT DE TRAVAIL**
> Le présent audit est établi à titre strictement **informatif et documentaire** au regard du droit français et européen applicable en **décembre 2026**. Il ne constitue **en aucun cas un conseil juridique, fiscal ou comptable** au sens de la loi n° 71-1130 du 31 décembre 1971. Avant toute mise en ligne commerciale, encaissement de fonds ou modification de statut, cette analyse, vos CGV et votre traitement fiscal/URSSAF doivent être **validés par un professionnel habilité** (avocat, expert-comptable ou rescrit administratif auprès du SIE / de l'URSSAF).

# Audit Juridique, Fiscal, Sécurité & Anti-Ban — `ConformKit FR`

- **Date de vérification des sources :** 19 décembre 2026
- **Cadre d'exploitation cible :** Micro-entreprise opérée depuis la France (**0 € décaissé avant le 1er encaissement**, y compris 0 € de nom de domaine)
- **Architecture produit :** Outil web 100 % client-side (local-first) + CLI open-core MIT + Pack Pro numérique (`29 €`, *TVA non applicable, art. 293 B du CGI*) + Audit Express documentaire packagé (`149 €`, *TVA non applicable, art. 293 B du CGI*)
- **Périmètre Audit Express `149 €` :** **1 site web + 1 à 2 modèles de factures + rapport écrit priorisé avec citations légales + suivi écrit 7 j sous 48–72 h ouvrées, hors conseil juridique (Loi du 31/12/1971)**.

---

## 0. Tableau de vérité budgétaire : « 0 € cash avant le 1er encaissement ≠ 0 € de charges après vente »

Le lancement **0 €** élimine toute dépense fixe préalable avant validation marchande, mais **ne supprime aucune charge sociale, fiscale ou obligation légale** déclenchée par l'encaissement ou le franchissement de seuils.

| Poste / Obligation | **Avant le 1er encaissement (J0)** | **Après encaissement ou à seuil** | Base légale / Incertitude explicite |
| :--- | :---: | :--- | :--- |
| **Hébergement statique & HTTPS** (`*.pages.dev` ; fallback `*.github.io`) | **0 €** | **0 €** *(dans la limite des quotas gratuits ; domaine `.fr` optionnel uniquement post-encaissement)* | Note : GitHub Pages n'applique **pas** `public/_headers` (CSP HTTP non imposée en fallback). Quotas gratuits susceptibles d'évoluer. |
| **CI/CD GitHub Actions** (dépôt public) | **0 €** | **0 €** *(dépôt public standard)* | Sous réserve des limites d'usage équitable GitHub Actions. |
| **Moteur / CLI local open-core (MIT)** | **0 €** | **0 €** *(zéro serveur PII, zéro appel LLM runtime)* | Exécution locale navigateur / Node 26. |
| **Contact email dédié gratuit** (sans domaine propre) | **0 €** | **0 €** *(migration vers domaine propre uniquement après encaissements)* | Risque de moindre crédibilité / délivrabilité B2B vs adresse sur domaine dédié. |
| **Création compte Stripe + Payment Links / Virement SEPA** | **0 €** *(aucun abo fixe)* | **Frais à la transaction uniquement :** Stripe EEE std `1,5 % + 0,25 €` (pro/hors EEE plus élevé selon grille Stripe France) · **Virement SEPA direct B2B : 0 €** | Vérifier la grille tarifaire exacte applicable sur `stripe.com/fr/pricing` (évolution possible des majorations cartes pro/hors EEE). |
| **Prospection B2B manuelle** | **0 €** *(temps humain)* | **0 €** *(temps humain + conformité CNIL intérêt légitime art. 6.1.f, identité/SIRET, STOP)* | Temps humain non monétisé ; interdit de scraper des bases privées. |
| **Cotisations sociales URSSAF + CFP** | **0 €** *(si 0 € encaissé ; déclaration à 0 € obligatoire)* | **25,8 %** (BNC SSI : `25,6 % + 0,2 % CFP`) ou **21,3–21,5 %** (BIC services) ou **12,4 %** (BIC vente) **sur le CA BRUT encaissé** | **Aucune déduction des frais Stripe** ni du domaine. Taux ACRE réduit éventuel la 1re année selon éligibilité. |
| **Impôt sur le revenu (IR) / Versement libératoire (VFL)** | **0 €** | Barème progressif (après abattement micro) **ou** VFL optionnel : **`+2,2 %`** (BNC), `+1,7 %` (BIC services), `+1,0 %` (BIC vente) | Éligibilité au VFL conditionnée au revenu fiscal de référence (N-2). |
| **CFE (Cotisation Foncière des Entreprises)** | **0 €** *(exonération année 1 civile)* | **Due dès l'année 2+** si CA annuel **> 5 000 €** *(montant variable selon commune)* | Barème local fixé par la collectivité — vérifier sur `impots.gouv.fr`. |
| **Médiateur de la consommation B2C** | **0 €** *(si **B2B strict** uniquement)* | **Obligatoire avant la 1re vente B2C** *(~50 à 120 €/an selon organisme agréé CECMC)* | Art. L612-1 C. conso. Non applicable uniquement si toute commande particulière est réellement refusée. |
| **Assurance RC Pro** | **0 €** *(non obligatoire pour dev logiciel pur)* | **Fortement recommandée** dès ventes régulières d'Audits Express *(ordre de grandeur ~150–300 €/an)* | Non imposée par la loi mais prudente pour couvrir une réclamation contractuelle B2B. |
| **Plateforme Agréée (PA) — e-facture** | **0 € uniquement si offre gratuite disponible** | **Réception obligatoire depuis 01/09/2026** · **Émission + e-reporting micro dès 01/09/2027** | **Incertitude explicite 2026/2027 :** l'État a abandonné le portail public d'échange direct de factures ; **la gratuité réelle et pérenne des offres PA privées (sans frais cachés ni plafond restrictif) n'est pas garantie** et doit être vérifiée dans l'annuaire officiel `impots.gouv.fr`. |

> **Règle d'or :** tant qu'un encaissement n'est pas confirmé, **zéro euro** ne sort de trésorerie pour l'outillage ou le domaine. Dès le 1er euro encaissé, provisionnez immédiatement **`25,8 %`** (BNC SSI hors VFL) **+ provision IR/VFL** sur le **brut encaissé**, et suivez le seuil **5 000 €** (CFE an 2+) ainsi que votre statut **PA**.

---

## 1. Scraping, CGU (TOS), API vs Open Data officiel

### 1.1 Pourquoi bannir le scraping de sites privés
Scraper des sites concurrents, des portails comptables, des bases juridiques privées (éditeurs payants) ou des réseaux sociaux pour alimenter un outil commercial expose directement un solo-opérateur à quatre risques cumulatifs :

| Risque | Fondement juridique / contractuel | Conséquence concrète |
| :--- | :--- | :--- |
| **Violation de CGU / TOS & ban** | Responsabilité contractuelle, CGU interdisant l'extraction automatisée | Suspension de compte, blocage IP/DOM, réclamation formelle |
| **Droit *sui generis* des bases de données** | Art. L341-1 et L342-1 du Code de la propriété intellectuelle (CPI) | Interdiction d'extraction substantielle même sans droit d'auteur sur les données |
| **Concurrence déloyale & parasitisme** | Art. 1240 du Code civil | Dommages-intérêts si réutilisation des grilles, libellés ou structuration d'un concurrent |
| **Accès frauduleux (STAD)** | Art. 323-1 du Code pénal | En cas de contournement de protections techniques (auth, anti-bot, CAPTCHA) |

**Règle opérationnelle stricte :** Zéro scraping de sites privés, zéro contournement d'anti-bot, zéro réutilisation de bases de données commerciales tierces.

### 1.2 Sources officielles ouvertes autorisées (Open Data France / UE)
`ConformKit FR` s'appuie exclusivement sur des sources publiques officielles, fiables et réutilisables :

- **`legifrance.gouv.fr`** (et API PISTE / DILA officielle) : textes consolidés (Code général des impôts, Code de commerce, Code de la consommation, LCEN, Loi de 1971) sous **Licence Ouverte / Open Licence 2.0 (Etalab)** (réutilisation commerciale autorisée sous réserve de **mention de la source et de la date de dernière mise à jour** et d'absence de dénaturation).
- **`data.gouv.fr`** : jeux de données publics (ex. référentiels officiels, annuaire des entreprises / INSEE Sirene sous Licence Ouverte 2.0, spécifications Factur-X).
- **`service-public.gouv.fr` / `entreprendre.service-public.gouv.fr`** : fiches pratiques officielles (mentions obligatoires sur facture, obligations LCEN, droits des consommateurs).
- **`impots.gouv.fr` / `economie.gouv.fr` / `urssaf.fr`** : barèmes de franchise en base de TVA, taux de cotisations sociales, calendrier de la facturation électronique et e-reporting.
- **Norme EN 16931 / FNFE-MPE (Factur-X)** : documentation publique du format hybride PDF/A-3 + XML CII (profil Minimum / Basic).

### 1.3 Architecture documentaire : rulebook JSON versionné
Pour éviter toute dérive réglementaire silencieuse et prouver la bonne foi documentaire :
- Toutes les règles métier résident dans un fichier unique et versionné (`data/rules-fr.json`).
- Champs obligatoires de gouvernance :
  - `version` (ex. `2026.12.1`)
  - `lastVerifiedDate` (`2026-12-19`)
  - `maxAgeDays` (`90` — déclenche un avertissement automatique en CLI / CI / UI si dépassé)
  - Pour chaque règle : `id`, `sourceUrl` (domaine `.gouv.fr` / officiel), `legalReference`, `lastVerifiedDate`.
- Une vérification automatisée (`npm run validate`) contrôle l'intégrité du schéma et la fraîcheur des règles ; la validation finale du fond reste **humaine**.

---

## 2. Propriété intellectuelle & sorties IA

### 2.1 Titularité du droit d'auteur sur du code/texte généré par IA
En droit français (art. L112-1 et suivants du CPI) et européen (jurisprudence CJUE), **seule une personne physique peut être auteur**. L'œuvre protégée suppose des **choix libres et créatifs** reflétant **l'empreinte de la personnalité de son auteur**.

- **Sorties 100 % générées par IA :** l'absence d'apport créatif humain substantiel sur la forme finale empêche en principe la naissance d'un droit d'auteur. Le contenu risque de tomber dans le **domaine public** (n'importe qui peut le copier légalement), même si les CGU du fournisseur de modèle vous autorisent commercialement à exploiter les sorties. *(Cette tendance stricte est confirmée par la doctrine du CSPLA et la jurisprudence européenne comparée, ex. Tribunal de Munich, février 2026.)*
- **Conséquences pour `ConformKit FR` :**
  - Ne fondez pas la valeur commerciale uniquement sur la "protection du code source" de scripts simples générés par IA.
  - La valeur défendable repose sur : l'utilité vérifiée, la maintenance à jour des règles françaises, la marque (dépôt **INPI** envisageable ultérieurement après encaissements, indépendant de l'originalité), la distribution, et le service humain packagé (Audit Express).
  - Pour sécuriser le Pack Pro et les contenus éditoriaux : documentez l'**intervention humaine** (architecture, arbitrage produit, relecture/réécriture manuelle, jeu de tests, historique Git des commits humains).
- **Transparence (Règlement UE sur l'IA / AI Act) :** si des rapports ou guides contiennent du texte généré par IA destiné au public sans contrôle éditorial humain significatif, prévoir une mention de transparence honnête. Ici, l'Audit Express est revu et assumé par l'humain avant livraison.

### 2.2 Hygiène des licences open-source (MIT vs copyleft)
- **Moteur & CLI open-core :** licence **MIT** (permissive, compatible usage commercial et réutilisation en entreprise, sans contamination virale).
- **Vérification des dépendances npm :** éviter absolument l'intégration directe de bibliothèques sous licences **GPL / AGPL** (copyleft fort) dans un produit ou pack propriétaire vendu à 29 €, sauf à accepter de publier l'ensemble du code dérivé sous la même licence. Privilégier `MIT`, `ISC`, `BSD-2/3-Clause`, `Apache-2.0` (en vérifiant les fichiers `NOTICE`).
- **Attributions :** conserver les notices de licence des dépendances et créditer les sources officielles françaises (Licence Ouverte 2.0).

### 2.3 Risque d'hallucination juridique / réglementaire
Les LLM inventent fréquemment des numéros d'articles abrogés, d'anciens seuils fiscaux ou des références de jurisprudence fictives. **Exemples concrets vérifiés en 2026 :**
- Citer une numérotation LCEN abrogée comme texte principal des mentions légales, alors que la **loi SREN (n° 2024-449 du 21 mai 2024)** a déplacé les mentions obligatoires vers l'**art. 1-1 LCEN** (sanctions à l'**art. 1-2**).
- Citer l'ancienne **plateforme européenne RLL / ODR** dans les CGV, alors qu'elle a **définitivement fermé le 20 juillet 2025** (Règlement UE 2024/3228).
- Citer un seuil de franchise TVA abaissé à 25 000 € (projet abandonné) alors que les seuils maintenus sont 37 500 € / 85 000 €.

**Parade absolue :** le moteur `ConformKit FR` est **100 % déterministe** (aucun appel LLM à l'exécution côté utilisateur). Toute règle légale ajoutée ou modifiée exige une vérification humaine directe sur la page officielle `.gouv.fr` / Légifrance.

---

## 3. Responsabilité civile & Loi du 31 décembre 1971

### 3.1 La ligne rouge : information documentaire vs consultation juridique
La **loi n° 71-1130 du 31 décembre 1971** distingue strictement :
- **Interdit hors professions réglementées (art. 54) :** fournir, à titre habituel et rémunéré, une **consultation juridique** (prestation intellectuelle *personnalisée* visant à donner un avis ou un conseil en appliquant une règle de droit à un cas particulier pour orienter une décision) ou rédiger des actes sous seing privé pour autrui.
  - *Sanctions :* peines pénales (art. 72 de la loi de 1971 renvoyant à l'art. 433-17 du Code pénal), actions civiles des ordres professionnels (ex. Conseil National des Barreaux), risque de nullité de l'activité/des contrats pour objet illicite.
- **Autorisé (art. 66-1) :** diffuser des **renseignements et informations juridiques à caractère documentaire** (textes publics, explications générales, grilles de lecture) et éditer des **outils techniques neutres** de vérification de format / présence de champs.

### 3.2 Positionnement licite de `ConformKit FR`
- **Validateur Facture / Factur-X XML :** vérifie *mécaniquement* la présence syntaxique de champs et la conformité structurelle à un schéma XML. Il ne valide ni la réalité économique de la prestation, ni le bon régime fiscal applicable à l'opération.
- **Audit Site LCEN / RGPD :** produit une *check-list technique automatisée* (présence de pages, balises, en-têtes HTTP, mentions textuelles détectées). Il ne délivre ni avis de conformité CNIL, ni certification juridique.
- **Simulateur Micro-Entreprise :** calcul arithmétique indicatif basé sur les taux publics en vigueur. Ne remplace pas un expert-comptable ni un rescrit URSSAF/DGFiP.
- **Audit Express packagé (`149 €`, *TVA non applicable, art. 293 B du CGI*) :** **1 site web + 1 à 2 modèles de factures + rapport écrit priorisé avec citations légales + suivi écrit 7 j sous 48–72 h ouvrées**. Il doit impérativement être vendu comme un **« audit technique et documentaire »** (relevé factuel de champs manquants, recommandations techniques d'en-têtes/balises, rappel des textes officiels). **Ne jamais** rédiger de clauses juridiques sur mesure ni répondre à des questions de stratégie juridique (« Est-ce que mon montage est légal ? » -> renvoyer vers un avocat).

### 3.3 Guide rédactionnel : formulations interdites vs sûres

| ❌ À BANNIR (risque art. 54 + tromperie) | ✅ À UTILISER (sûr et honnête) |
| :--- | :--- |
| *« Garantie 100 % conforme à la loi »* | *« Aide à la vérification technique des champs usuels »* |
| *« Facture / site validé juridiquement »* | *« Contrôle documentaire automatisé — aucun champ bloquant détecté selon le rulebook vX.Y »* |
| *« Certifié Factur-X / agréé DGFiP »* | *« Pré-contrôle technique du XML inspiré du profil Minimum EN 16931 (ne remplace pas une Plateforme Agréée) »* |
| *« Conseil juridique / fiscal personnalisé inclus »* | *« Revue technique et documentaire indicative — ne constitue pas un conseil juridique (loi du 31/12/1971) »* |
| *« Vous êtes en règle face à la CNIL »* | *« Points de vigilance techniques relevés (RGPD) à faire valider par votre DPO ou conseil juridique »* |
| *« Notre IA analyse votre situation légale »* | *« Moteur de règles déterministe sourcé sur Open Data officiel (dernier contrôle : AAAA-MM-JJ) »* |

### 3.4 Assurance et limitation de responsabilité
- **Responsabilité civile contractuelle** (B2B et B2C) : une clause limitative de responsabilité est valable en B2B (hors faute lourde/dol ou manquement à une obligation essentielle vidant le contrat de sa substance), mais **strictement encadrée / réputée non écrite en B2C** si elle est abusive (art. R212-1 du Code de la consommation).
- **Assurance RC Pro :** non obligatoire pour le développement logiciel pur, mais **fortement recommandée** dès les premiers revenus réguliers d'Audits Express (généralement ~150–300 €/an), afin de couvrir un éventuel préjudice d'exploitation revendiqué par un client TPE.

---

## 4. Fiscalité, micro-entreprise, facturation & DAC7 (France 2026)

### 4.1 Déclaration URSSAF & impact brutal des frais processeur
En régime micro-entreprise (micro-social), **le chiffre d'affaires déclaré est le CA brut encaissé** (HT si redevable de la TVA ; montant total payé par le client si en franchise en base). **Aucune charge réelle n'est déductible** (ni commissions Stripe/MoR, ni nom de domaine ultérieur, ni abonnements logiciels).

**Taux de cotisations sociales URSSAF 2026 (hors ACRE -50 % la 1re année) :**

| Catégorie d'activité | Taux cotisations sociales (2026) | CFP (Formation Pro) | Versement libératoire IR (option) | Total indicatif (sans VFL / avec VFL) |
| :--- | :---: | :---: | :---: | :---: |
| **BNC — Libéral non réglementé (SSI)** *(ex. logiciel/SaaS/audit technique)* | **25,6 %** | **0,2 %** | 2,2 % | **25,8 % / 28,0 %** |
| **BNC — Libéral réglementé (CIPAV)** | **23,2 %** | **0,2 %** | 2,2 % | **23,4 % / 25,6 %** |
| **BIC — Prestations de services** *(ex. création/vente selon code APE)* | **21,2 %** | **0,1 %** (comm.) / **0,3 %** (art.) | 1,7 % | **21,3–21,5 % / 23,0–23,2 %** |
| **BIC — Vente de marchandises** *(non applicable à du SaaS/audit pur)* | **12,3 %** | **0,1 %** | 1,0 % | **12,4 % / 13,4 %** |

> **Impact concret sur un Pack Pro à `29 €` (BNC SSI sans VFL, hors ACRE) :**
> L'URSSAF + CFP prélève **`25,8 % × 29,00 € = 7,48 €`**, même si le processeur de paiement retient **`0,69 €`** (Stripe EEE standard : `1,5 % + 0,25 €`) — soit **`0 €`** de frais bancaires uniquement en virement SEPA direct B2B. Les frais processeur viennent donc amputer votre **marge nette**, jamais votre base de cotisation.
> *Note : la CFE (Cotisation Foncière des Entreprises) est exonérée la première année civile d'activité, puis due dès l'année 2+ (sauf CA annuel ≤ 5 000 €).*

### 4.2 Franchise en base de TVA (art. 293 B CGI) & ventes B2B/UE
> [!WARNING]
> **Alerte volatilité législative 2025–2026 :** le régime de la franchise en base de TVA a fait l'objet de projets de réforme successifs (dont un projet de seuil unique abaissé à 25 000 €, ultérieurement abandonné/supprimé). **Vérifiez systématiquement la Loi de Finances en vigueur au 1er janvier de chaque année** sur `impots.gouv.fr` / `service-public.gouv.fr`.

Seuils applicables en 2026 (régime inchangé suite à l'abandon du seuil unique) :
- **Prestations de services (BNC/BIC) :** seuil de base **37 500 €** (N-1) / seuil majoré **41 250 €** (N).
- **Vente de marchandises :** seuil de base **85 000 €** (N-1) / seuil majoré **93 500 €** (N).
- En cas de dépassement du seuil majoré en cours d'année, la TVA devient applicable **dès le 1er jour du mois de dépassement**.
- Mention obligatoire sur chaque facture tant que vous êtes en franchise : **`TVA non applicable, art. 293 B du CGI`**. *(Ne pas afficher « TTC » sur vos prix ou factures en franchise.)*

**Cas particulier des ventes B2B intracommunautaires (UE) :**
Même en franchise en base de TVA, dès la **1re prestation de services B2B** vendue à un professionnel établi dans un autre État membre de l'UE :
1. Demander gratuitement un **numéro de TVA intracommunautaire** au SIE (messagerie `impots.gouv.fr`).
2. Vérifier le numéro de TVA du client sur le portail européen **VIES**.
3. Facturer HT avec votre n° TVA, celui du client et la mention **`Autoliquidation` (art. 196 de la directive 2006/112/CE)**.
4. Déposer une **Déclaration Européenne de Services (DES)** sur ProDouane au plus tard le **10e jour ouvrable du mois suivant**.

*(Pour les ventes B2C de services numériques dans l'UE : franchise applicable si vos ventes B2C UE totales < 10 000 €/an HT et que vous êtes en franchise en France ; au-delà ou hors franchise, TVA du pays du client via le guichet unique **OSS** — d'où l'intérêt éventuel d'un Merchant of Record actif uniquement en cas d'expansion B2C internationale.)*

### 4.3 Rails de paiement actifs au lancement `0 €` (Stripe Payment Links / Virement SEPA vs MoR)

| Critère | **Stripe Payment Links / Checkout** *(recommandé J1)* | **Virement SEPA direct B2B** *(canal secours / Audit 149 €)* | **Stripe Managed Payments** *(MoR natif Stripe — option ultérieure)* | **Paddle / Polar** *(MoR alternatifs — option ultérieure)* |
| :--- | :--- | :--- | :--- | :--- |
| **Disponibilité (déc. 2026)** | Ouvert, **0 €/mois fixe** | Ouvert, **0 €/mois fixe** *(compte pro/dédié requis selon règles micro)* | Ouvert | Ouvert |
| **Statut juridique** | Vous restez le vendeur légal direct | Vous restez le vendeur légal direct | Revendeur légal (Merchant of Record) | Revendeur légal (MoR) |
| **Frais par transaction (2026)** | **1,5 % + 0,25 €** (carte EEE std)<br>Pro / hors EEE : tarifs majorés *(vérifier la grille Stripe France)*<br>+2 % conversion devise | **0 €** *(facture envoyée avant exécution ; délai d'encaissement J+1/J+2)* | **+3,5 %** en sus des frais Stripe standard (~5 % + 0,25 € EEE std, indicatif) | **~5 % + 0,50 $** *(forfaits/surcharges selon config ; vérifier grille officielle)* |
| **Coût indicatif sur `29 €` (FR std)** | **~0,69 €** (~2,4 %) | **0,00 €** *(moins adapté à un achat impulsif 29 €)* | **~1,70 €** (~5,9 %) | **~1,90–2,35 €** (~6,7–8,1 %) |
| **TVA B2C mondiale / OSS** | **À votre charge** (suivi seuil UE 10 k€) | Non applicable en B2B strict FR | **Gérée par le MoR** | **Gérée par le MoR** |
| **Facturation client** | Vous émettez la facture conforme FR (`art. 293 B CGI`, numérotation séquentielle) | Vous émettez la facture conforme FR (`art. 293 B CGI`) | Le MoR émet la facture au client final | Le MoR émet la facture au client final |
| **Traitement URSSAF (brut vs net)** | **Brut encaissé** = `29,00 €` / `149,00 €` (frais non déductibles) | **Brut encaissé** = `29,00 €` / `149,00 €` | **Point de vigilance :** budgéter sur le **brut** ; demander rescrit URSSAF sur qualification des reversements MoR | Idem MoR (rescrit recommandé) |
| **Recommandation `ConformKit FR`** | **Choix principal J1** (0 € fixe, frais réduits, webhook `api/stripe-webhook.ts` si serveur activé plus tard) | **Idéal en complément B2B** sur l'Audit Express `149 €` (0 € frais) | Uniquement si expansion B2C internationale > seuil OSS 10 k€ | Uniquement si internationalisation B2C hors France |

> **Note historique factuelle (Lemon Squeezy — non retenu) :** Lemon Squeezy a définitivement fermé les nouvelles inscriptions le **16 novembre 2026** et arrêtera tout traitement de paiements le **31 mars 2027** dans le cadre de sa migration vers Stripe Managed Payments. Il ne constitue donc **plus une option active** pour `ConformKit FR`.

### 4.4 Directive DAC7 (art. 1649 ter A à 1649 ter E du CGI)
La directive européenne **DAC7** impose aux **opérateurs de plateformes en ligne** (marketplaces, places de marché de biens ou de services) de déclarer automatiquement à la DGFiP les revenus réalisés par leurs utilisateurs :
- **Vente de biens (marchandises) :** seuil d'exemption si **< 30 transactions ET ≤ 2 000 €** de contrepartie brute sur l'année civile. Dès que **l'un ou l'autre** seuil est dépassé (≥ 30 transactions **OU** > 2 000 €), déclaration obligatoire.
- **Prestations de services (freelances, audits, micro-tâches, locations) :** **AUCUN seuil d'exclusion !** Les plateformes de mise en relation (ex. Malt, plateformes de services) déclarent les prestataires **dès le 1er euro / dès la 1re transaction**.

**Ce que cela signifie concrètement :**
- **Vente directe sur votre propre site via Stripe Payment Links ou virement SEPA** : vous n'êtes pas un vendeur tiers sur une marketplace → **hors périmètre du reporting DAC7** *(mais Stripe applique ses propres obligations KYC/AML et vous restez **imposable et déclarable à l'URSSAF dès le 1er euro** !).*
- **Vente via marketplace / plateforme tierce** (ex. Malt, Etsy, plateformes de services) : pour les services/audits, reporting automatique dès la **1re transaction** (identité, NIF, IBAN, montants bruts trimestriels et frais retenus). **DAC7 n'est pas un nouvel impôt**, mais un mécanisme de recoupement anti-fraude : toute divergence avec vos déclarations URSSAF déclenche un risque de contrôle.

### 4.5 Facturation électronique & e-reporting France (calendrier 2026/2027)
**Même en franchise en base de TVA**, un micro-entrepreneur français est un assujetti concerné par la réforme :
- **1er septembre 2026 (EN VIGUEUR) :** obligation de **réception** des factures électroniques de vos fournisseurs via une **Plateforme Agréée (PA, ex-PDP)**. *(Vérifiez dès aujourd'hui votre raccordement dans l'annuaire officiel `impots.gouv.fr`.)*
- **1er septembre 2027 :** obligation d'**émission** électronique structurée (ex. **Factur-X**) pour vos factures **B2B France** + obligation d'**e-reporting** (transmission des données de transactions **B2C**, **B2B/B2C international**, et données d'encaissement pour prestations de services).
- **Incertitude explicite sur la gratuité réelle des PA en 2026/2027 :** le Portail Public de Facturation (PPF) ne fournit pas d'interface gratuite d'échange direct de factures pour toutes les micro-entreprises (recentrage sur l'annuaire/concentrateur). Certaines PA privées annoncent des paliers « gratuits » de réception/entrée de gamme, mais **leur pérennité tarifaire, leurs plafonds de volumes et l'absence de frais cachés d'émission/e-reporting en 2027 ne sont pas garantis**. Anticipez ce point avant l'été 2027.

### 4.6 Médiation de la consommation B2C (art. L612-1 Code de la consommation)
- Dès que vous acceptez des **clients particuliers (B2C)** (par exemple un futur indépendant non encore immatriculé achetant le Pack Pro à `29 €`), vous avez l'obligation légale d'adhérer à un **dispositif de médiation de la consommation** agréé par la CECMC et d'en afficher les coordonnées dans vos CGV, sur votre site et sur vos factures (~50 à 120 €/an selon le médiateur choisi).
- **Mise à jour critique :** l'**ancienne plateforme européenne de Règlement en Ligne des Litiges (RLL / ODR)** a **définitivement fermé le 20 juillet 2025** (Règlement UE 2024/3228). **Supprimez toute mention ou lien vers cet ancien portail européen** dans vos CGV. L'obligation nationale française (art. L612-1) demeure intégralement applicable.
- **Stratégie lancement strict `0 €` :** réserver explicitement le lancement initial aux **professionnels uniquement (B2B strict)** (SIRET requis sur commande/facture), si et seulement si vous refusez effectivement toute commande particulière ; dès la 1re vente B2C acceptée, la médiation est obligatoire.

---

## 5. Sécurité technique & RGPD

### 5.1 Minimisation RGPD : l'avantage massif du local-first
`ConformKit FR` exécute le parsing de factures, la validation Factur-X, la génération XML et la simulation **exclusivement dans le navigateur de l'utilisateur** (ou localement via CLI).
- **Conséquence RGPD (art. 5.1.c minimisation) :** **zéro facture client, zéro IBAN tiers, zéro SIRET client et zéro XML transite ou n'est stocké sur vos serveurs.** Aucun risque de fuite de base de données clients.
- Les seuls traitements résiduels de données personnelles concernent : l'hébergeur (logs techniques IP), le processeur de paiement (facturation/KYC), et l'e-mail de contact/support (ou livraison de l'Audit Express).

### 5.2 Gestion des secrets et variables d'environnement
- Aucune clé secrète (`STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, tokens API) dans le code frontend, le dépôt Git, les fichiers `.md` ou les artefacts buildés (`dist/`).
- Seules les variables publiques (ex. `VITE_*` sans privilège) peuvent être exposées au navigateur.
- Fournir un `.env.example` documenté et ignorer `.env` / `.env.*` dans `.gitignore`.
- Rotation immédiate des clés en cas d'exposition accidentelle dans un commit ou log CI.

### 5.3 Sécurité du webhook Stripe (`api/stripe-webhook.ts`)
Le lancement J1 **0 €** fonctionne sans serveur actif grâce aux **Stripe Payment Links** et au **virement SEPA**. Si vous activez ultérieurement l'endpoint serverless **`api/stripe-webhook.ts`** (ex. automatisation d'événements après encaissement), les garanties suivantes sont obligatoires :
1. **Lecture du corps brut (*raw body*)** avant tout parsing JSON (une re-sérialisation JSON invalide la signature).
2. **Vérification HMAC-SHA256 de `Stripe-Signature`** (`${t}.${rawBody}` avec support multi-`v1`) en temps constant (`crypto.timingSafeEqual`, longueur des buffers vérifiée au préalable).
3. **Protection anti-replay obligatoire :** rejeter tout timestamp `t` hors de la fenêtre **±300 secondes**.
4. **Idempotence persistante :** dédupliquer via `event.id` avec enregistrement **atomique persistant sur disque uniquement après succès du handler** afin d'éviter toute double exécution en cas de retry Stripe.
5. **Réponses HTTP strictes :** `400`/`401` si signature absente ou invalide (sans fuite d'information interne), `405` hors `POST`, `413` si payload excessif, `429` sur abus, `200` rapidement si valide.

### 5.4 Prévention XSS et injection XML (Factur-X)
- **Anti-XSS (DOM navigateur & rapports HTML) :**
  - Interdiction d'injecter des données utilisateur (nom client, adresse, numéro de facture, URL auditée, message XML) via `innerHTML`, `outerHTML` ou `document.write`.
  - Privilégier systématiquement `textContent` / création de nœuds DOM ou une fonction `escapeHtml()` stricte (`&`, `<`, `>`, `"`, `'`).
  - Valider strictement les URLs affichées (`http:` / `https:` uniquement — rejeter `javascript:` et `data:`).
- **Anti-injection XML & XXE (Factur-X) :**
  - Échapper systématiquement les 5 caractères spéciaux XML (`&`, `<`, `>`, `"`, `'`) et filtrer les caractères de contrôle interdits en XML 1.0 lors de la génération de l'XML Factur-X.
  - Lors de la lecture/validation XML côté client : utiliser `DOMParser` natif du navigateur (pas d'entités externes réseau/XXE), rejeter les déclarations `<!DOCTYPE` et `<!ENTITY` (protection *billion laughs* / expansion d'entités) et plafonner la taille des fichiers importés (ex. max 2 Mo).

### 5.5 En-têtes HTTP de sécurité (`public/_headers`) & Rate Limiting
Configurer sur **Cloudflare Pages** via `public/_headers` *(attention : non appliqué en fallback GitHub Pages `*.github.io`)* :
- `Content-Security-Policy` stricte (zéro style inline) : **`default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self' https://checkout.stripe.com https://buy.stripe.com`** *(adapter `connect-src` / `form-action` uniquement au processeur réellement utilisé ; maintenir `INLINE_STYLE_HITS=0` sur `src/`, `public/metiers/` et `dist/`).*
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()`
- `Strict-Transport-Security: max-age=31536000; includeSubDomains` *(une fois HTTPS actif)*
- **Rate-limiting :** activer la protection DDoS/rate-limit native de Cloudflare (palier gratuit) sur tout endpoint serverless ultérieur.

---

## 6. Matrice de Risques Finale

| Risque | Catégorie | Probabilité | Impact | Garde-fou technique | Garde-fou humain |
| :--- | :--- | :---: | :---: | :--- | :--- |
| **Requalification en conseil juridique (art. 54 Loi 1971)** | Juridique / Pénal | Moyenne | Critique | Disclaimers obligatoires dans l'UI, la CLI et les exports ; moteur 100 % déterministe | Banned words respectés ; refuser toute question juridique sur mesure ; renvoyer vers un avocat |
| **Obsolescence / erreur de règle fiscale (TVA, URSSAF, LCEN)** | Réglementaire | Élevée | Élevé | `rules-fr.json` versionné avec `sourceUrl`, `lastVerifiedDate`, alerte CI/CLI > 90 jours | Vérification trimestrielle sur `.gouv.fr` et à chaque Loi de Finances (janvier) |
| **Hallucination juridique IA dans les pages/audits** | Juridique / Réputation | Moyenne | Élevé | Aucun appel LLM en runtime ; tests unitaires déterministes | Relecture humaine systématique avant publication ou livraison d'Audit Express |
| **Absence de protection droit d'auteur sur code/textes IA** | Propriété intellectuelle | Élevée | Faible | Licence MIT explicite sur le moteur open-core ; contrôle des dépendances sans GPL/AGPL | Documenter les commits/éditions humains ; miser sur marque (INPI ultérieur), maintenance et service |
| **Ban / scraping illégal / réclamation CGU** | Plateforme / IP | Faible | Élevé | Zéro scraper privé ; ingestion exclusive Open Data (`Licence Ouverte 2.0`) | Respecter les CGU des plateformes d'acquisition (LinkedIn, Reddit, GitHub) |
| **Gel de compte paiement / refus KYC (Stripe)** | Financier / Opérationnel | Moyenne | Élevé | Pages légales complètes en ligne (LCEN art. 1-1, RGPD, CGV, contact réel) avant soumission KYC | Éviter promesses trompeuses ; conserver une preuve d'exécution de service ; canal de secours virement SEPA B2B |
| **Erreur de déclaration URSSAF (net vs brut / oubli DES UE)** | Fiscal / Social | Moyenne | Élevé | Exports distinguant CA brut, frais processeur et zone géo | Déclarer le **brut encaissé** (`25,8 %` BNC SSI) ; vérifier CFE an 2+ (> 5 000 €) ; déposer DES si B2B UE |
| **Non-conformité / coût caché Plateforme Agréée (PA)** | Fiscal / Budget | Moyenne | Moyen | Validateur aligné EN 16931 / Factur-X (pédagogie) | Vérifier l'existence réelle d'une offre PA réception (09/2026) et anticiper son coût d'émission (09/2027) |
| **Défaut de médiateur B2C / clause rétractation invalide** | Consommation | Moyenne | Moyen | Option B2B strict au lancement `0 €` ; case active **non pré-cochée** + confirmation durable (art. L221-13) si B2C ultérieur | Adhérer à un médiateur agréé (art. L612-1) avant toute 1re vente B2C ; aucun lien vers l'ancien portail RLL/ODR |
| **Faille XSS, style inline ou injection XML / XXE** | Sécurité | Faible | Élevé | `textContent` / échappement HTML & XML strict ; rejet `<!DOCTYPE`/`<!ENTITY` ; `style-src 'self'` ; `INLINE_STYLE_HITS=0` | Revue de code avant déploiement + exécution systématique de `npm test` |
| **Webhook Stripe falsifié / replay / double livraison** | Sécurité / Paiement | Faible | Moyen | `api/stripe-webhook.ts` : HMAC-SHA256 `Stripe-Signature`, `timingSafeEqual`, ±300 s, idempotence persistante atomique après succès | Monitoring des logs d'erreurs webhook et réconciliation mensuelle des paiements |
| **Fuite de données personnelles (RGPD)** | Données / RGPD | Très faible | Élevé | Architecture 100 % local-first (zéro facture stockée serveur) ; zéro cookie publicitaire ; `.env` ignoré | Minimiser les données reçues par e-mail (Audit Express) et purger les pièces jointes après 90 jours |

---

## Sources officielles consultées (vérification décembre 2026)
- `legifrance.gouv.fr` — Loi n° 71-1130 du 31/12/1971 (art. 54, 66-1, 72), LCEN refondue par loi SREN n° 2024-449 (art. 1-1, 1-2), Code de la consommation (art. L221-13, L221-28 13°, L612-1), CGI (art. 293 B, 1649 ter A).
- `service-public.gouv.fr` & `economie.gouv.fr` — Mentions légales, seuils franchise en base TVA 2026, calendrier facturation électronique 2026/2027, annuaire PA et fermeture de l'ancien portail européen RLL/ODR (Règlement UE 2024/3228).
- `urssaf.fr` — Taux de cotisations et CFP micro-entreprise 2026 (BNC SSI `25,6 % + 0,2 % = 25,8 %`, BNC CIPAV `23,2 % + 0,2 % = 23,4 %`, BIC services `21,2 % + 0,1/0,3 % = 21,3–21,5 %`, BIC vente `12,3 % + 0,1 % = 12,4 %`) et règle du chiffre d'affaires brut encaissé.
- `impots.gouv.fr` — CFE (exonération année 1, seuil 5 000 €), numéro de TVA intracommunautaire, autoliquidation B2B UE et Déclaration Européenne de Services (DES).
- `stripe.com/fr/pricing` — Tarifs France 2026 (sans abonnement fixe ; Payment Links) et note historique sur l'arrêt de Lemon Squeezy (fermeture inscriptions 16/11/2026, arrêt 31/03/2027).
