import { useMemo, useState } from 'react'
import { ExternalLink, Search } from 'lucide-react'
import { PageHeader, useTitle } from '../components/ui'
import { RESOURCE_CATEGORIES } from '../data/resources'
import { useResources } from '../lib/content'

export default function Resources() {
  useTitle('Resources', 'Financial literacy guides, articles, reports and learning materials.')
  const all = useResources()
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('All')

  const cats = useMemo(() => ['All', ...RESOURCE_CATEGORIES.filter((c) => all.some((r) => r.category === c))], [all])
  const list = all.filter((r) => (cat === 'All' || r.category === cat) && `${r.title} ${r.description} ${r.source}`.toLowerCase().includes(q.trim().toLowerCase()))

  return (
    <>
      <PageHeader eyebrow="Resources" title="Learn at your own pace." lead="Guides, articles, reports and learning materials. Search, or choose a category." />
      <section className="section !pt-10"><div className="container-page max-w-4xl">
        <div className="relative">
          <label htmlFor="rsearch" className="sr-only">Search resources</label>
          <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-mute" size={20} aria-hidden />
          <input id="rsearch" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search resources" className="input !pl-12" />
        </div>
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {cats.map((c) => (
            <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}
              className={`min-h-[44px] rounded-full border px-4 py-2 text-[0.95rem] font-semibold transition ${cat === c ? 'border-navy-900 bg-navy-900 text-white' : 'border-[#C9D2E0] text-navy-900 hover:border-leaf-600'}`}>{c}</button>
          ))}
        </div>

        <p className="mt-6 text-sm text-ink-mute" role="status">{list.length} {list.length === 1 ? 'resource' : 'resources'}</p>
        {list.length === 0 ? (
          <p className="mt-6 rounded-2xl bg-navy-50 p-8 text-center text-ink-soft">Nothing matches your search. Try a different word or choose All.</p>
        ) : (
          <ul className="mt-2 divide-y divide-line border-y border-line">
            {list.map((r) => (
              <li key={r.id} className="py-6">
                <p className="text-sm font-semibold text-leaf-700">{r.category}{r.published && <span className="font-normal text-ink-mute"> · {new Date(r.published).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })}</span>}</p>
                <h2 className="mt-1 text-xl font-bold">
                  <a href={r.url} target="_blank" rel="noreferrer" className="inline-flex items-start gap-2 hover:text-leaf-700">{r.title}<ExternalLink size={16} className="mt-2 shrink-0" aria-label="(opens in a new tab)" /></a>
                </h2>
                {r.description && <p className="mt-1.5 text-ink-soft">{r.description}</p>}
                {r.source && <p className="mt-1 text-sm text-ink-mute">Source: {r.source}</p>}
              </li>
            ))}
          </ul>
        )}
      </div></section>
    </>
  )
}
