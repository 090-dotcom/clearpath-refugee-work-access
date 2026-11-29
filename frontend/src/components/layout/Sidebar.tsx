import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Scale,
  FileText,
  Briefcase,
  Banknote,
  Compass,
  X,
  ArrowLeftRight,
  LogOut,
  Shield,
} from 'lucide-react'
import { useApp } from '../../context/AppContext'

const REFUGEE_NAV = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/legal', icon: Scale, label: 'Work Authorization' },
  { to: '/documents', icon: FileText, label: 'My Documents' },
  { to: '/financial', icon: Banknote, label: 'Financial Access' },
  { to: '/opportunities', icon: Compass, label: 'Opportunities' },
]

const EMPLOYER_NAV = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/employer', icon: Briefcase, label: 'Compliance Hub' },
]

export function Sidebar() {
  const { sidebarOpen, setSidebarOpen, user, currentRole, setRole, logout } = useApp()
  const nav = currentRole === 'employer' ? EMPLOYER_NAV : REFUGEE_NAV

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed left-0 top-0 h-full z-30 w-64 flex flex-col
          bg-[#0f1e33] text-white
          transform transition-transform duration-300 ease-in-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 lg:static lg:z-auto`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between p-5 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-teal-500 flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight">ClearPath</span>
              <div className="text-[10px] text-teal-400 font-medium uppercase tracking-wider leading-none mt-0.5">
                Refugee Work Access
              </div>
            </div>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-white/60 hover:text-white p-1"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Role switcher */}
        <div className="mx-4 mt-4 mb-2 bg-white/5 rounded-lg p-1 flex gap-1">
          <button
            onClick={() => setRole('refugee')}
            className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-all cursor-pointer
              ${currentRole === 'refugee' ? 'bg-teal-600 text-white' : 'text-white/60 hover:text-white'}`}
          >
            Refugee
          </button>
          <button
            onClick={() => setRole('employer')}
            className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-all cursor-pointer
              ${currentRole === 'employer' ? 'bg-teal-600 text-white' : 'text-white/60 hover:text-white'}`}
          >
            Employer
          </button>
        </div>

        {/* Nav links */}
        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
          {nav.map(({ to, icon: Icon, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all
                ${isActive
                  ? 'bg-teal-600/90 text-white'
                  : 'text-white/70 hover:bg-white/8 hover:text-white'
                }`
              }
            >
              <Icon className="w-4.5 h-4.5 flex-shrink-0 w-5 h-5" />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* User / footer */}
        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-teal-600 flex items-center justify-center text-sm font-bold flex-shrink-0">
              {user?.name.charAt(0)}
            </div>
            <div className="min-w-0">
              <div className="text-sm font-medium truncate">{user?.name}</div>
              <div className="text-xs text-white/50 truncate">{user?.email}</div>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setRole(currentRole === 'refugee' ? 'employer' : 'refugee')}
              className="flex-1 flex items-center justify-center gap-1.5 py-1.5 text-xs text-white/60 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg transition-all cursor-pointer"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
              Switch
            </button>
            <button
              onClick={logout}
              className="flex-1 flex items-center justify-center gap-1.5 py-1.5 text-xs text-white/60 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg transition-all cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}
