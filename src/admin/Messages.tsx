import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import type { ContactRow } from '../lib/types'
import { fmtDate, cx } from '../lib/utils'

const TOPIC: Record<string, string> = { general: 'General', partnership: 'Partnership', country: 'Country network' }

export default function Messages() {
  const [rows, setRows] = useState<ContactRow[]>([]); const [err, setErr] = useState(''); const [loading, setLoading] = useState(true)
  useEffect(() => {
    supabase!.from('contact_messages').select('*').order('created_at', { ascending: false }).limit(500)
      .then(({ data, error }) => { if (error) setErr(error.message); else setRows((data ?? []) as ContactRow[]); setLoading(false) })
  }, [])
  async function toggle(r: ContactRow) {
    const status = r.status === 'new' ? 'handled' : 'new'
    const { error } = await supabase!.from('contact_messages').update({ status }).eq('id', r.id)
    if (error) setErr(error.message); else setRows((all) => all.map((x) => (x.id === r.id ? { ...x, status } : x)))
  }
  return (
    <div>
      <h1 className="text-3xl">Messages</h1>
      <p className="mt-1 text-ink-soft">Enquiries from the contact form.</p>
      {err && <p role="alert" className="mt-3 font-semibold text-red-700">{err}</p>}
      <ul className="mt-6 space-y-3">
        {loading ? <li className="text-ink-mute">Loading…</li> : rows.length === 0 ? <li className="text-ink-mute">No messages yet.</li> : rows.map((r) => (
          <li key={r.id} className={cx('rounded-2xl border bg-white p-5', r.status === 'new' ? 'border-forest-600/40' : 'border-line opacity-75')}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-bold text-navy-900">{r.name} <span className="font-normal text-ink-mute">· <a className="underline" href={`mailto:${r.email}`}>{r.email}</a></span></p>
              <p className="text-xs font-bold uppercase tracking-wider text-forest-700">{TOPIC[r.topic] ?? r.topic}{r.country ? ` · ${r.country}` : ''} · {fmtDate(r.created_at)}</p>
            </div>
            <p className="mt-2 whitespace-pre-wrap break-words">{r.message}</p>
            <button className="btn-link mt-3 !text-sm" onClick={() => toggle(r)}>{r.status === 'new' ? 'Mark as handled' : 'Mark as new'}</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
