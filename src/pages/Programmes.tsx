import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { PageHeader, useTitle } from '../components/ui'
import { useProgrammes } from '../lib/content'
import { FRAMEWORK as F } from '../data/framework'

export default function Programmes() {
  useTitle('Programmes', 'The six FAA programme areas: who they serve, what they do and how to take part.')
  const programmes = useProgrammes()
  const { hash } = useLocation()
  const [open, setOpen] = useState<string | null>(null)
  useEffect(() => { if (hash) setOpen(hash.slice(1)) }, [hash])

  return (
    <>
      <PageHeader eyebrow="Programmes" title="Six programme areas, one goal." lead="Each programme builds financial awareness in a different way. Choose Learn More to see who it serves and how to take part.">
        <Link to="/join" className="btn-primary">Join the Network</Link>
      </PageHeader>
      <section className="section"><div className="container-page max-w-4xl">
        <ol className="divide-y divide-line border-y border-line">
          {programmes.map((p, i) => {
            const isOpen = open === p.slug
            return (
              <li key={p.slug} id={p.slug} className="scroll-mt-28 py-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex gap-5">
                    <span className="text-2xl font-extrabold text-leaf-600">{String(i + 1).padStart(2, '0')}</span>
                    <div><h2 className="text-2xl font-extrabold">{p.title}</h2><p className="mt-2 text-lg text-ink-soft">{p.short}</p></div>
                  </div>
                  <button type="button" className="btn-outline shrink-0 !min-h-[44px]" aria-expanded={isOpen} aria-controls={`${p.slug}-more`} onClick={() => setOpen(isOpen ? null : p.slug)}>
                    Learn More<span className="sr-only"> about {p.title}</span><ChevronDown size={18} aria-hidden className={`transition ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                </div>
                {isOpen && (
                  <div id={`${p.slug}-more`} className="mt-7 grid gap-7 rounded-2xl bg-navy-50 p-6 sm:ml-12 sm:grid-cols-3">
                    <div><h3 className="text-sm font-bold uppercase tracking-wider text-navy-900">Who it serves</h3><p className="mt-2 text-ink-soft">{p.serves}</p></div>
                    <div><h3 className="text-sm font-bold uppercase tracking-wider text-navy-900">Main activities</h3><ul className="mt-2 list-disc space-y-1 pl-5 text-ink-soft">{p.activities.map((a) => <li key={a}>{a}</li>)}</ul></div>
                    <div><h3 className="text-sm font-bold uppercase tracking-wider text-navy-900">How to participate</h3><p className="mt-2 text-ink-soft">{p.participate}</p><Link to="/join" className="btn-primary mt-4 !min-h-[44px]">Join the Network</Link></div>
                  </div>
                )}
              </li>
            )
          })}
        </ol>
      </div></section>

      <section id="flagships" className="section scroll-mt-24 border-t border-line bg-navy-50"><div className="container-page">
        <p className="eyebrow mb-3">Flagship campaigns</p>
        <h2 className="h2 max-w-2xl">Two months every country celebrates.</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {F.flagships.map((f) => (
            <article key={f.month} className="rounded-3xl border border-line bg-white p-7">
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-leaf-700">{f.month}</p>
              <h3 className="mt-1 text-2xl font-extrabold">{f.title}</h3>
              <ul className="mt-5 grid gap-x-6 gap-y-2 text-ink-soft sm:grid-cols-2">
                {f.items.map((i) => (<li key={i} className="flex gap-3"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-leaf-600" aria-hidden />{i}</li>))}
              </ul>
            </article>
          ))}
        </div>
        <h3 className="mt-12 text-xl font-extrabold">Year-round activities</h3>
        <ul className="mt-4 flex flex-wrap gap-2.5">
          {F.yearRound.map((y) => (<li key={y} className="rounded-full border border-[#C9D2E0] bg-white px-4 py-2 text-[0.95rem] font-medium text-navy-900">{y}</li>))}
        </ul>
      </div></section>
    </>
  )
}
