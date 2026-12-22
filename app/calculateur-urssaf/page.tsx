import type { Metadata } from 'next'
import Link from 'next/link'
import { CalculateurURSSAF } from '@/components/CalculateurURSSAF'
import { TOOLS } from '@/lib/tools'
import { BreadcrumbSchema, FAQSchema } from '@/components/Schema'

export const metadata: Metadata = {
  title: 'Calculateur URSSAF auto-entrepreneur 2027 — Gratuit',
  description: 'Calculez vos cotisations URSSAF en temps réel selon votre chiffre d\'affaires et votre activité. Résultat instantané, gratuit, mis à jour 2027.',
  alternates: { canonical: 'https://www.outils-freelance.fr/calculateur-urssaf/' },
  openGraph: {
    title: 'Calculateur URSSAF auto-entrepreneur 2027 — Gratuit',
    description: 'Estimez vos cotisations sociales en 30 secondes. Taux 2027 officiels, résultat immédiat.',
    url: 'https://www.outils-freelance.fr/calculateur-urssaf/',
    type: 'website',
  },
}

const faqItems = [
  {
    q: 'Quels sont les taux de cotisations URSSAF en 2027 pour un auto-entrepreneur ?',
    a: 'En 2027, les taux de cotisations sociales pour les auto-entrepreneurs sont : 12,3% pour la vente de marchandises (BIC achat-revente), 21,2% pour les prestations de services commerciales et artisanales (BIC), 23,2% pour les professions libérales relevant de la CIPAV, et 25,6% pour les professions libérales non réglementées relevant du régime général (SSI). Ces taux incluent la contribution à la formation professionnelle (CFP).',
  },
  {
    q: 'Comment calculer ses cotisations URSSAF en auto-entreprise ?',
    a: 'Le calcul est simple : cotisations = chiffre d\'affaires encaissé × taux applicable à votre activité. Le taux varie selon la nature de votre activité (vente, services, libéral). Contrairement au régime réel, vous ne déduisez pas vos charges — le régime micro applique un abattement forfaitaire pour le calcul de l\'impôt sur le revenu.',
  },
  {
    q: 'L\'ACRE change-t-il le calcul des cotisations ?',
    a: 'Oui. Pour une micro-entreprise créée depuis le 1er juillet 2026, l\'ACRE réduit les cotisations de 25 % pendant les 12 premiers mois (par exemple 19,2 % au lieu de 25,6 % pour un libéral non réglementé). Les entreprises créées avant cette date gardent l\'ancien taux de 50 % jusqu\'à la fin de leurs 12 mois. Depuis 2026, l\'ACRE doit être demandée et elle est réservée à certains publics (demandeurs d\'emploi, jeunes de moins de 26 ans, bénéficiaires de minima sociaux…). Le calculateur gère les deux taux.',
  },
  {
    q: 'Le versement libératoire est-il inclus dans ces cotisations ?',
    a: 'Non. Le versement libératoire de l\'impôt sur le revenu est une option séparée des cotisations sociales URSSAF. Si vous y avez opté, vous payez en plus 1% (vente), 1,7% (services BIC) ou 2,2% (libéral) de votre CA. Le calculateur vous permet d\'inclure cette option.',
  },
]

