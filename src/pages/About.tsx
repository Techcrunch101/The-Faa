import { Link } from 'react-router-dom'
import { PageHeader, SectionHead, useTitle } from '../components/ui'
import { FRAMEWORK as F } from '../data/framework'
import { YearCycle } from '../components/YearCycle'

export default function About() {
  useTitle('About', 'FAA is the implementation and mobilisation arm of the Improving Financial Awareness and Financial Literacy Movement, jointly powered and supervised by TFAF and CFLE Africa.')
  return (
    <>
      <PageHeader eyebrow="About FAA" title="One movement. Many champions. One shared mission." lead="Building a financially aware and literate Africa, one individual, one institution and one community at a time." />

      <section className="section"><div className="container-page grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="h2">Who we are</h2>
          <img src="/images/faa-glow-wide.jpg" alt="" width={1200} height={578} loading="lazy" className="mt-8 hidden w-full rounded-3xl lg:block" />
        </div>
        <div className="space-y-4 text-lg text-ink-soft lg:col-span-7">
          <p>The Improving Financial Awareness and Financial Literacy Movement helps individuals, families, businesses and communities make informed financial decisions. <strong className="text-navy-900">Financial Awareness Associates (FAA)</strong> was set up as the Movement's implementation and mobilisation arm: a network of champions, ambassadors, institutional representatives, volunteers and partners who turn the Movement's goals into real activities and measurable results.</p>
          <p>FAA is <strong className="text-navy-900">not a separate or competing movement</strong>. It exists to strengthen, coordinate and grow the existing Movement.</p>
          <p>FAA is jointly powered and supervised by <strong className="text-navy-900">The Financial Awareness Foundation (TFAF)</strong> and <strong className="text-navy-900">Centre for Financial Literacy Education Africa (CFLE Africa)</strong>, who lead as equal partners.</p>
        </div>
      </div></section>

      <section className="section border-y border-line bg-navy-50"><div className="container-page grid gap-12 md:grid-cols-2">
        <div><p className="eyebrow mb-3">Vision</p><p className="text-2xl font-extrabold leading-snug text-navy-900">{F.vision}</p></div>
        <div><p className="eyebrow mb-3">Mission</p><p className="text-xl text-ink-soft">{F.mission}</p></div>
      </div></section>

      <section className="section"><div className="container-page grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5"><h2 className="h2">What we do</h2><p className="lead mt-4">FAA bridges the gap between the Movement's vision and its practical delivery. It will:</p></div>
        <ul className="space-y-3 lg:col-span-7">
          {F.purpose.map((o) => (<li key={o} className="flex gap-4 border-b border-line pb-3 text-lg text-ink-soft"><span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-leaf-600" aria-hidden />{o}</li>))}
        </ul>
      </div></section>

      <section id="values" className="section border-y border-line bg-navy-50 scroll-mt-24"><div className="container-page">
        <SectionHead eyebrow="Guiding principles" title="How we work." />
        <dl className="grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
          {F.principles.map((p) => (<div key={p.t} className="border-t-2 border-leaf-600 pt-4"><dt className="text-lg font-extrabold text-navy-900">{p.t}</dt><dd className="mt-1 text-ink-soft">{p.d}</dd></div>))}
        </dl>
      </div></section>

      <section id="structure" className="section scroll-mt-24"><div className="container-page">
        <SectionHead eyebrow="How we are organised" title="Five levels, one network." lead="Instructions and support flow down; reports flow up. TFAF and CFLE Africa provide guidance and oversight at every level." />
        <ol className="space-y-3">
          {F.levels.map((l) => (
            <li key={l.n} className="grid items-center gap-3 rounded-2xl border border-line bg-white p-5 sm:grid-cols-12 sm:gap-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-900 text-base font-extrabold text-white sm:col-span-1" aria-label={`Level ${l.n}`}>{l.n}</span>
              <h3 className="text-lg font-bold sm:col-span-4">{l.who}</h3>
              <p className="text-ink-soft sm:col-span-7">{l.d}</p>
            </li>
          ))}
        </ol>
        <p className="mt-5 text-ink-soft">Country plans are developed within the approved framework. Major partnerships, institutional commitments and financial arrangements need proper institutional approval from TFAF and CFLE Africa.</p>
      </div></section>

      <section id="roles" className="section border-y border-line bg-navy-50 scroll-mt-24"><div className="container-page">
        <SectionHead eyebrow="Roles" title="Who does what." lead="Every participating country follows the same structure and adapts it to local needs." />
        <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {F.roles.map((r) => (<div key={r.t} className="bg-white p-6"><h3 className="text-lg font-bold">{r.t}</h3><p className="mt-2 text-[0.95rem] text-ink-soft">{r.d}</p></div>))}
          <div className="flex flex-col justify-between bg-navy-900 p-6 text-white"><div><h3 className="text-lg font-bold text-white">Volunteers and partners</h3><p className="mt-2 text-[0.95rem] text-white/80">Strategic Partners and Volunteers deliver activities and help mobilise communities.</p></div><Link to="/join" className="btn-primary mt-5 self-start">Join the Network</Link></div>
        </div>
      </div></section>

      <section className="section"><div className="container-page grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4"><h2 className="h2">Strategic objectives</h2></div>
        <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:col-span-8">
          {F.objectives.map((o) => (<div key={o.t}><dt className="font-extrabold text-navy-900">{o.t}</dt><dd className="mt-1 text-ink-soft">{o.d}</dd></div>))}
        </dl>
      </div></section>

      <section className="section border-y border-line bg-navy-50"><div className="container-page">
        <SectionHead eyebrow="How we deliver" title="Six key strategies." />
        <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {F.delivery.map((d) => (<div key={d.t} className="border-t-2 border-navy-900 pt-4"><h3 className="text-lg font-bold">{d.t}</h3><p className="mt-2 text-ink-soft">{d.d}</p></div>))}
        </div>
      </div></section>

      <section className="section"><div className="container-page">
        <SectionHead eyebrow="The FAA year" title="Two flagship months, work all year round." lead="Countries may adjust this calendar to local conditions, but keep the April and October flagship campaigns." />
        <YearCycle />
        <div className="mt-8"><Link to="/programmes#flagships" className="btn-outline">See the flagship campaigns</Link></div>
      </div></section>

      <section id="conduct" className="section border-y border-line bg-navy-50 scroll-mt-24"><div className="container-page grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="h2">Governance and code of conduct</h2>
          <p className="lead mt-4">FAA works within the joint governance framework set by TFAF and CFLE Africa. Roles are clear, activities and resources are managed openly, and coordinators answer for agreed targets.</p>
        </div>
        <div className="lg:col-span-7">
          <p className="mb-3 font-bold text-navy-900">All FAA Associates shall:</p>
          <ul className="grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
            {F.conduct.map((c) => (<li key={c} className="flex gap-3 text-ink-soft"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-leaf-600" aria-hidden />{c}</li>))}
          </ul>
          <p className="mt-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">Country-level Associates must not commit the Movement, TFAF or CFLE Africa to any financial or contractual obligation without proper authorisation.</p>
        </div>
      </div></section>

      <section className="section"><div className="container-page grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5"><h2 className="h2">Our Pan-African approach</h2></div>
        <div className="space-y-4 text-lg text-ink-soft lg:col-span-7">
          <p>Ten countries are identified for the network: Ghana, Kenya, Uganda, Malawi, Zambia, Ethiopia, Nigeria, South Africa, Lesotho and Benin.</p>
          <p>Each country develops at its own pace. We show a country's status honestly, and we do not call a chapter active until it is. Kenya is the first chapter in development.</p>
          <p>Growth follows five phases: {F.roadmap.map((r, i) => `${i + 1}. ${r}`).join('; ')}.</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link to="/network" className="btn-outline">Explore Countries</Link>
            <Link to="/join" className="btn-primary">Join the Network</Link>
          </div>
        </div>
      </div></section>
    </>
  )
}
