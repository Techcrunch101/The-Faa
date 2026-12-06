import { isConfigured, supabase } from './supabase'

export type RegistrationType = 'member' | 'ambassador' | 'volunteer' | 'partner'

/** Shape produced by the forms. It is mapped onto the `registrations` table in submitRegistration(). */
export interface RegistrationInput {
  type: RegistrationType
  full_name: string
  email?: string
  phone?: string
  country?: string
  admin_area?: string
  age_range?: string
  organisation?: string
  is_minor?: boolean
  guardian_name?: string
  guardian_relationship?: string
  guardian_email?: string
  guardian_phone?: string
  guardian_consent?: boolean
  consent_aggregate?: boolean
  consent_updates?: boolean
  consent_privacy: boolean
  consent_contact: boolean
  answers: Record<string, unknown>
}

export interface SubmitResult {
  ok: boolean
  demo?: boolean
  error?: string
}

/**
 * Public submissions are insert-only. Row Level Security has no public SELECT policy,
 * and the database itself rejects a minor's record that lacks guardian details and consent.
 */
export async function submitRegistration(input: RegistrationInput): Promise<SubmitResult> {
  const isMinor = Boolean(input.is_minor)
  const row = {
    id: crypto.randomUUID(),
    type: input.type,
    full_name: input.full_name,
    email: input.email ?? null,
    phone: input.phone ?? null,
    country: input.country ?? null,
    admin_area: input.admin_area ?? null,
    age_range: input.age_range ?? null,
    answers: input.organisation ? { ...input.answers, organisation: input.organisation } : input.answers,
    requires_guardian_verification: isMinor,
    guardian: isMinor
      ? { name: input.guardian_name ?? '', relationship: input.guardian_relationship ?? '', email: input.guardian_email ?? '', phone: input.guardian_phone ?? '' }
      : null,
    consent: {
      privacy: input.consent_privacy,
      aggregate: Boolean(input.consent_aggregate),
      updates: Boolean(input.consent_updates),
      contact: input.consent_contact,
      ...(isMinor ? { guardian_consent: Boolean(input.guardian_consent) } : {}),
    },
  }
  if (!isConfigured) {
    console.info('[FAA demo mode] Supabase is not configured. Submission was NOT saved:', row)
    return { ok: true, demo: true }
  }
  const { error } = await supabase.from('registrations').insert(row)
  if (error) return { ok: false, error: friendlyError(error.message) }
  return { ok: true }
}

export interface ContactInput {
  name: string
  email: string
  topic: string
  country?: string
  message: string
}

const TOPIC_CODE: Record<string, 'general' | 'partnership' | 'country'> = {
  'General enquiries': 'general',
  'Partnership enquiries': 'partnership',
  'Country network enquiries': 'country',
}

export async function submitContact(input: ContactInput): Promise<SubmitResult> {
  const row = {
    id: crypto.randomUUID(), topic: TOPIC_CODE[input.topic] ?? 'general', name: input.name, email: input.email,
    country: input.country ?? null, message: input.message,
  }
  if (!isConfigured) {
    console.info('[FAA demo mode] Supabase is not configured. Message was NOT saved:', row)
    return { ok: true, demo: true }
  }
  const { error } = await supabase.from('contact_messages').insert(row)
  if (error) return { ok: false, error: friendlyError(error.message) }
  return { ok: true }
}

function friendlyError(msg: string) {
  if (/network|fetch/i.test(msg)) return 'We could not reach the server. Please check your internet connection and try again.'
  return 'Something went wrong while sending your details. Please try again, or contact us if it keeps happening.'
}

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())
export const isPhone = (v: string) => {
  const digits = v.replace(/\D/g, '')
  return /^[+\d][\d\s().-]*$/.test(v.trim()) && digits.length >= 7 && digits.length <= 15
}
