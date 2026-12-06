import { Link } from 'react-router-dom'
import { useTitle } from '../components/ui'

export default function NotFound() {
  useTitle('Page not found')
  return (
    <section className="section"><div className="container-page max-w-xl text-center">
      <p className="eyebrow">Error 404</p>
      <h1 className="h1 mt-3">We cannot find that page.</h1>
      <p className="lead mt-4">The link may be old or mistyped. Here are some good places to start.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/" className="btn-navy">Back to Home</Link>
        <Link to="/join" className="btn-primary">Join the Network</Link>
      </div>
    </div></section>
  )
}
