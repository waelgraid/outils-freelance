'use client'
import { useEffect, useMemo, useState } from 'react'
import { EncartLogiciels } from '@/components/EncartLogiciels'

// Générateur de facture d'acompte : acompte en % ou en montant, TVA ou franchise,
// solde restant, aperçu imprimable (enregistrable en PDF depuis la fenêtre d'impression).

const eur = (n: number) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(n)
const pct = (n: number) => `${new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 2 }).format(n)}\u00a0%`
const r2 = (n: number) => Math.round(n * 100) / 100
const num = (s: string) => {
  const v = parseFloat(s.replace(/\s/g, '').replace(',', '.'))
  return Number.isFinite(v) ? v : 0
}
const champ = 'w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20'

export function GenerateurFactureAcompte() {
  const [info, setInfo] = useState({
    entreprise: 'Votre entreprise — SIRET',
    client: 'Nom et adresse du client',
    objet: 'Rénovation salle de bains',
    devis: 'Devis n° D-2027-008 du 05/01/2027',
    facture: 'FA-2027-001',
    date: '',
    echeance: 'À réception',
  })
  const [totalHT, setTotalHT] = useState('6000')
  const [mode, setMode] = useState<'pct' | 'montant'>('pct')
  const [valeur, setValeur] = useState('30')
  const [tva, setTva] = useState(20)
  const [franchise, setFranchise] = useState(false)

  // Mention de franchise selon la date d'émission (art. L. 233-3 du CIBS depuis le 01/01/2027)
  const [aujourdhui, setAujourdhui] = useState('')
  useEffect(() => { setAujourdhui(new Date().toISOString().slice(0, 10)) }, [])
  const dateRef = info.date || aujourdhui
  const mentionFranchise = dateRef && dateRef < '2027-01-01'
    ? 'TVA non applicable, art. 293 B du CGI.'
    : 'TVA non applicable, art. L. 233-3 du CIBS.'

  const set = (k: keyof typeof info) => (e: React.ChangeEvent<HTMLInputElement>) => setInfo({ ...info, [k]: e.target.value })

  const c = useMemo(() => {
    const total = num(totalHT)
    const taux = franchise ? 0 : tva
    const v = num(valeur)
    const acompteHT = r2(mode === 'pct' ? total * v / 100 : v)
    const part = total ? acompteHT / total * 100 : 0
    const tvaAc = r2(acompteHT * taux / 100)
    const totalTTC = r2(total * (1 + taux / 100))
    const acompteTTC = r2(acompteHT + tvaAc)
    return { total, taux, acompteHT, part, tvaAc, acompteTTC, totalTTC, solde: r2(totalTTC - acompteTTC), erreur: acompteHT > total || acompteHT <= 0 }
  }, [totalHT, mode, valeur, tva, franchise])

  const imprimer = () => {
    const src = document.getElementById('acompte-document')
    if (!src) return
    const copie = src.cloneNode(true) as HTMLElement
    copie.removeAttribute('id')
    const racine = document.createElement('div')
    racine.id = 'print-root'
    racine.appendChild(copie)
    document.body.appendChild(racine)
    document.body.classList.add('impression-situation')
    const nettoyer = () => { racine.remove(); document.body.classList.remove('impression-situation') }
    window.addEventListener('afterprint', nettoyer, { once: true })
    window.print()
  }

  return (
    <div id="generateur-acompte" className="not-prose my-10 scroll-mt-24">
      <div className="rounded-3xl bg-gray-50 ring-1 ring-gray-200 p-5 sm:p-7">
        <div className="mb-6">
          <p className="text-sm font-semibold text-indigo-700 mb-1">Outil gratuit, sans inscription</p>
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">Générer votre facture d&apos;acompte</h3>
          <p className="text-sm text-gray-600 mt-1 max-w-2xl">
            Indiquez le montant du devis et l&apos;acompte demandé, en pourcentage ou en euros. La TVA, le total et le solde restant se calculent en direct.
          </p>
        </div>

        <fieldset className="grid grid-cols-2 gap-3 mb-6">
          <legend className="sr-only">Informations du document</legend>
          {([
            ['entreprise', 'Votre entreprise'], ['client', 'Client'], ['objet', 'Objet de la commande'], ['devis', 'Référence du devis'],
            ['facture', 'N° de facture'], ['date', "Date d'émission"], ['echeance', 'Échéance de paiement'],
          ] as [keyof typeof info, string][]).map(([k, l]) => (
            <label key={k} className={`block ${['entreprise', 'client', 'objet', 'devis'].includes(k) ? 'col-span-2 sm:col-span-1' : ''}`}>
              <span className="block text-xs font-medium text-gray-600 mb-1">{l}</span>
              <input type={k === 'date' ? 'date' : 'text'} value={info[k]} onChange={set(k)} className={champ} />
            </label>
          ))}
        </fieldset>

        <div className="grid sm:grid-cols-2 gap-3">
          <label className="block rounded-xl bg-white ring-1 ring-gray-200 p-3">
            <span className="block text-sm font-medium text-gray-900 mb-1.5">Montant total du devis HT</span>
            <div className="relative">
              <input inputMode="decimal" value={totalHT} onChange={e => setTotalHT(e.target.value)} className={`${champ} pr-7 tabular-nums`} aria-label="Montant total du devis hors taxes" />
              <span className="absolute right-2.5 top-2 text-gray-400 text-sm pointer-events-none" aria-hidden="true">€</span>
            </div>
          </label>
          <div className="rounded-xl bg-white ring-1 ring-gray-200 p-3">
            <span className="block text-sm font-medium text-gray-900 mb-1.5">Acompte demandé</span>
            <div className="flex gap-2">
              <div className="relative flex-1 min-w-0">
                <input inputMode="decimal" value={valeur} onChange={e => setValeur(e.target.value)} className={`${champ} pr-7 tabular-nums`} aria-label="Acompte demandé" />
                <span className="absolute right-2.5 top-2 text-gray-400 text-sm pointer-events-none" aria-hidden="true">{mode === 'pct' ? '%' : '€'}</span>
              </div>
              <select value={mode} onChange={e => { const m = e.target.value as 'pct' | 'montant'; setMode(m); setValeur(m === 'pct' ? '30' : String(r2(num(totalHT) * 0.3))) }}
                className="w-[4.5rem] shrink-0 rounded-lg border border-gray-200 bg-white px-1.5 text-sm text-gray-700" aria-label="Type d'acompte">
                <option value="pct">%</option>
                <option value="montant">€ HT</option>
              </select>
            </div>
          </div>
          <div className="rounded-xl bg-white ring-1 ring-gray-200 p-3 sm:col-span-2">
            <span className="block text-sm font-medium text-gray-900 mb-1.5">TVA</span>
            <select value={franchise ? 'f' : String(tva)} onChange={e => { if (e.target.value === 'f') setFranchise(true); else { setFranchise(false); setTva(Number(e.target.value)) } }}
              className={champ} aria-label="Taux de TVA">
              <option value="20">20 %</option>
              <option value="10">10 % (travaux de rénovation)</option>
              <option value="5.5">5,5 % (rénovation énergétique)</option>
              <option value="f">Franchise en base (pas de TVA)</option>
            </select>
          </div>
        </div>
        {c.erreur && (
          <p role="alert" className="mt-3 rounded-xl bg-rose-50 ring-1 ring-rose-200 px-4 py-3 text-sm text-rose-800">
            L&apos;acompte doit être positif et ne peut pas dépasser le montant du devis.
          </p>
        )}
      </div>

      {/* Aperçu imprimable */}
      <div id="acompte-document" className="mt-6 rounded-2xl bg-white ring-1 ring-gray-200 shadow-[0_24px_60px_-30px_rgba(15,23,42,0.35)] p-6 sm:p-9 text-gray-900">
        <div className="flex flex-wrap justify-between gap-6 mb-8">
          <div>
            <p className="text-2xl font-bold tracking-tight">Facture d&apos;acompte</p>
            <p className="text-sm text-gray-600 mt-1">N° {info.facture}{info.date && ` du ${new Date(info.date).toLocaleDateString('fr-FR')}`}</p>
            <p className="text-sm text-gray-600">Réf. : {info.devis}</p>
          </div>
          <div className="text-sm sm:text-right print:text-right">
            <p className="font-semibold">{info.entreprise}</p>
            <p className="text-gray-600 mt-2">Client : {info.client}</p>
          </div>
        </div>

        <div className="border-y-2 border-gray-900 py-3 text-sm">
          <div className="flex justify-between gap-4">
            <span>
              <span className="font-medium">Acompte de {pct(r2(c.part))}</span> sur : {info.objet}
              <span className="block text-xs text-gray-500 mt-0.5">Montant total de la commande : {eur(c.total)} HT{!franchise && ` · ${eur(c.totalTTC)} TTC`}</span>
            </span>
            <span className="font-semibold tabular-nums shrink-0">{eur(c.acompteHT)}</span>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <dl className="w-full sm:w-80 text-sm tabular-nums space-y-1.5">
            <div className="flex justify-between"><dt>Acompte HT</dt><dd>{eur(c.acompteHT)}</dd></div>
            <div className="flex justify-between text-gray-600"><dt>TVA {franchise ? '' : pct(c.taux)}</dt><dd>{eur(c.tvaAc)}</dd></div>
            <div className="flex justify-between items-baseline border-t-2 border-gray-900 pt-2 mt-2">
              <dt className="font-bold">Net à payer</dt><dd className="text-xl font-bold">{eur(c.acompteTTC)}</dd>
            </div>
            <div className="flex justify-between text-xs text-gray-500 pt-1"><dt>Solde restant après acompte</dt><dd>{eur(c.solde)}{franchise ? '' : ' TTC'}</dd></div>
          </dl>
        </div>

        <div className="mt-8 pt-4 border-t border-gray-100 text-xs text-gray-500 space-y-1 leading-relaxed">
          <p>Échéance : {info.echeance}. Cet acompte sera déduit de la facture de solde.</p>
          {franchise && <p>{mentionFranchise}</p>}
          <p>En cas de retard de paiement : pénalités au taux de refinancement de la BCE majoré de 10 points, et indemnité forfaitaire pour frais de recouvrement de 40 € (clients professionnels, art. L441-10 du Code de commerce). Pas d&apos;escompte pour paiement anticipé.</p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <button type="button" onClick={imprimer} disabled={c.erreur}
          className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 active:scale-[0.98] transition disabled:opacity-40">
          Imprimer ou enregistrer en PDF
        </button>
      </div>
      <p className="mt-3 text-xs text-gray-500 max-w-2xl">
        Modèle indicatif : vérifiez que la numérotation suit la même séquence que vos autres factures, et complétez les mentions propres à votre activité (assurance décennale pour les travaux, attestation de TVA réduite le cas échéant).
      </p>

      <EncartLogiciels
        titre="Générer l'acompte et le solde automatiquement depuis le devis"
        intro="Si vous facturez des acomptes régulièrement, un logiciel crée la facture d'acompte depuis le devis signé, puis la facture de solde avec la déduction, sans ressaisie ni erreur de numérotation."
        outils={[
          { slug: 'abby', argument: "Facture d'acompte puis facture de solde depuis le devis, dès la formule Start" },
          { slug: 'indy', argument: 'Factures d\u2019acompte, de solde et de situation, avec un module de facturation gratuit' },
        ]}
      />
    </div>
  )
}
