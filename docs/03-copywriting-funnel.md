# Copywriting, Tunnel de Conversion & Scripts Prêts à Publier — ConformKit FR

> **Cadre de lancement** : budget média et domaine **0,00 € avant le 1er encaissement**, déploiement sur sous-domaine gratuit (`https://conformkit-fr.pages.dev` ou votre URL effective `[URL-de-votre-deploiement]`), **paiement via Stripe Payment Links ou virement SEPA direct sur facture B2B**, lancement **B2B strict**.
> **Ton éditorial** : direct, sobre, technique, factuel. Zéro urgence artificielle, zéro faux témoignage, zéro fausse preuve sociale.
> **Garde-fous juridiques obligatoires** :
> - **Mots interdits** : « garanti conforme », « garanti 100 % conforme », « certifié légal », « validé juridiquement », « remplace un avocat / expert-comptable ».
> - **Mentions obligatoires** : **« 100 % local dans votre navigateur — aucune donnée envoyée »** et **« Outil technique d'aide à la vérification — ne constitue pas un conseil juridique ou fiscal (Loi du 31/12/1971) »**.
> - **Champs factuels à remplacer avant envoi/publication** : uniquement vos données réelles (`[URL-de-votre-deploiement]`, `[Votre-Prenom-Nom]`, `[Votre-nom-commercial]`, `[Votre-SIRET]`, `[Votre-Ville]`, `[Votre-email-pro]`, `[Lien-Stripe-Pack-Pro]`, `[Lien-Stripe-Audit-Express]`, `[IBAN-professionnel]`, `[BIC]`, `[URL-depot-GitHub]`).
> - **Révision juridique** : aligner ces textes avec [`docs/05-mentions-cgv-templates.md`](./05-mentions-cgv-templates.md) avant toute mise en ligne commerciale.

---

## 1. Textes prêts à publier — Landing page, Pricing & FAQ

### 1.1 Bandeau supérieur (persistant sur l'application)

> **100 % local dans votre navigateur — aucune donnée envoyée.** Outil technique d'aide à la vérification — ne constitue pas un conseil juridique ou fiscal (Loi du 31/12/1971).

### 1.2 Section Hero

- **Badge au-dessus du titre** : `Règles France 2026 · Sources officielles vérifiées le 19/12/2026`
- **H1** : `Vérifiez vos factures 2026, générez un XML Factur-X et auditez votre site — sans envoyer vos données.`
- **Sous-titre** : `Conçu pour les freelances, micro-entrepreneurs et TPE françaises. Contrôlez vos mentions obligatoires (Code de commerce, CGI, décret n°2022-1299), vérifiez les bases techniques de votre site (art. 1-1 LCEN, RGPD, cookies CNIL) et simulez votre net URSSAF en local. Gratuit, sans inscription et 100 % exécuté dans votre navigateur.`
- **CTA principal** : `Vérifier ma facture gratuitement`
- **CTA secondaire** : `Voir le code open-source (MIT)`
- **Micro-texte sous les boutons** : `Aucune création de compte · Aucune base de données serveur · Export XML, JSON et Markdown local`

### 1.3 Proposition de valeur (4 blocs)

