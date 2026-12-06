import { useCallback, useEffect, useMemo, useState } from 'react'
import { Download, X, ShieldAlert } from 'lucide-react'
import { supabase } from '../lib/supabase'
import type { RegistrationRow, RegStatus, RegType } from '../lib/types'
import { ASSESSMENT } from '../data/assessment'
import { COUNTRY_NAMES } from '../data/countries'
import { fmtDate, cx } from '../lib/utils'
import { can, useAdmin } from './auth'
import { download, registrationsToCsv } from './csv'

const TYPES: { v: RegType | 'all'; l: string }[] = [{ v: 'all', l: 'All' }, { v: 'member', l: 'Members' }, { v: 'ambassador', l: 'Ambassadors' }, { v: 'volunteer', l: 'Volunteers' }, { v: 'partner', l: 'Partners' }]
const STATUSES: RegStatus[] = ['new', 'in_review', 'approved', 'declined']
const STATUS_STYLE: Record<RegStatus, string> = { new: 'bg-navy-100 text-navy-800', in_review: 'bg-amber-100 text-amber-900', approved: 'bg-forest-100 text-forest-800', declined: 'bg-red-100 text-red-800' }

async function fetchAll(): Promise<RegistrationRow[]> {
  const out: RegistrationRow[] = []
  for (let from = 0; ; from += 1000) {
    const { data, error } = await supabase!.from('registrations').select('*').order('created_at', { ascending: false }).range(from, from + 999)
    if (error) throw error
    out.push(...((data ?? []) as RegistrationRow[]))
    if (!data || data.length < 1000) break
  }
  return out
}

