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
  title: 'Meilleur logiciel de facturation pour développeur freelance 2027',
  description: 'Quel logiciel de facturation choisir quand on est développeur freelance ? Comparatif Freebe, Indy, Abby : suivi du temps, missions en régie, tarifs 2027.',
  alternates: { canonical: 'https://www.outils-freelance.fr/logiciel-facturation-freelance-developpeur/' },
  openGraph: {
    title: 'Meilleur logiciel de facturation pour développeur freelance 2027',
    description: 'Quel logiciel de facturation choisir quand on est développeur freelance ? Comparatif Freebe, Indy, Abby : suivi du temps, missions en régie, tarifs 2027.',
    url: 'https://www.outils-freelance.fr/logiciel-facturation-freelance-developpeur/',
    type: 'website',
    locale: 'fr_FR',
    siteName: 'Outils-Freelance.fr',
    images: [{ url: 'https://www.outils-freelance.fr/og-image.png', width: 1200, height: 630 }],
  },
}

const devTools = ["freebe","indy","abby"].map(slug => TOOLS.find(t => t.slug === slug)!).filter(Boolean)

const faqItems = [
  {
    q: "Comment facturer une mission en régie en tant que développeur freelance ?",
    a: "En régie, vous facturez a un taux journalier (TJM) pour les jours travailles. Chaque mois ou semaine, vous creez une facture mentionnant le nombre de jours travailles x votre TJM. Freebe simplifie ce processus avec son module de suivi du temps : vous pointez vos jours, et la facture est generee automatiquement."
  },
  {
    q: "Faut-il un logiciel de facturation si on est développeur en portage salarial ?",
    a: "Non, en portage salarial c'est la societe de portage qui etablit les factures a votre place. Vous n'avez pas besoin d'un logiciel de facturation. Un outil de suivi du temps peut cependant etre utile pour remettre des comptes-rendus d'activite a votre societe de portage."
  },
  {
    q: "Quelle est la différence entre facturation au forfait et facturation a la régie ?",
    a: "En forfait, vous facturez un montant fixe pour la livraison d'un projet (ex: 5 000EUR pour un site web), independamment du temps passe. En régie, vous facturez le temps effectivement passe (TJM x nombre de jours). Le forfait offre plus de visibilite au client, la régie protege le développeur contre les dépassements."
  },
  {
    q: "Freebe permet-il d'envoyer des bons de commande a ses clients ?",
    a: "Oui, Freebe integre la gestion des bons de commande et des contrats. Vous pouvez créer un bon de commande, le faire signer electroniquement par votre client et le conserver dans le logiciel. C'est une protection importante en cas de litige sur le perimetre d'une mission."
  },
  {
    q: "Quel TJM moyen pour un développeur freelance en France en 2026 ?",
    a: "Selon les specialites et l'experience, le TJM d'un développeur freelance varie entre 300EUR et 900EUR par jour en France. Les profils full-stack senior, les experts cloud et les architectes se situent entre 600 et 900EUR/jour. Les junior debutent generalement entre 300 et 450EUR/jour."
  },
]