1. **Score facture `/100` & anomalies actionnables**
   Repérez les oublis courants sur vos factures B2B ou B2C (numérotation continue, SIREN/SIRET, catégorie d'opération, pénalités de retard, indemnité forfaitaire de 40 €, mention art. 293 B du CGI, décret n°2022-1299). Chaque point affiche la référence officielle et la correction attendue.
2. **Générateur XML Factur-X (EN16931 Minimum)**
   La réception de factures électroniques est obligatoire depuis le 1er septembre 2026 ; l'émission pour les micro-entreprises suit au 1er septembre 2027. Générez localement un XML `CrossIndustryInvoice` bien formé et échappé pour tester vos champs avant transition.
3. **Checklist site web LCEN (`art. 1-1`) / RGPD / CGV**
   Vérifiez les points techniques essentiels d'un site vitrine ou e-commerce français : mentions légales éditeur et hébergeur (**art. 1-1 LCEN**, loi SREN n° 2024-449), information RGPD (art. 13), bandeau cookies CNIL (art. 82 Loi Informatique et Libertés), CGV et médiation B2C (art. L612-1 si clientèle particulière). Exportez un brouillon Markdown structuré à compléter.
4. **Simulateur net micro-entreprise (BIC / BNC / ACRE)**
   Estimez votre revenu net avant impôt en intégrant cotisations URSSAF + CFP sur le chiffre d'affaires brut encaissé (ex. `12,4 %` en vente de marchandises BIC avec `0,1 %` CFP, `25,8 %` en BNC libéral hors CIPAV), versement libératoire optionnel, seuils de franchise TVA, CFE indicative et frais de paiement **Stripe Payment Links** (`1,5 % + 0,25 €` carte EEE standard) comparés à un **virement SEPA direct (`0 €` de frais processeur)**.

### 1.4 Éléments de confiance vérifiables (zéro fausse preuve sociale)

> *Ne jamais afficher de faux avis, de témoignages inventés, de logos clients fictifs ou de compteurs artificiels. La confiance repose uniquement sur des faits vérifiables par le visiteur.*

- **Exécution 100 % locale** : ouvrez l'onglet Réseau de votre navigateur (F12) : aucune requête POST n'envoie le contenu de vos factures ni vos données clients vers un serveur distant.
- **Moteur & CLI open-source (MIT)** : le code du validateur, du générateur XML et de la CLI `audit-cli` est public et auditable ligne par ligne sur `[URL-depot-GitHub]`.
- **Sources officielles datées** : chaque règle renvoie vers `legifrance.gouv.fr`, `service-public.fr` ou `impots.gouv.fr`. Le fichier `data/rules-fr.json` embarque une date de dernière vérification contrôlée automatiquement (`maxAgeDays: 90`).
- **Calculs transparents et éditables** : les taux URSSAF et seuils du simulateur restent modifiables manuellement pour suivre la Loi de Finances en vigueur.

### 1.5 Grille tarifaire alignée (franchise en base de TVA)

| Offre | Prix (*TVA non applicable, art. 293 B du CGI*) | Contenu exact | Modalité de paiement (lancement 0 €) | CTA |
| :--- | :--- | :--- | :--- | :--- |
| **Gratuit (Open-Core)** | **0 €** | Validateur facture 2026 en local · Export XML Factur-X EN16931 Minimum · Checklist site LCEN (`art. 1-1`) / RGPD / CGV · Simulateur micro-entreprise · CLI `audit-cli` (MIT) | Aucun paiement, sans compte | `Utiliser gratuitement` |
| **Pack Pro** | **29 €** *(paiement unique — TVA non applicable, art. 293 B du CGI)* | Tout l'outil gratuit + gabarits structurés prêts à personnaliser (modèles de factures par métier, trames de brouillons LCEN / RGPD / CGV avec champs à compléter, checklists imprimables, guide de préparation Factur-X 2026–2027) + mises à jour de la version 2026 | **Stripe Payment Link** (carte) ou **virement SEPA direct sur facture B2B** | `Obtenir le Pack Pro — 29 €` |
| **Audit Express** | **149 €** *(prestation unique — TVA non applicable, art. 293 B du CGI)* | **1 site web + 1 à 2 modèles de factures + rapport écrit priorisé avec citations légales + suivi écrit 7 j sous 48–72 h ouvrées**, hors conseil juridique (Loi du 31/12/1971) | **Stripe Payment Link** (carte) ou **virement SEPA direct sur facture B2B** | `Commander l'Audit Express — 149 €` |

*Mention obligatoire sous la grille* :
> *Prix nets en euros — TVA non applicable, art. 293 B du CGI (si vous devenez redevable de la TVA ultérieurement, afficher les montants HT / TVA / TTC). Lancement initial réservé aux clients professionnels (B2B strict). ConformKit FR est un outil technique d'aide à la vérification et de revue documentaire — ne constitue pas un conseil juridique ou fiscal (Loi du 31/12/1971).*

*Option de commande par virement SEPA direct (facture B2B, 0 € de frais processeur)* :
> *Vous préférez régler par virement bancaire ? Écrivez à `[Votre-email-pro]` avec votre raison sociale, adresse de facturation, numéro SIREN et l'offre choisie (Pack Pro 29 € via `[Lien-Stripe-Pack-Pro]` ou virement ; Audit Express 149 € via `[Lien-Stripe-Audit-Express]` ou virement). Une facture conforme mentionnant `[IBAN-professionnel]` / `[BIC]` vous est adressée sous 24 h ouvrées ; la livraison ou la revue démarre dès réception du virement.*

### 1.6 FAQ anti-objections

**1. Mes factures et les données de mes clients sont-elles envoyées sur un serveur ?**
Non. La validation de facture, la génération XML Factur-X, la checklist site et le simulateur s'exécutent à 100 % en local dans votre navigateur. Il n'existe ni compte utilisateur ni base de données serveur. Le moteur est public sous licence MIT sur `[URL-depot-GitHub]`. Les seules données transmises à un tiers sont celles que vous saisissez volontairement lors d'un paiement (Stripe Payment Link) ou dans votre email de commande par virement SEPA / d'Audit Express.

**2. Est-ce un conseil juridique ou fiscal ?**
Non. Conformément à la Loi du 31 décembre 1971, ConformKit FR fournit un outil technique d'aide à la vérification formelle et des trames documentaires. Il ne constitue ni un avis juridique ni un conseil fiscal personnalisé et ne remplace pas un avocat ou un expert-comptable.

**3. Pourquoi l'outil est-il hébergé sur un sous-domaine (`*.pages.dev`) ?**
Pour démarrer de manière frugale et transparente (hébergement statique Cloudflare Pages sans base de données ni traceurs publicitaires). L'intégralité du code est publique sous licence MIT et les en-têtes de sécurité (CSP stricte `default-src 'self'`) sont actifs sur ce déploiement. L'identité légale complète de l'éditeur (nom, SIRET, ville, contact) figure en pied de page et dans les mentions légales.

**4. Les règles affichées sont-elles à jour pour 2026 ?**
Chaque règle de `data/rules-fr.json` indique sa date de dernière vérification (`19/12/2026`) et son lien officiel (`legifrance.gouv.fr`, `service-public.fr`, `impots.gouv.fr`). Un contrôle automatique alerte dès que cette date dépasse 90 jours. Les taux URSSAF et seuils de TVA du simulateur restent éditables et doivent toujours être recoupés avec `urssaf.fr` et `impots.gouv.fr`.

**5. Quelle différence avec un logiciel de facturation complet ou une Plateforme Agréée (PA) ?**
Un logiciel de facturation gère votre activité au quotidien par abonnement et devient nécessaire pour émettre/recevoir via une Plateforme Agréée (réception obligatoire depuis sept. 2026, émission micro-entreprise au 1er sept. 2027). ConformKit FR est une **boîte à outils ponctuelle sans abonnement** pour contrôler vos modèles, tester un XML Factur-X EN16931 Minimum et repérer les oublis visibles sur un site. Le XML généré ne remplace pas l'acheminement réglementaire par une PA.

**6. Comment puis-je payer ? Acceptez-vous le virement bancaire B2B ?**
Oui. Vous pouvez régler par carte via **Stripe Payment Links** ou par **virement SEPA direct sur facture B2B** (sans frais supplémentaires, sur simple demande à `[Votre-email-pro]`). Dans les deux cas, une facture mentionnant `TVA non applicable, art. 293 B du CGI` est émise.

**7. Que comprend exactement l'Audit Express à 149 € ?**
**1 site web + 1 à 2 modèles de factures + rapport écrit priorisé avec citations légales + suivi écrit 7 j sous 48–72 h ouvrées**, hors conseil juridique (Loi du 31/12/1971). La livraison se fait par email en PDF et/ou Markdown.

**8. Comment fonctionne l'annulation ou le remboursement ?**
Le lancement initial est destiné aux professionnels (**B2B strict**), hors champ du droit de rétractation consommateur (cf. section 2 ci-dessous). Pour un **Audit Express (149 €)** non encore commencé, vous pouvez demander l'annulation et le remboursement intégral par email avant le début de la revue. Pour le **Pack Pro (29 €)**, en cas de fichier techniquement inaccessible ou corrompu non résolu sous 72 h ouvrées, un remboursement intégral est effectué.

---

## 2. Politique de rétractation & remboursement (cadre B2B strict + rappel B2C art. L221-28)

> *À publier en lien depuis le pied de page et la page de commande, en cohérence stricte avec [`docs/05-mentions-cgv-templates.md`](./05-mentions-cgv-templates.md).*

### 2.1 Cadre applicable au lancement : B2B strict

- Au lancement, les offres **Pack Pro (29 €)** et **Audit Express (149 €)** (*TVA non applicable, art. 293 B du CGI*) sont proposées **exclusivement aux professionnels (B2B)** agissant pour les besoins de leur activité principale (demande de dénomination et SIREN/SIRET lors de la commande).
- Conformément au Code de la consommation, le droit de rétractation légal de 14 jours ne s'applique pas aux contrats conclus à distance entre professionnels (hors cas spécifique des contrats conclus hors établissement prévu à l'art. L221-3 pour les entreprises de 5 salariés ou moins dont l'objet n'entre pas dans le champ de l'activité principale, non applicable aux commandes en ligne directes).

### 2.2 Cadre applicable si la vente B2C (particuliers / consommateurs) est activée ultérieurement

*Si vous ouvrez ultérieurement la vente à des consommateurs particuliers, deux obligations légales deviennent immédiatement impératives avant la première vente B2C : (1) désigner et afficher un **médiateur de la consommation référencé (art. L612-1 du Code de la consommation)**, et (2) respecter l'exception au droit de rétractation ci-dessous :*

- **Pack Pro 29 € (contenu numérique sans support matériel) — art. L221-28, 13° du Code de la consommation** :
  le droit de rétractation de 14 jours ne peut être exercé lorsque l'exécution (téléchargement / accès immédiat aux fichiers) a commencé avant la fin de ce délai, **à la triple condition cumulative suivante** :
  1. Le consommateur a donné son **accord exprès préalable** (case à cocher **non précochée** avant paiement) ;
  2. Le consommateur a **expressément reconnu perdre son droit de rétractation** une fois le téléchargement ou l'accès commencé ;
  3. L'éditeur lui adresse une **confirmation de cet accord sur support durable** (email récapitulatif de commande, **art. L221-13 al. 2 du Code de la consommation**).
- **Audit Express 149 € (prestation de service) — art. L221-28, 1° du Code de la consommation** :
  le droit de rétractation ne s'applique pas à une prestation pleinement exécutée avant la fin du délai de 14 jours si l'exécution a commencé avec l'accord exprès préalable du consommateur et sa reconnaissance de perte du droit.

**Case à cocher obligatoire en cas de vente B2C (non précochée)** :
> ☐ *Je demande l'exécution immédiate de ma commande (accès immédiat au Pack Pro / démarrage de la prestation avant l'expiration du délai légal de rétractation de 14 jours) et je reconnais expressément perdre mon droit de rétractation dès le début de son exécution, conformément à l'article L221-28 du Code de la consommation.*

