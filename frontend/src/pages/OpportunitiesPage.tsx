import { useMemo, useState } from 'react'
import { Search, MapPin, Briefcase, GraduationCap, Users, Wrench, Calendar, Bookmark, BookmarkCheck, Sparkles, Filter, X } from 'lucide-react'
import { DEMO_OPPORTUNITIES, DEMO_REFUGEE_PROFILE } from '../data/demoData'
import type { Opportunity } from '../types'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { DemoBanner } from '../components/ui/DemoBanner'
import { Button } from '../components/ui/Button'
import { ProgressBar } from '../components/ui/ProgressBar'

const typeConfig = {
  job: { icon: Briefcase, label: 'Job', color: 'bg-blue-50 text-blue-600' },
  fellowship: { icon: GraduationCap, label: 'Fellowship', color: 'bg-purple-50 text-purple-600' },
  mentorship: { icon: Users, label: 'Mentorship', color: 'bg-teal-50 text-teal-600' },
  training: { icon: Wrench, label: 'Training', color: 'bg-amber-50 text-amber-600' },
}

function calculateMatch(opportunity: Opportunity, profile: typeof DEMO_REFUGEE_PROFILE): number {
  const skillMatches = opportunity.skills.filter((skill) =>
    profile.skills.some(
      (ps) => ps.toLowerCase().includes(skill.toLowerCase()) || skill.toLowerCase().includes(ps.toLowerCase())
    )
  ).length
  const totalSkills = opportunity.skills.length
  const skillScore = totalSkills === 0 ? 0 : skillMatches / totalSkills

  const languageMatch = opportunity.description.toLowerCase().includes('english') ? 0.1 : 0
  const remoteBonus = opportunity.remote ? 0.1 : 0
  const experienceBonus = DEMO_REFUGEE_PROFILE.yearsExperience >= 2 ? 0.1 : 0

  return Math.min(95, Math.round((skillScore * 0.7 + languageMatch + remoteBonus + experienceBonus) * 100))
}

