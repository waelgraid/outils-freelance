export const articles: Record<string, {
  title: string
  description: string
  tag: string
  date: string
  updatedAt?: string
  readTime: string
  content: string
}> = {
  'mention-tva-non-applicable-2027': {
    title: 'TVA non applicable : la nouvelle mention 2027 (art. L. 233-3 du CIBS)',
    description: 'Au 1er janvier 2027, la mention « TVA non applicable, art. 293 B du CGI » devient « TVA non applicable, art. L. 233-3 du CIBS ». Ce qui change, ce qui ne change pas, et jusqu\'à quand l\'ancienne mention est admise.',
    tag: 'TVA',
    date: '2026-12-22',
    readTime: '4 min',
    content: `
## En bref

- **Avant le 1er janvier 2027** : « TVA non applicable, art. 293 B du CGI ».
- **À partir du 1er janvier 2027** : « TVA non applicable, art. L. 233-3 du CIBS ».
- **L'ancienne mention reste admise jusqu'au 30 juin 2028.** Vous n'avez pas à refaire vos anciennes factures, ni à changer vos modèles dans l'urgence.
- **Rien ne change sur le fond** : les seuils de franchise, le fait de facturer sans TVA, l'obligation de porter une mention.

## Pourquoi la mention change

Les règles de TVA quittent le code général des impôts (CGI) pour rejoindre le **code des impositions sur les biens et services (CIBS)**. Cette recodification se fait à droit constant : les règles sont les mêmes, seuls les numéros d'articles changent.

Elle a été décidée par une ordonnance du 17 décembre 2025, puis reportée au **1er janvier 2027** par l'ordonnance n° 2026-671 du 27 juillet 2026, pour ne pas tomber en même temps que la première échéance de la facturation électronique.

La franchise en base, qui figurait à l'article 293 B du CGI, se trouve désormais à l'**article L. 233-3 du CIBS**.

## Quelle mention écrire, et quand

| Date de la facture | Mention conseillée | Ancienne mention |
|---|---|---|
| Jusqu'au 31 décembre 2026 | TVA non applicable, art. 293 B du CGI | — |
| Du 1er janvier 2027 au 30 juin 2028 | TVA non applicable, art. L. 233-3 du CIBS | Encore admise |
| À partir du 1er juillet 2028 | TVA non applicable, art. L. 233-3 du CIBS | Plus admise |

Ce qui compte, c'est la **date d'émission** de la facture. Une facture émise le 30 décembre 2026 garde l'ancienne mention, même si elle est payée en janvier.

## Ce qu'il faut faire concrètement

1. **Mettre à jour votre modèle de facture** au moment qui vous arrange, avant le 30 juin 2028. Le plus simple est de le faire début janvier, en même temps que la nouvelle numérotation annuelle si vous en utilisez une.
2. **Vérifier votre logiciel de facturation.** La plupart des éditeurs mettent la mention à jour eux-mêmes, mais certains la laissent en texte libre dans les paramètres : contrôlez une facture de test.
3. **Ne pas modifier les factures déjà émises.** Une facture émise avec la mention en vigueur à sa date reste valable.

Si vous utilisez notre [générateur de situation de travaux](/blog/facture-situation-travaux), il choisit automatiquement la bonne mention selon la date d'émission que vous indiquez.

## Ce qui ne change pas

**Les seuils de franchise.** Ils restent fixés à 37 500 € de chiffre d'affaires pour les prestations de services (seuil majoré de 41 250 €) et à 85 000 € pour la vente de marchandises (seuil majoré de 93 500 €). Le projet de seuil unique à 25 000 € a été abandonné en 2025.

**L'obligation de porter une mention.** Sans mention de franchise, la facture est incomplète, et chaque mention manquante peut être sanctionnée par une amende de 15 €.

**Le principe.** En franchise, vous ne facturez pas de TVA et vous ne récupérez pas celle de vos achats.

Le détail des seuils et des règles de dépassement est dans notre guide [TVA et auto-entrepreneur](/blog/tva-auto-entrepreneur).

## Les autres références qui changent

La recodification concerne toute la TVA. Deux cas fréquents chez les indépendants :

- **Autoliquidation en sous-traitance BTP** : la règle passe de l'article 283, 2 nonies du CGI à l'**article L. 231-38 du CIBS**. Seul le mot « Autoliquidation » est exigé sur la facture ; la référence d'article est facultative. Voir [l'autoliquidation en sous-traitance](/blog/autoliquidation-tva-sous-traitance-btp).
- **Taux réduits des travaux, exonérations, prestations à l'étranger** : les articles du CGI cités dans de nombreux modèles sont eux aussi renumérotés. Les anciennes références restent admises jusqu'au 30 juin 2028, ce qui laisse le temps de mettre à jour vos documents.

## Questions fréquentes

**Dois-je refaire mes factures de 2026 ?**
Non. Elles ont été émises avec la mention en vigueur à leur date.

**Puis-je continuer avec « art. 293 B du CGI » en 2027 ?**
Oui, jusqu'au 30 juin 2028. Passer à la nouvelle mention dès janvier évite simplement d'avoir à y repenser plus tard.

**Faut-il écrire « article » ou « art. » ?**
Les deux sont acceptés. L'important est que la référence soit exacte.

**Les autres mentions obligatoires changent-elles ?**
Non. La liste complète est dans notre article sur les [mentions obligatoires d'une facture](/blog/mentions-obligatoires-facture-auto-entrepreneur).
`,
  },
  'auto-entrepreneur-ce-qui-change-2027': {
    title: 'Auto-entrepreneur : ce qui change au 1er janvier 2027',
    description: 'Nouvelle mention TVA, fin du régime simplifié de TVA, prélèvement des cotisations par les plateformes, nouveau code APE, plafond de la Sécurité sociale : ce qui change pour les auto-entrepreneurs en 2027, et ce qui ne change pas.',
    tag: 'Administratif',
    date: '2026-12-22',
    readTime: '6 min',
    content: `
## En bref

Pour la plupart des auto-entrepreneurs, 2027 ne change ni les taux de cotisations, ni les plafonds de chiffre d'affaires, ni les seuils de TVA. Les nouveautés portent surtout sur la paperasse : une mention de facture, un code d'activité, la façon dont certains paient leurs cotisations ou leur TVA.

| Ce qui change au 1er janvier 2027 | Qui est concerné |
|---|---|
| Nouvelle mention de franchise de TVA | Tous les auto-entrepreneurs en franchise |
| Fin du régime simplifié de TVA | Ceux qui facturent la TVA |
| Prélèvement des cotisations par les plateformes | Ceux qui trouvent leurs clients via une plateforme |
| Nouveau code APE (NAF 2025) | Toutes les entreprises |
| Plafond de la Sécurité sociale à 48 900 € | Calcul des indemnités journalières et de l'ACRE |

## 1. La mention de franchise de TVA change

Les règles de TVA sont transférées du code général des impôts vers le code des impositions sur les biens et services (CIBS). La mention à porter sur vos factures devient :

> TVA non applicable, art. L. 233-3 du CIBS

L'ancienne mention « art. 293 B du CGI » reste admise jusqu'au 30 juin 2028 : pas d'urgence, mais autant mettre votre modèle à jour en janvier. Tout le détail dans notre article sur [la nouvelle mention TVA](/blog/mention-tva-non-applicable-2027).

## 2. Le régime simplifié de TVA disparaît

Si vous facturez la TVA (parce que vous avez dépassé les seuils de franchise ou que vous y avez renoncé), vous releviez probablement du régime simplifié : deux acomptes dans l'année et une déclaration annuelle CA12.

À partir du 1er janvier 2027, ce régime est supprimé. Vous passez automatiquement au **régime réel normal**, avec une **déclaration CA3** :

- **mensuelle** en principe ;
- **trimestrielle** si la TVA due sur l'année reste inférieure à 4 000 €.

Pour un exercice calé sur l'année civile, la première CA3 porte sur janvier ou sur le premier trimestre 2027. Votre dernière CA12, celle de 2026, reste à déposer au printemps.

Si vous êtes en franchise en base, rien ne change pour vous : vous ne déposez pas de déclaration de TVA.

## 3. Les plateformes prélèvent vos cotisations

Si vous trouvez vos clients via une plateforme numérique (livraison, VTC, services à domicile, certaines places de marché), celle-ci va désormais **calculer et prélever vos cotisations sociales** sur le chiffre d'affaires réalisé par son intermédiaire, puis les reverser à l'Urssaf. Vous recevez votre chiffre d'affaires net de cotisations.

Quelques plateformes volontaires appliquent déjà ce dispositif depuis le 1er octobre 2026. Il est prévu pour toutes les plateformes concernées à partir du 1er janvier 2027, l'Urssaf informant les micro-entrepreneurs du calendrier de chaque plateforme.

Trois points à retenir :

- **les taux ne changent pas** : ce sont les taux habituels de la micro-entreprise ;
- **le chiffre d'affaires réalisé hors plateforme** (clients en direct) reste à déclarer vous-même ;
- vérifiez sur votre espace Urssaf que vous ne déclarez pas deux fois le même chiffre d'affaires.

## 4. Votre code APE change

Au 1er janvier 2027, une nouvelle nomenclature d'activités (NAF 2025) entre en vigueur et l'Insee attribue un nouveau code APE à toutes les entreprises, micro-entrepreneurs compris. Ce nouveau code est déterminé à partir de votre code actuel, et vous n'avez aucune démarche à faire.

Le code APE ne crée en lui-même ni droit ni obligation, mais il est utilisé par certains assureurs, banques ou organismes d'aide. Vous pouvez consulter votre futur code sur sirene.gouv.fr et en demander la rectification s'il ne correspond pas à votre activité.

## 5. Le plafond de la Sécurité sociale augmente

Le plafond annuel de la Sécurité sociale passe de 48 060 € à **48 900 €** en 2027. Pour un auto-entrepreneur, il sert surtout à calculer :

- l'**indemnité journalière maladie** maximale, qui passe à environ **66,99 € bruts par jour** (1/730e du plafond) ;
- le seuil sous lequel aucune indemnité n'est versée, environ **4 890 €** de revenu annuel moyen ;
- les plafonds de revenus de l'ACRE pour les indépendants au régime réel.

## 6. À venir en septembre 2027 : l'émission des factures électroniques

Depuis le 1er septembre 2026, toutes les entreprises doivent pouvoir recevoir des factures électroniques. À partir du **1er septembre 2027**, les micro-entreprises devront aussi **émettre** leurs factures à destination de clients professionnels sous forme électronique, via une plateforme agréée. Mieux vaut choisir un logiciel compatible dès maintenant : voir [la facturation électronique pour les auto-entrepreneurs](/blog/facturation-electronique-auto-entrepreneur).

## Ce qui ne change pas en 2027

- **Les taux de cotisations** : 12,3 % pour la vente, 21,2 % pour les prestations de services BIC, 25,6 % pour les libéraux non réglementés, 23,2 % pour les libéraux CIPAV.
- **Les plafonds de chiffre d'affaires** : 83 600 € pour les services et 203 100 € pour la vente, fixés pour 2026, 2027 et 2028.
- **Les seuils de franchise de TVA** : 37 500 € pour les services et 85 000 € pour la vente.
- **L'ACRE** : depuis le 1er juillet 2026, elle réduit les cotisations de 25 % pendant 12 mois, sur demande dans les 60 jours suivant le début d'activité. Voir [l'ACRE en détail](/blog/acre-auto-entrepreneur).

Pour estimer vos cotisations 2027, utilisez notre [calculateur URSSAF](/calculateur-urssaf).

## Votre check-list de janvier

1. Mettre à jour la mention TVA de votre modèle de facture.
2. Si vous facturez la TVA : repérer la date de votre première CA3.
3. Si vous travaillez via une plateforme : vérifier comment sont prélevées vos cotisations.
4. Consulter votre nouveau code APE sur sirene.gouv.fr.
5. Vérifier que votre logiciel de facturation sera prêt pour l'émission électronique de septembre.
`,
  },
  'devenir-auto-entrepreneur': {
    title: 'Comment devenir auto-entrepreneur en 2027 : le guide complet',
    description: 'Toutes les étapes pour créer votre micro-entreprise en 2027, des démarches administratives à la gestion quotidienne.',
    tag: 'Guide complet',
    date: '2026-04-15',
    readTime: '5 min',
    content: `
## Qu'est-ce que le statut d'auto-entrepreneur ?

Le statut d'auto-entrepreneur (officiellement appelé micro-entrepreneur depuis 2014) est un régime simplifié de création et gestion d'entreprise individuelle. Il permet à toute personne de lancer une activité indépendante avec un minimum de formalités administratives et une fiscalité allégée.

En 2026, on compte plus de **4,3 millions d'auto-entrepreneurs en France**, un chiffre en constante progression. Ce succès s'explique par la simplicité du régime, adapté aussi bien aux activités complémentaires qu'aux projets professionnels à temps plein.

## Les conditions pour devenir auto-entrepreneur

Avant de vous lancer, vérifiez que vous remplissez les conditions suivantes :

**Conditions de base :**
- Être majeur (ou mineur émancipé)
- Résider en France
- Ne pas être fonctionnaire (avec certaines exceptions)
- Ne pas avoir d'activité incompatible (expert-comptable, avocat, médecin…)

**Les activités autorisées :**
La quasi-totalité des activités commerciales, artisanales et libérales peut être exercée sous le régime micro-entrepreneur. Quelques exceptions subsistent pour les professions réglementées.

## Les plafonds de chiffre d'affaires en 2027

Le régime micro-entrepreneur est soumis à des plafonds de chiffre d'affaires annuel :

- **Vente de marchandises, objets, fournitures :** 203 100 €
- **Prestations de services BIC :** 83 600 €
- **Prestations de services BNC (professions libérales) :** 83 600 €

En dessous de 37 500 € pour les services (ou 85 000 € pour le commerce), vous bénéficiez de la franchise de TVA : vous ne facturez pas la TVA à vos clients.

## Les étapes pour créer votre micro-entreprise

### Étape 1 : Définir votre activité

Avant tout, précisez le code APE/NAF de votre activité. Ce code détermine votre régime social et les cotisations applicables. En cas de doute, consultez la liste des codes sur le site de l'INSEE.

### Étape 2 : Déclarer votre activité sur le Guichet unique

Depuis 2023, toutes les créations d'entreprise se font via le **Guichet unique de l'INPI** (inpi.fr). La procédure est entièrement en ligne et gratuite. Vous aurez besoin de :

- Une pièce d'identité
- Un justificatif de domicile
- Votre numéro de sécurité sociale

La création est généralement validée en 24 à 48 heures. Vous recevrez votre **numéro SIRET** par email.

### Étape 3 : Ouvrir un compte bancaire dédié

Bien que non obligatoire en dessous de 10 000 € de CA annuel, un compte séparé est fortement recommandé. **Shine** (offre gratuite, puis dès 9 € HT/mois) permet d'ouvrir un compte professionnel en 10 minutes, avec un IBAN français, facturation intégrée et catégorisation automatique des dépenses.

### Étape 4 : Choisir vos outils de gestion

Pour gérer vos factures, devis et déclarations, investissez dans un logiciel adapté dès le départ. Notre recommandation pour démarrer : **Abby** (version gratuite, puis dès 7,20 € HT/mois en annuel), qui combine facturation et déclarations dans une interface accessible aux débutants. Si votre activité est orientée services freelance, Freebe ou Indy peuvent mieux correspondre — [voir notre comparatif complet des logiciels de facturation](/comparatifs/logiciels-facturation).

### Étape 5 : Effectuer vos premières déclarations URSSAF

Une fois votre activité lancée, vous devez déclarer votre chiffre d'affaires à l'URSSAF chaque mois ou chaque trimestre (selon votre choix lors de l'inscription). Même si votre CA est nul, la déclaration est obligatoire.

## Les cotisations sociales en micro-entreprise

Les cotisations sociales en micro-entreprise sont calculées sur votre chiffre d'affaires, sans abattement :

- **Commerce / vente :** 12,3 %
- **Services BIC (artisans, prestataires) :** 21,2 %
- **Professions libérales non réglementées (SSI) :** 25,6 %
- **Professions libérales réglementées (CIPAV) :** 23,2 %

Ces taux incluent toutes vos couvertures sociales : maladie, retraite, allocations familiales…

## L'imposition sur le revenu

En régime micro, votre bénéfice imposable est calculé après un **abattement forfaitaire** sur votre CA :

- **71 %** pour la vente de marchandises
- **50 %** pour les services BIC
- **34 %** pour les services BNC

Vous pouvez également opter pour le **versement libératoire de l'impôt**, qui vous permet de payer votre impôt en même temps que vos cotisations sociales (à condition que votre revenu fiscal de référence soit en dessous d'un certain plafond).

## Les obligations comptables simplifiées

En micro-entreprise, la comptabilité est allégée :

- Tenir un **livre des recettes** chronologique
- Tenir un **registre des achats** (pour les commerçants)
- Conserver toutes vos factures et justificatifs pendant 5 ans
- Délivrer une **note** (et non une facture) pour les prestations inférieures à 25 € pour les particuliers

Tous les logiciels cités dans cet article gèrent automatiquement ces obligations.

## Les avantages et inconvénients du statut

### Les avantages
- **Simplicité administrative** : création rapide, comptabilité allégée
- **Charges proportionnelles** : vous ne payez des cotisations que si vous avez du CA
- **Cumul possible** : avec un emploi salarié, des études, la retraite
- **Protection sociale** : couverture maladie, retraite dès le premier euro

### Les inconvénients
- **Plafonds de CA** : limitant pour les activités à fort potentiel
- **Déduction des charges impossible** : vous êtes imposé sur votre CA, pas votre bénéfice réel
- **Crédibilité** : certaines grandes entreprises préfèrent travailler avec des sociétés (SASU, EURL)

## Conclusion

Devenir auto-entrepreneur en 2026 est plus simple que jamais. La démarche prend moins d'une heure en ligne, et les outils numériques disponibles permettent de gérer votre activité en totale autonomie. Commencez par créer votre compte sur le Guichet unique de l'INPI, puis équipez-vous d'un bon logiciel de gestion.

## Les erreurs à éviter quand on démarre

**Erreur n°1 : ne pas mettre de côté pour les cotisations.** Provisionnez chaque mois le montant de vos cotisations (entre 12,3% et 25,6% selon votre activité) sur un compte épargne séparé. Les déclarations trimestrielles font souvent l'effet d'une surprise douloureuse.

**Erreur n°2 : confondre CA et revenu.** Votre chiffre d'affaires n'est pas votre revenu. Après cotisations sociales, il reste généralement 70 à 85% de votre CA déclaré.

**Erreur n°3 : oublier la CFE.** La Contribution Foncière des Entreprises est due chaque décembre, sauf la première année. Comptez entre 200 et 600€ selon votre commune.

**Erreur n°4 : ne pas tenir son livre des recettes.** C'est une obligation légale. Un logiciel le fait automatiquement pour vous.

## Les outils indispensables pour démarrer

- **Logiciel de facturation** : [Abby](/outils/abby) (gratuit) ou [Indy](/outils/indy) (gratuit) pour les premiers mois
- **Banque pro** : [Qonto](/outils/qonto) ou [Shine](/outils/shine) — obligatoire si CA > 10 000€ pendant 2 ans
- **Calculateur** : [estimez vos cotisations URSSAF](/calculateur-urssaf) avant de fixer vos tarifs

→ [Guide complet : choisir son logiciel de facturation](/comparatifs/logiciels-facturation)
    `,
  },
  'plafond-micro-entreprise': {
    title: 'Plafonds micro-entreprise 2027 : 83 600 € et 203 100 €',
    description: 'Tout sur les plafonds de chiffre d\'affaires en micro-entreprise en 2027 : seuils TVA, dépassement et conséquences.',
    tag: 'Fiscalité',
    date: '2026-04-10',
    readTime: '5 min',
    content: `
## Les plafonds de la micro-entreprise en 2027

Le régime de la micro-entreprise est soumis à des plafonds de chiffre d'affaires annuel. Ces seuils ont été revalorisés au 1er janvier 2026 et sont fixés pour trois ans : ils restent identiques en 2027 et en 2028.

## Plafonds de chiffre d'affaires 2027

| Activité | Plafond CA 2027 |
|---|---|
| Vente de marchandises et fournitures | 203 100 € |
| Prestations de services BIC | 83 600 € |
| Activités libérales BNC | 83 600 € |
| Activités mixtes (vente + services) | 203 100 € (dont 83 600 € max services) |

Ces seuils sont réévalués tous les 3 ans par décret, indexés sur l'inflation.

## Plafonds de franchise en base de TVA 2027

En dessous de ces seuils, vous êtes en franchise de TVA (vous ne facturez pas la TVA) :

| Activité | Seuil franchise TVA | Seuil tolérance |
|---|---|---|
| Prestations de services | 37 500 € | 41 250 € |
| Ventes de marchandises | 85 000 € | 93 500 € |
| Avocats, auteurs, artistes | 47 700 € | 58 600 € |

**Important** : si vous dépassez le seuil de tolérance en cours d'année, vous devenez assujetti à la TVA dès le 1er jour du mois de dépassement.

## Que se passe-t-il si vous dépassez les plafonds ?

### Dépassement du plafond CA sur 2 années consécutives

Si votre CA dépasse le plafond sur **2 années civiles consécutives**, vous sortez automatiquement du régime micro-entrepreneur à partir du 1er janvier de l'année suivante. Vous basculez alors vers le régime réel (BIC ou BNC).

**Exemple** : CA 2024 = 95 000€ (dépassement) et CA 2025 = 90 000€ (dépassement) → sortie du régime micro au 1er janvier 2026.

En revanche, si vous dépassez **une seule fois** sur les 2 années, vous restez en micro.

### Dépassement sur une seule année

Aucune conséquence immédiate sur le régime. Vous restez micro-entrepreneur pour l'année suivante.

## Plafonds et TVA : attention aux seuils intermédiaires

Même en restant micro-entrepreneur, vous pouvez devenir assujetti à la TVA si vous dépassez les seuils de franchise. Dans ce cas :
- Vous facturez la TVA à vos clients
- Vous pouvez déduire la TVA sur vos achats
- Vous déposez des déclarations de TVA régulières

## Comment suivre son CA en temps réel ?

Pour éviter les mauvaises surprises, un logiciel de comptabilité est indispensable. **Abby** vous donne un tableau de bord de votre CA en temps réel avec une alerte quand vous approchez des seuils — dès sa version gratuite. [Voir notre comparatif des logiciels →](/comparatifs/logiciels-facturation)

## Que se passe-t-il si vous dépassez les plafonds ?

**Si vous dépassez le plafond CA pendant 2 années consécutives**, votre régime micro est automatiquement supprimé. Vous basculez vers le régime réel d'imposition à partir du 1er janvier de l'année suivante. Ce n'est pas une catastrophe — mais ça implique :

- Tenir une comptabilité complète (bilan, compte de résultat)
- Déduire les charges réelles (ce qui peut être avantageux)
- Potentiellement facturer la TVA (si dépassement des seuils TVA)
- L'obligation d'un expert-comptable pour la plupart des structures

Si un dépassement est inévitable, il vaut souvent mieux anticiper et créer une SASU ou EURL. Lire : [Micro-entreprise vs SASU : que choisir ?](/blog/micro-entreprise-vs-sasu)

## Les seuils de TVA : à ne pas confondre avec les plafonds CA

Beaucoup d'auto-entrepreneurs font la confusion. Il y a **deux niveaux de seuils différents** :

| Seuil | Services | Vente |
|---|---|---|
| Plafond régime micro | **83 600€** | **203 100€** |
| Franchise TVA (base) | **37 500€** | **85 000€** |
| Franchise TVA (tolérance) | **41 250€** | **93 500€** |

Vous pouvez très bien dépasser le seuil de franchise TVA (37 500€) sans quitter le régime micro — vous devrez juste collecter et reverser la TVA à l'administration. En revanche, si vous dépassez 83 600€ de CA en services **deux années de suite**, vous quittez le régime micro. Lire : [TVA et auto-entrepreneur : tout comprendre](/blog/tva-auto-entrepreneur)

## Astuces légales pour gérer l'approche des plafonds

**Décaler des encaissements :** Le CA est calculé sur les sommes encaissées, pas facturées. Si vous approchez du plafond en novembre, proposer un règlement en janvier est légal et repousse le CA à l'année suivante.

**Créer une deuxième structure :** Certains indépendants créent une SASU en parallèle de leur micro pour déborder le surplus de CA dans une structure distincte. C'est légal mais complexe — consultez un expert-comptable.

**Passer en SASU préventivement :** Si votre CA croît régulièrement et que vous approchez régulièrement les 60 000€, la SASU est souvent plus avantageuse dès 50 000€ de CA annuel.

## Comment suivre son plafond au quotidien ?

Les meilleurs logiciels affichent votre progression vers les plafonds en temps réel :

- **Abby** : tableau de bord CA avec jauge de progression et alertes automatiques
- **Indy** : connexion bancaire + détection des encaissements en temps réel
- **Freebe** : suivi par mission avec CA cumulé visible à tout moment

→ [Comparer les logiciels de facturation](/comparatifs/logiciels-facturation)
→ [Calculateur de cotisations et charges 2027](/calculateur-urssaf)
`,
  },
  'meilleur-logiciel-facturation-freelance': {
    title: 'Meilleur logiciel de facturation freelance 2027 — Comparatif et avis',
    description: 'Quel logiciel de facturation choisir en 2027 ? Comparatif complet Abby, Freebe, Indy : fonctionnalités, tarifs et verdict pour freelances et auto-entrepreneurs.',
    tag: 'Comparatif',
    date: '2026-04-05',
    readTime: '5 min',
    content: `
## Pourquoi un logiciel de facturation est indispensable pour un freelance ?

Quand on démarre son activité, la tentation est grande de créer ses factures sur Word ou Excel. C'est une erreur fréquente qui peut coûter cher :

- **Risque de non-conformité** : une facture mal rédigée peut entraîner des redressements fiscaux
- **Perte de temps** : créer et suivre ses factures manuellement prend plusieurs heures par mois
- **Oubli de relances** : les impayés sont l'un des principaux fléaux des freelances
- **Difficulté à déclarer** : sans outil, calculer son CA déclarable à l'URSSAF est fastidieux

Un bon logiciel résout tous ces problèmes pour moins de 15€/mois. Le ROI est immédiat.

## Notre recommandation : Abby

Avec une note de 4,8/5 selon notre grille, à égalité avec Indy, **Abby** est l'un des deux logiciels de facturation les mieux notés de notre comparatif pour les auto-entrepreneurs. Sa version gratuite inclut les devis et factures illimités et la facturation électronique ; la déclaration URSSAF directe relève de la formule Start, dès 7,20 € HT/mois en annuel.

**Ce qu'Abby fait particulièrement bien :**
- Interface ultra-guidée, idéale pour démarrer sans formation
- Paiement en ligne intégré (vos clients paient en un clic)
- Gestion complète de A à Z : devis → facture → comptabilité → déclaration
- Support client très réactif

**Une exception notable :** si votre activité est centrée sur des missions en régie avec suivi du temps (développeurs, consultants, graphistes), **Freebe** est taillé pour ça avec son module de suivi du temps et de gestion des missions. [Voir notre comparatif Freebe vs Abby →](/comparatifs/freebe-vs-abby)

Pour comparer tous les outils en détail selon votre profil : [voir le comparatif complet →](/comparatifs/logiciels-facturation)

## Comment choisir selon votre profil

**Vous êtes auto-entrepreneur qui débute ?**
→ Abby est le choix le plus simple et le plus complet.

**Vous êtes freelance avec des missions longues et du suivi de temps ?**
→ Freebe est plus adapté à votre façon de travailler.

**Vous voulez automatiser votre comptabilité gratuitement ?**
→ Indy propose une version gratuite très complète avec connexion bancaire.

## Les fonctionnalités indispensables d'un bon logiciel

Quel que soit l'outil choisi, assurez-vous qu'il propose au minimum :

1. **Devis et factures conformes** : mentions légales obligatoires automatiques
2. **Numérotation automatique** : indispensable pour la conformité légale
3. **Suivi des paiements** : savoir quelles factures sont payées, en attente ou en retard
4. **Export pour l'expert-comptable** : au format comptable standard
5. **Calcul du CA déclarable** : pour simplifier vos déclarations URSSAF
6. **Application mobile** : pour créer une facture depuis n'importe où

## La facturation électronique obligatoire en 2027

Depuis le 1er septembre 2026, toutes les entreprises assujetties à la TVA, micro-entreprises comprises, doivent pouvoir **recevoir** des factures électroniques. L'obligation d'**émettre** des factures électroniques à destination des clients professionnels s'appliquera aux micro-entreprises et aux TPE à partir du **1er septembre 2027**.

Avant de choisir un logiciel, vérifiez qu'il est lui-même plateforme agréée ou qu'il est connecté à une plateforme agréée. C'est une bonne raison de passer à un outil dédié dès maintenant, plutôt que de migrer dans l'urgence à l'été 2027. Lire : [Facturation électronique : ce qui change pour les auto-entrepreneurs](/blog/facturation-electronique-auto-entrepreneur)

## Comparatif détaillé des meilleurs logiciels 2027

| Logiciel | Prix | Idéal pour | Gratuit |
|---|---|---|---|
| **Abby** | Gratuit / dès 7,20 € HT | Artisans, devis, BTP | ✅ Oui |
| **Indy** | Gratuit / dès 9 € HT | Libéraux BNC, automatisation | ✅ Oui |
| **Freebe** | 15 € TTC/mois | Consultants, suivi temps | ❌ Non |
| **Pennylane** | Gratuit (micro) / dès 7 € HT | SASU, fort CA, expert-comptable | ✅ Oui (micro) |

## Ce qu'un bon logiciel de facturation doit faire

Au minimum, un logiciel de facturation doit :

**1. Générer des factures conformes** : mentions légales obligatoires (SIRET, TVA, numéro de facture, conditions de paiement), format PDF lisible, numérotation automatique et séquentielle.

**2. Intégrer les déclarations URSSAF** : le meilleur d'entre eux (Indy, Abby) vous permettent de déclarer votre CA directement depuis l'interface, sans ressaisir les montants.

**3. Gérer les devis** : un devis transformé en facture en un clic, sans ressaisie. Crucial pour les artisans et consultants.

**4. Suivi des paiements et relances** : savoir en temps réel quelles factures sont payées, en attente ou en retard. Les relances automatiques économisent des heures chaque mois.

**5. Connexion bancaire** : synchronisation avec votre compte pro pour rapprocher automatiquement les paiements reçus avec vos factures émises.

## Comment choisir selon votre profil

**Vous êtes artisan ou BTP ?**
→ **Abby** est le plus adapté : devis avec situations de travaux, retenue de garantie, conformité décennale. La version gratuite couvre 90% des besoins d'un artisan débutant.

**Vous êtes consultant, coach, rédacteur, graphiste ?**
→ **Indy** (si vous êtes en BNC/libéral) ou **Freebe** (si vous trackez votre temps par mission). Les deux gèrent parfaitement les prestations intellectuelles.

**Vous êtes développeur freelance ou profil technique ?**
→ **Freebe** pour le suivi de missions complexes, ou **Abby** pour la simplicité. Si vous êtes en SASU, **Pennylane** est la référence.

**Vous avez un expert-comptable ?**
→ **Pennylane** est conçu pour la collaboration expert-comptable : votre comptable accède en temps réel à vos données, ce qui réduit ses honoraires.

## Notre verdict

Pour 80% des auto-entrepreneurs, la version gratuite d'**Abby** ou d'**Indy** est amplement suffisante pour les 2-3 premières années. Passez en payant quand la connexion bancaire automatique et les fonctionnalités avancées commencent à vous manquer — généralement autour de 25 000-30 000€ de CA annuel.

→ [Avis complet Abby 2027](/outils/abby)
→ [Avis complet Indy 2027](/outils/indy)
→ [Voir tous les comparatifs](/comparatifs/logiciels-facturation)
    `,
  },
  'declaration-urssaf-auto-entrepreneur': {
    title: 'Déclaration URSSAF auto-entrepreneur 2027 : guide complet',
    description: 'Comment effectuer sa déclaration URSSAF en tant qu\'auto-entrepreneur ? Délais, montants et outils pour simplifier vos déclarations.',
    tag: 'Administratif',
    date: '2026-04-01',
    readTime: '4 min',
    content: `
## L'obligation de déclaration URSSAF pour les auto-entrepreneurs

En tant qu'auto-entrepreneur, vous devez déclarer votre **chiffre d'affaires** à l'URSSAF de façon régulière, même si ce CA est nul. Cette déclaration sert de base au calcul de vos cotisations sociales.

## Mensuel ou trimestriel : quelle périodicité choisir ?

Lors de votre inscription, vous choisissez entre deux options :

### Déclaration mensuelle
- **Avantage** : paiement étalé, meilleure gestion de trésorerie
- **Inconvénient** : déclaration à effectuer chaque mois
- **Recommandé si** : votre CA est régulier et élevé

### Déclaration trimestrielle
- **Avantage** : moins de démarches administratives
- **Inconvénient** : paiement plus important en une fois
- **Recommandé si** : votre CA est faible ou irrégulier

## Les délais de déclaration 2027

### Déclarations mensuelles
- Janvier : avant le 31 janvier
- Février : avant le 28/29 février
- Et ainsi de suite…

### Déclarations trimestrielles
- T1 (janv-mars) : avant le 30 avril
- T2 (avr-juin) : avant le 31 juillet
- T3 (juil-sept) : avant le 31 octobre
- T4 (oct-déc) : avant le 31 janvier N+1

## Comment déclarer votre CA ?

La déclaration se fait en ligne sur **autoentrepreneur.urssaf.fr**. Vous saisissez simplement votre chiffre d'affaires de la période. Le site calcule automatiquement le montant de vos cotisations.

**Abby** intègre une fonctionnalité de suivi qui vous prépare automatiquement le montant à déclarer, en agrégeant toutes vos factures de la période — et vous envoie une notification à chaque échéance.

## Les taux de cotisations 2027

| Activité | Taux |
|---|---|
| Vente de marchandises | 12,3 % |
| Services artisanaux/commerciaux (BIC) | 21,2 % |
| Libéraux non réglementés BNC (SSI) | 25,6 % |
| Professions libérales CIPAV | 23,2 % |

## Le calendrier des déclarations 2027

En tant qu'auto-entrepreneur, vous pouvez choisir entre deux rythmes de déclaration :

**Déclaration mensuelle** : vous déclarez chaque mois le CA encaissé le mois précédent. Idéal si vous avez un flux de revenus régulier.

**Déclaration trimestrielle** : vous déclarez en avril, juillet, octobre et janvier. Plus pratique si vos revenus sont irréguliers.

Le choix se fait à la création de votre auto-entreprise. Vous pouvez modifier ce choix une fois par an.

## Comment effectuer sa déclaration

1. Connectez-vous sur **autoentrepreneur.urssaf.fr**
2. Saisissez votre chiffre d'affaires encaissé sur la période
3. Le montant des cotisations est calculé automatiquement
4. Payez par prélèvement automatique ou virement

Si votre CA est nul sur une période, vous devez quand même déclarer "0". Ne pas déclarer est passible d'une pénalité forfaitaire de 58€.

## Les taux de cotisations 2027

- Vente de marchandises : **12,3%** du CA
- Prestations de services BIC (artisans, services commerciaux) : **21,2%** du CA
- Professions libérales non réglementées BNC (consultant, développeur, graphiste) : **25,6%** du CA
- Professions libérales non réglementées (SSI) : **25,6%** du CA
- Professions libérales réglementées (CIPAV) : **23,2%** du CA

## Les logiciels qui automatisent vos déclarations

**Abby** permet de télédéclarer directement votre CA à l'URSSAF depuis l'application. Vous recevez une notification à chaque échéance — fini les oublis. La version gratuite d'**Indy** propose également cette fonctionnalité si vous privilégiez un outil 100% gratuit.

→ [Comparer tous les logiciels de facturation](/comparatifs/logiciels-facturation)
`,
  },
  'cotisations-sociales-freelance': {
    title: 'Cotisations sociales freelance 2027 : taux et calcul',
    description: 'Comprendre le calcul des cotisations sociales en micro-entreprise et les taux applicables en 2027.',
    tag: 'Fiscalité',
    date: '2026-03-25',
    readTime: '4 min',
    content: `
## Les cotisations sociales du freelance en 2027

En tant que freelance ou auto-entrepreneur, vous êtes affilié au régime général de la Sécurité sociale depuis 2018 (fusion RSI). Vos cotisations sociales sont calculées sur votre chiffre d'affaires — pas sur votre bénéfice.

## Taux de cotisations par activité en 2027

Voici les taux applicables selon votre type d'activité :

| Activité | Taux de cotisations |
|---|---|
| Vente de marchandises (BIC achat-revente) | 12,3 % |
| Prestations de services BIC | 21,2 % |
| Professions libérales non régl. (SSI) | 25,6 % |
| Professions libérales CIPAV | 23,2 % |

Ces taux incluent l'ensemble des cotisations : maladie-maternité, retraite de base, retraite complémentaire, invalidité-décès, allocations familiales et CSG/CRDS.

## Quand payer ses cotisations URSSAF ?

Vous choisissez la fréquence lors de votre création :

- **Mensuel** : vous déclarez et payez chaque mois avant le 31
- **Trimestriel** : vous déclarez et payez 4 fois par an (30 avril, 31 juillet, 31 octobre, 31 janvier)

Conseil : choisissez la périodicité trimestrielle si vous démarrez, vous pouvez demander à passer en mensuel à tout moment.

## Comment calculer ses cotisations ?

La formule est simple : **CA encaissé × taux de cotisations = montant à payer**

**Exemple** : Un consultant freelance (BNC, SSI) avec 3 000€ de CA en mars paiera : 3 000 × 25,6% = **768€** de cotisations.

## Les exonérations possibles

**ACRE (Aide à la Création ou Reprise d'Entreprise)** : si vous êtes éligible, vous bénéficiez d'une exonération partielle de cotisations pendant les 12 premiers mois. Pour une création depuis le 1er juillet 2026, l'exonération est de 25 % (création antérieure : 50 %). La demande doit être faite auprès de l'Urssaf dans les 60 jours suivant le début d'activité.

**LODEOM** pour les DOM-TOM : des taux réduits s'appliquent dans les départements d'outre-mer.

## Cotisations et protection sociale

En cotisant, vous ouvrez des droits à :
- **Maladie** : remboursements de soins comme un salarié
- **Retraite** : accumulation de trimestres et de points retraite
- **Maternité/paternité** : indemnités journalières (sous conditions de CA minimum)

**Point important** : en tant qu'auto-entrepreneur, vous n'avez pas de couverture chômage. En cas d'arrêt d'activité, vous n'avez pas droit aux allocations chômage.

## Outils pour simplifier ses déclarations

Déclarer manuellement sur autoentrepreneur.urssaf.fr prend quelques minutes. Mais si vous voulez automatiser complètement le calcul et la préparation de vos déclarations, **Abby** fait le travail à votre place en se basant sur vos encaissements.

## Conseils pratiques pour gérer ses cotisations

**Mettez de l'argent de côté immédiatement.** Dès que vous encaissez un paiement, provisionnez le montant des cotisations (21,2% pour les BIC, 25,6% pour les libéraux). Un compte épargne dédié évite les mauvaises surprises le jour de la déclaration.

**Utilisez le simulateur URSSAF.** Le site autoentrepreneur.urssaf.fr propose un simulateur gratuit pour calculer exactement vos cotisations avant de les déclarer.

## Automatiser le suivi de ses cotisations

La façon la plus simple de ne jamais rater une déclaration : un logiciel qui calcule automatiquement le montant dû et vous rappelle les échéances.

- **Abby** et **Indy** intègrent les taux officiels en vigueur et génèrent vos déclarations en quelques clics
- Connexion bancaire pour détecter automatiquement votre CA encaissé
- Alertes avant chaque date limite (mensuelle ou trimestrielle)

→ [Comparer les logiciels de facturation et comptabilité](/comparatifs/logiciels-facturation)
→ [Calculer mes cotisations en 30 secondes](/calculateur-urssaf)
`,
  },
  'compte-pro-auto-entrepreneur-obligatoire': {
    title: 'Compte pro auto-entrepreneur : obligatoire ou pas en 2027 ?',
    description: 'Le compte bancaire professionnel est-il obligatoire pour un auto-entrepreneur ? La réponse détaillée et nos recommandations.',
    tag: 'Bancaire',
    date: '2026-03-20',
    readTime: '4 min',
    content: `
## Compte bancaire pro : obligatoire pour l'auto-entrepreneur ?

C'est une question que se posent de nombreux créateurs d'auto-entreprise. La réponse est nuancée et a évolué avec la loi.

## Ce que dit la loi en 2027

Depuis la loi PACTE de 2019, les auto-entrepreneurs sont tenus d'**ouvrir un compte bancaire dédié** à leur activité professionnelle dès lors que leur chiffre d'affaires dépasse **10 000€ pendant 2 années civiles consécutives**.

En dessous de ce seuil, aucune obligation légale. Vous pouvez utiliser votre compte bancaire personnel — à condition de ne pas mélanger les opérations professionnelles et personnelles de façon trop désordonnée.

## Pourquoi ouvrir un compte pro même si ce n'est pas obligatoire ?

Même sans obligation légale, un compte bancaire dédié à votre activité offre de nombreux avantages concrets :

**Comptabilité simplifiée**
Avec un compte séparé, vous voyez immédiatement vos encaissements professionnels. **Abby** peut se connecter à votre compte et catégoriser automatiquement vos transactions.

**Image professionnelle**
Envoyer un RIB personnel à vos clients peut paraître peu professionnel, notamment auprès de grandes entreprises ou d'administrations. Un IBAN au nom de votre activité inspire davantage confiance.

**Protection en cas de contrôle**
Lors d'un contrôle URSSAF ou fiscal, un compte dédié simplifie considérablement la vérification de vos revenus professionnels. Mélanger personnel et professionnel peut compliquer votre situation.

**Accès aux outils pro**
Certains services (factoring, paiement en ligne, terminaux de paiement) sont réservés aux comptes professionnels.

## Compte courant classique ou néobanque pro ?

Deux options s'offrent à vous :

**Banque traditionnelle** : BNP, Société Générale, Crédit Agricole... Avantage : dépôt d'espèces possible, conseiller dédié. Inconvénient : frais plus élevés (15–30€/mois) et ouverture plus longue.

**Néobanque pro** : ouverture en 10 minutes en ligne, IBAN français, facturation intégrée, zéro paperasse. Offres gratuites ou dès 9 € HT/mois — bien moins cher qu'une banque traditionnelle.

## Notre recommandation

Pour un auto-entrepreneur débutant avec un CA < 10 000€ : un simple compte courant dédié dans votre banque actuelle suffit. Gratuit, simple, efficace.

Pour un CA croissant ou des clients professionnels : **Shine** est la néobanque pro la plus accessible — offre Free gratuite, puis formule Start dès 9 € HT/mois en annuel, facturation intégrée, IBAN français. Si vous encaissez des espèces (artisans, commerçants), c'est aussi la seule des deux grandes néobanques à les accepter, via des buralistes partenaires ; Qonto ne le propose pas. [Voir notre comparatif Qonto vs Shine →](/comparatifs/qonto-vs-shine)

## Ce qu'il faut retenir

Séparer vos finances professionnelles et personnelles est la meilleure pratique dès le démarrage. **Abby** et **Indy** se connectent directement à votre compte pro et automatisent 80% de votre gestion comptable — quelle que soit la banque choisie. [Voir notre comparatif des logiciels →](/comparatifs/logiciels-facturation)

## Quel compte bancaire choisir pour son auto-entreprise ?

**Option 1 : Compte courant dédié (gratuit)**
Si votre CA est inférieur à 10 000€ pendant 2 années consécutives, ouvrez simplement un compte courant supplémentaire dans votre banque actuelle. Certaines banques (Boursorama, Hello Bank, Fortuneo) permettent d'ouvrir un deuxième compte courant gratuitement.

**Option 2 : Néobanque pro (7-11€/mois)**
Pour un CA plus significatif ou si vous souhaitez plus de fonctionnalités (virements SEPA instantanés, carte Mastercard, intégrations comptables) :

| Banque | Prix | Meilleur pour |
|---|---|---|
| **Qonto** | Dès 9 € HT/mois | Fonctionnalités complètes, intégrations |
| **Shine** | Gratuit / dès 9 € HT | Offre gratuite, dépôt d'espèces |

**Option 3 : Banque traditionnelle compte pro**
BNP Paribas, CIC, Crédit Agricole proposent des comptes pro entre 15 et 30€/mois. Rarement rentable pour les auto-entrepreneurs face aux néobanques, sauf si vous avez besoin d'un conseiller dédié.

## Les avantages méconnus d'un compte pro dédié

Au-delà de l'obligation légale, un compte séparé vous apporte :

- **Suivi CA simplifié** : vos encaissements pro sont isolés → savoir si vous approchez des plafonds est immédiat
- **Preuve comptable** : en cas de contrôle URSSAF, l'extrait de compte fait foi
- **Crédibilité client** : un IBAN au nom de votre entreprise inspire plus confiance
- **Connexion logiciel automatique** : Abby, Indy et Shine se synchronisent directement avec votre compte pour catégoriser vos transactions

## Ce que dit la loi PACTE

Depuis la loi PACTE de 2019, l'obligation de compte dédié s'applique **dès que votre CA dépasse 10 000€ pendant 2 années civiles consécutives**. En pratique, l'administration fiscale ne contrôle pas systématiquement — mais en cas de litige ou de contrôle, l'absence de compte séparé est une circonstance aggravante.

→ [Comparer Qonto vs Shine](/comparatifs/qonto-vs-shine)
→ [Toutes les banques pro pour freelances](/comparatifs/banques-pro)
`,
  },

  'mutuelle-auto-entrepreneur': {
    title: 'Mutuelle auto-entrepreneur : obligatoire, déductible, combien ça coûte ?',
    description: 'Une mutuelle est-elle obligatoire pour un auto-entrepreneur ? Déductible en micro-entreprise ? Portabilité, C2S, prévoyance : les réponses 2027, sources à l\'appui.',
    tag: 'Mutuelle',
    date: '2026-12-22',
    readTime: '4 min',
    content: `
## En bref

Un auto-entrepreneur n'est pas obligé de souscrire une mutuelle, et en micro-entreprise ses cotisations ne sont pas déductibles. Mais sans complémentaire, la Sécurité sociale ne rembourse qu'une partie des soins, et rien ne compense la perte de revenus en cas d'arrêt : ce sont deux besoins distincts, la mutuelle et la prévoyance.

Pour choisir entre Alan, Wemind et April, voir notre [comparatif des mutuelles pour auto-entrepreneur et freelance](/comparatifs/mutuelles-freelance). Cette page répond aux questions qui se posent avant.

## Une mutuelle est-elle obligatoire ?

Non. Contrairement au salarié, dont l'employeur doit proposer une complémentaire santé collective, l'indépendant n'a aucune obligation. Il reste couvert par l'Assurance maladie pour la part de base, qui rembourse en général 70 % du tarif de la Sécurité sociale pour une consultation chez un généraliste, et beaucoup moins en optique ou en dentaire.

Le reste est à votre charge sans mutuelle : le ticket modérateur, les dépassements d'honoraires des médecins de secteur 2, la plus grande partie d'une paire de lunettes ou d'une prothèse dentaire.

## Est-elle déductible en micro-entreprise ?

Non. En micro-entreprise, l'abattement forfaitaire remplace toute déduction de charges réelles : les cotisations de mutuelle ne réduisent ni votre impôt ni vos cotisations sociales.

| Votre statut | Mutuelle déductible ? |
|---|---|
| Micro-entreprise | Non |
| Entreprise individuelle au régime réel | Oui, contrat Madelin |
| Gérant d'EURL ou gérant majoritaire de SARL | Oui, contrat Madelin |
| Président de SASU | Non au titre de Madelin : il est assimilé salarié |

La déduction Madelin passe par un contrat éligible et une attestation fiscale annuelle de l'assureur. Elle ne concerne que les travailleurs non salariés imposés au régime réel.

## Combien coûte une mutuelle d'indépendant ?

Les prix affichés par les assureurs sont des **prix d'appel** : ils correspondent à un profil jeune, sans ayant droit, et à une formule d'entrée de gamme. Dans notre comparatif, ils démarrent autour de 22 à 23 € par mois.

Le tarif réel dépend de trois facteurs : votre âge, votre lieu de résidence et le niveau de garanties. Il augmente nettement avec l'âge, et une famille paie plusieurs cotisations. Comparez toujours sur simulation, avec votre profil exact, plutôt que sur un prix d'appel.

## Quand souscrire ?

**Vous quittez un emploi salarié.** La portabilité vous permet de garder gratuitement la mutuelle de votre ancien employeur, mais à une condition : être **indemnisé par France Travail**. Elle dure autant que votre indemnisation chômage, dans la limite de la durée de votre dernier contrat et de 12 mois. Elle s'arrête dès que l'indemnisation s'arrête. Si votre activité vous fait sortir du chômage indemnisé, souscrivez sans attendre la fin des 12 mois.

**Vous n'avez jamais été salarié, ou la portabilité ne s'applique pas.** Souscrivez dès le démarrage : chaque mois sans complémentaire vous expose à des frais non remboursés.

**Vous changez d'avis plus tard.** Depuis décembre 2020, une complémentaire santé peut être résiliée à tout moment après un an de contrat.

## La complémentaire santé solidaire, pour les revenus modestes

Si vos revenus sont faibles, la **complémentaire santé solidaire (C2S)** peut remplacer une mutuelle. Depuis le 1er avril 2026, en métropole, pour une personne seule :

- elle est **gratuite** sous 10 421 € de ressources annuelles ;
- elle coûte **moins d'un euro par jour** sous 14 068 €.

Pour un travailleur indépendant, ce sont les revenus professionnels du dernier avis d'imposition qui sont retenus. Les plafonds sont revalorisés chaque 1er avril : vérifiez votre éligibilité sur le simulateur de mesdroitssociaux.gouv.fr. Beaucoup de micro-entrepreneurs en première année y ont droit sans le savoir.

## Mutuelle et prévoyance : deux besoins différents

La **mutuelle** rembourse vos frais de santé. La **prévoyance** compense la perte de revenus quand vous ne pouvez plus travailler.

Côté Sécurité sociale, un indépendant arrêté perçoit une indemnité journalière égale à 1/730e de son revenu annuel moyen des trois dernières années, à partir du 4e jour d'arrêt, plafonnée à 66,99 € bruts par jour en 2027 (1/730e du plafond annuel de la Sécurité sociale, fixé à 48 900 € pour 2027). Surtout, **sous un revenu annuel moyen d'environ 10 % du plafond de la Sécurité sociale (environ 4 890 € en 2027), l'indemnité est nulle**. Un micro-entrepreneur qui démarre peut donc n'avoir aucune indemnité.

Toutes les mutuelles ne proposent pas de prévoyance aux indépendants : Alan, par exemple, n'en propose pas. Wemind et April en proposent.

→ [Les assurances de l'auto-entrepreneur, activité par activité](/blog/assurance-auto-entrepreneur)

## Ce qu'il faut vérifier dans un contrat

- **Les niveaux de remboursement en pourcentage de la base de la Sécurité sociale** (BR) sur les postes qui comptent pour vous : optique, dentaire, dépassements d'honoraires.
- **Les délais de carence**, c'est-à-dire la période après la souscription pendant laquelle certains soins ne sont pas encore couverts.
- **Les ayants droit** : conjoint et enfants peuvent souvent être ajoutés au même contrat.
- **L'éligibilité Madelin**, si vous êtes au régime réel.

## Quelle mutuelle choisir ?

Le choix dépend de votre statut, de votre budget et de ce que vous voulez couvrir en plus de la santé. Nous comparons Alan, Wemind et April Santé selon notre grille de notation publique, avec les profils pour lesquels chacune convient le mieux.

→ [Voir le comparatif des mutuelles pour auto-entrepreneur et freelance](/comparatifs/mutuelles-freelance)
→ [Alan ou Wemind : le duel détaillé](/comparatifs/alan-vs-harmonie)
`,
  },

  'facturation-electronique-auto-entrepreneur': {
    title: "Facturation électronique auto-entrepreneur : où en est-on en septembre 2026 ?",
    description: "L'obligation de réception est entrée en vigueur le 1er septembre 2026. Calendrier réel, plateforme agréée, 4 nouvelles mentions : ce que doit faire un auto-entrepreneur aujourd'hui.",
    tag: 'Réglementation',
    date: '2026-09-15',
    readTime: '8 min',
    content: `
## L'obligation est entrée en vigueur

Depuis le **1er septembre 2026**, toutes les entreprises établies en France et assujetties à la TVA doivent être en capacité de **recevoir** des factures électroniques. Les auto-entrepreneurs sont concernés, y compris ceux en franchise en base de TVA.

Ce n'est plus une échéance à anticiper : c'est en vigueur depuis plusieurs semaines. Si vous n'avez pas encore choisi de plateforme agréée, vous êtes déjà hors des clous pour la réception.

En revanche, pas de panique sur l'émission : vous avez jusqu'au **1er septembre 2027** pour émettre vos factures au format électronique.

## Le calendrier réel

| Date | Qui | Obligation |
|---|---|---|
| **1er sept. 2026** | Toutes les entreprises assujetties TVA | **Réception** de factures électroniques |
| **1er sept. 2026** | Grandes entreprises et ETI | **Émission** + 4 nouvelles mentions |
| **1er sept. 2027** | PME, TPE, micro-entreprises, indépendants | **Émission** + 4 nouvelles mentions + e-reporting |

**Attention à une confusion fréquente** : beaucoup d'articles encore en ligne annoncent 2028 pour les micro-entreprises. C'est faux. Le calendrier consolidé après les phases pilotes de 2025 fixe l'émission au **1er septembre 2027** pour les TPE, PME et micro-entreprises.

## Le PPF gratuit n'existe plus

C'est le point que la plupart des guides n'ont pas mis à jour.

Le projet initial prévoyait un **Portail Public de Facturation (PPF)** gratuit, géré par l'État, sur lequel n'importe quelle entreprise aurait pu émettre et recevoir ses factures sans frais. **Ce service a été abandonné par la DGFiP le 15 octobre 2024.**

Le PPF existe toujours, mais son rôle a changé :
- Il tient l'**annuaire central** des entreprises assujetties à la TVA et de leurs adresses de facturation
- Il **concentre les données** de facturation transmises à l'administration fiscale

Vous n'interagissez jamais directement avec lui. Conséquence concrète : **il n'existe plus d'option publique gratuite**. Vous devez obligatoirement passer par une plateforme agréée privée.

## Qu'est-ce qu'une Plateforme Agréée (PA) ?

La terminologie a changé : on parlait de **PDP** (Plateforme de Dématérialisation Partenaire), on parle désormais de **Plateforme Agréée (PA)**.

C'est un opérateur privé immatriculé par la DGFiP, autorisé à émettre, recevoir et transmettre des factures électroniques. À la mi-2026, plus de 130 plateformes étaient immatriculées.

Concrètement, vous avez deux options :
- Votre **logiciel de facturation est lui-même une PA** ou s'interface avec une PA — vous n'avez rien à faire de plus
- Vous choisissez une PA séparément et vous la connectez à votre outil

La liste officielle qui fait foi est publiée sur impots.gouv.fr. Certaines plateformes agréées proposent une offre gratuite.

## Une facture PDF n'est pas une facture électronique

C'est le malentendu le plus répandu. Envoyer un PDF par email, même bien fait, **ne constitue pas** une facture électronique au sens de la réforme.

Une facture électronique conforme doit :
- Être au format **structuré** : Factur-X, UBL ou CII (les trois seuls formats légaux en France)
- **Transiter par une plateforme agréée**, pas par votre boîte mail

Pour vos clients **particuliers (B2C)**, rien ne change : le PDF par email reste valable. La réforme ne concerne que le B2B domestique.

## Les 4 nouvelles mentions obligatoires

Quatre mentions s'ajoutent aux mentions classiques. Pour les micro-entreprises, elles deviennent obligatoires au **1er septembre 2027** (en même temps que l'obligation d'émission) :

1. **Le numéro SIREN du client**, lorsqu'il s'agit d'un client professionnel français
2. **L'adresse de livraison des biens**, si elle diffère de l'adresse de facturation
3. **La nature de l'opération** : livraison de biens, prestation de services, ou opération mixte
4. **L'option pour le paiement de la TVA sur les débits**, si vous avez opté pour ce régime

Si vous êtes en franchise en base, la mention de franchise reste obligatoire : **« TVA non applicable, art. L. 233-3 du CIBS »** depuis le 1er janvier 2027 (l'ancienne mention « art. 293 B du CGI » reste admise jusqu'au 30 juin 2028).

Bonne nouvelle : une plateforme agréée renseigne automatiquement ces mentions au format Factur-X. Vous n'avez rien à saisir manuellement.

→ [La liste complète des mentions obligatoires sur une facture](/blog/mentions-obligatoires-facture-auto-entrepreneur)

## Êtes-vous concerné si vous êtes en franchise de TVA ?

**Oui.** C'est une source de confusion majeure.

Un auto-entrepreneur en franchise en base n'est pas **redevable** de la TVA, mais il reste **assujetti**. À ce titre, il entre dans le champ de la réforme.

Même si vous ne facturez que des particuliers, vous devez être en mesure de recevoir les factures électroniques de vos fournisseurs professionnels — donc être inscrit auprès d'une plateforme agréée et référencé dans l'annuaire du PPF. Sans ce référencement, vos fournisseurs ne peuvent pas vous adresser leurs factures.

## Les sanctions

Deux régimes de sanctions coexistent :

| Manquement | Sanction |
|---|---|
| Non-recours à la facturation électronique | 15 € par facture, plafonné à 15 000 € par an |
| Mention obligatoire manquante ou inexacte | 15 € par mention et par facture, plafonné à 25 % du montant de la facture (art. 1737 CGI) |
| Non-respect des mentions B2B | Jusqu'à 75 000 € d'amende administrative pour une personne physique (art. L441-9 Code de commerce) |

Les premiers mois font généralement l'objet d'une tolérance de la part de l'administration, mais rien ne garantit sa durée.

## Que faire concrètement, maintenant

**Étape 1 — Vérifiez votre logiciel actuel.** Si vous facturez sous Word, Excel ou un outil non conforme, la migration n'est plus optionnelle. Vous devez changer avant septembre 2027 pour l'émission, et être déjà couvert pour la réception.

**Étape 2 — Choisissez votre plateforme agréée.** Si votre logiciel de facturation est déjà une PA ou s'interface avec l'une d'elles, c'est réglé. Sinon, consultez la liste officielle sur impots.gouv.fr.

**Étape 3 — Faites-vous référencer dans l'annuaire.** C'est votre plateforme qui s'en charge, mais vérifiez que c'est bien fait : sans référencement, vous ne recevez rien.

**Étape 4 — Communiquez votre identifiant à vos clients pros.** Ils en ont besoin pour vous adresser leurs factures.

**Étape 5 — Anticipez l'e-reporting.** À partir de septembre 2027, les données de vos transactions B2C et internationales devront être transmises à l'administration via votre plateforme.

## Quel logiciel choisir pour être conforme

Les principaux logiciels de facturation pour indépendants ont anticipé la réforme :

| Logiciel | Conformité | Prix | Pour qui |
|---|---|---|---|
| **Indy** | Plateforme agréée intégrée | Gratuit / dès 9 € HT | Libéraux BNC, auto-entrepreneurs |
| **Abby** | Plateforme agréée intégrée | Gratuit / dès 7,20 € HT | Artisans, prestataires |
| **Pennylane** | Conforme, gestion TVA avancée | Gratuit (micro) / dès 7 € HT | SASU, fort CA, expert-comptable |
| **Freebe** | Conforme | 15 € TTC/mois | Consultants, suivi de missions |
| Word / Excel | **Non conforme** | — | Migration nécessaire |

Pour un auto-entrepreneur qui démarre, les versions gratuites d'Indy et d'Abby couvrent l'essentiel et se mettent à jour automatiquement avec les évolutions réglementaires — c'est précisément l'intérêt d'un logiciel dédié sur une réforme qui a déjà été reportée trois fois.

→ [Comparer les logiciels de facturation conformes](/comparatifs/logiciels-facturation)
→ [Avis complet Indy 2027](/outils/indy)
→ [Avis complet Abby 2027](/outils/abby)

## Questions fréquentes

**Mon PDF envoyé par email est-il encore valable ?**
Pour l'émission B2B, oui jusqu'au 31 août 2027. Après cette date, vos factures professionnelles devront transiter par une plateforme agréée. Pour le B2C, le PDF reste valable sans limite de date.

**Dois-je payer pour être conforme ?**
Pas nécessairement. Certaines plateformes agréées proposent des offres gratuites, et plusieurs logiciels de facturation intègrent la conformité dès leur plan gratuit. Le PPF public gratuit, lui, n'existe plus depuis octobre 2024.

**Je n'ai que des clients particuliers, suis-je concerné ?**
Oui pour la réception : vos fournisseurs professionnels devront pouvoir vous envoyer leurs factures électroniquement. Et à partir de septembre 2027, vos ventes aux particuliers relèveront de l'e-reporting.

**Que se passe-t-il si je ne fais rien ?**
Vous ne pourrez plus recevoir les factures de vos fournisseurs professionnels, ce qui pose un problème comptable immédiat. Et vous vous exposez aux sanctions décrites plus haut.

→ [Calculer mes cotisations URSSAF 2027](/calculateur-urssaf)
`,
  },

  'tva-auto-entrepreneur': {
    title: 'TVA et auto-entrepreneur : franchise, seuils et déclaration en 2027',
    description: 'Tout comprendre sur la TVA pour les auto-entrepreneurs en 2027 : franchise de TVA, seuils, dépassement et obligations déclaratives.',
    tag: 'Fiscalité',
    date: '2026-04-06',
    readTime: '4 min',
    content: `
## TVA et auto-entrepreneur : tout ce qu'il faut savoir en 2027

La TVA est l'un des sujets qui génèrent le plus de confusion chez les auto-entrepreneurs. Voici un guide complet et clair pour comprendre vos obligations.

## La franchise en base de TVA : le régime par défaut

Par défaut, les auto-entrepreneurs bénéficient de la **franchise en base de TVA**. Concrètement, cela signifie :
- Vous ne collectez pas la TVA sur vos ventes
- Vous ne déduisez pas la TVA sur vos achats
- Vos factures doivent mentionner : **« TVA non applicable, art. L. 233-3 du CIBS »** (l'ancienne mention « art. 293 B du CGI » reste admise jusqu'au 30 juin 2028)

C'est un avantage : vos prix sont souvent plus compétitifs face aux assujettis à la TVA, notamment pour les clients particuliers.

## Les seuils de franchise en base de TVA 2027

| Activité | Seuil normal | Seuil de tolérance |
|---|---|---|
| Prestations de services (BIC/BNC) | 37 500 € | 41 250 € |
| Ventes de marchandises | 85 000 € | 93 500 € |
| Avocats, auteurs, artistes | 47 700 € | 58 600 € |

**Seuil normal** : si vous dépassez ce montant deux années de suite, vous perdez la franchise.  
**Seuil de tolérance** : si vous le dépassez en cours d'année, vous devenez assujetti immédiatement dès le 1er jour du mois de dépassement.

## Que se passe-t-il quand vous devenez assujetti à la TVA ?

Quand votre CA dépasse les seuils, vous devez :

1. **Facturer la TVA** à vos clients (généralement 20%)
2. **Déposer des déclarations de TVA CA3** : mensuelles en principe, trimestrielles si la TVA due sur l'année reste inférieure à 4 000 € (le régime simplifié annuel est supprimé depuis le 1er janvier 2027)
3. **Reverser la TVA collectée** à l'administration, déduction faite de la TVA payée sur vos achats

Bonne nouvelle : vous récupérez la TVA sur vos achats professionnels (matériel, logiciels, abonnements...). Pour un consultant avec peu d'achats, l'impact est limité. Pour un artisan qui achète des matériaux, c'est un avantage réel.

## Peut-on opter volontairement pour la TVA ?

Oui. Vous pouvez renoncer à la franchise et devenir assujetti à la TVA volontairement, même sous les seuils. C'est intéressant si vos clients sont principalement des professionnels assujettis à la TVA (ils la récupèrent de toute façon) et que vous avez des achats importants à déduire.

## TVA sur les prestations internationales

**Clients en Europe (B2B)** : la TVA s'applique dans le pays du client (autoliquidation). Vous facturez HT avec la mention "Autoliquidation — article 44 de la directive TVA".

**Clients hors UE** : la prestation est hors champ TVA. Vous facturez HT.

**Clients particuliers européens** : règles spécifiques selon le type de service (règle des 10 000€ pour les services électroniques).

## Logiciels qui gèrent la TVA automatiquement

Dès que vous approchez des seuils, un logiciel de comptabilité devient indispensable. **Indy** (plan payant) et **Pennylane** gèrent automatiquement la TVA : calcul, déclaration, et reversement préparé en un clic.

## Questions fréquentes sur la TVA

**Que mettre sur ma facture quand je suis en franchise de TVA ?**
Depuis le 1er janvier 2027, la mention est : *« TVA non applicable, art. L. 233-3 du CIBS »*. L'ancienne mention « art. 293 B du CGI » reste admise jusqu'au 30 juin 2028. Sans l'une ou l'autre, votre facture est non conforme. Lire : [Nouvelle mention TVA 2027](/blog/mention-tva-non-applicable-2027)

**Que se passe-t-il si je dépasse le seuil en cours d'année ?**
Vous disposez d'un mois pour vous immatriculer à la TVA. Toutes les factures émises à partir de ce dépassement doivent inclure la TVA. Les factures antérieures restent en franchise.

**Puis-je récupérer la TVA sur mes achats professionnels ?**
Oui, une fois assujetti à la TVA. C'est l'un des avantages du dépassement : vous pouvez déduire la TVA sur votre matériel, logiciels, véhicule pro, etc.

→ [Notre comparatif des logiciels de facturation et comptabilité](/comparatifs/logiciels-facturation)
→ [Calculateur de cotisations URSSAF 2027](/calculateur-urssaf)
`,
  },

  'charges-auto-entrepreneur': {
    title: 'Charges auto-entrepreneur 2027 : ce que vous payez vraiment',
    description: 'Cotisations sociales, impôts, CFE, CVAE... Le guide complet des charges de l\'auto-entrepreneur en 2027 avec les taux exacts.',
    tag: 'Fiscalité',
    date: '2026-04-04',
    readTime: '6 min',
    content: `
## Les charges de l'auto-entrepreneur en 2027 : guide complet

Contrairement à une idée reçue, un auto-entrepreneur n'est pas exempté de charges. Voici un tour d'horizon complet de tout ce que vous payez réellement.

## Les cotisations sociales URSSAF

C'est votre principale charge. Elle est calculée sur votre CA brut encaissé :

| Type d'activité | Taux 2027 |
|---|---|
| Vente de marchandises (BIC) | 12,3 % |
| Services artisanaux/commerciaux (BIC) | 21,2 % |
| Libéraux non réglementés BNC (SSI) | 25,6 % |
| Libéraux réglementés BNC (CIPAV) | 23,2 % |
| Location meublée (LMNP) | 6 % |

Ces cotisations couvrent : maladie, retraite de base, retraite complémentaire, invalidité-décès, allocations familiales, CSG/CRDS.

## La Cotisation Foncière des Entreprises (CFE)

La CFE est un impôt local dû par toutes les entreprises. Elle est exigible dès la 2e année d'activité (exonération la 1ère année). Son montant varie selon la commune et votre CA, généralement entre **150€ et 800€** par an pour un auto-entrepreneur.

Vous recevez un avis d'imposition en novembre, avec paiement au 15 décembre.

## L'impôt sur le revenu

Deux options :

**Versement libératoire** (option à choisir lors de la création) : vous payez un taux fixe sur votre CA, libérant de l'impôt sur le revenu :
- 1 % pour la vente de marchandises
- 1,7 % pour les prestations de services BIC
- 2,2 % pour les professions libérales BNC

**Régime normal** : votre bénéfice micro (CA × abattement forfaitaire) est intégré dans votre déclaration de revenus et imposé selon votre tranche marginale.

## Les frais professionnels (non déductibles en micro)

Attention : en micro-entreprise, vous ne pouvez pas déduire vos frais réels. L'abattement forfaitaire les remplace :
- 71 % pour les activités de vente
- 50 % pour les services BIC
- 34 % pour les professions libérales BNC

Si vos charges réelles dépassent ces abattements, le régime réel peut être plus avantageux.

## Récapitulatif : charge totale réelle pour un consultant BNC

Pour 50 000€ de CA annuel en profession libérale non réglementée (BNC, SSI) :
- Cotisations URSSAF : 50 000 × 25,6% = **12 800€**
- CFE : environ **250€**
- IR (versement libératoire à 2,2%) : 50 000 × 2,2% = **1 100€**
- **Total charges : ~14 150€**, soit ~28% du CA

## Outils pour anticiper ses charges

**Abby** vous permet de voir en temps réel votre CA cumulé et d'estimer automatiquement vos prochaines cotisations URSSAF — pour éviter toute mauvaise surprise le jour de la déclaration. [Essayer Abby gratuitement →](/outils/abby)

## Les charges que vous ne pouvez PAS déduire en micro

C'est le grand malentendu du régime micro : **vous ne pouvez pas déduire vos dépenses professionnelles réelles.** Le régime micro applique un abattement forfaitaire à la place :

- **71%** pour la vente de marchandises
- **50%** pour les services BIC (artisans)
- **34%** pour les professions libérales BNC

Concrètement, si vous achetez un ordinateur à 1 000€ pour votre activité, vous ne pouvez pas le déduire de votre CA. L'administration considère que l'abattement forfaitaire couvre déjà vos charges.

**Quand le régime réel devient intéressant :** si vos charges réelles dépassent l'abattement forfaitaire, passer en SASU ou EURL au régime réel permet de déduire toutes vos dépenses. Lire : [Micro-entreprise vs SASU — quelle structure choisir ?](/blog/micro-entreprise-vs-sasu)

## La CFE : la charge oubliée

La Contribution Foncière des Entreprises est payée chaque décembre. Montants indicatifs :

| Commune | Montant approximatif |
|---|---|
| Petite commune (< 5 000 hab.) | 200 à 400€ |
| Ville moyenne | 350 à 600€ |
| Grande métropole | 500 à 1 200€ |

Vous êtes **exonéré la première année** d'activité. Si votre CA est inférieur à 5 000€, vous êtes également exonéré. Lire : [Tout savoir sur la CFE auto-entrepreneur](/blog/cfe-auto-entrepreneur)

## L'ACRE : alléger ses charges la première année

Si vous êtes éligible, l'ACRE réduit vos cotisations pendant les 12 premiers mois : de **25 %** pour une création depuis le 1er juillet 2026 (50 % pour les créations antérieures). Elle n'est plus automatique : la demande doit être faite dans les 60 jours suivant le début d'activité.

Sur un CA de 3 000 €/mois en prestation de services BIC, l'ACRE représente une économie d'environ **159 €/mois**, soit près de **1 900 €** sur la première année. Lire : [ACRE auto-entrepreneur 2027 : comment en bénéficier](/blog/acre-auto-entrepreneur)

## Synthèse : combien vous reste-t-il vraiment ?

| CA mensuel | Activité | Cotisations | Net estimé |
|---|---|---|---|
| 2 000€ | Vente | 246€ | ~1 754€ |
| 2 000€ | Services BIC | 424€ | ~1 576€ |
| 2 000€ | Libéral SSI | 512€ | ~1 488€ |
| 3 500€ | Services BIC | 742€ | ~2 758€ |
| 5 000€ | Libéral SSI | 1 280€ | ~3 720€ |

*Hors IR, hors CFE. Simulez votre situation exacte avec notre calculateur.*

→ [Calculer mes charges en 30 secondes](/calculateur-urssaf)
→ [Comparer les logiciels pour gérer ses charges](/comparatifs/logiciels-facturation)
`,
  },

  'micro-entreprise-vs-sasu': {
    title: 'Micro-entreprise vs SASU en 2027 : quelle structure choisir ?',
    description: 'Micro-entreprise ou SASU ? Comparatif détaillé des deux statuts pour choisir la meilleure structure juridique pour votre activité.',
    tag: 'Juridique',
    date: '2026-04-02',
    readTime: '4 min',
    content: `
## Les différences fondamentales

La micro-entreprise et la SASU sont deux statuts très différents, adaptés à des situations distinctes.

**La micro-entreprise** est un régime simplifié de l'entreprise individuelle. Les charges sont calculées en pourcentage du CA, la comptabilité est allégée, et la création prend quelques minutes en ligne. En contrepartie, vous êtes limité par des plafonds de CA et vous ne pouvez pas déduire vos frais réels.

**La SASU** (Société par Actions Simplifiée Unipersonnelle) est une société à part entière. Elle crée une vraie séparation entre votre patrimoine personnel et celui de l'entreprise. La comptabilité est plus complexe (bilan, compte de résultat), mais vous pouvez optimiser votre rémunération en vous versant dividendes et salaire.

## Quand rester en micro-entreprise ?

La micro-entreprise est adaptée si :
- Votre CA est inférieur aux plafonds (83 600 € pour les services, 203 100 € pour le commerce)
- Vos frais professionnels sont peu élevés
- Vous démarrez votre activité et voulez tester le marché
- Vous avez une activité complémentaire à un emploi salarié

## Quand passer en SASU ?

La SASU devient pertinente si :
- Votre CA dépasse régulièrement les plafonds micro
- Vous avez des frais professionnels importants à déduire
- Vous souhaitez vous associer à terme
- Vous voulez optimiser votre rémunération (dividendes peu chargés)
- Vos clients vous demandent de facturer en société

## Le coût de la SASU

La SASU implique des coûts supplémentaires : expert-comptable (1 500 € à 3 000 €/an minimum), frais de création (environ 300 €), cotisations sociales sur salaire. Ce surcoût ne se justifie généralement qu'à partir de 40 000-50 000 € de bénéfice annuel.

## Les outils adaptés à chaque statut

En micro-entreprise, **Abby** est parfaitement adapté avec une interface simple et des déclarations URSSAF intégrées — version gratuite, puis dès 7,20 € HT/mois en annuel pour la déclaration directe.

En SASU, **Pennylane** est le logiciel de référence, avec une vraie comptabilité d'engagement, la gestion de la paie et la collaboration avec votre expert-comptable.
## Le tableau comparatif complet

| Critère | Micro-entreprise | SASU |
|---------|-----------------|------|
| Création | Gratuite, en ligne | ~300€, ~1 semaine |
| Comptabilité | Simplifiée | Obligatoire (bilan, liasse) |
| Charges sociales | % du CA (12,3%-25,6%) | % du salaire versé |
| Responsabilité | Illimitée sur patrimoine perso | Limitée aux apports |
| Plafond CA | 83 600€ (services) | Aucun |
| Expert-comptable | Optionnel | Fortement recommandé |

## La SASU pour optimiser sa rémunération

En SASU, le président peut se rémunérer de deux façons :
- **Salaire** : soumis aux charges sociales (~80% du net), mais ouvre des droits (retraite, chômage si chômage patronal)
- **Dividendes** : soumis uniquement aux prélèvements sociaux (17,2%) + IR

Cette combinaison permet d'optimiser sa rémunération nette, mais nécessite un expert-comptable pour être bien dosée.

## Les logiciels adaptés à chaque statut

**En micro-entreprise** : **Abby** suffit parfaitement, avec suivi du CA et alertes seuils TVA intégrées.

**En SASU** : Pennylane est la référence, avec une comptabilité IS complète et une interface de collaboration avec votre expert-comptable.

→ [Essayer Abby gratuitement](https://c3po.link/QsNZwhTBgx)
→ [Découvrir Pennylane](https://lb.affilae.com/r/?p=608019f0b27a1f2e0480a96d&af=502&lp=https%3A%2F%2Fwww.pennylane.com%2Ffr%3Futm_source%3Dafl%26utm_campaign%3Dpennylane-fr%26utm_medium%3Doutils-freelance-fr)
→ [Voir notre comparatif Pennylane vs Indy](/comparatifs/pennylane-vs-indy)
`,
  },

  'arreter-auto-entreprise': {
    title: "Fermer son auto-entreprise en 2027 : démarches de cessation d'activité",
    description: 'Radiation, cessation d\'activité, démarches URSSAF... Guide complet pour fermer votre micro-entreprise correctement en 2027.',
    tag: 'Guide',
    date: '2026-03-30',
    readTime: '4 min',
    content: `
## L'essentiel en deux phrases

Pour fermer une auto-entreprise, on déclare la cessation d'activité en ligne et gratuitement sur le guichet unique de l'INPI (formalites.entreprises.gouv.fr), après avoir fait sa dernière déclaration de chiffre d'affaires à l'URSSAF. Tant que la cessation n'est pas déclarée, l'entreprise existe : les déclarations restent attendues et la CFE peut rester due.

## Pourquoi bien fermer son auto-entreprise est important

Arrêter son activité sans officialiser la fermeture entraîne des complications : l'URSSAF continue d'attendre des déclarations, la CFE continue d'être due, et vous restez redevable des cotisations minimales.

## Les étapes pour fermer votre micro-entreprise

**Étape 1 : Faire votre dernière déclaration de CA**

Avant de fermer, déclarez votre chiffre d'affaires de la dernière période d'activité sur autoentrepreneur.urssaf.fr. Indiquez "0" si vous n'avez pas encaissé de revenus.

**Étape 2 : Déclarer la cessation d'activité**

Rendez-vous sur le guichet unique des entreprises (formalites.entreprises.gouv.fr) pour déclarer la cessation d'activité. La démarche est gratuite et entièrement en ligne. Votre SIRET sera radié dans les jours suivants.

**Étape 3 : Prévenir vos clients et fournisseurs**

Informez vos clients actifs de la fermeture et réglez toutes vos factures fournisseurs en cours. Émettez les dernières factures si nécessaire.

**Étape 4 : Conserver vos documents**

Gardez tous vos documents comptables (factures, déclarations, relevés bancaires) pendant au moins 10 ans. Une vérification fiscale peut intervenir jusqu'à 3 ans après la fermeture.

## Et si je veux juste faire une pause ?

Si vous partez en congé maternité, maladie ou souhaitez simplement suspendre temporairement votre activité, vous n'êtes pas obligé de fermer. Déclarez simplement "0" de CA pendant les périodes sans activité.

Attention toutefois : un micro-entrepreneur qui ne déclare aucun chiffre d'affaires pendant deux années civiles consécutives perd le bénéfice du régime micro-social. Au-delà d'une pause, mieux vaut déclarer la cessation proprement.

## Les logiciels pour vous aider dans les dernières formalités

**Abby** permet d'exporter l'intégralité de votre comptabilité en PDF ou CSV pour archivage. Pensez à faire cet export avant de fermer votre abonnement.
## Les délais à respecter

La radiation de votre auto-entreprise prend effet à la date de votre déclaration sur le guichet unique. Vos obligations fiscales et sociales continuent jusqu'à la date de radiation officielle.

Vous avez **30 jours** après la cessation effective d'activité pour déclarer la fermeture.

## Que faire de votre numéro SIRET ?

Votre SIRET est radié automatiquement lors de la fermeture. Vous ne pouvez plus l'utiliser pour facturer. Si vous avez des factures en cours à émettre, faites-le avant la radiation.

## La dernière déclaration URSSAF

Vous devez effectuer une dernière déclaration de CA couvrant la période allant de votre dernière déclaration jusqu'à la date de fermeture. Même si le montant est nul, cette déclaration est obligatoire.

## Et si je veux reprendre une activité plus tard ?

Vous pouvez recréer une auto-entreprise à tout moment après la fermeture de la précédente. Votre nouveau SIRET sera différent. Attention : si vous avez bénéficié de l'ACRE, vous ne pouvez pas en bénéficier à nouveau dans les trois ans qui suivent.

## Exporter sa comptabilité avant de fermer

Avant de résilier votre abonnement logiciel, exportez l'intégralité de votre comptabilité au format PDF ou CSV. Vous devez conserver ces documents **10 ans**.

## Et après la fermeture ?

**Recréer une auto-entreprise plus tard :** Vous pouvez créer une nouvelle auto-entreprise quand vous le souhaitez après avoir fermé la précédente. Attention : si vous avez bénéficié de l'ACRE lors de la première création, vous ne pouvez pas en bénéficier à nouveau dans les trois ans qui suivent.

**Passer en portage salarial :** Certains freelances optent pour le portage salarial comme alternative à l'auto-entreprise — notamment pour travailler avec des clients qui ne contractent qu'avec des structures salariales. Lire : [Portage salarial vs freelance — lequel choisir ?](/blog/portage-salarial-vs-freelance)

**Créer une SASU :** Si votre CA était proche des plafonds de la micro, la SASU offre plus de flexibilité fiscale. Comparer : [Micro-entreprise vs SASU](/blog/micro-entreprise-vs-sasu)

→ [Découvrir les alternatives à l'auto-entreprise](/comparatifs)
`,
  },

  'assurance-auto-entrepreneur': {
    title: 'Assurances de l\'auto-entrepreneur : lesquelles sont obligatoires selon votre activité',
    description: 'RC Pro, décennale, prévoyance, multirisque : quelles assurances l\'auto-entrepreneur doit-il souscrire selon son activité ? Obligations, indemnités journalières réelles et erreurs fréquentes.',
    tag: 'Assurance',
    date: '2026-12-22',
    readTime: '4 min',
    content: `
## En bref

Une seule assurance est obligatoire pour un grand nombre d'auto-entrepreneurs : la **décennale**, pour les métiers du bâtiment. La **RC Pro** est obligatoire pour les professions réglementées et fortement recommandée pour les autres. La **prévoyance** n'est jamais obligatoire, mais c'est souvent la protection qui manque le plus.

## Quelles assurances selon votre activité

| Activité | RC Pro | Décennale | Prévoyance | Multirisque pro |
|---|---|---|---|---|
| Développeur, consultant, formateur | Recommandée | Non concernée | Recommandée | Si vous avez du matériel coûteux |
| Graphiste, rédacteur, designer | Recommandée | Non concernée | Recommandée | Si vous avez du matériel coûteux |
| Artisan du bâtiment | Recommandée | **Obligatoire** | Recommandée | Recommandée (outillage, véhicule) |
| Commerçant, e-commerçant | Recommandée | Non concernée | Recommandée | Recommandée (stock, local) |
| Profession de santé, avocat, expert-comptable, agent immobilier | **Obligatoire** | Non concernée | Recommandée | Selon le local |

La mutuelle santé, elle, concerne tout le monde, mais ce n'est pas une assurance professionnelle : nous la traitons dans un [guide dédié à la mutuelle de l'auto-entrepreneur](/blog/mutuelle-auto-entrepreneur).

## La responsabilité civile professionnelle (RC Pro)

La RC Pro couvre les dommages que vous causez à un client ou à un tiers dans le cadre de votre activité : une erreur de conseil qui entraîne une perte financière, un bug livré qui bloque l'activité d'un client, un matériel endommagé chez lui.

Elle est **obligatoire pour les professions réglementées**, notamment les professions de santé libérales, les avocats, les experts-comptables, les agents immobiliers et les architectes. Pour les autres, elle n'est pas imposée par la loi, mais elle est de plus en plus **exigée par les clients**, en particulier les grandes entreprises et les ESN, avant de signer une mission.

Le prix varie fortement selon l'activité, le chiffre d'affaires et le plafond de garantie : une activité intellectuelle à faible risque coûte beaucoup moins cher qu'un métier exposé. Demandez plusieurs devis à garanties identiques.

## L'assurance décennale, pour le bâtiment

Si vous intervenez sur un ouvrage — maçon, électricien, plombier, couvreur, menuisier, plaquiste… — la décennale est **obligatoire dès le premier chantier**, quel que soit votre statut. Elle doit être souscrite avant l'ouverture du chantier, et ses références doivent figurer sur vos devis et vos factures.

C'est un sujet à part entière, avec ses tarifs par métier, ses mentions obligatoires et ses sanctions :

→ [Assurance décennale auto-entrepreneur : obligation, prix et mentions](/blog/assurance-decennale-auto-entrepreneur-prix)

**À ne pas confondre** : la RC Pro couvre les dommages causés pendant votre activité ; la décennale couvre les désordres qui affectent l'ouvrage pendant dix ans après la réception des travaux. Un artisan du bâtiment a besoin des deux.

## La prévoyance : protéger vos revenus

C'est l'assurance que les indépendants oublient le plus, alors qu'un arrêt de travail signifie zéro facturation.

La Sécurité sociale verse à un indépendant une indemnité journalière égale à 1/730e de son revenu annuel moyen des trois dernières années, à partir du 4e jour d'arrêt, dans la limite de 66,99 € bruts par jour en 2027 (1/730e du plafond annuel de la Sécurité sociale, 48 900 € en 2027). Trois limites concrètes :

- **sous un revenu annuel moyen d'environ 10 % du plafond de la Sécurité sociale (environ 4 890 € en 2027), l'indemnité est nulle** — un micro-entrepreneur qui démarre peut n'avoir aucune indemnité ;
- en micro-entreprise, le revenu pris en compte est le chiffre d'affaires après abattement, donc bien inférieur à ce que vous encaissez ;
- il faut au moins un an d'affiliation pour y avoir droit.

Un contrat de prévoyance complète ces indemnités en cas d'arrêt, d'invalidité ou de décès. Au régime réel, ses cotisations peuvent être déductibles au titre de la loi Madelin. Certaines professions libérales relèvent de caisses spécifiques, avec des règles différentes : vérifiez auprès de la vôtre.

## La multirisque professionnelle

La RC Pro ne couvre pas **vos propres biens**. Un ordinateur volé, un outillage détruit dans un incendie, un stock endommagé par un dégât des eaux : c'est le rôle de la multirisque professionnelle. Elle devient utile dès que votre matériel ou votre stock représente une valeur que vous ne pourriez pas remplacer facilement.

Si vous travaillez depuis votre domicile, vérifiez aussi que votre assurance habitation couvre l'usage professionnel du logement et la réception de clients.

## Les erreurs fréquentes

**Penser que la RC Pro couvre son matériel.** Elle couvre les dommages causés aux autres, pas vos propres biens.

**Ouvrir un chantier en attendant l'attestation de décennale.** Une souscription en cours ne couvre rien : la garantie doit être effective avant le démarrage.

**Compter sur les indemnités journalières.** En micro-entreprise, avec un chiffre d'affaires modeste, elles peuvent être nulles.

**Déclarer un sinistre trop tard.** Le contrat fixe un délai de déclaration, souvent court : prévenez votre assureur dès que vous avez connaissance du sinistre.

→ [Les charges réelles d'un auto-entrepreneur](/blog/charges-auto-entrepreneur)
→ [Guide complet de l'artisan du bâtiment](/artisan-btp)
`,
  },

  'optimiser-revenus-freelance': {
    title: '10 conseils pour augmenter ses revenus en freelance en 2027',
    description: 'Tarifs, spécialisation, prospection, outils... Nos 10 conseils concrets pour augmenter vos revenus en tant que freelance ou auto-entrepreneur.',
    tag: 'Conseils',
    date: '2026-03-25',
    readTime: '4 min',
    content: `
## 1. Augmentez vos tarifs chaque année

La plupart des freelances n'augmentent pas leurs tarifs par peur de perdre des clients. Pourtant, une hausse de 10 à 15 % par an est non seulement justifiée (inflation, expérience), mais souvent bien acceptée par les clients fidèles. Anticipez en prévenant 2 mois à l'avance.

## 2. Spécialisez-vous dans une niche

Un développeur React.js spécialisé dans les applications fintech facture 2 à 3 fois plus qu'un développeur web généraliste. La spécialisation réduit la concurrence et justifie des tarifs premium.

## 3. Facturez à la valeur, pas au temps

Facturer 1 500 € pour un site vitrine qui va générer 20 000 € de CA à votre client est bien plus rentable que de facturer 50 €/heure pendant 20 heures. Reformulez votre offre en termes de résultat attendu.

## 4. Réduisez votre taux de non-facturable

Le temps passé à prospecter, gérer votre administration et faire votre comptabilité est du temps non facturé. **Abby** automatise ces tâches — facturation, comptabilité, déclarations — et vous libère des heures de billable dès sa version gratuite.

## 5. Montez en gamme progressivement

Remplacez vos clients les moins rentables par des clients mieux payeurs. Commencez par trouver un nouveau client premium, puis lâchez le client le moins intéressant.

## 6. Développez des revenus passifs

Formations en ligne, templates, ebooks, affiliation... Ces revenus complémentaires n'exigent pas votre temps une fois créés et peuvent représenter 20 à 30 % de votre CA total.

## 7. Facturez les modifications et allers-retours

Définissez clairement dans vos contrats le nombre de retouches inclus. Au-delà, facturez-les. Cela vous protège des projets interminables et valorise votre travail.

## 8. Investissez dans votre visibilité

Un profil LinkedIn optimisé, un site portfolio et des articles de blog sur votre expertise génèrent des leads entrants gratuits. Un client qui vous trouve vous est bien plus facile à convaincre qu'un client que vous devez démarcher.

## 9. Rejoignez des communautés de freelances

Malt, Comet, Crème de la Crème (pour les profils tech), Hopwork, IndieHackers... Ces plateformes et communautés génèrent des recommandations et des opportunités sans effort de prospection.

## 10. Bien gérer votre trésorerie pour éviter le stress

La gestion financière sereine passe par 3 règles : provisionner vos charges (URSSAF, impôts, CFE) dès l'encaissement, maintenir 3 mois de charges en réserve, et facturer rapidement après chaque prestation. **Abby** calcule automatiquement vos provisions et vous alerte sur les paiements en retard.
    
## L'outil comme levier de revenus

Un bon logiciel de gestion n'est pas qu'un outil de facturation — c'est un levier de revenus. **Abby** vous donne une vision claire de votre CA, de vos encaissements et de vos provisions — pour que vous passiez moins de temps à administrer et plus de temps à facturer. [Essayer Abby 30 jours gratuitement →](/outils/abby)

## Ce que font les freelances les mieux rémunérés différemment

Après analyse des profils à fort TJM, quelques points communs se dégagent :

**Ils ne parlent pas en taux horaire.** Les freelances qui facturent le plus évitent soigneusement le taux horaire. Ils vendent un résultat : "refonte de votre site pour 4 500€" plutôt que "50€/heure pendant X heures". Le client compare moins facilement, et vous n'êtes pas pénalisé si vous travaillez vite.

**Ils ont une niche claire.** Un développeur React spécialisé dans le SaaS B2B facture 100€/heure. Un développeur généraliste facture 50€/heure. La niche justifie le premium, réduit la concurrence et améliore la qualité des recommandations clients.

**Ils relancent leurs anciens clients.** Acquérir un nouveau client coûte 5 à 7x plus cher que de revendre à un client existant. Envoyer un simple email à d'anciens clients tous les 6 mois ("Je suis disponible pour de nouveaux projets") génère régulièrement des missions.

## Calculer son vrai TJM cible

Beaucoup de freelances sous-estiment leur TJM cible. Le calcul simple :

1. **Revenu net souhaité** : ex. 3 500€/mois
2. **Ajouter les cotisations** : ÷ 0,74 (pour libéral SSI) = 4 730€/mois de CA
3. **Ajouter les congés** : on travaille ~220 jours/an (pas 260)
4. **Ajouter les jours non facturés** (prospection, admin) : compter ~170 jours facturables/an
5. **TJM cible** = 4 730€ × 12 ÷ 170 = **~334€/jour minimum**

La plupart des freelances démarrent trop bas. Une augmentation de 10% du TJM représente souvent +3 000 à 5 000€/an de revenu supplémentaire.

→ [Calculer mes cotisations sur mon TJM cible](/calculateur-urssaf)

## Automatiser pour gagner plus sans travailler plus

Chaque heure passée en administration est une heure non facturée. Les outils qui libèrent du temps :

| Tâche | Solution | Temps économisé/mois |
|---|---|---|
| Facturation | Abby ou Indy | 3-5h |
| Déclaration URSSAF | Indy | 1-2h |
| Suivi paiements | Freebe | 2-3h |
| Comptabilité | Pennylane | 4-6h |

→ [Comparer les logiciels de facturation et gestion](/comparatifs/logiciels-facturation)
→ [Calculer son TJM idéal](/blog/tjm-developpeur-freelance)
`,
  },



  // ============ 5 NOUVEAUX ARTICLES SEO ============

  'logiciel-comptabilite-sasu': {
    title: 'Meilleur logiciel de comptabilité pour SASU en 2027',
    description: 'Quel logiciel de comptabilité choisir pour votre SASU ? Pennylane, Indy Pro, Abby : comparatif complet avec tarifs et avis 2027.',
    tag: 'Comparatif',
    date: '2026-04-13',
    readTime: '4 min',
    content: `
## Quel logiciel de comptabilité pour une SASU en 2027 ?

La SASU (Société par Actions Simplifiée Unipersonnelle) est soumise à l'impôt sur les sociétés (IS) et à des obligations comptables bien plus contraignantes qu'une micro-entreprise. Voici les outils adaptés.

## Pourquoi la SASU a des besoins spécifiques

En SASU, vous devez tenir une **comptabilité d'engagement** (et non de trésorerie), produire un **bilan annuel**, un **compte de résultat**, une **liasse fiscale IS** et déposer vos comptes au greffe chaque année. Ces obligations dépassent largement ce que les outils micro-entrepreneur proposent en standard.

## Notre comparatif pour les SASU

### Pennylane — Le meilleur choix SASU

Pennylane est spécialement conçu pour les structures avec comptabilité d'engagement. Il gère la TVA en temps réel, produit les états financiers réglementaires et offre une interface de collaboration avec votre expert-comptable.

**Prix :** gratuit pour une micro-entreprise, puis dès 7 € HT/mois (Basique 14 €, Essentiel 24 €)  
**Idéal pour :** SASU avec CA > 50 000€ et/ou expert-comptable

### Indy Pro — L'option économique

Indy propose un plan "Société" à 80€/mois qui couvre la comptabilité IS, le bilan et la liasse fiscale. Moins puissant que Pennylane sur les tableaux de bord, mais suffisant pour une SASU simple avec peu de transactions.

**Prix :** 80€/mois  
**Idéal pour :** SASU débutante avec peu d'opérations

## Faut-il un expert-comptable en SASU ?

Légalement non, mais c'est **fortement recommandé** au moins pour le premier exercice. Les erreurs comptables en SASU peuvent entraîner des pénalités fiscales importantes. Pennylane facilite cette collaboration : votre expert-comptable accède directement à vos données.

## Notre recommandation

Pour une SASU en phase de démarrage avec peu d'opérations : **Indy Pro** (80€/mois) est suffisant.  
Pour une SASU en croissance avec un expert-comptable : **Pennylane** (Basique à 14 € HT/mois, Essentiel à 24 €) est la référence.

## En résumé

Le choix du logiciel comptable est une décision stratégique pour une SASU. Contrairement à l'auto-entreprise où un outil gratuit suffit, la SASU nécessite un investissement adapté à la complexité de ses obligations. Pennylane et Indy Pro sont les deux références, avec des positionnements complémentaires selon votre niveau d'activité.

## Points clés à retenir

Quelle que soit la solution choisie, l'objectif est le même : réduire le temps passé sur la comptabilité pour se concentrer sur l'activité. Pour une SASU en démarrage, commencez avec Indy Pro et migrez vers Pennylane quand votre activité se complexifie. L'investissement dans un bon logiciel comptable est toujours rentable face aux honoraires d'un expert-comptable qui fait tout manuellement.

Pour toute question spécifique à votre situation (holding, groupe de sociétés, activité internationale), un expert-comptable reste indispensable — mais les outils modernes réduisent considérablement ses honoraires.

## Notre recommandation par profil SASU

| Profil | Outil recommandé | Budget mensuel |
|---|---|---|
| SASU < 50 000€ CA | Indy | Environ 49 € HT/mois (Premium société) |
| SASU > 50 000€ CA | Pennylane | 30-60€/mois |
| SASU avec DAF externalisée | Pennylane + expert-comptable | 100-200€/mois |
| Holding + SASU opérationnelle | Pennylane Premium | Sur devis |

→ [Avis complet Pennylane 2027](/outils/pennylane)
→ [Comparer Pennylane vs Indy](/comparatifs/pennylane-vs-indy)
→ [Tous les logiciels de facturation et comptabilité](/comparatifs/logiciels-facturation)
`,
  },

  'meilleure-banque-pro-artisan': {
    title: 'Meilleur compte pro pour artisan 2027 : Shine ou Qonto ?',
    description: 'Quel compte pro choisir quand on est artisan, plombier, électricien ou maçon ? Dépôt d\'espèces, prix, intégrations : Shine ou Qonto, notre comparatif 2027.',
    tag: 'Bancaire',
    date: '2026-04-13',
    readTime: '4 min',
    content: `
## L'essentiel en deux phrases

Si vous encaissez des espèces sur vos chantiers, choisissez **Shine** : c'est la seule des deux grandes néobanques pro à les accepter, via des buralistes partenaires, et son offre de base est gratuite. Si vous êtes payé uniquement par virement et voulez des intégrations comptables poussées, **Qonto** est plus complet — mais n'accepte pas les espèces.

## Quelle banque pro choisir quand on est artisan en 2027 ?

Les artisans ont des besoins bancaires spécifiques : possibilité de déposer des espèces, gestion des acomptes et soldes, parfois un réseau d'agences physiques. Voici notre analyse pour vous aider à choisir.

## Les critères clés pour un artisan

**Dépôt d'espèces** : si vous encaissez des règlements en liquide de vos clients particuliers, c'est le critère décisif. Shine le propose via des buralistes ; Qonto ne le propose pas.

**Carte de paiement sans contact** : pour payer les matériaux chez vos fournisseurs sans avance de trésorerie.

**Virement rapide** : encaisser les acomptes et soldes de chantier rapidement est crucial pour votre trésorerie.

**Facturation intégrée** : certaines banques pro incluent un module de devis/factures qui peut vous éviter de payer un logiciel supplémentaire.

## Notre comparatif pour les artisans

### Shine — Le plus adapté si vous encaissez des espèces

**Points forts :**
- Dépôt d'espèces via un réseau de buralistes partenaires
- Offre Free gratuite en permanence, puis formule Start dès 9 € HT/mois en annuel
- Facturation intégrée
- Élu Service Client de l'Année 2026

**Point faible :** sous-comptes, intégrations comptables et gestion d'équipe moins poussés que chez Qonto

### Qonto — Le plus complet pour une activité qui se structure

**Points forts :**
- Intégrations comptables natives (Pennylane, Indy…) et sous-comptes
- Facturation intégrée
- Options pour les équipes
- Service client 7j/7

**Points faibles :** aucun dépôt d'espèces possible, et pas d'offre gratuite (dès 9 € HT/mois en annuel)

## Néobanque ou banque traditionnelle pour un artisan ?

Si vous encaissez régulièrement des règlements en espèces (dépannage, petits travaux...), deux options : une **banque traditionnelle** avec dépôt au guichet, ou **Shine**, qui accepte les espèces via un réseau de buralistes partenaires. **Qonto ne permet pas de déposer des espèces.**

En revanche, si vos clients paient principalement par chèque, virement ou carte, **Qonto** offre une expérience bien supérieure : moins de paperasse, meilleure interface, outils de gestion intégrés.

## Notre recommandation

Pour un artisan qui encaisse des espèces, ou qui démarre : **Shine**, seule des deux néobanques à accepter les espèces, avec une offre gratuite puis dès 9 € HT/mois.

Pour un artisan payé uniquement par virement, chèque ou carte, qui veut des intégrations poussées : **Qonto**, dès 9 € HT/mois en annuel.

## Ce qu'il faut retenir pour un artisan

Le choix de votre banque pro impacte directement votre quotidien. Si vous passez 10 minutes par semaine à gérer votre compte bancaire au lieu de 30 minutes avec une banque inadaptée, ça représente 13 heures par an gagnées. Multipliez ça par votre TJM et l'investissement dans une bonne néobanque est rentabilisé en quelques semaines.

Pensez également à vérifier les frais cachés : frais de virement sortant, frais de rejet de prélèvement, coût des chèques envoyés. Ces petits montants s'accumulent vite sur une année d'activité chargée.

## Notre sélection pour les artisans

**Pour un artisan BTP ou du bâtiment :**
**Shine** est le plus adapté si vous encaissez des espèces : il les accepte via un réseau de buralistes partenaires, prend les chèques, et propose une offre gratuite pour démarrer. **Qonto**, plus complet sur les intégrations avec les logiciels de devis et de facturation, n'accepte pas les espèces.

**Pour un artisan payé par virement, avec une activité qui se structure :**
**Qonto**, dès 9 € HT/mois en annuel, apporte des sous-comptes et les intégrations comptables les plus complètes.

**Pour séparer les comptes sans changer de banque :**
La loi vous autorise un simple compte courant dédié si votre CA annuel est inférieur à 10 000€ pendant 2 années consécutives.

→ [Comparer toutes les banques pro](/comparatifs/banques-pro)
→ [Faire une situation de travaux : méthode et exemple chiffré](/blog/facture-situation-travaux)
→ [Meilleur logiciel de devis pour artisan](/blog/meilleur-logiciel-devis-artisan)
`,
  },

  'alan-mutuelle-avis': {
    title: 'Alan pour les indépendants : ce que couvre la mutuelle, et ce qu\'il faut ajouter',
    description: 'Alan pour un freelance ou un auto-entrepreneur : formules et prix d\'appel, éligibilité Madelin, absence de prévoyance pour les indépendants. Ce qu\'il faut savoir avant de souscrire.',
    tag: 'Mutuelle',
    date: '2026-12-22',
    readTime: '3 min',
    content: `
## En bref

Alan est une mutuelle 100 % en ligne, accessible aux indépendants, avec des formules affichées à partir de 23 € par mois en prix d'appel. Pour un indépendant, deux points sont décisifs avant de souscrire : ses contrats sont éligibles à la déduction Madelin au régime réel, mais **Alan ne propose pas de prévoyance aux travailleurs indépendants** — il faut la prendre ailleurs.

Notre verdict noté, avec la grille de notation, est sur la [fiche Alan](/outils/alan). Cette page détaille ce que la mutuelle couvre concrètement pour un indépendant, et ce qu'il faut lui ajouter.

## Les formules pour indépendants

Alan affiche trois niveaux pour les travailleurs non salariés. Ce sont des prix « à partir de », pour un profil jeune et sans ayant droit : le tarif réel dépend de l'âge, du lieu de résidence et du foyer.

| Formule | Prix d'appel | Pour qui |
|---|---|---|
| Essentiel | Dès 23 €/mois | Peu de besoins en optique et en dentaire |
| Confort | Dès 34 €/mois | Soins courants et optique renforcés |
| Privilège | Dès 66 €/mois | Familles, gros postes de soins, dépassements d'honoraires |

Faites une simulation avec votre profil exact avant de comparer : l'écart entre prix d'appel et tarif réel peut être important.

## Ce que la mutuelle couvre bien

**Les démarches.** Tout se fait dans l'application : adhésion, carte de tiers payant, suivi des remboursements, attestations. Alan annonce des remboursements très rapides, souvent dès le lendemain pour les soins courants.

**La téléconsultation**, incluse dans les formules.

**Le libre choix des praticiens.** Alan n'impose pas de réseau de soins fermé : vous consultez qui vous voulez.

## Ce qu'il faut ajouter à côté

**Une prévoyance.** C'est la limite principale pour un indépendant. Alan ne propose pas de contrat de prévoyance aux travailleurs non salariés. Or un arrêt de travail signifie zéro facturation, et les indemnités journalières de la Sécurité sociale peuvent être nulles quand le revenu est faible, notamment en début de micro-entreprise. Prévoyez un contrat séparé, ou choisissez un assureur qui propose les deux, comme Wemind ou April.

**Une couverture dentaire renforcée, si vous en avez besoin.** Sur les postes lourds — prothèses, implants — d'autres gammes vont plus loin, comme la gamme Santé Pro d'April, qui monte jusqu'à 550 % de la base de remboursement.

## Alan et la loi Madelin

Les contrats indépendants d'Alan sont **éligibles à la loi Madelin**. Concrètement, la déduction ne concerne que les travailleurs non salariés **au régime réel** : entrepreneur individuel au réel, gérant d'EURL, gérant majoritaire de SARL. Elle passe par l'attestation fiscale annuelle fournie par l'assureur.

En micro-entreprise, il n'y a pas de déduction possible : l'abattement forfaitaire remplace les charges réelles. Le président de SASU, assimilé salarié, n'en relève pas non plus.

## Alan est-il fait pour vous ?

**Oui, si** vous voulez gérer votre santé entièrement depuis votre téléphone, avec des remboursements rapides, et que vous avez déjà prévu une prévoyance par ailleurs.

**Plutôt non, si** vous cherchez une seule offre qui couvre la santé et la perte de revenus, ou des garanties dentaires élevées.

→ [Notre fiche Alan : note, tarifs et verdict](/outils/alan)
→ [Alan ou Wemind : le duel détaillé](/comparatifs/alan-vs-harmonie)
→ [Le comparatif des mutuelles pour freelance](/comparatifs/mutuelles-freelance)
`,
  },


  'shine-vs-qonto': {
    title: 'Shine vs Qonto 2027 : comparatif complet des banques pro',
    description: 'Shine ou Qonto ? Comparatif détaillé des deux meilleures banques pro pour freelances et auto-entrepreneurs en 2027. Tarifs, fonctionnalités, verdict.',
    tag: 'Comparatif',
    date: '2026-04-10',
    readTime: '4 min',
    content: `
## Shine vs Qonto 2027 : quel compte pro choisir ?

Shine et Qonto sont les deux néobanques professionnelles les plus populaires en France pour les freelances et auto-entrepreneurs. Voici notre comparatif complet pour vous aider à choisir.

## Tableau comparatif rapide

| Critère | Shine | Qonto |
|---|---|---|
| Prix de départ | Gratuit (Free) | Dès 9 € HT/mois |
| IBAN français | ✓ | ✓ |
| Carte Visa/MC | ✓ | ✓ |
| Dépôt espèces | ✗ | ✓ (bureau tabac) |
| Dépôt chèques | ✓ (postal) | ✓ (postal) |
| Facturation intégrée | ✓ gratuite | ✓ gratuite |
| Essai gratuit | 30 jours | 30 jours |
| Nombre de clients | +100 000 | +500 000 |

## Shine : le choix économique et élégant

Shine se distingue par son interface particulièrement soignée et ses outils de gestion : catégorisation automatique des dépenses, épargne pro intégrée, accompagnement à la création d'entreprise. Son offre Free est gratuite en permanence, et c'est la seule des deux à accepter les dépôts d'espèces.

**Idéal pour :** freelances et auto-entrepreneurs cherchant une banque pro économique avec une belle expérience utilisateur.

## Qonto : le leader du marché

Qonto est la plus complète : intégrations comptables plus nombreuses, sous-comptes, options pour équipes (multi-utilisateurs, cartes dédiées). En revanche, elle n'accepte pas les espèces.

**Idéal pour :** artisans, commerçants (dépôt espèces), structures en croissance, utilisateurs voulant le leader du marché.

## Notre verdict

Pour un **freelance pure player sans cash** : Shine est parfait et moins cher.  
Pour un **artisan ou commerçant** qui encaisse des espèces : Qonto est indispensable.  
Pour une **activité en forte croissance** avec plusieurs collaborateurs : Qonto offre plus d'options.

## En résumé

Shine et Qonto sont tous deux d'excellentes néobanques professionnelles. Le choix dépend de deux critères : votre besoin de dépôt d'espèces et le niveau de fonctions avancées dont vous avez besoin. Si vous encaissez du liquide, Shine est le seul des deux à l'accepter, via des buralistes partenaires. Si vous voulez des intégrations comptables poussées et des sous-comptes, Qonto est plus complet.

## Notre recommandation finale

Pas de mauvais choix entre Shine et Qonto. Si vous devez déposer des espèces ou voulez un compte gratuit pour démarrer : Shine. Si vous voulez la banque pro la plus complète pour une activité qui se structure : Qonto. Les deux s'intègrent parfaitement avec Indy, Abby et les autres logiciels de comptabilité.

## Notre verdict final

**Choisissez Shine si :** vous démarrez, vous avez un budget serré, vous encaissez des espèces, ou vous voulez une interface simple et un service client réactif.

**Choisissez Qonto si :** vous avez des besoins avancés (multi-utilisateurs, cartes physiques multiples, intégrations comptables poussées), ou si vous gérez une équipe.

Les deux offrent 30 jours d'essai gratuit — testez-les et gardez celui qui vous correspond le mieux. La décision n'est pas irréversible.

→ [Avis complet Qonto 2027](/outils/qonto)
→ [Avis complet Shine 2027](/outils/shine)
→ [Toutes les banques pro pour freelances](/comparatifs/banques-pro)
`,
  },

  'mentions-obligatoires-facture-auto-entrepreneur': {
    title: 'Mentions obligatoires facture auto-entrepreneur 2027 : la liste',
    description: 'Quelles mentions doit contenir une facture d\'auto-entrepreneur en 2027 ? Guide complet avec modèle, erreurs à éviter et amendes encourues.',
    tag: 'Facturation',
    date: '2026-04-20',
    readTime: '5 min',
    content: `
## Pourquoi les mentions obligatoires sont cruciales

Une facture auto-entrepreneur mal rédigée n'est pas seulement un problème d'image : c'est une infraction fiscale. L'administration peut refuser la déductibilité de la TVA à votre client professionnel, et vous risquez une amende de **15 € par mention manquante**, avec un minimum de 75 € et un plafond de 25 % du montant de la facture.

En 2027, avec l'entrée en vigueur progressive de la **facturation électronique obligatoire**, il est d'autant plus important de maîtriser ces règles dès maintenant.

## Les mentions obligatoires pour toutes les factures

Quelle que soit votre activité, chaque facture doit comporter les éléments suivants :

### Informations sur vous (le vendeur)
- **Votre nom et prénom** (ou dénomination commerciale)
- **Votre adresse** professionnelle ou personnelle
- **Votre numéro SIRET** (14 chiffres)
- **Votre code APE/NAF**
- **La mention "Dispensé d'immatriculation au RCS et au RM"** si vous exercez une activité commerciale ou artisanale

### Informations sur votre client
- **Nom/raison sociale** du client
- **Adresse** de facturation du client
- **Numéro SIREN/SIRET** si le client est un professionnel

### Informations sur la transaction
- **Numéro de facture** (séquentiel, sans rupture ni doublon)
- **Date d'émission** de la facture
- **Date de la prestation** ou de livraison du bien
- **Description précise** des prestations ou produits (quantité, nature, prix unitaire HT)
- **Montant total HT**
- **Taux de TVA applicable** (ou mention de la franchise)
- **Montant total TTC**
- **Date d'échéance** et conditions de paiement
- **Pénalités de retard** (taux légal ou taux contractuel)
- **Indemnité forfaitaire de recouvrement** de 40 € (pour les factures B2B)

## La mention TVA : la plus souvent oubliée

Si votre chiffre d'affaires ne dépasse pas les seuils de franchise en base de TVA, vous **ne facturez pas la TVA**. Mais vous devez obligatoirement indiquer sur chaque facture :

> **« TVA non applicable, art. L. 233-3 du CIBS »**

Cette référence remplace l'ancienne « art. 293 B du CGI » depuis le 1er janvier 2027, à la suite du transfert des règles de TVA dans le code des impositions sur les biens et services (CIBS). L'ancienne mention reste admise jusqu'au 30 juin 2028 : inutile de refaire vos anciennes factures. [Tout savoir sur la nouvelle mention](/blog/mention-tva-non-applicable-2027)

Cette mention est indispensable. Son absence peut entraîner un redressement fiscal pour votre client.

### Les seuils de franchise TVA en 2027
- Prestations de services : **37 500 €** (seuil majoré : **41 250 €**)
- Vente de marchandises : **85 000 €** (seuil majoré : **93 500 €**)
- Professions libérales (CIPAV) : **37 500 €**

## Mentions spécifiques selon votre activité

### Si vous êtes artisan du bâtiment
- Mention de l'**assurance décennale** : nom de l'assureur, numéro de contrat, couverture géographique
- Taux de TVA applicable selon les travaux : **10 %** pour la rénovation, **20 %** pour le neuf

### Si vous exercez une profession réglementée
- Votre **numéro d'inscription à l'ordre** professionnel (médecins, architectes, experts-comptables…)

### Si vous faites de la sous-traitance
- Mention **"Autoliquidation de la TVA"** lorsque c'est le donneur d'ordre qui reverse la TVA

### Pour les avoirs
- La mention **"avoir"** explicite
- Le numéro de la facture d'origine
- Le motif du remboursement

## La numérotation : une règle souvent mal appliquée

La numérotation de vos factures doit suivre une **séquence chronologique continue et sans rupture**. Vous pouvez utiliser des préfixes (ex : 2026-001, 2026-002…) mais vous ne pouvez pas :

- Sauter un numéro (même si vous avez annulé une facture)
- Avoir deux factures avec le même numéro
- Reprendre une numérotation depuis 0 en milieu d'année

En cas de contrôle fiscal, des ruptures de numérotation sont un signal d'alerte immédiat. Un bon logiciel de facturation gère cette numérotation automatiquement.

## Modèle de facture conforme

Voici comment structurer votre facture :

**En-tête**
Votre nom — SIRET 123 456 789 00012 — Code APE 6201Z
Votre adresse — votre@email.fr

**Destinataire**
Nom du client — SIRET 987 654 321 00045
Adresse du client

**Corps de facture**
Facture n° 2026-007 — Date : 20 avril 2026
Prestation effectuée le : 18 avril 2026

| Désignation | Quantité | Prix unitaire HT | Total HT |
|---|---|---|---|
| Développement site web | 5 jours | 500,00 € | 2 500,00 € |

Total HT : 2 500,00 €
TVA non applicable, art. L. 233-3 du CIBS
**Total TTC : 2 500,00 €**

Règlement à 30 jours — En cas de retard : pénalités au taux légal en vigueur + indemnité forfaitaire de recouvrement de 40 €.

## Les erreurs les plus fréquentes

**1. Oublier le numéro SIRET du client** : obligatoire en B2B depuis 2020.

**2. Date de facture ≠ date de prestation** : les deux doivent figurer et peuvent être différentes.

**3. "Prestation de service" sans détail** : la description doit permettre d'identifier la prestation (pas juste "consulting").

**4. Absence de délai de paiement** : sans mention, le délai légal de 30 jours s'applique automatiquement.

**5. Oublier les pénalités de retard** : obligatoires sur toutes les factures B2B depuis 2009.

## Pourquoi utiliser un logiciel de facturation

Mémoriser et vérifier manuellement 15 mentions à chaque facture est fastidieux et source d'erreurs. **Abby** génère automatiquement des factures conformes, gère la numérotation séquentielle, et vous alerte si un champ obligatoire est manquant — dès sa version gratuite. [Voir notre comparatif des logiciels →](/comparatifs/logiciels-facturation)

Pour un investissement de 5 à 15 € par mois, vous êtes protégé contre des amendes potentielles bien plus élevées — et vos clients professionnels peuvent déduire sereinement la TVA.
`,
  },

  'tjm-developpeur-freelance': {
    title: "TJM développeur freelance : calculateur et tarifs moyens 2026",
    description: "Calculez votre TJM de développeur ou consultant freelance en micro-entreprise à partir du revenu net visé, et comparez-le aux tarifs moyens 2026 par spécialité. Cotisations 2027, jours facturables, TVA.",
    tag: 'Freelance',
    date: '2026-04-20',
    updatedAt: '2026-12-22',
    readTime: '6 min',
    content: `
## Qu'est-ce que le TJM et pourquoi c'est la clé de votre activité freelance

Le **Taux Journalier Moyen (TJM)** est le tarif que vous facturez pour une journée de travail. C'est le levier principal de votre revenu en tant que développeur freelance : une erreur de 50 € sur votre TJM représente 10 000 € de revenus perdus sur une année.

Fixer son TJM est l'une des questions les plus stressantes quand on se lance. Trop bas, vous vous sous-valorisez et envoyez un mauvais signal. Trop haut, vous risquez de perdre des missions. Voici comment trouver le bon équilibre en 2026.

## Les TJM moyens par spécialité en 2026

Les tarifs varient significativement selon votre spécialité, votre expérience et la région.

### Développement Back-end
- **Junior (0–3 ans)** : 300–450 €/jour
- **Confirmé (3–7 ans)** : 450–650 €/jour
- **Senior (7+ ans)** : 650–900 €/jour

Technologies les mieux rémunérées : Java/Kotlin, Go, Rust, Node.js avec expertise cloud.

### Développement Front-end
- **Junior** : 280–400 €/jour
- **Confirmé** : 400–580 €/jour
- **Senior** : 580–800 €/jour

React, Vue.js et Angular restent les technologies les plus demandées. Les profils TypeScript senior sont très recherchés.

### Développement Full-stack
- **Junior** : 320–460 €/jour
- **Confirmé** : 460–680 €/jour
- **Senior** : 680–950 €/jour

La polyvalence est très appréciée des ESN et des startups, qui préfèrent souvent un seul profil compétent.

### DevOps / Cloud / SRE
- **Confirmé** : 550–800 €/jour
- **Senior / Architect** : 800–1 100 €/jour

AWS, GCP, Azure, Kubernetes, Terraform : les profils infrastructure cloud sont parmi les mieux payés du marché.

### Mobile (iOS / Android)
- **Confirmé** : 450–650 €/jour
- **Senior** : 650–900 €/jour

### Data / ML / IA
- **Data Engineer** : 500–750 €/jour
- **Data Scientist** : 550–800 €/jour
- **ML Engineer** : 650–950 €/jour

La demande explose avec la généralisation des projets IA en entreprise.

## Calculer votre TJM : partez du revenu que vous visez

La bonne méthode part du **revenu net mensuel** que vous voulez vous verser, puis remonte vers le chiffre d'affaires nécessaire. En micro-entreprise, les cotisations se calculent sur le chiffre d'affaires et vos frais ne sont pas déductibles : il faut donc les ajouter avant de diviser par les jours facturés.

- **Chiffre d'affaires** = (revenu net annuel + frais) ÷ (1 − taux de cotisation)
- **TJM** = chiffre d'affaires ÷ jours facturés

[[calculateur-tjm]]

### Exemple concret

Vous visez **4 000 € net par mois**, avec **3 000 € de frais par an** et **180 jours facturés**. Un développeur en micro-entreprise relève en général des professions libérales non réglementées : **25,6 %** de cotisations sur le chiffre d'affaires.

- **Chiffre d'affaires nécessaire** : (48 000 + 3 000) ÷ (1 − 0,256) ≈ **68 550 €**
- **TJM minimum** : 68 550 ÷ 180 ≈ **381 € par jour**

Ce montant est avant impôt sur le revenu, sauf si vous avez opté pour le versement libératoire (2,2 % du chiffre d'affaires en libéral), que le calculateur peut inclure.

### Les jours facturables : l'erreur classique

Beaucoup de développeurs freelances calculent leur TJM sur 220 jours (tous les jours ouvrés de l'année). C'est une erreur. En réalité, vous devez retirer :

- **25 jours** de congés (vous y avez droit !)
- **10–15 jours** de prospection et de temps non facturé entre les missions
- **5–10 jours** de formation et montée en compétences
- **5 jours** de gestion administrative, compta, etc.

**Total réaliste : 170–190 jours facturables** selon votre organisation.

## Micro-entrepreneur ou portage salarial : l'impact sur votre TJM

Le statut juridique change significativement le calcul.

**Micro-entrepreneur** : cotisations de 25,6 % du CA pour un développeur en libéral non réglementé (21,2 % s'il relève des prestations commerciales BIC). Simple, mais pas de déduction de charges, pas de protection chômage. Adapté jusqu'à 83 600 € de CA.

**SASU / EURL** : plus de frais de gestion (~2 000–4 000 €/an de comptable), mais vous pouvez vous verser des dividendes et optimiser la fiscalité au-delà de 50 000 € de revenu net.

**Portage salarial** : la société de portage gère tout (facturation, cotisations, assurance). En contrepartie, elle prélève 5 à 10 % de votre CA. Vous gardez vos droits au chômage. TJM à appliquer en conséquence.

## Comment négocier votre TJM

### Ancrez haut dès le départ

Dans une négociation, la première offre ancre toute la suite. Commencez toujours 10 à 15 % au-dessus de votre TJM minimum. Votre interlocuteur négociera à la baisse — autant partir avec de la marge.

### Ne justifiez pas votre tarif

Évitez les phrases comme "je demande X parce que j'ai Y années d'expérience". Vous êtes payé pour la valeur que vous apportez, pas pour le temps passé à vous former. Parlez de **résultats** et de **livrables**.

### Pratiquez la rareté maîtrisée

"J'ai actuellement une fenêtre disponible de 3 mois à partir de fin mai" vaut mieux que "je cherche des missions". La perception de rareté justifie un TJM plus élevé.

### Révisez annuellement

Vos compétences progressent, la demande évolue, l'inflation grignote votre pouvoir d'achat. Augmentez votre TJM de 5 à 10 % par an, en anticipant la discussion avec vos clients récurrents 1 à 2 mois avant le renouvellement.

## Gérer sa facturation quand on est développeur freelance

Une fois votre TJM fixé, il faut le facturer correctement. Les développeurs freelances travaillent souvent en régie (facturation mensuelle au nombre de jours travaillés), ce qui nécessite :

- Un **suivi du temps** précis pour ne pas perdre de jours facturables
- Une **facturation mensuelle automatisée** pour ne jamais oublier d'émettre une facture
- La gestion des **bons de commande** et des renouvellements de mission

**Freebe** est le logiciel le plus utilisé par les développeurs freelances en France pour ces raisons : suivi du temps intégré, facturation mensuelle en 2 clics, et gestion complète des missions et contrats. Essayez-le 2 mois gratuitement.

## Les plateformes pour trouver des missions au bon TJM

Pour valider votre positionnement tarifaire, comparez-vous sur :

- **Malt** : le baromètre des TJM freelance en France, avec statistiques par métier
- **Comet** : spécialisé tech, profils bien filtrés, TJM souvent plus élevés
- **Talent.io** : bonne réputation pour les profils senior
- **LinkedIn** : indispensable pour les missions en direct (sans commission)

Les missions en direct (sans plateforme) permettent généralement de facturer 10 à 20 % de plus, car vous supprimez la commission de l'intermédiaire.

## Gérer sa facturation en tant que développeur freelance

Une fois votre TJM fixé, il faut émettre des factures conformes et suivre vos paiements. Les développeurs freelances ont des besoins spécifiques :

- **Freebe** : suivi du temps par mission, rentabilité par client, facturation automatisée — idéal pour les développeurs en mission longue
- **Abby** : facturation rapide, déclarations URSSAF intégrées — pour ceux qui veulent aller vite
- **Pennylane** : pour les profils avec fort CA ou en SASU — collaboration expert-comptable

→ [Comparer les logiciels de facturation pour développeurs](/logiciel-facturation-freelance-developpeur)
→ [Calculer mes cotisations sur mon TJM](/calculateur-urssaf)
→ [Guide complet du développeur freelance](/developpeur-freelance)
`,
  },




  'acre-auto-entrepreneur': {
    title: 'ACRE auto-entrepreneur 2027 : conditions, taux de 25 % et demande sous 60 jours',
    description: 'ACRE pour les auto-entrepreneurs : depuis le 1er juillet 2026, l\'exonération passe à 25 %, la demande est obligatoire sous 60 jours et l\'aide est réservée à certains publics. Conditions, taux et démarche.',
    tag: 'Administratif',
    date: '2026-12-22',
    readTime: '5 min',
    content: `
## En bref

- **Création depuis le 1er juillet 2026** : l'ACRE réduit vos cotisations de **25 %** pendant 12 mois (vous payez 75 % du taux normal).
- **Création avant le 1er juillet 2026** : vous gardez l'ancien taux, **50 %** d'exonération, jusqu'à la fin de vos 12 mois.
- L'ACRE n'est **plus automatique** : la demande doit être faite auprès de l'Urssaf dans les **60 jours** suivant le début d'activité. Passé ce délai, le droit est perdu.
- Elle est réservée à certains publics (demandeurs d'emploi, jeunes, bénéficiaires de minima sociaux, zones prioritaires…).

Ces règles viennent de la loi de financement de la Sécurité sociale pour 2026 et du décret n° 2026-69 du 6 février 2026.

## Qu'est-ce que l'ACRE ?

L'ACRE (Aide à la Création et à la Reprise d'une Entreprise) est une exonération partielle de cotisations sociales pendant la première année d'activité. Pour un auto-entrepreneur, elle prend la forme d'un **taux de cotisation réduit** appliqué directement au chiffre d'affaires déclaré.

Elle reste utile pour démarrer, mais elle est nettement moins généreuse qu'avant : l'économie a été divisée par deux pour les nouvelles micro-entreprises.

## Qui peut en bénéficier ?

Il faut remplir **au moins une** de ces conditions (liste résumée, la liste complète est sur urssaf.fr) :

- être **demandeur d'emploi** indemnisé, ou non indemnisé inscrit à France Travail depuis au moins 6 mois sur les 18 derniers mois ;
- être **bénéficiaire du RSA** ou de l'allocation de solidarité spécifique (ASS) ;
- avoir **entre 18 et 25 ans**, ou moins de 30 ans si vous êtes reconnu travailleur handicapé ou si vous n'avez pas assez travaillé pour ouvrir des droits au chômage ;
- créer en **quartier prioritaire de la politique de la ville (QPV)** ou en **zone France Ruralités Revitalisation (ZFRR ou ZFRR+)** ;
- reprendre une entreprise en difficulté, ou en être salarié.

Si vous quittez un CDI pour vous lancer sans être demandeur d'emploi, vous n'êtes en principe pas éligible.

Vous ne pouvez pas non plus en bénéficier si vous avez déjà eu l'ACRE dans les **trois années précédentes**.

## Quel taux de cotisation avec l'ACRE ?

| Activité | Taux normal | ACRE, création depuis le 1er juillet 2026 | ACRE, création avant |
|---|---|---|---|
| Vente de marchandises (BIC) | 12,3 % | 9,3 % | 6,2 % |
| Prestations de services artisanales et commerciales (BIC) | 21,2 % | 15,9 % | 10,6 % |
| Libéral non réglementé (BNC, SSI) | 25,6 % | 19,2 % | 12,8 % |
| Libéral réglementé (CIPAV) | 23,2 % | 17,4 % | 11,6 % |

**Exemple :** un développeur freelance (libéral SSI) qui facture 3 000 € par mois paie normalement 768 € de cotisations. Avec l'ACRE, pour une création depuis le 1er juillet 2026, il paie **576 €**, soit **192 € d'économie par mois** et environ **2 300 € sur la première année**. Avec l'ancien taux, l'économie était de 384 € par mois.

Pour faire le calcul avec votre propre chiffre d'affaires et le bon taux, utilisez le [calculateur de cotisations URSSAF](/calculateur-urssaf).

## Comment faire la demande ?

1. **Déclarez votre activité** sur le guichet unique de l'INPI.
2. **Préparez le justificatif** de votre situation (attestation France Travail, notification RSA, justificatif de domicile en QPV ou ZFRR…).
3. **Déposez la demande auprès de l'Urssaf**, dans les **60 jours** suivant la date de début d'activité indiquée sur votre justificatif de création. Le mieux est de la faire le jour même.

Un dossier incomplet ou déposé en retard est refusé, même si vous remplissez les conditions.

## Combien de temps dure l'exonération ?

L'exonération court pendant **12 mois** à partir du début d'activité. Ensuite, vous revenez automatiquement au taux normal : prévoyez cette hausse dans votre trésorerie, elle représente 6,4 points de chiffre d'affaires pour un libéral SSI.

## ACRE et versement libératoire

L'ACRE porte uniquement sur les **cotisations sociales**. Si vous avez opté pour le versement libératoire de l'impôt sur le revenu, son taux ne change pas.

## Les erreurs à éviter

**Laisser passer les 60 jours.** C'est l'erreur la plus coûteuse : une fois le délai dépassé, il n'y a pas de rattrapage.

**Se fier à un ancien simulateur.** Beaucoup d'outils et d'articles appliquent encore 50 % d'exonération. Pour une création récente, c'est 25 %.

**Confondre ACRE et ARCE.** L'ARCE est une aide de France Travail qui verse une partie de vos allocations chômage en capital. Les deux sont distinctes et peuvent se cumuler.

## Gérer ses déclarations pendant l'ACRE

Un logiciel comme **Abby** ou **Indy** prépare vos déclarations de chiffre d'affaires et affiche les cotisations à prévoir. Vérifiez simplement que le taux ACRE paramétré correspond à votre date de création. [Comparer les logiciels de facturation →](/comparatifs/logiciels-facturation)
`,
  },

  'cfe-auto-entrepreneur': {
    title: 'CFE auto-entrepreneur 2027 : montant, exonération et paiement',
    description: 'Tout comprendre sur la CFE pour les auto-entrepreneurs en 2027 : qui la paie, comment est-elle calculée, quelles exonérations et comment la payer.',
    tag: 'Fiscalité',
    date: '2026-04-20',
    readTime: '4 min',
    content: `
## Qu'est-ce que la CFE ?

La Cotisation Foncière des Entreprises (CFE) est un impôt local que doivent payer la quasi-totalité des entreprises françaises, y compris les auto-entrepreneurs. Elle est calculée sur la valeur locative des biens utilisés pour l'activité professionnelle et est due à la commune où vous exercez.

Beaucoup d'auto-entrepreneurs sont surpris de la recevoir car elle est souvent oubliée dans les simulations de charges — et sa première réception peut représenter plusieurs centaines d'euros.

## Qui paie la CFE ?

Tous les auto-entrepreneurs sont soumis à la CFE **sauf** s'ils bénéficient d'une exonération.

**Exonération la première année d'activité :** Vous êtes automatiquement exonéré de CFE l'année de création de votre auto-entreprise. Aucune démarche n'est nécessaire.

**Exonération permanente si votre CA est très faible :** Si votre chiffre d'affaires annuel est inférieur à **5 000 €**, vous êtes exonéré de CFE.

**Exonérations spécifiques :**
- Artisans qui réalisent principalement un travail manuel
- Certaines activités agricoles
- Établissements situés en zone franche urbaine (ZFU) ou zone de revitalisation rurale (ZRR)
- Micro-entrepreneurs vendant des produits de leur fabrication artisanale (sous conditions)

## Comment est calculée la CFE ?

La CFE est calculée sur la base de la **valeur locative des locaux** utilisés pour votre activité. Si vous exercez depuis votre domicile (cas très fréquent pour les auto-entrepreneurs), c'est la valeur locative d'une fraction de votre logement qui sert de base.

Chaque commune fixe ses propres taux d'imposition, ce qui explique pourquoi la CFE varie fortement d'une ville à l'autre.

**CFE minimum :** Lorsque la valeur locative est faible ou que vous exercez à domicile, une cotisation minimum s'applique. Son montant dépend de votre CA de l'avant-dernière année :

| CA N-2 | CFE minimum 2026 (fourchette indicative) |
|---|---|
| Moins de 10 000 € | 237 à 565 € |
| De 10 001 à 32 600 € | 237 à 1 130 € |
| De 32 601 à 100 000 € | 237 à 2 374 € |
| De 100 001 à 250 000 € | 237 à 3 957 € |

Ces montants varient selon les communes. La CFE exacte vous est notifiée chaque année par l'administration fiscale.

## Quand payer la CFE ?

La CFE est à payer **chaque année au 15 décembre**. Elle est prélevée automatiquement si vous avez activé le prélèvement automatique, sinon vous devez effectuer le paiement via votre espace professionnel sur impots.gouv.fr.

**Première CFE :** La première CFE est due en décembre de l'année suivant votre création (pas l'année de création, où vous êtes exonéré).

**Avis de CFE :** L'avis vous est envoyé en novembre. Ne l'ignorez pas : le non-paiement entraîne des pénalités de 10 % du montant dû.

## Comment déclarer et payer sa CFE ?

1. Connectez-vous à votre espace professionnel sur **impots.gouv.fr**
2. Accédez à la section "Mes services > CFE"
3. Consultez votre avis de CFE dès novembre
4. Payez en ligne avant le 15 décembre (virement, prélèvement, ou télépaiement)

**Attention :** La CFE est due même si vous n'avez réalisé aucun chiffre d'affaires l'année concernée (sauf si votre CA de l'avant-dernière année était inférieur à 5 000 €).

## CFE et cotisations sociales : attention à ne pas confondre

La CFE est souvent confondue avec les cotisations sociales (URSSAF). Ce sont deux choses très différentes :

- **Cotisations URSSAF** : prélevées sur votre CA, déclarées mensuellement ou trimestriellement, financent votre protection sociale
- **CFE** : impôt local, dû annuellement en décembre, aucun rapport avec votre CA de l'année en cours

## Bien provisionner la CFE

Beaucoup d'auto-entrepreneurs sont pris au dépourvu par la CFE car elle arrive en décembre, souvent sans y avoir pensé. Pour éviter la mauvaise surprise :

- Provisionnez environ **30 à 50€ par mois** dès votre deuxième année d'activité
- Notez le 15 décembre dans votre calendrier fiscal
- Ouvrez votre espace sur impots.gouv.fr dès votre création pour ne pas manquer les avis

Un logiciel comme **Abby** vous aide à suivre vos provisions et vos charges fiscales annuelles pour ne jamais être surpris. [Découvrir Abby →](/outils/abby)
`,
  },

  'note-frais-auto-entrepreneur': {
    title: 'Note de frais auto-entrepreneur 2027 : ce qui est déductible (et ce qui ne l\'est pas)',
    description: 'Peut-on faire des notes de frais en tant qu\'auto-entrepreneur ? Frais déductibles, indemnités kilométriques, repas... La réponse complète pour 2027.',
    tag: 'Fiscalité',
    date: '2026-04-20',
    readTime: '4 min',
    content: `
## La grande question : peut-on déduire ses frais en auto-entreprise ?

C'est l'une des questions les plus fréquentes des auto-entrepreneurs : peut-on déduire ses frais professionnels de son chiffre d'affaires ? La réponse est claire mais souvent mal comprise.

**En régime micro-entrepreneur, vous ne pouvez PAS déduire vos frais réels de votre chiffre d'affaires.** Le régime micro applique un abattement forfaitaire censé couvrir vos charges :
- **71 %** d'abattement pour la vente de marchandises
- **50 %** pour les prestations de services BIC
- **34 %** pour les prestations de services BNC (professions libérales)

Cet abattement est appliqué automatiquement pour calculer votre bénéfice imposable. En échange, vous ne pouvez déduire aucune charge réelle, quelle qu'elle soit.

## Qu'est-ce qu'une "note de frais" en auto-entreprise ?

Techniquement, **les auto-entrepreneurs ne font pas de notes de frais au sens salarial du terme.** La note de frais est un remboursement de frais par un employeur à son salarié. En auto-entreprise, vous êtes votre propre patron.

En revanche, vous pouvez **refacturer vos frais à vos clients** — c'est différent et tout à fait légal.

## Le remboursement de frais par votre client

Si vous avez engagé des dépenses pour le compte d'un client (déplacement chez lui, matériaux achetés pour sa commande, hébergement pour une mission en déplacement), vous pouvez les lui **refacturer au prix réel** en les ajoutant à votre facture.

Ces remboursements de frais sont ensuite **exclus de votre chiffre d'affaires déclarable** à l'URSSAF, à condition de les indiquer séparément sur votre facture et de conserver les justificatifs.

**Exemple :** Vous facturez une mission de conseil à 2 000 € + 350 € de frais de déplacement remboursés par le client. Vous déclarez 2 000 € de CA à l'URSSAF, et non 2 350 €.

**Condition impérative :** Les frais refacturés doivent correspondre à des dépenses réelles, justifiées par des factures ou tickets, et correspondre exactement aux sommes engagées (pas de marge).

## Les indemnités kilométriques : cas particulier

Si vous utilisez votre véhicule personnel pour des déplacements professionnels, vous pouvez **facturer des indemnités kilométriques à vos clients** selon le barème officiel de l'administration fiscale.

**Barème 2026 pour un véhicule de 5 CV :**
- Jusqu'à 5 000 km : **0,636 €/km**
- De 5 001 à 20 000 km : (d × 0,357) + 1 395 €
- Au-delà de 20 000 km : 0,427 €/km

*Source : Brochure pratique 2026 — impots.gouv.fr. Barème non revalorisé par rapport à 2025.*

Ces indemnités kilométriques refacturées suivent les mêmes règles : elles ne rentrent pas dans votre CA déclarable si elles correspondent à des frais réels et sont indiquées séparément sur la facture.

## Repas et restaurants : déductibles ?

Non, en régime micro, les frais de repas ne sont pas déductibles de votre CA. Même si vous déjeunez avec un client pour discuter affaires, ce repas ne peut pas être déduit.

En revanche, si votre client rembourse vos frais de repas dans le cadre d'une mission, ces remboursements peuvent être exclus du CA déclarable selon les mêmes règles.

## Matériel et équipement : déductibles ?

Non. Votre ordinateur, votre téléphone professionnel, votre logiciel de facturation — aucune de ces dépenses ne peut être déduite de votre CA en régime micro.

C'est l'un des inconvénients majeurs du régime micro pour les activités à fort investissement. Si vos charges réelles dépassent régulièrement l'abattement forfaitaire (50 % pour les services), il peut être pertinent d'envisager une structure différente (EI au réel, SASU).

## Quand faut-il envisager un autre régime ?

Si vos charges professionnelles réelles représentent plus que l'abattement forfaitaire, vous payez plus d'impôts que nécessaire. Ce calcul mérite d'être fait avec un expert-comptable.

**Exemple :** Vous réalisez 50 000 € de CA en prestations de services. L'abattement de 50 % vous donne un bénéfice imposable de 25 000 €. Mais si vos charges réelles (matériel, locaux, formation, déplacements) s'élèvent à 30 000 €, votre bénéfice réel n'est que de 20 000 €. En régime micro, vous payez des impôts sur 25 000 €, pas sur 20 000 €.

## Bien gérer sa facturation et ses remboursements

Pour facturer correctement vos frais refacturables et les exclure de votre CA déclarable, vous devez :
1. Les indiquer sur une ligne séparée dans vos factures
2. Conserver tous les justificatifs
3. Ne pas les inclure dans votre total CA lors de vos déclarations URSSAF

**Abby** et **Freebe** permettent de créer des lignes de frais remboursables sur vos factures, séparées de votre prestation principale, pour faciliter ce suivi. [Voir notre comparatif des logiciels →](/comparatifs/logiciels-facturation)
`,
  },

  'facture-situation-travaux': {
    title: "Situation de travaux : modèle gratuit, exemple et calcul",
    description: "Générateur de situation de travaux gratuit : saisissez vos postes et l'avancement, obtenez le cumul, la TVA, la retenue de garantie et le net à payer, prêt à imprimer en PDF.",
    tag: 'Facturation',
    date: '2026-09-25',
    readTime: '11 min',
    content: `
## Qu'est-ce qu'une situation de travaux ?

La situation de travaux — aussi appelée **facture de situation**, **facture d'avancement** ou **décompte de situation** — est un document de facturation intermédiaire utilisé dans le bâtiment. Elle permet de facturer un chantier **au fur et à mesure de son avancement**, sans attendre la livraison finale.

C'est l'outil de trésorerie central des artisans qui réalisent des chantiers longs : maçons, plombiers, électriciens, charpentiers, peintres, carreleurs. Sur un chantier de trois mois, attendre la fin pour être payé signifie avancer la totalité des matériaux et de la main-d'œuvre. La situation de travaux évite ça.

**Le principe** : à intervalles réguliers (souvent mensuels), vous constatez le pourcentage réalisé de chaque poste du devis, et vous facturez la différence avec ce que vous avez déjà facturé.

## Générateur de situation de travaux gratuit

Saisissez les postes de votre devis et leur avancement : le document se calcule en direct et s'imprime ou s'enregistre en PDF. Aucune inscription, aucune donnée transmise — tout reste dans votre navigateur.

[[generateur-situation-travaux]]

## Situation de travaux ou facture classique ?

| | Facture classique | Situation de travaux |
|---|---|---|
| Moment d'émission | À la fin de la prestation | En cours de chantier, périodiquement |
| Base de calcul | Prestation complète | Pourcentage d'avancement par poste |
| Cumul | Sans objet | Cumulatif depuis le début du chantier |
| Document de référence | La commande | Le devis initial signé |
| Retenue de garantie | Rare | Fréquente (5 %) |
| Clôture | La facture est le solde | Facture de solde + PV de réception |

## Exemple chiffré complet

Prenons un chantier de rénovation à **45 000 € HT**, avec un devis signé comportant quatre postes.

**Le devis initial**

| Poste | Montant HT |
|---|---|
| Démolition et évacuation | 6 000 € |
| Gros œuvre / maçonnerie | 18 000 € |
| Plomberie et électricité | 13 000 € |
| Finitions (peinture, sols) | 8 000 € |
| **Total HT** | **45 000 €** |

**Situation n° 1 — fin du mois 1**

La démolition est terminée, le gros œuvre est entamé à 30 %.

| Poste | Devis HT | Avancement | Cumul HT |
|---|---|---|---|
| Démolition | 6 000 € | 100 % | 6 000 € |
| Gros œuvre | 18 000 € | 30 % | 5 400 € |
| Plomberie / élec. | 13 000 € | 0 % | 0 € |
| Finitions | 8 000 € | 0 % | 0 € |
| **Cumul travaux** | | | **11 400 €** |

Calcul de la situation n° 1 :
- Cumul des travaux réalisés : **11 400 € HT**
- Déjà facturé antérieurement : **0 €**
- **À facturer cette situation : 11 400 € HT**
- TVA 10 % : 1 140 €
- **Total TTC : 12 540 €**
- Retenue de garantie 5 % du TTC : − 627 €
- **Net à payer : 11 913 €**

**Situation n° 2 — fin du mois 2**

| Poste | Devis HT | Avancement | Cumul HT |
|---|---|---|---|
| Démolition | 6 000 € | 100 % | 6 000 € |
| Gros œuvre | 18 000 € | 90 % | 16 200 € |
| Plomberie / élec. | 13 000 € | 50 % | 6 500 € |
| Finitions | 8 000 € | 0 % | 0 € |
| **Cumul travaux** | | | **28 700 €** |

Calcul de la situation n° 2 :
- Cumul des travaux réalisés : **28 700 € HT**
- Déjà facturé (situation n° 1) : **11 400 €**
- **À facturer cette situation : 17 300 € HT**
- TVA 10 % : 1 730 €
- **Total TTC : 19 030 €**
- Retenue de garantie 5 % du TTC : − 951,50 €
- **Net à payer : 18 078,50 €**

**Situation n° 3 et solde — fin du mois 3**

Le chantier est terminé, tous les postes sont à 100 %.

- Cumul des travaux réalisés : **45 000 € HT**
- Déjà facturé (situations 1 et 2) : **28 700 €**
- **À facturer au solde : 16 300 € HT**
- TVA 10 % : 1 630 €
- **Total TTC : 17 930 €**
- Retenue de garantie 5 % du TTC : − 896,50 €
- **Net à payer : 17 033,50 €**

**Retenue de garantie totale consignée : 2 475 €** (5 % de 49 500 € TTC), restituée un an après la réception si aucune réserve n'a été formulée, ou une fois les réserves levées.

**La règle à retenir** : chaque situation facture le **cumul réalisé moins le cumul déjà facturé**. Jamais le montant de la période isolément — sinon vous perdez la traçabilité et le client ne peut pas vérifier.

## Le modèle : ce que doit contenir le document

Reprenez cette structure. Chaque bloc est attendu par un maître d'ouvrage ou un maître d'œuvre.

**En-tête**
- Vos coordonnées complètes, SIRET, forme juridique
- Coordonnées du client (et du maître d'œuvre le cas échéant)
- Mention **« Situation de travaux n° X »** et numéro de facture séquentiel
- Date d'émission et période couverte
- Référence du devis initial et du marché
- Adresse du chantier

**Corps — le tableau d'avancement**

Une ligne par poste du devis, avec cinq colonnes : libellé, montant du devis HT, pourcentage d'avancement cumulé, montant cumulé HT, montant de la période.

**Pied — le décompte**
- Cumul des travaux HT
- Moins : montant des situations antérieures
- = Montant HT de la présente situation
- TVA (en détaillant si plusieurs taux)
- Montant TTC
- Moins : retenue de garantie (5 % du TTC, sauf autre base prévue au contrat)
- **Net à payer**

**Mentions légales**
- Date d'échéance et délai de paiement
- Taux des pénalités de retard
- Indemnité forfaitaire de recouvrement de **40 €**
- Si franchise en base : « TVA non applicable, art. L. 233-3 du CIBS » (ou l'ancienne mention « art. 293 B du CGI », admise jusqu'au 30 juin 2028)
- Coordonnées bancaires

## La retenue de garantie

C'est le point qui pose le plus de questions.

**Ce que c'est** : le maître d'ouvrage peut conserver jusqu'à **5 %** de chaque situation, en garantie de la bonne exécution — à condition que le contrat le prévoie. Ce n'est pas une remise : c'est une somme qui vous est due mais consignée.

**Durée** : un an à compter de la réception des travaux. Passé ce délai, et si aucune réserve n'a été formulée ou si toutes les réserves ont été levées, la somme doit vous être restituée.

**L'alternative** : vous pouvez remplacer la retenue par une **caution bancaire de bonne exécution**. Vous encaissez alors 100 % de chaque situation, et votre banque se porte garante. Utile quand la trésorerie est tendue, mais la caution a un coût.

**Sur quelle base ?** La loi du 16 juillet 1971 plafonne la retenue à 5 % du montant des paiements sans préciser expressément la base : la pratique dominante l'applique au **montant TTC** de la situation, et si votre contrat prévoit une autre base, c'est lui qui fait foi. La TVA reste due sur la totalité : la retenue se déduit après le TTC.

## La TVA sur les situations de travaux

Le taux dépend de la nature des travaux, pas du type de facture :

| Taux | Cas d'application |
|---|---|
| **5,5 %** | Travaux de rénovation énergétique sur logement de plus de 2 ans |
| **10 %** | Travaux d'amélioration, transformation, entretien sur logement de plus de 2 ans |
| **20 %** | Construction neuve, logement de moins de 2 ans, locaux professionnels |

Un même chantier peut mélanger plusieurs taux — c'est courant en rénovation. Dans ce cas, **détaillez la TVA par taux** dans le pied de la situation. Une facture qui globalise des taux différents est irrégulière.

Pour les taux réduits sur logement de plus de 2 ans, portez la **mention de certification** sur le devis ou la facture (voir plus bas). En cas de contrôle, c'est elle qui justifie le taux appliqué.

## Les erreurs qui coûtent cher

**Facturer la période au lieu du cumul.** C'est l'erreur n° 1. Le client doit pouvoir rapprocher chaque situation du devis initial. Sans cumul, le contrôle est impossible et le paiement traîne.

**Numérotation non séquentielle.** Vos situations doivent suivre la même numérotation que vos autres factures, sans rupture ni doublon. C'est une obligation fiscale.

**Oublier la référence au devis.** Sans référence au marché initial, votre situation n'a pas de base contractuelle opposable.

**Dépasser l'avancement réel.** Facturer 80 % d'un poste réalisé à 50 % est une surfacturation. En cas de litige ou de liquidation du client, c'est vous qui êtes exposé.

**Accepter une retenue non prévue au contrat.** Sans clause, aucune retenue n'est opposable — et elle ne peut jamais dépasser 5 %.

**Ne pas dater la période couverte.** Le client doit savoir ce que couvre la situation.

## Facture de solde et réception

La dernière situation est la **facture de solde**. Elle reprend :
- Le cumul total des travaux réalisés
- L'ensemble des situations antérieures
- Les éventuels travaux supplémentaires, avenants et révisions de prix
- Le solde restant dû

Elle est généralement accompagnée du **procès-verbal de réception** signé par le client, avec ou sans réserves. C'est ce PV qui déclenche le point de départ de la garantie de parfait achèvement et du délai de restitution de la retenue de garantie.

## Facturation électronique : ce qui change

Depuis le **1er septembre 2026**, toutes les entreprises assujetties à la TVA doivent pouvoir **recevoir** des factures électroniques via une plateforme agréée. À partir du **1er septembre 2027**, les TPE et micro-entreprises devront **émettre** leurs factures B2B au format structuré (Factur-X, UBL ou CII).

Concrètement pour un artisan : vos situations de travaux adressées à des clients professionnels ou à des maîtres d'ouvrage publics devront transiter par une plateforme agréée. Un PDF envoyé par email ne suffira plus. Les factures aux particuliers ne sont pas concernées.

→ [Tout comprendre sur la facturation électronique](/blog/facturation-electronique-auto-entrepreneur)

## Gérer ses situations avec un logiciel

Faire ses situations sous Excel fonctionne sur un chantier. Sur cinq chantiers en parallèle, avec des avancements différents par poste, des cumuls à reporter et plusieurs taux de TVA, l'erreur devient mécanique.

Un logiciel adapté aux artisans doit gérer nativement :
- La création d'une situation **à partir du devis signé**, avec report automatique des postes
- Le calcul automatique des **cumuls et du reste à facturer**
- La **retenue de garantie** ligne à ligne
- Les **taux de TVA multiples** sur un même document
- Le suivi de ce qui est facturé, payé, et en attente par chantier

**Abby** est le plus complet sur ce point pour les artisans : situations liées au devis initial, cumuls automatiques, gestion de la retenue de garantie et des taux multiples, et conformité à la facturation électronique. La version gratuite couvre déjà l'essentiel.

→ [Voir Abby pour les artisans](/logiciel-facturation-artisan)
→ [Guide complet de l'artisan du bâtiment](/artisan-btp)
→ [Comparatif des logiciels de facturation](/comparatifs/logiciels-facturation)
→ [Guide complet de l'électricien indépendant](/electricien)

## Questions fréquentes

**À quelle fréquence émettre une situation de travaux ?**
Le plus souvent mensuellement. La fréquence doit être prévue au marché ou au devis. Sur un chantier court, une situation à mi-parcours et un solde suffisent.

**Une situation de travaux est-elle une vraie facture ?**
Oui. C'est une facture à part entière, avec numérotation séquentielle, TVA exigible et obligation comptable. Ce n'est ni un devis ni un acompte.

**Quelle différence entre acompte et situation de travaux ?**
L'acompte est versé **avant** l'exécution, sur la base d'un pourcentage du marché. La situation facture des travaux **déjà réalisés**, constatés par un avancement. Les deux peuvent coexister : l'acompte se déduit alors des premières situations.

**Peut-on refuser une retenue de garantie ?**
Elle se négocie au moment du devis, pas après. Vous pouvez proposer une caution bancaire de bonne exécution en substitution — c'est un droit prévu par la loi de 1971 sur les retenues de garantie dans les marchés de travaux privés.

**Que faire si le client conteste l'avancement ?**
Faites constater l'avancement contradictoirement, idéalement par le maître d'œuvre, et faites signer le constat. Sur les chantiers importants, prévoyez au marché une clause de constat contradictoire mensuel.

**Un auto-entrepreneur peut-il faire des situations de travaux ?**
Oui, sans restriction. Attention simplement au plafond de 83 600 € de CA annuel en prestation de services, vite atteint sur des chantiers cumulés.

→ [Meilleur logiciel de facturation pour artisan](/logiciel-facturation-artisan)
→ [Guide complet de l'artisan du bâtiment](/artisan-btp)
→ [Les mentions obligatoires sur une facture](/blog/mentions-obligatoires-facture-auto-entrepreneur)
→ [Quel taux de TVA appliquer sur vos travaux : 5,5 %, 10 % ou 20 % ?](/blog/tva-travaux-10-ou-20)
→ [Retenue de garantie : calcul, durée et restitution](/blog/retenue-de-garantie-travaux)
`,
  },

  'meilleur-logiciel-devis-artisan': {
    title: 'Meilleur logiciel de devis pour artisan 2027 — Comparatif',
    description: 'Quel logiciel pour créer des devis en tant qu\'artisan en 2027 ? Abby, Indy, Freebe : comparatif des meilleurs outils de devis pour artisans et auto-entrepreneurs BTP.',
    tag: 'Comparatif',
    date: '2026-04-20',
    readTime: '5 min',
    content: `
## Pourquoi un logiciel de devis spécialisé pour les artisans ?

Créer un devis artisan sur Word ou Excel, c'est risqué : mentions légales manquantes, TVA mal appliquée, numérotation incorrecte. Un devis non conforme peut invalider votre contrat et compliquer les éventuels recours en cas de litige.

Pour les artisans, un bon logiciel de devis doit répondre à des besoins spécifiques que les outils généralistes ne couvrent pas toujours :

- **Dévis sur le chantier depuis mobile** : créer un devis chez le client, le faire signer sur écran et l'envoyer immédiatement
- **Catalogue produits/matériaux** : ne pas ressaisir les mêmes références à chaque devis
- **TVA multi-taux** : 10 %, 20 %, 5,5 % selon les travaux, sur la même facture
- **Conversion devis → facture** en un clic
- **Acomptes et situations de travaux** : facturation par avancement pour les gros chantiers
- **Mention assurance décennale** : obligatoire pour les artisans du bâtiment

## Notre sélection : les meilleurs logiciels de devis pour artisan

### 1. Abby — Notre recommandation pour les artisans

Abby est notre premier choix pour les artisans et auto-entrepreneurs du BTP. Conçu pour couvrir l'ensemble du cycle commercial (devis → signature → facture → paiement → comptabilité), il répond précisément aux besoins des professionnels du bâtiment.

**Points forts pour les artisans :**
- Application mobile iOS et Android complète : créez un devis sur le chantier, faites-le signer électroniquement par le client, envoyez-le par email — tout en quelques minutes
- Catalogue produits/services intégré : renseignez vos matériaux et prestations une fois, réutilisez-les en 2 clics
- Gestion native des situations de travaux liées à un devis initial
- TVA multi-taux sur la même facture (5,5 %, 10 %, 20 %)
- Mention de l'assurance décennale automatique sur les devis BTP
- Version gratuite permanente pour démarrer sans frais

**Tarifs :** Gratuit (devis et factures illimités) — 7,20 € HT/mois en annuel pour le plan Start (déclaration URSSAF, envoi des factures, acomptes)

### 2. Indy — L'option comptabilité automatisée

Indy est davantage orienté comptabilité que facturation pure, mais son module de devis est complet et suffisant pour la plupart des artisans. Son principal avantage : la connexion bancaire qui rapproche automatiquement vos encaissements de vos factures.

**Points forts :**
- Version gratuite très complète avec devis et factures illimités
- Connexion bancaire pour rapprochement automatique des paiements
- Interface claire et intuitive
- Déclarations URSSAF intégrées

**Limite pour les artisans :** moins adapté aux situations de travaux complexes et à la gestion de catalogues matériaux.

**Tarifs :** Gratuit (base) — à partir de 20€/mois (premium)

### 3. Pennylane — Pour les artisans avec fort volume

Si vous avez un CA significatif (au-delà de 60 000€/an) et travaillez avec un expert-comptable, Pennylane offre la vision financière la plus complète du marché.

**Points forts :**
- Comptabilité temps réel et collaboration expert-comptable
- Reporting financier avancé
- Gestion de la TVA et liasse fiscale

**Limite :** comptabilité complète coûteuse (Premium à 79 € HT/mois), moins adapté aux artisans qui cherchent avant tout à faire des devis rapidement sur le terrain.

## Comparatif rapide

| Critère | Abby | Indy | Pennylane |
|---|---|---|---|
| Devis sur mobile | ✅ Excellent | ✅ Bon | ✅ Bon |
| Situations de travaux | ✅ Natif | ⚠️ Basique | ✅ Complet |
| Catalogue matériaux | ✅ Oui | ❌ Non | ⚠️ Limité |
| TVA multi-taux | ✅ Oui | ✅ Oui | ✅ Oui |
| Version gratuite | ✅ Permanente | ✅ Permanente | ❌ 15j seulement |
| Prix départ | 0 €/mois | 0 €/mois | 0 € (micro), puis dès 7 € HT |

## Les mentions obligatoires dans un devis artisan

Un devis artisan a valeur de contrat dès qu'il est accepté et signé. Il doit obligatoirement mentionner :

- Vos nom, prénom et adresse professionnelle
- Votre numéro SIRET et code APE
- La date du devis et sa durée de validité
- Le nom et l'adresse du client
- La description détaillée des travaux (nature, quantité, prix unitaire HT)
- Le taux de TVA applicable par prestation
- Le montant total TTC
- Les conditions de paiement (acompte, délais)
- **Pour le bâtiment :** vos informations d'assurance décennale (assureur, numéro de contrat, couverture géographique)
- La mention "Devis gratuit et sans engagement" si c'est le cas

Un logiciel comme Abby génère automatiquement toutes ces mentions à partir de votre profil, sans risque d'oubli.

## Notre recommandation

Pour un artisan qui veut avant tout un logiciel simple, mobile et complet pour ses devis et factures : **Abby** est le mieux noté de notre comparatif pour ce besoin. Sa version gratuite couvre la facturation de base, et ses formules payantes démarrent à 7,20 € HT/mois en annuel.

[Découvrir Abby pour les artisans →](/logiciel-facturation-artisan)
[Voir notre comparatif complet logiciels de facturation →](/comparatifs/logiciels-facturation)
`,
  },

  'portage-salarial-vs-freelance': {
    title: 'Portage salarial vs freelance en 2027 : lequel choisir ?',
    description: 'Portage salarial ou statut freelance auto-entrepreneur ? Comparatif complet des deux options en 2027 : revenus, protection sociale, liberté et inconvénients.',
    tag: 'Juridique',
    date: '2026-04-20',
    readTime: '6 min',
    content: `
## Portage salarial ou freelance : une question fondamentale

Lorsqu'on souhaite travailler de manière indépendante, deux grands choix s'offrent à vous : créer votre propre structure (auto-entreprise, SASU, EURL) ou passer par le **portage salarial**. Ces deux options ont des implications très différentes sur votre rémunération nette, votre protection sociale et votre liberté administrative.

Ni l'une ni l'autre n'est objectivement "meilleure" — tout dépend de votre situation, vos priorités et votre profil d'activité.

## Qu'est-ce que le portage salarial ?

Le portage salarial est un dispositif hybride entre le salariat et l'indépendance. Vous négociez vos missions directement avec vos clients, comme un freelance. Mais c'est une **société de portage** qui signe le contrat avec le client, vous emploie en CDI ou CDD, et vous verse un salaire.

En échange, la société de portage prélève une commission de **5 à 10 % de votre chiffre d'affaires**.

**Qui gère quoi :**
- **Vous** : prospection, négociation commerciale, réalisation des missions
- **La société de portage** : facturation du client, contrat de travail, fiche de paie, déclarations sociales, assurances

## Les avantages du portage salarial

**Protection sociale complète.** C'est le principal avantage du portage. Vous bénéficiez du régime général de la Sécurité sociale comme un salarié : assurance maladie à taux plein, retraite complète, et surtout **droit au chômage** (ARE) si une mission se termine sans suite. Un freelance auto-entrepreneur n'a pas droit aux allocations chômage.

**Zéro gestion administrative.** Pas de création d'entreprise, pas de déclarations URSSAF, pas de comptabilité à tenir, pas de TVA à gérer. La société de portage s'occupe de tout — vous ne gérez que votre activité.

**Idéal pour tester l'indépendance.** Le portage salarial permet de démarrer une activité indépendante sans risque : vous gardez votre protection sociale, pouvez cumuler avec un emploi partiel, et revenez facilement au salariat si vous le souhaitez.

**Déduction des frais professionnels.** Contrairement au régime micro-entrepreneur, le portage salarial vous permet de déduire vos frais réels (matériel, formation, déplacements) avant calcul de la rémunération.

## Les inconvénients du portage salarial

**Commission prélevée.** La société de portage prélève entre 5 et 10 % de votre CA. Sur un TJM de 600 €/jour et 180 jours facturables par an (108 000 € de CA), cela représente 5 400 à 10 800 € par an qui ne vous reviennent pas.

**Revenus nets inférieurs.** Les charges sociales salariales et patronales sont élevées : votre salaire net représente généralement **45 à 50 % de votre CA HT** en portage, contre 50 à 65 % en auto-entreprise (hors impôts) selon votre taux de cotisations.

**Moins de liberté sur la structure.** Vous ne pouvez pas choisir votre régime fiscal, optimiser votre rémunération (salaire + dividendes en SASU), ni bénéficier de certains dispositifs fiscaux réservés aux entrepreneurs.

## Les avantages du statut freelance (auto-entrepreneur)

**Revenus nets potentiellement plus élevés.** En auto-entrepreneur, vous payez ~25,6 % de cotisations sociales sur votre CA (libéral BNC). Sur 108 000 € de CA, vous payez ~27 650 € de cotisations, soit 80 350 € avant impôt. En portage, votre salaire brut serait de ~65 000 € avant les charges salariales.

**Liberté totale.** Vous choisissez votre structure juridique, votre mode de facturation, vos tarifs, votre organisation. Vous êtes votre propre entreprise.

**Simple à créer.** L'auto-entreprise se crée en 24h sur guichet-unique.fr, gratuitement. Aucun frais de structure, aucune commission.

**Évolutif.** Vous pouvez passer en SASU ou EURL quand votre CA dépasse les plafonds micro, pour optimiser votre fiscalité.

## Les inconvénients du statut freelance

**Pas de droit au chômage.** Si vous perdez un client ou n'avez plus de mission, vous n'avez pas droit aux allocations chômage ARE. Vous devez constituer votre propre épargne de précaution.

**Gestion administrative à assumer.** Déclarations URSSAF mensuelles ou trimestrielles, comptabilité, TVA (si vous dépassez les seuils), fiscalité personnelle... Cela représente quelques heures par mois — un logiciel comme Abby ou Indy réduit cette charge à moins de 30 minutes/mois.

**Retraite plus faible.** Les droits à la retraite acquis en micro-entreprise sont généralement inférieurs à ceux du régime général. Il est conseillé de compenser via un PER (Plan d'Épargne Retraite) ou une assurance vie.

## Tableau comparatif synthétique

| Critère | Portage salarial | Auto-entrepreneur |
|---|---|---|
| Revenus nets / CA | 45–50 % | 50–65 % (avant IR) |
| Droit au chômage | ✅ Oui | ❌ Non |
| Gestion admin | ✅ Déléguée | ⚠️ À gérer (facile avec outil) |
| Commission | 5–10 % du CA | 0 % |
| Retraite | Régime général | Régime micro (plus faible) |
| Liberté | ⚠️ Limitée | ✅ Totale |
| Idéal pour | Transition, sécurité, 1ère mission | Activité pérenne, optimisation |

## Comment choisir ?

**Optez pour le portage salarial si :**
- Vous démarrez et souhaitez tester l'indépendance sans risque
- Vous êtes actuellement en CDI et cherchez à partir progressivement
- Votre activité est irrégulière et vous avez besoin du filet du chômage
- La gestion administrative vous pèse et vous préférez déléguer

**Optez pour le statut freelance si :**
- Vous avez déjà des clients et une activité régulière
- Vous voulez maximiser vos revenus nets
- Vous êtes à l'aise avec une gestion administrative simple (30 min/mois avec Abby)
- Vous souhaitez construire votre propre structure sur le long terme

## Le cas des développeurs et consultants IT

Pour les profils tech avec des TJM élevés (400–800 €/jour), le calcul est souvent en faveur de l'auto-entreprise ou de la SASU, car la commission du portage représente une somme significative. En revanche, le portage permet d'accéder à certaines ESN et grands comptes qui ne travaillent qu'avec des salariés.

Pour gérer efficacement votre activité freelance en IT : [voir notre article sur le TJM développeur freelance](/blog/tjm-developpeur-freelance)

## En résumé : portage ou freelance ?

| Critère | Auto-entrepreneur | Portage salarial |
|---|---|---|
| Protection sociale | Minimale | Assimilé salarié |
| Cotisations | 12-25% du CA | ~50% du CA brut |
| Liberté tarifaire | Totale | Totale |
| Accès clients ESN | Difficile | Facile |
| Gestion administrative | Logiciel suffisant | Zéro admin |
| Plafond | 83 600€ services | Aucun |

→ [Logiciels de facturation pour freelances](/comparatifs/logiciels-facturation)
→ [Calculer ses cotisations en freelance](/calculateur-urssaf)
→ [Guide complet du consultant freelance](/consultant-freelance)
`,
  },

  'tva-travaux-10-ou-20': {
    title: "TVA travaux 2027 : 5,5 %, 10 % ou 20 % ? Le guide artisan",
    description: "Quel taux de TVA appliquer sur vos travaux : 5,5 %, 10 % ou 20 % ? Conditions, logement de plus de 2 ans, attestation client, erreurs à éviter et cas pratiques 2027.",
    tag: 'Facturation',
    date: '2026-09-15',
    readTime: '9 min',
    content: `
## Les trois taux applicables aux travaux

C'est la question qui revient le plus souvent chez les artisans, et celle qui coûte le plus cher quand on se trompe : en cas de contrôle, **c'est vous qui payez le rattrapage**, pas le client.

| Taux | Cas d'application |
|---|---|
| **5,5 %** | Travaux de rénovation énergétique sur un logement achevé depuis plus de 2 ans |
| **10 %** | Travaux d'amélioration, transformation, aménagement ou entretien sur un logement achevé depuis plus de 2 ans |
| **20 %** | Tout le reste : construction neuve, logement de moins de 2 ans, locaux professionnels, piscines, équipements de loisir |

Le taux dépend de **trois paramètres** : la nature des travaux, l'ancienneté du logement, et son usage (habitation ou non).

## Condition n° 1 : un logement de plus de 2 ans

C'est le prérequis absolu pour les taux réduits. Le logement doit être **achevé depuis plus de deux ans** à la date de début des travaux.

Un logement livré en mars 2025 ne peut pas bénéficier du taux réduit avant mars 2027. Dans l'intervalle, tous les travaux sont à 20 %, même une simple peinture.

Le logement doit également être **affecté à l'habitation** : résidence principale ou secondaire, louée ou occupée par le propriétaire, peu importe. En revanche, un local commercial, un bureau ou un cabinet professionnel reste à 20 %.

## Condition n° 2 : la nature des travaux

**Taux de 10 % — amélioration, transformation, aménagement, entretien**

C'est le taux par défaut de la rénovation. Il couvre la très grande majorité des chantiers courants :
- Réfection de plomberie, d'électricité
- Pose de carrelage, parquet, peinture
- Remplacement d'une cuisine ou d'une salle de bains
- Réfection de toiture, ravalement
- Aménagement de combles

**Taux de 5,5 % — rénovation énergétique**

Réservé aux travaux améliorant la performance énergétique du logement, et aux travaux **indissociablement liés** :
- Isolation thermique des murs, combles, planchers
- Remplacement de fenêtres et portes-fenêtres
- Chaudières à haute performance, pompes à chaleur
- Chauffe-eau thermodynamique, appareils de régulation de chauffage

**Le piège des travaux induits** : si vous devez refaire une bande de placo après une isolation par l'intérieur, ce travail induit suit le taux de 5,5 %. Mais si vous en profitez pour repeindre toute la pièce, la peinture repasse à 10 %.

**Taux de 20 % — les exclusions**

Restent à 20 % même sur un logement ancien :
- La construction ou l'agrandissement qui augmente la surface de plancher de plus de 10 %
- Les piscines, saunas, équipements de loisir
- L'aménagement extérieur (terrasses, allées, clôtures, portails)
- Les gros équipements de cuisine et salle de bains (l'installation est à 10 %, mais le mobilier fourni reste à 20 %)
- La fourniture seule, sans pose

## La mention qui a remplacé l'attestation Cerfa

**Attention, la règle a changé et beaucoup d'articles en ligne sont périmés sur ce point.**

Jusqu'en février 2025, il fallait faire remplir au client une attestation Cerfa — le modèle 1300-SD pour les travaux touchant au gros œuvre, le 1301-SD dit « simplifié » pour les autres. **Ces deux formulaires ont été supprimés le 16 février 2025** par l'article 41 de la loi de finances 2025.

Ils sont remplacés par une **mention portée directement sur le devis ou la facture**, par laquelle le client certifie que les conditions sont réunies. L'administration n'a publié aucun modèle officiel : la rédaction est libre, mais le contenu ne l'est pas. La mention doit couvrir trois points.

Une formulation qui les couvre :

> Le client certifie que les travaux portent sur un local à usage d'habitation achevé depuis plus de deux ans, et qu'ils ne consistent pas en des travaux exclus du bénéfice du taux réduit au sens des articles 278-0 bis A et 279-0 bis du CGI.

**Ce que vous devez conserver** : une copie du devis ou de la facture portant cette mention, jusqu'au 31 décembre de la cinquième année suivant les travaux. C'est ce document qui justifiera le taux appliqué en cas de contrôle.

**Pour les chantiers antérieurs** : si le devis a été signé avant le 16 février 2025, l'attestation Cerfa que vous aviez fait remplir reste le justificatif valable. Conservez-la.

Sans mention ni attestation, l'administration redresse au taux de 20 % — et le rattrapage est à votre charge, même si le client était de bonne foi.

## Plusieurs taux sur un même chantier

C'est le cas le plus fréquent en rénovation, et il est parfaitement légal. Un chantier peut mélanger de l'isolation à 5,5 %, de la peinture à 10 % et une terrasse à 20 %.

**La règle** : détaillez la TVA **par taux** sur le devis et sur chaque facture. Une facture qui globalise des taux différents en une seule ligne de TVA est irrégulière.

Exemple sur une situation de travaux :

| Base HT | Taux | TVA |
|---|---|---|
| 8 000 € (isolation combles) | 5,5 % | 440 € |
| 12 000 € (plâtrerie, peinture) | 10 % | 1 200 € |
| 3 500 € (terrasse extérieure) | 20 % | 700 € |
| **23 500 €** | | **2 340 €** |
| **Total TTC** | | **25 840 €** |

Sur des chantiers longs facturés par situations, reporter ces ventilations manuellement à chaque étape est une source d'erreur majeure — c'est précisément ce qu'un logiciel gère à votre place.

→ [Comment faire une situation de travaux](/blog/facture-situation-travaux)

## Les erreurs qui coûtent cher

**Appliquer 10 % sans vérifier l'ancienneté du logement.** Demandez systématiquement la date d'achèvement. Un client peut se tromper de bonne foi.

**Oublier la mention de certification.** Depuis février 2025 elle remplace l'attestation Cerfa. Un taux réduit sans mention est indéfendable en contrôle.

**Facturer la fourniture seule à taux réduit.** Si vous vendez un radiateur sans le poser, c'est 20 %. Le taux réduit ne s'applique qu'à la prestation avec pose.

**Appliquer le taux du gros œuvre à toute la facture.** Chaque poste suit sa propre nature.

**Confondre résidence et local pro.** Un client qui exerce chez lui : seule la partie habitation bénéficie du taux réduit. Au prorata de la surface.

## Et si vous êtes en franchise de TVA ?

Un auto-entrepreneur en franchise en base **ne facture pas de TVA du tout**. La question du taux ne se pose donc pas : vous facturez en HT avec la mention obligatoire **« TVA non applicable, art. L. 233-3 du CIBS »** (l'ancienne mention « art. 293 B du CGI » reste admise jusqu'au 30 juin 2028).

Attention toutefois : vous ne récupérez pas non plus la TVA sur vos achats de matériaux. Sur un chantier à forte proportion de fournitures, ça peut vous désavantager face à un concurrent assujetti. Le calcul mérite d'être fait.

→ [Comprendre les seuils de TVA en auto-entreprise](/blog/tva-auto-entrepreneur)

## Questions fréquentes

**Qui est responsable en cas de mauvais taux ?**
Vous. L'administration redresse l'entreprise qui a émis la facture, pas le client. D'où l'importance de la mention de certification sur vos documents.

**Un logement de 2 ans et 1 mois ouvre-t-il droit au taux réduit ?**
Oui, dès lors que l'achèvement date de plus de deux ans au démarrage des travaux.

**Les travaux dans une résidence secondaire sont-ils éligibles ?**
Oui. La distinction principale/secondaire n'intervient pas, seul compte l'usage d'habitation.

**Et pour un logement mis en location ?**
Éligible également. C'est le propriétaire bailleur qui signe l'attestation.

**Le taux de 5,5 % s'applique-t-il aux panneaux solaires ?**
Le photovoltaïque relève de règles spécifiques selon la puissance installée. Renseignez-vous au cas par cas, l'erreur est fréquente sur ce poste.

## Gérer les taux multiples sans se tromper

Un logiciel de facturation adapté aux artisans applique le bon taux par ligne, ventile automatiquement la TVA sur le devis et sur chaque situation, et conserve la trace des attestations.

**Abby** gère nativement les taux multiples sur un même document ainsi que les situations de travaux — c'est le plus adapté au BTP parmi les outils que nous avons comparés. Sa version gratuite couvre déjà la facturation avec taux multiples.

→ [Voir Abby pour les artisans](/logiciel-facturation-artisan)
→ [Guide complet de l'artisan du bâtiment](/artisan-btp)
→ [Comparatif des logiciels de facturation](/comparatifs/logiciels-facturation)
`,
  },

  'retenue-de-garantie-travaux': {
    title: "Retenue de garantie : calcul gratuit, durée et restitution",
    description: "Calculez votre retenue de garantie en ligne : 5 % maximum, base TTC ou HT, net à encaisser et date de restitution un an après la réception. Règles, caution bancaire et démarches pour la récupérer.",
    tag: 'Facturation',
    date: '2026-09-15',
    updatedAt: '2026-12-22',
    readTime: '8 min',
    content: `
## Ce qu'est réellement la retenue de garantie

Sur un chantier de 45 000 € HT, soit 49 500 € TTC, jusqu'à 2 475 € ne vous seront pas versés à la fin des travaux. Ce n'est pas une remise, ni une pénalité : c'est une somme **qui vous est due**, mais consignée pendant un an.

La retenue de garantie est encadrée par la **loi n° 71-584 du 16 juillet 1971**. Le maître d'ouvrage peut conserver jusqu'à **5 %** du montant des travaux — calculés en pratique sur le TTC — en garantie de la levée des réserves éventuelles formulées à la réception.

C'est un mécanisme légitime — mais mal maîtrisé, il devient un trou de trésorerie permanent. Beaucoup d'artisans ne récupèrent jamais certaines retenues, simplement faute d'avoir suivi le calendrier.

## Le calcul exact

**5 % au maximum.** La loi du 16 juillet 1971 plafonne la retenue à 5 % du montant des paiements sans préciser expressément la base : la pratique dominante l'applique au **montant TTC** de la situation, et si votre contrat prévoit une autre base, c'est lui qui fait foi. La TVA reste due sur la totalité : la retenue se déduit après le TTC.

Reprenons un chantier à 45 000 € HT, avec une TVA à 10 %, facturé en trois situations :

| Situation | Montant HT | Montant TTC | Retenue 5 % | Net à payer |
|---|---|---|---|---|
| N° 1 | 11 400 € | 12 540 € | 627 € | 11 913 € |
| N° 2 | 17 300 € | 19 030 € | 951,50 € | 18 078,50 € |
| Solde | 16 300 € | 17 930 € | 896,50 € | 17 033,50 € |
| **Total** | **45 000 €** | **49 500 €** | **2 475 €** | **47 025 €** |

La retenue se prélève **sur chaque situation**, au fur et à mesure. Elle ne se déduit pas d'un seul coup à la fin.

Sur la facture, elle apparaît après le total TTC, en déduction, avec la mention explicite « Retenue de garantie 5 % » et le montant. Elle doit rester **visible et traçable** : c'est ce qui vous permettra d'en réclamer la restitution.

→ [Comment construire une situation de travaux](/blog/facture-situation-travaux)

[[calculateur-retenue-garantie]]

## La durée : un an, pas un jour de plus

Le point de départ est la **réception des travaux**, matérialisée par le procès-verbal signé.

- **Réception sans réserve** : la retenue doit vous être restituée à l'expiration du délai d'un an.
- **Réception avec réserves** : la retenue est conservée jusqu'à la levée des réserves. Une fois celles-ci levées et constatées, elle devient exigible.

À l'expiration du délai d'un an, **le maître d'ouvrage doit vous rembourser**, sauf s'il vous a notifié par lettre recommandée son opposition motivée. Sans opposition formelle dans le délai, la somme vous est due de plein droit.

**En pratique** : personne ne vous préviendra. Notez la date de réception de chaque chantier et programmez un rappel à 12 mois. C'est le geste administratif le plus rentable de votre activité.

## La caution bancaire : encaisser 100 % tout de suite

La loi de 1971 vous donne un droit dont peu d'artisans se servent : **remplacer la retenue de garantie par une caution bancaire de bonne exécution**.

Le principe : votre banque se porte garante à hauteur des 5 %. Le maître d'ouvrage ne retient rien, vous encaissez l'intégralité de chaque situation, et la banque n'interviendra que si des réserves non levées justifient une indemnisation.

**Les avantages** : votre trésorerie n'est pas amputée, et vous n'avez pas à courir après la restitution un an plus tard.

**Le coût** : généralement entre 0,5 % et 2 % du montant garanti, selon votre banque et votre ancienneté. Sur 2 250 € de garantie, comptez quelques dizaines d'euros — souvent moins cher que le coût réel d'une trésorerie immobilisée douze mois.

**Le point important** : cette substitution doit être **acceptée au moment de la signature du marché**, pas après. Négociez-la au devis.

## Marchés publics : des règles différentes

Sur un marché public, le régime est fixé par le CCAG Travaux :
- La retenue est également plafonnée à 5 %
- Elle est remboursée au plus tard **un mois après l'expiration du délai de garantie de parfait achèvement**
- La substitution par caution est un droit explicite du titulaire

Les délais de paiement sont par ailleurs encadrés (30 jours pour l'État et les collectivités), avec intérêts moratoires automatiques en cas de dépassement.

## Se faire restituer : la marche à suivre

**Étape 1 — Vérifiez la date.** Un an après la réception, la retenue est exigible s'il n'y a pas eu d'opposition motivée.

**Étape 2 — Envoyez une demande écrite.** Un simple courrier ou email rappelant la référence du marché, la date de réception, le montant retenu et les références de la facture correspondante. Dans la majorité des cas, ça suffit.

**Étape 3 — Relancez en recommandé.** Sans réponse sous quinze jours, passez en lettre recommandée avec accusé de réception, en mentionnant la loi du 16 juillet 1971 et en fixant un délai.

**Étape 4 — Mise en demeure.** Rappelez que les pénalités de retard et l'indemnité forfaitaire de 40 € s'appliquent également à cette somme.

**Étape 5 — Recours.** En dessous de 5 000 €, la procédure simplifiée devant le tribunal judiciaire est accessible sans avocat. Le dossier est généralement solide si votre PV de réception et vos factures sont en ordre.

## Les erreurs à ne pas commettre

**Retenir sans clause.** La retenue doit être prévue au contrat ; sans clause, elle n'est pas opposable.

**Dépasser 5 %.** C'est le plafond légal pour les marchés privés. Une clause prévoyant 10 % est inopposable.

**Ne pas faire signer le PV de réception.** Sans procès-verbal daté, le délai d'un an ne démarre jamais. C'est le scénario dans lequel les retenues ne sont jamais restituées.

**Oublier de la faire apparaître sur la facture.** Une retenue non tracée est une retenue que vous ne réclamerez pas.

**Ne pas suivre ses échéances.** Tenez un tableau : chantier, date de réception, montant retenu, date d'exigibilité. Trois colonnes qui valent plusieurs milliers d'euros par an.

## Questions fréquentes

**La retenue de garantie s'applique-t-elle aux particuliers ?**
Oui, elle est fréquente sur les marchés privés avec des particuliers. Elle doit être prévue au contrat ou au devis signé.

**Puis-je refuser la retenue de garantie ?**
Elle se négocie avant signature. Vous pouvez proposer la caution bancaire en substitution, c'est un droit prévu par la loi.

**Est-elle soumise à TVA ?**
La TVA est due sur le montant total de la facture, y compris la part retenue. La retenue se déduit après le TTC, elle ne diminue pas la base taxable.

**Que se passe-t-il si le client fait faillite ?**
Vous devenez créancier de la procédure pour le montant retenu. D'où l'intérêt de la caution bancaire sur les chantiers importants ou avec des clients dont la solidité est incertaine.

**Un auto-entrepreneur est-il concerné ?**
Oui, sans distinction de statut. Les règles sont identiques.

## Suivre ses retenues sans perdre le fil

Sur cinq ou dix chantiers par an, suivre manuellement les retenues, les dates de réception et les échéances de restitution devient vite ingérable.

Un logiciel de facturation orienté artisan gère la retenue de garantie ligne à ligne sur les situations, et conserve l'historique par chantier — ce qui vous permet de savoir à tout moment quelles sommes sont consignées et depuis quand.

→ [Voir Abby pour les artisans](/logiciel-facturation-artisan)
→ [Guide complet de l'artisan du bâtiment](/artisan-btp)
→ [Comparatif des logiciels de facturation](/comparatifs/logiciels-facturation)
`,
  },


  'facture-acompte-modele': {
    title: "Facture d'acompte : modèle gratuit, exemple et mentions obligatoires",
    description: "Générez gratuitement votre facture d'acompte en ligne : exemple chiffré, mentions obligatoires, TVA sur l'acompte et déduction sur la facture de solde. Modèle à jour 2027, imprimable en PDF.",
    tag: 'Facturation',
    date: '2026-09-16',
    updatedAt: '2026-12-22',
    readTime: '7 min',
    content: `
## L'essentiel en deux phrases

Une facture d'acompte est une facture à part entière, émise **avant** la livraison ou l'exécution, pour encaisser une partie du montant convenu. Elle est numérotée dans la même séquence que vos autres factures, la TVA y est exigible dès l'encaissement, et son montant se déduit de la facture finale.

[[generateur-facture-acompte]]

## Acompte, arrhes, avance : ne pas confondre

| Terme | Engagement | Si le client se rétracte |
|---|---|---|
| **Acompte** | Engagement ferme des deux parties | Le client reste tenu d'exécuter, l'acompte n'est pas perdu de droit |
| **Arrhes** | Faculté de dédit | Le client perd les arrhes, le vendeur rembourse le double s'il se rétracte |
| **Avance** | Simple avance de trésorerie | Remboursable, sans effet juridique sur le contrat |

En l'absence de précision écrite, une somme versée à la commande est **présumée être des arrhes** entre un professionnel et un particulier. Si vous voulez un engagement ferme, écrivez explicitement « acompte » sur le devis et sur la facture.

## Les mentions obligatoires

Une facture d'acompte comporte les mêmes mentions qu'une facture classique, plus deux spécificités :

- Le titre explicite **« Facture d'acompte »**
- La **référence au devis ou au bon de commande** correspondant
- Vos coordonnées, SIRET, forme juridique
- Les coordonnées du client
- Un **numéro séquentiel** pris dans la même série que vos autres factures
- La date d'émission
- La désignation de la prestation ou des biens concernés
- Le montant HT de l'acompte, le taux et le montant de TVA, le total TTC
- Le **montant total de la commande**, pour situer l'acompte
- Les conditions de paiement, pénalités de retard et indemnité de 40 €

Si vous êtes en franchise en base : mention **« TVA non applicable, art. L. 233-3 du CIBS »** (ou « art. 293 B du CGI », admise jusqu'au 30 juin 2028), sans TVA sur l'acompte.

## Le montant : y a-t-il une limite légale ?

**Aucun plafond légal** ne s'applique dans le cas général. L'acompte se négocie librement et figure au devis.

Les usages constatés :

| Secteur | Acompte courant |
|---|---|
| Travaux et chantiers | 30 % à la signature |
| Prestation intellectuelle longue | 30 à 50 % |
| Création sur mesure, développement | 40 à 50 % |
| Commande de matériel spécifique | Jusqu'à 100 % du coût des fournitures |

Le seul cas encadré concerne la vente à distance aux particuliers, où le professionnel doit livrer dans les 30 jours à défaut de date convenue.

## La TVA sur l'acompte

C'est le point qui pose le plus de questions, et il diffère selon la nature de l'opération :

- **Prestation de services** : la TVA est exigible **dès l'encaissement** de l'acompte. Vous la collectez et la reversez sur la période concernée.
- **Livraison de biens** : la TVA est en principe exigible à la livraison. Mais si vous la faites apparaître sur la facture d'acompte, elle devient exigible immédiatement.

Le taux appliqué à l'acompte est celui de la prestation finale. Sur un chantier à taux mixtes, ventilez l'acompte au prorata des postes concernés.

→ [Quel taux de TVA appliquer sur des travaux](/blog/tva-travaux-10-ou-20)

## Déduire l'acompte de la facture finale

La facture de solde doit faire apparaître le calcul complet, faute de quoi vous facturez deux fois la même somme.

Exemple sur une prestation à 6 000 € HT avec acompte de 30 % :

| Ligne | Montant |
|---|---|
| Prestation totale HT | 6 000 € |
| TVA 20 % | 1 200 € |
| **Total TTC** | **7 200 €** |
| Moins : acompte facturé le 12/03 (facture n° 2026-041) | − 2 160 € |
| **Net à payer** | **5 040 €** |

**Référencez toujours le numéro et la date de la facture d'acompte** dans cette déduction. C'est ce qui rend la chaîne vérifiable pour votre comptable et en cas de contrôle.

## Les erreurs fréquentes

**Émettre un simple « reçu » au lieu d'une facture.** Un acompte encaissé sans facture est une recette non justifiée. C'est un manquement comptable.

**Utiliser une numérotation à part.** Les factures d'acompte s'insèrent dans la séquence unique de vos factures. Une série parallèle crée une rupture de numérotation.

**Oublier de déduire l'acompte au solde.** L'erreur se voit vite côté client, mais elle vous fait passer pour approximatif — et si elle n'est pas détectée, vous encaissez indûment.

**Ne pas préciser « acompte » sur le devis.** Sans mention, la somme peut être requalifiée en arrhes, avec la faculté de dédit qui va avec.

**Rembourser un acompte en cas d'annulation sans vérifier le contrat.** Si le devis prévoit un acompte ferme, l'annulation par le client ne vous oblige pas nécessairement à restituer.

## Questions fréquentes

**Un auto-entrepreneur peut-il demander un acompte ?**
Oui, sans restriction. C'est même recommandé sur les prestations longues, pour limiter le risque d'impayé.

**Faut-il déclarer l'acompte dans son chiffre d'affaires ?**
Oui, dès son encaissement. En micro-entreprise, le CA est calculé sur les sommes encaissées, pas facturées : l'acompte entre dans la déclaration de la période où il a été reçu.

**Peut-on demander un acompte de 100 % ?**
Juridiquement rien ne l'interdit entre professionnels, mais c'est un frein commercial sérieux. Sur du matériel commandé spécifiquement pour un client, un acompte couvrant la fourniture est en revanche parfaitement admis.

**Que faire si le client ne paie pas l'acompte ?**
Ne démarrez pas la prestation. C'est la seule protection réelle. Un acompte impayé avant démarrage est un signal à ne pas ignorer.

→ [Que faire face à une facture impayée](/blog/facture-impayee-recouvrement)

## Automatiser ses acomptes

Sur des prestations récurrentes, gérer manuellement les acomptes, leur déduction au solde et le suivi de la TVA exigible devient une source d'erreur.

Les logiciels de facturation pour indépendants génèrent la facture d'acompte depuis le devis signé, et reportent automatiquement la déduction sur la facture finale avec la référence correcte.

→ [Comparatif des logiciels de facturation](/comparatifs/logiciels-facturation)
→ [Les mentions obligatoires sur une facture](/blog/mentions-obligatoires-facture-auto-entrepreneur)
`,
  },

  'facture-impayee-recouvrement': {
    title: "Facture impayée : relance, mise en demeure et recouvrement",
    description: "Que faire face à une facture impayée : calendrier de relance, modèle de mise en demeure, pénalités applicables et procédures judiciaires accessibles sans avocat.",
    tag: 'Gestion',
    date: '2026-09-16',
    readTime: '9 min',
    content: `
## L'essentiel en deux phrases

Face à un impayé, la séquence efficace est : relance amiable, puis mise en demeure par lettre recommandée, puis procédure judiciaire. L'injonction de payer coûte environ 35 € et se fait **sans avocat** — c'est la procédure que la plupart des indépendants ignorent alors qu'elle règle la majorité des dossiers.

## Le calendrier de relance

| Moment | Action | Canal |
|---|---|---|
| J+1 après échéance | Relance simple, ton neutre | Email |
| J+8 | Deuxième relance, rappel des pénalités | Email + téléphone |
| J+15 | Relance ferme avec décompte des pénalités | Email |
| J+30 | **Mise en demeure** | Lettre recommandée AR |
| J+45 | Injonction de payer ou référé | Tribunal |

Le facteur décisif est la **précocité**. Un impayé relancé à J+1 se récupère dans la grande majorité des cas ; passé trois mois, les chances chutent nettement. La gêne à relancer coûte plus cher que la relance elle-même.

## Ce que vous pouvez facturer en plus

Trois éléments sont dus **de plein droit**, sans avoir à les réclamer ni à les justifier — à condition qu'ils figurent sur votre facture d'origine :

**Les pénalités de retard.** Taux prévu au contrat, ou à défaut le taux directeur de la BCE majoré de 10 points. Elles courent dès le lendemain de l'échéance, sans rappel préalable.

**L'indemnité forfaitaire de recouvrement de 40 €.** Due automatiquement pour chaque facture en retard entre professionnels (art. L441-10 du Code de commerce). Elle est cumulable : dix factures en retard, dix fois 40 €.

**Les frais de recouvrement réels**, s'ils dépassent 40 € et que vous pouvez les justifier.

**Le point important** : ces mentions doivent figurer sur la facture initiale. Sans elles, vous perdez le bénéfice automatique. Un logiciel de facturation les ajoute systématiquement.

## La mise en demeure

C'est le pivot de la procédure. Elle marque juridiquement la mise en retard du débiteur, fait courir les intérêts moratoires, et constitue la pièce maîtresse de tout recours ultérieur.

Elle doit impérativement contenir :

- Le titre explicite **« Mise en demeure de payer »**
- Vos coordonnées complètes et celles du débiteur
- Les références précises : numéro de facture, date, montant
- Le **décompte détaillé** : principal, pénalités, indemnité de 40 €
- Un **délai impératif** de paiement (8 à 15 jours)
- L'annonce des suites judiciaires à défaut de règlement
- Date et signature

**Envoi en recommandé avec accusé de réception, impérativement.** L'AR est la preuve de réception, et c'est elle qui sera demandée par le tribunal.

Dans une proportion importante des dossiers, la mise en demeure suffit : elle signale au client que vous connaissez vos droits et que vous irez au bout.

## Les recours judiciaires

Trois procédures selon la situation, toutes accessibles sans avocat pour les montants courants.

### L'injonction de payer

**La plus utilisée, et la moins connue des indépendants.**

Procédure non contradictoire : le juge examine votre dossier sans que le débiteur soit entendu. Si votre créance est certaine, liquide et exigible — ce qui est le cas d'une facture acceptée et non contestée — il rend une ordonnance.

| | |
|---|---|
| Coût | Environ 35 € de frais de greffe |
| Avocat | Non obligatoire |
| Délai | Quelques semaines |
| Formulaire | Cerfa 12948 |
| Compétence | Tribunal de commerce si le débiteur est commerçant, tribunal judiciaire sinon |

Une fois l'ordonnance obtenue, vous la faites signifier par commissaire de justice. Le débiteur dispose d'un mois pour former opposition ; à défaut, l'ordonnance devient exécutoire et permet la saisie.

### Le référé provision

Quand la créance n'est **pas sérieusement contestable** et que vous voulez aller vite. Procédure contradictoire, décision en quelques semaines, exécutoire immédiatement.

### La procédure au fond

Réservée aux dossiers réellement litigieux, où le client conteste la prestation elle-même. Plus long, plus coûteux, avocat souvent nécessaire au-delà de 10 000 €.

## Prévenir plutôt que recouvrer

Les mesures qui réduisent réellement le risque :

**Demander un acompte.** Un client qui verse 30 % à la commande est engagé, et vous n'êtes pas exposé sur la totalité. C'est la protection la plus efficace.

**Vérifier la solvabilité.** Sur un montant important et un nouveau client, les avis de situation sur societe.com ou les comptes déposés donnent une première indication. Une entreprise en procédure collective se repère en deux minutes.

**Écrire les conditions de paiement.** Délai, pénalités, indemnité de 40 € : sur le devis et sur chaque facture.

**Facturer par étapes.** Sur une mission longue, un jalonnement mensuel limite l'exposition à un mois de travail au lieu de six.

**Relancer automatiquement.** La plupart des logiciels de facturation envoient les relances à J+1, J+8 et J+15 sans intervention. C'est la fonctionnalité la plus rentable de ces outils, et celle qu'on utilise le moins.

→ [Facture d'acompte : modèle et mentions](/blog/facture-acompte-modele)

## Questions fréquentes

**Quel délai de paiement puis-je imposer ?**
Entre professionnels, le plafond légal est de 60 jours à compter de la facture, ou 45 jours fin de mois. Vous pouvez prévoir plus court — 30 jours est courant chez les indépendants.

**Puis-je facturer des pénalités si je ne les avais pas mentionnées ?**
Les pénalités sont dues de plein droit même sans mention, car elles résultent de la loi. Mais leur absence sur la facture affaiblit votre position et complique le recouvrement. Mentionnez-les systématiquement.

**Combien de temps pour agir ?**
Cinq ans pour une créance entre professionnels, deux ans si le client est un particulier. Ce sont des délais longs, mais plus on attend, plus le recouvrement est difficile.

**Une société de recouvrement, est-ce utile ?**
Elle prélève généralement entre 10 et 25 % des sommes recouvrées. Sur des créances anciennes ou nombreuses, ça peut se justifier. Sur un impayé isolé et récent, l'injonction de payer à 35 € est nettement plus rentable.

**Et si le client a déposé le bilan ?**
Déclarez votre créance auprès du mandataire judiciaire dans les deux mois suivant la publication au BODACC. Passé ce délai, vous perdez tout droit sur la procédure.

## Gérer ses relances sans y penser

Le suivi manuel des échéances est ce qui fait qu'un impayé est découvert trois mois trop tard. Un logiciel de facturation signale les retards dès le lendemain de l'échéance et envoie les relances selon un calendrier défini une fois pour toutes.

→ [Comparatif des logiciels de facturation](/comparatifs/logiciels-facturation)
→ [Les mentions obligatoires sur une facture](/blog/mentions-obligatoires-facture-auto-entrepreneur)
`,
  },

  'autoliquidation-tva-sous-traitance-btp': {
    title: "Autoliquidation TVA sous-traitance BTP : qui facture quoi",
    description: "Autoliquidation de la TVA dans le bâtiment : qui est concerné, mention obligatoire sur la facture, déclaration côté sous-traitant et donneur d'ordre. Guide artisan 2027.",
    tag: 'Facturation',
    date: '2026-09-16',
    readTime: '8 min',
    content: `
## L'essentiel en deux phrases

Dans le bâtiment, un sous-traitant facture son donneur d'ordre **sans TVA** : c'est l'entreprise principale qui déclare et paie la TVA à la place du sous-traitant. Ce mécanisme est **obligatoire**, pas optionnel, et l'oubli de la mention sur la facture expose à une amende.

## Qui est concerné

Le dispositif s'applique quand **trois conditions sont réunies simultanément** :

1. Il s'agit de **travaux de construction** portant sur un bien immobilier
2. Ils sont réalisés en **sous-traitance** pour une entreprise principale
3. Le **donneur d'ordre est assujetti à la TVA** en France

Si l'une des trois manque, vous facturez normalement avec TVA.

**Les travaux visés** : construction, réfection, nettoyage, entretien, réparation et démolition d'immeubles, ainsi que les travaux publics et ouvrages de génie civil. Autrement dit, l'essentiel de l'activité du BTP.

**Ce qui n'est pas concerné** :

| Situation | TVA |
|---|---|
| Vous travaillez directement pour le maître d'ouvrage | TVA normale |
| Votre client est un particulier | TVA normale |
| Simple location de matériel sans opérateur | TVA normale |
| Fourniture de matériaux sans pose | TVA normale |
| Prestation intellectuelle (bureau d'études, architecte) | TVA normale |

## Côté sous-traitant : comment facturer

Vous facturez votre donneur d'ordre **hors taxes**, avec une mention obligatoire.

**La mention exacte à porter sur la facture :**

> Autoliquidation — TVA due par le preneur assujetti, art. L. 231-38 du CIBS

Seul le mot « Autoliquidation » est exigé ; la référence d'article est facultative mais utile. Depuis le 1er janvier 2027, la règle figure à l'article L. 231-38 du CIBS ; l'ancienne référence « article 283, 2 nonies du CGI » reste admise jusqu'au 30 juin 2028.

Sans cette mention, la facture est irrégulière. L'amende prévue est de **15 € par mention manquante**, plafonnée à 25 % du montant de la facture.

**Exemple de facture sous-traitant :**

| Ligne | Montant |
|---|---|
| Pose de cloisons — chantier Rue des Lilas | 8 400 € |
| **Total HT** | **8 400 €** |
| TVA | Autoliquidation |
| **Net à payer** | **8 400 €** |

Vous encaissez 8 400 €. Vous ne collectez aucune TVA sur cette opération, et vous n'en reversez aucune.

**Dans votre déclaration de TVA**, reportez ce montant sur la ligne « Autres opérations non imposables ». Il ne faut pas l'oublier : l'opération doit apparaître même si aucune TVA n'est due.

## Côté donneur d'ordre : la double écriture

L'entreprise principale déclare la TVA à la place du sous-traitant, selon un mécanisme qui est **neutre en trésorerie** :

- Elle porte le montant HT sur la ligne « Autoliquidation » de sa déclaration, et calcule la TVA correspondante — c'est la TVA **collectée**
- Elle déduit simultanément le même montant en TVA **déductible**, dans les conditions de droit commun

Sur 8 400 € au taux de 20 % : 1 680 € collectés, 1 680 € déduits. Solde nul.

L'objectif du dispositif n'est pas fiscal au sens du rendement : il vise à **lutter contre la fraude**, en évitant qu'un sous-traitant encaisse la TVA sans la reverser.

## Et si vous êtes en franchise en base ?

Point souvent mal compris : un sous-traitant en **franchise en base de TVA facture sans TVA de toute façon**. Le mécanisme d'autoliquidation ne s'applique pas à lui, puisqu'il n'y a pas de TVA à transférer.

Sa facture porte la mention habituelle :

> TVA non applicable, art. L. 233-3 du CIBS

Et non la mention d'autoliquidation. **Confondre les deux mentions est une erreur fréquente** et rend la facture irrégulière.

→ [Comprendre les seuils de TVA en auto-entreprise](/blog/tva-auto-entrepreneur)

## Les erreurs qui coûtent cher

**Facturer avec TVA alors que l'autoliquidation s'applique.** Le donneur d'ordre ne pourra pas déduire cette TVA, et vous devrez émettre un avoir puis refacturer. Perte de temps et crédibilité entamée.

**Oublier la mention.** 15 € par mention manquante, plafonnés à 25 % de la facture. Sur un volume de sous-traitance régulier, la note monte vite.

**Utiliser la mauvaise mention.** L'autoliquidation (art. L. 231-38 du CIBS, ex-283, 2 nonies du CGI) et la franchise (art. L. 233-3 du CIBS, ex-293 B du CGI) ne sont pas des synonymes.

**Appliquer l'autoliquidation à de la simple fourniture.** Vendre des matériaux sans les poser reste soumis à la TVA normale.

**Ne pas déclarer l'opération.** Même sans TVA due, le montant doit figurer dans votre déclaration.

**Appliquer l'autoliquidation à un client particulier.** Le dispositif suppose un preneur assujetti. Pour un particulier, TVA normale au taux applicable.

## Questions fréquentes

**Comment savoir si je suis en sous-traitance ?**
Vous êtes sous-traitant si vous exécutez tout ou partie d'un marché confié à une autre entreprise, pour le compte de celle-ci. Si vous contractez directement avec le propriétaire, vous êtes entreprise principale, pas sous-traitant.

**Un auto-entrepreneur est-il concerné ?**
Oui, s'il est assujetti à la TVA. En franchise en base, non : il facture sans TVA au titre de la franchise en base (art. L. 233-3 du CIBS, ex-293 B du CGI).

**Le contrat de sous-traitance est-il obligatoire ?**
La loi du 31 décembre 1975 impose que le sous-traitant soit accepté par le maître d'ouvrage et ses conditions de paiement agréées. C'est aussi ce qui conditionne votre action directe en paiement si l'entreprise principale ne vous règle pas.

**Et sur un marché public ?**
Le même mécanisme s'applique. Le sous-traitant accepté peut en outre bénéficier du paiement direct par la personne publique au-delà d'un certain seuil.

**Puis-je récupérer la TVA sur mes achats malgré l'autoliquidation ?**
Oui. Le fait de ne pas collecter de TVA en aval ne vous prive pas du droit à déduction sur vos achats, dès lors que vous êtes assujetti.

## Éviter l'erreur de mention

Le risque principal n'est pas la complexité du mécanisme, mais l'oubli ou l'erreur de mention sur une facture parmi cinquante.

Un logiciel de facturation orienté BTP permet de paramétrer un client en « sous-traitance » et applique alors automatiquement le régime et la mention correcte sur chaque document émis pour lui.

→ [Guide complet de l'artisan du bâtiment](/artisan-btp)
→ [Comparatif des logiciels de facturation](/comparatifs/logiciels-facturation)
`,
  },


  'penalites-de-retard-facture': {
    title: "Pénalités de retard : calcul, taux légal et mention obligatoire",
    description: "Comment calculer les pénalités de retard sur une facture impayée : taux applicable, indemnité forfaitaire de 40 €, mention obligatoire et sanctions en cas d'omission.",
    tag: 'Gestion',
    date: '2026-09-16',
    readTime: '7 min',
    content: `
## L'essentiel en deux phrases

Les pénalités de retard sont dues **de plein droit** dès le lendemain de la date d'échéance, sans qu'un rappel soit nécessaire. À défaut de taux prévu au contrat, le taux applicable est celui de la BCE majoré de 10 points, et s'y ajoute une indemnité forfaitaire de 40 € par facture.

## Le taux applicable

Trois situations, dans cet ordre :

| Situation | Taux |
|---|---|
| Un taux est prévu au contrat ou sur la facture | Ce taux s'applique |
| Aucun taux prévu | Taux de refinancement de la BCE + 10 points |
| Taux prévu trop bas | Plancher : 3 fois le taux d'intérêt légal |

Le taux convenu ne peut donc pas descendre sous trois fois le taux d'intérêt légal. Une clause prévoyant 1 % annuel serait inopposable.

En pratique, la plupart des indépendants reprennent la formule légale sur leurs factures — c'est le plus simple et c'est déjà dissuasif.

## Le calcul

La formule est proportionnelle au nombre de jours de retard :

**Pénalités = Montant TTC impayé × Taux annuel × (Nombre de jours de retard ÷ 365)**

Exemple sur une facture de 4 800 € TTC, échue depuis 45 jours, au taux BCE + 10 points (soit environ 12 % selon le taux BCE en vigueur) :

| Élément | Calcul | Montant |
|---|---|---|
| Pénalités de retard | 4 800 × 12 % × (45 ÷ 365) | 71,01 € |
| Indemnité forfaitaire | Forfait légal | 40,00 € |
| **Total dû en sus** | | **111,01 €** |

Les pénalités se calculent sur le montant **TTC**, pas sur le HT — c'est une erreur fréquente dans l'autre sens.

## L'indemnité forfaitaire de 40 €

Elle est due **automatiquement** pour chaque facture en retard entre professionnels, au titre de l'article L441-10 du Code de commerce. Vous n'avez ni à la justifier ni à prouver un préjudice.

Points importants :

- Elle est **cumulable par facture**. Dix factures en retard d'un même client, c'est dix fois 40 €.
- Elle ne s'applique **pas aux particuliers**, seulement entre professionnels.
- Si vos frais de recouvrement réels dépassent 40 €, vous pouvez réclamer le complément, à condition de le justifier.

## La mention obligatoire sur vos factures

Trois éléments doivent figurer sur chaque facture émise à un professionnel :

- Le **taux des pénalités de retard**
- Le **montant de l'indemnité forfaitaire de 40 €**
- La **date d'échéance** ou le délai de paiement

Une formulation qui couvre l'ensemble :

> Paiement à 30 jours date de facture. En cas de retard, pénalités au taux de refinancement de la BCE majoré de 10 points, exigibles sans rappel, et indemnité forfaitaire pour frais de recouvrement de 40 € (art. L441-10 du Code de commerce).

**La sanction de l'omission est lourde** : l'absence de ces mentions est punie d'une amende administrative pouvant atteindre 75 000 € pour une personne physique et 375 000 € pour une personne morale. Dans les faits, les contrôles visent surtout les entreprises structurées, mais le risque existe.

## Faut-il vraiment les appliquer ?

C'est la vraie question, et la réponse est nuancée.

Beaucoup d'indépendants mentionnent les pénalités sans jamais les facturer, par crainte de froisser un client. C'est défendable commercialement, mais gardez deux choses en tête.

D'abord, **la mention seule a un effet dissuasif**. Un client qui lit « exigibles sans rappel » sur votre facture sait que vous connaissez le cadre.

Ensuite, **les pénalités restent dues même si vous ne les réclamez pas immédiatement**. Vous pouvez parfaitement laisser courir sur un client habituel, puis les intégrer au décompte d'une mise en demeure si la situation se dégrade. Ne pas les facturer n'est pas y renoncer.

Le seuil raisonnable : les appliquer à partir de la deuxième relance restée sans réponse.

→ [Facture impayée : relance, mise en demeure et recouvrement](/blog/facture-impayee-recouvrement)

## Questions fréquentes

**Les pénalités sont-elles soumises à TVA ?**
Non. Les pénalités de retard et l'indemnité de 40 € sont des indemnités, pas la contrepartie d'une prestation. Elles sont hors champ de la TVA.

**Faut-il émettre une facture pour les pénalités ?**
Ce n'est pas une facture au sens strict puisqu'il n'y a pas de TVA. Un décompte détaillé joint à la relance ou à la mise en demeure suffit, mais le montant doit être comptabilisé en produit.

**Puis-je les appliquer à un client particulier ?**
Les pénalités oui, si elles sont prévues au contrat. L'indemnité forfaitaire de 40 € non : elle est réservée aux relations entre professionnels.

**Et si le client conteste la facture ?**
Une contestation sérieuse et motivée suspend en pratique l'exigibilité. Une contestation manifestement dilatoire, formulée après l'échéance, ne vous prive pas de vos droits.

**Un auto-entrepreneur est-il concerné ?**
Oui, sans distinction de statut. Les mentions sont obligatoires sur ses factures B2B au même titre que pour une société.

## Les faire figurer automatiquement

Le risque n'est pas de mal calculer les pénalités — c'est d'oublier les mentions sur une facture parmi cinquante, ce qui suffit à vous en priver dans le rapport de force.

Les logiciels de facturation pour indépendants intègrent ces mentions par défaut sur chaque document et calculent le décompte dès qu'une facture passe en retard.

→ [Comparatif des logiciels de facturation](/comparatifs/logiciels-facturation)
→ [Les mentions obligatoires sur une facture](/blog/mentions-obligatoires-facture-auto-entrepreneur)
`,
  },

  'facture-avoir-comment-faire': {
    title: "Facture d'avoir : dans quels cas l'émettre et comment la rédiger",
    description: "Facture d'avoir : erreur de facturation, annulation, remise ou retour. Mentions obligatoires, numérotation, régularisation de TVA et modèle à reprendre.",
    tag: 'Facturation',
    date: '2026-09-16',
    readTime: '7 min',
    content: `
## L'essentiel en deux phrases

Une facture d'avoir est une facture négative qui annule ou corrige tout ou partie d'une facture déjà émise. **Une facture émise ne se supprime jamais et ne se modifie jamais** : la seule correction admise est l'émission d'un avoir.

## Pourquoi on ne corrige jamais une facture

C'est le principe fondateur, et celui qui est le plus souvent enfreint.

Une facture entre dans une séquence numérotée continue. La supprimer ou la réécrire crée une rupture dans cette séquence, ce qui constitue une irrégularité comptable et fiscale. Si la facture erronée a déjà été transmise au client, elle est en outre entrée dans **sa** comptabilité.

L'avoir résout le problème proprement : il constate la correction, porte sa propre date, et laisse la trace complète de l'opération.

→ [Les règles de numérotation des factures](/blog/numerotation-factures-regles)

## Les cas qui justifient un avoir

| Situation | Type d'avoir |
|---|---|
| Erreur de montant, de taux de TVA ou de destinataire | Avoir total, suivi d'une nouvelle facture correcte |
| Annulation de la prestation ou de la commande | Avoir total |
| Remise commerciale accordée après facturation | Avoir partiel |
| Retour de marchandise | Avoir partiel ou total selon la quantité |
| Geste commercial après réclamation | Avoir partiel |
| Prestation partiellement non réalisée | Avoir partiel |

**Règle pratique** : si l'erreur porte sur un élément substantiel — montant, TVA, identité du client — émettez un avoir total et refacturez. Si elle porte sur un ajustement de prix, un avoir partiel suffit.

## Les mentions obligatoires

Un avoir reprend les mentions d'une facture classique, avec quatre spécificités :

- Le titre explicite **« Facture d'avoir »** ou **« Avoir »**
- Un **numéro pris dans la même séquence** que vos factures, sans série parallèle
- La **référence explicite à la facture d'origine** : son numéro et sa date
- Le **motif** de l'avoir, formulé clairement

Les montants sont exprimés en négatif, ou accompagnés de la mention « à déduire ». Les deux usages sont admis, mais restez cohérent.

## Modèle de décompte

Avoir partiel sur une facture de 3 200 € HT, pour une remise commerciale de 15 % :

| Ligne | Montant |
|---|---|
| Avoir sur facture n° 2026-087 du 04/09/2026 | |
| Motif : remise commerciale exceptionnelle | |
| Remise 15 % sur prestation de conseil | − 480,00 € HT |
| TVA 20 % | − 96,00 € |
| **Total avoir TTC** | **− 576,00 €** |

Le client déduit ce montant de son règlement, ou vous le remboursez si la facture était déjà payée.

## La régularisation de TVA

L'avoir vous permet de récupérer la TVA que vous aviez collectée à tort ou qui n'est plus due.

Concrètement, le montant de TVA figurant sur l'avoir vient **en diminution de votre TVA collectée** sur la période au cours de laquelle l'avoir est émis. Vous ne corrigez pas rétroactivement une déclaration passée : vous régularisez sur la période courante.

Côté client, la symétrie s'applique : il diminue d'autant sa TVA déductible.

**Si vous êtes en franchise en base**, la question ne se pose pas : pas de TVA sur la facture d'origine, donc pas de TVA sur l'avoir. La mention « TVA non applicable, art. L. 233-3 du CIBS » (ou l'ancienne « art. 293 B du CGI », admise jusqu'au 30 juin 2028) figure sur les deux documents.

## Les erreurs fréquentes

**Supprimer la facture erronée.** C'est l'erreur principale. Une facture émise reste dans la séquence, définitivement.

**Numéroter les avoirs à part.** Séquence unique avec les factures. Un préfixe distinctif est admis, mais la numérotation doit rester continue.

**Oublier la référence à la facture d'origine.** Sans elle, l'avoir est inexploitable pour votre comptable comme pour celui du client.

**Émettre un avoir sans motif.** Le motif justifie la régularisation de TVA. Son absence fragilise l'opération en cas de contrôle.

**Confondre avoir et note de crédit interne.** Un ajustement purement comptable n'est pas un avoir. L'avoir est un document commercial transmis au client.

## Questions fréquentes

**Un avoir a-t-il une date limite ?**
Pas de délai légal pour l'émettre, mais la régularisation de TVA doit intervenir dans le délai de reprise, soit deux ans. En pratique, émettez-le dès la constatation de l'erreur.

**Faut-il l'accord du client ?**
Non pour corriger une erreur de votre fait. Oui en pratique pour un avoir qui modifie le contenu de la prestation, ne serait-ce que pour éviter un désaccord.

**Peut-on faire un avoir sur une facture déjà payée ?**
Oui. Vous remboursez alors le montant correspondant, ou vous l'imputez sur la facture suivante avec l'accord du client.

**L'avoir entre-t-il dans mon chiffre d'affaires ?**
Il le diminue. En micro-entreprise, où le CA est calculé sur les encaissements, déduisez le montant remboursé de la période concernée.

**Un auto-entrepreneur peut-il émettre un avoir ?**
Oui, et il le doit, dans les mêmes conditions que toute autre structure.

## Générer un avoir sans risque d'erreur

Les logiciels de facturation créent l'avoir directement depuis la facture d'origine : la référence, le motif et la numérotation sont repris automatiquement, et la régularisation de TVA est calculée.

→ [Comparatif des logiciels de facturation](/comparatifs/logiciels-facturation)
→ [Facture d'acompte : modèle et mentions](/blog/facture-acompte-modele)
→ [Guide complet du graphiste freelance](/graphiste)
`,
  },

  'numerotation-factures-regles': {
    title: "Numérotation des factures : les règles à respecter en 2027",
    description: "Numérotation des factures : séquence continue, chronologie, séries distinctes autorisées et erreurs à ne pas commettre. Ce qu'exige réellement l'administration fiscale.",
    tag: 'Facturation',
    date: '2026-09-16',
    readTime: '6 min',
    content: `
## L'essentiel en deux phrases

Vos factures doivent porter un numéro **unique, chronologique et sans rupture de séquence**. C'est une obligation fiscale, pas une convention de confort : une numérotation trouée est le premier signal que cherche un contrôleur.

## Ce qu'exige la loi

L'article 242 nonies A de l'annexe II au Code général des impôts impose une numérotation fondée sur une **séquence chronologique continue**, sans rupture.

Trois conditions cumulatives :

| Exigence | Ce que ça veut dire |
|---|---|
| **Unique** | Deux factures ne peuvent jamais porter le même numéro |
| **Chronologique** | Les numéros suivent l'ordre des dates d'émission |
| **Continue** | Aucun trou dans la séquence, aucun numéro sauté |

Aucun format n'est imposé. Vous êtes libre de la présentation, tant que ces trois conditions sont respectées.

## Les formats qui fonctionnent

| Format | Exemple | Remarque |
|---|---|---|
| Séquentiel simple | 1, 2, 3, 4… | Le plus simple, parfaitement valable |
| Avec année | 2026-001, 2026-002 | Remise à zéro annuelle admise |
| Avec année et mois | 2026-09-001 | Pratique pour retrouver une facture |
| Avec préfixe | FA-2026-001 | Utile pour distinguer des avoirs (AV-2026-001) |

**La remise à zéro en début d'année est admise**, à condition que l'année figure dans le numéro. C'est l'usage le plus répandu et le plus lisible.

## Les séries distinctes

Vous pouvez tenir plusieurs séries en parallèle, à condition que ce soit **justifié par des conditions d'exercice particulières**. Les cas admis :

- Plusieurs **établissements** ou lieux d'activité distincts
- Des **catégories d'opérations** nettement différentes (par exemple ventes et prestations)
- Un **mandat de facturation** confié à un tiers

Chaque série doit alors être continue de son côté et identifiable par un préfixe.

**En revanche, une série par client n'est pas justifiable.** C'est une erreur courante chez les indépendants qui veulent « faire propre » pour chaque compte. Elle rend la vérification de continuité impossible.

## Ce qui est interdit

**Sauter un numéro.** Même si une facture a été préparée puis abandonnée. Si le numéro a été attribué, il doit exister un document, éventuellement annulé par un avoir.

**Supprimer une facture émise.** La correction passe obligatoirement par un avoir.

**Modifier une facture transmise.** Même règle.

**Réutiliser un numéro.** Y compris après annulation.

**Numéroter par date seule.** « Facture du 12 septembre » n'est pas un numéro. Il faut un identifiant unique.

→ [Facture d'avoir : dans quels cas l'émettre](/blog/facture-avoir-comment-faire)

## Le cas des devis

Les devis ne sont **pas soumis** à cette obligation de numérotation continue. Vous pouvez les numéroter librement, et un devis non transformé en facture ne crée aucun trou.

Bonne pratique : tenez une série clairement distincte (DEV-2026-001) pour éviter toute confusion avec la séquence des factures.

## Et avec la facturation électronique

La réforme ne change pas les règles de numérotation, mais elle en renforce le contrôle : les factures transitant par une plateforme agréée sont horodatées et tracées. Une anomalie de séquence devient beaucoup plus visible qu'avec des PDF envoyés par email.

C'est une raison supplémentaire de laisser un logiciel gérer la numérotation plutôt qu'un tableur.

→ [Facturation électronique : où en est-on](/blog/facturation-electronique-auto-entrepreneur)

## Questions fréquentes

**Que faire si je découvre un trou dans ma numérotation ?**
Ne réattribuez pas le numéro manquant. Documentez l'incident par écrit — date, circonstance, numéro concerné — et conservez cette note avec votre comptabilité. Un trou expliqué se défend ; un trou inexpliqué ne se défend pas.

**Puis-je changer de format en cours d'année ?**
Oui, tant que la continuité est préservée. Passer de « 47 » à « 2026-048 » est acceptable si l'ordre est maintenu et que le changement est documenté.

**Dois-je numéroter mes factures d'acompte dans la même série ?**
Oui. Acomptes, soldes et avoirs partagent la séquence unique des factures.

**Un auto-entrepreneur est-il soumis aux mêmes règles ?**
Oui, intégralement. Le régime micro ne dispense d'aucune obligation de facturation.

**Combien de temps conserver le détail de ma numérotation ?**
Vos factures se conservent dix ans au titre des obligations comptables. La séquence doit rester reconstituable sur toute cette période.

→ [Conserver ses factures : durée et format](/blog/conservation-factures-duree)
→ [Comparatif des logiciels de facturation](/comparatifs/logiciels-facturation)
`,
  },


  'delai-paiement-legal-b2b': {
    title: "Délai de paiement entre professionnels : ce que dit la loi",
    description: "Délais de paiement B2B : plafond de 60 jours, règle des 45 jours fin de mois, délai supplétif de 30 jours et sanctions. Ce que vous pouvez imposer à vos clients.",
    tag: 'Gestion',
    date: '2026-09-16',
    readTime: '6 min',
    content: `
## L'essentiel en deux phrases

Entre professionnels, le délai de paiement ne peut **jamais dépasser 60 jours à compter de la date d'émission** de la facture, ou 45 jours fin de mois si c'est convenu. En l'absence de tout accord écrit, le délai est de 30 jours après réception des biens ou exécution de la prestation.

## Les trois régimes

| Situation | Délai |
|---|---|
| Rien n'est prévu au contrat | **30 jours** après réception ou exécution |
| Un délai est convenu | **60 jours maximum** date de facture |
| Formule « fin de mois » convenue | **45 jours fin de mois** |
| Factures récapitulatives | 45 jours date d'émission |

Ces plafonds sont d'ordre public : une clause prévoyant 90 jours est nulle, même si le client l'a signée.

## Comprendre les 45 jours fin de mois

C'est la formule la plus mal comprise, et deux lectures coexistent, toutes deux admises par l'administration :

**Lecture 1** — on ajoute 45 jours à la date de facture, puis on va à la fin du mois obtenu.
Facture du 10 septembre → 45 jours → 25 octobre → **fin octobre, soit le 31 octobre**.

**Lecture 2** — on va d'abord à la fin du mois d'émission, puis on ajoute 45 jours.
Facture du 10 septembre → 30 septembre → + 45 jours → **14 novembre**.

La méthode retenue doit être **précisée au contrat**. À défaut de précision, les tribunaux retiennent généralement la lecture la plus favorable au créancier.

Constat pratique : sur des factures émises en début de mois, la formule « 45 jours fin de mois » est souvent plus longue que « 60 jours date de facture ». Vérifiez laquelle vous sert réellement avant de l'accepter.

## Les délais spécifiques

Certains secteurs ont des plafonds plus courts, fixés par la loi :

| Secteur | Délai maximum |
|---|---|
| Produits alimentaires périssables | 30 jours |
| Bétail sur pied, viandes fraîches | 20 jours |
| Boissons alcooliques passibles de droits de consommation | 30 jours |
| Transport routier de marchandises | 30 jours |

## Les marchés publics

| Acheteur | Délai |
|---|---|
| État, collectivités territoriales | 30 jours |
| Établissements publics de santé | 50 jours |
| Entreprises publiques | 60 jours |

Le dépassement déclenche des **intérêts moratoires automatiques**, sans démarche de votre part, ainsi qu'une indemnité forfaitaire de 40 €.

## Ce que vous pouvez imposer

Le plafond légal est un maximum, pas une obligation. Vous pouvez parfaitement exiger plus court.

Chez les indépendants, les pratiques courantes :

- **Paiement à réception** : défendable sur de petites prestations et des clients nouveaux
- **30 jours** : le standard le plus répandu, rarement contesté
- **Acompte à la commande** : la protection la plus efficace, indépendamment du délai

**Le point qui compte** : le délai doit être **écrit sur le devis et sur la facture**. Sans mention, c'est le délai supplétif de 30 jours après exécution qui s'applique — ce qui n'est pas forcément à votre désavantage, mais laisse place à la discussion.

→ [Pénalités de retard : calcul et mentions](/blog/penalites-de-retard-facture)

## Les sanctions du dépassement

Un client qui dépasse les plafonds légaux s'expose à une amende administrative prononcée par la DGCCRF, pouvant atteindre 75 000 € pour une personne physique et 2 millions d'euros pour une personne morale, avec publication de la sanction.

C'est un argument peu connu et parfois utile : rappeler à un grand donneur d'ordre que son délai de 90 jours est illégal et sanctionnable produit souvent plus d'effet qu'une relance classique.

## Questions fréquentes

**Le délai court-il à partir de quelle date ?**
De la date d'émission de la facture dans le régime des 60 jours. Du jour de réception des biens ou d'exécution de la prestation dans le régime supplétif de 30 jours.

**Un client peut-il imposer son propre délai dans ses CGA ?**
Il peut le proposer, dans la limite des plafonds légaux. En cas de contradiction entre vos conditions de vente et ses conditions d'achat, c'est le document accepté en dernier qui prévaut en principe — d'où l'intérêt de faire signer votre devis.

**Et pour un client particulier ?**
Les plafonds légaux B2B ne s'appliquent pas. Le délai est celui prévu au contrat, et à défaut le paiement est exigible immédiatement à l'exécution.

**Puis-je refuser un délai de 60 jours ?**
Oui. Rien ne vous oblige à accorder le maximum légal. C'est une négociation commerciale.

**Que faire si le client dépasse systématiquement ?**
Appliquez les pénalités, exigez un acompte sur les missions suivantes, et si le comportement persiste, la question se pose de savoir si ce client est rentable une fois son coût de trésorerie intégré.

→ [Facture impayée : relance et recouvrement](/blog/facture-impayee-recouvrement)
→ [Comparatif des logiciels de facturation](/comparatifs/logiciels-facturation)
`,
  },

  'facturer-client-etranger-auto-entrepreneur': {
    title: "Facturer un client étranger : TVA, mentions et déclarations",
    description: "Facturer à l'étranger en auto-entreprise : TVA intracommunautaire, autoliquidation, numéro de TVA obligatoire même en franchise, DES et mentions à porter sur la facture.",
    tag: 'Facturation',
    date: '2026-09-16',
    readTime: '8 min',
    content: `
## L'essentiel en deux phrases

Une prestation facturée à une entreprise située dans un autre pays de l'Union européenne est **exonérée de TVA française** : c'est le client qui la déclare chez lui. Mais attention, **même en franchise en base, vous devez demander un numéro de TVA intracommunautaire** pour facturer un professionnel européen — c'est l'obligation que la plupart des auto-entrepreneurs ignorent.

## Les quatre situations possibles

| Client | Localisation | TVA sur votre facture |
|---|---|---|
| Professionnel | Union européenne | Aucune — autoliquidation par le client |
| Professionnel | Hors UE | Aucune — hors champ |
| Particulier | Union européenne | TVA française, sauf régimes spécifiques |
| Particulier | Hors UE | Aucune pour les services |

Le régime dépend donc de deux critères : la **qualité du client** (professionnel ou particulier) et sa **localisation**.

## Client professionnel dans l'UE

C'est le cas le plus fréquent pour un freelance.

La prestation est réputée se situer dans le pays du client. Vous facturez **hors taxes**, et le client autoliquide la TVA dans son pays.

**Les mentions obligatoires sur la facture :**

- Votre numéro de TVA intracommunautaire
- Le numéro de TVA intracommunautaire du client
- La mention : **« Autoliquidation — TVA due par le preneur, article 283-2 du CGI »**

**Vérifiez systématiquement le numéro de TVA de votre client** sur le service VIES de la Commission européenne. Un numéro invalide vous fait basculer dans le régime des particuliers, avec la TVA française à votre charge si vous ne l'avez pas facturée.

## Le piège de la franchise en base

Voici le point le plus mal connu, et il concerne directement les auto-entrepreneurs.

Être en franchise en base ne vous dispense **pas** d'avoir un numéro de TVA intracommunautaire dès lors que vous réalisez une prestation de services pour un professionnel établi dans un autre État membre.

Concrètement, vous devez :

1. **Demander un numéro de TVA intracommunautaire** à votre service des impôts des entreprises. C'est gratuit, la demande se fait depuis votre espace professionnel, et le numéro est généralement délivré sous quelques jours.
2. **Le porter sur vos factures** à destination de clients professionnels européens.
3. **Déposer une DES** — déclaration européenne de services — chaque mois où vous avez facturé une prestation intracommunautaire. Elle se fait en ligne sur le portail douane, et elle est purement déclarative.

**Cela ne vous fait pas sortir de la franchise en base.** Vous continuez à ne pas facturer de TVA sur vos prestations françaises, et vos seuils restent inchangés. Le numéro sert uniquement aux échanges intracommunautaires.

Ne pas faire cette démarche est une irrégularité fréquente, généralement découverte tardivement.

## Client professionnel hors UE

Plus simple : la prestation est hors du champ de la TVA française.

Vous facturez hors taxes, avec la mention :

> Exonération de TVA — article 259-1 du CGI

Pas de numéro de TVA intracommunautaire requis, pas de DES à déposer. Vérifiez simplement que votre client est bien un professionnel, en conservant un justificatif de son immatriculation locale.

## Client particulier dans l'UE

Le principe : pour une prestation de services à un particulier européen, **la TVA française s'applique**, au taux français.

Si vous êtes en franchise en base, vous facturez donc sans TVA avec la mention de franchise « TVA non applicable, art. L. 233-3 du CIBS ».

Deux régimes dérogatoires existent, où la TVA est due dans le pays du client :

- Les **services électroniques** fournis à des particuliers (logiciels, contenus numériques, formations en ligne automatisées), au-delà d'un seuil global de 10 000 € de ventes à distance dans l'UE
- Les prestations rattachées à un **immeuble**, taxables au lieu de l'immeuble

Dans ces cas, le guichet unique **OSS** permet de déclarer la TVA de tous les pays concernés depuis un seul portail.

## Encaissement et change

Deux points pratiques souvent négligés :

**La devise.** Vous pouvez facturer en devise étrangère, mais la **comptabilisation se fait en euros**, au taux du jour de l'opération. Conservez la trace du taux appliqué.

**Les frais bancaires.** Un virement international classique coûte souvent entre 15 et 40 €, auxquels s'ajoute une marge de change. Sur des missions récurrentes à l'étranger, une néobanque professionnelle avec IBAN européen et virements SEPA gratuits change significativement l'équation.

→ [Comparatif des banques pro](/comparatifs/banques-pro)

## Questions fréquentes

**Mon chiffre d'affaires étranger compte-t-il dans mes plafonds micro ?**
Oui. Le chiffre d'affaires est global, quelle que soit la localisation du client.

**Comment vérifier qu'un client est bien assujetti ?**
Par son numéro de TVA intracommunautaire, contrôlé sur le service VIES de la Commission européenne. Conservez une capture de la vérification.

**Faut-il rédiger la facture en anglais ?**
Vous pouvez, mais l'administration française peut exiger une traduction. L'usage le plus sûr est une facture bilingue.

**La DES est-elle obligatoire tous les mois ?**
Uniquement les mois où vous avez facturé une prestation intracommunautaire. Pas de flux, pas de déclaration.

**Et pour la Suisse ou le Royaume-Uni ?**
Ce sont des pays tiers. Régime « hors UE » : facturation hors taxes avec la mention d'exonération, sans DES.

→ [Comprendre les seuils de TVA en auto-entreprise](/blog/tva-auto-entrepreneur)
→ [Comparatif des logiciels de facturation](/comparatifs/logiciels-facturation)
`,
  },

  'conservation-factures-duree': {
    title: "Combien de temps conserver ses factures et sous quel format",
    description: "Durée légale de conservation des factures : 10 ans en comptabilité, 6 ans en fiscalité. Format papier ou numérique, conditions de la copie fiable et cas de la facture électronique.",
    tag: 'Gestion',
    date: '2026-09-16',
    readTime: '6 min',
    content: `
## L'essentiel en deux phrases

Conservez vos factures **dix ans**. C'est la durée imposée par les obligations comptables, plus longue que le délai fiscal de six ans — en retenant dix ans, vous êtes couvert dans tous les cas.

## Les durées par type de document

| Document | Durée | Base |
|---|---|---|
| Factures clients et fournisseurs | **10 ans** | Art. L123-22 Code de commerce |
| Livres et registres comptables | **10 ans** | Art. L123-22 Code de commerce |
| Pièces justificatives fiscales | 6 ans | Art. L102 B du LPF |
| Contrats commerciaux | 5 ans | Prescription de droit commun |
| Documents bancaires | 5 ans | |
| Bulletins de paie (si salariés) | 5 ans | |
| Déclarations sociales | 3 ans | |
| Statuts et documents de société | 5 ans après radiation | |

Les deux durées qui comptent pour un indépendant sont **10 ans pour les factures** et 6 ans pour ce qui relève strictement du contrôle fiscal. Retenez dix.

Le point de départ est la **clôture de l'exercice** concerné, pas la date de la facture.

## Papier ou numérique ?

Les deux sont admis. Vous n'êtes pas tenu de conserver un original papier si vous disposez d'une copie conforme.

**Une facture nativement électronique** se conserve sous sa forme électronique, avec les garanties d'authenticité et d'intégrité qui l'accompagnent.

**Une facture reçue en papier** peut être numérisée et conservée uniquement sous forme numérique, à condition que la copie soit **fidèle et durable** au sens de l'arrêté du 22 mars 2017 :

- Reproduction à l'identique, sans perte ni retouche, image couleur conservée
- Format PDF ou PDF A/3
- Assortie d'au moins un de ces dispositifs : cachet serveur, empreinte numérique, signature électronique, ou toute trace documentée garantissant l'intégrité
- Horodatage de l'opération de numérisation

Si ces conditions ne sont pas réunies, conservez l'original papier.

## L'impact de la facturation électronique

Depuis le 1er septembre 2026, la réception de factures électroniques via une plateforme agréée est obligatoire pour toutes les entreprises assujetties à la TVA. L'émission suivra au 1er septembre 2027 pour les micro-entreprises.

Ce que ça change pour la conservation :

- Les factures transitant par une plateforme agréée y sont **archivées avec les garanties requises**
- Les plateformes proposent généralement un archivage à valeur probante sur la durée légale
- **Attention au point de vigilance** : si vous changez de plateforme ou cessez votre activité, assurez-vous de pouvoir récupérer l'intégralité de vos archives. Vérifiez ce point avant de vous engager, c'est rarement mis en avant commercialement.

→ [Facturation électronique : où en est-on](/blog/facturation-electronique-auto-entrepreneur)

## Ce que vous risquez sans justificatifs

En cas de contrôle, l'absence de pièces justificatives peut conduire au **rejet de la comptabilité** et à une taxation d'office, où l'administration reconstitue elle-même votre chiffre d'affaires.

Pour une micro-entreprise, le risque le plus concret porte sur le **livre des recettes** : c'est une obligation légale, et son absence ou son caractère incomplet est le premier point vérifié.

Sur un litige commercial, l'absence de facture vous prive par ailleurs de toute preuve de créance.

## Bonnes pratiques

**Sauvegardez ailleurs que sur un seul disque.** Un disque dur qui lâche emporte dix ans d'archives. Une sauvegarde cloud ou un second support est indispensable.

**Nommez vos fichiers de façon exploitable.** Un format du type **2026-09-12_CLIENT_FA2026-087.pdf** reste lisible dans huit ans. Un fichier nommé « facture.pdf » ne l'est pas.

**Exportez avant de résilier un abonnement.** Le jour où vous changez de logiciel de facturation, exportez tout au format PDF **et** au format tableur. C'est l'erreur classique : découvrir qu'on n'a plus accès à ses données trois mois après avoir arrêté de payer.

**Conservez aussi ce qui n'est pas une facture.** Devis signés, PV de réception, correspondances importantes : ce sont ces pièces qui font la différence dans un litige.

## Questions fréquentes

**Dois-je conserver les devis non acceptés ?**
Aucune obligation, mais c'est utile pour retracer une négociation. Cinq ans est un bon compromis.

**Et les factures d'achat pour lesquelles je ne récupère pas la TVA ?**
Même durée. Le régime micro ne dispense pas de justifier ses dépenses en cas de contrôle.

**Que faire des archives quand j'arrête mon activité ?**
L'obligation de conservation vous suit personnellement après la radiation. Conservez-les sur la durée restant à courir.

**Une photo de facture prise au téléphone est-elle valable ?**
Généralement non : une photo ne remplit pas les conditions de fidélité et de durabilité de l'arrêté de 2017. Utilisez un vrai scan ou une application produisant un PDF conforme.

**Puis-je tout détruire au bout de dix ans ?**
Oui pour les factures. Vérifiez qu'aucun litige en cours ne porte sur la période avant destruction.

→ [Comparatif des logiciels de facturation](/comparatifs/logiciels-facturation)
→ [Les mentions obligatoires sur une facture](/blog/mentions-obligatoires-facture-auto-entrepreneur)
`,
  },


  'acompte-chantier-pourcentage-legal': {
    title: "Acompte de chantier : quel pourcentage demander et quand l'encaisser",
    description: "Acompte travaux : pourcentage d'usage, absence de plafond légal, échéancier CCMI, droit de rétractation de 14 jours et interdiction d'encaisser avant 7 jours après démarchage.",
    tag: 'Facturation',
    date: '2026-09-16',
    readTime: '8 min',
    content: `
## L'essentiel en deux phrases

**Aucun texte n'impose ni ne plafonne l'acompte** sur un chantier de rénovation : c'est une négociation contractuelle, l'usage étant de 30 % à la signature. En revanche, si le devis a été signé au domicile du client, vous ne pouvez **encaisser aucun paiement avant sept jours** — y compris un chèque remis le jour même.

## Ce que dit réellement la loi

Contrairement à une idée très répandue, il n'existe **pas de pourcentage légal** d'acompte pour les travaux chez un particulier. Ni le Code civil ni le Code de la consommation ne fixent de minimum ou de maximum.

Un acompte de 50 % est donc parfaitement licite s'il a été accepté au devis. Ce qui compte n'est pas le montant mais le fait qu'il soit **écrit, chiffré et signé**.

La seule exception notable concerne le **contrat de construction de maison individuelle** (CCMI), où l'article R231-7 du Code de la construction impose un échéancier strict.

## L'échéancier d'usage dans le bâtiment

À défaut de règle, un standard s'est imposé, recommandé par les chambres de métiers :

| Étape | Pourcentage |
|---|---|
| Signature du devis | 30 % |
| Mi-chantier ou commande des matériaux | 40 % |
| Réception des travaux | 30 % |

Cette répartition a l'avantage d'être acceptée par défaut par les particuliers, les banques et les assureurs. Elle ne s'impose à personne, mais s'en écarter fortement suscite des questions.

**Selon la taille du chantier** :

- **Petite intervention, dépannage** : souvent aucun acompte, règlement à la fin
- **Chantier de quelques milliers d'euros** : acompte unique de 30 %
- **Chantier long** : acompte puis facturation par situations de travaux

→ [Comment faire une situation de travaux](/blog/facture-situation-travaux)

## Le CCMI : le seul échéancier vraiment encadré

Si vous intervenez dans le cadre d'un contrat de construction de maison individuelle, l'article R231-7 du CCH fixe les plafonds suivants :

| Étape | Plafond cumulé |
|---|---|
| Ouverture du chantier | 15 % |
| Achèvement des fondations | 25 % |
| Achèvement des murs | 40 % |
| Mise hors d'eau | 60 % |
| Mise hors d'air | 75 % |
| Achèvement des équipements | 95 % |
| Réception | 100 % |

Ces plafonds sont d'ordre public. Les dépasser expose à des sanctions.

## Le piège du devis signé chez le client

C'est le point le plus important de cet article, et celui que beaucoup d'artisans ignorent.

Dès lors que le devis est signé **ailleurs que dans vos locaux** — au domicile du client, sur le chantier, lors d'une foire — il s'agit juridiquement d'un **contrat hors établissement**, et deux règles s'appliquent.

**Règle 1 — le droit de rétractation de 14 jours.**
Le client peut se rétracter sans motif dans les quatorze jours suivant la signature. Vous devez l'en informer clairement au devis. **Si vous omettez cette information, le délai passe à douze mois.** Un chantier peut donc être annulé un an après, avec remboursement intégral.

**Règle 2 — l'interdiction d'encaisser pendant 7 jours.**
L'article L221-10 du Code de la consommation interdit de recevoir un paiement, quel qu'il soit, avant l'expiration d'un délai de sept jours à compter de la conclusion du contrat. Ni acompte, ni chèque de garantie, ni autorisation de prélèvement.

Concrètement : **repartir du domicile du client avec un chèque d'acompte le jour de la signature est une infraction**, même si le devis mentionne l'acompte.

**Comment démarrer plus vite légalement** : le client peut demander expressément, **par écrit**, l'exécution anticipée des travaux avant la fin du délai de rétractation. Ce document doit mentionner qu'il perd alors tout ou partie de son droit de rétractation. Faites-le signer systématiquement sur les chantiers urgents.

**Ce qui n'est pas concerné** : les travaux d'urgence ou d'entretien sollicités spontanément par le client à son domicile. Un dépannage appelé par le client ne relève pas du démarchage.

## Acompte ou arrhes : l'ambiguïté à lever

En l'absence de mention écrite, une somme versée à la commande par un particulier est **présumée constituer des arrhes** — ce qui autorise le client à se dédire en les abandonnant, et vous oblige à rembourser le double si vous vous désistez.

Écrivez donc explicitement **« acompte »** sur le devis et sur la facture si vous voulez un engagement ferme des deux parties.

→ [Facture d'acompte : modèle et mentions obligatoires](/blog/facture-acompte-modele)

## La facture d'acompte

L'acompte se facture, il ne se constate pas par un simple reçu. La facture d'acompte porte un numéro pris dans votre séquence habituelle, référence le devis, et mentionne le montant total de la commande.

La TVA est **exigible dès l'encaissement** pour une prestation de services. Sur un chantier à taux mixtes, ventilez l'acompte au prorata des postes concernés.

→ [Quel taux de TVA appliquer sur des travaux](/blog/tva-travaux-10-ou-20)

## Questions fréquentes

**Puis-je refuser de commencer si l'acompte n'est pas versé ?**
Oui, si le versement de l'acompte est prévu au devis comme condition de démarrage. C'est la meilleure protection contre l'impayé : ne jamais commencer sans avoir encaissé.

**Le client peut-il récupérer son acompte s'il annule ?**
En dehors du délai de rétractation, non : l'acompte matérialise un engagement ferme. Vous pouvez même réclamer réparation du préjudice si le chantier était programmé.

**Dois-je rembourser si c'est moi qui annule ?**
Oui, intégralement, et le client peut demander réparation de son préjudice.

**Un acompte de 100 % est-il légal ?**
Hors CCMI, rien ne l'interdit. Mais c'est un signal commercial très négatif, et cela vous prive du levier qu'est le solde à la réception.

**Comment le client peut-il vérifier que je suis assuré ?**
Votre attestation de décennale doit être remise avant le début des travaux, et ses références doivent figurer sur le devis et la facture.

→ [Assurance décennale : obligation, prix et mentions](/blog/assurance-decennale-auto-entrepreneur-prix)
→ [Guide complet de l'artisan du bâtiment](/artisan-btp)
`,
  },

  'assurance-decennale-auto-entrepreneur-prix': {
    title: "Assurance décennale auto-entrepreneur : obligation, prix et mentions",
    description: "Assurance décennale en auto-entreprise : qui est concerné, tarifs 2027 par métier, mention obligatoire sur devis et factures, sanctions encourues et cas des sous-traitants.",
    tag: 'Réglementation',
    date: '2026-09-16',
    readTime: '9 min',
    content: `
## L'essentiel en deux phrases

L'assurance décennale est **obligatoire dès le premier chantier** pour tout professionnel du bâtiment, sans exception de statut : le régime auto-entrepreneur n'en dispense pas. Son absence est punie de six mois d'emprisonnement et de 75 000 € d'amende.

## Le cadre légal

Deux textes fondent l'obligation :

- L'**article 1792 du Code civil** : tout constructeur est responsable de plein droit, pendant dix ans après la réception, des dommages compromettant la solidité de l'ouvrage ou le rendant impropre à sa destination.
- L'**article L241-1 du Code des assurances**, issu de la loi Spinetta du 4 janvier 1978 : toute personne dont la responsabilité décennale peut être engagée doit être couverte **avant l'ouverture du chantier**.

Le statut juridique est indifférent. Artisan, SARL, SAS ou auto-entrepreneur : l'obligation est la même.

## Ce que la garantie couvre

Les dommages relevant de la décennale sont ceux qui, dans les dix ans suivant la réception :

**Compromettent la solidité de l'ouvrage** — fissures structurelles, affaissement de fondations, effondrement partiel, défaut de charpente.

**Rendent le bâtiment impropre à sa destination** — infiltrations importantes, défaut d'étanchéité de toiture, installation électrique dangereuse, défaut de chauffage rendant le logement inhabitable.

Elle ne couvre pas les désordres esthétiques, l'usure normale, ni les dommages relevant de la garantie de parfait achèvement la première année.

## Qui est concerné

**Soumis à l'obligation** : maçons, charpentiers, couvreurs, électriciens, plombiers, chauffagistes, menuisiers, carreleurs, plaquistes, façadiers, terrassiers, et plus largement tout intervenant sur le gros œuvre ou le second œuvre d'un bâtiment.

**Exclus de l'obligation** :

- Les activités de **pure décoration intérieure** sans impact structurel
- L'**entretien courant** : nettoyage, petites retouches
- Les **ouvrages de génie civil**, sauf s'ils sont accessoires à un bâtiment
- Les **sous-traitants**, qui n'ont pas de lien contractuel direct avec le maître d'ouvrage

**Attention sur les sous-traitants** : l'absence d'obligation légale ne signifie pas l'absence de risque. Vous restez responsable contractuellement envers votre donneur d'ordre, qui se retournera contre vous en cas de sinistre. Une RC Pro assortie d'une garantie sous-traitance est vivement recommandée, et la plupart des entreprises principales l'exigent de toute façon avant de vous confier un chantier.

→ [Autoliquidation de TVA en sous-traitance BTP](/blog/autoliquidation-tva-sous-traitance-btp)

## Les tarifs 2027

Les fourchettes constatées pour un auto-entrepreneur déclarant moins de 50 000 € de chiffre d'affaires annuel :

| Métier | Fourchette annuelle |
|---|---|
| Peintre, plaquiste | 600 – 1 100 € |
| Carreleur, menuisier | 700 – 1 200 € |
| Électricien | 700 – 1 300 € |
| Plombier, chauffagiste | 900 – 1 800 € |
| Maçon, terrassier | 1 200 – 2 500 € |
| Charpentier, couvreur | 1 400 – 3 000 € |

Ces montants sont indicatifs. Cinq facteurs déterminent votre prime :

- **Le métier** : le risque de sinistre varie fortement d'un corps d'état à l'autre. Les dégâts des eaux placent la plomberie parmi les activités les plus sinistrées.
- **Le chiffre d'affaires déclaré** : plus il est élevé, plus l'exposition augmente.
- **L'expérience** : la plupart des assureurs exigent trois ans d'expérience ou un diplôme. Un débutant paie plus cher, quand il trouve à s'assurer.
- **La zone géographique** : certaines régions sont plus sinistrées.
- **L'historique** : un antécédent de sinistre pèse durablement.

Les tarifs sont globalement plus accessibles en auto-entreprise que pour un artisan classique, simplement parce que le plafond de chiffre d'affaires limite mécaniquement l'exposition de l'assureur.

## La mention obligatoire sur vos documents

Depuis la loi Pinel de 2015, l'article L243-2 du Code des assurances impose de faire figurer sur **tous vos devis et factures** :

- Le **nom et les coordonnées de votre assureur**
- Le **numéro de contrat**
- La **couverture géographique** du contrat

Une formulation type :

> Assurance décennale souscrite auprès de [assureur], contrat n° [numéro], couvrant les chantiers situés en France métropolitaine.

Vous devez également **remettre l'attestation d'assurance au client avant le début des travaux**. C'est souvent le premier document qu'un particulier averti demande.

**En pratique** : cette mention rassure autant qu'elle engage. Un client qui ne la trouve pas sur un devis compare avec un concurrent qui l'affiche.

## Les sanctions

Le défaut d'assurance décennale est puni de **six mois d'emprisonnement et 75 000 € d'amende** au titre de l'article L243-3 du Code des assurances.

Mais le vrai risque est ailleurs. Sans assurance, **vous réglez personnellement** les réparations en cas de sinistre décennal. Sur une reprise de fondations ou une toiture entière, les montants dépassent très largement le coût de dix années de primes, et engagent votre patrimoine personnel.

## Points de vigilance avant de souscrire

**La date d'effet.** La décennale ne couvre que les chantiers ouverts après la date d'effet du contrat. Un chantier commencé avant souscription n'est jamais couvert rétroactivement.

**Le périmètre d'activité.** Vérifiez que **toutes** vos activités réelles figurent au contrat. Un électricien qui fait ponctuellement de la plomberie et ne l'a pas déclaré n'est pas couvert sur ces travaux.

**Les exclusions.** Certains contrats excluent des techniques particulières, des matériaux, ou des travaux au-dessus d'une certaine hauteur. Lisez cette section.

**La couverture géographique.** Les DOM et l'étranger sont fréquemment exclus par défaut.

**Comparez.** Les écarts entre assureurs sont réels sur un même profil. Courtiers spécialisés BTP, assureurs directs et comparateurs donnent des résultats sensiblement différents — c'est du temps rentable.

## Questions fréquentes

**Puis-je démarrer un chantier en attendant mon attestation ?**
Non. La couverture doit être effective avant l'ouverture du chantier. Une souscription en cours ne protège pas.

**La RC Pro suffit-elle ?**
Non, ce sont deux garanties distinctes. La RC Pro couvre les dommages causés aux tiers pendant les travaux, la décennale couvre les désordres affectant l'ouvrage après réception. Les deux sont nécessaires dans le bâtiment.

**Et si je change d'assureur ?**
Vos anciens chantiers restent couverts par le contrat en vigueur au moment de leur ouverture. Conservez les attestations successives : ce sont elles qui feront foi dans dix ans.

**Puis-je déduire la prime de mon chiffre d'affaires ?**
Pas en micro-entreprise : l'abattement forfaitaire remplace toute déduction de charges. La prime reste à votre charge nette, ce qui pèse d'autant plus sur les métiers à risque.

→ [Les charges réelles d'un auto-entrepreneur](/blog/charges-auto-entrepreneur)

**Que se passe-t-il si je cesse mon activité ?**
La responsabilité décennale vous suit dix ans après la réception, même après radiation. Vérifiez les conditions de maintien de garantie avant de résilier.

→ [Guide complet de l'artisan du bâtiment](/artisan-btp)
→ [Assurances de l'auto-entrepreneur : ce qui est obligatoire](/blog/assurance-auto-entrepreneur)
`,
  },

  'pv-reception-travaux-modele': {
    title: "PV de réception de travaux : modèle, réserves et conséquences",
    description: "Procès-verbal de réception de travaux : ce qu'il doit contenir, comment formuler des réserves, ce qu'il déclenche juridiquement et pourquoi il conditionne votre paiement final.",
    tag: 'Gestion',
    date: '2026-09-16',
    readTime: '8 min',
    content: `
## L'essentiel en deux phrases

Le procès-verbal de réception est l'acte par lequel le client accepte l'ouvrage. **Sans PV signé et daté, aucun de vos délais de garantie ne démarre**, et la retenue de garantie que le client conserve ne devient jamais exigible.

## Ce que déclenche la réception

La réception est le point de départ de tout ce qui suit. C'est pourquoi l'absence de PV vous pénalise bien plus qu'elle ne pénalise le client.

| Événement | Durée | Point de départ |
|---|---|---|
| Garantie de parfait achèvement | 1 an | Réception |
| Garantie biennale (équipements dissociables) | 2 ans | Réception |
| Garantie décennale | 10 ans | Réception |
| Restitution de la retenue de garantie | 1 an | Réception |
| Transfert de la garde de l'ouvrage | Immédiat | Réception |

Ce dernier point est souvent négligé : **tant que la réception n'a pas eu lieu, vous restez responsable de l'ouvrage**. Un dégât survenu sur un chantier non réceptionné est à votre charge.

→ [Retenue de garantie : calcul et restitution](/blog/retenue-de-garantie-travaux)

## Le cadre juridique

L'article 1792-6 du Code civil définit la réception comme l'acte par lequel le maître d'ouvrage déclare accepter l'ouvrage, avec ou sans réserves. Elle est **contradictoire**, c'est-à-dire prononcée en présence des deux parties.

Trois formes existent :

**La réception expresse** — la normale. Les parties se rencontrent, constatent l'état de l'ouvrage, signent le PV.

**La réception tacite** — reconnue par la jurisprudence lorsque le comportement du client manifeste sans ambiguïté sa volonté d'accepter : prise de possession des lieux assortie du paiement intégral, par exemple. C'est une construction jurisprudentielle fragile, à ne jamais rechercher volontairement.

**La réception judiciaire** — prononcée par le juge si le client refuse abusivement de réceptionner un ouvrage achevé.

## Ce que le PV doit contenir

- Le titre **« Procès-verbal de réception de travaux »**
- L'identité complète des parties, et du maître d'œuvre s'il y en a un
- L'**adresse du chantier**
- La **référence au devis ou au marché** et à ses avenants
- La **date de la réception** — c'est elle qui fait courir tous les délais
- La nature des travaux réalisés
- La mention **« réception prononcée avec réserves »** ou **« sans réserves »**
- La **liste détaillée des réserves**, le cas échéant
- Le **délai imparti pour lever les réserves**
- Les signatures des deux parties

Établissez-le en **deux exemplaires originaux**, un pour chaque partie.

## La question des réserves

Une réserve est une malfaçon, une non-conformité ou une finition manquante constatée le jour de la réception.

**Réception sans réserve** : l'ouvrage est accepté en l'état. Vous ne pouvez plus être inquiété pour les défauts apparents — seuls les vices cachés et les garanties légales subsistent.

**Réception avec réserves** : l'ouvrage est accepté, mais vous vous engagez à corriger les points listés dans le délai convenu. **C'est une réception malgré tout** : les garanties démarrent, la retenue de garantie commence à courir.

C'est un point important à faire comprendre au client : refuser de réceptionner pour trois finitions le pénalise autant que vous, puisqu'il décale le départ de ses propres garanties.

**La levée des réserves** doit être constatée par un document écrit, daté et signé. C'est lui qui conditionnera la restitution de la retenue de garantie.

## Le refus de réception

Si le client refuse de réceptionner, deux situations :

**Le refus est justifié** — l'ouvrage n'est pas achevé, ou les malfaçons sont telles qu'il est inutilisable. Terminez les travaux et proposez une nouvelle date.

**Le refus est abusif** — l'ouvrage est conforme et achevé, mais le client se dérobe, souvent pour retarder le paiement du solde. Votre recours :

1. Convoquez-le par **lettre recommandée** à une date précise de réception, avec un délai raisonnable
2. En cas d'absence, faites établir un **constat par commissaire de justice**
3. Saisissez le tribunal pour obtenir une **réception judiciaire**

Le constat d'huissier est une pièce déterminante : il établit que l'ouvrage était achevé et conforme à la date proposée.

## Le lien avec le paiement final

La réception conditionne en pratique le règlement du solde. C'est pourquoi le PV et la facture de solde vont ensemble.

L'ordre à respecter :

1. Réception contradictoire et signature du PV
2. Émission de la **facture de solde**, reprenant le cumul des travaux, les situations antérieures, les avenants
3. Déduction de la retenue de garantie
4. Point de départ du délai d'un an pour sa restitution

→ [Facture de situation de travaux : méthode et exemple](/blog/facture-situation-travaux)

## Les erreurs à éviter

**Ne pas faire de PV du tout.** C'est l'erreur majeure, et elle est fréquente sur les petits chantiers chez les particuliers. Sans PV, vous ne savez pas quand votre décennale démarre — ni quand elle s'achève.

**Oublier de dater.** Un PV non daté ne fait courir aucun délai.

**Accepter une réserve formulée vaguement.** « Finitions à revoir » est inexploitable. Exigez que chaque réserve soit précise et localisée.

**Ne pas formaliser la levée des réserves.** Sans document de levée, le client peut prétendre indéfiniment qu'elles subsistent, et conserver la retenue de garantie.

**Laisser le client prendre possession sans réception.** Cela ouvre la porte à une réception tacite contestable, avec toute l'incertitude qui va avec.

## Questions fréquentes

**Le PV est-il obligatoire chez un particulier ?**
Aucun texte ne l'impose formellement hors marchés publics et CCMI, mais il est votre principale protection. Traitez-le comme obligatoire.

**Le maître d'œuvre peut-il signer à la place du client ?**
Uniquement s'il dispose d'un mandat exprès. À défaut, c'est le maître d'ouvrage qui signe.

**Combien de temps pour lever les réserves ?**
Le délai est fixé au PV. Les usages retiennent souvent entre quinze jours et trois mois selon la nature des réserves.

**Que faire si le client ajoute des réserves après la signature ?**
Elles ne relèvent plus de la réception mais de la garantie de parfait achèvement, qui couvre un an les désordres signalés après réception. Le régime est différent, et la retenue de garantie ne peut pas être bloquée pour ce motif.

**Un auto-entrepreneur doit-il établir un PV ?**
Oui, exactement comme toute autre entreprise. Le statut ne change rien aux garanties légales qui pèsent sur vous.

→ [Guide complet de l'artisan du bâtiment](/artisan-btp)
→ [Assurance décennale : obligation et prix](/blog/assurance-decennale-auto-entrepreneur-prix)
`,
  },

}


// Index léger : métadonnées seules, sans le corps des articles.
// Permet aux pages qui n'affichent que des titres (accueil, listes)
// d'éviter d'embarquer les ~260 Ko de contenu.
export const articlesIndex = Object.entries(articles).map(([slug, a]) => ({
  slug,
  title: a.title,
  description: a.description,
  tag: a.tag,
  date: a.date,
  readTime: a.readTime,
}))