### 2.3 Engagement commercial réaliste (B2B et défaut technique)

- **Pack Pro 29 €** : aucun remboursement pour simple changement d'avis après transmission de fichiers numériques copiables (privilégier un aperçu honnête du sommaire avant paiement). En revanche, si un fichier livré est corrompu ou inaccessible et que le support (`[Votre-email-pro]`) ne résout pas le blocage sous 72 h ouvrées, **remboursement intégral**.
- **Audit Express 149 €** : annulation et remboursement intégral sur simple email à `[Votre-email-pro]` tant que la revue n'a pas débuté. Une fois le rapport écrit envoyé, aucun remboursement pour changement d'avis, mais **correction gratuite de toute erreur matérielle factuelle** signalée pendant la période de suivi écrit de 7 jours.

---

## 3. Micro-copies CTA & Emails transactionnels / livrables

### 3.1 Micro-copies des CTA par étape

| Contexte | CTA | Micro-texte rassurant |
| :--- | :--- | :--- |
| Hero principal | `Vérifier ma facture gratuitement` | `100 % local · Sans compte` |
| Score facture `< 80/100` | `Exporter le rapport (gratuit)` | `Ou gagner du temps avec le Pack Pro (29 €)` |
| Onglet XML Factur-X | `Exporter le XML EN16931` | `Généré localement · Échappement XML strict` |
| Fin checklist site LCEN/RGPD | `Obtenir les trames complètes (29 €)` | `Ou commander un Audit Express (149 €)` |
| Carte Pack Pro | `Obtenir le Pack Pro — 29 €` | `TVA non applicable, art. 293 B CGI · Stripe ou virement SEPA` |
| Carte Audit Express | `Commander l'Audit Express — 149 €` | `Sous 48–72 h ouvrées · Suivi écrit 7 j` |
| Footer technique | `Voir audit-cli sur GitHub` | `Open-source MIT · Rulebook vérifiable` |

