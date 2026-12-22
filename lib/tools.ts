export interface Tool {
  slug: string
  name: string
  logo: string
  logoUrl: string
  tagline: string
  category: 'facturation' | 'banque' | 'comptabilite' | 'mutuelle'
  rating: number
  reviewCount: number
  price: string
  priceDetail: string
  affiliateUrl: string
  freeTrial: string | null
  badge: string | null
  badgeColor: 'green' | 'blue' | 'purple' | null
  pros: string[]
  cons: string[]
  ideal: string
  features: string[]
  commission: string
  exclusiveOffer?: string
}

export const TOOLS: Tool[] = [
  {
    slug: 'indy',
    name: 'Indy',
    logo: '🟣',
    logoUrl: '/logos/indy.png',
    tagline: 'La comptabilité et facturation automatisées pour indépendants',
    category: 'facturation',
    rating: 4.8,
    reviewCount: 2840,
    price: 'Gratuit',
    priceDetail: 'Plus dès 9 € HT/mois en annuel, Premium dès 15 € HT',
    affiliateUrl: 'https://www.indy.fr/?ae=1514',
    freeTrial: '30 jours satisfait ou remboursé',
    badge: 'Offre gratuite',
    badgeColor: 'purple',
    pros: [
      'Comptabilité 100% automatisée via connexion bancaire',
      'Déclarations URSSAF intégrées',
      'Interface très intuitive',
      'Version gratuite généreuse',
    ],
    cons: [
      'Facturation basique en version gratuite',
      'Moins adapté aux artisans',
    ],
    ideal: 'Freelances et professions libérales souhaitant automatiser leur comptabilité',
    features: ['Connexion bancaire', 'Déclarations URSSAF', 'Facturation électronique', 'Livre des recettes', 'Application mobile', 'Création de société'],
    commission: '+10€ inscription · +50€ abonnement Micro · +120€ abonnement EI · +250€ abonnement Société',
    exclusiveOffer: 'Via notre lien : 1er mois offert sur les plans payants',
  },
  {
    slug: 'freebe',
    name: 'Freebe',
    logo: '🔵',
    logoUrl: '/logos/freebe.png',
    tagline: 'La gestion complète pensée pour les freelances',
    category: 'facturation',
    rating: 4.4,
    reviewCount: 1920,
    price: 'À partir de 15 € TTC/mois',
    priceDetail: '150 € TTC/an en annuel, tarif micro-entreprise',
    affiliateUrl: 'https://link.freebe.me/Outils-Freelance',
    freeTrial: '30 jours d\'essai',
    badge: 'Suivi du temps',
    badgeColor: 'blue',
    pros: [
      'Conçu spécifiquement pour les freelances',
      'Gestion du temps et de la rentabilité',
      'Suivi des missions de A à Z',
      'Relances automatiques élégantes',
    ],
    cons: [
      'Pas d\'offre gratuite, 15 € TTC/mois en micro-entreprise',
      'Moins adapté aux commerçants',
    ],
    ideal: 'Freelances en services : consultants, développeurs, designers, rédacteurs',
    features: ['Devis & factures', 'Suivi du temps', 'Suivi des missions', 'Déclaration CA', 'CRM simplifié'],
    commission: '50% du CA HT généré pendant la 1ère année',
    exclusiveOffer: 'Via notre lien : 2 mois offerts au lieu de 30 jours',
  },
  {
    slug: 'abby',
    name: 'Abby',
    logo: '🟢',
    logoUrl: '/logos/abby.png',
    tagline: 'Le logiciel tout-en-un pour auto-entrepreneurs',
    category: 'facturation',
    rating: 4.8,
    reviewCount: 3100,
    price: 'Gratuit',
    priceDetail: 'Payant dès 7,20 € HT/mois en annuel (9 € sans engagement)',
    affiliateUrl: 'https://c3po.link/QsNZwhTBgx',
    freeTrial: '14 jours d\'essai',
    badge: 'Idéal pour démarrer',
    badgeColor: 'green',
    pros: [
      'Très bon rapport qualité-prix',
      'Interface moderne et intuitive',
      'Offre gratuite : devis et factures illimités, facturation électronique incluse',
      'Plateforme agréée DGFiP',
    ],
    cons: [
      'Uniquement pour micro-entreprises',
      'Pas adapté aux SARL/SAS',
    ],
    ideal: 'Auto-entrepreneurs souhaitant un outil complet et abordable',
    features: ['Facturation illimitée', 'Comptabilité', 'Déclarations', 'Paiement en ligne', 'Application mobile'],
    commission: 'Variable — forfait par client activé',
    exclusiveOffer: 'Via notre lien : 30 jours d\'essai gratuit sans CB',
  },
  {
    slug: 'vosfactures',
    name: 'VosFactures',
    logo: '🧾',
    logoUrl: '/logos/vosfactures.png',
    tagline: 'Plateforme agréée DGFiP, facturation simple dès 5 € HT/mois',
    category: 'facturation',
    rating: 4.4,
    reviewCount: 0,
    price: 'À partir de 5 € HT/mois',
    priceDetail: 'Formule gratuite limitée à 3 documents/mois',
    affiliateUrl: 'https://vosfactures.fr',
    freeTrial: '30 jours gratuits',
    badge: 'Plateforme agréée',
    badgeColor: 'blue',
    pros: ['Plateforme agréée DGFiP depuis le 15 avril 2026, incluse dans toutes les formules', 'Formule payante dès 5 € HT/mois', 'Devis, factures, bons de commande, avoirs et relances', 'API ouverte et intégrations e-commerce (WooCommerce, PrestaShop, Shopify, Wix)'],
    cons: ['Pas de comptabilité intégrée', 'Formule gratuite limitée à 3 documents par mois', 'Application mobile moins complète que la version web'],
    ideal: 'Auto-entrepreneurs et TPE qui veulent une facturation électronique conforme à petit prix, notamment en e-commerce',
    features: ['Devis et factures', 'Relances', 'Plateforme agréée', 'E-reporting', 'API', 'Intégrations e-commerce'],
    commission: 'Aucune à ce jour',
  },
  {
    slug: 'qonto',
    name: 'Qonto',
    logo: '🔶',
    logoUrl: '/logos/qonto.png',
    tagline: 'La banque pro en ligne des indépendants et des PME',
    category: 'banque',
    rating: 4.5,
    reviewCount: 5200,
    price: 'À partir de 9 € HT/mois',
    priceDetail: 'En annuel, 11 € HT sans engagement',
    affiliateUrl: 'https://lb.affilae.com/r/?p=5ce4f2a2b6302009e29d84f3&af=2630&lp=https%3A%2F%2Fqonto.com%2Ffr%3Futm_medium%3Daffilaefr%26utm_source%3Daffiliate%26utm_campaign%3Doutils-freelance-fr',
    freeTrial: '30 jours d\'essai',
    badge: 'Intégrations comptables',
    badgeColor: 'blue',
    pros: [
      'Ouverture de compte en 10 minutes',
      'Facturation intégrée gratuite',
      'IBAN français dès le départ',
      'Sous-comptes et intégrations comptables natives',
    ],
    cons: [
      'Aucun dépôt d\'espèces possible',
      'Pas d\'offre gratuite',
    ],
    ideal: 'Tous les indépendants cherchant une banque pro complète et reconnue',
    features: ['IBAN français', 'Carte Mastercard', 'Facturation incluse', 'Intégrations comptables', 'Support 7j/7'],
    commission: '80€ par client approuvé',
    exclusiveOffer: 'Via notre lien : 30 jours gratuits inclus',
  },
  {
    slug: 'shine',
    name: 'Shine',
    logo: '✨',
    logoUrl: '/logos/shine.jpg',
    tagline: 'Banque pro et gestion tout-en-un',
    category: 'banque',
    rating: 4.7,
    reviewCount: 2800,
    price: 'Gratuit',
    priceDetail: 'Offre Free, puis Start dès 9 € HT/mois en annuel',
    affiliateUrl: 'https://www.shine.fr/?utm_source=affiliation&utm_medium=affiliae&utm_campaign=outils-freelance-fr&ae=1691',
    freeTrial: 'Offre gratuite permanente',
    badge: 'Dépôt d\'espèces',
    badgeColor: null,
    pros: [
      'Offre gratuite permanente (Free)',
      'Dépôt d\'espèces via un réseau de buralistes partenaires',
      'Facturation et devis inclus',
      'Élu Service Client de l\'Année 2026',
    ],
    cons: [
      'Moins de fonctionnalités avancées que Qonto',
      'Offre Free limitée : 5 virements et 3 factures par mois',
    ],
    ideal: 'Freelances et auto-entrepreneurs cherchant une banque pro économique',
    features: ['IBAN français', 'Carte Visa', 'Facturation', 'Export comptable', 'Épargne pro'],
    commission: '50€ par client approuvé',
  },
  {
    slug: 'pennylane',
    name: 'Pennylane',
    logo: '🪙',
    logoUrl: '/logos/pennylane.png',
    tagline: 'Comptabilité et finances pour pros ambitieux',
    category: 'facturation',
    rating: 4.5,
    reviewCount: 840,
    price: 'Gratuit (micro-entreprise)',
    priceDetail: 'Puis dès 7 € HT/mois : Basique 14 €, Essentiel 24 €',
    affiliateUrl: 'https://lb.affilae.com/r/?p=608019f0b27a1f2e0480a96d&af=502&lp=https%3A%2F%2Fwww.pennylane.com%2Ffr%3Futm_source%3Dafl%26utm_campaign%3Dpennylane-fr%26utm_medium%3Doutils-freelance-fr',
    freeTrial: 'Essai gratuit',
    badge: null,
    badgeColor: null,
    pros: [
      'Comptabilité temps réel très puissante',
      'Collaboration avec expert-comptable facilitée',
      'Reporting financier avancé',
      'Intégrations nombreuses',
    ],
    cons: [
      'Module comptable complet cher (Premium à 79 € HT/mois)',
      'Courbe d\'apprentissage plus longue',
    ],
    ideal: 'Freelances avec fort volume d\'activité souhaitant une vision financière complète',
    features: ['Comptabilité temps réel', 'Facturation', 'Trésorerie', 'TVA automatique', 'Collaboration comptable'],
    commission: '100€ par client activé',
  },

  // MUTUELLES
  {
    slug: 'alan',
    name: 'Alan',
    logo: '🔵',
    logoUrl: '/logos/alan.png',
    tagline: 'La mutuelle 100% digitale des indépendants',
    category: 'mutuelle',
    rating: 4.7,
    reviewCount: 412,
    price: 'À partir de 23 €/mois',
    priceDetail: 'Prix d\'appel, selon âge, lieu et formule',
    affiliateUrl: 'https://alan.com',
    freeTrial: '30 jours satisfait ou remboursé',
    badge: 'Mieux noté des mutuelles',
    badgeColor: 'blue',
    pros: ['Remboursements en 24h', 'App mobile très complète', 'Téléconsultation incluse', 'Sans papier'],
    cons: ['Pas de prévoyance pour les indépendants', 'Réseau de soins limité'],
    ideal: 'Freelances cherchant une mutuelle digitale avec remboursements rapides',
    features: ['Remboursements 24h', 'Téléconsultation', 'App mobile', 'Carte santé'],
    commission: 'Variable',
  },
  {
    slug: 'wemind',
    name: 'Wemind',
    logo: '🟣',
    logoUrl: '/logos/wemind.png',
    tagline: 'La mutuelle pensée pour les freelances et indépendants',
    category: 'mutuelle',
    rating: 4.5,
    reviewCount: 520,
    price: 'À partir de 22 €/mois',
    priceDetail: 'Prix d\'appel, tarif réel sur simulation',
    affiliateUrl: 'https://www.wemind.io',
    freeTrial: null,
    badge: 'Mutuelle + RC Pro',
    badgeColor: 'green',
    pros: ['Tarif parmi les plus bas du marché', 'Prix d\'appel dès 22 €/mois', 'Prévoyance et RC Pro disponibles', 'Communauté d\'indépendants incluse'],
    cons: ['Moins connue qu\'Alan', 'Interface moins aboutie'],
    ideal: 'Auto-entrepreneurs et freelances cherchant la meilleure couverture au meilleur prix',
    features: ['Soins courants', 'Dentaire', 'Optique', 'Prévoyance', 'RC Pro'],
    commission: 'Variable',
  },
  {
    slug: 'april',
    name: 'April Santé',
    logo: '🔴',
    logoUrl: '/logos/april.png',
    tagline: 'La gamme santé TNS la plus large du comparatif, éligible Madelin',
    category: 'mutuelle',
    rating: 4.2,
    reviewCount: 1240,
    price: 'Sur devis',
    priceDetail: 'Selon âge, garanties et région',
    affiliateUrl: 'https://www.april.fr/mutuelle-sante/independant-tns',
    freeTrial: null,
    badge: 'Garanties étendues',
    badgeColor: 'blue',
    pros: ['Dentaire jusqu\'à 550 % BR (gamme Santé Pro)', 'Gamme TNS en 14 niveaux, de l\'offre budget au premium', 'Éligible Madelin pour les TNS au régime réel', 'Adhésion en ligne sans questionnaire médical'],
    cons: ['Tarif uniquement sur devis', 'Offre plus complexe à comparer que Wemind ou Alan'],
    ideal: 'Indépendants au régime réel (EI, EURL) qui veulent des garanties élevées et la déduction Madelin',
    features: ['Soins courants', 'Dentaire renforcé', 'Optique', 'Hospitalisation', 'Madelin'],
    commission: 'Variable',
  },
]

export function getToolsByCategory(category: Tool['category']) {
  return TOOLS.filter(t => t.category === category)
}

export function getToolBySlug(slug: string) {
  return TOOLS.find(t => t.slug === slug)
}


// Outils d'une catégorie — source unique pour les comparatifs, les cartes et les compteurs.
// Ajouter un outil ici avec sa catégorie suffit à le faire apparaître partout.
export const toolsOf = (category: Tool['category']) => TOOLS.filter(t => t.category === category)

// Prix affiché dans les tableaux comparatifs : toujours lu depuis la fiche de l'outil,
// pour qu'aucune page ne puisse afficher un tarif différent de la référence.
export const prixDe = (slug: string) => TOOLS.find(t => t.slug === slug)?.price ?? '—'

// Note éditoriale affichée dans les encarts : lue depuis la fiche, jamais écrite à la main.
export const noteDe = (slug: string) => (TOOLS.find(t => t.slug === slug)?.rating ?? 0).toFixed(1).replace('.', ',')

// Offre d'essai affichée partout : lue depuis la fiche, jamais écrite à la main.
export const essaiDe = (slug: string) => TOOLS.find(t => t.slug === slug)?.freeTrial ?? ''
