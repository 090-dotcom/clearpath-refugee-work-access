// Core shared types for ClearPath

export type UserRole = 'refugee' | 'employer'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  createdAt: string
  profile?: RefugeeProfile | EmployerProfile
}

export interface RefugeeProfile {
  userId: string
  fullName: string
  nationality: string
  languages: string[]
  location: string
  profession: string
  skills: string[]
  yearsExperience: number
  educationLevel: string
  workAuthorizationStatus: 'none' | 'in_progress' | 'pending' | 'authorized'
  readinessScore: number
}

export interface EmployerProfile {
  companyName: string
  industry: string
  size: string
  location: string
  complianceScore: number
  inclusiveHiringStage: 'exploring' | 'onboarding' | 'hiring' | 'partner'
}

// Readiness tracking
export interface TaskItem {
  id: string
  title: string
  description: string
  category: string
  status: 'not_started' | 'in_progress' | 'completed'
  priority: 'low' | 'medium' | 'high'
  dueDate?: string
  createdAt: string
  updatedAt: string
}

export interface ChecklistItem {
  id: string
  label: string
  description: string
  completed: boolean
  source?: string
  sourceUrl?: string
}

export interface WorkAuthPathway {
  id: string
  title: string
  description: string
  eligibility: string
  steps: string[]
  officialSource: string
  officialUrl: string
  typicalTimeline: string
  verified: boolean
}

export interface DocumentCategory {
  id: string
  name: string
  description: string
  items: ChecklistItem[]
}

export interface LegalResource {
  id: string
  title: string
  description: string
  url: string
  category: 'government' | 'unhcr' | 'ngo' | 'legal-aid'
  verified: boolean
}

export interface Opportunity {
  id: string
  title: string
  type: 'job' | 'fellowship' | 'mentorship' | 'training'
  organization: string
  location: string
  remote: boolean
  description: string
  skills: string[]
  sector: string
  postedAt: string
  deadline?: string
  demo: boolean
  matchScore?: number
}

export interface FinancialServiceProvider {
  id: string
  name: string
  type: 'bank' | 'mobile-money' | 'microfinance' | 'ngo'
  description: string
  documentation: string[]
  url: string
  refugeeFriendly: boolean
  verified: boolean
}

export interface SavedOpportunity {
  id: string
  userId: string
  opportunityId: string
  savedAt: string
}

export interface ApplicationRecord {
  id: string
  userId: string
  opportunityId: string
  status: 'submitted' | 'viewed' | 'interview' | 'rejected' | 'offered'
  appliedAt: string
}
