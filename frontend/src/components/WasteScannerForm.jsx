import { useState } from 'react'
import { Search, Loader2 } from 'lucide-react'
import { classifyWaste } from '../services/api.js'

export default function WasteScannerForm({ onResult }) {
  const [item, setItem] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!item.trim()) return

    setLoading(true)
    setError(null)
    try {
      const result = await classifyWaste(item.trim())
      onResult(result)
    } catch (err) {
      setError(
        'Could not classify this item. Make sure the Flask backend is running on port 5000 and try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-sm border border-forest-200/60 p-6"
    >
      <label htmlFor="waste-item" className="block text-sm font-medium text-ink/70 mb-2">
        What are you throwing away?
      </label>
      <div className="flex gap-2">
        <input
          id="waste-item"
          type="text"
          value={item}
          onChange={(e) => setItem(e.target.value)}
          placeholder="e.g. battery, plastic bottle, old phone..."
          className="flex-1 rounded-xl border border-forest-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-forest-400 focus:border-transparent"
        />
        <button
          type="submit"
          disabled={loading}
          className="flex items-center gap-2 bg-forest-600 hover:bg-forest-700 disabled:opacity-60 text-white font-medium px-5 py-3 rounded-xl transition-colors"
        >
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Search className="w-4 h-4" />
          )}
          {loading ? 'Scanning...' : 'Scan'}
        </button>
      </div>
      {error && <p className="text-alert-500 text-sm mt-3">{error}</p>}
    </form>
  )
}