### 3.2 Email post-achat / livraison — Pack Pro 29 €

- **Objet** : `Votre Pack Pro ConformKit FR — commande #[Numero-commande]`
- **Corps** :
```text
Bonjour [Prenom-client],

Merci pour votre commande du Pack Pro ConformKit FR : 29 € (TVA non applicable, art. 293 B du CGI).
Votre facture acquittée est jointe à cet email.

Accès à vos fichiers :
[Lien-de-telechargement-Pack-Pro]

Contenu inclus :
- Modèles structurés de factures par métier (à personnaliser)
- Trames de brouillons LCEN (art. 1-1) / RGPD / CGV avec champs à compléter
- Checklists de vérification imprimables et guide de préparation Factur-X 2026-2027

Information réglementaire :
Cette commande est conclue dans un cadre professionnel (B2B). [À conserver uniquement si la vente B2C est activée : Nous vous confirmons sur support durable que vous avez demandé l'accès immédiat au contenu numérique avant l'expiration du délai de rétractation de 14 jours et reconnu expressément perdre votre droit de rétractation dès le début de son exécution (art. L221-13 et L221-28, 13° du Code de la consommation).]

Avertissement :
Ces gabarits constituent une aide technique et documentaire. Ils ne constituent pas un conseil juridique ou fiscal (Loi du 31/12/1971).

En cas de fichier inaccessible ou de question sur votre facture, répondez directement à cet email ([Votre-email-pro]).

Si vous souhaitez une revue concrète de votre site web et de 1 à 2 modèles de factures (rapport écrit priorisé avec citations légales + suivi écrit 7 j sous 48-72 h ouvrées, 149 € — TVA non applicable, art. 293 B du CGI), vous pouvez répondre à ce message ou utiliser ce lien : [Lien-Stripe-Audit-Express].

Cordialement,
[Votre-Prenom-Nom] — [Votre-nom-commercial]
SIRET : [Votre-SIRET] · [Votre-Ville]
[URL-de-votre-deploiement] · [Votre-email-pro]
```

