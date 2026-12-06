import { useEffect, useState, type FormEvent } from 'react'
import { Link, NavLink, Navigate, Route, Routes } from 'react-router-dom'
import type { Session } from '@supabase/supabase-js'
import { ClipboardList, FileText, LayoutDashboard, Globe2, LogOut, Mail, Menu, UserCog, X, BookOpen } from 'lucide-react'
import { isConfigured, supabase } from '../lib/supabase'
import { isEmail } from '../lib/utils'
import type { AdminRole } from '../lib/types'
import { AdminContext, can, ROLE_LABEL } from './auth'
import Dashboard from './Dashboard'
import Registrations from './Registrations'
import Messages from './Messages'
import { CountriesAdmin, ProgrammesAdmin } from './ContentAdmin'
import ResourcesAdmin from './ResourcesAdmin'
import UsersAdmin from './UsersAdmin'

function Centered({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-2">
      <div className="hidden flex-col justify-between bg-navy-900 p-12 text-white lg:flex">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white"><img src="/faa-mark.png" alt="" className="h-9 w-9 object-contain" /></span>
        <div><p className="text-4xl font-extrabold leading-tight">Educate.<br /><span className="text-leaf-400">Empower.</span><br />Thrive.</p><p className="mt-5 max-w-sm text-white/75">Review registrations, answer messages and keep country, programme and resource pages up to date.</p></div>
        <p className="text-sm text-white/50">One movement. Many champions. One shared mission.</p>
      </div>
      <div className="flex items-center justify-center bg-navy-50 px-5 py-10">
        <div className="w-full max-w-md rounded-3xl border border-line bg-white p-8 shadow-soft">
          <img src="/faa-logo.png" alt="Financial Awareness Associates" className="mx-auto mb-6 h-14 w-auto lg:hidden" />
          {children}
        </div>
      </div>
    </div>
  )
}

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const [info, setInfo] = useState('')

  async function signIn(e: FormEvent) {
    e.preventDefault(); setErr(''); setInfo('')
    if (!isEmail(email) || !password) { setErr('Enter your email address and password.'); return }
    setBusy(true)
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
    setBusy(false)
    if (error) setErr('Those details did not match. Please try again.') // deliberately vague
  }
  async function forgot() {
    setErr(''); setInfo('')
    if (!isEmail(email)) { setErr('Enter your email address first, then choose “Forgot your password?”.'); return }
    await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${window.location.origin}/admin` })
    setInfo('If that address belongs to an administrator, a reset link is on its way.')
  }

  return (
    <Centered>
      <h1 className="text-center text-2xl font-extrabold">Administrator sign in</h1>
      <p className="mt-1 text-center text-sm text-ink-mute">For authorised FAA, TFAF and CFLE Africa staff only.</p>
      <form onSubmit={signIn} className="mt-6 space-y-4" noValidate>
        <div><label className="label" htmlFor="a-email">Email address</label><input id="a-email" className="input" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
        <div><label className="label" htmlFor="a-pass">Password</label><input id="a-pass" className="input" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} /></div>
        {err && <p role="alert" className="text-sm font-semibold text-red-700">{err}</p>}
        {info && <p role="status" className="text-sm font-semibold text-leaf-700">{info}</p>}
        <button className="btn-primary w-full" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
        <button type="button" onClick={forgot} className="btn-link w-full justify-center text-sm">Forgot your password?</button>
      </form>
      <p className="mt-6 text-center text-sm"><Link className="text-ink-mute underline" to="/">Back to the public website</Link></p>
    </Centered>
  )
}

/** Shown after following an invitation or password-reset link. */
function SetPassword({ onDone }: { onDone: () => void }) {
  const [pw, setPw] = useState('')
  const [pw2, setPw2] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  async function save(e: FormEvent) {
    e.preventDefault(); setErr('')
    if (pw.length < 12) { setErr('Use at least 12 characters.'); return }
    if (pw !== pw2) { setErr('The two passwords do not match.'); return }
    setBusy(true)
    const { error } = await supabase.auth.updateUser({ password: pw })
    setBusy(false)
    if (error) setErr(error.message); else { window.history.replaceState(null, '', '/admin'); onDone() }
  }
  return (
    <Centered>
      <h1 className="text-center text-2xl font-extrabold">Choose your password</h1>
      <form onSubmit={save} className="mt-6 space-y-4" noValidate>
        <div><label className="label" htmlFor="p1">New password</label><input id="p1" className="input" type="password" autoComplete="new-password" value={pw} onChange={(e) => setPw(e.target.value)} /><span className="hint mt-1">At least 12 characters.</span></div>
        <div><label className="label" htmlFor="p2">Repeat password</label><input id="p2" className="input" type="password" autoComplete="new-password" value={pw2} onChange={(e) => setPw2(e.target.value)} /></div>
        {err && <p role="alert" className="text-sm font-semibold text-red-700">{err}</p>}
        <button className="btn-primary w-full" disabled={busy}>{busy ? 'Saving…' : 'Save password'}</button>
      </form>
    </Centered>
  )
}

const NAV = [
  { to: '/admin', end: true, label: 'Overview', icon: LayoutDashboard, ok: can.registrations },
  { to: '/admin/registrations', label: 'Registrations', icon: ClipboardList, ok: can.registrations },
  { to: '/admin/messages', label: 'Messages', icon: Mail, ok: can.registrations },
  { to: '/admin/countries', label: 'Countries', icon: Globe2, ok: can.content },
  { to: '/admin/programmes', label: 'Programmes', icon: BookOpen, ok: can.content },
  { to: '/admin/resources', label: 'Resources and news', icon: FileText, ok: can.content },
  { to: '/admin/users', label: 'Admin users', icon: UserCog, ok: can.users },
]

function Shell({ role, email }: { role: AdminRole; email: string }) {
  const [open, setOpen] = useState(false)
  const items = NAV.filter((n) => n.ok(role))
  const home = can.registrations(role) ? <Dashboard /> : <Navigate to="/admin/countries" replace />
  const guard = (ok: boolean, el: React.ReactNode) => (ok ? el : <p className="rounded-2xl bg-amber-50 p-6 text-amber-900">Your role does not have access to this page.</p>)

  const links = (
    <nav aria-label="Admin" className="space-y-1">
      {items.map((n) => (
        <NavLink key={n.to} to={n.to} end={n.end} onClick={() => setOpen(false)}
          className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3.5 py-3 font-semibold transition ${isActive ? 'bg-white/15 text-white' : 'text-white/75 hover:bg-white/10 hover:text-white'}`}>
          <n.icon size={19} aria-hidden />{n.label}
        </NavLink>
      ))}
    </nav>
  )
  const footer = (
    <div className="border-t border-white/10 pt-4 text-sm text-white/70">
      <p className="break-all font-semibold text-white">{email}</p>
      <p>{ROLE_LABEL[role]}</p>
      <button onClick={() => supabase.auth.signOut()} className="mt-3 inline-flex items-center gap-2 font-semibold text-white hover:text-leaf-400"><LogOut size={16} aria-hidden />Sign out</button>
      <p className="mt-3"><Link className="underline" to="/">View public site</Link></p>
    </div>
  )

  return (
    <div className="min-h-screen bg-navy-50 lg:flex">
      <aside className="hidden w-64 shrink-0 flex-col justify-between bg-navy-900 p-5 lg:flex">
        <div><div className="mb-7 flex items-center gap-3 px-2"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-white"><img src="/faa-mark.png" alt="" className="h-7 w-7 object-contain" /></span><div><p className="text-base font-extrabold leading-tight text-white">FAA Admin</p><p className="text-xs text-white/60">Financial Awareness Associates</p></div></div>{links}</div>{footer}
      </aside>
      <header className="flex items-center justify-between bg-navy-900 px-5 py-3 text-white lg:hidden">
        <p className="font-extrabold">FAA Admin</p>
        <button className="rounded-lg p-2" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((o) => !o)}>{open ? <X /> : <Menu />}</button>
      </header>
      {open && <div className="space-y-6 bg-navy-900 px-5 pb-6 lg:hidden">{links}{footer}</div>}
      <main className="min-w-0 flex-1 p-5 sm:p-8">
        <Routes>
          <Route index element={guard(true, home)} />
          <Route path="registrations" element={guard(can.registrations(role), <Registrations />)} />
          <Route path="messages" element={guard(can.registrations(role), <Messages />)} />
          <Route path="countries" element={guard(can.content(role), <CountriesAdmin />)} />
          <Route path="programmes" element={guard(can.content(role), <ProgrammesAdmin />)} />
          <Route path="resources" element={guard(can.content(role), <ResourcesAdmin />)} />
          <Route path="users" element={guard(can.users(role), <UsersAdmin />)} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Routes>
      </main>
    </div>
  )
}

