import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import type { ResourceRow } from '../lib/types'
import { RESOURCE_CATEGORIES } from '../data/resources'
import { fmtDate } from '../lib/utils'

const blank = (): Partial<ResourceRow> => ({ title: '', category: 'Articles', summary: '', url: '', source: 'FAA', kind: 'resource', published: false, published_at: new Date().toISOString() })

export default function ResourcesAdmin() {
  const [rows, setRows] = useState<ResourceRow[]>([]); const [edit, setEdit] = useState<Partial<ResourceRow> | null>(null)
  const [err, setErr] = useState(''); const [busy, setBusy] = useState(false)

  const load = () => supabase!.from('resources').select('*').order('created_at', { ascending: false })
    .then(({ data, error }) => { if (error) setErr(error.message); else setRows((data ?? []) as ResourceRow[]) })
  useEffect(() => { load() }, [])

  async function save(e: React.FormEvent) {
    e.preventDefault(); if (!edit) return
    if (!/^https?:\/\//i.test(edit.url ?? '')) { setErr('The link must start with http:// or https://'); return }
    setBusy(true); setErr('')
    const { id, ...rest } = edit as ResourceRow
    const { error } = id ? await supabase!.from('resources').update(rest).eq('id', id) : await supabase!.from('resources').insert(rest)
    setBusy(false)
    if (error) setErr(error.message); else { setEdit(null); load() }
  }
  async function remove(r: ResourceRow) {
    if (!confirm(`Delete “${r.title}”?`)) return
    const { error } = await supabase!.from('resources').delete().eq('id', r.id)
    if (error) setErr(error.message); else load()
  }
  const set = (p: Partial<ResourceRow>) => setEdit((e) => ({ ...e, ...p }))

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><h1 className="text-3xl">Resources and news</h1><p className="mt-1 text-ink-soft">Publish learning resources and announcements.</p></div>
        <button className="btn-primary !py-2.5" onClick={() => setEdit(blank())}>Add item</button>
      </div>
      {err && <p role="alert" className="mt-3 font-semibold text-red-700">{err}</p>}

      {edit && (
        <form onSubmit={save} className="mt-6 space-y-4 rounded-2xl border border-line bg-white p-5">
          <h2 className="text-xl">{edit.id ? 'Edit item' : 'New item'}</h2>
          <div><label className="label" htmlFor="rt">Title</label><input id="rt" className="input" required value={edit.title ?? ''} onChange={(e) => set({ title: e.target.value })} /></div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label className="label" htmlFor="rk">Type</label><select id="rk" className="input" value={edit.kind} onChange={(e) => set({ kind: e.target.value as ResourceRow['kind'] })}><option value="resource">Resource</option><option value="announcement">Announcement / update</option></select></div>
            <div><label className="label" htmlFor="rc">Category</label><select id="rc" className="input" value={edit.category} onChange={(e) => set({ category: e.target.value })}>{RESOURCE_CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></div>
          </div>
          <div><label className="label" htmlFor="ru">Link (web address or file URL)</label><input id="ru" className="input" type="url" required placeholder="https://" value={edit.url ?? ''} onChange={(e) => set({ url: e.target.value })} /></div>
          <div><label className="label" htmlFor="rs">Summary</label><textarea id="rs" className="input" rows={2} value={edit.summary ?? ''} onChange={(e) => set({ summary: e.target.value })} /></div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label className="label" htmlFor="ro">Source</label><input id="ro" className="input" value={edit.source ?? ''} onChange={(e) => set({ source: e.target.value })} /></div>
            <div><label className="label" htmlFor="rd">Date</label><input id="rd" className="input" type="date" value={(edit.published_at ?? '').slice(0, 10)} onChange={(e) => set({ published_at: e.target.value ? new Date(e.target.value).toISOString() : null })} /></div>
          </div>
          <label className="flex items-center gap-2 font-semibold"><input type="checkbox" className="h-5 w-5 accent-[#0B5A2A]" checked={!!edit.published} onChange={(e) => set({ published: e.target.checked })} />Published (visible on the public site)</label>
          <div className="flex gap-3"><button className="btn-primary" disabled={busy}>{busy ? 'Saving…' : 'Save'}</button><button type="button" className="btn-secondary" onClick={() => { setEdit(null); setErr('') }}>Cancel</button></div>
        </form>
      )}

      <ul className="mt-6 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
        {rows.length === 0 && <li className="p-6 text-ink-mute">Nothing yet. Add your first item.</li>}
        {rows.map((r) => (
          <li key={r.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-5 py-4">
            <div className="min-w-0 flex-1"><p className="font-bold text-navy-900">{r.title}</p>
              <p className="text-sm text-ink-mute">{r.kind === 'announcement' ? 'Announcement' : r.category} · {fmtDate(r.published_at)} · {r.published ? 'Published' : 'Draft'}</p></div>
            <button className="btn-link !text-sm" onClick={() => setEdit(r)}>Edit</button>
            <button className="btn-link !text-sm !text-red-700" onClick={() => remove(r)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
