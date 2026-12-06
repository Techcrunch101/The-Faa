import { Link } from 'react-router-dom'
import { ArrowRight, Building2, HandHeart, Megaphone, UserPlus } from 'lucide-react'
import { PageHeader, useTitle } from '../components/ui'

const OPTIONS = [
  { to: '/join/member', icon: UserPlus, t: 'Join as a Member', d: 'Join the community and complete a short needs assessment. Open to everyone; under-18s need guardian consent.', b: 'Register Now', primary: true },
  { to: '/join/ambassador', icon: Megaphone, t: 'Apply as an Ambassador', d: 'Support local outreach, engagement and country network development.', b: 'Apply Now' },
  { to: '/join/volunteer', icon: HandHeart, t: 'Volunteer', d: 'Help plan and run financial awareness activities in your community.', b: 'Become a Volunteer' },
  { to: '/partners', icon: Building2, t: 'Express Institutional Interest', d: 'For organisations that want to collaborate with FAA, TFAF and CFLE Africa.', b: 'Partner With Us' },
]

export default function Join() {
  useTitle('Join the Network', 'Choose how you would like to take part: member, ambassador, volunteer or institutional partner.')
  return (
    <>
      <PageHeader eyebrow="Join the Network" title="How would you like to take part?" lead="Choose the option that fits you. Each one has its own short form, and none commits you to anything." />
      <section className="section !pt-12"><div className="container-page max-w-4xl">
        <ul className="grid gap-5 sm:grid-cols-2">
          {OPTIONS.map((o) => (
            <li key={o.to}>
              <Link to={o.to} className={`group flex h-full flex-col rounded-3xl border-2 p-7 transition hover:-translate-y-0.5 hover:shadow-soft ${o.primary ? 'border-leaf-600 bg-leaf-50' : 'border-line bg-white hover:border-navy-900'}`}>
                <o.icon size={32} className="text-leaf-600" aria-hidden />
                <h2 className="mt-4 text-2xl font-extrabold">{o.t}</h2>
                <p className="mt-2 flex-1 text-ink-soft">{o.d}</p>
                <span className="mt-6 inline-flex items-center gap-2 font-bold text-leaf-700 transition group-hover:gap-3">{o.b}<ArrowRight size={18} aria-hidden /></span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-ink-soft">Not sure yet? <Link className="font-semibold text-leaf-700 underline underline-offset-4" to="/about">Read about FAA</Link> or <Link className="font-semibold text-leaf-700 underline underline-offset-4" to="/contact">Contact Us</Link>.</p>
      </div></section>
    </>
  )
}
