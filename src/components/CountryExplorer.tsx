import { lazy, Suspense, useState } from 'react'
import { Link } from 'react-router-dom'
import { MAP_LEGEND } from './mapLegend'
import { Flag, StatusBadge } from './ui'
import { STATUS_HELP, STATUS_LABEL, type Country } from '../data/countries'

const AfricaMap = lazy(() => import('./AfricaMap'))

/** Map + accessible country list + profile panel. Shared by the homepage and the Network page. */
export default function CountryExplorer({ countries, compact = false }: { countries: Country[]; compact?: boolean }) {
  const [slug, setSlug] = useState<string>('kenya')
  const sel = countries.find((c) => c.slug === slug) ?? countries[0]
  const present = new Set(countries.map((c) => c.status))

  return (
    <div className="grid gap-6 lg:grid-cols-5 lg:gap-8">
      <div className="lg:col-span-3">
        <Suspense fallback={<div className="h-[380px] w-full animate-pulse rounded-3xl bg-navy-50 sm:h-[520px]" aria-label="Loading map" />}>
          <AfricaMap countries={countries} selected={slug} onSelect={setSlug} />
        </Suspense>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-soft" aria-label="Map key">
          {MAP_LEGEND.filter((l) => present.has(l.status)).map((l) => (
            <li key={l.status} className="flex items-center gap-2">
              <span className="h-3.5 w-3.5 rounded-[4px] ring-1 ring-black/10" style={{ background: l.color }} aria-hidden />
              {STATUS_LABEL[l.status]}
            </li>
          ))}
        </ul>
      </div>

      <div className="lg:col-span-2">
        <div className="rounded-3xl border border-line bg-white p-6 shadow-soft sm:p-7" aria-live="polite">
          <div className="flex items-center gap-4">
            <Flag iso2={sel.iso2} name={sel.name} size="lg" />
            <h3 className="text-2xl font-extrabold">{sel.name}</h3>
          </div>
          <div className="mt-4"><StatusBadge status={sel.status} /></div>
          <p className="mt-4 text-[0.97rem] text-ink-soft">{sel.intro}</p>
          <p className="mt-3 text-sm text-ink-mute">{STATUS_HELP[sel.status]}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {sel.slug === 'kenya' ? (
              <Link to="/network/kenya" className="btn-primary">Explore Kenya</Link>
            ) : (
              <Link to={`/join/member?country=${encodeURIComponent(sel.name)}`} className="btn-primary">Register Now</Link>
            )}
            {!compact && <Link to={`/network#${sel.slug}`} className="btn-outline">View Profile</Link>}
          </div>
        </div>
      </div>

      <div className="lg:col-span-5">
        <p className="mb-3 text-sm font-semibold text-navy-900">Choose a country</p>
        <ul className="flex flex-wrap gap-2.5">
          {countries.map((c) => (
            <li key={c.slug}>
              <button
                type="button" onClick={() => setSlug(c.slug)} aria-pressed={c.slug === slug}
                className={`flex min-h-[44px] items-center gap-2.5 rounded-full border px-4 py-2 text-[0.95rem] font-semibold transition ${
                  c.slug === slug ? 'border-navy-900 bg-navy-900 text-white' : 'border-[#C9D2E0] bg-white text-navy-900 hover:border-leaf-600'
                }`}
              >
                <Flag iso2={c.iso2} name={c.name} size="sm" />{c.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