### 3.3 Email de livraison manuelle QA — Audit Express 149 €

- **Objet** : `Livraison de votre Audit Express ConformKit FR — [Nom-entreprise-client]`
- **Corps** :
```text
Bonjour [Prenom-client],

Voici votre rapport d'Audit Express (149 €, TVA non applicable, art. 293 B du CGI) pour :
- Site web analysé : [URL-site-client]
- Modèle(s) de facture examiné(s) : [Nom-fichier-facture-1] / [Nom-fichier-facture-2-ou-aucun]

Pièces jointes :
1. Rapport écrit priorisé (bloquant / important / amélioration) avec citations légales officielles
2. Brouillons de mentions/textes à relire et compléter selon votre situation réelle

Synthèse des 3 points prioritaires relevés :
1. [Priorite-1-niveau-et-constat-factuel-avec-reference-legale]
2. [Priorite-2-niveau-et-constat-factuel-avec-reference-legale]
3. [Priorite-3-niveau-et-constat-factuel-avec-reference-legale]

Suivi écrit de 7 jours :
Votre suivi écrit est ouvert jusqu'au [Date-fin-suivi-J+7]. Répondez simplement à cet email si un point technique nécessite une clarification ou si vous constatez une erreur matérielle dans le rapport.

Avertissement :
Cet audit porte uniquement sur la conformité formelle et technique observable. Il ne constitue pas un conseil juridique ou fiscal (Loi du 31/12/1971). Faites valider toute clause spécifique à votre activité par un avocat ou un expert-comptable.

Cordialement,
[Votre-Prenom-Nom] — [Votre-nom-commercial]
SIRET : [Votre-SIRET] · [Votre-Ville]
[URL-de-votre-deploiement] · [Votre-email-pro]
```

### 3.4 Relance sobre post-audit (J+7 — 1 seule relance, sans pression)

- **Objet** : `Suivi J+7 de votre Audit Express — [Nom-entreprise-client]`
- **Corps** :
```text
Bonjour [Prenom-client],

Je vous écris une seule fois, une semaine après la livraison de votre Audit Express ([URL-site-client]), pour vérifier si vous avez pu corriger les points prioritaires ou si une question technique reste ouverte.

Si vous avez déjà mis à jour votre site ou votre modèle de facture, je peux confirmer par écrit que ces corrections formelles sont bien visibles (sans frais supplémentaires, dans le cadre du suivi écrit de 7 jours).

Si tout est déjà en ordre de votre côté, vous pouvez ignorer cet email. Bonne continuation pour la suite de vos projets.

Cordialement,
[Votre-Prenom-Nom] — [Votre-nom-commercial]
SIRET : [Votre-SIRET] · [Votre-email-pro]
```

---

## 4. Trois emails de prospection B2B manuelle conformes CNIL

> **Règles obligatoires avant chaque envoi** :
> 1. **Email professionnel public uniquement** (`contact@...`, `prenom.nom@...`) — jamais d'adresse personnelle sans consentement préalable.
> 2. **Vérification manuelle réelle du site public** — aucun envoi automatisé, aucun scraping de masse, **aucun pixel invisible de suivi d'ouverture**.
> 3. **Intérêt légitime B2B explicite (art. 6.1.f RGPD)**, identité complète / SIRET et opposition simple (**STOP**) entraînant un retrait immédiat en liste repoussoir.
> 4. **Conservation maximale** : 3 ans après le dernier contact sans réponse.
> 5. Remplacer `[Constat-factuel-verifie-a-la-main]` par une observation **exacte et réellement constatée** sur la page publique avant d'envoyer.

### Email 1 — Artisan BTP / TPE locale (constat `art. 1-1 LCEN` sur site vitrine public)

