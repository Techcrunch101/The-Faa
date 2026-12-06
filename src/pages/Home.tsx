import { useState } from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, ClipboardList, GraduationCap, Handshake, TrendingUp, Users, ExternalLink } from 'lucide-react'
import { ArrowLink, SectionHead, useTitle } from '../components/ui'
import CountryExplorer from '../components/CountryExplorer'
import GrowthScene from '../components/GrowthScene'
import { MediaBand, Reveal, Tilt } from '../components/motion'
import { useAnnouncements, useCountries, useProgrammes, useResources } from '../lib/content'

const ICONS = [BookOpen, GraduationCap, Users, TrendingUp, Handshake, ClipboardList]

/** Drop an authentic photo at /public/images/hero.jpg to replace the branded panel. */
function HeroVisual() {
  const [failed, setFailed] = useState(false)
  if (!failed) {
    return (
      <img
        src="/images/hero.jpg" alt="People taking part in a financial education session"
        className="aspect-[4/3] w-full rounded-3xl object-cover shadow-soft lg:aspect-[5/6]"
        onError={() => setFailed(true)} fetchPriority="high"
      />
    )
  }
  return <GrowthScene />
}

export default function Home() {
  useTitle()
  const countries = useCountries()
  const programmes = useProgrammes()
  const resources = useResources().slice(0, 3)
  const news = useAnnouncements().slice(0, 3)

  return (
    <>
      {/* Hero */}
      <section className="bg-white">
        <div className="container-page grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-12 lg:gap-14 lg:py-20">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-4">Powered by TFAF and CFLE Africa</p>
            <h1 className="h1 uppercase">Building a financially informed Africa.</h1>
            <p className="lead mt-6 max-w-xl">
              Financial Awareness Associates is the implementation and mobilisation arm of the Improving Financial Awareness and Financial Literacy Movement:
              a Pan-African network of champions, ambassadors, institutions and partners.
            </p>
            <p className="mt-4 text-lg font-bold text-leaf-700">One movement. Many champions. One shared mission.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/join" className="btn-primary">Join the Network</Link>
              <Link to="/about" className="btn-outline">Learn More</Link>
            </div>
          </div>
          <div className="lg:col-span-5"><HeroVisual /></div>
        </div>
      </section>

      {/* Introduction */}
      <Reveal as="section" className="section border-y border-line bg-navy-50">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-3">Discover FAA</p>
            <h2 className="h2">Financial awareness is the first step to better decisions.</h2>
          </div>
          <div className="space-y-5 text-lg text-ink-soft lg:col-span-7">
            <p>
              <strong className="text-navy-900">FAA is the Movement's arm for action, not a separate movement.</strong> It is jointly powered and supervised by The Financial Awareness Foundation (TFAF) and{' '}
              <a className="font-semibold text-leaf-700 underline underline-offset-4" href="https://cfleafrica.org/" target="_blank" rel="noreferrer">CFLE Africa</a>,
              and works through Country Coordinators, Lead Ambassadors, Associates and volunteers in each participating country.
            </p>
            <p>
              When people understand how money, credit, saving and investment work, they can plan with confidence and avoid costly mistakes.
              FAA brings people, communities and organisations together to make that knowledge easier to reach.
            </p>
            <p>Two flagship months anchor the year: April is Financial Literacy Month and October is Estate &amp; Gift Planning Awareness Month. You can take part as a member, volunteer, ambassador or partner. It starts with a short form.</p>
            <ArrowLink to="/about">Discover FAA</ArrowLink>
          </div>
        </div>
      </Reveal>

      {/* Programmes */}
      <Reveal as="section" className="section">
        <div className="container-page">
          <SectionHead eyebrow="Our Programmes" title="Six ways we build financial awareness." action={<ArrowLink to="/programmes">View All</ArrowLink>} />
          <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {programmes.map((p, i) => {
              const Icon = ICONS[i % ICONS.length]
              return (
                <Tilt key={p.slug} className="rounded-2xl p-1"><article className="group border-t-2 border-navy-900 pt-6">
                  <Icon className="mb-4 text-leaf-600" size={28} aria-hidden />
                  <h3 className="text-xl font-bold">{p.title}</h3>
                  <p className="mt-2 text-[0.97rem] text-ink-soft">{p.short}</p>
                  <Link to={`/programmes#${p.slug}`} className="link-arrow mt-4 text-[0.95rem]">
                    Learn More<span className="sr-only"> about {p.title}</span>
                  </Link>
                </article>
              </Tilt>
              )
            })}
          </div>
        </div>
      </Reveal>

      {/* Network */}
      <Reveal as="section" className="section bg-white pt-0">
        <div className="container-page">
          <SectionHead
            eyebrow="Our Network" title="Ten countries, developing at their own pace."
            lead="Select a country to see its profile and development status. We only show a status that is supported by verified information."
            action={<ArrowLink to="/network">Explore Countries</ArrowLink>}
          />
          <CountryExplorer countries={countries} compact />
        </div>
      </Reveal>

      {/* Kenya pilot */}
      <Reveal as="section" className="bg-navy-900 text-white">
        <div className="container-page grid items-center gap-8 py-16 sm:py-20 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-leaf-400">Kenya pilot</p>
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Kenya is the first chapter in development.</h2>
            <p className="mt-5 max-w-2xl text-lg text-white/80">
              Nairobi is the initial coordination and engagement hub for the Kenya Chapter. Over time, the chapter aims to support outreach across all 47 counties.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Link to="/network/kenya" className="btn-primary">Explore Kenya</Link>
          </div>
        </div>
      </Reveal>

      <MediaBand />

      {/* Get involved */}
      <Reveal as="section" className="section">
        <div className="container-page">
          <SectionHead eyebrow="Get involved" title="Three ways to take part." lead="Each route starts with a short form. Asking commits you to nothing." />
          <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-3">
            {[
              { t: 'Become a Member', d: 'Join the financial awareness community and tell us what you want to learn.', b: 'Register Now', to: '/join/member', primary: true },
              { t: 'Become an Ambassador', d: 'Express interest in supporting local outreach and country network development.', b: 'Apply Now', to: '/join/ambassador' },
              { t: 'Become a Partner', d: 'Explore collaboration opportunities with FAA.', b: 'Partner With Us', to: '/partners' },
            ].map((o) => (
              <div key={o.t} className="flex flex-col bg-white p-7 sm:p-9">
                <h3 className="text-2xl font-extrabold">{o.t}</h3>
                <p className="mt-3 flex-1 text-ink-soft">{o.d}</p>
                <Link to={o.to} className={`${o.primary ? 'btn-primary' : 'btn-outline'} mt-7 self-start`}>{o.b}</Link>
              </div>
            ))}
          </div>
          <p className="mt-5 text-ink-soft">
            Prefer to help in person? <Link className="font-semibold text-leaf-700 underline underline-offset-4" to="/join/volunteer">Become a Volunteer</Link>.
          </p>
        </div>
      </Reveal>

      {/* Resources and updates */}
      <Reveal as="section" className="section border-t border-line bg-navy-50">
        <div className="container-page">
          <SectionHead eyebrow="Resources and updates" title="Learn something new today." action={<ArrowLink to="/resources">View All</ArrowLink>} />
          <ul className="grid gap-x-10 gap-y-8 md:grid-cols-3">
            {news.map((n) => (
              <li key={n.id} className="border-t-2 border-leaf-600 pt-5">
                <p className="text-sm font-semibold text-leaf-700">Update · {new Date(n.published_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                <h3 className="mt-2 text-lg font-bold">{n.title}</h3>
                <p className="mt-2 text-[0.95rem] text-ink-soft">{n.body}</p>
              </li>
            ))}
            {resources.slice(0, Math.max(0, 3 - news.length)).map((r) => (
              <li key={r.id} className="border-t-2 border-navy-900 pt-5">
                <p className="text-sm font-semibold text-ink-mute">{r.category}</p>
                <h3 className="mt-2 text-lg font-bold">
                  <a href={r.url} target="_blank" rel="noreferrer" className="inline-flex items-start gap-2 hover:text-leaf-700">
                    {r.title}<ExternalLink size={16} className="mt-1.5 shrink-0" aria-label="(opens in a new tab)" />
                  </a>
                </h3>
                <p className="mt-2 text-[0.95rem] text-ink-soft">{r.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </>
  )
}
