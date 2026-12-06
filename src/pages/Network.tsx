import { Link } from 'react-router-dom'
import CountryExplorer from '../components/CountryExplorer'
import { Flag, PageHeader, StatusBadge, useTitle } from '../components/ui'
import { STATUS_HELP, STATUS_LABEL, STATUS_ORDER } from '../data/countries'
import { useCountries } from '../lib/content'

export default function Network() {
  useTitle('Our Network', 'Explore the ten FAA network countries, their development status and how to get involved locally.')
  const countries = useCountries()

  return (
    <>
      <PageHeader eyebrow="Our Network" title="Is your country represented?" lead="Ten countries are identified for the FAA network. Each one develops at its own pace, and we only show a status we can support with verified information.">
        <Link to="/join" className="btn-primary">Join the Network</Link>
      </PageHeader>

      <section className="section !pb-10"><div className="container-page"><CountryExplorer countries={countries} /></div></section>

      <section className="border-y border-line bg-navy-50 py-14"><div className="container-page">
        <h2 className="text-2xl font-extrabold">What the statuses mean</h2>
        <dl className="mt-6 grid gap-x-10 gap-y-5 md:grid-cols-2">
          {STATUS_ORDER.map((s) => (
            <div key={s} className="flex gap-4">
              <dt className="w-52 shrink-0"><StatusBadge status={s} /></dt>
              <dd className="text-[0.95rem] text-ink-soft"><span className="sr-only">{STATUS_LABEL[s]}: </span>{STATUS_HELP[s]}</dd>
            </div>
          ))}
        </dl>
      </div></section>

      <section className="section"><div className="container-page">
        <h2 className="h2 mb-10">Country directory</h2>
        <div className="divide-y divide-line border-y border-line">
          {countries.map((c) => (
            <article key={c.slug} id={c.slug} className="grid scroll-mt-28 gap-6 py-9 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <div className="flex items-center gap-4"><Flag iso2={c.iso2} name={c.name} size="lg" /><h3 className="text-2xl font-extrabold">{c.name}</h3></div>
                <div className="mt-3"><StatusBadge status={c.status} /></div>
              </div>
              <div className="space-y-4 lg:col-span-5">
                <p className="text-ink-soft">{c.intro}</p>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider text-navy-900">Programme activities</h4>
                  {c.activities.length ? (
                    <ul className="mt-1 list-disc space-y-1 pl-5 text-ink-soft">{c.activities.map((x) => <li key={x}>{x}</li>)}</ul>
                  ) : (<p className="mt-1 text-ink-mute">No local activities announced yet.</p>)}
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider text-navy-900">Verified local representatives</h4>
                  {c.representatives.length ? (
                    <ul className="mt-1 space-y-1 text-ink-soft">{c.representatives.map((r) => <li key={r.name}><strong>{r.name}</strong>, {r.role}</li>)}</ul>
                  ) : (<p className="mt-1 text-ink-mute">None announced yet.</p>)}
                </div>
                <p className="text-sm text-ink-mute">{c.divisionLabel === 'County' ? 'Organised by 47 counties.' : `Organised by ${c.divisions.length} ${c.divisionLabel.toLowerCase()}${c.divisions.length > 1 ? 's' : ''}.`}</p>
              </div>
              <div className="flex flex-col items-start gap-3 lg:col-span-3 lg:items-end">
                {c.slug === 'kenya' && <Link to="/network/kenya" className="btn-primary">Explore Kenya</Link>}
                <Link to={`/join/member?country=${encodeURIComponent(c.name)}`} className={c.slug === 'kenya' ? 'btn-outline' : 'btn-primary'}>Register Now</Link>
                <Link to={`/contact?topic=Country%20network%20enquiries&country=${encodeURIComponent(c.name)}`} className="link-arrow">Contact Us</Link>
              </div>
            </article>
          ))}
        </div>
      </div></section>
    </>
  )
}
