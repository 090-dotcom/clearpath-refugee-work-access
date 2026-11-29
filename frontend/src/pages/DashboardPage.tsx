import { CheckCircle2, Clock, TrendingUp, FileText, Scale, Banknote, Compass, ArrowRight, Star, AlertCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { RadialBarChart, RadialBar, ResponsiveContainer, Tooltip } from 'recharts'
import { useApp } from '../context/AppContext'
import { DEMO_REFUGEE_PROFILE } from '../data/demoData'
import { Card, CardHeader, CardTitle } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { ProgressBar } from '../components/ui/ProgressBar'

const QUICK_ACTIONS = [
  { label: 'Work Authorization', icon: Scale, to: '/legal', color: 'bg-blue-50 text-blue-600' },
  { label: 'My Documents', icon: FileText, to: '/documents', color: 'bg-teal-50 text-teal-600' },
  { label: 'Financial Access', icon: Banknote, to: '/financial', color: 'bg-emerald-50 text-emerald-600' },
  { label: 'Opportunities', icon: Compass, to: '/opportunities', color: 'bg-purple-50 text-purple-600' },
]

const STATUS_STEPS = [
  { label: 'UNHCR Registration', done: true },
  { label: 'KRA PIN Obtained', done: true },
  { label: 'Work Permit Applied', done: false, active: true },
  { label: 'Bank Account Opened', done: false },
  { label: 'Employment Secured', done: false },
]

function ReadinessGauge({ score }: { score: number }) {
  const data = [{ name: 'score', value: score, fill: '#14b8a6' }]
  return (
    <div className="relative w-48 h-48 mx-auto">
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart innerRadius="70%" outerRadius="100%" data={data} startAngle={180} endAngle={0}>
          <RadialBar dataKey="value" cornerRadius={8} background={{ fill: '#e2e8f0' }} />
          <Tooltip formatter={(v) => [`${v}%`, 'Readiness']} />
        </RadialBarChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center mt-6">
        <span className="text-4xl font-bold text-[#1e3a5f]">{score}%</span>
        <span className="text-xs text-slate-500 font-medium mt-1">Work Ready</span>
      </div>
    </div>
  )
}

export function DashboardPage() {
  const { tasks, updateTask, user } = useApp()
  const profile = DEMO_REFUGEE_PROFILE

  const completed = tasks.filter((t) => t.status === 'completed').length
  const inProgress = tasks.filter((t) => t.status === 'in_progress').length
  const notStarted = tasks.filter((t) => t.status === 'not_started').length
  const highPriority = tasks.filter((t) => t.priority === 'high' && t.status !== 'completed')

  return (
    <div className="space-y-6">
      {/* Welcome header */}
      <div className="bg-gradient-to-r from-[#0f1e33] to-[#1e3a5f] rounded-2xl p-6 text-white">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="text-teal-300 text-sm font-medium mb-1">Welcome back</div>
            <h1 className="text-2xl md:text-3xl font-bold">{user?.name}</h1>
            <p className="text-white/70 mt-1 text-sm">
              {profile.profession} · {profile.location}
            </p>
            <div className="flex flex-wrap gap-2 mt-3">
              {profile.skills.slice(0, 3).map((s) => (
                <Badge key={s} variant="teal">{s}</Badge>
              ))}
              <Badge variant="teal">+{profile.skills.length - 3} more</Badge>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <ReadinessGauge score={profile.readinessScore} />
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Completed Tasks', value: completed, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'In Progress', value: inProgress, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
          { label: 'To Start', value: notStarted, icon: AlertCircle, color: 'text-slate-500', bg: 'bg-slate-50' },
          { label: 'Overall Progress', value: `${Math.round((completed / tasks.length) * 100)}%`, icon: TrendingUp, color: 'text-teal-600', bg: 'bg-teal-50' },
        ].map(({ label, value, icon: Icon, color, bg }) => (
          <Card key={label} padding="sm" bordered>
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-lg ${bg} flex items-center justify-center`}>
                <Icon className={`w-5 h-5 ${color}`} />
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-800">{value}</div>
                <div className="text-xs text-slate-500">{label}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Journey tracker */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Your Journey</CardTitle>
            <p className="text-sm text-slate-500 mt-1">Employment pathway steps</p>
          </CardHeader>
          <div className="space-y-3">
            {STATUS_STEPS.map((step, i) => (
              <div key={i} className="flex items-center gap-3">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0
                    ${step.done
                      ? 'bg-teal-500 text-white'
                      : step.active
                      ? 'bg-[#1e3a5f] text-white ring-4 ring-[#1e3a5f]/20'
                      : 'bg-slate-200 text-slate-500'}`}
                >
                  {step.done ? '✓' : i + 1}
                </div>
                <span className={`text-sm ${step.done ? 'line-through text-slate-400' : step.active ? 'font-semibold text-[#1e3a5f]' : 'text-slate-600'}`}>
                  {step.label}
                </span>
                {step.active && <Badge variant="teal">Active</Badge>}
              </div>
            ))}
          </div>
        </Card>

        {/* Tasks */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Outstanding Tasks</CardTitle>
              <Badge variant="warning">{highPriority.length} high priority</Badge>
            </div>
          </CardHeader>
          <div className="space-y-3">
            {tasks.filter((t) => t.status !== 'completed').slice(0, 5).map((task) => (
              <div key={task.id} className="flex items-start gap-3 p-3 rounded-lg border border-slate-100 hover:border-slate-200 hover:bg-slate-50 transition-all">
                <button
                  onClick={() => updateTask(task.id, { status: task.status === 'completed' ? 'not_started' : 'completed' })}
                  className="mt-0.5 flex-shrink-0 cursor-pointer"
                  aria-label="Toggle task"
                >
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all
                    ${task.status === 'completed' ? 'bg-teal-500 border-teal-500' : 'border-slate-300 hover:border-teal-400'}`}>
                    {task.status === 'completed' && <CheckCircle2 className="w-3 h-3 text-white" />}
                  </div>
                </button>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-sm font-medium text-slate-800 leading-snug">{task.title}</span>
                    <Badge
                      variant={task.priority === 'high' ? 'danger' : task.priority === 'medium' ? 'warning' : 'default'}
                    >
                      {task.priority}
                    </Badge>
                  </div>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">{task.description}</p>
                  {task.dueDate && (
                    <div className="flex items-center gap-1 mt-1.5 text-xs text-slate-400">
                      <Clock className="w-3 h-3" />
                      Due {new Date(task.dueDate).toLocaleDateString('en-KE', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Quick actions */}
      <div>
        <h2 className="text-lg font-semibold text-slate-800 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {QUICK_ACTIONS.map(({ label, icon: Icon, to, color }) => (
            <Link key={to} to={to}>
              <Card hover bordered padding="sm" className="cursor-pointer">
                <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center mb-3`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-sm font-semibold text-slate-800">{label}</div>
                <div className="flex items-center gap-1 mt-2 text-xs text-teal-600 font-medium">
                  View <ArrowRight className="w-3 h-3" />
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Progress overview */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Star className="w-5 h-5 text-amber-500" />
            <CardTitle>Work-Readiness Progress</CardTitle>
          </div>
        </CardHeader>
        <div className="space-y-4">
          {[
            { label: 'Identity & Status Documents', value: 33 },
            { label: 'Academic & Professional Credentials', value: 66 },
            { label: 'Employment & Tax Registration', value: 25 },
            { label: 'Financial Access Setup', value: 66 },
          ].map(({ label, value }) => (
            <ProgressBar key={label} label={label} value={value} showLabel color="teal" />
          ))}
        </div>
      </Card>
    </div>
  )
}
