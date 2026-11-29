import { useState } from 'react'
import { CheckCircle2, Circle, ExternalLink, Building2, Users, TrendingUp, Award } from 'lucide-react'
import { EMPLOYER_COMPLIANCE_ITEMS } from '../data/demoData'
import { useChecklist } from '../hooks/useChecklist'
import type { ChecklistItem } from '../types'

type EmployerChecklistItem = ChecklistItem & { category: string }

const EMPLOYER_ITEMS: EmployerChecklistItem[] = EMPLOYER_COMPLIANCE_ITEMS.map((i) => ({ ...i }))
import { Card, CardTitle } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { DemoBanner } from '../components/ui/DemoBanner'
import { ProgressBar } from '../components/ui/ProgressBar'
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts'

const RADAR_DATA = [
  { subject: 'Legal Compliance', A: 70 },
  { subject: 'Tax Registration', A: 40 },
  { subject: 'Employee Benefits', A: 30 },
  { subject: 'HR Policy', A: 60 },
  { subject: 'Documentation', A: 85 },
]

const HIRING_STAGES = [
  { label: 'Exploring', desc: 'Learning about inclusive hiring' },
  { label: 'Onboarding', desc: 'Setting up compliance', active: true },
  { label: 'Hiring', desc: 'Actively hiring refugees' },
  { label: 'Partner', desc: 'Program partner status' },
]

