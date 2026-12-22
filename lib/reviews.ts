export interface ToolReview {
  verdict: string
  verdictShort: string
  score: { note: number; facilite: number; prix: number; support: number; fonctions: number }
  pricing: { plan: string; price: string; features: string[] }[]
  faq: { q: string; a: string }[]
  bestFor: string[]
  notFor: string[]
  vsLinks: { slug: string; label: string }[]
}

export const REVIEWS: Record<string, ToolReview> = {

  indy: {
    verdict: `Indy est notre recommandation pour tous les indépendants qui veulent automatiser leur comptabilité sans effort. Sa version gratuite est la plus généreuse du marché : facturation illimitée, connexion bancaire, déclarations URSSAF intégrées. Le service client est particulièrement réactif — difficile de faire mieux.

Son principal avantage concurrentiel : la synchronisation bancaire automatique. Chaque transaction est catégorisée intelligemment, ce qui réduit le temps de comptabilité mensuel à quelques minutes. Pour les freelances et professions libérales qui veulent oublier la comptabilité, c'est l'outil idéal.`,
    verdictShort: "La comptabilité automatisée la plus complète en version gratuite.",
    score: { note: 4.8, facilite: 4.8, prix: 5.0, support: 4.9, fonctions: 4.5 },
    pricing: [
      { plan: 'Essentiel', price: '0 €/mois', features: ['Devis et factures illimités', 'Facturation électronique incluse', 'Compte pro avec carte'] },
      { plan: 'Plus', price: '9 € HT/mois en annuel', features: ['Relances automatiques', 'Signature électronique des devis', 'Suivi des seuils TVA et micro'] },
      { plan: 'Premium', price: 'Dès 15 € HT/mois', features: ['Déclarations URSSAF et TVA automatisées', 'Livre des recettes intégré', 'Tarif selon le statut, jusqu\'à 49 € HT en société'] },
    ],
    faq: [
      { q: 'Indy est-il vraiment gratuit ?', a: "Oui, l'offre Essentiel d'Indy est gratuite sans limite de durée et inclut les devis et factures illimités, la facturation électronique et le compte pro. Les déclarations URSSAF et TVA automatisées et la déclaration 2035 relèvent de l'offre Premium, dès 15 € HT/mois en micro-entreprise." },
      { q: 'Indy fonctionne-t-il pour les professions libérales ?', a: "Oui, Indy est spécialement conçu pour les professions libérales BNC. Il gère la déclaration 2035, le livre des recettes et les spécificités comptables des libéraux." },
      { q: 'Quelle banque peut-on connecter à Indy ?', a: "Indy se connecte à la quasi-totalité des banques françaises : BNP, Société Générale, Crédit Agricole, Qonto, Shine, Boursorama, etc. La synchronisation est automatique et quotidienne." },
    ],
    bestFor: ["Freelances cherchant la version gratuite la plus complète", "Professions libérales BNC (médecins, avocats, consultants)", "Indépendants qui veulent automatiser leur comptabilité", "Utilisateurs qui valorisent un support client ultra-réactif"],
    notFor: ["Artisans avec des devis complexes (matériaux, TVA multi-taux)", "Sociétés à l'IS (SASU, EURL) — préférez Pennylane", "Ceux qui ont besoin d'un suivi du temps par mission"],
    vsLinks: [{ slug: 'indy-vs-abby', label: 'Indy vs Abby' }, { slug: 'freebe-vs-indy', label: 'Indy vs Freebe' }, { slug: 'freebe-vs-abby', label: 'Freebe vs Abby' }],
  },

  freebe: {
    verdict: `Freebe est la référence pour les freelances en services : développeurs, designers, consultants, rédacteurs. Ce qui le distingue de tous les autres outils, c'est la gestion complète de la mission — du devis signé à la facture finale en passant par le suivi du temps passé et la rentabilité par client.

C'est le seul logiciel de notre sélection qui vous donne une vision claire de combien vous gagnez réellement par heure et par client, en tenant compte du temps administratif. Pour les freelances qui veulent optimiser leur activité et pas seulement la gérer, c'est indispensable.`,
    verdictShort: "Le meilleur outil pour les freelances en services qui facturent au temps passé.",
    score: { note: 4.4, facilite: 4.5, prix: 3.8, support: 4.5, fonctions: 4.8 },
    pricing: [
      { plan: 'Micro-entreprise', price: '15 € TTC/mois', features: ['Toutes les fonctionnalités incluses', 'Suivi du temps et des missions', 'Déclarations URSSAF'] },
      { plan: 'Annuel', price: '150 € TTC/an', features: ['Soit 12,50 €/mois', 'Mêmes fonctionnalités', 'Autres statuts : tarif selon la structure'] },
    ],
    faq: [
      { q: 'Freebe est-il adapté aux auto-entrepreneurs ?', a: "Oui, Freebe est conçu pour les auto-entrepreneurs et micro-entrepreneurs en services. Il gère les spécificités du régime micro (livre des recettes, déclarations URSSAF) tout en offrant des fonctionnalités avancées de suivi des missions." },
      { q: 'Quelle est l\'offre de découverte Freebe ?', a: "Freebe propose 30 jours d\'essai sans carte bancaire. Ensuite, l\'abonnement est à 15 € TTC/mois pour une micro-entreprise, ou 150 € TTC/an. Il n\'y a pas de version gratuite permanente, contrairement à Indy ou Abby." },
      { q: 'Peut-on facturer en devises étrangères avec Freebe ?', a: "Oui, Freebe permet de créer des factures en euros et en devises étrangères, ce qui est pratique pour les freelances avec des clients internationaux." },
    ],
    bestFor: ["Freelances qui facturent au temps passé ou à la journée", "Consultants avec plusieurs clients actifs simultanément", "Indépendants qui veulent analyser la rentabilité de leurs missions", "Ceux qui ont besoin de contrats et bons de commande intégrés"],
    notFor: ["Auto-entrepreneurs avec peu de factures par mois (Abby ou Indy suffit)", "Artisans et commerçants (moins adapté au BTP/commerce)", "Budget serré — la version payante est obligatoire après 30 jours"],
    vsLinks: [{ slug: 'freebe-vs-abby', label: 'Freebe vs Abby' }, { slug: 'freebe-vs-indy', label: 'Freebe vs Indy' }, { slug: 'indy-vs-abby', label: 'Indy vs Abby' }],
  },

  abby: {
    verdict: `Abby est, à égalité avec Indy, l'outil le mieux noté de notre comparatif pour les auto-entrepreneurs. Sa version gratuite permanente inclut les devis et factures illimités et la facturation électronique, Abby étant plateforme agréée. La déclaration URSSAF directe relève de la formule Start, dès 7,20 € HT/mois en annuel.

Ce qui distingue Abby de ses concurrents, c'est sa polyvalence : que vous soyez artisan, commerçant, freelance ou consultant, l'outil s'adapte. La facturation électronique certifiée PA est un vrai avantage concurrentiel — vos clients grands comptes peuvent déjà intégrer vos factures dans leurs systèmes.`,
    verdictShort: "Un excellent rapport qualité-prix, parmi les outils les mieux notés de notre grille.",
    score: { note: 4.8, facilite: 4.9, prix: 5.0, support: 4.4, fonctions: 4.7 },
    pricing: [
      { plan: 'Basique', price: '0 €/mois', features: ['Devis et factures illimités', 'Facturation électronique incluse', 'Livre des recettes'] },
      { plan: 'Start', price: '7,20 € HT/mois en annuel', features: ['9 € HT sans engagement', 'Déclaration et paiement URSSAF', 'Envoi des factures par e-mail et acomptes'] },
      { plan: 'Pro', price: '12 € HT/mois en annuel', features: ['15 € HT sans engagement', 'Connexion bancaire', 'Gestion de la TVA'] },
    ],
    faq: [
      { q: 'Abby est-il conforme à la facturation électronique ?', a: "Oui. Abby génère vos factures au format Factur-X et s'interface avec une plateforme agréée. L'obligation de réception est en vigueur depuis le 1er septembre 2026, et l'émission au format structuré deviendra obligatoire au 1er septembre 2027 pour les micro-entreprises." },
      { q: "La version gratuite d'Abby est-elle vraiment illimitée ?", a: "Oui, la version gratuite d'Abby permet de créer un nombre illimité de factures et devis, de gérer vos déclarations URSSAF et d'accéder à la facturation électronique certifiée. La connexion bancaire et le paiement en ligne nécessitent un plan payant." },
      { q: 'Abby est-il adapté aux artisans du BTP ?', a: "Oui pour la plupart des artisans : Abby crée les devis (signés électroniquement en formule Pro), puis les factures d'acompte et de solde directement depuis le devis, et applique les taux de TVA du bâtiment. Pour la facturation à l'avancement (situations de travaux), vérifiez la formule avant de vous abonner : la documentation d'Abby n'est pas homogène sur ce point." },
    ],
    bestFor: ["Tous les auto-entrepreneurs cherchant le meilleur gratuit", "Artisans, commerçants et prestataires polyvalents", "Ceux qui ont besoin de facturation électronique certifiée maintenant", "Budget limité qui veut quand même un outil professionnel"],
    notFor: ["Freelances qui ont besoin de suivi du temps (préférez Freebe)", "Professions libérales avec déclaration 2035 complexe (préférez Indy)", "Grandes structures à l'IS (préférez Pennylane)"],
    vsLinks: [{ slug: 'indy-vs-abby', label: 'Abby vs Indy' }, { slug: 'freebe-vs-abby', label: 'Abby vs Freebe' }],
  },

  qonto: {
    verdict: `Qonto est la néobanque pro la plus complète du marché français pour les indépendants et les TPE. Ouverture de compte en ligne, IBAN français, outil de facturation intégré, sous-comptes et intégrations comptables natives : c'est la solution la plus aboutie pour une activité qui se structure, en particulier si vous travaillez avec un expert-comptable ou un logiciel comme Pennylane ou Indy.

Sa principale limite est concrète : Qonto ne permet pas de déposer des espèces, quelle que soit la formule. Pour un artisan ou un commerçant qui encaisse du liquide, c'est un point bloquant — Shine, qui le permet via un réseau de buralistes, est alors plus adapté. Qonto n'a pas non plus d'offre gratuite : l'entrée de gamme démarre à 9 € HT par mois en engagement annuel.`,
    verdictShort: "La néobanque pro la plus complète, idéale pour une activité qui se structure — mais sans dépôt d'espèces.",
    score: { note: 4.5, facilite: 4.7, prix: 4.2, support: 4.4, fonctions: 4.8 },
    pricing: [
      { plan: 'Basic', price: '9 € HT/mois en annuel', features: ['11 € HT sans engagement', '1 carte Mastercard', '30 virements SEPA inclus'] },
      { plan: 'Smart', price: '19 € HT/mois en annuel', features: ['60 virements inclus', 'Sous-comptes', 'Encaissement de chèques'] },
      { plan: 'Premium', price: '39 € HT/mois en annuel', features: ['Quotas étendus', 'Pour une activité à fort volume', 'Aucune formule avec dépôt d\'espèces'] },
    ],
    faq: [
      { q: 'Qonto est-il une vraie banque ?', a: "Qonto est agréé par l'ACPR et fonctionne comme un établissement de paiement : les fonds de ses clients sont protégés par cantonnement auprès de banques partenaires, et non par la garantie des dépôts d'un établissement de crédit. Son statut réglementaire peut évoluer : vérifiez-le sur le site de Qonto au moment de souscrire." },
      { q: 'Peut-on déposer des espèces avec Qonto ?', a: "Non. Qonto ne propose aucune solution de dépôt d'espèces, quelle que soit la formule. Si vous encaissez du liquide, Shine le permet via un réseau de buralistes partenaires, tout comme les banques traditionnelles." },
      { q: 'Qonto accepte-t-il les chèques ?', a: "Oui, par envoi postal après saisie dans l'application, avec un quota inclus selon la formule. Le délai d'encaissement est plus long qu'un dépôt en agence." },
    ],
    bestFor: ["Indépendants et TPE qui veulent la banque pro la plus complète", "Freelances qui travaillent avec un expert-comptable ou un logiciel de comptabilité", "Activités en croissance qui ont besoin de sous-comptes", "Ceux qui prévoient de passer en société"],
    notFor: ["Artisans et commerçants qui encaissent des espèces (Shine est adapté)", "Budget très serré : pas d'offre gratuite, contrairement à Shine"],
    vsLinks: [{ slug: 'qonto-vs-shine', label: 'Qonto vs Shine' }],
  },

  shine: {
    verdict: `Shine est la banque pro la plus accessible pour démarrer : son offre Free est gratuite en permanence, avec un IBAN français, une carte Mastercard, cinq virements par mois et un outil de facturation. Les formules payantes démarrent à 9 € HT par mois en engagement annuel.

Son avantage le plus concret face à Qonto : Shine permet de déposer des espèces via un réseau de buralistes partenaires. Pour un artisan, un commerçant ou toute activité qui encaisse du liquide, c'est souvent le critère décisif. Shine a par ailleurs été élu Service Client de l'Année 2026. En contrepartie, ses fonctions avancées — sous-comptes, intégrations, gestion d'équipe — sont moins poussées que celles de Qonto.`,
    verdictShort: "La banque pro la plus accessible, gratuite pour démarrer, et la seule des deux à accepter les espèces.",
    score: { note: 4.7, facilite: 4.8, prix: 5.0, support: 4.6, fonctions: 4.2 },
    pricing: [
      { plan: 'Free', price: '0 €/mois', features: ['1 carte Mastercard Basic', '5 virements par mois', '3 factures par mois'] },
      { plan: 'Start', price: '9 € HT/mois en annuel', features: ['11 € HT sans engagement', '30 virements, facturation illimitée', 'Dépôt d\'espèces via buralistes partenaires'] },
      { plan: 'Plus', price: '20 € HT/mois en annuel', features: ['25 € HT sans engagement', '2 cartes Premium, 100 virements', 'Assurances et assistance incluses'] },
    ],
    faq: [
      { q: 'Shine propose-t-elle le dépôt d\'espèces ?', a: "Oui, via un réseau de buralistes partenaires. C'est l'un de ses principaux avantages face à Qonto, qui ne le propose pas. Les conditions — quotas et frais éventuels — dépendent de la formule : vérifiez-les sur la grille tarifaire de Shine." },
      { q: 'Shine est-elle sécurisée ?', a: "Shine est agréée par l'ACPR comme établissement de paiement : les fonds de ses clients sont protégés par cantonnement auprès de banques partenaires, et non par la garantie des dépôts d'un établissement de crédit. Les cartes sont des Mastercard." },
      { q: 'Shine est-elle vraiment gratuite ?', a: "L'offre Free l'est, sans limite de durée, avec une carte, cinq virements et trois factures par mois. Au-delà, la formule Start est à 9 € HT par mois en engagement annuel, 11 € HT sans engagement." },
    ],
    bestFor: ["Freelances qui démarrent et veulent un compte pro gratuit", "Artisans et commerçants qui encaissent des espèces", "Indépendants qui valorisent un service client réactif", "Petits volumes de transactions"],
    notFor: ["Activités qui ont besoin de nombreux sous-comptes ou d'intégrations avancées (Qonto est plus complet)", "Équipes importantes, pour lesquelles l'offre Business devient coûteuse"],
    vsLinks: [{ slug: 'qonto-vs-shine', label: 'Shine vs Qonto' }],
  },

  pennylane: {
    verdict: `Pennylane est la référence pour les freelances et dirigeants qui veulent une vision financière complète en temps réel. Là où Indy ou Abby automatisent la comptabilité basique, Pennylane va plus loin : tableaux de bord financiers avancés, collaboration avec expert-comptable, gestion de la TVA, prévisionnels de trésorerie.

C'est l'outil idéal pour passer d'une gestion réactive à une gestion proactive de ses finances. Pour un consultant ou freelance qui génère plus de 50 000€ de CA annuel, l'abonnement Essentiel à 24 € HT/mois se rentabilise vite face au temps passé avec un expert-comptable.`,
    verdictShort: "La comptabilité temps réel pour les freelances qui veulent voir loin.",
    score: { note: 4.5, facilite: 4.2, prix: 4.3, support: 4.5, fonctions: 4.9 },
    pricing: [
      { plan: 'Gratuit', price: '0 €/mois', features: ['Réservé aux micro-entreprises', 'Facturation, y compris électronique', 'Synchronisation bancaire de base'] },
      { plan: 'Basique', price: '14 € HT/mois', features: ['Devis, factures et suivi', 'Connexion bancaire', 'Compte pro avec carte'] },
      { plan: 'Essentiel', price: '24 € HT/mois', features: ['Relances automatiques', 'Notes de frais', 'Intégrations'] },
    ],
    faq: [
      { q: 'Pennylane est-il adapté aux micro-entrepreneurs ?', a: "Oui : Pennylane propose une offre gratuite réservée aux micro-entreprises, puis des formules dès 7 € HT/mois. Son point fort reste la comptabilité complète et la collaboration avec un expert-comptable ; pour une micro-entreprise qui a seulement besoin de facturer, Indy ou Abby restent plus simples. Pennylane est plus adapté aux sociétés (SASU, EURL) ou aux freelances avec un fort volume d'activité." },
      { q: 'Pennylane permet-il de collaborer avec un expert-comptable ?', a: "C'est l'une des forces majeures de Pennylane. Votre expert-comptable peut accéder directement à votre dossier, passer des écritures, préparer la liasse fiscale et communiquer avec vous en temps réel depuis la plateforme." },
      { q: 'Pennylane gère-t-il la TVA ?', a: "Oui, Pennylane gère la TVA de manière automatisée : calcul et préparation des déclarations CA3 (le régime simplifié et sa déclaration annuelle CA12 sont supprimés depuis le 1er janvier 2027). C'est particulièrement utile pour les freelances qui dépassent les seuils de franchise de TVA." },
    ],
    bestFor: ["Freelances avec fort CA (>50 000€) qui veulent une vraie visibilité financière", "Consultants qui travaillent avec un expert-comptable", "SASU et EURL cherchant la meilleure comptabilité automatisée", "Indépendants qui veulent anticiper leur trésorerie"],
    notFor: ["Micro-entrepreneurs avec peu d'opérations (trop cher)", "Débutants — la courbe d'apprentissage est plus longue"],
    vsLinks: [{ slug: 'pennylane-vs-indy', label: 'Pennylane vs Indy' }],
  },
  vosfactures: {
    verdict: "VosFactures est un logiciel de facturation en ligne édité par Factuali, basé à Nice. Son atout principal en 2026 : il est lui-même plateforme agréée, immatriculé par la DGFiP le 15 avril 2026, et ce statut est inclus dans toutes ses formules sans surcoût. Il couvre l'essentiel de la facturation — devis, factures, bons de commande, avoirs, relances — avec une API ouverte et des intégrations e-commerce natives. Sa formule payante d'entrée à 5 € HT par mois est la moins chère de notre comparatif. En contrepartie, il ne tient pas de comptabilité, et sa formule gratuite, limitée à trois documents par mois, sert davantage d'essai que d'outil quotidien.",
    verdictShort: "Plateforme agréée native à petit prix — mais sans comptabilité.",
    score: { note: 4.4, facilite: 4.4, prix: 4.6, support: 4.0, fonctions: 4.3 },
    pricing: [
      { plan: 'Micro', price: 'Gratuit', features: ['3 documents par mois', 'Plateforme agréée incluse'] },
      { plan: 'Basique', price: '5 € HT/mois', features: ['Plateforme agréée incluse', 'Émission et réception électroniques'] },
      { plan: 'Formules supérieures', price: "Jusqu'à 60 € HT/mois", features: ['Volumes et fonctions étendus', "Détail sur le site de l'éditeur"] },
    ],
    faq: [
      { q: "VosFactures est-il une plateforme agréée ?", a: "Oui. VosFactures a été immatriculé comme plateforme agréée par la DGFiP le 15 avril 2026. Il peut donc émettre, recevoir et transmettre vos factures électroniques sans passer par un prestataire tiers, et ce statut est inclus dans toutes les formules, y compris la moins chère." },
      { q: "La formule gratuite est-elle utilisable au quotidien ?", a: "Rarement. Elle est limitée à trois documents par mois : un devis et deux factures suffisent à l'épuiser. Elle permet de tester l'outil ; pour une activité régulière, la formule Basique à 5 € HT par mois est plus réaliste." },
      { q: "VosFactures fait-il la comptabilité ?", a: "Non. C'est un logiciel de facturation : il couvre la pré-comptabilité et les exports, mais pas la tenue comptable, le bilan ni la liasse fiscale. En micro-entreprise, ce n'est généralement pas un problème ; au régime réel, il faudra un logiciel comptable ou un expert-comptable en complément." },
      { q: "Convient-il aux boutiques en ligne ?", a: "Oui, c'est un de ses points forts : il propose des intégrations avec WooCommerce, PrestaShop, Shopify et Wix, ainsi qu'une API ouverte pour automatiser la facturation des ventes." },
    ],
    bestFor: ["Auto-entrepreneurs qui veulent une plateforme agréée au plus petit prix", "Boutiques en ligne sous WooCommerce, PrestaShop, Shopify ou Wix", "Ceux qui veulent un outil de facturation simple, sans module comptable superflu"],
    notFor: ["Ceux qui cherchent une offre gratuite utilisable au quotidien (Indy est plus adapté)", "Indépendants au régime réel qui veulent la comptabilité intégrée (Indy ou Pennylane)", "Ceux qui gèrent tout depuis leur téléphone : l'application est moins complète que le web"],
    vsLinks: [{ slug: 'logiciels-facturation', label: 'Comparatif des logiciels de facturation' }],
  },

  alan: {
    verdict: `Alan est la mutuelle la mieux notée de notre comparatif pour les freelances et auto-entrepreneurs. Conçue dès le départ pour les indépendants, elle offre ce qu'aucune mutuelle traditionnelle ne propose : remboursements en 24h, téléconsultation incluse dans tous les forfaits, et une application mobile qui rend la santé aussi simple qu'une application bancaire.

Alan revendique plus d'un million d'assurés en 2026. Pour un indépendant qui veut oublier les formulaires papier et être remboursé rapidement, c'est une solution très solide. Sa limite principale : Alan ne propose pas de contrat de prévoyance pour les indépendants, à souscrire ailleurs.`,
    verdictShort: "La mutuelle 100 % digitale la mieux notée de notre comparatif — sans prévoyance pour les indépendants.",
    score: { note: 4.7, facilite: 5.0, prix: 4.4, support: 4.7, fonctions: 4.8 },
    pricing: [
      { plan: 'Essentiel', price: 'Dès 23 €/mois', features: ['Formule d\'entrée de gamme', 'Prix d\'appel : tarif réel selon âge et lieu', 'Téléconsultation incluse'] },
      { plan: 'Confort', price: 'Dès 34 €/mois', features: ['Optique et soins courants renforcés', 'Remboursements rapides', 'Sans délai de carence'] },
      { plan: 'Privilège', price: 'Dès 66 €/mois', features: ['Haut de gamme', 'Hospitalisation et dépassements renforcés', 'Adapté aux familles'] },
    ],
    faq: [
      { q: 'Alan rembourse-t-il vraiment en 24h ?', a: "Alan annonce des remboursements très rapides, souvent dès le lendemain pour les soins courants. La télétransmission et le tiers payant évitent la plupart des démarches ; les soins plus complexes peuvent prendre davantage de temps." },
      { q: 'Alan est-il compatible avec le régime Madelin ?', a: "Oui, ses contrats pour travailleurs non salariés sont éligibles à la loi Madelin. La déduction ne concerne que les indépendants au régime réel (entrepreneur individuel au réel, gérant d'EURL, gérant majoritaire de SARL) ; en micro-entreprise, aucune déduction n'est possible." },
      { q: 'Puis-je garder mon médecin avec Alan ?', a: "Oui, Alan n'impose pas de réseau de soins fermé. Vous pouvez consulter n'importe quel médecin en France. Alan fonctionne en tiers payant automatique chez la majorité des professionnels de santé." },
    ],
    bestFor: ["Freelances qui veulent la meilleure expérience digitale", "Indépendants qui valorisent la réactivité des remboursements", "Ceux qui utilisent régulièrement la téléconsultation", "TNS qui veulent optimiser avec le régime Madelin"],
    notFor: ["Indépendants qui cherchent aussi une prévoyance : Alan n'en propose pas", "Garanties dentaires élevées (la gamme Santé Pro d'April monte jusqu'à 550 % BR)"],
    vsLinks: [{ slug: 'alan-vs-harmonie', label: 'Alan vs Wemind' }],
  },

  wemind: {
    verdict: `Wemind est notre recommandation pour les auto-entrepreneurs et freelances qui cherchent le meilleur rapport qualité-prix. Avec un prix d'appel dès 22 €/mois, c'est l'une des entrées de gamme les plus basses de notre comparatif, avec une couverture correcte sur les soins courants, le dentaire et l'optique. Sa communauté d'indépendants et son positionnement spécialisé freelances en font un choix cohérent pour ceux qui démarrent ou qui ont un budget limité. Sans engagement, vous pouvez résilier à tout moment si vos besoins évoluent.`,
    verdictShort: 'La mutuelle la moins chère du marché pour les freelances — dès 22€/mois, sans engagement.',
    score: { note: 4.5, facilite: 4.5, prix: 5.0, support: 4.0, fonctions: 4.2 },
    pricing: [
      { plan: 'Micro-entrepreneur', price: 'À partir de 22€/mois', features: ['Soins courants', 'Dentaire', 'Optique', 'Téléconsultation incluse'] },
      { plan: 'Freelance+', price: 'Sur devis', features: ['Tout Micro + prévoyance', 'RC Pro disponible', 'Hospitalisation renforcée'] },
    ],
    faq: [
      { q: 'Wemind est-elle une vraie mutuelle ?', a: "Oui, Wemind est un assureur santé agréé, spécialisé dans les offres pour freelances et micro-entrepreneurs. Elle propose une couverture complémentaire santé classique ainsi que des options prévoyance et RC Pro." },
      { q: 'Comment résilier une mutuelle Wemind ?', a: "Wemind se résilie sans engagement. Vous pouvez envoyer votre demande depuis l'espace client ou par email. Il n'y a pas de préavis de 2 mois contrairement aux mutuelles traditionnelles." },
      { q: 'Wemind propose-t-elle la téléconsultation ?', a: "Oui, Wemind inclut la téléconsultation médicale dans ses offres. Vous pouvez consulter un médecin à distance depuis l'application, 7j/7." },
    ],
    bestFor: ["Auto-entrepreneurs avec budget limité (dès 22€/mois)", "Freelances cherchant une mutuelle sans engagement", "Indépendants qui veulent rejoindre une communauté de freelances"],
    notFor: ["Ceux qui veulent les remboursements les plus rapides (Alan est plus rapide)", "Professions libérales cherchant un contrat Madelin optimisé (April est plus adapté)"],
    vsLinks: [{ slug: 'alan-vs-harmonie', label: 'Wemind vs Alan' }],
  },
  april: {
    verdict: "April conçoit des complémentaires santé pour travailleurs non salariés depuis plus de vingt-cinq ans, avec une gamme dédiée déclinée en trois lignes : Santé Pro Start (offre budget, cinq niveaux), Santé Pro (cœur de gamme, six niveaux) et Santé PRO Privilège (trois niveaux premium). C'est l'offre la plus large de notre comparatif, avec des garanties dentaires qui montent jusqu'à 550 % de la base de remboursement sur la gamme Santé Pro. Toutes les formules sont des contrats responsables éligibles à la déduction Madelin, ce qui en fait un choix cohérent pour un indépendant au régime réel. En contrepartie, aucun tarif n'est public : tout passe par un devis, et la multiplicité des niveaux demande un peu de temps pour choisir.",
    verdictShort: "La gamme TNS la plus complète du comparatif, éligible Madelin — mais uniquement sur devis.",
    score: { note: 4.2, facilite: 4.0, prix: 3.8, support: 3.8, fonctions: 4.9 },
    pricing: [
      { plan: 'Santé Pro Start', price: 'Sur devis', features: ['5 niveaux de garanties', 'Offre budget', 'Sans limite d\u2019âge à l\u2019adhésion'] },
      { plan: 'Santé Pro', price: 'Sur devis', features: ['6 niveaux de garanties', 'Dentaire jusqu\u2019à 550 % BR', 'Éligible Madelin'] },
      { plan: 'Santé PRO Privilège', price: 'Sur devis', features: ['3 niveaux premium', 'Réseau de soins Kalixia', 'Téléconsultation incluse'] },
    ],
    faq: [
      { q: "La mutuelle April est-elle déductible en micro-entreprise ?", a: "Non. La déduction Madelin est réservée aux travailleurs non salariés imposés au régime réel : entrepreneur individuel au réel, gérant d'EURL, gérant majoritaire de SARL. En micro-entreprise, l'abattement forfaitaire remplace toute déduction de charges, et le président d'une SASU, assimilé salarié, ne relève pas non plus de ce dispositif." },
      { q: "Peut-on souscrire April entièrement en ligne ?", a: "Oui. L'adhésion aux contrats santé TNS se fait en ligne, sans questionnaire médical, et sans délai de carence sur les garanties de base. Le tarif, en revanche, n'est affiché qu'après une demande de devis, car il dépend de l'âge, de la zone géographique et du niveau choisi." },
      { q: "À quoi sert la surcomplémentaire April ?", a: "Elle renforce les remboursements, notamment sur les dépassements d'honoraires. Attention : c'est un contrat non responsable, dont la cotisation n'est pas déductible au titre de la loi Madelin, contrairement au contrat principal." },
      { q: "Peut-on résilier sa mutuelle April ?", a: "Oui, à tout moment après la première année de contrat, comme pour toute complémentaire santé depuis la réforme de la résiliation infra-annuelle entrée en vigueur en décembre 2020." },
    ],
    bestFor: ["Indépendants au régime réel qui veulent déduire leurs cotisations via la loi Madelin", "Profils avec des besoins dentaires importants (prothèses, implants)", "Ceux qui veulent choisir finement leur niveau de garanties"],
    notFor: ["Micro-entrepreneurs qui cherchent le tarif d'entrée le plus bas (Wemind est plus adapté)", "Ceux qui veulent une expérience 100 % application et des remboursements en 24 h (Alan est plus adapté)", "Ceux qui veulent connaître le prix sans passer par un devis"],
    vsLinks: [{ slug: 'mutuelles-freelance', label: 'Comparatif des mutuelles' }],
  },

}
