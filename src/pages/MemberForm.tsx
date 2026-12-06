import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ShieldAlert } from 'lucide-react'
import { PageHeader, DemoNotice, useTitle } from '../components/ui'
import {
  CheckGroup, Consent, CountryArea, ErrorSummary, Honeypot, PrivacyLink, RadioGroup, SelectField, Success, TextField,
} from '../components/forms'
import { ASSESSMENT, MINOR_AGE, type Answers, type Question } from '../data/assessment'
import { COUNTRY_BY_NAME } from '../data/countries'
import { isConfigured } from '../lib/supabase'
import { isEmail, isPhone, submitRegistration } from '../lib/submit'

const AGE_Q = ASSESSMENT[0].questions.find((q) => q.n === 3)!
// Steps: 0 = age and guardian check, 1..6 = the six sections, 7 = review
const REVIEW = 7
const STEP_TITLES = ['Before you start', ...ASSESSMENT.map((s) => s.title), 'Review and submit']

interface Guardian { name: string; relationship: string; email: string; phone: string; consent: boolean }
interface Consents { aggregate: boolean; updates: boolean; privacy: boolean; contact: boolean }

const str = (a: Answers, k: string) => (typeof a[k] === 'string' ? (a[k] as string) : '')
const arr = (a: Answers, k: string) => (Array.isArray(a[k]) ? (a[k] as string[]) : [])

