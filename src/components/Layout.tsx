import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Menu, X, Mail, Phone } from 'lucide-react'
import { NAV, SITE } from '../data/site'

function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const link = ({ isActive }: { isActive: boolean }) =>
    `rounded-full px-3.5 py-2 text-[0.95rem] font-semibold transition ${isActive ? 'text-leaf-700' : 'text-navy-900 hover:text-leaf-600'}`

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="container-page flex h-[72px] items-center justify-between gap-4">
        <Link to="/" aria-label="Financial Awareness Associates, home" className="shrink-0">
          <img src="/faa-logo.png" alt="Financial Awareness Associates. Educate, Empower, Thrive." className="h-12 w-auto sm:h-14" width="118" height="56" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === '/'} className={link}>{n.label}</NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/join" className="btn-primary hidden !min-h-[44px] !px-5 !py-2.5 sm:inline-flex">Join the Network</Link>
          <button
            type="button" className="btn-ghost lg:hidden" aria-expanded={open} aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 top-[72px] bottom-0 overflow-y-auto bg-white lg:hidden">
          <nav aria-label="Mobile" className="container-page flex flex-col py-4">
            {NAV.map((n) => (
              <NavLink
                key={n.to} to={n.to} end={n.to === '/'}
                className={({ isActive }) => `border-b border-line py-4 text-xl font-semibold ${isActive ? 'text-leaf-700' : 'text-navy-900'}`}
              >
                {n.label}
              </NavLink>
            ))}
            <Link to="/join" className="btn-primary mt-6 w-full">Join the Network</Link>
          </nav>
        </div>
      )}
    </header>
  )
}

function Footer() {
  return (
    <footer className="bg-navy-950 text-white/80">
      <div className="container-page grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="inline-block rounded-xl bg-white px-4 py-2.5">
            <img src="/faa-logo.png" alt="Financial Awareness Associates" className="h-11 w-auto" width="93" height="44" loading="lazy" />
          </div>
          <p className="mt-5 max-w-md text-[0.95rem] leading-relaxed">
            Financial Awareness Associates (FAA) is the implementation and mobilisation arm of the Improving Financial Awareness and Financial Literacy Movement,
            jointly powered and supervised by The Financial Awareness Foundation (TFAF) and{' '}
            <a className="font-semibold text-white underline decoration-leaf-400 underline-offset-4 hover:text-leaf-400" href={SITE.parentUrl} target="_blank" rel="noreferrer">
              {SITE.parent}
            </a>
            .
          </p>
          <p className="mt-4 text-sm font-semibold tracking-wide text-leaf-400">One movement. Many champions. One shared mission.</p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-white">Explore</h2>
          <ul className="space-y-2.5 text-[0.95rem]">
            {NAV.slice(1).map((n) => (<li key={n.to}><Link className="hover:text-leaf-400" to={n.to}>{n.label}</Link></li>))}
            <li><Link className="hover:text-leaf-400" to="/join">Join the Network</Link></li>
            <li><Link className="hover:text-leaf-400" to="/partners">Partner With Us</Link></li>
          </ul>
        </nav>

        <div className="md:col-span-4">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-white">Contact</h2>
          <ul className="space-y-2.5 text-[0.95rem]">
            <li className="flex items-center gap-2.5"><Mail size={16} aria-hidden /><a className="hover:text-leaf-400" href={`mailto:${SITE.email}`}>Email us</a></li>
            <li className="flex items-center gap-2.5"><Phone size={16} aria-hidden /><a className="hover:text-leaf-400" href={SITE.phoneHref}>Call us</a></li>
          </ul>
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[0.95rem]">
            {SITE.social.map((s) => (<li key={s.label}><a className="hover:text-leaf-400" href={s.href} target="_blank" rel="noreferrer">{s.label}</a></li>))}
          </ul>
          <p className="mt-2 text-xs text-white/50">Social links are CFLE Africa's channels.</p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-5 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Financial Awareness Associates. Powered by TFAF and {SITE.parent}.</p>
          <p className="flex gap-5">
            <Link className="hover:text-white" to="/privacy">Privacy Policy</Link>
            <Link className="hover:text-white" to="/terms">Terms of Use</Link>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default function Layout() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-navy-900 focus:px-4 focus:py-3 focus:text-white">
        Skip to main content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
