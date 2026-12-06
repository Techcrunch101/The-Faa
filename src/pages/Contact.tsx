import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Mail, Phone } from 'lucide-react'
import { DemoNotice, PageHeader, useTitle } from '../components/ui'
import { Consent, ErrorSummary, Honeypot, PrivacyLink, RadioGroup, SelectField, Success, TextField } from '../components/forms'
import { COUNTRIES } from '../data/countries'
import { SITE } from '../data/site'
import { isConfigured } from '../lib/supabase'
import { isEmail, submitContact } from '../lib/submit'

const TOPICS = ['General enquiries', 'Partnership enquiries', 'Country network enquiries']

export default function Contact() {
  useTitle('Contact', 'Contact Financial Awareness Associates for general, partnership or country network enquiries.')
  const [params] = useSearchParams()
  const t = params.get('topic') ?? ''
  const [topic, setTopic] = useState(TOPICS.includes(t) ? t : 'General enquiries')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [country, setCountry] = useState(COUNTRIES.some((c) => c.name === params.get('country')) ? (params.get('country') as string) : '')
  const [message, setMessage] = useState('')
  const [privacy, setPrivacy] = useState(false)
  const [trap, setTrap] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState('')
  const [done, setDone] = useState<{ demo: boolean } | null>(null)

  const submit = async () => {
    const e: Record<string, string> = {}
    if (!name.trim()) e.name = 'Please enter your name.'
    if (!email.trim()) e.email = 'Please enter your email address.'
    else if (!isEmail(email)) e.email = 'This email address does not look right. Please check it.'
    if (!message.trim()) e.message = 'Please write a message.'
    else if (message.trim().length < 5) e.message = 'Please write a little more (at least 5 characters).'
    if (!privacy) e.privacy = 'Please confirm that you agree to the Privacy Policy.'
    setErrors(e)
    if (Object.keys(e).length) return
    if (trap) { setDone({ demo: false }); return }
    setSending(true); setSendError('')
    const res = await submitContact({ name: name.trim(), email: email.trim(), topic, country: country || undefined, message: message.trim() })
    setSending(false)
    if (res.ok) setDone({ demo: Boolean(res.demo) }); else setSendError(res.error ?? 'Something went wrong.')
  }

  return (
    <>
      <PageHeader eyebrow="Contact" title="We would like to hear from you." lead="Choose a topic, write your message, and we will reply by email." />
      <section className="section !pt-12"><div className="container-page grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {done ? (
            <Success title="Message sent" demo={done.demo}><p>Thank you. We have received your message and will reply by email.</p></Success>
          ) : (
            <form noValidate onSubmit={(ev) => { ev.preventDefault(); submit() }} className="relative space-y-6">
              {!isConfigured && <DemoNotice />}
              <ErrorSummary errors={errors} />
              <RadioGroup id="topic" label="What is your message about?" required options={TOPICS} value={topic} onChange={setTopic} />
              <TextField id="name" label="Your name" required autoComplete="name" value={name} onChange={(v) => { setName(v); setErrors((x) => ({ ...x, name: '' })) }} error={errors.name} />
              <TextField id="email" label="Email address" required type="email" inputMode="email" autoComplete="email" value={email} onChange={(v) => { setEmail(v); setErrors((x) => ({ ...x, email: '' })) }} error={errors.email} />
              {topic === 'Country network enquiries' && <SelectField id="country" label="Which country is this about?" value={country} onChange={setCountry} options={COUNTRIES.map((c) => c.name)} />}
              <TextField id="message" label="Your message" required multiline value={message} onChange={(v) => { setMessage(v); setErrors((x) => ({ ...x, message: '' })) }} error={errors.message} hint="Please do not include bank details, PINs or passwords." />
              <Consent id="privacy" required checked={privacy} onChange={(v) => { setPrivacy(v); setErrors((x) => ({ ...x, privacy: '' })) }} error={errors.privacy}>I have read and agree to the <PrivacyLink />.</Consent>
              <Honeypot value={trap} onChange={setTrap} />
              {sendError && <p role="alert" className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-red-800">{sendError}</p>}
              <button type="submit" className="btn-primary" disabled={sending}>{sending ? 'Sending…' : 'Contact Us'}</button>
            </form>
          )}
        </div>

        <aside className="space-y-8 lg:col-span-5">
          <div>
            <h2 className="text-xl font-extrabold">Official contacts</h2>
            <ul className="mt-4 space-y-3">
              <li className="flex items-center gap-3"><Mail size={18} className="text-leaf-600" aria-hidden /><a className="font-semibold hover:text-leaf-700" href={`mailto:${SITE.email}`}>Email us</a></li>
              <li className="flex items-center gap-3"><Phone size={18} className="text-leaf-600" aria-hidden /><a className="font-semibold hover:text-leaf-700" href={SITE.phoneHref}>Call us</a></li>
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-extrabold">Follow</h2>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">{SITE.social.map((s) => (<li key={s.label}><a className="font-semibold text-leaf-700 underline underline-offset-4" href={s.href} target="_blank" rel="noreferrer">{s.label}</a></li>))}</ul>
            <p className="mt-2 text-sm text-ink-mute">These are CFLE Africa's channels.</p>
          </div>
          <div className="rounded-2xl bg-navy-50 p-6">
            <h2 className="text-lg font-bold">Looking to join?</h2>
            <p className="mt-1 text-ink-soft">Registration has its own forms for members, ambassadors, volunteers and partners.</p>
            <Link to="/join" className="btn-primary mt-4">Join the Network</Link>
          </div>
        </aside>
      </div></section>
    </>
  )
}
