import type { ChapterStatus, Representative } from '../data/countries'

export type RegType = 'member' | 'ambassador' | 'volunteer' | 'partner'
export type RegStatus = 'new' | 'in_review' | 'approved' | 'declined'
export type AdminRole = 'super_admin' | 'admin' | 'reviewer' | 'editor'

export interface Guardian { name: string; relationship: string; email: string; phone: string }

export interface RegistrationRow {
  id: string
  type: RegType
  status: RegStatus
  full_name: string
  email: string | null
  phone: string | null
  country: string | null
  admin_area: string | null
  age_range: string | null
  answers: Record<string, unknown>
  requires_guardian_verification: boolean
  guardian: Guardian | null
  guardian_verified: boolean
  consent: Record<string, boolean>
  admin_notes: string | null
  created_at: string
}

export interface CountryRow {
  slug: string
  status: ChapterStatus
  intro: string | null
  activities: string[]
  representatives: Representative[]
  published: boolean
}

export interface ResourceRow {
  id: string
  title: string
  category: string
  summary: string | null
  url: string
  source: string | null
  kind: 'resource' | 'announcement'
  published: boolean
  published_at: string | null
}

export interface ProgrammeRow {
  slug: string
  title: string
  short: string
  serves: string
  activities: string[]
  participate: string
  published: boolean
}

export interface ContactRow {
  id: string
  topic: string
  name: string
  email: string
  country: string | null
  message: string
  status: 'new' | 'handled'
  created_at: string
}

export interface AdminUserRow { email: string; role: AdminRole; created_at: string }
