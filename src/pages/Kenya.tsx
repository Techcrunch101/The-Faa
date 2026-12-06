import { Link } from 'react-router-dom'
import { Flag, PageHeader, StatusBadge, useTitle } from '../components/ui'
import { KENYA_COUNTIES } from '../data/countries'
import { useCountries } from '../lib/content'

export default function Kenya() {
  useTitle('Kenya Chapter', 'The FAA Kenya Chapter is in development, with Nairobi as the initial coordination and engagement hub.')
  const kenya = useCountries().find((c) => c.slug === 'kenya')!
  return (
    <>
      <PageHeader eyebrow="Kenya pilot" title="FAA Kenya Chapter" lead="Kenya is the first country where an FAA chapter is being developed.">
        <Link to="/join/member?country=Kenya" className="btn-primary">Register Now</Link>
        <Link to="/join/ambassador" className="btn-outline">Apply Now</Link>
      </PageHeader>

      <section className="section"><div className="container-page grid gap-10 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <div className="flex items-center gap-4"><Flag iso2="ke" name="Kenya" size="lg" /><StatusBadge status={kenya.status} /></div>
          <h2 className="h2">Nairobi is the first hub.</h2>
          <p className="text-lg text-ink-soft">Nairobi is the initial coordination and engagement hub within the Kenya Chapter. From there, the chapter aims to support outreach across all 47 counties as it grows.</p>
          <p className="text-lg text-ink-soft">The chapter is still in development. We will publish local activities and representatives here only once they are verified.</p>
        </div>
        <aside className="rounded-3xl border border-line bg-navy-50 p-7 lg:col-span-5">
          <h3 className="text-xl font-bold">How to take part in Kenya</h3>
          <ul className="mt-4 space-y-3 text-ink-soft">
            <li><Link className="font-semibold text-leaf-700 underline underline-offset-4" to="/join/member?country=Kenya">Join as a member</Link>, and choose your county.</li>
            <li><Link className="font-semibold text-leaf-700 underline underline-offset-4" to="/join/ambassador">Apply as an ambassador</Link> to support local outreach.</li>
            <li><Link className="font-semibold text-leaf-700 underline underline-offset-4" to="/join/volunteer">Become a volunteer</Link> at community events.</li>
            <li><Link className="font-semibold text-leaf-700 underline underline-offset-4" to="/partners">Partner With Us</Link> if you represent an institution.</li>
          </ul>
        </aside>
      </div></section>

      <section className="section border-t border-line bg-navy-50"><div className="container-page">
        <h2 className="h2">The 47 counties</h2>
        <p className="lead mt-4 max-w-2xl">Members can register from any county. We will show county-level activity here only when it is verified.</p>
        <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-2 text-ink-soft sm:grid-cols-3 lg:grid-cols-5">
          {KENYA_COUNTIES.map((c) => (<li key={c} className={c === 'Nairobi' ? 'font-bold text-leaf-700' : ''}>{c}{c === 'Nairobi' && ' (hub)'}</li>))}
        </ul>
      </div></section>
    </>
  )
}