export function OpportunitiesPage() {
  const [query, setQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState<string[]>([])
  const [sectorFilter, setSectorFilter] = useState<string[]>([])
  const [showFilters, setShowFilters] = useState(false)
  const [saved, setSaved] = useLocalStorage<string[]>('clearpath_saved_opportunities', [])
  const [applied, setApplied] = useLocalStorage<string[]>('clearpath_applied_opportunities', [])

  const sectors = useMemo(() => [...new Set(DEMO_OPPORTUNITIES.map((o) => o.sector))], [])

  const withMatches = useMemo(
    () => DEMO_OPPORTUNITIES.map((o) => ({ ...o, matchScore: calculateMatch(o, DEMO_REFUGEE_PROFILE) })),
    []
  )

  const filtered = useMemo(() => {
    return withMatches
      .filter((o) => {
        const q = query.toLowerCase()
        const matchesQuery =
          !q ||
          o.title.toLowerCase().includes(q) ||
          o.organization.toLowerCase().includes(q) ||
          o.description.toLowerCase().includes(q) ||
          o.skills.some((s) => s.toLowerCase().includes(q))
        const matchesType = typeFilter.length === 0 || typeFilter.includes(o.type)
        const matchesSector = sectorFilter.length === 0 || sectorFilter.includes(o.sector)
        return matchesQuery && matchesType && matchesSector
      })
      .sort((a, b) => (b.matchScore ?? 0) - (a.matchScore ?? 0))
  }, [query, typeFilter, sectorFilter, withMatches])

  const toggleArrayValue = (arr: string[], v: string) =>
    arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]

  const toggleSaved = (id: string) =>
    setSaved((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))

  const applyTo = (id: string) =>
    setApplied((prev) => (prev.includes(id) ? prev : [...prev, id]))

  const hasActiveFilters = typeFilter.length > 0 || sectorFilter.length > 0

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Opportunities</h1>
        <p className="text-slate-500 mt-1 text-sm">
          Jobs, fellowships, training and mentorship matched to your skills profile.
        </p>
      </div>

      <DemoBanner message="All opportunities shown are sample data created for demonstration. They represent typical opportunities available through UNHCR partners, Ajira Digital and similar programs — they are not live listings." />

      {/* Search & filter bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, organization, or skill…"
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500"
          />
        </div>
        <Button
          variant={showFilters || hasActiveFilters ? 'teal' : 'outline'}
          onClick={() => setShowFilters(!showFilters)}
          leftIcon={<Filter className="w-4 h-4" />}
        >
          Filters {hasActiveFilters && `(${typeFilter.length + sectorFilter.length})`}
        </Button>
      </div>

      {/* Filter panel */}
      {showFilters && (
        <Card padding="sm" bordered>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Type</div>
              <div className="flex flex-wrap gap-2">
                {Object.entries(typeConfig).map(([type, { label }]) => (
                  <button
                    key={type}
                    onClick={() => setTypeFilter((prev) => toggleArrayValue(prev, type))}
                    className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-all cursor-pointer
                      ${typeFilter.includes(type)
                        ? 'bg-teal-600 text-white border-teal-600'
                        : 'bg-white text-slate-600 border-slate-300 hover:border-teal-400'}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Sector</div>
              <div className="flex flex-wrap gap-2">
                {sectors.map((sector) => (
                  <button
                    key={sector}
                    onClick={() => setSectorFilter((prev) => toggleArrayValue(prev, sector))}
                    className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-all cursor-pointer
                      ${sectorFilter.includes(sector)
                        ? 'bg-[#1e3a5f] text-white border-[#1e3a5f]'
                        : 'bg-white text-slate-600 border-slate-300 hover:border-teal-400'}`}
                  >
                    {sector}
                  </button>
                ))}
              </div>
            </div>
          </div>
          {hasActiveFilters && (
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs text-slate-500">{filtered.length} results</span>
              <button
                onClick={() => { setTypeFilter([]); setSectorFilter([]) }}
                className="text-xs text-teal-600 font-medium hover:underline cursor-pointer flex items-center gap-1"
              >
                <X className="w-3 h-3" /> Clear filters
              </button>
            </div>
          )}
        </Card>
      )}

      {/* Results */}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((opp) => {
          const config = typeConfig[opp.type]
          const Icon = config.icon
          const isSaved = saved.includes(opp.id)
          const isApplied = applied.includes(opp.id)
          return (
            <Card key={opp.id} hover bordered className="flex flex-col">
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl ${config.color} flex items-center justify-center`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex items-center gap-2">
                  {opp.matchScore !== undefined && opp.matchScore >= 50 && (
                    <Badge variant="teal">
                      <Sparkles className="w-3 h-3" /> {opp.matchScore}% match
                    </Badge>
                  )}
                  <button
                    onClick={() => toggleSaved(opp.id)}
                    className={`p-1.5 rounded-lg transition-all cursor-pointer
                      ${isSaved ? 'text-amber-500 bg-amber-50' : 'text-slate-300 hover:text-amber-400 hover:bg-slate-50'}`}
                    aria-label={isSaved ? 'Remove from saved' : 'Save opportunity'}
                  >
                    {isSaved ? <BookmarkCheck className="w-5 h-5" /> : <Bookmark className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Title & org */}
              <h3 className="font-semibold text-slate-800 leading-snug">{opp.title}</h3>
              <div className="text-sm text-teal-600 font-medium mt-0.5">{opp.organization}</div>

              {/* Meta */}
              <div className="flex flex-wrap items-center gap-3 mt-3 text-xs text-slate-500">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" /> {opp.location}
                </span>
                {opp.remote && <Badge variant="info">Remote</Badge>}
                <Badge>{config.label}</Badge>
              </div>

              {/* Description */}
              <p className="text-sm text-slate-600 mt-3 leading-relaxed flex-1">{opp.description}</p>

              {/* Skills */}
              <div className="flex flex-wrap gap-1.5 mt-3">
                {opp.skills.map((skill) => {
                  const isMatch = DEMO_REFUGEE_PROFILE.skills.some(
                    (ps) => ps.toLowerCase().includes(skill.toLowerCase()) || skill.toLowerCase().includes(ps.toLowerCase())
                  )
                  return (
                    <span
                      key={skill}
                      className={`px-2 py-0.5 text-xs rounded-full font-medium
                        ${isMatch ? 'bg-teal-100 text-teal-700' : 'bg-slate-100 text-slate-500'}`}
                    >
                      {skill}
                    </span>
                  )
                })}
              </div>

              {/* Match bar */}
              {opp.matchScore !== undefined && (
                <div className="mt-4">
                  <ProgressBar value={opp.matchScore} color="teal" size="sm" />
                  <div className="text-xs text-slate-400 mt-1">Skills match</div>
                </div>
              )}

              {/* Footer */}
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
                <div className="text-xs text-slate-400 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {opp.deadline
                    ? `Deadline ${new Date(opp.deadline).toLocaleDateString('en-KE', { day: 'numeric', month: 'short' })}`
                    : 'Rolling'}
                </div>
                <Button
                  variant={isApplied ? 'secondary' : 'teal'}
                  size="sm"
                  disabled={isApplied}
                  onClick={() => applyTo(opp.id)}
                >
                  {isApplied ? 'Applied ✓' : 'Apply (Demo)'}
                </Button>
              </div>
            </Card>
          )
        })}
      </div>

      {filtered.length === 0 && (
        <Card className="text-center py-12">
          <Search className="w-10 h-10 mx-auto text-slate-300 mb-3" />
          <p className="text-slate-500">No opportunities match your search.</p>
          <button
            onClick={() => { setQuery(''); setTypeFilter([]); setSectorFilter([]) }}
            className="text-teal-600 text-sm font-medium mt-2 hover:underline cursor-pointer"
          >
            Clear all filters
          </button>
        </Card>
      )}
    </div>
  )
}
