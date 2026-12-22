'use client'
import { useMemo, useState } from 'react'
import { EncartLogiciels } from '@/components/EncartLogiciels'

// Calcul de la retenue de garantie (loi n° 71-584 du 16 juillet 1971) : 5 % maximum,
// restituée un an après la réception sauf opposition motivée ; conservée jusqu'à la levée
// des réserves si la réception en comporte. Base TTC par défaut (pratique dominante).

const eur = (n: number) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(n)
const r2 = (n: number) => Math.round(n * 100) / 100
const num = (s: string) => {
  const v = parseFloat(s.replace(/\s/g, '').replace(',', '.'))
  return Number.isFinite(v) ? v : 0
}
const champ = 'w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20'

function plusUnAn(iso: string) {
  const [a, m, j] = iso.split('-').map(Number)
  if (!a || !m || !j) return null
  const d = new Date(Date.UTC(a + 1, m - 1, j))
  // 29 février → 28 février de l'année suivante
  if (d.getUTCMonth() !== m - 1) d.setUTCDate(0)
  return d
}

export function CalculateurRetenueGarantie() {
  const [montant, setMontant] = useState('12540')
  const [base, setBase] = useState<'ttc' | 'ht'>('ttc')
  const [tva, setTva] = useState('10')
  const [taux, setTaux] = useState('5')
  const [reception, setReception] = useState('')
  const [reserves, setReserves] = useState(false)

  const c = useMemo(() => {
    const m = num(montant)
    const t = Math.min(num(taux), 5)
    const tv = num(tva)
    const ttc = base === 'ttc' ? m : r2(m * (1 + tv / 100))
    const ht = base === 'ht' ? m : r2(m / (1 + tv / 100))
    const assiette = base === 'ttc' ? ttc : ht
    const retenue = r2(assiette * t / 100)
    const liberation = reception ? plusUnAn(reception) : null
    return { ttc, ht, retenue, net: r2(ttc - retenue), t, depasse: num(taux) > 5, liberation }
  }, [montant, base, tva, taux, reception])

  return (
    <div id="calculateur-retenue" className="not-prose my-10 scroll-mt-24">
      <div className="rounded-3xl bg-gray-50 ring-1 ring-gray-200 p-5 sm:p-7">
        <div className="mb-6">
          <p className="text-sm font-semibold text-indigo-700 mb-1">Outil gratuit, sans inscription</p>
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">Calculer une retenue de garantie</h3>
          <p className="text-sm text-gray-600 mt-1 max-w-2xl">
            Saisissez le montant de la situation ou de la facture. Le calcul donne la retenue, le net à encaisser et, avec la date de réception, la date à partir de laquelle réclamer la restitution.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          <div className="rounded-xl bg-white ring-1 ring-gray-200 p-3">
            <span className="block text-sm font-medium text-gray-900 mb-1.5">Montant de la facture</span>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <input inputMode="decimal" value={montant} onChange={e => setMontant(e.target.value)} className={`${champ} pr-7 tabular-nums`} aria-label="Montant de la facture" />
                <span className="absolute right-2.5 top-2 text-gray-400 text-sm pointer-events-none" aria-hidden="true">€</span>
              </div>
              <select value={base} onChange={e => setBase(e.target.value as 'ttc' | 'ht')} className="rounded-lg border border-gray-200 bg-white px-2 text-sm text-gray-700" aria-label="Le montant saisi est HT ou TTC">
                <option value="ttc">TTC</option>
                <option value="ht">HT</option>
              </select>
            </div>
            <p className="text-xs text-gray-500 mt-1.5">
              {base === 'ttc' ? 'Retenue calculée sur le TTC (pratique dominante).' : 'Retenue calculée sur le HT (si votre contrat le prévoit).'}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <label className="block rounded-xl bg-white ring-1 ring-gray-200 p-3">
              <span className="block text-sm font-medium text-gray-900 mb-1.5">TVA</span>
              <select value={tva} onChange={e => setTva(e.target.value)} className={champ}>
                <option value="20">20 %</option><option value="10">10 %</option><option value="5.5">5,5 %</option><option value="0">Sans TVA</option>
              </select>
            </label>
            <label className="block rounded-xl bg-white ring-1 ring-gray-200 p-3">
              <span className="block text-sm font-medium text-gray-900 mb-1.5">Taux de retenue</span>
              <div className="relative">
                <input inputMode="decimal" value={taux} onChange={e => setTaux(e.target.value)} className={`${champ} pr-7 tabular-nums`} aria-label="Taux de retenue en pourcentage" />
                <span className="absolute right-2.5 top-2 text-gray-400 text-sm pointer-events-none" aria-hidden="true">%</span>
              </div>
            </label>
          </div>
          <label className="block rounded-xl bg-white ring-1 ring-gray-200 p-3">
            <span className="block text-sm font-medium text-gray-900 mb-1.5">Date de réception des travaux <span className="font-normal text-gray-500">(facultatif)</span></span>
            <input type="date" value={reception} onChange={e => setReception(e.target.value)} className={champ} />
          </label>
          <label className="flex items-start gap-3 rounded-xl bg-white ring-1 ring-gray-200 p-3 cursor-pointer">
            <input type="checkbox" checked={reserves} onChange={e => setReserves(e.target.checked)} className="mt-0.5 h-4 w-4 accent-indigo-600" />
            <span className="text-sm"><span className="font-medium text-gray-900">Réception avec réserves</span><span className="block text-xs text-gray-500">Le procès-verbal mentionne des réserves</span></span>
          </label>
        </div>
        {c.depasse && (
          <p role="alert" className="mt-3 rounded-xl bg-amber-50 ring-1 ring-amber-200 px-4 py-3 text-sm text-amber-900">
            La loi plafonne la retenue de garantie à 5 % : le calcul est fait sur 5 %.
          </p>
        )}
      </div>

      <div className="mt-6 grid sm:grid-cols-3 gap-3">
        <div className="rounded-2xl bg-white ring-1 ring-gray-200 p-5">
          <p className="text-xs font-medium text-gray-500">Retenue de garantie ({String(c.t).replace('.', ',')} %)</p>
          <p className="text-2xl font-bold text-gray-900 tabular-nums mt-1">{eur(c.retenue)}</p>
        </div>
        <div className="rounded-2xl bg-white ring-1 ring-gray-200 p-5">
          <p className="text-xs font-medium text-gray-500">Net à encaisser</p>
          <p className="text-2xl font-bold text-indigo-700 tabular-nums mt-1">{eur(c.net)}</p>
          <p className="text-xs text-gray-500 mt-1 tabular-nums">sur {eur(c.ttc)} TTC ({eur(c.ht)} HT)</p>
        </div>
        <div className="rounded-2xl bg-white ring-1 ring-gray-200 p-5">
          <p className="text-xs font-medium text-gray-500">Restitution</p>
          {reserves ? (
            <p className="text-sm text-gray-800 mt-1 leading-relaxed">Après la <strong>levée des réserves</strong>, et au plus tôt un an après la réception.</p>
          ) : c.liberation ? (
            <>
              <p className="text-2xl font-bold text-gray-900 tabular-nums mt-1">{c.liberation.toLocaleDateString('fr-FR', { timeZone: 'UTC' })}</p>
              <p className="text-xs text-gray-500 mt-1">Un an après la réception, sauf opposition motivée notifiée par lettre recommandée.</p>
            </>
          ) : (
            <p className="text-sm text-gray-800 mt-1 leading-relaxed">Un an après la réception des travaux. Indiquez la date de réception pour obtenir la date exacte.</p>
          )}
        </div>
      </div>
      <p className="mt-3 text-xs text-gray-500 max-w-2xl">
        Sur la facture, la retenue apparaît après le total TTC, en déduction, avec la mention « Retenue de garantie 5 % ». La TVA reste due sur la totalité. Vous pouvez la remplacer par une caution bancaire si c&apos;est prévu à la signature du marché.
      </p>

      <EncartLogiciels
        titre="Suivre ses retenues sans tableur"
        intro="Une retenue oubliée est une somme jamais récupérée. Un logiciel de facturation garde la trace de chaque facture et de ce qui reste à encaisser."
        outils={[
          { slug: 'indy', argument: 'Factures de situation et suivi des montants restant dus, avec un module de facturation gratuit' },
          { slug: 'abby', argument: 'Devis, acomptes et soldes depuis le devis signé, avec relances automatiques des impayés' },
        ]}
      />
    </div>
  )
}
