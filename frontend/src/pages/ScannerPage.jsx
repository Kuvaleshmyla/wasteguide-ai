import { useState } from 'react'
import WasteScannerForm from '../components/WasteScannerForm.jsx'
import WasteResultCard from '../components/WasteResultCard.jsx'

export default function ScannerPage() {
  const [result, setResult] = useState(null)

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="font-display text-2xl font-bold text-ink">Waste Item Scanner</h1>
        <p className="text-ink/60 mt-1">
          Type any item and get an instant AI-powered disposal guide — category, hazard
          warnings, recycling steps, and eco-friendly swaps.
        </p>
      </div>
      <WasteScannerForm onResult={setResult} />
      <WasteResultCard result={result} />
    </div>
  )
}