export function EmployerPage() {
  const { items, toggleItem, completedCount, total, percent } = useChecklist(
    'clearpath_employer_checklist',
    EMPLOYER_ITEMS
  )
  const [activeTab, setActiveTab] = useState<'checklist' | 'guide' | 'benefits'>('checklist')

  const categoryGroups = ['legal', 'tax', 'benefits', 'policy'].map((cat) => ({
    cat,
    label: { legal: 'Legal Requirements', tax: 'Tax & Revenue', benefits: 'Employee Benefits', policy: 'Policies' }[cat] ?? cat,
    items: items.filter((i) => (i as EmployerChecklistItem).category === cat),
  }))

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Employer Compliance Hub</h1>
        <p className="text-slate-500 mt-1 text-sm">
          Guidance for Kenyan employers on legally hiring refugees and displaced talent.
        </p>
      </div>

      <DemoBanner type="legal" message="Compliance guidance is based on Kenyan law and official sources. Verify all requirements with the relevant government body before making employment decisions." />

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Compliance Score', value: `${percent}%`, icon: Award, color: 'text-teal-600 bg-teal-50' },
          { label: 'Steps Completed', value: `${completedCount}/${total}`, icon: CheckCircle2, color: 'text-emerald-600 bg-emerald-50' },
          { label: 'Hiring Stage', value: 'Onboarding', icon: Building2, color: 'text-blue-600 bg-blue-50' },
          { label: 'Refugee Talent Pool', value: '2,400+', icon: Users, color: 'text-purple-600 bg-purple-50' },
        ].map(({ label, value, icon: Icon, color }) => (
          <Card key={label} padding="sm" bordered>
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-lg ${color} flex items-center justify-center`}>
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xl font-bold text-slate-800">{value}</div>
                <div className="text-xs text-slate-500">{label}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Journey */}
      <Card>
        <CardTitle className="mb-4">Employer Journey</CardTitle>
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-0">
          {HIRING_STAGES.map((stage, i) => (
            <div key={stage.label} className="flex-1 relative">
              {i < HIRING_STAGES.length - 1 && (
                <div className="hidden sm:block absolute right-0 top-5 w-full h-0.5 bg-slate-200 z-0" />
              )}
              <div className={`relative z-10 flex flex-col items-center text-center px-2`}>
                <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center font-bold text-sm mb-2
                  ${stage.active
                    ? 'bg-[#1e3a5f] border-[#1e3a5f] text-white ring-4 ring-[#1e3a5f]/20'
                    : i === 0 ? 'bg-teal-500 border-teal-500 text-white'
                    : 'bg-white border-slate-300 text-slate-400'}`}
                >
                  {i < 1 ? '✓' : i + 1}
                </div>
                <div className={`text-sm font-semibold ${stage.active ? 'text-[#1e3a5f]' : i === 0 ? 'text-teal-600' : 'text-slate-400'}`}>
                  {stage.label}
                </div>
                <div className="text-xs text-slate-400 mt-0.5">{stage.desc}</div>
                {stage.active && <Badge variant="navy" className="mt-1.5">Current</Badge>}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-slate-100 rounded-xl w-fit">
        {(['checklist', 'guide', 'benefits'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2 text-sm font-medium rounded-lg transition-all capitalize cursor-pointer
              ${activeTab === tab ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            {tab === 'checklist' ? 'Compliance Checklist' : tab === 'guide' ? 'Hiring Guide' : 'Benefits'}
          </button>
        ))}
      </div>

      {activeTab === 'checklist' && (
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Radar */}
          <Card className="lg:col-span-1">
            <CardTitle className="mb-4">Compliance Overview</CardTitle>
            <ProgressBar value={percent} showLabel color="teal" size="lg" />
            <div className="mt-6 h-56">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={RADAR_DATA}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: '#64748b' }} />
                  <Radar name="Compliance" dataKey="A" stroke="#14b8a6" fill="#14b8a6" fillOpacity={0.3} />
                  <Tooltip formatter={(v) => [`${v}%`, 'Score']} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Checklist */}
          <div className="lg:col-span-2 space-y-4">
            {categoryGroups.map(({ cat, label, items: catItems }) => (
              <Card key={cat} bordered>
                <div className="flex items-center justify-between mb-3">
                  <CardTitle className="text-sm">{label}</CardTitle>
                  <Badge variant={catItems.every((i) => i.completed) ? 'success' : 'outline'}>
                    {catItems.filter((i) => i.completed).length}/{catItems.length}
                  </Badge>
                </div>
                <div className="space-y-1">
                  {catItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => toggleItem(item.id)}
                      className={`w-full flex items-start gap-3 p-3 rounded-lg text-left transition-all cursor-pointer
                        ${item.completed ? 'bg-teal-50/60' : 'hover:bg-slate-50'}`}
                    >
                      {item.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-teal-500 flex-shrink-0 mt-0.5" />
                      ) : (
                        <Circle className="w-5 h-5 text-slate-300 flex-shrink-0 mt-0.5" />
                      )}
                      <div className="flex-1">
                        <div className={`text-sm font-medium ${item.completed ? 'text-slate-500 line-through' : 'text-slate-800'}`}>
                          {item.label}
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">{item.description}</div>
                        {item.source && item.sourceUrl && !item.completed && (
                          <a
                            href={item.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 mt-1.5 text-xs text-teal-600 hover:underline"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <ExternalLink className="w-3 h-3" /> {item.source}
                          </a>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'guide' && (
        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              title: 'Step 1: Confirm Work Authorization',
              content: 'Before extending an offer, verify the candidate has a valid Class G work permit or special pass from the Department of Immigration Services (DIS). Do not begin employment without valid documentation.',
              source: 'DIS Kenya',
              url: 'https://immigration.go.ke/work-permits/',
            },
            {
              title: 'Step 2: Sponsor the Work Permit',
              content: 'As the employer, you must submit Form 36 to DIS sponsoring the refugee\'s Class G permit. The permit is tied to your company — the employee must reapply if they change employers.',
              source: 'DIS Kenya',
              url: 'https://immigration.go.ke/',
            },
            {
              title: 'Step 3: Issue a Written Contract',
              content: 'Under the Employment Act 2007 (Kenya), all employees must receive a written contract. The contract must include salary, job title, work hours, leave entitlements and notice period.',
              source: 'Ministry of Labour',
              url: 'https://www.labour.go.ke/',
            },
            {
              title: 'Step 4: Register with KRA, NSSF & NHIF/SHIF',
              content: 'You are legally required to register new employees for PAYE (income tax), NSSF (pension), and NHIF/SHIF (health insurance) within 30 days of employment.',
              source: 'KRA Kenya',
              url: 'https://itax.kra.go.ke/',
            },
          ].map((step, i) => (
            <Card key={i} bordered>
              <div className="flex items-start gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-[#1e3a5f] text-white flex items-center justify-center text-sm font-bold flex-shrink-0">
                  {i + 1}
                </div>
                <h3 className="font-semibold text-slate-800 mt-1">{step.title}</h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">{step.content}</p>
              <a
                href={step.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-600 hover:text-teal-700"
              >
                {step.source} <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </Card>
          ))}
        </div>
      )}

      {activeTab === 'benefits' && (
        <div className="space-y-4">
          <Card bordered>
            <CardTitle className="mb-4">Why Hire Refugee Talent?</CardTitle>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { icon: TrendingUp, title: 'Diverse Skills', desc: 'Access to multilingual professionals with international experience across tech, healthcare, education and more.' },
                { icon: Award, title: 'ESG & SDG Impact', desc: 'Directly contributes to SDG 8 (Decent Work), SDG 10 (Reduced Inequalities) and your ESG reporting goals.' },
                { icon: Users, title: 'Program Support', desc: 'UNHCR\'s PROSPECTS partnership and RCK provide employer support, subsidies and compliance guidance at no cost.' },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="text-center p-4 rounded-xl bg-slate-50">
                  <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-600 flex items-center justify-center mx-auto mb-3">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h4 className="font-semibold text-slate-800 mb-2">{title}</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
