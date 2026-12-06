import { useEffect, useRef, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import { COUNTRIES, COUNTRY_BY_NAME, OTHER_COUNTRY } from '../data/countries'

export const Req = ({ required }: { required?: boolean }) =>
  required ? (
    <>
      <span aria-hidden className="ml-0.5 text-red-600">*</span>
      <span className="sr-only"> (required)</span>
    </>
  ) : (
    <span className="ml-2 text-sm font-normal text-ink-mute">(optional)</span>
  )

const Err = ({ id, msg }: { id: string; msg?: string }) =>
  msg ? <p id={`${id}-err`} role="alert" className="mt-1.5 text-sm font-medium text-red-700">{msg}</p> : null

interface Base { id: string; label: ReactNode; required?: boolean; hint?: string; error?: string }

export function TextField({ id, label, required, hint, error, value, onChange, type = 'text', autoComplete, inputMode, placeholder, multiline, maxLength }: Base & {
  value: string; onChange: (v: string) => void; type?: string; autoComplete?: string; inputMode?: 'text' | 'tel' | 'email' | 'numeric'; placeholder?: string; multiline?: boolean; maxLength?: number
}) {
  const common = {
    id, value, required: undefined, maxLength: maxLength ?? (multiline ? 2000 : 200), placeholder, 'aria-invalid': error ? true : undefined,
    'aria-describedby': [hint ? `${id}-hint` : '', error ? `${id}-err` : ''].filter(Boolean).join(' ') || undefined,
    className: 'input',
  } as const
  return (
    <div>
      <label htmlFor={id} className="label">{label}<Req required={required} /></label>
      {hint && <span id={`${id}-hint`} className="hint">{hint}</span>}
      {multiline ? (
        <textarea {...common} rows={4} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input {...common} type={type} autoComplete={autoComplete} inputMode={inputMode} onChange={(e) => onChange(e.target.value)} />
      )}
      <Err id={id} msg={error} />
    </div>
  )
}

export function SelectField({ id, label, required, hint, error, value, onChange, options, placeholder = 'Select an option', disabled }: Base & {
  value: string; onChange: (v: string) => void; options: string[]; placeholder?: string; disabled?: boolean
}) {
  return (
    <div>
      <label htmlFor={id} className="label">{label}<Req required={required} /></label>
      {hint && <span id={`${id}-hint`} className="hint">{hint}</span>}
      <select
        id={id} value={value} disabled={disabled} onChange={(e) => onChange(e.target.value)} className="input appearance-auto"
        aria-invalid={error ? true : undefined} aria-describedby={[hint ? `${id}-hint` : '', error ? `${id}-err` : ''].filter(Boolean).join(' ') || undefined}
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (<option key={o} value={o}>{o}</option>))}
      </select>
      <Err id={id} msg={error} />
    </div>
  )
}

export function RadioGroup({ id, label, required, hint, error, value, onChange, options }: Base & { value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <fieldset aria-describedby={error ? `${id}-err` : undefined} id={id} tabIndex={-1} className="outline-none">
      <legend className="label">{label}<Req required={required} /></legend>
      {hint && <span className="hint">{hint}</span>}
      <div className={`grid gap-2.5 ${options.length > 4 ? 'sm:grid-cols-2' : ''}`}>
        {options.map((o) => (
          <label key={o} className="choice">
            <input type="radio" name={id} value={o} checked={value === o} onChange={() => onChange(o)} />
            <span>{o}</span>
          </label>
        ))}
      </div>
      <Err id={id} msg={error} />
    </fieldset>
  )
}

export function CheckGroup({ id, label, required, hint, error, value, onChange, options }: Base & { value: string[]; onChange: (v: string[]) => void; options: string[] }) {
  const toggle = (o: string) => onChange(value.includes(o) ? value.filter((x) => x !== o) : [...value, o])
  return (
    <fieldset aria-describedby={error ? `${id}-err` : undefined} id={id} tabIndex={-1} className="outline-none">
      <legend className="label">{label}<Req required={required} /></legend>
      {hint && <span className="hint">{hint}</span>}
      <div className="grid gap-2.5 sm:grid-cols-2">
        {options.map((o) => (
          <label key={o} className="choice">
            <input type="checkbox" checked={value.includes(o)} onChange={() => toggle(o)} />
            <span>{o}</span>
          </label>
        ))}
      </div>
      <Err id={id} msg={error} />
    </fieldset>
  )
}

