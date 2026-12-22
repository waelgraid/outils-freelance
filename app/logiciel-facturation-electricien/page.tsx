import type { Metadata } from 'next'
import { EDITORIAL } from '@/lib/author'
import Link from 'next/link'
import { TOOLS, prixDe, noteDe, essaiDe } from '@/lib/tools'
import { ToolRow } from '@/components/ToolCard'
import { ToolLogo } from '@/components/ToolLogo'
import { StickyBar } from '@/components/StickyBar'
import { BreadcrumbSchema } from '@/components/Schema'
import { VerdictBox } from '@/components/VerdictBox'

export const metadata: Metadata = {
  title: 'Meilleur logiciel de facturation pour électricien 2027',
  description: 'Quel logiciel de facturation pour electricien auto-entrepreneur en 2027 ? Abby, Indy : comparatif adapté aux electriciens indépendants.',
  alternates: { canonical: 'https://www.outils-freelance.fr/logiciel-facturation-electricien/' },
  openGraph: {
    title: 'Meilleur logiciel de facturation pour électricien 2027',
    description: 'Quel logiciel de facturation pour electricien auto-entrepreneur en 2027 ? Abby, Indy : comparatif adapté aux electriciens indépendants.',
    url: 'https://www.outils-freelance.fr/logiciel-facturation-electricien/',
    type: 'website',
    locale: 'fr_FR',
    siteName: 'Outils-Freelance.fr',
    images: [{ url: 'https://www.outils-freelance.fr/og-image.png', width: 1200, height: 630 }],
  },
}

const toolSlugs = ["abby", "indy", "freebe"]
const pageTools = TOOLS.filter(t => toolSlugs.includes(t.slug)).sort((a, b) => b.rating - a.rating)

const faqItems = [
  {
    "q": "Quelles mentions sont obligatoires sur une facture d'electricien ?",
    "a": "Votre facture doit mentionner : votre nom/raison sociale, adresse, SIRET, numero de facture, date, description des travaux, prix unitaire HT, taux de TVA applique, total TTC. Si vous etes en franchise de TVA, la mention « TVA non applicable, art. L. 233-3 du CIBS » est obligatoire (l'ancienne mention « art. 293 B du CGI » reste admise jusqu'au 30 juin 2028). Abby et Indy generent automatiquement toutes ces mentions."
  },
  {
    "q": "Un electricien auto-entrepreneur doit-il avoir un compte bancaire pro ?",
    "a": "Un compte dédié à l'activité devient obligatoire au-delà de 10 000 € de chiffre d'affaires deux années civiles consécutives ; il peut s'agir d'un simple compte courant séparé. Si vous encaissez des espèces sur les chantiers, choisissez une banque qui les accepte : Shine le permet via des buralistes, dès son offre gratuite, alors que Qonto ne le propose pas."
  },
  {
    "q": "Comment gerer les garanties decennale et biennale dans ses factures ?",
    "a": "Il est recommande de mentionner votre assurance responsabilite civile professionnelle et decennale sur vos devis et factures. Vous pouvez ajouter ces informations dans le pied de page de vos documents avec Abby ou Indy."
  },
  {
    "q": "Peut-on facturer en ligne pour un electricien ?",
    "a": "Oui, Abby permet d'inclure un lien de paiement en ligne directement dans vos factures. Vos clients peuvent regler par carte bancaire sans avoir a vous faire un virement manuel — particulierement pratique pour les petites interventions de depannage."
  }
]

