import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import type { AdminRole, AdminUserRow } from '../lib/types'
import { isEmail } from '../lib/utils'
import { Notice } from '../components/ui'
import { useAdmin } from './auth'

const ROLE_HELP: Record<AdminRole, string> = {
  super_admin: 'Everything, including managing administrators.',
  admin: 'Registrations, export, countries and content.',
  reviewer: 'View and review registrations and messages.',
  editor: 'Countries, programmes, resources and announcements.',
}

export default function UsersAdmin() {
  const { email: me } = useAdmin()
  const [rows, setRows] = useState<AdminUserRow[]>([])
  const [email, setEmail] = useState(''); const [role, setRole] = useState<AdminRole>('reviewer')
  const [msg, setMsg] = useState(''); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false)

  const load = () => supabase!.from('admin_users').select('*').order('created_at')
    .then(({ data, error }) => { if (error) setErr(error.message); else setRows((data ?? []) as AdminUserRow[]) })
  useEffect(() => { load() }, [])

  async function invite(e: React.FormEvent) {
    e.preventDefault(); setErr(''); setMsg('')
    if (!isEmail(email)) { setErr('Enter a valid email address.'); return }
    setBusy(true)
    // The service-role key lives only inside this Edge Function, never in the browser.
    const { data, error } = await supabase!.functions.invoke('invite-admin', { body: { email, role } })
    setBusy(false)
    if (error || data?.error) { setErr(data?.error ?? error?.message ?? 'Could not invite this person.'); return }
    setMsg(data.invited ? `Invitation sent to ${email}.` : `${email} already has an account and now has the ${role.replace('_', ' ')} role.`)
    setEmail(''); load()
  }
  async function changeRole(u: AdminUserRow, r: AdminRole) {
    const { error } = await supabase!.from('admin_users').update({ role: r }).eq('email', u.email)
    if (error) setErr(error.message); else load()
  }
  async function remove(u: AdminUserRow) {
    if (!confirm(`Remove administrator access for ${u.email}?`)) return
    const { error } = await supabase!.from('admin_users').delete().eq('email', u.email)
    if (error) setErr(error.message); else load()
  }

  return (
    <div>
      <h1 className="text-3xl">Admin users</h1>
      <p className="mt-1 text-ink-soft">Control who can sign in to this area, and what they can do.</p>
      <form onSubmit={invite} className="mt-6 grid gap-4 rounded-2xl border border-line bg-white p-5 sm:grid-cols-[1fr_auto_auto] sm:items-end">
        <div><label className="label" htmlFor="ie">Email address</label><input id="ie" className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
        <div><label className="label" htmlFor="ir">Role</label><select id="ir" className="input" value={role} onChange={(e) => setRole(e.target.value as AdminRole)}>{(Object.keys(ROLE_HELP) as AdminRole[]).map((r) => <option key={r} value={r}>{r.replace('_', ' ')}</option>)}</select></div>
        <button className="btn-primary" disabled={busy}>{busy ? 'Inviting…' : 'Invite'}</button>
        <p className="text-sm text-ink-mute sm:col-span-3">{ROLE_HELP[role]}</p>
      </form>
      {msg && <div className="mt-4"><Notice tone="success">{msg}</Notice></div>}
      {err && <p role="alert" className="mt-4 font-semibold text-red-700">{err}</p>}

      <ul className="mt-6 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
        {rows.map((u) => (
          <li key={u.email} className="flex flex-wrap items-center gap-3 px-5 py-4">
            <span className="min-w-0 flex-1 break-all font-semibold text-navy-900">{u.email}{u.email === me.toLowerCase() && <span className="ml-2 text-xs text-ink-mute">(you)</span>}</span>
            <select aria-label={`Role for ${u.email}`} className="input !w-auto !py-2" value={u.role} disabled={u.email === me.toLowerCase()} onChange={(e) => changeRole(u, e.target.value as AdminRole)}>
              {(Object.keys(ROLE_HELP) as AdminRole[]).map((r) => <option key={r} value={r}>{r.replace('_', ' ')}</option>)}
            </select>
            <button className="btn-link !text-sm !text-red-700 disabled:opacity-40" disabled={u.email === me.toLowerCase()} onClick={() => remove(u)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
