import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Clock, Inbox, ShieldAlert, Users } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { fmtDate } from '../lib/utils'
import { useAdmin } from './auth'

type Row = { id: string; type: string; status: string; country: string | null; full_name: string; created_at: string; requires_guardian_verification: boolean; guardian_verified: boolean }

const TYPE_LABEL: Record<string, string> = { member: 'Members', ambassador: 'Ambassadors', volunteer: 'Volunteers', partner: 'Partners' }
const TYPE_COLOUR: Record<string, string> = { member: 'bg-navy-800', ambassador: 'bg-leaf-600', volunteer: 'bg-leaf-400', partner: 'bg-amber-500' }

function Stat({ icon: Icon, label, value, hint, to, tone = 'navy' }: { icon: typeof Users; label: string; value: number | string; hint?: string; to?: string; tone?: 'navy' | 'leaf' | 'amber' }) {
  const ring = tone === 'leaf' ? 'bg-leaf-50 text-leaf-700' : tone === 'amber' ? 'bg-amber-50 text-amber-800' : 'bg-navy-50 text-navy-800'
  const body = (
    <div className="flex h-full items-start gap-4 rounded-2xl border border-line bg-white p-5 transition hover:border-navy-800/40 hover:shadow-soft">
      <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${ring}`}><Icon size={20} aria-hidden /></span>
      <div><p className="text-3xl font-extrabold leading-none text-navy-900">{value}</p><p className="mt-1.5 text-sm font-semibold text-ink-soft">{label}</p>{hint && <p className="mt-0.5 text-xs text-ink-mute">{hint}</p>}</div>
    </div>
  )
  return to ? <Link to={to} className="block focus-visible:outline-none">{body}</Link> : body
}

export default function Dashboard() {
  const { email } = useAdmin()
  const [rows, setRows] = useState<Row[] | null>(null)
  const [newMsgs, setNewMsgs] = useState(0)
  const [err, setErr] = useState('')

  useEffect(() => {
    let live = true
    ;(async () => {
      const r = await supabase.from('registrations').select('id,type,status,country,full_name,created_at,requires_guardian_verification,guardian_verified').order('created_at', { ascending: false }).limit(5000)
      const m = await supabase.from('contact_messages').select('id', { count: 'exact', head: true }).eq('status', 'new')
      if (!live) return
      if (r.error) setErr(r.error.message); else setRows(r.data as Row[])
      setNewMsgs(m.count ?? 0)
    })()
    return () => { live = false }
  }, [])

  const s = useMemo(() => {
    const all = rows ?? []
    const week = Date.now() - 7 * 864e5
    const byType: Record<string, number> = {}; const byCountry: Record<string, number> = {}
    for (const r of all) { byType[r.type] = (byType[r.type] ?? 0) + 1; const c = r.country || 'Not given'; byCountry[c] = (byCountry[c] ?? 0) + 1 }
    return {
      total: all.length,
      fresh: all.filter((r) => r.status === 'new').length,
      week: all.filter((r) => new Date(r.created_at).getTime() > week).length,
      guardian: all.filter((r) => r.requires_guardian_verification && !r.guardian_verified && r.status !== 'declined').length,
      byType, countries: Object.entries(byCountry).sort((a, b) => b[1] - a[1]).slice(0, 6), recent: all.slice(0, 6),
    }
  }, [rows])

  const hour = new Date().getHours()
  const hello = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'
  const maxC = Math.max(1, ...s.countries.map((c) => c[1]))

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-semibold text-leaf-700">{hello}</p>
        <h1 className="text-3xl">Overview</h1>
        <p className="mt-1 text-ink-soft">Signed in as {email}. Here is what needs attention today.</p>
      </div>
      {err && <p role="alert" className="rounded-xl bg-red-50 p-4 font-semibold text-red-800">{err}</p>}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat icon={Users} label="Total registrations" value={rows ? s.total : '…'} to="/admin/registrations" />
        <Stat icon={Inbox} label="Awaiting review" value={rows ? s.fresh : '…'} hint={rows ? `${s.week} in the last 7 days` : undefined} to="/admin/registrations" tone="leaf" />
        <Stat icon={ShieldAlert} label="Guardian check pending" value={rows ? s.guardian : '…'} hint="Under-18 registrations" to="/admin/registrations" tone="amber" />
        <Stat icon={Clock} label="New messages" value={newMsgs} to="/admin/messages" />
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <section className="rounded-2xl border border-line bg-white p-6 lg:col-span-2" aria-labelledby="by-type">
          <h2 id="by-type" className="text-lg font-bold">Who is joining</h2>
          {s.total === 0 ? <p className="mt-4 text-ink-mute">No registrations yet. They will appear here as people join.</p> : (
            <>
              <div className="mt-5 flex h-3 overflow-hidden rounded-full bg-navy-50" role="img" aria-label="Registrations by type">
                {Object.entries(s.byType).map(([t, n]) => <span key={t} className={TYPE_COLOUR[t] ?? 'bg-navy-100'} style={{ width: `${(n / s.total) * 100}%` }} />)}
              </div>
              <ul className="mt-5 space-y-2.5 text-sm">
                {Object.entries(s.byType).map(([t, n]) => (
                  <li key={t} className="flex items-center justify-between"><span className="flex items-center gap-2.5"><span className={`h-3 w-3 rounded ${TYPE_COLOUR[t] ?? 'bg-navy-100'}`} aria-hidden />{TYPE_LABEL[t] ?? t}</span><span className="font-bold">{n}</span></li>
                ))}
              </ul>
            </>
          )}
        </section>

        <section className="rounded-2xl border border-line bg-white p-6 lg:col-span-3" aria-labelledby="by-country">
          <h2 id="by-country" className="text-lg font-bold">Registrations by country</h2>
          {s.countries.length === 0 ? <p className="mt-4 text-ink-mute">Nothing to show yet.</p> : (
            <ul className="mt-5 space-y-3">
              {s.countries.map(([c, n]) => (
                <li key={c} className="grid grid-cols-[7.5rem_1fr_2rem] items-center gap-3 text-sm">
                  <span className="truncate font-semibold">{c}</span>
                  <span className="h-2.5 rounded-full bg-navy-50"><span className="block h-full rounded-full bg-leaf-600" style={{ width: `${(n / maxC) * 100}%` }} /></span>
                  <span className="text-right font-bold">{n}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <section className="rounded-2xl border border-line bg-white" aria-labelledby="recent">
        <div className="flex items-center justify-between p-6 pb-3"><h2 id="recent" className="text-lg font-bold">Latest registrations</h2><Link to="/admin/registrations" className="link-arrow text-sm">View all<ArrowRight size={16} aria-hidden /></Link></div>
        {s.recent.length === 0 ? <p className="px-6 pb-6 text-ink-mute">Nothing yet.</p> : (
          <ul className="divide-y divide-line">
            {s.recent.map((r) => (
              <li key={r.id} className="flex flex-wrap items-center justify-between gap-2 px-6 py-3.5 text-sm">
                <span><span className="font-semibold text-navy-900">{r.full_name}</span><span className="text-ink-mute"> · {TYPE_LABEL[r.type]?.slice(0, -1) ?? r.type}{r.country ? ` · ${r.country}` : ''}</span></span>
                <span className="text-ink-mute">{fmtDate(r.created_at)}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
