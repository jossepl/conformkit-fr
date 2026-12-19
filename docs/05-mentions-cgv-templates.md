> [!CAUTION]
> **AVERTISSEMENT JURIDIQUE — GABARITS À VALIDER AVANT PUBLICATION**
> Les modèles ci-dessous constituent des **gabarits de base à personnaliser**, rédigés au regard du droit français applicable en **décembre 2026** pour un lancement à **0 € décaissé avant le 1er encaissement** (sous-domaine gratuit `*.pages.dev`, email dédié gratuit, paiement Stripe Payment Links ou virement SEPA, **B2B strict** recommandé au départ). Ils ne remplacent **en aucun cas la relecture et la validation par un avocat ou un conseil juridique compétent** avant mise en ligne commerciale. Remplacez **100 %** des balises **`[Champ opérateur obligatoire : ...]`** (et supprimez les options non retenues) avant publication.

# Gabarits Légaux Prêts à Compléter — `ConformKit FR`

---

## 1. Mentions légales (LCEN — articles 1-1 et 1-2)

*(Référence légale en vigueur : loi n° 2004-575 du 21 juin 2004 pour la confiance dans l'économie numérique, telle que modifiée par la **loi SREN n° 2024-449 du 21 mai 2024** — **articles 1-1 et 1-2**.)*

### Mentions légales

**Dernière mise à jour :** `[Champ opérateur obligatoire : date au format JJ/MM/AAAA]`

#### 1.1 Éditeur du site
Le présent site `[Champ opérateur obligatoire : URL publique exacte, ex. https://conformkit-fr.pages.dev]` (ci-après « le Site ») est édité par :
- **Nom et prénom :** `[Champ opérateur obligatoire : Prénom NOM légal]`
- **Statut juridique :** Entrepreneur individuel — régime de la micro-entreprise (`EI`)
- **Nom commercial (facultatif) :** `ConformKit FR` *(ou `[Champ opérateur obligatoire : nom commercial retenu ou mention "Néant"]`)*
- **Adresse professionnelle :** `[Champ opérateur obligatoire : numéro, rue, code postal, ville, France]`
- **Numéro SIRET :** `[Champ opérateur obligatoire : SIRET à 14 chiffres]` — RNE / RCS : `[Champ opérateur obligatoire : mention RNE/ville ou "Dispensé d'immatriculation RCS selon activité"]`
- **Numéro de TVA intracommunautaire :** `[Champ opérateur obligatoire : "TVA non applicable, art. 293 B du CGI" ou "FRXX XXXXXXXXX" si numéro attribué pour ventes B2B UE]`
- **Adresse e-mail de contact :** `[Champ opérateur obligatoire : adresse email dédiée gratuite sans domaine payant requis, ex. contact.conformkit@...]`
- **Téléphone :** `[Champ opérateur obligatoire : +33 X XX XX XX XX]` *(requis pour les éditeurs professionnels au titre de l'art. 1-1 LCEN)*
- **Directeur de la publication :** `[Champ opérateur obligatoire : Prénom NOM légal]`

#### 1.2 Hébergeur du site
*(Conserver uniquement le bloc correspondant à l'hébergeur effectivement actif et supprimer l'autre avant publication.)*

- **Option primaire — Cloudflare Pages (`*.pages.dev`, 0 €, support `public/_headers`) :**
  - **Raison sociale :** Cloudflare, Inc.
  - **Adresse du siège social :** 101 Townsend St, San Francisco, CA 94107, USA
  - **Téléphone / Contact officiel :** `+1 (650) 319-8930` / `https://www.cloudflare.com/contact/` `[Champ opérateur obligatoire : vérifier les coordonnées exactes à la date de mise en ligne]`
- **Option fallback — GitHub Pages (`*.github.io`, 0 €, sans support `public/_headers`) :**
  - **Raison sociale :** GitHub, Inc.
  - **Adresse du siège social :** 88 Colin P. Kelly Jr. St, San Francisco, CA 94107, USA
  - **Contact officiel :** `https://support.github.com` `[Champ opérateur obligatoire : vérifier les coordonnées exactes à la date de mise en ligne]`

#### 1.3 Nature du service & avertissement réglementaire
Le Site met à disposition des outils techniques d'aide à la vérification documentaire et de format fonctionnant localement dans le navigateur de l'utilisateur. **Les informations et rapports fournis ont un caractère strictement technique et documentaire et ne constituent ni un conseil juridique, ni un conseil fiscal, ni un conseil comptable au sens de la loi n° 71-1130 du 31 décembre 1971.**

#### 1.4 Propriété intellectuelle et sources publiques
- Le moteur open-core de l'outil est distribué sous licence **MIT** (`[Champ opérateur obligatoire : URL publique du dépôt GitHub et du fichier LICENSE]`).
- Les contenus éditoriaux originaux, la charte graphique, le nom commercial et les éléments propres au Site restent protégés selon les dispositions applicables du Code de la propriété intellectuelle et du droit des marques.
- Les références réglementaires proviennent de sources publiques officielles réutilisées conformément à la **Licence Ouverte / Open Licence 2.0 (Etalab)** : `legifrance.gouv.fr`, `service-public.gouv.fr`, `impots.gouv.fr`, `economie.gouv.fr`, `urssaf.fr`, `data.gouv.fr`.

---

## 2. Politique de confidentialité (RGPD — Outil 100 % client-side)

### Politique de confidentialité et protection des données personnelles

**Dernière mise à jour :** `[Champ opérateur obligatoire : date au format JJ/MM/AAAA]`

La présente politique explique de manière transparente comment `[Champ opérateur obligatoire : Prénom NOM légal]`, en qualité de responsable de traitement, traite les données personnelles dans le cadre de l'utilisation du Site `[Champ opérateur obligatoire : URL publique exacte, ex. https://conformkit-fr.pages.dev]`, conformément au Règlement (UE) 2016/679 (**RGPD**) et à la loi Informatique et Libertés.

#### 2.1 Principe central : traitement 100 % local (*local-first*)
Les outils gratuits et techniques proposés sur le Site (validateur de facture, pré-contrôle XML Factur-X, simulateur micro-entreprise, grille de contrôle technique) s'exécutent **intégralement en local dans votre navigateur**.
- **Aucune facture, aucun fichier XML/JSON/PDF, aucun SIRET client, aucun IBAN ni aucune donnée métier saisie dans ces outils n'est transmis, copié ou stocké sur nos serveurs.**
- Lorsque vous fermez ou rechargez la page, les données saisies sont effacées de la mémoire locale (sauf éventuel stockage local explicitement déclenché sur votre appareil via `localStorage`, que vous pouvez vider à tout moment).

#### 2.2 Données susceptibles d'être collectées, finalités et bases légales
En dehors de l'usage local des outils, seules les données strictement nécessaires suivantes peuvent être traitées :

| Catégorie de données | Finalité | Base légale (art. 6 RGPD) | Durée de conservation |
| :--- | :--- | :--- | :--- |
| **Logs techniques réseau** (adresse IP, date/heure, navigateur, URL) | Sécurité, prévention des abus et bon fonctionnement de l'hébergement | Intérêt légitime (art. 6.1.f) | `[Champ opérateur obligatoire : durée exacte de rétention selon la politique de votre hébergeur actif]` |
| **Échanges par e-mail** (nom, e-mail, message) | Répondre à vos demandes de support ou de devis | Mesures précontractuelles (art. 6.1.b) / intérêt légitime (art. 6.1.f) | 3 ans après le dernier contact actif |
| **Prospection B2B manuelle** (e-mail pro public, fonction, constat factuel) | Proposition ponctuelle d'outil ou d'audit lié à l'activité professionnelle | Intérêt légitime (art. 6.1.f) + droit d'opposition immédiat | Jusqu'à opposition (« STOP ») ou 3 ans après dernier échange |
| **Données de commande et facturation** (raison sociale/nom, e-mail, adresse, SIRET, montant) | Traitement de la commande (`Pack Pro` / `Audit Express`), livraison et obligations comptables | Exécution du contrat (art. 6.1.b) et obligation légale (art. 6.1.c) | **10 ans** pour les pièces comptables (Code de commerce art. L123-22) |
| **Éléments transmis pour un Audit Express** (URL publique, 1 à 2 modèles de factures volontairement envoyés) | Réalisation et livraison du rapport écrit priorisé + suivi écrit 7 j | Exécution du contrat (art. 6.1.b) | **90 jours** après livraison, puis suppression manuelle |

*Note : nous ne traitons jamais les numéros de carte bancaire. Ceux-ci sont saisis directement sur l'interface sécurisée du prestataire de paiement (Stripe) ou remplacés par un virement SEPA direct.*

#### 2.3 Destinataires et sous-traitants
Vos données personnelles ne sont **jamais vendues ni louées**. Elles ne sont accessibles qu'aux prestataires techniques strictement nécessaires :
- **Hébergement statique & réseau CDN :** `[Champ opérateur obligatoire : "Cloudflare, Inc. — https://www.cloudflare.com/privacypolicy/" ou "GitHub, Inc. — https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement"]`.
- **Prestataire de paiement (si paiement par carte) :** Stripe Payments Europe, Limited (Irlande) — `https://stripe.com/fr/privacy` *(aucun paiement par carte traité si règlement par virement SEPA).*
- **Messagerie électronique dédiée gratuite :** `[Champ opérateur obligatoire : nom de l'éditeur retenu (ex. Proton AG / Google Ireland Ltd) + lien vers sa politique de confidentialité]`.

**Transferts hors Union européenne :** `[Champ opérateur obligatoire : préciser selon vos sous-traitants actifs — ex. transferts éventuels vers les États-Unis (Cloudflare, Inc. / GitHub, Inc.) encadrés par le Data Privacy Framework UE-US et/ou des Clauses Contractuelles Types (CCT) adoptées par la Commission européenne]`.

#### 2.4 Cookies et mesure d'audience
Ce Site n'utilise **aucun cookie publicitaire** et **aucun traceur tiers soumis à consentement**. `[Champ opérateur obligatoire : choisir "Aucune mesure d'audience active" OU "Cloudflare Web Analytics sans cookie (exempté de consentement selon recommandations CNIL)"]`.

#### 2.5 Vos droits
Conformément au RGPD, vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation, d'opposition et de portabilité de vos données personnelles.
- **Exercer vos droits :** écrivez à `[Champ opérateur obligatoire : adresse email dédiée de contact]`. Une réponse vous sera apportée sous 1 mois maximum.
- **Réclamation :** si vous estimez que vos droits ne sont pas respectés, vous pouvez saisir la **CNIL** (`https://www.cnil.fr`, 3 Place de Fontenoy, TSA 80715, 75334 Paris Cedex 07).

---

## 3. Conditions Générales de Vente (CGV) — **B2B strict** (lancement `0 €`)

### Conditions Générales de Vente (`ConformKit FR` — Clients professionnels B2B)

**Dernière mise à jour :** `[Champ opérateur obligatoire : date au format JJ/MM/AAAA]`

> [!IMPORTANT]
> **Périmètre retenu pour le lancement `0 €` : B2B strict uniquement.** Tant que vous n'avez pas adhéré à un médiateur de la consommation agréé (art. L612-1 C. conso., ~50–120 €/an), refusez effectivement toute commande de particulier (SIRET requis). L'encadré **Option B2C** en fin de document ne s'active qu'après adhésion effective à un médiateur.

#### Article 1 — Identité du Vendeur & Champ d'application B2B strict
Les présentes Conditions Générales de Vente (ci-après « CGV ») régissent exclusivement les ventes conclues sur le Site `[Champ opérateur obligatoire : URL publique exacte, ex. https://conformkit-fr.pages.dev]` entre :
- **Le Vendeur :** `[Champ opérateur obligatoire : Prénom NOM légal]`, Entrepreneur individuel (micro-entreprise)
- **Adresse professionnelle :** `[Champ opérateur obligatoire : adresse complète]`
- **SIRET :** `[Champ opérateur obligatoire : SIRET à 14 chiffres]`
- **E-mail :** `[Champ opérateur obligatoire : adresse email dédiée]`
- **Le Client :** exclusivement une **personne physique ou morale agissant à des fins professionnelles** (« Client B2B »), disposant d'un numéro **SIRET** valide (ou équivalent européen/international). **Les commandes de particuliers consommateurs (B2C) ne sont pas acceptées dans le cadre des présentes CGV.**

Toute commande implique l'acceptation sans réserve des présentes CGV en vigueur au jour de la commande.

#### Article 2 — Objet, périmètre exact et nature non-juridique des services
Le Vendeur commercialise les deux offres suivantes :
1. **`Pack Pro` (`29 €`, *TVA non applicable, art. 293 B du CGI*)** : kit numérique téléchargeable comprenant `[Champ opérateur obligatoire : liste exacte des fichiers/scripts/checklists inclus et politique de mises à jour, ex. accès aux mises à jour mineures pendant 12 mois sans abonnement]`.
2. **`Audit Express` (`149 €`, *TVA non applicable, art. 293 B du CGI*)** : diagnostic **technique et documentaire** ponctuel portant exclusivement sur :
   - **1 site web** (contrôle technique des éléments observables : mentions LCEN art. 1-1, pages/informations RGPD apparentes, en-têtes HTTP) ;
   - **1 à 2 modèles de factures** fournis par le Client (vérification technique de présence/format des champs usuels L441-9 C. com. / CGI / réforme e-facturation) ;
   - **livraison d'un rapport écrit priorisé avec citations légales** (PDF / Markdown) sous **48 à 72 heures ouvrées** à compter du paiement et de la réception complète des éléments ;
   - **suivi écrit pendant 7 jours** (réponses écrites de clarification technique portant strictement sur les points relevés dans le rapport, hors audit additionnel ou appel inclus).

**Clause essentielle de non-conseil juridique (Loi du 31/12/1971) :** Le Vendeur **n'est ni avocat, ni notaire, ni expert-comptable, ni commissaire aux comptes, ni Plateforme Agréée (PA / ex-PDP)**. Les outils, modèles et rapports livrés ont un caractère **exclusivement technique, informatif et documentaire** au sens de l'article 66-1 de la loi n° 71-1130 du 31 décembre 1971. Ils ne constituent **en aucun cas un conseil juridique, fiscal ou comptable personnalisé**, ni une garantie de conformité légale absolue. Il appartient au Client de faire valider ses documents, déclarations et décisions par un professionnel réglementé.

#### Article 3 — Prix, franchise de TVA et modalités de paiement
- **Prix :** les prix affichés sont exprimés en **euros (€)** sans TVA applicable : **`Pack Pro` : `29 €`** · **`Audit Express` : `149 €`**.
- **Franchise en base de TVA :** *« TVA non applicable, art. 293 B du CGI »*. *(En cas de dépassement ultérieur des seuils légaux, les tarifs et mentions de facturation seront actualisés.)*
- **Clients B2B établis dans un autre État membre de l'UE :** sous réserve de fourniture d'un numéro de TVA intracommunautaire valide vérifié sur la base VIES, la facture est établie hors taxe avec la mention *« Autoliquidation — article 196 de la directive 2006/112/CE »*.
- **Moyens de paiement acceptés (0 € de frais fixe côté Vendeur) :**
  1. **Stripe Payment Links** (paiement sécurisé par carte bancaire) ;
  2. **Virement SEPA direct** sur facture B2B émise avant exécution (coordonnées IBAN communiquées uniquement sur la facture).
- **Exigibilité et retards (B2B) :** le paiement est intégralement exigible avant livraison. Tout retard de paiement sur facture différée entraîne de plein droit des pénalités égales à 3 fois le taux d'intérêt légal ainsi qu'une indemnité forfaitaire de recouvrement de **40 €** (art. L441-10 du Code de commerce).

#### Article 4 — Livraison, facturation et licence d'utilisation
- **`Pack Pro` (`29 €`) :** mise à disposition par lien de téléchargement envoyé à l'adresse e-mail professionnelle indiquée lors de la commande, accompagnée de la facture conforme.
- **`Audit Express` (`149 €`) :** livraison par e-mail du rapport écrit priorisé sous **48 à 72 heures ouvrées** après encaissement et réception complète des éléments (URL du site + 1 à 2 modèles de factures). Le suivi écrit de 7 jours court à compter de l'envoi du rapport.
- **Droits d'utilisation :** sauf licence **MIT** expressément attachée aux composants open-core, l'achat du `Pack Pro` confère au Client un droit d'utilisation interne, personnel, non exclusif et non transférable (`[Champ opérateur obligatoire : préciser la portée exacte, ex. usage interne pour l'entité cliente, revente brute interdite]`).

#### Article 5 — Absence de droit de rétractation en B2B
Les présentes CGV étant réservées aux professionnels agissant dans le cadre de leur activité principale (B2B strict), le droit de rétractation prévu par le Code de la consommation n'est **pas applicable** (sous réserve des contrats hors établissement répondant strictement aux conditions cumulatives de l'article L221-3 du Code de la consommation).

#### Article 6 — Garanties, limitation de responsabilité et force majeure
- Le Vendeur est tenu d'une **obligation de moyens**. Il ne garantit ni l'adéquation des résultats à un cas juridique ou fiscal particulier, ni l'actualité permanente en cas de modification législative postérieure à la date indiquée dans le rulebook (`lastVerifiedDate`).
- **Limitation de responsabilité :** sauf dol, faute lourde ou dommages corporels, la responsabilité totale et cumulée du Vendeur est expressément plafonnée au **montant effectivement payé par le Client au titre de la commande litigieuse** au cours des 12 derniers mois. Les dommages indirects (perte de chiffre d'affaires, perte de chance, pénalités administratives ou fiscales liées à l'absence de validation par un professionnel habilité, préjudice d'image) sont exclus.
- **Force majeure :** aucune partie n'est responsable d'un retard ou d'une inexécution résultant d'un événement de force majeure (art. 1218 du Code civil).

#### Article 7 — Données personnelles
Le traitement des données personnelles du Client est régi par la **Politique de confidentialité** accessible à l'adresse `[Champ opérateur obligatoire : URL publique exacte de la page Confidentialité]`.

#### Article 8 — Droit applicable et juridiction compétente
Les présentes CGV sont soumises au **droit français**. À défaut de résolution amiable dans un délai de 30 jours suivant une réclamation écrite adressée à `[Champ opérateur obligatoire : adresse email dédiée]`, tout litige relève de la compétence exclusive du **Tribunal de commerce de `[Champ opérateur obligatoire : ville du siège / domicile professionnel du Vendeur]`**, sous réserve des règles impératives d'ordre public.

---

### Encadré Optionnel — Clauses B2C à activer **UNIQUEMENT** si sortie du B2B strict

> [!WARNING]
> **Ne publiez PAS cet encadré en l'état.** Avant d'accepter un seul client particulier (B2C) : (1) adhérez à un médiateur agréé par la CECMC (~50–120 €/an), (2) remplacez **toutes** les balises ci-dessous, (3) intégrez la case active **non pré-cochée** au checkout, (4) faites relire l'ensemble par un avocat.

- **Médiation de la consommation (art. L612-1 et L616-1 du Code de la consommation) :** après réclamation écrite préalable adressée à `[Champ opérateur obligatoire : adresse email dédiée]`, le Client consommateur peut saisir **gratuitement** le médiateur suivant :
  - **Nom du médiateur agréé CECMC :** `[Champ opérateur obligatoire : nom exact du médiateur souscrit avant 1re vente B2C]`
  - **Adresse postale :** `[Champ opérateur obligatoire : adresse postale du médiateur]`
  - **Site web de saisine :** `[Champ opérateur obligatoire : URL HTTPS officielle de saisine du médiateur]`
  *(Rappel réglementaire : l'ancienne plateforme européenne RLL / ODR est **définitivement fermée depuis le 20 juillet 2025** par le Règlement (UE) 2024/3228 — **ne jamais ajouter de lien vers cet ancien portail**.)*
- **Droit de rétractation B2C (art. L221-28, 13° et 1° C. conso) :** délai légal de **14 jours**, exclu pour :
  - les contenus numériques sans support matériel (`Pack Pro`) dont l'exécution commence après accord préalable exprès et renonciation expresse (case **active, NON pré-cochée** + e-mail de confirmation sur support durable art. L221-13) ;
  - les prestations de services (`Audit Express`) pleinement exécutées avant la fin des 14 jours avec accord et renonciation exprès.
- **Garanties légales d'ordre public B2C :** la garantie légale de conformité des contenus et services numériques (art. L224-25-1 et s. C. conso) et la garantie des vices cachés demeurent intégralement applicables.
- **Juridiction B2C :** application de l'article R631-3 du Code de la consommation (le consommateur peut saisir le tribunal de son domicile).

---

## 4. Checklist de mise en ligne avant le 1er encaissement (Humain)

- [ ] Remplacer **100 %** des balises **`[Champ opérateur obligatoire : ...]`** dans les 3 documents ci-dessus et supprimer les options non retenues (ex. hébergeur non utilisé, encadré B2C si lancement B2B strict).
- [ ] Vérifier votre déploiement **0 €** (`*.pages.dev` recommandé pour supporter `public/_headers` et `style-src 'self'`, aucun achat de domaine requis avant le 1er euro encaissé).
- [ ] Vérifier votre **code APE**, votre taux **URSSAF + CFP 2026** exact (**`25,8 %`** BNC SSI vs **`21,3–21,5 %`** BIC services vs **`12,4 %`** BIC vente) et votre éligibilité à la franchise en base de TVA (**`art. 293 B du CGI`**).
- [ ] Vérifier la présence effective d'une **Plateforme Agréée (PA)** pour la **réception** de vos propres factures fournisseurs (obligatoire depuis le 01/09/2026) et anticiper les coûts éventuels d'émission/e-reporting (01/09/2027 — gratuité pérenne non garantie).
- [ ] Confirmer le périmètre commercial **B2B strict** (SIRET requis) — ou souscrire un médiateur agréé CECMC **avant** toute 1re vente B2C.
- [ ] Vérifier qu'aucun lien vers l'ancienne plateforme européenne RLL / ODR (fermée le 20/07/2025) ni aucune mention `TTC` contradictoire en franchise n'apparaît sur le site ou les factures.
- [ ] Vérifier la configuration **Stripe Payment Links** / **virement SEPA** (0 € d'abonnement fixe) et confirmer qu'aucun secret ni donnée personnelle sensible n'est présent dans le dépôt Git.
- [ ] Faire relire les textes finaux par un avocat ou un conseil juridique habilité (notamment en cas de ventes régulières d'Audits Express).
