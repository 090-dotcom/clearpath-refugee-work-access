import { Menu, Bell, Search } from 'lucide-react'
import { useApp } from '../../context/AppContext'

export function Topbar() {
  const { toggleSidebar, user } = useApp()

  return (
    <header className="sticky top-0 z-10 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="flex items-center gap-4 px-4 lg:px-8 h-16">
        <button
          onClick={toggleSidebar}
          className="lg:hidden text-slate-600 hover:text-slate-900 p-1.5"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="search"
              placeholder="Search resources, opportunities…"
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500 placeholder:text-slate-400"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="relative p-2 text-slate-500 hover:text-slate-800 rounded-lg hover:bg-slate-100" aria-label="Notifications">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-teal-500 rounded-full" />
          </button>
          <div className="hidden md:block text-right">
            <div className="text-sm font-medium text-slate-800">{user?.name}</div>
            <div className="text-xs text-teal-600 font-medium capitalize">{user?.role} view</div>
          </div>
        </div>
      </div>
    </header>
  )
}
