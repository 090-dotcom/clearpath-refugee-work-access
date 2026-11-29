import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import type { User, TaskItem, UserRole } from '../types'
import { DEMO_TASKS } from '../data/demoData'

interface AppState {
  user: User | null
  isAuthenticated: boolean
  tasks: TaskItem[]
  sidebarOpen: boolean
  currentRole: UserRole
}

interface AppContextValue extends AppState {
  login: (role: UserRole) => void
  logout: () => void
  toggleSidebar: () => void
  setSidebarOpen: (open: boolean) => void
  updateTask: (taskId: string, updates: Partial<TaskItem>) => void
  setRole: (role: UserRole) => void
}

const DEMO_USERS: Record<UserRole, User> = {
  refugee: {
    id: 'demo-refugee-001',
    name: 'Amara Nkosi',
    email: 'amara.nkosi@demo.clearpath.app',
    role: 'refugee',
    createdAt: '2024-01-01T00:00:00Z',
  },
  employer: {
    id: 'demo-employer-001',
    name: 'Sarah Kamau',
    email: 'sarah.kamau@techcorp-demo.co.ke',
    role: 'employer',
    createdAt: '2024-01-01T00:00:00Z',
  },
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(DEMO_USERS.refugee)
  const [isAuthenticated, setIsAuthenticated] = useState(true) // Start authenticated for demo
  const [tasks, setTasks] = useState<TaskItem[]>(DEMO_TASKS)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [currentRole, setCurrentRole] = useState<UserRole>('refugee')

  const login = useCallback((role: UserRole) => {
    setUser(DEMO_USERS[role])
    setCurrentRole(role)
    setIsAuthenticated(true)
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    setIsAuthenticated(false)
  }, [])

  const toggleSidebar = useCallback(() => {
    setSidebarOpen((prev) => !prev)
  }, [])

  const updateTask = useCallback((taskId: string, updates: Partial<TaskItem>) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId ? { ...t, ...updates, updatedAt: new Date().toISOString() } : t
      )
    )
  }, [])

  const setRole = useCallback((role: UserRole) => {
    setCurrentRole(role)
    setUser(DEMO_USERS[role])
  }, [])

  return (
    <AppContext.Provider
      value={{
        user,
        isAuthenticated,
        tasks,
        sidebarOpen,
        currentRole,
        login,
        logout,
        toggleSidebar,
        setSidebarOpen,
        updateTask,
        setRole,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
