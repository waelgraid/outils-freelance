'use client'
import { useMemo, useState } from 'react'
import Link from 'next/link'
import { EncartLogiciels } from '@/components/EncartLogiciels'

// Calculateur de TJM pour un micro-entrepreneur : part du revenu net souhaité,
// ajoute les frais professionnels (non déductibles en micro) et les cotisations
// calculées sur le chiffre d'affaires. Taux 2027 identiques à 2026.

const ACTIVITES = [
  { id: 'ssi', label: 'Libéral non réglementé (développeur, consultant, graphiste…)', taux: 0.256, vl: 0.022 },
  { id: 'cipav', label: 'Libéral réglementé relevant de la CIPAV', taux: 0.232, vl: 0.022 },
  { id: 'bic', label: 'Prestations de services commerciales ou artisanales (BIC)', taux: 0.212, vl: 0.017 },
]
const PLAFOND_MICRO = 83600
const FRANCHISE_TVA = 37500

const eur = (n: number) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n)
const num = (s: string) => {
  const v = parseFloat(s.replace(/\s/g, '').replace(',', '.'))
  return Number.isFinite(v) ? v : 0
}
const champ = 'w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20'

export function CalculateurTJM() {
  const [net, setNet] = useState('3500')
  const [activite, setActivite] = useState('ssi')
  const [vl, setVl] = useState(false)
  const [frais, setFrais] = useState('3000')
  const [jours, setJours] = useState('180')

  const c = useMemo(() => {
    const a = ACTIVITES.find(x => x.id === activite)!
    const taux = a.taux + (vl ? a.vl : 0)
    const netAn = num(net) * 12
    const fr = num(frais)
    const j = Math.max(num(jours), 1)
    const ca = (netAn + fr) / (1 - taux)
    const cotis = ca * a.taux
    const impot = vl ? ca * a.vl : 0
    return { ca, tjm: ca / j, cotis, impot, fr, netAn, taux, plafond: ca > PLAFOND_MICRO, tva: ca > FRANCHISE_TVA }
  }, [net, activite, vl, frais, jours])

  return (
    <div id="calculateur-tjm" className="not-prose my-10 scroll-mt-24">
      <div className="rounded-3xl bg-gray-50 ring-1 ring-gray-200 p-5 sm:p-7">
        <div className="mb-6">
          <p className="text-sm font-semibold text-indigo-700 mb-1">Outil gratuit, sans inscription</p>
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">Calculer votre TJM en micro-entreprise</h3>
          <p className="text-sm text-gray-600 mt-1 max-w-2xl">
            Partez du revenu que vous voulez vous verser chaque mois. Le calcul ajoute vos frais et les cotisations Urssaf pour trouver le tarif journalier minimum.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          <label className="block rounded-xl bg-white ring-1 ring-gray-200 p-3">
            <span className="block text-sm font-medium text-gray-900 mb-1.5">Revenu net souhaité par mois</span>
            <div className="relative">
              <input inputMode="decimal" value={net} onChange={e => setNet(e.target.value)} className={`${champ} pr-7 tabular-nums`} />
              <span className="absolute right-2.5 top-2 text-gray-400 text-sm pointer-events-none" aria-hidden="true">€</span>
            </div>
            <span className="block text-xs text-gray-500 mt-1.5">Ce qui vous reste après cotisations et frais{vl ? ' et impôt' : ''}.</span>
          </label>
          <label className="block rounded-xl bg-white ring-1 ring-gray-200 p-3">
            <span className="block text-sm font-medium text-gray-900 mb-1.5">Votre activité</span>
            <select value={activite} onChange={e => setActivite(e.target.value)} className={champ}>
              {ACTIVITES.map(a => <option key={a.id} value={a.id}>{a.label} — {String(a.taux * 100).replace('.', ',')} %</option>)}
            </select>
          </label>
          <label className="block rounded-xl bg-white ring-1 ring-gray-200 p-3">
            <span className="block text-sm font-medium text-gray-900 mb-1.5">Frais professionnels par an</span>
            <div className="relative">
              <input inputMode="decimal" value={frais} onChange={e => setFrais(e.target.value)} className={`${champ} pr-7 tabular-nums`} />
              <span className="absolute right-2.5 top-2 text-gray-400 text-sm pointer-events-none" aria-hidden="true">€</span>
            </div>
            <span className="block text-xs text-gray-500 mt-1.5">Matériel, logiciels, mutuelle, assurance, formation…</span>
          </label>
          <label className="block rounded-xl bg-white ring-1 ring-gray-200 p-3">
            <span className="block text-sm font-medium text-gray-900 mb-1.5">Jours facturés par an</span>
            <input inputMode="numeric" value={jours} onChange={e => setJours(e.target.value)} className={`${champ} tabular-nums`} />
            <span className="block text-xs text-gray-500 mt-1.5">Environ 220 jours ouvrés, moins congés, prospection et administratif : 170 à 190 en pratique.</span>
          </label>
          <label className="flex items-start gap-3 rounded-xl bg-white ring-1 ring-gray-200 p-3 cursor-pointer sm:col-span-2">
            <input type="checkbox" checked={vl} onChange={e => setVl(e.target.checked)} className="mt-0.5 h-4 w-4 accent-indigo-600" />
            <span className="text-sm">
              <span className="font-medium text-gray-900">J&apos;ai opté pour le versement libératoire de l&apos;impôt</span>
              <span className="block text-xs text-gray-500">L&apos;impôt sur le revenu est alors inclus dans le calcul ({activite === 'bic' ? '1,7' : '2,2'} % du chiffre d&apos;affaires). Sinon, il reste à payer en plus, selon votre foyer.</span>
            </span>
          </label>
        </div>
      </div>

      <div className="mt-6 grid sm:grid-cols-2 gap-3">
        <div className="rounded-2xl bg-indigo-600 text-white p-6">
          <p className="text-sm font-medium text-indigo-100">TJM minimum à facturer</p>
          <p className="text-4xl font-bold tabular-nums mt-1">{eur(c.tjm)}<span className="text-lg font-semibold text-indigo-200"> / jour</span></p>
          <p className="text-sm text-indigo-100 mt-2">{c.tva ? 'Hors TVA' : 'Sans TVA (franchise en base)'}</p>
        </div>
        <div className="rounded-2xl bg-white ring-1 ring-gray-200 p-6">
          <dl className="text-sm tabular-nums space-y-1.5">
            <div className="flex justify-between font-semibold"><dt>Chiffre d&apos;affaires annuel</dt><dd>{eur(c.ca)}</dd></div>
            <div className="flex justify-between text-gray-600"><dt>Cotisations Urssaf</dt><dd>− {eur(c.cotis)}</dd></div>
            {vl && <div className="flex justify-between text-gray-600"><dt>Impôt (versement libératoire)</dt><dd>− {eur(c.impot)}</dd></div>}
            <div className="flex justify-between text-gray-600"><dt>Frais professionnels</dt><dd>− {eur(c.fr)}</dd></div>
            <div className="flex justify-between font-semibold border-t border-gray-200 pt-1.5"><dt>Revenu net annuel</dt><dd>{eur(c.netAn)}</dd></div>
          </dl>
        </div>
      </div>

      {(c.plafond || c.tva) && (
        <div className="mt-3 rounded-xl bg-amber-50 ring-1 ring-amber-200 px-4 py-3 text-sm text-amber-900 space-y-1.5">
          {c.plafond && <p><strong>Plafond dépassé :</strong> ce chiffre d&apos;affaires dépasse le plafond de la micro-entreprise pour les services (83 600 €). Au-delà, une société ou l&apos;entreprise individuelle au réel devient nécessaire.</p>}
          {c.tva && <p><strong>TVA :</strong> au-delà de 37 500 € de chiffre d&apos;affaires, vous facturez la TVA en plus. Le TJM ci-dessus est hors taxe ; pour un client particulier, le prix payé sera de {eur(c.tjm * 1.2)} TTC.</p>}
        </div>
      )}
      <p className="mt-3 text-xs text-gray-500 max-w-2xl">
        Estimation hors contribution à la formation professionnelle (0,1 à 0,3 % du chiffre d&apos;affaires) et hors ACRE. Pour le détail de vos cotisations, utilisez le <Link href="/calculateur-urssaf" className="underline hover:text-indigo-700">calculateur URSSAF</Link>.
      </p>

      <EncartLogiciels
        titre="Facturer vos jours sans y passer vos soirées"
        intro="Une fois le TJM fixé, un logiciel transforme vos jours travaillés en factures conformes et prépare vos déclarations Urssaf."
        outils={[
          { slug: 'freebe', argument: 'Suivi du temps par mission et facturation des jours passés, pensé pour les freelances au TJM' },
          { slug: 'indy', argument: 'Facturation gratuite et comptabilité automatisée, adapté aux professions libérales' },
        ]}
      />
    </div>
  )
}