export default function Registrations() {
  const { role } = useAdmin()
  const [rows, setRows] = useState<RegistrationRow[]>([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState('')
  const [type, setType] = useState<RegType | 'all'>('all')
  const [status, setStatus] = useState('all')
  const [country, setCountry] = useState('all')
  const [q, setQ] = useState('')
  const [open, setOpen] = useState<RegistrationRow | null>(null)

  const load = useCallback(async () => {
    setLoading(true); setErr('')
    try { setRows(await fetchAll()) } catch (e: any) { setErr(e.message ?? 'Could not load registrations') }
    setLoading(false)
  }, [])
  useEffect(() => { load() }, [load])

  const shown = useMemo(() => rows.filter((r) =>
    (type === 'all' || r.type === type) && (status === 'all' || r.status === status) && (country === 'all' || r.country === country) &&
    (!q.trim() || `${r.full_name} ${r.email ?? ''} ${r.phone ?? ''} ${r.admin_area ?? ''}`.toLowerCase().includes(q.trim().toLowerCase()))), [rows, type, status, country, q])

  const counts = useMemo(() => ({ new: rows.filter((r) => r.status === 'new').length, pending: rows.filter((r) => r.requires_guardian_verification && !r.guardian_verified && r.status !== 'declined').length }), [rows])

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><h1 className="text-3xl">Registrations</h1>
          <p className="mt-1 text-ink-soft">{rows.length} total · {counts.new} new{counts.pending ? ` · ${counts.pending} awaiting guardian verification` : ''}</p></div>
        {can.export(role) && (
          <button className="btn-secondary !py-2.5" disabled={!shown.length} onClick={() => download(`faa-registrations-${new Date().toISOString().slice(0, 10)}.csv`, registrationsToCsv(shown))}>
            <Download size={17} aria-hidden />Export {shown.length} to CSV
          </button>
        )}
      </div>

      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Registration type">
        {TYPES.map((t) => <button key={t.v} onClick={() => setType(t.v)} aria-pressed={type === t.v}
          className={cx('rounded-full border px-4 py-2 text-sm font-semibold', type === t.v ? 'border-navy-900 bg-navy-900 text-white' : 'border-line bg-white')}>{t.l}</button>)}
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <input className="input" type="search" placeholder="Search name, email, phone, area" aria-label="Search" value={q} onChange={(e) => setQ(e.target.value)} />
        <select className="input" aria-label="Status" value={status} onChange={(e) => setStatus(e.target.value)}><option value="all">All statuses</option>{STATUSES.map((s) => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}</select>
        <select className="input" aria-label="Country" value={country} onChange={(e) => setCountry(e.target.value)}><option value="all">All countries</option>{[...COUNTRY_NAMES, 'Other (not listed)'].map((c) => <option key={c}>{c}</option>)}</select>
      </div>

      {err && <p role="alert" className="mt-4 font-semibold text-red-700">{err}</p>}
      <div className="mt-5 overflow-x-auto rounded-2xl border border-line bg-white">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-line bg-navy-50 text-xs uppercase tracking-wider text-ink-mute">
            <tr><th className="px-4 py-3">Name</th><th className="px-4 py-3">Type</th><th className="px-4 py-3">Country / area</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Submitted</th></tr>
          </thead>
          <tbody className="divide-y divide-line">
            {loading ? <tr><td colSpan={5} className="px-4 py-8 text-center text-ink-mute">Loading…</td></tr>
              : shown.length === 0 ? <tr><td colSpan={5} className="px-4 py-8 text-center text-ink-mute">No registrations match.</td></tr>
              : shown.map((r) => (
                <tr key={r.id} className="cursor-pointer hover:bg-forest-50/50" onClick={() => setOpen(r)} tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && setOpen(r)}>
                  <td className="px-4 py-3 font-semibold text-navy-900">{r.full_name}{r.requires_guardian_verification && !r.guardian_verified && <ShieldAlert size={14} className="ml-1.5 inline text-amber-600" aria-label="Awaiting guardian verification" />}</td>
                  <td className="px-4 py-3 capitalize">{r.type}</td>
                  <td className="px-4 py-3">{[r.country, r.admin_area].filter(Boolean).join(' · ')}</td>
                  <td className="px-4 py-3"><span className={cx('rounded-full px-2.5 py-1 text-xs font-bold capitalize', STATUS_STYLE[r.status])}>{r.status.replace('_', ' ')}</span></td>
                  <td className="px-4 py-3 text-ink-mute">{fmtDate(r.created_at)}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
      {open && <Detail row={open} onClose={() => setOpen(null)} onSaved={(r) => { setRows((all) => all.map((x) => (x.id === r.id ? r : x))); setOpen(r) }} />}
    </div>
  )
}

function Detail({ row, onClose, onSaved }: { row: RegistrationRow; onClose: () => void; onSaved: (r: RegistrationRow) => void }) {
  const [status, setStatus] = useState<RegStatus>(row.status)
  const [verified, setVerified] = useState(row.guardian_verified)
  const [notes, setNotes] = useState(row.admin_notes ?? '')
  const [busy, setBusy] = useState(false); const [msg, setMsg] = useState('')
  const blocked = row.requires_guardian_verification && !verified && status === 'approved'

  async function save() {
    if (blocked) { setMsg('Verify the guardian’s consent before approving a registration for someone under 18.'); return }
    setBusy(true); setMsg('')
    const { data, error } = await supabase!.from('registrations').update({ status, guardian_verified: verified, admin_notes: notes || null }).eq('id', row.id).select().single()
    setBusy(false)
    if (error) setMsg(error.message); else { setMsg('Saved.'); onSaved(data as RegistrationRow) }
  }

  const a = row.answers as Record<string, any>
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-navy-950/50" role="dialog" aria-modal="true" aria-label={`Registration for ${row.full_name}`} onClick={onClose}>
      <div className="h-full w-full max-w-xl overflow-y-auto bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-3">
          <div><p className="text-xs font-bold uppercase tracking-wider text-forest-700">{row.type} · Ref {row.id.slice(0, 8).toUpperCase()}</p><h2 className="mt-1 text-2xl">{row.full_name}</h2></div>
          <button onClick={onClose} aria-label="Close" className="rounded-full p-2 hover:bg-navy-50"><X /></button>
        </div>
        <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-sm">
          {[['Email', row.email], ['Phone', row.phone], ['Country', row.country], ['Area', row.admin_area], ['Age range', row.age_range], ['Submitted', fmtDate(row.created_at)]].map(([k, v]) => v ? <div key={k as string} className="contents"><dt className="text-ink-mute">{k}</dt><dd className="font-semibold">{v}</dd></div> : null)}
        </dl>

        {row.requires_guardian_verification && (
          <div className="mt-5 rounded-xl border-2 border-amber-300 bg-amber-50 p-4 text-sm">
            <p className="flex items-center gap-2 font-bold text-amber-950"><ShieldAlert size={16} aria-hidden />Under 18: guardian verification needed</p>
            <p className="mt-1">{row.guardian?.name} ({row.guardian?.relationship}) · {[row.guardian?.email, row.guardian?.phone].filter(Boolean).join(' · ')}</p>
            <label className="mt-3 flex items-center gap-2 font-semibold"><input type="checkbox" className="h-5 w-5 accent-[#0B5A2A]" checked={verified} onChange={(e) => setVerified(e.target.checked)} />I have contacted the guardian and verified consent</label>
          </div>
        )}

        <h3 className="mt-6 text-lg">{row.type === 'member' ? 'Needs assessment' : 'Application details'}</h3>
        {row.type === 'member' ? (
          <div className="mt-2 space-y-4">
            {ASSESSMENT.map((s, i) => (
              <section key={s.id}><h4 className="text-sm font-bold text-forest-700">{i + 1}. {s.title}</h4>
                <dl className="mt-1 divide-y divide-line text-sm">
                  {s.questions.map((q) => { const k = `q${q.n}`; const v = q.n === 8 ? [a.q8_phone, a.q8_email].filter(Boolean).join(' · ') : Array.isArray(a[k]) ? a[k].join(', ') : a[k]
                    return <div key={q.n} className="py-2"><dt className="text-ink-mute">{q.n}. {q.label}</dt><dd className="font-semibold break-words">{v || '—'}</dd></div> })}
                </dl></section>
            ))}
          </div>
        ) : (
          <dl className="mt-2 divide-y divide-line text-sm">
            {Object.entries(a).map(([k, v]) => <div key={k} className="py-2"><dt className="text-ink-mute capitalize">{k.replace(/([A-Z])/g, ' $1')}</dt><dd className="font-semibold break-words">{Array.isArray(v) ? v.join(', ') : String(v)}</dd></div>)}
          </dl>
        )}
        <p className="mt-4 text-xs text-ink-mute">Consent: {Object.entries(row.consent).map(([k, v]) => `${k}: ${v ? 'yes' : 'no'}`).join(' · ')}</p>

        <div className="mt-6 space-y-3 border-t border-line pt-5">
          <label className="label" htmlFor="st">Status</label>
          <select id="st" className="input" value={status} onChange={(e) => setStatus(e.target.value as RegStatus)}>{STATUSES.map((s) => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}</select>
          <label className="label" htmlFor="nt">Internal notes</label>
          <textarea id="nt" className="input" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} />
          {msg && <p role="status" className={cx('text-sm font-semibold', msg === 'Saved.' ? 'text-forest-700' : 'text-red-700')}>{msg}</p>}
          <button className="btn-primary" onClick={save} disabled={busy}>{busy ? 'Saving…' : 'Save changes'}</button>
        </div>
      </div>
    </div>
  )
}
