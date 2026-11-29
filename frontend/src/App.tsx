import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider, useApp } from './context/AppContext'
import { AppLayout } from './components/layout/AppLayout'
import { DashboardPage } from './pages/DashboardPage'
import { LegalPage } from './pages/LegalPage'
import { DocumentsPage } from './pages/DocumentsPage'
import { FinancialPage } from './pages/FinancialPage'
import { OpportunitiesPage } from './pages/OpportunitiesPage'
import { EmployerPage } from './pages/EmployerPage'
import { LoginPage } from './pages/LoginPage'

function RequireAuth({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useApp()
  if (!isAuthenticated) return <Navigate to="/login" replace />
  return <>{children}</>
}

function AppRoutes() {
  const { isAuthenticated } = useApp()
  return (
    <Routes>
      <Route path="/login" element={isAuthenticated ? <Navigate to="/" replace /> : <LoginPage />} />
      <Route
        element={
          <RequireAuth>
            <AppLayout />
          </RequireAuth>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="legal" element={<LegalPage />} />
        <Route path="documents" element={<DocumentsPage />} />
        <Route path="financial" element={<FinancialPage />} />
        <Route path="opportunities" element={<OpportunitiesPage />} />
        <Route path="employer" element={<EmployerPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppProvider>
  )
}
