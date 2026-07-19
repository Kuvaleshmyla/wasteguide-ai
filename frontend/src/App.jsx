import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import ScannerPage from './pages/ScannerPage.jsx'
import MapPage from './pages/MapPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import HistoryPage from './pages/HistoryPage.jsx'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8">
        <Routes>
          <Route path="/" element={<ScannerPage />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/history" element={<HistoryPage />} />
        </Routes>
      </main>
      <footer className="text-center text-xs text-ink/50 py-6">
        WasteGuide AI — built for smarter, greener cities.
      </footer>
    </div>
  )
}
