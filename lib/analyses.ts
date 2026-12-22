// Analyses rédigées des outils, affichées sur leur fiche /outils/[slug]/.
// Anciennement articles /blog/[outil]-avis/, fusionnés dans les fiches (redirections 301 dans next.config.js).
// Les notes et les tarifs n'y figurent pas : ils viennent de lib/tools.ts et lib/reviews.ts.
import { prixDe } from '@/lib/tools'

export const ANALYSES: Record<string, string> = {
  indy: `
## Ce qu'Indy fait vraiment bien

**La connexion bancaire automatique** est la fonctionnalité phare. En reliant votre compte bancaire (compatible avec la quasi-totalité des banques françaises), Indy catégorise automatiquement vos transactions, génère votre livre des recettes et prépare vos déclarations URSSAF. En pratique, la comptabilité mensuelle se réduit à 5-10 minutes de vérification.

**Les déclarations URSSAF intégrées** sont un vrai gain de temps. Indy calcule automatiquement le montant à déclarer selon vos encaissements et vous guide pas-à-pas pour déposer votre déclaration sur autoentrepreneur.urssaf.fr.

**L'interface est remarquablement claire.** Même sans expérience comptable, vous trouvez vos marques rapidement. Le tableau de bord affiche en temps réel votre CA cumulé, vos prochaines obligations fiscales et l'état de votre trésorerie.

## Les limites d'Indy

**Les artisans seront moins bien servis.** Indy est optimisé pour les professions de services (freelances, professions libérales). La gestion des devis avec matériaux, TVA multi-taux n'est pas son point fort.

**La facturation gratuite reste basique.** En version gratuite, les factures sont fonctionnelles mais peu personnalisables. Pour des factures plus professionnelles avec votre logo et vos couleurs, il faut passer au plan payant.

**Pas de suivi du temps.** Contrairement à Freebe, Indy ne propose pas de module de suivi des heures par mission — un manque pour les freelances qui facturent au temps passé.

## Pour qui Indy est-il fait ?

**Indy est idéal pour** les freelances et professions libérales BNC qui veulent la comptabilité la plus automatisée possible, sans payer. C'est aussi le meilleur choix pour les médecins, avocats et consultants qui ont besoin de la déclaration 2035.

**Choisissez plutôt Abby** si vous êtes artisan ou si vous avez besoin d'un outil de gestion plus complet (devis, paiement en ligne, catalogue produits). Abby est plus polyvalent, Indy est plus puissant côté comptabilité pure.

**Choisissez Freebe** si le suivi du temps et la rentabilité par mission sont importants pour vous.

## Alternatives à Indy

| Outil | Meilleur pour | Prix |
|---|---|---|
| **Abby** | Artisans, devis, BTP | ${prixDe('abby')} |
| **Freebe** | Suivi temps, consultants | ${prixDe('freebe')} |
| **Pennylane** | SASU, fort CA | ${prixDe('pennylane')} |

→ [Comparer Indy vs Abby](/comparatifs/indy-vs-abby)
→ [Voir tous les logiciels de facturation](/comparatifs/logiciels-facturation)
`,
  abby: `
## Ce qu'Abby fait vraiment bien

**L'interface est la plus accessible du marché.** Abby a été conçu pour des utilisateurs sans background comptable. Chaque étape est guidée, les termes techniques sont expliqués en clair, et créer sa première facture conforme prend littéralement moins de 3 minutes. Comparé à Indy ou Pennylane, la courbe d'apprentissage est quasi inexistante.

**La version gratuite est la plus généreuse du marché.** Factures illimitées, devis, déclarations URSSAF, livre des recettes, facturation électronique certifiée — tout ça à 0€, sans limite de durée, sans carte bancaire. Aucun concurrent ne propose autant gratuitement. Indy est gratuit aussi, mais son module de facturation est moins complet.

**Abby est conforme à la facturation électronique** et s'interface avec une plateforme agréée. L'obligation de réception est entrée en vigueur le 1er septembre 2026, l'émission suivra au 1er septembre 2027 pour les micro-entreprises. Vos clients grands comptes peuvent déjà intégrer vos factures au format Factur-X. [Tout comprendre sur la réforme →](/blog/facturation-electronique-auto-entrepreneur)

**L'application mobile est excellente.** Créer un devis chez un client, le faire signer sur l'écran, l'envoyer par email immédiatement — tout ça depuis l'app iOS ou Android. Pour les artisans et prestataires qui travaillent sur le terrain, c'est indispensable.

**Le paiement en ligne intégré** (plans payants) permet d'inclure un lien de paiement par carte directement dans vos factures. Les délais de paiement se réduisent drastiquement quand le client peut régler en un clic.

**La gestion commerciale est la plus complète de sa gamme.** Devis avec e-signature, factures d'acompte et de solde générées depuis le devis, relances automatiques, suivi du statut des factures — Abby couvre l'intégralité du cycle de vie d'une facture. Freebe fait mieux sur le time tracking, mais Abby gagne sur la complétude commerciale.

## Les limites d'Abby

**Uniquement pour les micro-entreprises.** Si votre activité évolue vers une SASU ou EURL, Abby ne suivra pas — il faudra migrer vers Pennylane ou un outil adapté à la comptabilité d'engagement.

**La connexion bancaire est moins automatisée qu'Indy.** Le rapprochement bancaire fonctionne bien, mais l'automatisation de la catégorisation et des déclarations URSSAF est plus avancée chez Indy. Si votre priorité est la comptabilité automatisée, Indy reste légèrement supérieur.

**Pas de suivi du temps.** Abby ne propose pas de module de time tracking. Les freelances qui facturent au temps passé (développeurs en régie, consultants au TJM) iront chez Freebe.

**Pas de déclaration 2035 automatique.** Les professions libérales en BNC qui ont besoin de la déclaration 2035 se tourneront vers Indy.

## Pour qui Abby est-il fait ?

**Abby est idéal pour :**
- Les auto-entrepreneurs qui démarrent et veulent un outil simple sans formation
- Les artisans et prestataires BTP qui facturent par acompte et solde (pour les situations de travaux à l'avancement, vérifiez la formule : la documentation d'Abby n'est pas homogène sur ce point)
- Ceux qui cherchent la meilleure version gratuite permanente du marché
- Les indépendants polyvalents (artisan, commerçant, consultant) qui ont besoin d'un outil généraliste

**Choisissez plutôt Indy** si vous êtes en BNC et avez besoin de la déclaration 2035, ou si l'automatisation comptable via la banque est votre priorité absolue. [Comparer Abby vs Indy →](/comparatifs/indy-vs-abby)

**Choisissez plutôt Freebe** si vous facturez au temps passé et avez besoin d'un suivi du temps et d'un CRM missions intégré. [Comparer Abby vs Freebe →](/comparatifs/freebe-vs-abby)

**Choisissez plutôt Pennylane** si votre CA dépasse 50 000€/an ou si vous travaillez en SASU/EURL. [Voir l'avis Pennylane →](/outils/pennylane)
`,
  qonto: `
## Ce que Qonto fait vraiment bien

**Les intégrations comptables** de Qonto sont les plus nombreuses du marché : Pennylane, Indy, Abby, Freebe, QuickBooks... La synchronisation est instantanée et évite toute saisie manuelle.

**Le support 7j/7** par chat et par téléphone est un vrai point fort quand vous avez un problème urgent.

**La solidité de l'offre** : Qonto est l'un des acteurs les plus installés du compte pro en ligne en Europe. Comme toutes les néobanques agréées comme établissement de paiement, vos fonds sont cantonnés (isolés de ceux de l'entreprise) plutôt que couverts par la garantie des dépôts de 100 000 € du FGDR.

## Les limites de Qonto

**Le prix** est le premier frein : 9 € HT/mois en annuel pour la formule Basic, 11 € HT sans engagement, et aucune offre gratuite, là où Shine en propose une.

**Pas de dépôt d'espèces.** Aucune formule Qonto ne permet de déposer du liquide. Pour un artisan, un commerçant ou un prestataire qui encaisse en espèces, c'est un point bloquant : Shine, qui les accepte via des buralistes, est alors plus adapté.

**Pas de taux d'épargne** : contrairement à Shine qui propose une poche d'épargne rémunérée, Qonto ne propose pas cette fonctionnalité sur les plans de base.

## Pour qui Qonto est-il fait ?

Qonto est un excellent choix pour les **structures en croissance** et tous ceux qui veulent les **meilleures intégrations comptables**. En revanche, pour un **artisan** qui encaisse des espèces, Shine est plus adapté. Pour un freelance qui cherche uniquement à séparer ses finances à moindre coût, Shine est une alternative valable.

## Qonto vs les alternatives

| Outil | Prix | Meilleur pour |
|---|---|---|
| **Qonto** | ${prixDe('qonto')} | Multifonctions, intégrations, équipes |
| **Shine** | ${prixDe('shine')} | Offre gratuite, dépôt d'espèces |
| **Compte courant dédié** | 0€ | CA < 10 000€/an |

→ [Comparer Qonto vs Shine](/comparatifs/qonto-vs-shine)
→ [Voir toutes les banques pro](/comparatifs/banques-pro)
`,
  shine: `
## Ce que Shine fait vraiment bien

**Le prix est clairement son premier argument.** L'offre Free est gratuite sans limite de durée, et la formule Start est à 9 € HT/mois en annuel. Qonto, lui, n'a pas d'offre gratuite. Pour un freelance qui démarre, c'est un vrai avantage.

**L'interface est remarquablement soignée.** L'application mobile Shine est l'une des mieux conçues du marché bancaire pro. Navigation fluide, catégorisation automatique des dépenses, tableau de bord clair — tout est pensé pour un usage quotidien agréable.

**La facturation et les devis sont inclus gratuitement.** Contrairement à certaines banques qui facturent ces fonctionnalités en option, Shine intègre un module de devis et facturation dans tous ses plans. Idéal pour les freelances qui veulent tout centraliser.

**L'épargne pro rémunérée** est une fonctionnalité rare parmi les néobanques : Shine propose une poche d'épargne intégrée pour mettre de côté vos provisions URSSAF et impôts.

**L'accompagnement à la création d'entreprise.** Shine propose un service de création de micro-entreprise intégré, ce qui peut simplifier la vie des nouveaux indépendants.

## Les limites de Shine

**Des fonctions avancées plus limitées.** Sous-comptes, intégrations comptables et gestion d'équipe sont moins poussés que chez Qonto. Et l'offre Free reste limitée : cinq virements et trois factures par mois.

**Moins d'intégrations comptables que Qonto.** Les connexions avec les logiciels comptables (Pennylane, Indy, Abby) sont disponibles mais Qonto en propose davantage avec une synchronisation plus fine.

**Moins adapté aux structures complexes.** Multi-utilisateurs, cartes dédiées par département, gestion des notes de frais équipe — Qonto va plus loin pour les structures qui grandissent. Shine reste davantage orienté solo ou très petites structures.

## Shine vs Qonto : lequel choisir ?

C'est la question que se posent la plupart des freelances. La réponse est simple :

**Choisissez Shine si :**
- Vous cherchez une offre gratuite permanente pour démarrer
- Vous encaissez des espèces : Shine permet le dépôt chez les buralistes partenaires, Qonto ne propose pas de dépôt d'espèces
- Vous voulez un compte simple, pensé pour les indépendants

**Choisissez Qonto si :**
- Votre activité grandit et vous avez (ou envisagez) des collaborateurs avec leurs propres cartes
- Vous avez besoin d'intégrations comptables et d'outils de gestion plus poussés
- Vous êtes prêt à payer un abonnement dès le départ

[Voir notre comparatif Shine vs Qonto →](/comparatifs/qonto-vs-shine)
`,
  freebe: `
## Ce que Freebe fait vraiment bien

**Le suivi du temps intégré** est la fonctionnalité qui différencie Freebe de tous ses concurrents. Vous pouvez pointer vos heures directement dans l'application, par mission et par client, et générer une facture basée sur le temps pointé en quelques clics. C'est une fonctionnalité indispensable pour les développeurs, consultants et graphistes qui facturent au temps passé.

**La gestion des missions de A à Z** : Freebe centralise tout le cycle de vie d'une mission — devis, signature électronique, suivi des heures, facturation, relances, paiement. Vous avez une vision claire de chaque mission à tout moment.

**La rentabilité par client** : Freebe calcule automatiquement combien vous gagnez réellement par heure et par client, en tenant compte du temps administratif. C'est souvent une révélation pour les freelances qui découvrent que certains clients sont bien moins rentables qu'ils ne le pensaient.

**Les relances automatiques** sont sobres et professionnelles — un équilibre difficile à trouver. Elles partent automatiquement selon un calendrier que vous définissez, sans paraître agressives.

## Les limites de Freebe

**Pas de version gratuite permanente.** Freebe propose 30 jours d'essai, puis l'abonnement est obligatoire : 15 € TTC/mois en micro-entreprise, 150 € TTC/an en annuel. Pour les freelances avec peu de factures par mois, Abby ou Indy en version gratuite peuvent suffire.

**Moins adapté aux artisans.** Freebe est conçu pour les prestations de services. La gestion des devis avec matériaux, TVA multi-taux et situations de travaux n'est pas son point fort. Pour les artisans, Abby est plus adapté.

**L'interface demande une courte adaptation.** Riche en fonctionnalités, Freebe nécessite quelques heures de prise en main pour exploiter tout son potentiel. Ce n'est pas aussi immédiat qu'Abby.

## Pour qui Freebe est-il fait ?

**Freebe est idéal pour :**
- Les développeurs freelances en mission régie qui facturent au TJM
- Les consultants avec plusieurs clients actifs simultanément
- Les graphistes et créatifs qui veulent analyser la rentabilité de leurs projets
- Les freelances qui ont des impayés et veulent des relances automatiques

**Choisissez plutôt Abby** si vous cherchez le meilleur rapport qualité-prix toutes catégories, si vous êtes artisan, ou si vous avez peu de factures par mois. [Comparer Freebe vs Abby →](/comparatifs/freebe-vs-abby)

**Choisissez plutôt Indy** si vous voulez automatiser votre comptabilité et profitez d'une version gratuite permanente avec connexion bancaire. [Comparer Freebe vs Indy →](/comparatifs/freebe-vs-indy)
`,
  pennylane: `
## Ce que Pennylane fait vraiment bien

**La comptabilité en temps réel** est la grande force de Pennylane. Contrairement aux outils qui génèrent un export PDF à la fin du mois, Pennylane met à jour votre bilan, votre compte de résultat et votre trésorerie en temps réel dès qu'une transaction est enregistrée. Vous savez toujours exactement où vous en êtes.

**La collaboration avec l'expert-comptable** est intégrée et fluide. Votre comptable a accès à un espace dédié, peut annoter des transactions, récupérer les pièces justificatives et préparer vos déclarations sans que vous ayez à lui envoyer des fichiers. Le gain de temps est réel des deux côtés.

**Les intégrations** sont les plus nombreuses du marché français : Qonto, Shine, Stripe, PayPal, HubSpot, Salesforce... La synchronisation est instantanée et élimine toute saisie manuelle.

**Le reporting financier** est très avancé : tableaux de bord personnalisables, analyse de rentabilité, prévision de trésorerie, suivi des créances. Pour un consultant ou une TPE qui doit prendre des décisions financières éclairées, c'est un outil de pilotage réel.

## Les limites de Pennylane

**Le module comptable complet est cher.** L'offre gratuite et la formule Basique à 14 € HT/mois restent accessibles, mais la comptabilité complète passe par la formule Premium à 79 € HT/mois. Pour un freelance au volume modeste, ce niveau n'est pas toujours justifié.

**La courbe d'apprentissage est plus longue.** La richesse fonctionnelle implique une interface plus complexe. Comptez quelques jours pour maîtriser l'outil.

**Pas adapté aux micro-entrepreneurs.** La comptabilité de trésorerie simplifiée du régime micro n'exploite pas les fonctionnalités avancées de Pennylane. Abby ou Indy sont plus adaptés et bien moins chers.

## Pour qui Pennylane est-il fait ?

**Pennylane est idéal pour :**
- Les consultants et freelances avec un CA supérieur à 50 000€/an
- Les indépendants qui travaillent avec un expert-comptable et veulent fluidifier la collaboration
- Les structures en croissance (portage salarial → SASU) qui ont besoin d'une vraie comptabilité IS
- Les profils qui ont besoin d'un reporting financier avancé pour piloter leur activité

**Choisissez plutôt Abby** si vous êtes en micro-entreprise avec un CA modeste. [Comparer Pennylane vs Indy →](/comparatifs/pennylane-vs-indy)

**Choisissez plutôt Indy** si vous êtes en BNC et cherchez la comptabilité automatisée avec déclaration 2035 à moindre coût.
`,
}
