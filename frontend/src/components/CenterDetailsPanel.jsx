import { Clock, Phone, MapPin, Tag } from 'lucide-react'

const typeLabels = {
  recycling: 'Recycling',
  e_waste: 'E-Waste',
  organic: 'Organic',
  hazardous: 'Hazardous',
}

export default function CenterDetailsPanel({ center }) {
  if (!center) {
    return (
      <div className="bg-white rounded-2xl border border-forest-200/60 p-6 text-ink/50 text-sm">
        Select a marker on the map to see collection center details — address, hours,
        accepted waste types, and contact number.
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl border border-forest-200/60 p-6 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-display font-semibold text-ink">{center.name}</h3>
        <span className="text-xs font-medium px-2 py-1 rounded-full bg-forest-50 text-forest-700 shrink-0">
          {typeLabels[center.type] || center.type}
        </span>
      </div>
      <p className="flex items-start gap-2 text-sm text-ink/70">
        <MapPin className="w-4 h-4 mt-0.5 shrink-0" /> {center.address}
      </p>
      <p className="flex items-center gap-2 text-sm text-ink/70">
        <Clock className="w-4 h-4 shrink-0" /> {center.hours}
      </p>
      <p className="flex items-center gap-2 text-sm text-ink/70">
        <Phone className="w-4 h-4 shrink-0" /> {center.phone}
      </p>
      <div className="flex items-start gap-2 text-sm text-ink/70">
        <Tag className="w-4 h-4 mt-0.5 shrink-0" />
        <div className="flex flex-wrap gap-1">
          {center.accepted_types?.map((t) => (
            <span
              key={t}
              className="bg-forest-50 text-forest-700 text-xs px-2 py-0.5 rounded-full"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