- **Objet** : `Point factuel sur les mentions légales de [Domaine-site-prospect]`
- **Corps** :
```text
Bonjour [Prenom-ou-Madame-Monsieur],

En consultant manuellement le site public de [Nom-entreprise-prospect] ([URL-site-prospect]), j'ai relevé un oubli formel facile à corriger : [Constat-factuel-verifie-a-la-main].

À titre indicatif, l'article 1-1 de la LCEN (loi SREN n° 2024-449) impose notamment l'identification complète de l'éditeur et de l'hébergeur sur tout site professionnel.

Si vous préférez vérifier vous-même gratuitement, j'ai publié un outil open-source (licence MIT) qui tourne 100 % en local dans le navigateur, sans inscription ni envoi de données : [URL-de-votre-deploiement]

Si vous manquez de temps pour faire le tri, je réalise un Audit Express à 149 € (TVA non applicable, art. 293 B du CGI) : 1 site web + 1 à 2 modèles de factures + rapport écrit priorisé avec citations légales + suivi écrit 7 j sous 48-72 h ouvrées (hors conseil juridique, Loi du 31/12/1971).

Paiement possible par Stripe ou virement SEPA sur facture B2B. Souhaitez-vous que je vous envoie un exemple anonymisé de rapport par retour d'email ?

Cordialement,
[Votre-Prenom-Nom] — [Votre-nom-commercial]
SIRET : [Votre-SIRET] · [Votre-Ville]
[URL-de-votre-deploiement] · [Votre-email-pro]

Vous recevez ce message unique sur votre adresse professionnelle publique en lien avec l'activité de votre entreprise (intérêt légitime, art. 6.1.f RGPD). Pour ne plus être contacté, répondez simplement « STOP » : je supprimerai immédiatement vos coordonnées de ma liste.
```

### Email 2 — E-commerçant indépendant (constat CGV / médiation B2C / confidentialité)

- **Objet** : `Remarque technique sur les pages CGV de [Domaine-site-prospect]`
- **Corps** :
```text
Bonjour [Prenom-prospect],

Je consulte manuellement des boutiques françaises indépendantes pour signaler des oublis techniques sur les pages légales et de facturation. Sur [URL-site-prospect], j'ai observé le point suivant : [Constat-factuel-verifie-a-la-main].

Pour mémoire, lorsqu'une boutique vend à des particuliers, les coordonnées d'un médiateur de la consommation (art. L612-1 du Code de la consommation), l'information RGPD (art. 13) et des règles claires de cookies (art. 82 Loi Informatique et Libertés) font partie des points régulièrement vérifiés.

Vous pouvez faire un premier contrôle gratuit et sans compte ici (100 % local dans votre navigateur) : [URL-de-votre-deploiement]

Si vous préférez déléguer une revue ciblée, je propose un Audit Express à 149 € (TVA non applicable, art. 293 B du CGI) : 1 site web + 1 à 2 modèles de factures + rapport écrit priorisé avec citations légales + suivi écrit 7 j sous 48-72 h ouvrées (hors conseil juridique, Loi du 31/12/1971).

Est-ce un point que vous prévoyez de mettre à jour prochainement ? Je peux vous transmettre le plan type du rapport si utile.

Cordialement,
[Votre-Prenom-Nom] — [Votre-nom-commercial]
SIRET : [Votre-SIRET] · [Votre-Ville]
[URL-de-votre-deploiement] · [Votre-email-pro]

Message envoyé manuellement sur votre adresse professionnelle publique dans le cadre de votre activité (intérêt légitime, art. 6.1.f RGPD). Répondez simplement « STOP » pour ne plus être contacté et être retiré immédiatement de ma liste.
```

### Email 3 — Freelance / Agence / Collectif B2B (transition e-facture 2026–2027 & Factur-X)

- **Objet** : `Contrôle rapide de vos factures B2B 2026-2027 — [Nom-entreprise-prospect]`
- **Corps** :
```text
Bonjour [Prenom-prospect],

Depuis le 1er septembre 2026, toutes les entreprises françaises doivent pouvoir recevoir des factures électroniques, et l'obligation d'émission pour les micro-entreprises intervient au 1er septembre 2027. En vérifiant manuellement le site public de [Nom-entreprise-prospect] ([URL-site-prospect]), j'ai aussi noté ce point formel : [Constat-factuel-verifie-a-la-main].

Pour aider les indépendants et petites structures à repérer les mentions manquantes (SIREN client, catégorie d'opération, pénalités, indemnité forfaitaire 40 €, test XML Factur-X EN16931 Minimum), j'ai mis en ligne un outil gratuit open-source (MIT) qui tourne 100 % en local dans le navigateur : [URL-de-votre-deploiement] (également utilisable en CLI : [URL-depot-GitHub]).

Si vous voulez un regard externe structuré sans abonnement, je propose un Audit Express à 149 € (TVA non applicable, art. 293 B du CGI) : 1 site web + 1 à 2 modèles de factures + rapport écrit priorisé avec citations légales + suivi écrit 7 j sous 48-72 h ouvrées (hors conseil juridique, Loi du 31/12/1971).

Paiement par Stripe ou virement SEPA sur facture B2B. Dites-moi simplement si vous souhaitez recevoir le sommaire type du rapport.

Cordialement,
[Votre-Prenom-Nom] — [Votre-nom-commercial]
SIRET : [Votre-SIRET] · [Votre-Ville]
[URL-de-votre-deploiement] · [Votre-email-pro]

Sollicitation B2B manuelle sur votre adresse professionnelle publique en lien avec votre activité (intérêt légitime, art. 6.1.f RGPD). Répondez simplement « STOP » pour suppression immédiate de ma liste.
```

