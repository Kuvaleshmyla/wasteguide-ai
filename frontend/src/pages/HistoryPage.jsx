import { useEffect, useState } from 'react'
import { Recycle, Ban } from 'lucide-react'
import { fetchHistory } from '../services/api.js'

export default function HistoryPage() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [errored, setErrored] = useState(false)

  useEffect(() => {
    fetchHistory(50)
      .then(setItems)
      .catch(() => setErrored(true))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="text-ink/50">Loading scan history...</p>

  if (errored) {
    return (
      <p className="text-alert-500">
        Could not load scan history. Make sure the Flask backend and Firestore are configured.
      </p>
    )
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink mb-6">Scan History</h1>

      {items.length === 0 ? (
        <div className="bg-white rounded-2xl border border-forest-200/60 p-8 text-center text-ink/50">
          No scans yet — try the scanner to build your history.
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-forest-200/60 divide-y divide-forest-100">
          {items.map((it, i) => (
            <div key={i} className="flex items-center justify-between px-5 py-4">
              <div>
                <p className="font-medium text-ink">{it.item}</p>
                <p className="text-sm text-ink/50">{it.category}</p>
              </div>
              <div className="text-right text-sm flex flex-col items-end gap-1">
                <span
                  className={`flex items-center gap-1 ${
                    it.recyclable ? 'text-forest-600' : 'text-ink/40'
                  }`}
                >
                  {it.recyclable ? <Recycle className="w-3.5 h-3.5" /> : <Ban className="w-3.5 h-3.5" />}
                  {it.recyclable ? 'Recyclable' : 'Not recyclable'}
                </span>
                <span className="text-ink/40 text-xs">
                  {it.timestamp ? new Date(it.timestamp).toLocaleString() : ''}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
