import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHeader, DemoNotice, useTitle } from '../components/ui'
import { CheckGroup, Consent, CountryArea, ErrorSummary, Honeypot, PrivacyLink, RadioGroup, SelectField, Success, TextField } from '../components/forms'
import { isConfigured } from '../lib/supabase'
import { isEmail, isPhone, submitRegistration, type RegistrationType } from '../lib/submit'
import { COUNTRIES, OTHER_COUNTRY } from '../data/countries'

export interface FieldDef {
  key: string
  label: string
  type: 'text' | 'email' | 'tel' | 'textarea' | 'select' | 'radio' | 'checkbox' | 'country-area' | 'country'
  required?: boolean
  options?: string[]
  hint?: string
  /** Stored in a dedicated column instead of the answers JSON. */
  column?: 'full_name' | 'email' | 'phone' | 'organisation'
}

export interface FormConfig {
  type: RegistrationType
  title: string
  eyebrow: string
  lead: string
  pageTitle: string
  fields: FieldDef[]
  adultOnly?: boolean
  submitLabel: string
  successTitle: string
  successBody: string
  note?: string
}

type Val = string | string[]

export default function SimpleRegistration({ cfg }: { cfg: FormConfig }) {
  useTitle(cfg.pageTitle, cfg.lead)
  const [v, setV] = useState<Record<string, Val>>({})
  const [adult, setAdult] = useState(false)
  const [privacy, setPrivacy] = useState(false)
  const [contact, setContact] = useState(false)
  const [updates, setUpdates] = useState(false)
  const [trap, setTrap] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState('')
  const [done, setDone] = useState<{ demo: boolean } | null>(null)

  const s = (k: string) => (typeof v[k] === 'string' ? (v[k] as string) : '')
  const arr = (k: string) => (Array.isArray(v[k]) ? (v[k] as string[]) : [])
  const set = (k: string, val: Val) => { setV((p) => ({ ...p, [k]: val })); setErrors((e) => { if (!e[k]) return e; const n = { ...e }; delete n[k]; return n }) }

  const submit = async () => {
    const e: Record<string, string> = {}
    for (const f of cfg.fields) {
      if (f.type === 'country-area') {
        if (f.required && !s('country')) e['f-country'] = 'Please choose your country.'
        if (f.required && !s('admin_area').trim()) e['f-area'] = 'Please choose or type your area.'
      } else if (f.type === 'checkbox') {
        if (f.required && arr(f.key).length === 0) e[f.key] = 'Select at least one option.'
      } else {
        const val = s(f.key).trim()
        if (f.required && !val) e[f.key] = 'This field is required.'
        else if (val && f.type === 'email' && !isEmail(val)) e[f.key] = 'This email address does not look right. Please check it.'
        else if (val && f.type === 'tel' && !isPhone(val)) e[f.key] = 'This phone number does not look right.'
      }
    }
    if (cfg.adultOnly && !adult) e['f-adult'] = 'Please confirm that you are 18 or older.'
    if (!privacy) e['f-privacy'] = 'Please confirm that you agree to the Privacy Policy.'
    if (!contact) e['f-contact'] = 'We need your permission to contact you about this application.'
    setErrors(e)
    if (Object.keys(e).length) return
    if (trap) { setDone({ demo: false }); return }

    const answers: Record<string, unknown> = {}
    const cols: Record<string, string> = {}
    for (const f of cfg.fields) {
      if (f.type === 'country-area' || f.type === 'country') continue
      if (f.column) cols[f.column] = s(f.key).trim()
      else answers[f.key] = f.type === 'checkbox' ? arr(f.key) : s(f.key).trim()
    }
    if (cfg.adultOnly) answers.confirmed_adult = true
    setSending(true); setSendError('')
    const res = await submitRegistration({
      type: cfg.type, full_name: cols.full_name || cols.organisation || '', email: cols.email || undefined, phone: cols.phone || undefined,
      organisation: cols.organisation || undefined, country: s('country') || undefined, admin_area: s('admin_area').trim() || undefined,
      consent_privacy: privacy, consent_contact: contact, consent_updates: updates, answers,
    })
    setSending(false)
    if (res.ok) setDone({ demo: Boolean(res.demo) }); else setSendError(res.error ?? 'Something went wrong.')
  }

  if (done) {
    return (
      <>
        <PageHeader eyebrow={cfg.eyebrow} title="Submission received" />
        <section className="section"><div className="container-page"><Success title={cfg.successTitle} demo={done.demo}><p>{cfg.successBody}</p></Success></div></section>
      </>
    )
  }

  return (
    <>
      <PageHeader eyebrow={cfg.eyebrow} title={cfg.title} lead={cfg.lead} />
      <section className="section !pt-10"><div className="container-page max-w-3xl">
        {!isConfigured && <DemoNotice />}
        <p className="mb-6 text-sm text-ink-mute"><span aria-hidden className="text-red-600">*</span> Required. Please never share bank PINs, passwords or account details.</p>
        <form noValidate onSubmit={(ev) => { ev.preventDefault(); submit() }} className="relative space-y-7">
          <ErrorSummary errors={errors} />
          {cfg.fields.map((f) => {
            if (f.type === 'country-area') {
              return <CountryArea key={f.key} idPrefix="f" country={s('country')} area={s('admin_area')} onCountry={(x) => set('country', x)} onArea={(x) => set('admin_area', x)} errors={{ country: errors['f-country'], area: errors['f-area'] }} requiredCountry={f.required} requiredArea={f.required} />
            }
            if (f.type === 'country') {
              return <SelectField key={f.key} id={f.key} label={f.label} required={f.required} hint={f.hint} value={s('country')} onChange={(x) => set('country', x)} error={errors[f.key]} options={[...COUNTRIES.map((c) => c.name), 'Several countries / Pan-African', OTHER_COUNTRY]} placeholder="Select a country" />
            }
            if (f.type === 'select') return <SelectField key={f.key} id={f.key} label={f.label} required={f.required} hint={f.hint} value={s(f.key)} onChange={(x) => set(f.key, x)} options={f.options!} error={errors[f.key]} />
            if (f.type === 'radio') return <RadioGroup key={f.key} id={f.key} label={f.label} required={f.required} hint={f.hint} value={s(f.key)} onChange={(x) => set(f.key, x)} options={f.options!} error={errors[f.key]} />
            if (f.type === 'checkbox') return <CheckGroup key={f.key} id={f.key} label={f.label} required={f.required} hint={f.hint} value={arr(f.key)} onChange={(x) => set(f.key, x)} options={f.options!} error={errors[f.key]} />
            return (
              <TextField
                key={f.key} id={f.key} label={f.label} required={f.required} hint={f.hint} multiline={f.type === 'textarea'} type={f.type === 'textarea' ? 'text' : f.type}
                inputMode={f.type === 'tel' ? 'tel' : f.type === 'email' ? 'email' : undefined}
                autoComplete={f.column === 'full_name' ? 'name' : f.type === 'email' ? 'email' : f.type === 'tel' ? 'tel' : undefined}
                value={s(f.key)} onChange={(x) => set(f.key, x)} error={errors[f.key]}
              />
            )
          })}

          <fieldset className="space-y-3 border-t border-line pt-7">
            <legend className="mb-1 text-xl font-extrabold">Consent</legend>
            {cfg.adultOnly && (
              <Consent id="f-adult" required checked={adult} onChange={(x) => { setAdult(x); setErrors((e) => ({ ...e, 'f-adult': '' })) }} error={errors['f-adult']}>
                I am 18 or older. <span className="text-ink-mute">(If you are under 18, please <Link className="underline" to="/join/member">join as a member</Link> with guardian consent.)</span>
              </Consent>
            )}
            <Consent id="f-privacy" required checked={privacy} onChange={setPrivacy} error={errors['f-privacy']}>I have read and agree to the <PrivacyLink />.</Consent>
            <Consent id="f-contact" required checked={contact} onChange={setContact} error={errors['f-contact']}>I give permission for FAA to contact me about this application.</Consent>
            <Consent id="f-updates" checked={updates} onChange={setUpdates}>I would like to receive community updates.</Consent>
          </fieldset>

          {cfg.note && <p className="rounded-xl bg-navy-50 px-4 py-3 text-[0.95rem] text-ink-soft">{cfg.note}</p>}
          <Honeypot value={trap} onChange={setTrap} />
          {sendError && <p role="alert" className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-red-800">{sendError}</p>}
          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
            <Link to="/join" className="btn-outline">Back</Link>
            <button type="submit" className="btn-primary" disabled={sending}>{sending ? 'Sending…' : cfg.submitLabel}</button>
          </div>
        </form>
      </div></section>
    </>
  )
}