export default function Page() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a }
    }))
  }

  return (
    <>
      <BreadcrumbSchema items={[
        { name: 'Accueil', url: 'https://www.outils-freelance.fr/' },
        { name: 'Logiciels de facturation', url: 'https://www.outils-freelance.fr/comparatifs/logiciels-facturation/' },
        { name: 'Logiciel electricien', url: 'https://www.outils-freelance.fr/logiciel-facturation-electricien/' },
      ]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <StickyBar toolSlug="abby" toolName="Abby" toolUrl="https://c3po.link/QsNZwhTBgx" trialLabel="30 jours gratuits" bg="#00C48C" />
      <div className="max-w-4xl mx-auto px-4 py-10">
        <nav className="text-sm text-gray-400 mb-6">
          <Link href="/" className="hover:text-indigo-600">Accueil</Link>
          {' > '}
          <Link href="/comparatifs/logiciels-facturation" className="hover:text-indigo-600">Logiciels de facturation</Link>
          {' > '}Electricien
        </nav>

        <div className="badge-purple mb-3">Mis à jour {EDITORIAL.lastUpdate}</div>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Meilleur logiciel de facturation pour électricien 2027</h1>
        <p className="text-gray-600 leading-relaxed mb-4 max-w-3xl">Électricien indépendant, installateur ou dépanneur, vous avez besoin d'un logiciel de facturation qui s'utilise facilement sur le terrain, gère vos fournitures, vos acomptes et votre TVA. Voici notre sélection 2026.</p>
        <p className="text-gray-600 leading-relaxed mb-8 max-w-3xl">En tant qu'électricien auto-entrepreneur, votre temps sur chantier est précieux. Votre logiciel de facturation doit vous permettre de créer un devis en quelques minutes depuis votre téléphone, de suivre vos paiements et de gérer votre comptabilité sans y passer des soirées entières.</p>

        {/* Bloc stats spécifique électricien */}
        <div className="grid grid-cols-3 gap-4 mb-10">
          <div className="rounded-2xl p-4 text-center" style={{background:'#FEFCE8',border:'1.5px solid #FEF08A'}}>
            <div className="text-2xl font-bold text-yellow-600 mb-1">78 000</div>
            <div className="text-xs text-yellow-800">électriciens indépendants en France (INSEE 2024)</div>
          </div>
          <div className="rounded-2xl p-4 text-center" style={{background:'#FEFCE8',border:'1.5px solid #FEF08A'}}>
            <div className="text-2xl font-bold text-yellow-600 mb-1">2 taux</div>
            <div className="text-xs text-yellow-800">de TVA à gérer : 10 % rénovation, 20 % neuf</div>
          </div>
          <div className="rounded-2xl p-4 text-center" style={{background:'#FEFCE8',border:'1.5px solid #FEF08A'}}>
            <div className="text-2xl font-bold text-yellow-600 mb-1">5 min</div>
            <div className="text-xs text-yellow-800">pour créer et envoyer un devis depuis le chantier</div>
          </div>
        </div>

        <div className="bg-indigo-50 border-2 border-indigo-200 rounded-2xl p-5 mb-8 flex items-start gap-4">
          <ToolLogo slug="abby" name="Abby" size="lg" />
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className="text-xs font-bold text-indigo-700 bg-indigo-100 px-2.5 py-1 rounded-full">Choix electriciens 2027</span>
              <span className="font-bold text-gray-900 text-lg">Abby</span>
            </div>
            <p className="text-sm text-gray-600 mb-2">Le plus adapté aux artisans : devis sur mobile, gestion des matériaux, TVA a 10% et 20%, acomptes. Simple et complet.</p>
            <div className="flex items-center gap-3 text-xs flex-wrap">
              <span className="text-amber-500 font-semibold">&#9733; {noteDe('abby')}/5</span>
              <span className="text-gray-500">{prixDe('abby')}</span>
              <span className="text-green-700 font-semibold bg-green-100 px-2 py-0.5 rounded-full">&#10003; {essaiDe('abby')}</span>
            </div>
          </div>
          <a href="https://c3po.link/QsNZwhTBgx" target="_blank" rel="nofollow sponsored" className="shrink-0 btn-primary text-sm">
            Essayer &rarr;
          </a>
        </div>

        <h2 className="text-2xl font-bold mb-4">Ce dont vous avez besoin</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
          <div key="Creation de devis su" className="card p-4">
            <div className="font-semibold text-gray-900 mb-1">Creation de devis sur smartphone</div>
            <p className="text-sm text-gray-600">Etablir un devis sur place chez le client, integrer les fournitures et la main-d'œuvre, et envoyer par email immediatement.</p>
          </div>
          <div key="Gestion des taux de " className="card p-4">
            <div className="font-semibold text-gray-900 mb-1">Gestion des taux de TVA</div>
            <p className="text-sm text-gray-600">Facturer 10% TVA pour les travaux de renovation et 20% pour les installations neuves sur la meme facture.</p>
          </div>
          <div key="Catalogue matériaux" className="card p-4">
            <div className="font-semibold text-gray-900 mb-1">Catalogue matériaux</div>
            <p className="text-sm text-gray-600">Enregistrer vos references de fournitures electriques avec prix unitaires pour les ajouter en un clic a vos devis.</p>
          </div>
          <div key="Suivi des impayés" className="card p-4">
            <div className="font-semibold text-gray-900 mb-1">Suivi des impayés</div>
            <p className="text-sm text-gray-600">Visualiser en temps reel les factures en attente de paiement et envoyer des relances.</p>
          </div>
        </div>

        
        {/* Tableau comparatif */}
        <div className="overflow-x-auto mb-8">
          <h2 className="text-xl font-bold mb-4">Tableau comparatif des logiciels pour électriciens</h2>
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left px-4 py-3 border border-gray-200 font-semibold">Logiciel</th>
                <th className="text-center px-4 py-3 border border-gray-200 font-semibold">Prix</th>
                <th className="text-center px-4 py-3 border border-gray-200 font-semibold">Devis sur chantier</th>
                <th className="text-center px-4 py-3 border border-gray-200 font-semibold">Acomptes</th>
                <th className="text-center px-4 py-3 border border-gray-200 font-semibold">Catalogue matériaux</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: 'Abby', price: prixDe('abby'), devis: '✅', acompte: '✅', catalogue: '✅' },
                { name: 'Indy', price: prixDe('indy'), devis: '✅', acompte: '✅', catalogue: '⚠️ Limité' },
                { name: 'Freebe', price: prixDe('freebe'), devis: '✅', acompte: '⚠️', catalogue: '✅' },
              ].map((row, i) => (
                <tr key={row.name} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="px-4 py-3 border border-gray-200 font-semibold text-indigo-700">{row.name}</td>
                  <td className="px-4 py-3 border border-gray-200 text-center">{row.price}</td>
                  <td className="px-4 py-3 border border-gray-200 text-center">{row.devis}</td>
                  <td className="px-4 py-3 border border-gray-200 text-center">{row.acompte}</td>
                  <td className="px-4 py-3 border border-gray-200 text-center">{row.catalogue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 className="text-2xl font-bold mb-5">Comparatif 2027</h2>
        <div className="space-y-4 mb-12">
          {pageTools.map((tool, i) => <ToolRow key={tool.slug} tool={tool} rank={i + 1} />)}
        </div>
        <VerdictBox
          slug="abby" name="Abby"
          affiliateUrl="https://c3po.link/QsNZwhTBgx"
          score={4.8}
          verdictShort="Le meilleur logiciel de facturation pour électriciens — complet, mobile, abordable."
          pros={["Devis en 5 min depuis votre téléphone sur le chantier","TVA 10 % rénovation et 20 % neuf sur la même facture","Acomptes et soldes gérés automatiquement","30 jours d'essai gratuit sans CB requise"]}
         
          trialLabel="30 jours gratuits"
          bg="#00C48C"
        />
        <h2 className="text-2xl font-bold mb-6">Questions fréquentes</h2>
        <div className="space-y-4 mb-12">
          {faqItems.map((f, i) => (
            <div key={i} className="card p-5">
              <div className="font-semibold text-gray-900 mb-2">{f.q}</div>
              <p className="text-sm text-gray-600 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>

        <div>
          <h2 className="text-xl font-bold mb-4">Voir aussi</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Link href="/electricien" className="card p-3.5 flex items-center gap-2 hover:border-indigo-200 group">
              <span className="text-sm font-medium group-hover:text-indigo-600">Guide complet électricien indépendant &rarr;</span>
            </Link>
            <Link href="/artisan-btp" className="card p-3.5 flex items-center gap-2 hover:border-indigo-200 group">
              <span className="text-sm font-medium group-hover:text-indigo-600">Guide complet artisan BTP &rarr;</span>
            </Link>
            <Link key="/logiciel-facturation-artisan" href="/logiciel-facturation-artisan" className="card p-3.5 flex items-center gap-2 hover:border-indigo-200 group">
              <span className="text-sm font-medium group-hover:text-indigo-600">Logiciel artisan &rarr;</span>
            </Link>
            <Link key="/blog/mentions-obligatoires-facture-auto-entrepreneur" href="/blog/mentions-obligatoires-facture-auto-entrepreneur" className="card p-3.5 flex items-center gap-2 hover:border-indigo-200 group">
              <span className="text-sm font-medium group-hover:text-indigo-600">Mentions obligatoires facture &rarr;</span>
            </Link>
            <Link key="/comparatifs/logiciels-facturation" href="/comparatifs/logiciels-facturation" className="card p-3.5 flex items-center gap-2 hover:border-indigo-200 group">
              <span className="text-sm font-medium group-hover:text-indigo-600">Tous les logiciels &rarr;</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
