import { ALL_QUESTIONS } from '../data/assessment'
import type { RegistrationRow } from '../lib/types'

const esc = (v: unknown) => {
  let s = v == null ? '' : Array.isArray(v) ? v.join('; ') : typeof v === 'object' ? JSON.stringify(v) : String(v)
  // Neutralise spreadsheet formula injection from user-supplied text
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`
  return `"${s.replace(/"/g, '""')}"`
}

export function registrationsToCsv(rows: RegistrationRow[]): string {
  const base = ['Reference', 'Submitted', 'Type', 'Status', 'Full name', 'Email', 'Phone', 'Country', 'Area', 'Age range', 'Guardian required', 'Guardian verified', 'Guardian name', 'Guardian contact', 'Consent: aggregate', 'Consent: updates', 'Consent: privacy', 'Consent: contact', 'Admin notes']
  const qCols = ALL_QUESTIONS.map((q) => `Q${q.n}. ${q.label}`)
  const extraKeys = Array.from(new Set(rows.filter((r) => r.type !== 'member').flatMap((r) => Object.keys(r.answers)))).sort()
  const header = [...base, ...qCols, ...extraKeys.map((k) => `Other: ${k}`)]
  const lines = rows.map((r) => {
    const a = r.answers as Record<string, unknown>
    const c = r.consent ?? {}
    const q = ALL_QUESTIONS.map((x) => (r.type === 'member' ? (x.n === 8 ? [a.q8_phone, a.q8_email].filter(Boolean).join(' ') : a[`q${x.n}`]) : ''))
    const extra = extraKeys.map((k) => (r.type !== 'member' ? a[k] : ''))
    return [r.id.slice(0, 8).toUpperCase(), r.created_at, r.type, r.status, r.full_name, r.email, r.phone, r.country, r.admin_area, r.age_range,
      r.requires_guardian_verification ? 'Yes' : 'No', r.requires_guardian_verification ? (r.guardian_verified ? 'Yes' : 'No') : '', r.guardian?.name, r.guardian?.email || r.guardian?.phone,
      c.aggregate ? 'Yes' : 'No', c.updates ? 'Yes' : 'No', c.privacy ? 'Yes' : 'No', c.contact ? 'Yes' : 'No', r.admin_notes, ...q, ...extra].map(esc).join(',')
  })
  return '﻿' + [header.map(esc).join(','), ...lines].join('\r\n')
}

export function download(filename: string, content: string, mime = 'text/csv;charset=utf-8') {
  const url = URL.createObjectURL(new Blob([content], { type: mime }))
  const a = document.createElement('a'); a.href = url; a.download = filename; a.click(); URL.revokeObjectURL(url)
}
