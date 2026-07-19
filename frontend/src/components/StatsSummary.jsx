import { Recycle, Package, AlertTriangle, TrendingUp } from 'lucide-react'

export default function StatsSummary({ stats }) {
  const cards = [
    {
      label: 'Total Scanned',
      value: stats.total ?? 0,
      icon: Package,
      color: 'text-ink/70 bg-stone-100',
    },
    {
      label: 'Recyclable Items',
      value: stats.recyclable ?? 0,
      icon: Recycle,
      color: 'text-forest-700 bg-forest-50',
    },
    {
      label: 'Recycle Rate',
      value: `${stats.recycleRate ?? 0}%`,
      icon: TrendingUp,
      color: 'text-sky-700 bg-sky-50',
    },
    {
      label: 'Hazardous Items',
      value: stats.hazardous ?? 0,
      icon: AlertTriangle,
      color: 'text-alert-600 bg-alert-50',
    },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {cards.map(({ label, value, icon: Icon, color }) => (
        <div key={label} className="bg-white rounded-2xl border border-forest-200/60 p-5">
          <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 ${color}`}>
            <Icon className="w-5 h-5" />
          </div>
          <p className="font-display text-2xl font-bold text-ink">{value}</p>
          <p className="text-sm text-ink/60">{label}</p>
        </div>
      ))}
    </div>
  )
}