export default function AdminApp() {
  const [session, setSession] = useState<Session | null | undefined>(undefined)
  const [role, setRole] = useState<AdminRole | null | undefined>(undefined)
  const [needPassword, setNeedPassword] = useState(() => /type=(invite|recovery)/.test(window.location.hash))

  useEffect(() => {
    document.title = 'Admin | Financial Awareness Associates'
    const meta = document.createElement('meta'); meta.name = 'robots'; meta.content = 'noindex,nofollow'; document.head.appendChild(meta)
    return () => { meta.remove() }
  }, [])

  useEffect(() => {
    if (!isConfigured) return
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    const { data: sub } = supabase.auth.onAuthStateChange((event, s) => {
      setSession(s)
      if (event === 'PASSWORD_RECOVERY') setNeedPassword(true)
    })
    return () => sub.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (!session) { setRole(session === null ? null : undefined); return }
    setRole(undefined)
    supabase.rpc('current_admin_role').then(({ data }) => setRole((data as AdminRole | null) ?? null))
  }, [session])

  if (!isConfigured) {
    return (
      <Centered>
        <h1 className="text-center text-2xl font-extrabold">Admin is not connected</h1>
        <p className="mt-3 text-ink-soft">Set <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> to connect the database, then run the SQL migrations in <code>supabase/migrations</code>.</p>
        <p className="mt-6 text-center"><Link className="btn-outline" to="/">Back to the public website</Link></p>
      </Centered>
    )
  }
  if (session === undefined) return <Centered><p className="text-center text-ink-soft">Loading…</p></Centered>
  if (!session) return <Login />
  if (needPassword) return <SetPassword onDone={() => setNeedPassword(false)} />
  if (role === undefined) return <Centered><p className="text-center text-ink-soft">Checking your access…</p></Centered>
  if (!role) {
    return (
      <Centered>
        <h1 className="text-center text-2xl font-extrabold">Not authorised</h1>
        <p className="mt-3 text-ink-soft">{session.user.email} is signed in, but it has not been given an administrator role. Ask a super admin to add you.</p>
        <button className="btn-outline mt-6 w-full" onClick={() => supabase.auth.signOut()}>Sign out</button>
      </Centered>
    )
  }

  return (
    <AdminContext.Provider value={{ email: session.user.email ?? '', role, signOut: async () => { await supabase.auth.signOut() } }}>
      <Shell role={role} email={session.user.email ?? ''} />
    </AdminContext.Provider>
  )
}