export default function CalculateurPage() {
  return (
    <>
      <BreadcrumbSchema items={[
        { name: 'Accueil', url: 'https://www.outils-freelance.fr/' },
        { name: 'Calculateur URSSAF', url: 'https://www.outils-freelance.fr/calculateur-urssaf/' },
      ]} />
      <FAQSchema faqs={faqItems} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'Calculateur de cotisations URSSAF 2027',
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'Web',
        url: 'https://www.outils-freelance.fr/calculateur-urssaf/',
        description: "Calculez vos cotisations sociales URSSAF d'auto-entrepreneur selon votre activité, votre chiffre d'affaires et votre périodicité de déclaration. Taux officiels 2027, ACRE et versement libératoire inclus.",
        inLanguage: 'fr-FR',
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
        publisher: { '@type': 'Organization', name: 'Outils-Freelance.fr', url: 'https://www.outils-freelance.fr/' },
      }) }} />

      <div className="max-w-3xl mx-auto px-4 py-10">
        <nav className="text-sm text-gray-400 mb-6">
          <Link href="/" className="hover:text-indigo-600">Accueil</Link>
          {' › '}Calculateur URSSAF
        </nav>

        <div className="badge-purple mb-4">Taux 2027 officiels</div>
        <h1 className="text-3xl font-bold text-gray-900 mb-3">
          Calculateur de cotisations URSSAF<br />auto-entrepreneur 2027
        </h1>
        <p className="text-gray-500 mb-8 leading-relaxed">
          Estimez vos cotisations sociales en temps réel selon votre chiffre d&apos;affaires et votre type d&apos;activité. Gratuit, sans inscription.
        </p>

        {/* Calculateur interactif */}
        <CalculateurURSSAF />

        {/* Explications */}
        <div className="mt-12 space-y-8">
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Les taux de cotisations 2027</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="text-left px-4 py-3 border border-gray-200 font-semibold text-gray-700">Type d&apos;activité</th>
                    <th className="text-center px-4 py-3 border border-gray-200 font-semibold text-gray-700">Taux normal</th>
                    <th className="text-center px-4 py-3 border border-gray-200 font-semibold text-gray-700">Avec ACRE*</th>
                    <th className="text-left px-4 py-3 border border-gray-200 font-semibold text-gray-700">Exemples</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { type: 'Vente de marchandises (BIC)', taux: '12,3%', acre: '9,3%', ex: 'E-commerce, commerce, restauration' },
                    { type: 'Artisan / Services commerciaux (BIC)', taux: '21,2%', acre: '15,9%', ex: 'Plombier, électricien, coiffeur, agent immobilier' },
                    { type: 'Libéral non réglementé — BNC (SSI)', taux: '25,6%', acre: '19,2%', ex: 'Développeur, consultant, graphiste, coach, rédacteur' },
                    { type: 'Libéral réglementé — BNC (CIPAV)', taux: '23,2%', acre: '17,4%', ex: 'Architecte, psychologue, ostéopathe, moniteur de ski' },
                  ].map((r, i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="px-4 py-3 border border-gray-200 font-medium text-gray-800">{r.type}</td>
                      <td className="px-4 py-3 border border-gray-200 text-center font-semibold text-indigo-600">{r.taux}</td>
                      <td className="px-4 py-3 border border-gray-200 text-center text-emerald-600">{r.acre}</td>
                      <td className="px-4 py-3 border border-gray-200 text-gray-500 text-xs">{r.ex}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-gray-400 mt-2">* Taux ACRE pour une création depuis le 1er juillet 2026 (exonération de 25 % la première année). Pour une création antérieure : taux divisé par deux. Sources : urssaf.fr, décret n° 2026-69 du 6 février 2026.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Comment déclarer et payer ses cotisations ?</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              En auto-entreprise, vous déclarez votre chiffre d&apos;affaires chaque mois ou chaque trimestre sur <strong>autoentrepreneur.urssaf.fr</strong>. Les cotisations sont calculées automatiquement sur la base du CA déclaré et prélevées immédiatement ou sous quelques jours.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { step: '1', title: 'Déclarez votre CA', desc: 'Mensuel ou trimestriel, même si le CA est nul' },
                { step: '2', title: 'Paiement automatique', desc: 'L\'URSSAF calcule et prélève vos cotisations' },
                { step: '3', title: 'Provisionnez', desc: 'Mettez de côté le % correspondant dès chaque encaissement' },
              ].map(s => (
                <div key={s.step} className="bg-gray-50 rounded-xl p-4">
                  <div className="w-7 h-7 rounded-full bg-indigo-600 text-white text-sm font-bold flex items-center justify-center mb-2">{s.step}</div>
                  <div className="font-semibold text-gray-900 text-sm mb-1">{s.title}</div>
                  <div className="text-xs text-gray-500 leading-relaxed">{s.desc}</div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-6">Questions fréquentes</h2>
            <div className="space-y-4">
              {faqItems.map((f, i) => (
                <div key={i} className="card p-5">
                  <div className="font-semibold text-gray-900 mb-2 text-sm">{f.q}</div>
                  <p className="text-sm text-gray-600 leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-indigo-50 rounded-2xl p-6">
            <h2 className="text-base font-bold text-gray-900 mb-2">Gérez vos cotisations automatiquement</h2>
            <p className="text-sm text-gray-600 mb-4">
              Abby et Indy estiment vos cotisations au fil de vos encaissements, dès leur version gratuite.
              Leurs formules payantes vont plus loin en automatisant la déclaration URSSAF.
            </p>
            <div className="flex flex-wrap gap-3">
              {(['abby', 'indy'] as const).map((slug, i) => {
                const tool = TOOLS.find(t => t.slug === slug)!
                return (
                  <a key={slug} href={tool.affiliateUrl} target="_blank" rel="nofollow sponsored"
                    className={i === 0
                      ? 'text-sm font-semibold px-4 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors'
                      : 'text-sm font-semibold px-4 py-2.5 border border-indigo-200 text-indigo-700 bg-white rounded-lg hover:border-indigo-400 transition-colors'}>
                    Découvrir {tool.name} &rarr;
                  </a>
                )
              })}
            </div>
            <p className="text-xs text-gray-500 mt-3">
              Liens affiliés, sans surcoût pour vous.{' '}
              Lire d&apos;abord nos avis :{' '}
              <Link href="/outils/abby" className="underline hover:text-indigo-600">Abby</Link>
              {' · '}
              <Link href="/outils/indy" className="underline hover:text-indigo-600">Indy</Link>
            </p>
          </section>
        </div>
      </div>
    </>
  )
}