---

## 5. Contenus sociaux & réponses techniques prêts à publier (budget 0 €)

### 5.1 Post LinkedIn fondateur (lien mis en premier commentaire)

```text
Depuis le 1er septembre 2026, toutes les entreprises françaises — micro-entreprises comprises — doivent pouvoir recevoir des factures électroniques.
L'obligation d'émission pour les micro-entreprises arrive le 1er septembre 2027.

En vérifiant des modèles de factures et des sites vitrines autour de moi, j'ai revu les mêmes oublis techniques revenir :
- catégorie d'opération absente (biens / services / mixte)
- indemnité forfaitaire de recouvrement de 40 € oubliée en B2B (art. D441-5)
- mention exacte « TVA non applicable, art. 293 B du CGI » tronquée
- mentions légales incomplètes sur le site vitrine (art. 1-1 LCEN, loi SREN n° 2024-449)
- cotisations URSSAF calculées à tort sur le net versé par Stripe au lieu du CA brut encaissé

Je n'avais pas envie d'envoyer mes factures clients sur un SaaS inconnu juste pour vérifier des champs obligatoires.

J'ai donc codé ConformKit FR :
1. Un vérificateur de factures 2026 (score /100 + citations Légifrance / impots.gouv.fr)
2. Un générateur XML Factur-X (EN16931 Minimum) échappé
3. Une checklist site LCEN (art. 1-1) / RGPD / cookies CNIL / CGV
4. Un simulateur micro-entreprise (taux éditables, Stripe vs virement SEPA)

Tout tourne à 100 % en local dans le navigateur (aucune donnée envoyée, pas de compte, pas de cookies).
Le moteur de règles et la CLI sont open-source sous licence MIT, et l'outil web est gratuit.

Précision importante : c'est un outil technique d'aide à la vérification, pas un conseil juridique ou fiscal (Loi du 31/12/1971).

Je laisse l'outil et le dépôt GitHub en premier commentaire. Si vous êtes freelance, artisan ou e-commerçant, quel cas de facture ou de mention vous pose le plus souvent problème ? Je suis preneur de retours techniques directs pour améliorer le rulebook.
```

*Premier commentaire associé :*
```text
Outil gratuit (100 % local, sans inscription) : [URL-de-votre-deploiement]
Code moteur & CLI open-source (MIT) : [URL-depot-GitHub]
```

### 5.2 Post transparent `r/freelance_fr` (1 seul post de lancement)

- **Titre** : `[Outil open-source MIT] Vérificateur local de factures FR 2026, XML Factur-X Minimum, checklist LCEN et simulateur micro-entreprise (sans inscription)`
- **Corps** :
```text
Salut r/freelance_fr,

Je partage un petit projet que j'ai construit pour moi au départ et ouvert sous licence MIT : **ConformKit FR**.

Le contexte : depuis sept. 2026 les micro-entreprises doivent pouvoir recevoir des factures électroniques (émission prévue au 1er sept. 2027). Je cherchais un outil simple pour vérifier les mentions obligatoires (SIREN client, catégorie d'opération, pénalités, indemnité 40 € B2B, art. 293 B CGI), tester un XML Factur-X EN16931 Minimum et revoir la base LCEN (`art. 1-1`, loi SREN n° 2024-449) d'un site vitrine — **sans téléverser mes factures chez un tiers**.

Ce qui est gratuit et open-source (MIT) :
- Validateur déterministe facture FR 2026 avec score `/100` et liens directs vers Légifrance / impots.gouv.fr / service-public.fr
- Export XML `CrossIndustryInvoice` (EN16931 Minimum) strictement échappé
- Checklist site LCEN / RGPD / cookies CNIL / CGV avec export Markdown à compléter
- Simulateur micro-entreprise (BIC/BNC, CFP inclus, ACRE, VFL, frais Stripe sur CA brut vs virement SEPA — taux éditables)
- Une CLI Node (`node scripts/audit-cli.mjs`) qui renvoie `0` ou `2` selon les anomalies bloquantes

Confidentialité / limites (important) :
- 100 % exécuté localement dans le navigateur : aucune base de données, aucun cookie traceur, aucune facture envoyée sur un serveur.
- Le site est actuellement hébergé sur un sous-domaine gratuit Cloudflare Pages (budget 0 € tant que le projet n'a pas fait ses preuves).
- Ce n'est **pas** un logiciel de facturation ni une Plateforme Agréée, et ce n'est **pas** un conseil juridique ou fiscal (Loi du 31/12/1971).

En toute transparence : à côté de l'outil gratuit/MIT, j'affiche un pack de gabarits (29 €) et un audit ponctuel (149 €, TVA non applicable, art. 293 B du CGI) pour ceux qui veulent gagner du temps, mais rien n'est bridé sur le vérificateur ni sur la CLI.

Lien web : [URL-de-votre-deploiement]
Dépôt GitHub (MIT) : [URL-depot-GitHub]

Si vous repérez une règle imprécise, un cas métier manquant (BTP, droit d'auteur, autoliquidation UE, etc.) ou une erreur dans `data/rules-fr.json`, je suis vraiment preneur de vos retours ici ou en issue GitHub.
```

