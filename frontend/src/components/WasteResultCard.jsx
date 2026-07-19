import { AlertTriangle, Recycle, Leaf, CheckCircle2, ListOrdered } from 'lucide-react'

const categoryColors = {
  'Hazardous Waste': 'bg-alert-50 text-alert-600 border-alert-500/30',
  'E-Waste': 'bg-violet-50 text-violet-700 border-violet-300',
  'Plastic Waste': 'bg-sky-50 text-sky-700 border-sky-300',
  'Organic Waste': 'bg-clay-50 text-clay-600 border-clay-400/50',
  'Paper & Cardboard': 'bg-amber-50 text-amber-700 border-amber-300',
  'Glass Waste': 'bg-teal-50 text-teal-700 border-teal-300',
  'Metal Waste': 'bg-slate-100 text-slate-700 border-slate-300',
  'General Waste': 'bg-stone-100 text-stone-600 border-stone-300',
}

export default function WasteResultCard({ result }) {
  if (!result) return null

  const colorClass = categoryColors[result.category] || categoryColors['General Waste']

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-forest-200/60 p-6 mt-6 space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h2 className="font-display text-xl font-semibold text-ink">{result.item}</h2>

        {/* Signature element: a sorting-label stamp, evoking a waste-bin tag */}
        <span
          className={`inline-block text-xs font-semibold uppercase tracking-wide px-3 py-1 rounded-md border-2 border-dashed -rotate-1 ${colorClass}`}
        >
          {result.category}
        </span>
      </div>

      {result.hazardous && result.hazard_warning && (
        <div className="flex gap-3 bg-alert-50 border border-alert-500/30 rounded-xl p-4">
          <AlertTriangle className="w-5 h-5 text-alert-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-alert-600 text-sm">Hazard Warning</p>
            <p className="text-alert-600/90 text-sm mt-0.5">{result.hazard_warning}</p>
          </div>
        </div>
      )}

      <div>
        <div className="flex items-center gap-2 text-ink/80 font-medium mb-2 text-sm">
          <ListOrdered className="w-4 h-4" /> Disposal Instructions
        </div>
        <ol className="list-decimal list-inside space-y-1 text-ink/70 text-sm">
          {result.disposal_instructions?.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      </div>

      {result.recyclable && result.recycling_instructions?.length > 0 && (
        <div>
          <div className="flex items-center gap-2 text-ink/80 font-medium mb-2 text-sm">
            <Recycle className="w-4 h-4 text-forest-600" /> Recycling Instructions
          </div>
          <ol className="list-decimal list-inside space-y-1 text-ink/70 text-sm">
            {result.recycling_instructions.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        </div>
      )}

      {result.eco_suggestions?.length > 0 && (
        <div>
          <div className="flex items-center gap-2 text-ink/80 font-medium mb-2 text-sm">
            <Leaf className="w-4 h-4 text-forest-600" /> Eco-Friendly Suggestions
          </div>
          <ul className="space-y-1 text-ink/70 text-sm">
            {result.eco_suggestions.map((s, i) => (
              <li key={i} className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-forest-400 shrink-0 mt-0.5" />
                {s}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="pt-3 border-t border-forest-100 flex items-center justify-between text-sm text-ink/60">
        <span>
          Recyclable:{' '}
          <strong className={result.recyclable ? 'text-forest-600' : 'text-ink/50'}>
            {result.recyclable ? 'Yes' : 'No'}
          </strong>
        </span>
        <span>
          Take to: <strong className="text-ink/80">{result.facility_type}</strong>
        </span>
      </div>
    </div>
  )
}
