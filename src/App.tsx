import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Network from './pages/Network'
import Kenya from './pages/Kenya'
import Programmes from './pages/Programmes'
import Resources from './pages/Resources'
import Contact from './pages/Contact'
import Join from './pages/Join'
import MemberForm from './pages/MemberForm'
import { AmbassadorForm, PartnerForm, VolunteerForm } from './pages/forms-config'
import { Privacy, Terms } from './pages/Legal'
import NotFound from './pages/NotFound'

// The administration interface is a separate, lazily loaded bundle. Public visitors never download it.
const AdminApp = lazy(() => import('./admin/AdminApp'))

export default function App() {
  return (
    <Routes>
      <Route path="/admin/*" element={<Suspense fallback={<p className="p-10 text-ink-soft">Loading…</p>}><AdminApp /></Suspense>} />
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="network" element={<Network />} />
        <Route path="network/kenya" element={<Kenya />} />
        <Route path="programmes" element={<Programmes />} />
        <Route path="resources" element={<Resources />} />
        <Route path="contact" element={<Contact />} />
        <Route path="join" element={<Join />} />
        <Route path="join/member" element={<MemberForm />} />
        <Route path="join/ambassador" element={<AmbassadorForm />} />
        <Route path="join/volunteer" element={<VolunteerForm />} />
        <Route path="join/partner" element={<PartnerForm />} />
        <Route path="partners" element={<PartnerForm />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="terms" element={<Terms />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
