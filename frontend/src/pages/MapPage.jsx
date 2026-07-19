import { useEffect, useState } from 'react'
import MapView from '../components/MapView.jsx'
import CenterDetailsPanel from '../components/CenterDetailsPanel.jsx'
import { fetchCenters } from '../services/api.js'

const filters = [
  { value: 'all', label: 'All Centers' },
  { value: 'recycling', label: 'Recycling' },
  { value: 'e_waste', label: 'E-Waste' },
  { value: 'organic', label: 'Organic' },
  { value: 'hazardous', label: 'Hazardous' },
]

export default function MapPage() {
  const [centers, setCenters] = useState([])
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState(null)
  const [userLocation, setUserLocation] = useState(null)

  useEffect(() => {
    fetchCenters(filter)
      .then(setCenters)
      .catch(() => setCenters([]))
  }, [filter])

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setUserLocation([pos.coords.latitude, pos.coords.longitude]),
        () => setUserLocation(null)
      )
    }
  }, [])

  return (
    <div>
      <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink">Collection Centers</h1>
          <p className="text-ink/60 text-sm mt-1">
            Recycling, e-waste, organic, and hazardous facilities near you.
          </p>
        </div>
        <div className="flex gap-2 flex-wrap">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`text-sm px-3 py-1.5 rounded-full border transition-colors ${
                filter === f.value
                  ? 'bg-forest-600 text-white border-forest-600'
                  : 'bg-white text-ink/60 border-forest-200 hover:bg-forest-50'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <MapView centers={centers} userLocation={userLocation} onSelect={setSelected} />
        </div>
        <CenterDetailsPanel center={selected} />
      </div>
    </div>
  )
}