export default function LogicielFacturationDéveloppeurPage() {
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
        { name: 'Logiciel développeur', url: 'https://www.outils-freelance.fr/logiciel-facturation-freelance-developpeur/' },
      ]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <StickyBar toolSlug="freebe" toolName="Freebe" toolUrl="https://link.freebe.me/Outils-Freelance" trialLabel="2 mois offerts" bg="#0061FF" />
      <div className="max-w-4xl mx-auto px-4 py-10">
        <nav className="text-sm text-gray-400 mb-6">
          <Link href="/" className="hover:text-indigo-600">Accueil</Link>
          {' > '}
          <Link href="/comparatifs/logiciels-facturation" className="hover:text-indigo-600">Logiciels de facturation</Link>
          {' > '}Freelance développeur
        </nav>

        <div className="badge-purple mb-3">Mis à jour {EDITORIAL.lastUpdate}</div>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Meilleur logiciel de facturation pour développeur freelance 2027
        </h1>
        <p className="text-gray-600 leading-relaxed mb-4 max-w-3xl">
          En tant que développeur freelance, vous avez des besoins spécifiques : missions en régie avec suivi du temps, facturation au TJM, gestion des bons de commande et, souvent, un seul client à la fois sur plusieurs mois. Votre logiciel doit gérer tout ça simplement.
        </p>
        <p className="text-gray-600 leading-relaxed mb-8 max-w-3xl">
          Contrairement aux artisans qui ont besoin de catalogues de matériaux, les développeurs freelances ont besoin d&apos;un <strong>suivi du temps précis</strong>, d&apos;une facturation mensuelle automatique et d&apos;un historique des missions propre. Voici les trois meilleurs outils.
        </p>

        {/* Bloc stats spécifique développeur */}
        <div className="grid grid-cols-3 gap-4 mb-10">
          <div className="rounded-2xl p-4 text-center" style={{background:'#ECFEFF',border:'1.5px solid #A5F3FC'}}>
            <div className="text-2xl font-bold text-cyan-600 mb-1">550 €</div>
            <div className="text-xs text-cyan-800">TJM médian d'un développeur freelance en France en 2026</div>
          </div>
          <div className="rounded-2xl p-4 text-center" style={{background:'#ECFEFF',border:'1.5px solid #A5F3FC'}}>
            <div className="text-2xl font-bold text-cyan-600 mb-1">82 %</div>
            <div className="text-xs text-cyan-800">des devs freelances travaillent en régie (facturation mensuelle)</div>
          </div>
          <div className="rounded-2xl p-4 text-center" style={{background:'#ECFEFF',border:'1.5px solid #A5F3FC'}}>
            <div className="text-2xl font-bold text-cyan-600 mb-1">2 mois</div>
            <div className="text-xs text-cyan-800">offerts sur Freebe, le logiciel préféré des devs indépendants</div>
          </div>
        </div>

        <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-5 mb-8 flex items-start gap-4">
          <ToolLogo slug="freebe" name="Freebe" size="lg" />
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className="text-xs font-bold text-blue-700 bg-blue-100 px-2.5 py-1 rounded-full">Choix développeurs freelance 2027</span>
              <span className="font-bold text-gray-900 text-lg">Freebe</span>
            </div>
            <p className="text-sm text-gray-600 mb-2">Suivi du temps integre, gestion des missions, facturation a la journee ou au forfait. Concu specifiquement pour les freelances en services.</p>
            <div className="flex items-center gap-3 text-xs flex-wrap">
              <span className="text-amber-500 font-semibold">&#9733; {noteDe('freebe')}/5</span>
              <span className="text-gray-500">{prixDe('freebe')}</span>
              <span className="text-green-700 font-semibold bg-green-100 px-2 py-0.5 rounded-full">&#10003; {essaiDe('freebe')}</span>
            </div>
          </div>
          <a href="https://link.freebe.me/Outils-Freelance" target="_blank" rel="nofollow sponsored" className="shrink-0 btn-primary text-sm">
            Essayer &rarr;
          </a>
        </div>

        <h2 className="text-2xl font-bold mb-4">Ce dont vous avez besoin</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
          {[
            { t: 'Suivi du temps par mission', d: 'Pointer ses heures ou ses jours par projet pour facturer exactement le temps travaille et mesurer sa rentabilite.' },
            { t: 'Facturation régie et forfait', d: 'Generer des factures mensuelles en régie (TJM x jours) et des factures de jalons pour les projets au forfait.' },
            { t: 'Bons de commande', d: 'Creer et faire signer electroniquement les bons de commande avant de démarrer une mission pour se proteger.' },
            { t: 'Tableau de bord rentabilite', d: 'Visualiser son TJM moyen, ses meilleures periodes et les clients les plus rentables sur l\'annee.' },
          ].map(c => (
            <div key={c.t} className="card p-4">
              <div className="font-semibold text-gray-900 mb-1">{c.t}</div>
              <p className="text-sm text-gray-600">{c.d}</p>
            </div>
          ))}
        </div>

        <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-5 mb-8 text-sm text-indigo-900">
          <strong>Conseil portage salarial :</strong> En portage salarial, c&apos;est la societe de portage qui facture a votre place. Vous n&apos;avez pas besoin de logiciel de facturation — un simple outil de suivi du temps suffit.
        </div>

        
        {/* Tableau comparatif */}
        <div className="overflow-x-auto mb-8">
          <h2 className="text-xl font-bold mb-4">Tableau comparatif des logiciels pour développeurs</h2>
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left px-4 py-3 border border-gray-200 font-semibold">Logiciel</th>
                <th className="text-center px-4 py-3 border border-gray-200 font-semibold">Prix</th>
                <th className="text-center px-4 py-3 border border-gray-200 font-semibold">Suivi de missions</th>
                <th className="text-center px-4 py-3 border border-gray-200 font-semibold">Facturation récurrente</th>
                <th className="text-center px-4 py-3 border border-gray-200 font-semibold">API / Intégrations</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: 'Freebe', price: prixDe('freebe'), missions: '✅ Excellent', recurrents: '✅', api: '✅ Zapier, Slack' },
                { name: 'Indy', price: prixDe('indy'), missions: '⚠️ Basique', recurrents: '✅', api: '⚠️ Limité' },
                { name: 'Pennylane', price: prixDe('pennylane'), missions: '❌', recurrents: '✅', api: '✅ Nombreuses' },
              ].map((row, i) => (
                <tr key={row.name} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="px-4 py-3 border border-gray-200 font-semibold text-indigo-700">{row.name}</td>
                  <td className="px-4 py-3 border border-gray-200 text-center">{row.price}</td>
                  <td className="px-4 py-3 border border-gray-200 text-center">{row.missions}</td>
                  <td className="px-4 py-3 border border-gray-200 text-center">{row.recurrents}</td>
                  <td className="px-4 py-3 border border-gray-200 text-center">{row.api}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 className="text-2xl font-bold mb-5">Comparatif 2027</h2>
        <div className="space-y-4 mb-12">
          {devTools.map((tool, i) => <ToolRow key={tool.slug} tool={tool} rank={i + 1} />)}
        </div>
        <VerdictBox
          slug="freebe" name="Freebe"
          affiliateUrl="https://link.freebe.me/Outils-Freelance"
          score={4.6}
          verdictShort="La référence pour les développeurs freelances en régie — suivi du temps, TJM, missions."
          pros={["Facturation mensuelle automatisée au TJM","Suivi du temps précis par mission et par client","Gestion des bons de commande et contrats","Rentabilité réelle par mission en temps réel"]}
         
          trialLabel="2 mois offerts"
          bg="#0061FF"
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
            <Link href="/developpeur-freelance" className="card p-3.5 flex items-center gap-2 hover:border-indigo-200 group">
              <span className="text-sm font-medium group-hover:text-indigo-600">Guide complet développeur freelance &rarr;</span>
            </Link>
            {[
              { href: '/blog/tjm-developpeur-freelance', title: 'Calculateur de TJM et tarifs moyens par spécialité' },
              { href: '/logiciel-facturation-consultant', title: 'Logiciel consultant' },
              { href: '/comparatifs/logiciels-facturation', title: 'Tous les logiciels' },
            ].map(r => (
              <Link key={r.href} href={r.href} className="card p-3.5 flex items-center gap-2 hover:border-indigo-200 group">
                <span className="text-sm font-medium group-hover:text-indigo-600">{r.title} &rarr;</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
