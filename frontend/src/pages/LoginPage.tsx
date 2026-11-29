import { useState } from 'react'
import { Shield, Eye, EyeOff, AlertCircle } from 'lucide-react'
import { useApp } from '../context/AppContext'
import type { UserRole } from '../types'
import { Button } from '../components/ui/Button'

export function LoginPage() {
  const { login } = useApp()
  const [role, setRole] = useState<UserRole>('refugee')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const errs: Record<string, string> = {}
    if (!email) errs.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = 'Enter a valid email address'
    if (!password) errs.password = 'Password is required'
    else if (password.length < 6) errs.password = 'Password must be at least 6 characters'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    setTimeout(() => {
      login(role)
      setLoading(false)
    }, 900)
  }

  const demoLogin = (r: UserRole) => {
    setLoading(true)
    setTimeout(() => {
      login(r)
      setLoading(false)
    }, 400)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f1e33] via-[#1e3a5f] to-[#0d9488] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-teal-500 shadow-lg mb-4">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white">ClearPath</h1>
          <p className="text-teal-300 mt-1 text-sm">Unlocking Displaced Talent</p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Role selector */}
          <div className="flex border-b border-slate-100">
            <button
              onClick={() => setRole('refugee')}
              className={`flex-1 py-4 text-sm font-semibold transition-all cursor-pointer
                ${role === 'refugee' ? 'bg-[#0f1e33] text-white' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              I'm a Refugee
            </button>
            <button
              onClick={() => setRole('employer')}
              className={`flex-1 py-4 text-sm font-semibold transition-all cursor-pointer
                ${role === 'employer' ? 'bg-[#0f1e33] text-white' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              I'm an Employer
            </button>
          </div>

          <div className="p-8">
            <h2 className="text-xl font-bold text-slate-800 mb-1">
              {role === 'refugee' ? 'Access your pathway' : 'Access compliance hub'}
            </h2>
            <p className="text-sm text-slate-500 mb-6">
              {role === 'refugee'
                ? 'Track your work authorization journey in Kenya.'
                : 'Manage inclusive hiring compliance and documentation.'}
            </p>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  className={`w-full px-4 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/30
                    ${errors.email ? 'border-red-400 bg-red-50' : 'border-slate-200 bg-slate-50 focus:border-teal-500'}`}
                  placeholder="your@email.com"
                />
                {errors.email && (
                  <p className="flex items-center gap-1 mt-1.5 text-xs text-red-600">
                    <AlertCircle className="w-3.5 h-3.5" />{errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    className={`w-full px-4 py-2.5 pr-11 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/30
                      ${errors.password ? 'border-red-400 bg-red-50' : 'border-slate-200 bg-slate-50 focus:border-teal-500'}`}
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="flex items-center gap-1 mt-1.5 text-xs text-red-600">
                    <AlertCircle className="w-3.5 h-3.5" />{errors.password}
                  </p>
                )}
              </div>

              <Button type="submit" className="w-full" loading={loading} size="lg">
                Sign In
              </Button>
            </form>

            {/* Demo shortcuts */}
            <div className="mt-6 pt-5 border-t border-slate-100">
              <p className="text-xs text-slate-400 text-center mb-3 font-medium uppercase tracking-wide">Demo Access</p>
              <div className="grid grid-cols-2 gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => demoLogin('refugee')}
                  loading={loading}
                  className="text-xs"
                >
                  Refugee Demo
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => demoLogin('employer')}
                  loading={loading}
                  className="text-xs"
                >
                  Employer Demo
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* SDG badges */}
        <div className="flex items-center justify-center gap-3 mt-6 flex-wrap">
          {['SDG 8: Decent Work', 'SDG 10: Reduced Inequalities', 'SDG 16: Peace & Justice'].map((sdg) => (
            <div key={sdg} className="px-3 py-1.5 bg-white/10 backdrop-blur rounded-full text-xs text-white/80 font-medium">
              {sdg}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