### 5.3 Trois gabarits de réponses techniques courtes (sans auto-promo brute)

#### Gabarit 1 — Question sur les mentions d'une facture B2B / transition 2026–2027 / Factur-X

```text
Sur une facture B2B française, les oublis les plus fréquents sont : le numéro séquentiel continu sans trou, le SIREN de l'acheteur et la catégorie d'opération (biens / services / mixte, décret n°2022-1299), les pénalités de retard + l'indemnité forfaitaire de recouvrement de 40 € (art. L441-9 et D441-5 Code de commerce), et la mention exacte « TVA non applicable, art. 293 B du CGI » si tu es en franchise.

À noter aussi sur le calendrier : la réception électronique est obligatoire depuis le 1er sept. 2026 pour toutes les entreprises (micro-entreprise comprise), l'émission pour les micro-entreprises arrive le 1er sept. 2027 via une Plateforme Agréée. Les textes officiels complets sont sur impots.gouv.fr et service-public.fr (F31808).

(Si tu veux juste tester ton modèle en local sans créer de compte, je maintiens un petit vérificateur open-source MIT qui tourne dans le navigateur : [URL-de-votre-deploiement] — ne remplace pas un comptable ni une PA.)
```

#### Gabarit 2 — Question sur les mentions légales d'un site vitrine / RGPD / cookies

```text
La référence active depuis la loi SREN n° 2024-449 n'est plus l'ancien art. 6 III-1 mais l'**art. 1-1 de la LCEN**. Pour un entrepreneur individuel / micro-entrepreneur, il faut afficher au minimum : nom et prénom, adresse de domiciliation (ou mentions adaptées selon votre situation), contact (email / téléphone), numéro SIREN/SIRET, et les coordonnées complètes de l'hébergeur (nom, dénomination, adresse, contact).

Deux points souvent confondus :
- Un formulaire de contact seul suffit à déclencher l'obligation d'information RGPD (art. 13 : finalité, base légale, durée de conservation, droits d'accès/suppression).
- En revanche, s'il n'y a aucun traceur publicitaire ou analytique soumis au consentement (art. 82 Loi Informatique et Libertés), un bandeau cookies bloquant n'est pas obligatoire.

Fiche officielle pratique : service-public.fr/professionnels-entreprises/vosdroits/F31228. (Tu peux aussi vérifier ce que tu as oublié avec une checklist locale gratuite sans inscription si besoin, mais fais valider toute clause spécifique par un professionnel du droit.)
```

#### Gabarit 3 — Question sur le calcul du net micro-entreprise (URSSAF vs frais Stripe)

```text
Point de vigilance classique : en micro-entreprise, les cotisations URSSAF se calculent toujours sur le **chiffre d'affaires brut encaissé** auprès du client final — jamais sur le virement net reçu après commission Stripe.

Exemple concret avec Stripe standard EEE (1,5 % + 0,25 € par transaction) :
- Sur une prestation BNC libérale hors CIPAV (sans ACRE, sans versement libératoire), tu comptes environ 25,8 % d'URSSAF + CFP (25,6 % + 0,2 %) sur le montant brut payé par le client, et tu enlèves *ensuite* les frais Stripe de ton reste net.
- Sur de l'achat-revente de marchandises (BIC), c'est environ 12,4 % (12,3 % + 0,1 % CFP) toujours sur le brut.
- Si tu factures en B2B, le virement SEPA direct évite les frais de carte (0 € processeur).

Rappel : pense aussi à vérifier la CFE (souvent due à partir de l'année 2 si CA > 5 000 €) et les taux exacts à jour sur autoentrepreneur.urssaf.fr.
```

---

*Document rédigé pour ConformKit FR — aucun résultat commercial ou SEO garanti. Avant mise en ligne ou prospection, remplacer uniquement les champs factuels `[...]` par vos coordonnées réelles et harmoniser avec [`docs/05-mentions-cgv-templates.md`](./05-mentions-cgv-templates.md). Outil technique d'aide à la vérification — ne constitue pas un conseil juridique ou fiscal (Loi du 31/12/1971).*
