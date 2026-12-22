import Link from 'next/link'
import { TOOLS } from '@/lib/tools'
import { ToolLogo } from '@/components/ToolLogo'

// Encart placé sous un outil gratuit : propose les logiciels qui automatisent la même tâche.
// Liens partenaires (rel sponsored, comptés par AffiliateTracker) avec mention visible.

interface Props {
  titre: string
  intro: string
  outils: { slug: string; argument: string }[]
}

export function EncartLogiciels({ titre, intro, outils }: Props) {
  const liste = outils
    .map(o => ({ ...o, tool: TOOLS.find(t => t.slug === o.slug) }))
    .filter((o): o is { slug: string; argument: string; tool: NonNullable<typeof o.tool> } => !!o.tool)
  if (liste.length === 0) return null

  return (
    <aside className="mt-8 rounded-2xl ring-1 ring-indigo-100 bg-indigo-50/50 p-5 sm:p-6">
      <p className="text-base font-bold text-gray-900">{titre}</p>
      <p className="text-sm text-gray-600 mt-1 mb-4 max-w-2xl">{intro}</p>
      <div className="grid sm:grid-cols-2 gap-3">
        {liste.map(({ slug, argument, tool }) => (
          <div key={slug} className="rounded-xl bg-white ring-1 ring-gray-200 p-4 flex flex-col">
            <div className="flex items-center gap-3 mb-2">
              <ToolLogo slug={tool.slug} name={tool.name} size="sm" />
              <div>
                <p className="font-semibold text-gray-900 text-sm">{tool.name}</p>
                <p className="text-xs text-gray-500">{tool.price} · ★ {tool.rating.toFixed(1).replace('.', ',')}/5</p>
              </div>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed flex-1">{argument}</p>
            <div className="mt-3 flex items-center gap-3">
              <a href={tool.affiliateUrl} target="_blank" rel="nofollow sponsored"
                className="text-sm font-semibold px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
                Essayer {tool.name} &rarr;
              </a>
              <Link href={`/outils/${tool.slug}`} className="text-xs font-medium text-gray-500 hover:text-indigo-700 underline">
                Notre avis
              </Link>
            </div>
          </div>
        ))}
      </div>
      <p className="text-[11px] text-gray-400 mt-3">
        Liens partenaires : nous pouvons percevoir une commission si vous vous abonnez, sans surcoût pour vous. <Link href="/politique-affiliation" className="underline">En savoir plus</Link>
      </p>
    </aside>
  )
}
