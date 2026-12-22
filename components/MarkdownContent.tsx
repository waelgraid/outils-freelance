import { GenerateurSituationTravaux } from '@/components/GenerateurSituationTravaux'
import { GenerateurFactureAcompte } from '@/components/GenerateurFactureAcompte'
import { CalculateurRetenueGarantie } from '@/components/CalculateurRetenueGarantie'
import { CalculateurTJM } from '@/components/CalculateurTJM'

// Outils interactifs insérés dans un contenu par marqueur, seuls sur leur ligne : [[nom-de-l-outil]]
const OUTILS: Record<string, () => JSX.Element> = {
  '[[generateur-situation-travaux]]': GenerateurSituationTravaux,
  '[[generateur-facture-acompte]]': GenerateurFactureAcompte,
  '[[calculateur-retenue-garantie]]': CalculateurRetenueGarantie,
  '[[calculateur-tjm]]': CalculateurTJM,
}

// Rendu du markdown simplifié des articles : titres, listes, tableaux, liens, gras, italique.
export function renderContent(content: string) {
  const lines = content.trim().split('\n')
  const elements: React.ReactNode[] = []
  let tableRows: string[][] = []
  let inTable = false
  let key = 0

  // Convert markdown inline formatting to HTML including links
  function parseInline(text: string): string {
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/\[([^\]]+)\]\((\/[^)]+)\)/g, '<a href="$2" class="text-indigo-600 hover:text-indigo-800 underline font-medium">$1</a>')
      .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '<a href="$2" target="_blank" rel="nofollow noopener" class="text-indigo-600 hover:text-indigo-800 underline font-medium">$1</a>')
  }

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim()
    if (!line) { if (inTable) { inTable = false; tableRows = [] }; continue }

    // Outils interactifs insérés dans un article par marqueur
    const Outil = OUTILS[line]
    if (Outil) {
      elements.push(<Outil key={key++} />)
      continue
    }

    if (line.startsWith('## ')) {
      elements.push(<h2 key={key++} className="text-2xl font-bold mt-10 mb-4 text-gray-900">{line.slice(3)}</h2>)
    } else if (line.startsWith('### ')) {
      elements.push(<h3 key={key++} className="text-lg font-semibold mt-6 mb-2 text-gray-800">{line.slice(4)}</h3>)
    } else if (line.startsWith('- ')) {
      const items = [line.slice(2)]
      while (i + 1 < lines.length && lines[i+1].trim().startsWith('- ')) {
        i++; items.push(lines[i].trim().slice(2))
      }
      elements.push(
        <ul key={key++} className="list-disc pl-6 mb-4 space-y-1.5">
          {items.map((item, j) => <li key={j} className="text-gray-700 text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: parseInline(item) }} />)}
        </ul>
      )
    } else if (line.startsWith('|')) {
      const cells = line.split('|').filter(c => c.trim() && !c.trim().match(/^[-:]+$/))
      if (cells.length > 0) {
        if (!inTable) {
          inTable = true
          tableRows = [cells.map(c => c.trim())]
        } else if (!line.match(/^\|[-| :]+\|$/)) {
          tableRows.push(cells.map(c => c.trim()))
        }
        if (lines[i+1] === undefined || !lines[i+1].trim().startsWith('|')) {
          elements.push(
            <div key={key++} className="overflow-x-auto mb-6">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr>{tableRows[0].map((h,j) => <th key={j} className="bg-gray-50 px-4 py-2 text-left font-semibold text-gray-700 border border-gray-200">{h}</th>)}</tr>
                </thead>
                <tbody>
                  {tableRows.slice(1).map((row, ri) => (
                    <tr key={ri} className="hover:bg-gray-50">
                      {row.map((cell, ci) => <td key={ci} className="px-4 py-2 border border-gray-200 text-gray-700" dangerouslySetInnerHTML={{ __html: parseInline(cell) }} />)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
          inTable = false; tableRows = []
        }
      }
    } else {
      elements.push(
        <p key={key++} className="text-gray-700 mb-4 leading-relaxed text-sm"
          dangerouslySetInnerHTML={{ __html: parseInline(line) }} />
      )
    }
  }
  return <>{elements}</>
}
