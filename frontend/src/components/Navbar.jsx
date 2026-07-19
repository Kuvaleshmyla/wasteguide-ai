import { NavLink } from 'react-router-dom'
import { ScanLine, Map, LayoutDashboard, History, Leaf } from 'lucide-react'

const navItems = [
  { to: '/', label: 'Scanner', icon: ScanLine, end: true },
  { to: '/map', label: 'Centers Map', icon: Map },
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/history', label: 'History', icon: History },
]

export default function Navbar() {
  return (
    <header className="bg-paper/95 backdrop-blur border-b border-forest-200/60 sticky top-0 z-[1000]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        <div className="flex items-center gap-2 font-display font-semibold text-forest-700">
          <Leaf className="w-6 h-6" />
          <span className="text-lg tracking-tight">WasteGuide AI</span>
        </div>
        <nav className="flex gap-1">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-forest-100 text-forest-700'
                    : 'text-ink/60 hover:bg-forest-50 hover:text-forest-700'
                }`
              }
            >
              <Icon className="w-4 h-4" />
              <span className="hidden sm:inline">{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