export function Consent({ id, checked, onChange, children, required, error }: { id: string; checked: boolean; onChange: (v: boolean) => void; children: ReactNode; required?: boolean; error?: string }) {
  return (
    <div>
      <label htmlFor={id} className="choice !items-start">
        <input id={id} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-0.5" aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-err` : undefined} />
        <span>{children}{required ? <><span aria-hidden className="ml-0.5 text-red-600">*</span><span className="sr-only"> (required)</span></> : <span className="ml-2 text-sm text-ink-mute">(optional)</span>}</span>
      </label>
      <Err id={id} msg={error} />
    </div>
  )
}

/** Country decides which administrative areas are offered. Kenya shows the 47 counties. */
export function CountryArea({ idPrefix, country, area, onCountry, onArea, errors, requiredCountry = true, requiredArea = true }: {
  idPrefix: string; country: string; area: string; onCountry: (v: string) => void; onArea: (v: string) => void
  errors?: { country?: string; area?: string }; requiredCountry?: boolean; requiredArea?: boolean
}) {
  const c = COUNTRY_BY_NAME[country]
  return (
    <>
      <SelectField
        id={`${idPrefix}-country`} label="Which country do you currently reside in?" required={requiredCountry} error={errors?.country}
        value={country} onChange={(v) => { onCountry(v); onArea('') }} options={[...COUNTRIES.map((x) => x.name), OTHER_COUNTRY]} placeholder="Select your country"
      />
      {c ? (
        <SelectField
          id={`${idPrefix}-area`} label={`Which ${c.divisionLabel.toLowerCase()} do you live in?`} required={requiredArea} error={errors?.area}
          hint={country === 'Kenya' ? 'All 47 counties are listed.' : undefined}
          value={area} onChange={onArea} options={c.divisions} placeholder={`Select your ${c.divisionLabel.toLowerCase()}`}
        />
      ) : (
        <TextField
          id={`${idPrefix}-area`} label="Which county, region, province, district or equivalent administrative area do you live in?" required={requiredArea}
          error={errors?.area} value={area} onChange={onArea} hint={country ? 'Type the name of your area.' : 'Choose your country first, or type your area.'}
        />
      )}
    </>
  )
}

/** Hidden field that humans never see. Bots tend to fill it in. */
export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>Leave this field empty<input tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} /></label>
    </div>
  )
}

export function ErrorSummary({ errors, title = 'Please fix the following before continuing:' }: { errors: Record<string, string>; title?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const keys = Object.keys(errors)
  useEffect(() => { if (keys.length) ref.current?.focus() }, [keys.length]) // eslint-disable-line react-hooks/exhaustive-deps
  if (!keys.length) return null
  return (
    <div ref={ref} tabIndex={-1} role="alert" className="mb-6 rounded-2xl border border-red-300 bg-red-50 p-5 outline-none">
      <p className="font-bold text-red-800">{title}</p>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-red-800">
        {keys.map((k) => (
          <li key={k}>
            <a href={`#${k}`} className="underline" onClick={(e) => { e.preventDefault(); const t = document.getElementById(k); t?.scrollIntoView({ block: 'center' }); (t as HTMLElement | null)?.focus() }}>
              {errors[k]}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Success({ title, children, demo }: { title: string; children: ReactNode; demo?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => { ref.current?.focus(); window.scrollTo({ top: 0 }) }, [])
  return (
    <div ref={ref} tabIndex={-1} role="status" className="mx-auto max-w-2xl rounded-3xl border border-leaf-100 bg-leaf-50 p-8 text-center outline-none sm:p-12">
      <CheckCircle2 className="mx-auto text-leaf-600" size={56} aria-hidden />
      <h2 className="mt-5 text-3xl font-extrabold">{title}</h2>
      <div className="mt-4 space-y-3 text-lg text-ink-soft">{children}</div>
      {demo && <p className="mt-5 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-900">Demo mode: the database is not connected, so this was not saved.</p>}
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/" className="btn-navy">Back to Home</Link>
        <Link to="/network" className="btn-outline">Explore Countries</Link>
      </div>
    </div>
  )
}

export const PrivacyLink = () => <Link to="/privacy" target="_blank" className="font-semibold text-leaf-700 underline underline-offset-4">Privacy Policy</Link>
