import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { COUNTRIES, STATUS_LABEL, STATUS_HELP, type ChapterStatus, type Country, type Representative } from '../data/countries'
import { PROGRAMMES, type Programme } from '../data/programmes'
import type { CountryRow, ProgrammeRow } from '../lib/types'
import { Flag, Notice } from '../components/ui'

const lines = (s: string) => s.split('\n').map((x) => x.trim()).filter(Boolean)

// ---------------------------------------------------------------- Countries
function CountryEditor({ base, row, onSaved }: { base: Country; row?: CountryRow; onSaved: (r: CountryRow) => void }) {
  const [status, setStatus] = useState<ChapterStatus>(row?.status ?? base.status)
  const [intro, setIntro] = useState(row?.intro ?? base.intro)
  const [activities, setActivities] = useState((row?.activities ?? base.activities).join('\n'))
  const [reps, setReps] = useState<Representative[]>(row?.representatives ?? base.representatives)
  const [published, setPublished] = useState(row?.published ?? true)
  const [msg, setMsg] = useState(''); const [busy, setBusy] = useState(false)

  async function save() {
    setBusy(true); setMsg('')
    const payload: CountryRow = { slug: base.slug, status, intro, activities: lines(activities), representatives: reps.filter((r) => r.name.trim()), published }
    const { error } = await supabase!.from('countries').upsert(payload)
    setBusy(false)
    if (error) setMsg(error.message); else { setMsg('Saved. The public site is updated.'); onSaved(payload) }
  }
  const setRep = (i: number, p: Partial<Representative>) => setReps((all) => all.map((r, j) => (j === i ? { ...r, ...p } : r)))

  return (
    <div className="space-y-5 border-t border-line bg-navy-50/50 p-5">
      <div>
        <label className="label" htmlFor={`st-${base.slug}`}>Development status</label>
        <select id={`st-${base.slug}`} className="input" value={status} onChange={(e) => setStatus(e.target.value as ChapterStatus)}>
          {(Object.keys(STATUS_LABEL) as ChapterStatus[]).map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
        </select>
        <span className="hint">{STATUS_HELP[status]}</span>
        {status !== 'network_country' && <div className="mt-2"><Notice tone="warn">Only choose a status beyond “Network Country” when it is supported by verified information.</Notice></div>}
      </div>
      <div><label className="label" htmlFor={`in-${base.slug}`}>Short introduction</label><textarea id={`in-${base.slug}`} className="input" rows={3} value={intro} onChange={(e) => setIntro(e.target.value)} /></div>
      <div><label className="label" htmlFor={`ac-${base.slug}`}>Programme activities</label><span className="hint !mt-0 mb-1">One per line. Leave empty if none are confirmed.</span><textarea id={`ac-${base.slug}`} className="input" rows={3} value={activities} onChange={(e) => setActivities(e.target.value)} /></div>
      <fieldset>
        <legend className="label">Local representatives</legend>
        <span className="hint !mt-0 mb-2">Only people ticked “Verified” appear on the public site.</span>
        <div className="space-y-2">
          {reps.map((r, i) => (
            <div key={i} className="grid gap-2 sm:grid-cols-[1fr_1fr_auto_auto] sm:items-center">
              <input className="input" placeholder="Name" aria-label="Name" value={r.name} onChange={(e) => setRep(i, { name: e.target.value })} />
              <input className="input" placeholder="Role" aria-label="Role" value={r.role} onChange={(e) => setRep(i, { role: e.target.value })} />
              <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" className="h-5 w-5 accent-[#0B5A2A]" checked={r.verified} onChange={(e) => setRep(i, { verified: e.target.checked })} />Verified</label>
              <button type="button" className="btn-link !text-sm" onClick={() => setReps((all) => all.filter((_, j) => j !== i))}>Remove</button>
            </div>
          ))}
        </div>
        <button type="button" className="btn-link mt-2 !text-sm" onClick={() => setReps([...reps, { name: '', role: '', verified: false }])}>+ Add representative</button>
      </fieldset>
      <label className="flex items-center gap-2 font-semibold"><input type="checkbox" className="h-5 w-5 accent-[#0B5A2A]" checked={published} onChange={(e) => setPublished(e.target.checked)} />Show these details publicly</label>
      {msg && <p role="status" className={msg.startsWith('Saved') ? 'font-semibold text-forest-700' : 'font-semibold text-red-700'}>{msg}</p>}
      <button className="btn-primary" onClick={save} disabled={busy}>{busy ? 'Saving…' : 'Save country'}</button>
    </div>
  )
}

export function CountriesAdmin() {
  const [rows, setRows] = useState<CountryRow[]>([]); const [open, setOpen] = useState<string | null>(null); const [err, setErr] = useState('')
  useEffect(() => { supabase!.from('countries').select('*').then(({ data, error }) => { if (error) setErr(error.message); else setRows((data ?? []) as CountryRow[]) }) }, [])
  return (
    <div>
      <h1 className="text-3xl">Countries</h1>
      <p className="mt-1 text-ink-soft">Manage country profiles and chapter development status.</p>
      {err && <p role="alert" className="mt-3 font-semibold text-red-700">{err}</p>}
      <ul className="mt-6 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
        {COUNTRIES.map((c) => {
          const r = rows.find((x) => x.slug === c.slug)
          return (
            <li key={c.slug}>
              <button className="flex w-full items-center gap-4 px-5 py-4 text-left hover:bg-forest-50/50" aria-expanded={open === c.slug} onClick={() => setOpen(open === c.slug ? null : c.slug)}>
                <Flag iso2={c.iso2} name={c.name} /><span className="flex-1 font-bold text-navy-900">{c.name}</span>
                <span className="text-sm text-ink-mute">{STATUS_LABEL[r?.status ?? c.status]}</span>
              </button>
              {open === c.slug && <CountryEditor key={c.slug + (r ? 'r' : 'n')} base={c} row={r} onSaved={(n) => setRows((all) => [...all.filter((x) => x.slug !== n.slug), n])} />}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

// ---------------------------------------------------------------- Programmes
function ProgrammeEditor({ base, row, onSaved }: { base: Programme; row?: ProgrammeRow; onSaved: (r: ProgrammeRow) => void }) {
  const [title, setTitle] = useState(row?.title ?? base.title)
  const [short, setShort] = useState(row?.short ?? base.short)
  const [serves, setServes] = useState(row?.serves ?? base.serves)
  const [activities, setActivities] = useState((row?.activities ?? base.activities).join('\n'))
  const [participate, setParticipate] = useState(row?.participate ?? base.participate)
  const [published, setPublished] = useState(row?.published ?? true)
  const [msg, setMsg] = useState(''); const [busy, setBusy] = useState(false)
  async function save() {
    setBusy(true); setMsg('')
    const payload: ProgrammeRow = { slug: base.slug, title, short, serves, activities: lines(activities), participate, published }
    const { error } = await supabase!.from('programmes').upsert(payload)
    setBusy(false); if (error) setMsg(error.message); else { setMsg('Saved. The public site is updated.'); onSaved(payload) }
  }
  const f = (id: string, label: string, val: string, set: (v: string) => void, rows = 0, hint?: string) => (
    <div><label className="label" htmlFor={`${id}-${base.slug}`}>{label}</label>{hint && <span className="hint !mt-0 mb-1">{hint}</span>}
      {rows ? <textarea id={`${id}-${base.slug}`} className="input" rows={rows} value={val} onChange={(e) => set(e.target.value)} /> : <input id={`${id}-${base.slug}`} className="input" value={val} onChange={(e) => set(e.target.value)} />}</div>)
  return (
    <div className="space-y-4 border-t border-line bg-navy-50/50 p-5">
      {f('t', 'Title', title, setTitle)}{f('s', 'Short explanation', short, setShort, 2)}{f('w', 'Who it serves', serves, setServes, 2)}
      {f('a', 'Main activities', activities, setActivities, 4, 'One per line.')}{f('p', 'How to participate', participate, setParticipate, 2)}
      <label className="flex items-center gap-2 font-semibold"><input type="checkbox" className="h-5 w-5 accent-[#0B5A2A]" checked={published} onChange={(e) => setPublished(e.target.checked)} />Show publicly</label>
      {msg && <p role="status" className={msg.startsWith('Saved') ? 'font-semibold text-forest-700' : 'font-semibold text-red-700'}>{msg}</p>}
      <button className="btn-primary" onClick={save} disabled={busy}>{busy ? 'Saving…' : 'Save programme'}</button>
    </div>
  )
}

export function ProgrammesAdmin() {
  const [rows, setRows] = useState<ProgrammeRow[]>([]); const [open, setOpen] = useState<string | null>(null); const [err, setErr] = useState('')
  useEffect(() => { supabase!.from('programmes').select('*').then(({ data, error }) => { if (error) setErr(error.message); else setRows((data ?? []) as ProgrammeRow[]) }) }, [])
  return (
    <div>
      <h1 className="text-3xl">Programmes</h1>
      <p className="mt-1 text-ink-soft">Edit programme information shown on the Programmes page.</p>
      {err && <p role="alert" className="mt-3 font-semibold text-red-700">{err}</p>}
      <ul className="mt-6 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
        {PROGRAMMES.map((p) => {
          const r = rows.find((x) => x.slug === p.slug)
          return (
            <li key={p.slug}>
              <button className="flex w-full items-center gap-4 px-5 py-4 text-left hover:bg-forest-50/50" aria-expanded={open === p.slug} onClick={() => setOpen(open === p.slug ? null : p.slug)}>
                <span className="flex-1 font-bold text-navy-900">{r?.title ?? p.title}</span>
                {r && !r.published && <span className="text-sm text-ink-mute">Hidden</span>}
              </button>
              {open === p.slug && <ProgrammeEditor key={p.slug + (r ? 'r' : 'n')} base={p} row={r} onSaved={(n) => setRows((all) => [...all.filter((x) => x.slug !== n.slug), n])} />}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
