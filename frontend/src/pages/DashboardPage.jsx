import { useEffect, useState } from 'react'
import { Doughnut, Line, Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Tooltip,
  Legend,
} from 'chart.js'
import StatsSummary from '../components/StatsSummary.jsx'
import { fetchAnalytics } from '../services/api.js'

ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Tooltip,
  Legend
)

const chartOptions = {
  responsive: true,
  plugins: { legend: { position: 'bottom' } },
}

export default function DashboardPage() {
  const [data, setData] = useState(null)
  const [errored, setErrored] = useState(false)

  useEffect(() => {
    fetchAnalytics()
      .then(setData)
      .catch(() => setErrored(true))
  }, [])

  if (errored) {
    return (
      <p className="text-alert-500">
        Could not load analytics. Make sure the Flask backend and Firestore are configured.
      </p>
    )
  }

  if (!data) {
    return <p className="text-ink/50">Loading your waste analytics...</p>
  }

  const nonRecyclable = Math.max(data.total - data.recyclable, 0)

  const doughnutData = {
    labels: ['Recyclable', 'Non-Recyclable'],
    datasets: [
      {
        data: [data.recyclable, nonRecyclable],
        backgroundColor: ['#2F6146', '#D7E4D2'],
        borderWidth: 0,
      },
    ],
  }

  const lineData = {
    labels: data.dailyTrend.map((d) => d.date.slice(5)), // MM-DD
    datasets: [
      {
        label: 'Scans',
        data: data.dailyTrend.map((d) => d.count),
        borderColor: '#2F6146',
        backgroundColor: 'rgba(47,97,70,0.12)',
        tension: 0.35,
        fill: true,
      },
    ],
  }

  const categoryEntries = Object.entries(data.categoryBreakdown)
  const barData = {
    labels: categoryEntries.map(([label]) => label),
    datasets: [
      {
        label: 'Items',
        data: categoryEntries.map(([, count]) => count),
        backgroundColor: '#C98A2B',
        borderRadius: 6,
      },
    ],
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink">Your Waste Analytics</h1>
        <p className="text-ink/60 text-sm mt-1">
          A running picture of your scanning habits and recycling impact.
        </p>
      </div>

      <StatsSummary
        stats={{
          total: data.total,
          recyclable: data.recyclable,
          recycleRate: data.recycleRate,
          hazardous: data.hazardous,
        }}
      />

      {data.total === 0 ? (
        <div className="bg-white rounded-2xl border border-forest-200/60 p-8 text-center text-ink/50">
          No scans yet. Head to the Scanner page to build up your analytics.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-forest-200/60 p-6">
            <h2 className="font-display font-semibold text-ink/80 mb-4">
              Recyclable vs Non-Recyclable
            </h2>
            <Doughnut data={doughnutData} options={chartOptions} />
          </div>
          <div className="bg-white rounded-2xl border border-forest-200/60 p-6">
            <h2 className="font-display font-semibold text-ink/80 mb-4">Scans — Last 7 Days</h2>
            <Line data={lineData} options={chartOptions} />
          </div>
          <div className="bg-white rounded-2xl border border-forest-200/60 p-6 lg:col-span-2">
            <h2 className="font-display font-semibold text-ink/80 mb-4">
              Waste Category Distribution
            </h2>
            <Bar data={barData} options={chartOptions} />
          </div>
        </div>
      )}
    </div>
  )
}
