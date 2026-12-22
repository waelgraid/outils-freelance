import { Metadata } from 'next'
import { articles } from '@/lib/articles'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { VerdictBoxCompact } from '@/components/VerdictBox'
import { TOOLS, prixDe } from '@/lib/tools'
import { ToolCard } from '@/components/ToolCard'
import { ArticleSchema, BreadcrumbSchema } from '@/components/Schema'
import { ToolLogo } from '@/components/ToolLogo'
import { AUTHOR } from '@/lib/author'
import { renderContent } from '@/components/MarkdownContent'


function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
  } catch { return iso }
}

export async function generateStaticParams() {
  return Object.keys(articles).map(slug => ({ slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const article = articles[params.slug]
  if (!article) return {}
  const url = `https://www.outils-freelance.fr/blog/${params.slug}/`
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: url },
    openGraph: {
      title: article.title,
      description: article.description,
      url,
      type: 'article',
      publishedTime: article.date,
      modifiedTime: article.updatedAt ?? article.date,
      locale: 'fr_FR',
      siteName: 'Outils-Freelance.fr',
      images: [{ url: 'https://www.outils-freelance.fr/og-image.png', width: 1200, height: 630, alt: article.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.description,
      images: ['https://www.outils-freelance.fr/og-image.png'],
    },
  }
}


export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = articles[params.slug]
  if (!article) notFound()

  const isMutuelle = /mutuelle|assurance|santé|prévoyance|alan|harmonie/.test(
    `${article.tag} ${params.slug} ${article.title}`.toLowerCase()
  )

  const comparatifLink = (() => {
    const text = `${article.tag} ${params.slug} ${article.title}`.toLowerCase()
    if (text.match(/banque|compte.pro|bancaire/)) return '/comparatifs/banques-pro'
    if (text.match(/mutuelle|assurance|alan|harmonie/)) return '/comparatifs/mutuelles-freelance'
    if (text.match(/comptab|urssaf|cotisation|déclaration/)) return '/comparatifs/logiciels-facturation'
    if (text.match(/gestion|devis-artisan|meilleur-logiciel-gestion/)) return '/comparatifs/logiciels-facturation'
    return '/comparatifs/logiciels-facturation'
  })()

  const relatedTools = (() => {
    const text = `${article.tag} ${params.slug} ${article.title}`.toLowerCase()
    if (isMutuelle) return []
    if (text.match(/banque|compte.pro|bancaire|qonto|shine/))
      return TOOLS.filter(t => ['qonto', 'shine'].includes(t.slug))
    if (text.match(/comptab|urssaf|cotisation|charge|impôt|tva|fiscal|déclaration|pennylane/))
      return TOOLS.filter(t => ['indy', 'pennylane', 'abby'].includes(t.slug))
    if (text.match(/facturation|facture|devis|freebe|abby/))
      return TOOLS.filter(t => ['abby', 'freebe', 'indy'].includes(t.slug))
    if (text.match(/micro.entreprise|auto.entrepreneur|sasu|créer|lancer|démarrer|arrêter|acre|cfe|note.frais/))
      return TOOLS.filter(t => ['abby', 'indy', 'shine'].includes(t.slug))
    if (text.match(/revenu|optimis|tarif|augmenter|conseil|tjm|portage/))
      return TOOLS.filter(t => ['freebe', 'indy', 'qonto'].includes(t.slug))
    if (text.match(/juridique|structure|statut/))
      return TOOLS.filter(t => ['abby', 'pennylane', 'indy'].includes(t.slug))
    if (text.match(/avis.indy|indy-avis/))
      return TOOLS.filter(t => ['abby', 'freebe', 'pennylane'].includes(t.slug))
    if (text.match(/avis.abby|abby-avis/))
      return TOOLS.filter(t => ['indy', 'freebe', 'qonto'].includes(t.slug))
    if (text.match(/avis.freebe|freebe-avis/))
      return TOOLS.filter(t => ['abby', 'indy', 'pennylane'].includes(t.slug))
    if (text.match(/avis.pennylane|pennylane-avis/))
      return TOOLS.filter(t => ['indy', 'freebe', 'abby'].includes(t.slug))
    if (text.match(/artisan|btp|electricien|plombier|maçon|menuisier|charpentier|peintre|devis.artisan|situation.travaux/))
      return TOOLS.filter(t => ['abby', 'indy', 'freebe'].includes(t.slug))
    return TOOLS.filter(t => ['abby', 'indy', 'freebe'].includes(t.slug))
  })()

  return (
    <>
      <ArticleSchema
        title={article.title}
        description={article.description}
        date={article.date}
        updatedAt={article.updatedAt}
        url={`https://www.outils-freelance.fr/blog/${params.slug}/`}
      />
      <BreadcrumbSchema items={[
        { name: 'Accueil', url: 'https://www.outils-freelance.fr/' },
        { name: 'Blog', url: 'https://www.outils-freelance.fr/blog/' },
        { name: article.title.slice(0, 60), url: `https://www.outils-freelance.fr/blog/${params.slug}/` },
      ]} />
    <div className="max-w-4xl mx-auto px-4 py-10">
      <nav className="text-sm text-gray-400 mb-6">
        <Link href="/" className="hover:text-indigo-600">Accueil</Link> ›{' '}
        <Link href="/blog" className="hover:text-indigo-600">Blog</Link> ›{' '}
        <span className="text-gray-600">{article.title.slice(0, 40)}…</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* ARTICLE */}
        <div className="lg:col-span-2">
          <span className="badge-purple mb-4 inline-block">{article.tag}</span>
          <h1 className="text-3xl font-bold text-gray-900 mb-4 leading-tight">{article.title}</h1>
          <div className="flex items-center gap-3 text-xs text-gray-400 mb-8 pb-6 border-b border-gray-100">
            <span>{formatDate(article.date)}</span>
            <span>·</span>
            <span>{article.readTime} de lecture</span>
            <span>·</span>
            <Link href="/methodologie" className="hover:text-indigo-600 transition-colors">
              Par {AUTHOR.name}
            </Link>
          </div>
          <div className="article-content">
            {renderContent(article.content)}
          </div>

          {/* CTA conversion après l'article — visible uniquement sur mobile (sidebar prend le relais sur desktop) */}
          {!isMutuelle && relatedTools.length > 0 && (() => {
            const top = relatedTools[0]
            return (
              <div className="lg:hidden">
                <VerdictBoxCompact
                  slug={top.slug}
                  name={top.name}
                  affiliateUrl={top.affiliateUrl}
                  tagline={top.tagline}
                  trialLabel={top.freeTrial ?? ''}
                />
              </div>
            )
          })()}
        </div>

        {/* SIDEBAR */}
        <aside className="space-y-5 hidden lg:block">
          <div className="card p-5 sticky top-20">
            <div className="font-bold text-gray-900 mb-4">Nos recommandations</div>
            {isMutuelle ? (
              <div>
                <p className="text-sm text-gray-500 mb-4">Vous cherchez la meilleure mutuelle pour indépendant ? Consultez notre comparatif dédié.</p>
                {[
                  { name: 'Alan', desc: 'La mutuelle 100% digitale', prix: prixDe('alan'), slug: 'alan', url: 'https://alan.com' },
                  { name: 'Wemind', desc: 'Mutuelle pensée pour les indépendants', prix: prixDe('wemind'), slug: 'wemind', url: 'https://www.wemind.io' },
                ].map(m => (
                  <a key={m.name} href={m.url} target="_blank" rel="nofollow sponsored"
                    className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 hover:border-indigo-200 hover:bg-indigo-50 transition-all group mb-2">
                    <ToolLogo slug={m.slug} name={m.name} size="sm" />
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-sm group-hover:text-indigo-600">{m.name}</div>
                      <div className="text-xs text-gray-500">{m.prix}</div>
                    </div>
                    <span className="text-xs text-indigo-500 font-medium shrink-0">Visiter →</span>
                  </a>
                ))}
                <Link href="/comparatifs/mutuelles-freelance" className="btn-primary w-full justify-center mt-3 text-xs py-2">
                  Voir le comparatif →
                </Link>
              </div>
            ) : (() => {
              const top = relatedTools[0]
              if (!top) return null
              return (
              <div>
                <a href={top.affiliateUrl} target="_blank" rel="nofollow sponsored"
                  className="block p-4 rounded-2xl border-2 border-indigo-100 hover:border-indigo-300 transition-all group mb-3">
                  <div className="flex items-center gap-3 mb-3">
                    <ToolLogo slug={top.slug} name={top.name} size="sm" />
                    <div>
                      <div className="font-bold text-sm text-gray-900 group-hover:text-indigo-600">{top.name}</div>
                      <div className="text-xs text-gray-500">{top.price}</div>
                    </div>
                  </div>
                  {top.freeTrial && (
                    <div className="text-xs text-emerald-600 mb-3">✓ {top.freeTrial}</div>
                  )}
                  <div className="w-full text-center text-xs font-semibold py-2 rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 transition-colors">
                    Voir le site →
                  </div>
                </a>
                <p className="text-xs text-gray-400 text-center mb-3">Lien affilié · sans surcoût</p>
                <Link href={comparatifLink} className="block text-center text-xs text-indigo-600 hover:text-indigo-800 font-medium py-2 border border-indigo-100 rounded-lg hover:bg-indigo-50 transition-all">
                  Comparer tous les outils →
                </Link>
              </div>
            )
            })()}
          </div>
        </aside>
      </div>

      {/* RELATED ARTICLES */}
      <div className="mt-14 border-t border-gray-100 pt-10">
        <h2 className="text-xl font-bold mb-6">Articles liés</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {(() => {
            const all = Object.entries(articles).filter(([s]) => s !== params.slug)
            // Same tag first, then by date desc
            const sameTag = all.filter(([, a]) => a.tag === article.tag)
            const others = all.filter(([, a]) => a.tag !== article.tag)
            const sorted = [...sameTag, ...others].slice(0, 3)
            return sorted.map(([slug, a]) => (
              <Link key={slug} href={`/blog/${slug}`} className="card p-5 group">
                <span className="badge-purple mb-2 inline-block">{a.tag}</span>
                <h3 className="font-semibold text-sm text-gray-900 group-hover:text-indigo-600 transition-colors leading-snug">{a.title}</h3>
                <div className="text-xs text-gray-400 mt-3">{a.date} · {a.readTime} de lecture</div>
              </Link>
            ))
          })()}
        </div>
      </div>
    </div>
    </>
  )
}
