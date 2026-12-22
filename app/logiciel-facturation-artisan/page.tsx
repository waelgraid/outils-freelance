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
  title: 'Meilleur logiciel de facturation pour artisan 2027',
  description: 'Quel logiciel de facturation pour artisan en 2027 ? Abby, Indy, Freebe : comparatif complet pour artisans et micro-entrepreneurs du batiment et artisanat.',
  alternates: { canonical: 'https://www.outils-freelance.fr/logiciel-facturation-artisan/' },
  openGraph: {
    title: 'Meilleur logiciel de facturation pour artisan 2027',
    description: 'Quel logiciel de facturation pour artisan en 2027 ? Abby, Indy, Freebe : comparatif complet pour artisans et micro-entrepreneurs du batiment et artisanat.',
    url: 'https://www.outils-freelance.fr/logiciel-facturation-artisan/',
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
    "q": "Un artisan auto-entrepreneur a-t-il besoin d'un logiciel de facturation ?",
    "a": "Oui, c'est même indispensable. En tant qu'artisan auto-entrepreneur, vous etes soumis a l'obligation de delivrer une facture pour tout service supérieur a 25€ HT et pour toute vente a un professionnel. Un logiciel garantit la conformite de vos factures et vous evite des amendes."
  },
  {
    "q": "Quel logiciel pour un artisan sans TVA (franchise en base) ?",
    "a": "Abby et Indy gerent parfaitement la franchise en base de TVA. Vos factures afficheront automatiquement la mention de franchise (« TVA non applicable, art. L. 233-3 du CIBS » depuis le 1er janvier 2027, ex-article 293 B du CGI). Lorsque votre CA dépassera le seuil, le logiciel s'adaptera."
  },
  {
    "q": "Peut-on utiliser Abby sur chantier depuis un telephone ?",
    "a": "Oui, Abby dispose d'une application mobile iOS et Android complete. Vous pouvez créer un devis, le faire signer par le client sur l'ecran, l'envoyer par email et suivre son statut — tout depuis votre smartphone sur le chantier."
  },
  {
    "q": "Quelle est la différence entre devis et situation de travaux ?",
    "a": "Le devis est établi avant le chantier pour chiffrer la prestation. La situation de travaux est une facture d'avancement : chaque mois (ou à chaque étape), vous facturez le pourcentage de travaux réellement exécuté, déduction faite de ce qui a déjà été facturé. Calculez-la avec notre générateur gratuit de situation de travaux. Côté logiciels, Indy propose les factures de situation ; chez Abby, vérifiez la formule, la documentation de l'éditeur n'étant pas homogène sur ce point."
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
        { name: 'Logiciel artisan', url: 'https://www.outils-freelance.fr/logiciel-facturation-artisan/' },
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
          {' > '}Artisan
        </nav>

        <div className="badge-purple mb-3">Mis à jour {EDITORIAL.lastUpdate}</div>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Meilleur logiciel de facturation pour artisan 2027</h1>
        <p className="text-gray-600 leading-relaxed mb-4 max-w-3xl">Plombier, électricien, maçon, menuisier, peintre... les artisans ont des besoins spécifiques en matière de facturation : devis sur le terrain, situations de travaux, acomptes, TVA à taux réduit. Voici notre sélection des meilleurs logiciels adaptés à votre métier.</p>
        <p className="text-gray-600 leading-relaxed mb-8 max-w-3xl">Contrairement aux freelances de services, les artisans facturent souvent des matériaux en plus de la main-d'œuvre, travaillent avec des acomptes et des soldes, et peuvent appliquer différents taux de TVA (10 %, 20 %). Votre logiciel doit gérer tout ça facilement.</p>

        {/* Bloc stats spécifique artisan */}
        <div className="grid grid-cols-3 gap-4 mb-10">
          <div className="rounded-2xl p-4 text-center" style={{background:'#FFF7ED',border:'1.5px solid #FED7AA'}}>
            <div className="text-2xl font-bold text-orange-600 mb-1">350 000</div>
            <div className="text-xs text-orange-800">artisans auto-entrepreneurs en France</div>
          </div>
          <div className="rounded-2xl p-4 text-center" style={{background:'#FFF7ED',border:'1.5px solid #FED7AA'}}>
            <div className="text-2xl font-bold text-orange-600 mb-1">40 min</div>
            <div className="text-xs text-orange-800">de admin économisées par semaine avec un bon logiciel</div>
          </div>
          <div className="rounded-2xl p-4 text-center" style={{background:'#FFF7ED',border:'1.5px solid #FED7AA'}}>
            <div className="text-2xl font-bold text-orange-600 mb-1">0 €</div>
            <div className="text-xs text-orange-800">pour démarrer avec l'offre gratuite d'Abby</div>
          </div>
        </div>

        <div className="bg-indigo-50 border-2 border-indigo-200 rounded-2xl p-5 mb-8 flex items-start gap-4">
          <ToolLogo slug="abby" name="Abby" size="lg" />
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className="text-xs font-bold text-indigo-700 bg-indigo-100 px-2.5 py-1 rounded-full">Choix artisans 2027</span>
              <span className="font-bold text-gray-900 text-lg">Abby</span>
            </div>
            <p className="text-sm text-gray-600 mb-2">Interface simple, devis sur mobile, facturation des matériaux et de la main-d'œuvre, gestion des acomptes. Le plus adapté aux artisans.</p>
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
          <div key="Devis et factures su" className="card p-4">
            <div className="font-semibold text-gray-900 mb-1">Devis et factures sur le terrain</div>
            <p className="text-sm text-gray-600">Pouvoir créer un devis depuis votre smartphone chez le client, le faire signer electroniquement et le convertir en facture en un clic.</p>
          </div>
          <div key="Gestion des acomptes" className="card p-4">
            <div className="font-semibold text-gray-900 mb-1">Gestion des acomptes</div>
            <p className="text-sm text-gray-600">Facturer un acompte a la commande, suivre les encaissements et éditer la facture de solde automatiquement.</p>
          </div>
          <div key="TVA multi-taux" className="card p-4">
            <div className="font-semibold text-gray-900 mb-1">TVA multi-taux</div>
            <p className="text-sm text-gray-600">Appliquer facilement les taux de TVA 10% (renovation) et 20% (neuf) sur les memes factures.</p>
          </div>
          <div key="Catalogue produits/s" className="card p-4">
            <div className="font-semibold text-gray-900 mb-1">Catalogue produits/services</div>
            <p className="text-sm text-gray-600">Creer un catalogue de vos matériaux et prestations pour facturer rapidement sans ressaisir.</p>
          </div>
        </div>

        
        {/* Tableau comparatif */}
        <div className="overflow-x-auto mb-8">
          <h2 className="text-xl font-bold mb-4">Tableau comparatif des logiciels pour artisans</h2>
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left px-4 py-3 border border-gray-200 font-semibold">Logiciel</th>
                <th className="text-center px-4 py-3 border border-gray-200 font-semibold">Prix</th>
                <th className="text-center px-4 py-3 border border-gray-200 font-semibold">Devis mobile</th>
                <th className="text-center px-4 py-3 border border-gray-200 font-semibold">Situations travaux</th>
                <th className="text-center px-4 py-3 border border-gray-200 font-semibold">TVA multi-taux</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: 'Abby', price: prixDe('abby'), devis: '✅', travaux: '✅', tva: '✅ (10% / 20%)' },
                { name: 'Indy', price: prixDe('indy'), devis: '✅', travaux: '⚠️ Basique', tva: '✅' },
                { name: 'Freebe', price: prixDe('freebe'), devis: '✅', travaux: '❌', tva: '✅' },
              ].map((row, i) => (
                <tr key={row.name} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="px-4 py-3 border border-gray-200 font-semibold text-indigo-700">{row.name}</td>
                  <td className="px-4 py-3 border border-gray-200 text-center">{row.price}</td>
                  <td className="px-4 py-3 border border-gray-200 text-center">{row.devis}</td>
                  <td className="px-4 py-3 border border-gray-200 text-center">{row.travaux}</td>
                  <td className="px-4 py-3 border border-gray-200 text-center">{row.tva}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 className="text-2xl font-bold mb-5">Comparatif 2027</h2>
        <div className="space-y-4 mb-12">
          {pageTools.map((tool, i) => <ToolRow key={tool.slug} tool={tool} rank={i + 1} />)}
        </div>
        <VerdictBox slug="abby" name="Abby" affiliateUrl="https://c3po.link/QsNZwhTBgx" score={4.8} verdictShort="Le meilleur logiciel de facturation pour artisans — complet, abordable, mobile." pros={["Devis et factures depuis le smartphone sur le chantier","Factures d'acompte et de solde générées depuis le devis","TVA du bâtiment (5,5 %, 10 %, 20 %) en formule Pro","100 000 clients en 4 ans — fiabilité prouvée"]} trialLabel="30 jours gratuits" bg="#00C48C" />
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
            <Link href="/artisan-btp" className="card p-3.5 flex items-center gap-2 hover:border-indigo-200 group">
              <span className="text-sm font-medium group-hover:text-indigo-600">Guide complet artisan BTP &rarr;</span>
            </Link>
            <Link href="/blog/facture-situation-travaux" className="card p-3.5 flex items-center gap-2 hover:border-indigo-200 group">
              <span className="text-sm font-medium group-hover:text-indigo-600">Facture situation de travaux &rarr;</span>
            </Link>
            <Link href="/blog/meilleur-logiciel-devis-artisan" className="card p-3.5 flex items-center gap-2 hover:border-indigo-200 group">
              <span className="text-sm font-medium group-hover:text-indigo-600">Meilleur logiciel devis artisan &rarr;</span>
            </Link>
            <Link href="/blog/mentions-obligatoires-facture-auto-entrepreneur" className="card p-3.5 flex items-center gap-2 hover:border-indigo-200 group">
              <span className="text-sm font-medium group-hover:text-indigo-600">Mentions obligatoires facture &rarr;</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
