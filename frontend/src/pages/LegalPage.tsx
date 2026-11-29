import { useState } from 'react'
import { ExternalLink, ChevronDown, ChevronRight, CheckCircle2, Clock, Shield, AlertTriangle } from 'lucide-react'
import { WORK_AUTH_PATHWAYS, LEGAL_RESOURCES } from '../data/demoData'
import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { DemoBanner } from '../components/ui/DemoBanner'

function PathwayCard({ pathway }: { pathway: typeof WORK_AUTH_PATHWAYS[0] }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <Card bordered className="overflow-hidden">
      <button
        className="w-full text-left p-6 cursor-pointer"
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <h3 className="text-base font-semibold text-slate-800">{pathway.title}</h3>
              {pathway.verified && <Badge variant="teal">✓ Verified</Badge>}
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">{pathway.description}</p>
            <div className="flex items-center gap-4 mt-3 text-xs text-slate-500">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {pathway.typicalTimeline}
              </span>
            </div>
          </div>
          {expanded ? (
            <ChevronDown className="w-5 h-5 text-slate-400 flex-shrink-0 mt-1" />
          ) : (
            <ChevronRight className="w-5 h-5 text-slate-400 flex-shrink-0 mt-1" />
          )}
        </div>
      </button>

      {expanded && (
        <div className="border-t border-slate-100 p-6 bg-slate-50">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-sm font-semibold text-slate-700 mb-3">Eligibility Requirements</h4>
              <p className="text-sm text-slate-600 leading-relaxed">{pathway.eligibility}</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-700 mb-3">Step-by-Step Process</h4>
              <ol className="space-y-2">
                {pathway.steps.map((step, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                    <span className="w-5 h-5 rounded-full bg-teal-100 text-teal-700 text-xs flex items-center justify-center flex-shrink-0 mt-0.5 font-medium">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div className="mt-6 pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Shield className="w-3.5 h-3.5" />
              Source: {pathway.officialSource}
            </div>
            <a
              href={pathway.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-600 hover:text-teal-700"
            >
              Visit Official Source <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}
    </Card>
  )
}

const categoryLabels: Record<string, { label: string; color: string; bg: string }> = {
  government: { label: 'Government', color: 'text-blue-700', bg: 'bg-blue-50' },
  unhcr: { label: 'UNHCR', color: 'text-teal-700', bg: 'bg-teal-50' },
  ngo: { label: 'NGO', color: 'text-purple-700', bg: 'bg-purple-50' },
  'legal-aid': { label: 'Legal Aid', color: 'text-emerald-700', bg: 'bg-emerald-50' },
}

export function LegalPage() {
  const [activeTab, setActiveTab] = useState<'pathways' | 'resources'>('pathways')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Work Authorization Guidance</h1>
        <p className="text-slate-500 mt-1 text-sm">
          Kenya-specific pathways for refugees seeking legal work authorization. All sources link to official government and UN resources.
        </p>
      </div>

      <DemoBanner type="legal" />

      {/* Warning banner */}
      <div className="flex items-start gap-3 p-4 rounded-lg border bg-amber-50 border-amber-200">
        <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
        <div className="text-sm text-amber-800">
          <strong>Important:</strong> Kenya's refugee policy is evolving. The{' '}
          <a href="https://www.refworld.org/docid/60dba1c74.html" target="_blank" rel="noopener noreferrer" className="underline font-medium">
            Refugee Act 2021
          </a>{' '}
          significantly expanded refugee rights to work. Always verify current requirements with{' '}
          <a href="https://www.unhcr.org/ke/" target="_blank" rel="noopener noreferrer" className="underline font-medium">
            UNHCR Kenya
          </a>{' '}
          or{' '}
          <a href="https://immigration.go.ke/" target="_blank" rel="noopener noreferrer" className="underline font-medium">
            Department of Immigration Services
          </a>.
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-slate-100 rounded-xl w-fit">
        <button
          onClick={() => setActiveTab('pathways')}
          className={`px-5 py-2 text-sm font-medium rounded-lg transition-all cursor-pointer
            ${activeTab === 'pathways' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          Work Permit Pathways
        </button>
        <button
          onClick={() => setActiveTab('resources')}
          className={`px-5 py-2 text-sm font-medium rounded-lg transition-all cursor-pointer
            ${activeTab === 'resources' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          Official Resources
        </button>
      </div>

      {activeTab === 'pathways' ? (
        <div className="space-y-4">
          {WORK_AUTH_PATHWAYS.map((p) => (
            <PathwayCard key={p.id} pathway={p} />
          ))}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {LEGAL_RESOURCES.map((resource) => {
            const cat = categoryLabels[resource.category]
            return (
              <Card key={resource.id} hover bordered>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className={`px-2.5 py-1 text-xs font-semibold rounded-full ${cat.bg} ${cat.color}`}>
                    {cat.label}
                  </div>
                  {resource.verified && (
                    <div className="flex items-center gap-1 text-xs text-teal-600">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Verified
                    </div>
                  )}
                </div>
                <h3 className="font-semibold text-slate-800 mb-2">{resource.title}</h3>
                <p className="text-sm text-slate-500 mb-4 leading-relaxed">{resource.description}</p>
                <a
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-600 hover:text-teal-700"
                >
                  Visit Resource <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
