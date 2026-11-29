import { CheckCircle2, Circle, ExternalLink, Landmark, Smartphone, HandCoins, HeartHandshake } from 'lucide-react'
import { FINANCIAL_PROVIDERS, DOCUMENT_CATEGORIES } from '../data/demoData'
import { useCategorizedChecklist } from '../hooks/useChecklist'
import { Card, CardTitle } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { DemoBanner } from '../components/ui/DemoBanner'
import { ProgressBar } from '../components/ui/ProgressBar'

const typeConfig = {
  bank: { icon: Landmark, label: 'Bank', color: 'text-blue-600 bg-blue-50' },
  'mobile-money': { icon: Smartphone, label: 'Mobile Money', color: 'text-green-600 bg-green-50' },
  microfinance: { icon: HandCoins, label: 'Microfinance', color: 'text-amber-600 bg-amber-50' },
  ngo: { icon: HeartHandshake, label: 'NGO Support', color: 'text-purple-600 bg-purple-50' },
}

export function FinancialPage() {
  const financialCat = DOCUMENT_CATEGORIES.find((c) => c.id === 'dc4')!
  const { categories, toggleItem, completedCount, total, percent } = useCategorizedChecklist(
    'clearpath_financial_checklist',
    [{ id: financialCat.id, items: financialCat.items }]
  )
  const cat = categories[0]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Financial Access</h1>
        <p className="text-slate-500 mt-1 text-sm">
          Open bank and mobile money accounts, and connect with refugee-inclusive financial providers.
        </p>
      </div>

      <DemoBanner
        message="Provider information reflects publicly documented policies. Confirm current requirements directly with the institution before applying."
      />

      {/* Readiness */}
      <Card>
        <div className="flex items-center justify-between mb-2">
          <CardTitle>Financial Onboarding Progress</CardTitle>
          <Badge variant={percent === 100 ? 'success' : 'teal'}>{completedCount}/{total} steps</Badge>
        </div>
        <ProgressBar value={percent} showLabel color="green" size="lg" />
      </Card>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Steps */}
        <Card className="lg:col-span-1">
          <CardTitle className="mb-4">Onboarding Checklist</CardTitle>
          <div className="space-y-1">
            {cat.items.map((item) => (
              <button
                key={item.id}
                onClick={() => toggleItem(cat.id, item.id)}
                className={`w-full flex items-start gap-3 p-3 rounded-lg text-left transition-all cursor-pointer
                  ${item.completed ? 'bg-emerald-50/60' : 'hover:bg-slate-50'}`}
              >
                {item.completed ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                ) : (
                  <Circle className="w-5 h-5 text-slate-300 flex-shrink-0 mt-0.5" />
                )}
                <div>
                  <div className={`text-sm font-medium ${item.completed ? 'text-slate-500 line-through' : 'text-slate-800'}`}>
                    {item.label}
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">{item.description}</div>
                </div>
              </button>
            ))}
          </div>
        </Card>

        {/* Providers */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-lg font-semibold text-slate-800">Financial Service Providers</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {FINANCIAL_PROVIDERS.map((provider) => {
              const config = typeConfig[provider.type]
              const Icon = config.icon
              return (
                <Card key={provider.id} hover bordered>
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-10 h-10 rounded-xl ${config.color} flex items-center justify-center`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    {provider.refugeeFriendly && <Badge variant="teal">Refugee-friendly</Badge>}
                  </div>
                  <h3 className="font-semibold text-slate-800">{provider.name}</h3>
                  <div className="text-xs text-slate-400 font-medium uppercase tracking-wide mt-0.5 mb-2">
                    {config.label}
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">{provider.description}</p>

                  <div className="bg-slate-50 rounded-lg p-3 mb-4">
                    <div className="text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wide">
                      Required Documentation
                    </div>
                    <ul className="space-y-1">
                      {provider.documentation.map((doc, i) => (
                        <li key={i} className="text-xs text-slate-600 flex items-start gap-1.5">
                          <span className="w-1 h-1 rounded-full bg-slate-400 mt-1.5 flex-shrink-0" />
                          {doc}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between">
                    <a
                      href={provider.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-600 hover:text-teal-700"
                    >
                      Learn More <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    {!provider.verified && (
                      <span className="text-xs text-slate-400">Verify directly with provider</span>
                    )}
                  </div>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