export default function MemberForm() {
  useTitle('Join as a Member', 'Register as an FAA member and complete the community financial needs assessment.')
  const [params] = useSearchParams()
  const initialCountry = COUNTRY_BY_NAME[params.get('country') ?? ''] ? (params.get('country') as string) : ''

  const [step, setStep] = useState(0)
  const [a, setA] = useState<Answers>(initialCountry ? { q4: initialCountry } : {})
  const [g, setG] = useState<Guardian>({ name: '', relationship: '', email: '', phone: '', consent: false })
  const [c, setC] = useState<Consents>({ aggregate: false, updates: false, privacy: false, contact: false })
  const [trap, setTrap] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState('')
  const [done, setDone] = useState<{ demo: boolean } | null>(null)
  const heading = useRef<HTMLHeadingElement>(null)

  const isMinor = str(a, 'q3') === MINOR_AGE
  const set = (k: string, v: string | string[]) => { setA((p) => ({ ...p, [k]: v })); setErrors((e) => { if (!e[k]) return e; const n = { ...e }; delete n[k]; return n }) }

  useEffect(() => { heading.current?.focus(); window.scrollTo({ top: 0 }) }, [step])

  // --- validation -------------------------------------------------------------------------------------------
  const validateGate = () => {
    const e: Record<string, string> = {}
    if (!str(a, 'q3')) e.q3 = 'Please choose your age range.'
    if (isMinor) {
      if (!g.name.trim()) e['g-name'] = "Enter your parent or guardian's full name."
      if (!g.relationship) e['g-rel'] = 'Choose how they are related to you.'
      if (!isEmail(g.email) && !isPhone(g.phone)) e['g-email'] = 'Enter a valid email address or phone number for your parent or guardian.'
      if (!g.consent) e['g-consent'] = 'A parent or legal guardian must tick this box to continue.'
    }
    return e
  }

  const validateQuestion = (q: Question, e: Record<string, string>) => {
    if (q.n === 3) return
    if (q.n === 8) {
      const em = str(a, 'q8_email').trim(); const ph = str(a, 'q8_phone').trim()
      if (!em && !ph) e.q8_email = 'Enter an email address or a phone number.'
      if (em && !isEmail(em)) e.q8_email = 'This email address does not look right. Please check it.'
      if (ph && !isPhone(ph)) e.q8_phone = 'This phone number does not look right. Use digits, and a + for the country code if you have one.'
      return
    }
    if (!q.required) return
    const id = `q${q.n}`
    if (q.type === 'checkbox') { if (arr(a, id).length === 0) e[id] = 'Select at least one option.' }
    else if (q.type === 'country') { if (!str(a, id)) e['m-country'] = 'Please choose your country.' }
    else if (q.type === 'area') { if (!str(a, id).trim()) e['m-area'] = 'Please choose or type your area.' }
    else if (!str(a, id).trim()) e[id] = q.type === 'radio' ? 'Please choose one option.' : 'This question needs an answer.'
  }

  const validateSection = (idx: number) => {
    const e: Record<string, string> = {}
    ASSESSMENT[idx - 1].questions.forEach((q) => validateQuestion(q, e))
    return e
  }

  const next = () => {
    const e = step === 0 ? validateGate() : step <= 6 ? validateSection(step) : {}
    setErrors(e)
    if (Object.keys(e).length === 0) setStep((s) => Math.min(s + 1, REVIEW))
  }
  const back = () => { setErrors({}); setStep((s) => Math.max(s - 1, 0)) }

  const submit = async () => {
    const e: Record<string, string> = {}
    if (!c.aggregate) e['c-aggregate'] = 'We need your consent to use your answers in community planning.'
    if (!c.privacy) e['c-privacy'] = 'Please confirm that you agree to the Privacy Policy.'
    if (!c.contact) e['c-contact'] = 'We need your permission to contact you about membership.'
    setErrors(e)
    if (Object.keys(e).length) return
    if (trap) { setDone({ demo: false }); return } // bots: pretend success, store nothing
    setSending(true); setSendError('')
    const res = await submitRegistration({
      type: 'member', full_name: str(a, 'q1').trim(), email: str(a, 'q8_email').trim() || undefined, phone: str(a, 'q8_phone').trim() || undefined,
      country: str(a, 'q4'), admin_area: str(a, 'q5').trim(), age_range: str(a, 'q3'), organisation: str(a, 'q7').trim() || undefined,
      is_minor: isMinor,
      guardian_name: isMinor ? g.name.trim() : undefined, guardian_relationship: isMinor ? g.relationship : undefined,
      guardian_email: isMinor ? g.email.trim() || undefined : undefined, guardian_phone: isMinor ? g.phone.trim() || undefined : undefined,
      guardian_consent: isMinor ? g.consent : undefined,
      consent_aggregate: c.aggregate, consent_updates: isMinor ? false : c.updates, consent_privacy: c.privacy, consent_contact: c.contact,
      answers: { assessment_version: 1, ...a },
    })
    setSending(false)
    if (res.ok) setDone({ demo: Boolean(res.demo) }); else setSendError(res.error ?? 'Something went wrong.')
  }

  // --- render -----------------------------------------------------------------------------------------------
  const progress = useMemo(() => Math.round(((step + 1) / STEP_TITLES.length) * 100), [step])

  if (done) {
    return (
      <>
        <PageHeader eyebrow="Join as a Member" title="Registration received" />
        <section className="section"><div className="container-page">
          <Success title="Thank you for joining the network" demo={done.demo}>
            <p>We have received your registration and needs assessment.</p>
            {isMinor ? (
              <p>Because you are under 18, we will contact your parent or guardian to confirm consent before your membership is activated.</p>
            ) : (
              <p>A member of the team will be in touch about next steps. Your answers will help shape the programmes we offer first.</p>
            )}
          </Success>
        </div></section>
      </>
    )
  }

  return (
    <>
      <PageHeader eyebrow="Join as a Member" title="Member registration and needs assessment" lead="Thirty short questions in six sections. It takes about ten minutes, and you will see a summary before anything is sent." />
      <section className="section !pt-10"><div className="container-page max-w-3xl">
        {!isConfigured && <DemoNotice />}

        <nav aria-label="Registration progress" className="mb-8">
          <div className="flex items-baseline justify-between gap-4">
            <p className="text-sm font-semibold text-leaf-700">Step {step + 1} of {STEP_TITLES.length}</p>
            <p className="text-sm text-ink-mute">{progress}% complete</p>
          </div>
          <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-navy-100" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} aria-label="Registration progress">
            <div className="h-full rounded-full bg-leaf-600 transition-all duration-300" style={{ width: `${progress}%` }} />
          </div>
          <ol className="mt-3 hidden justify-between gap-1 text-xs text-ink-mute md:flex">
            {STEP_TITLES.map((t, i) => (
              <li key={t} aria-current={i === step ? 'step' : undefined} className={`flex-1 truncate pr-1 ${i === step ? 'font-bold text-navy-900' : i < step ? 'text-leaf-700' : ''}`}>
                {i + 1}. {i === 0 ? 'Start' : i === REVIEW ? 'Review' : t.split(' ').slice(0, 2).join(' ')}
              </li>
            ))}
          </ol>
        </nav>

        <h2 ref={heading} tabIndex={-1} className="text-2xl font-extrabold outline-none sm:text-3xl">
          {step >= 1 && step <= 6 ? `Section ${step}: ` : ''}{STEP_TITLES[step]}
        </h2>
        {step >= 1 && step <= 6 && <p className="mt-2 text-ink-soft">{ASSESSMENT[step - 1].intro}</p>}
        <p className="mt-2 text-sm text-ink-mute"><span aria-hidden className="text-red-600">*</span> Required. Please never share bank PINs, passwords or account details in this form.</p>

        <form noValidate onSubmit={(e) => e.preventDefault()} className="relative mt-8 space-y-7">
          <ErrorSummary errors={errors} />

          {step === 0 && <Gate a={a} set={set} g={g} setG={setG} errors={errors} isMinor={isMinor} clearErr={(k) => setErrors((e) => { const n = { ...e }; delete n[k]; return n })} />}

          {step >= 1 && step <= 6 && ASSESSMENT[step - 1].questions.map((q) => (
            <QuestionField key={q.n} q={q} a={a} set={set} errors={errors} isMinor={isMinor} goGate={() => setStep(0)} />
          ))}

          {step === REVIEW && (
            <Review a={a} isMinor={isMinor} g={g} go={setStep} c={c} setC={(p) => { setC((x) => ({ ...x, ...p })); setErrors({}) }} errors={errors} trap={trap} setTrap={setTrap} />
          )}

          {sendError && <p role="alert" className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-red-800">{sendError}</p>}

          <div className="flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:justify-between">
            {step > 0 ? <button type="button" className="btn-outline" onClick={back}><ArrowLeft size={18} aria-hidden />Back</button> : <Link to="/join" className="btn-outline">Back</Link>}
            {step < REVIEW ? (
              <button type="button" className="btn-primary" onClick={next}>Continue<ArrowRight size={18} aria-hidden /></button>
            ) : (
              <button type="button" className="btn-primary" onClick={submit} disabled={sending}>{sending ? 'Sending…' : 'Submit Registration'}</button>
            )}
          </div>
        </form>
      </div></section>
    </>
  )
}

/** Step 0: age range first, so a guardian can consent before any personal details are typed. */
function Gate({ a, set, g, setG, errors, isMinor, clearErr }: {
  a: Answers; set: (k: string, v: string | string[]) => void; g: Guardian; setG: (g: Guardian) => void
  errors: Record<string, string>; isMinor: boolean; clearErr: (k: string) => void
}) {
  const upd = (k: keyof Guardian, v: string | boolean, errKey: string) => { setG({ ...g, [k]: v }); clearErr(errKey) }
  return (
    <>
      <div className="rounded-2xl bg-navy-50 p-5 text-[0.97rem] text-ink-soft">
        <p><strong className="text-navy-900">What happens to your answers?</strong> They are used to plan programmes and, with your permission, to contact you about membership. You will see everything before you submit. Read our <PrivacyLink />.</p>
      </div>
      <RadioGroup id="q3" label={<><span className="mr-1 text-ink-mute">3.</span>{AGE_Q.label}</>} required options={AGE_Q.options!} value={str(a, 'q3')} onChange={(v) => set('q3', v)} error={errors.q3} />

      {isMinor && (
        <div className="space-y-6 rounded-2xl border-2 border-amber-300 bg-amber-50/60 p-5 sm:p-7">
          <div className="flex gap-3">
            <ShieldAlert className="mt-1 shrink-0 text-amber-700" aria-hidden />
            <div>
              <h3 className="text-xl font-extrabold">Parent or guardian consent</h3>
              <p className="mt-1 text-ink-soft">Because the person registering is under 18, a parent or legal guardian must complete this step <strong>before</strong> any personal details are entered. We will contact the guardian to confirm before membership is activated.</p>
            </div>
          </div>
          <TextField id="g-name" label="Parent or guardian's full name" required value={g.name} onChange={(v) => upd('name', v, 'g-name')} error={errors['g-name']} autoComplete="off" />
          <SelectField id="g-rel" label="Relationship to the young person" required value={g.relationship} onChange={(v) => upd('relationship', v, 'g-rel')} options={['Parent', 'Legal guardian']} error={errors['g-rel']} />
          <div className="grid gap-6 sm:grid-cols-2">
            <TextField id="g-email" label="Guardian's email address" type="email" inputMode="email" value={g.email} onChange={(v) => upd('email', v, 'g-email')} error={errors['g-email']} hint="Email or phone is required." />
            <TextField id="g-phone" label="Guardian's phone number" type="tel" inputMode="tel" value={g.phone} onChange={(v) => upd('phone', v, 'g-email')} />
          </div>
          <Consent id="g-consent" required checked={g.consent} onChange={(v) => upd('consent', v, 'g-consent')} error={errors['g-consent']}>
            I am this young person's parent or legal guardian. I consent to their taking part and to FAA collecting and using the information in this form as described in the Privacy Policy.
          </Consent>
        </div>
      )}
    </>
  )
}

function QuestionField({ q, a, set, errors, isMinor, goGate }: {
  q: Question; a: Answers; set: (k: string, v: string | string[]) => void; errors: Record<string, string>; isMinor: boolean; goGate: () => void
}) {
  const id = `q${q.n}`
  const num = <span className="mr-1 text-ink-mute">{q.n}.</span>
  const label = <>{num}{q.label}</>

  if (q.n === 3) {
    return (
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-navy-50 px-4 py-3">
        <p><span className="mr-1 text-ink-mute">3.</span><strong>Age range:</strong> {str(a, 'q3')}</p>
        <button type="button" className="font-semibold text-leaf-700 underline underline-offset-4" onClick={goGate}>Change</button>
      </div>
    )
  }
  if (q.type === 'country') {
    // Q4 and Q5 are rendered together so the country controls the area list.
    return (
      <CountryArea idPrefix="m" country={str(a, 'q4')} area={str(a, 'q5')} onCountry={(v) => set('q4', v)} onArea={(v) => set('q5', v)} errors={{ country: errors['m-country'], area: errors['m-area'] }} />
    )
  }
  if (q.type === 'area') return null
  if (q.type === 'contact') {
    return (
      <fieldset className="space-y-5">
        <legend className="label">{label}<span aria-hidden className="ml-0.5 text-red-600">*</span></legend>
        <span className="hint !mb-0">{isMinor ? "Please use your parent or guardian's contact details unless they agree you may use your own." : q.hint}</span>
        <TextField id="q8_phone" label="Phone number" type="tel" inputMode="tel" autoComplete="tel" value={str(a, 'q8_phone')} onChange={(v) => set('q8_phone', v)} error={errors.q8_phone} placeholder="+254 700 000 000" />
        <TextField id="q8_email" label="Email address" type="email" inputMode="email" autoComplete="email" value={str(a, 'q8_email')} onChange={(v) => set('q8_email', v)} error={errors.q8_email} placeholder="name@example.com" />
      </fieldset>
    )
  }
  if (q.type === 'text') return <TextField id={id} label={label} required={q.required} hint={q.hint === 'Optional' ? undefined : q.hint} value={str(a, id)} onChange={(v) => set(id, v)} error={errors[id]} autoComplete={q.n === 1 ? 'name' : 'organization'} />
  if (q.type === 'textarea') return <TextField id={id} label={label} required={q.required} multiline value={str(a, id)} onChange={(v) => set(id, v)} error={errors[id]} />
  if (q.type === 'radio') return <RadioGroup id={id} label={label} required={q.required} options={q.options!} value={str(a, id)} onChange={(v) => set(id, v)} error={errors[id]} />
  return <CheckGroup id={id} label={label} required={q.required} hint={q.hint} options={q.options!} value={arr(a, id)} onChange={(v) => set(id, v)} error={errors[id]} />
}

function Review({ a, isMinor, g, go, c, setC, errors, trap, setTrap }: {
  a: Answers; isMinor: boolean; g: Guardian; go: (n: number) => void; c: Consents; setC: (p: Partial<Consents>) => void
  errors: Record<string, string>; trap: string; setTrap: (v: string) => void
}) {
  const show = (q: Question) => {
    if (q.n === 8) return [str(a, 'q8_phone'), str(a, 'q8_email')].filter(Boolean).join(' · ')
    const v = a[`q${q.n}`]
    return Array.isArray(v) ? v.join(', ') : v || ''
  }
  return (
    <>
      <p className="text-ink-soft">Check your answers. Use <strong>Edit</strong> to change anything. Nothing has been sent yet.</p>
      {isMinor && (
        <div className="rounded-2xl border border-amber-300 bg-amber-50/60 p-5 text-[0.97rem]">
          <h3 className="font-bold">Guardian consent</h3>
          <p className="mt-1 text-ink-soft">{g.name} ({g.relationship}) · {[g.email, g.phone].filter(Boolean).join(' · ')}</p>
          <button type="button" className="mt-2 font-semibold text-leaf-700 underline underline-offset-4" onClick={() => go(0)}>Edit</button>
        </div>
      )}
      {ASSESSMENT.map((s) => (
        <section key={s.id} className="rounded-2xl border border-line p-5 sm:p-6" aria-labelledby={`rev-${s.id}`}>
          <div className="flex items-start justify-between gap-4">
            <h3 id={`rev-${s.id}`} className="text-lg font-bold">{s.id}. {s.title}</h3>
            <button type="button" className="shrink-0 font-semibold text-leaf-700 underline underline-offset-4" onClick={() => go(s.id)}>Edit<span className="sr-only"> section {s.id}</span></button>
          </div>
          <dl className="mt-4 space-y-3">
            {s.questions.filter((q) => q.type !== 'area').map((q) => {
              const q4q5 = q.type === 'country'
              const value = q4q5 ? [str(a, 'q4'), str(a, 'q5')].filter(Boolean).join(' → ') : show(q)
              return (
                <div key={q.n} className="grid gap-0.5 sm:grid-cols-5 sm:gap-4">
                  <dt className="text-sm text-ink-mute sm:col-span-3">{q.n}. {q.label}{q4q5 ? ' / ' + ASSESSMENT[0].questions[4].label : ''}</dt>
                  <dd className="font-semibold text-navy-900 sm:col-span-2">{value || <span className="font-normal text-ink-mute">Not answered</span>}</dd>
                </div>
              )
            })}
          </dl>
        </section>
      ))}

      <fieldset className="space-y-3">
        <legend className="mb-1 text-xl font-extrabold">Consent</legend>
        <Consent id="c-aggregate" required checked={c.aggregate} onChange={(v) => setC({ aggregate: v })} error={errors['c-aggregate']}>
          I consent to my responses being used in aggregated community needs assessments and programme planning.
        </Consent>
        <Consent id="c-privacy" required checked={c.privacy} onChange={(v) => setC({ privacy: v })} error={errors['c-privacy']}>
          I have read and agree to the <PrivacyLink />.
        </Consent>
        <Consent id="c-contact" required checked={c.contact} onChange={(v) => setC({ contact: v })} error={errors['c-contact']}>
          I give permission for FAA to contact {isMinor ? 'me or my parent or guardian' : 'me'} about membership-related activities.
        </Consent>
        {!isMinor && (
          <Consent id="c-updates" checked={c.updates} onChange={(v) => setC({ updates: v })}>
            I would like to receive community updates.
          </Consent>
        )}
      </fieldset>
      <Honeypot value={trap} onChange={setTrap} />
    </>
  )
}
