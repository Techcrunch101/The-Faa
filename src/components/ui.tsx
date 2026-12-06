import { useEffect, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { STATUS_LABEL, type CountryStatus } from '../data/countries'
import { FLAGS } from '../data/flags'

export function useTitle(title?: string, description?: string) {
  useEffect(() => {
    document.title = title
      ? `${title} | Financial Awareness Associates (FAA)`
      : 'Financial Awareness Associates (FAA) | Building a Financially Informed Africa'
    if (description) document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [title, description])
}

export function PageHeader({ eyebrow, title, lead, children }: { eyebrow?: string; title: string; lead?: string; children?: ReactNode }) {
  return (
    <section className="border-b border-line bg-navy-50">
      <div className="container-page py-14 sm:py-20">
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <h1 className="h1 max-w-3xl">{title}</h1>
        {lead && <p className="lead mt-5 max-w-2xl">{lead}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  )
}

export function SectionHead({ eyebrow, title, lead, action }: { eyebrow?: string; title: string; lead?: string; action?: ReactNode }) {
  return (
    <div className="mb-10 flex flex-col gap-4 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <h2 className="h2">{title}</h2>
        {lead && <p className="lead mt-4">{lead}</p>}
      </div>
      {action}
    </div>
  )
}

export function ArrowLink({ to, children, external }: { to: string; children: ReactNode; external?: boolean }) {
  const cls = 'link-arrow'
  return external ? (
    <a className={cls} href={to} target="_blank" rel="noreferrer">{children}<ArrowRight size={18} aria-hidden /></a>
  ) : (
    <Link className={cls} to={to}>{children}<ArrowRight size={18} aria-hidden /></Link>
  )
}

const STATUS_STYLE: Record<CountryStatus, string> = {
  network_country: 'bg-navy-50 text-navy-800 ring-navy-100',
  network_development: 'bg-amber-50 text-amber-900 ring-amber-200',
  chapter_development: 'bg-leaf-50 text-leaf-700 ring-leaf-100',
  pilot_chapter: 'bg-leaf-100 text-leaf-700 ring-leaf-400/40',
  active_chapter: 'bg-leaf-600 text-white ring-leaf-700',
}

export function StatusBadge({ status }: { status: CountryStatus }) {
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold ring-1 ring-inset ${STATUS_STYLE[status]}`}>
      {STATUS_LABEL[status]}
    </span>
  )
}

export function Flag({ iso2, name, size = 'md' }: { iso2: string; name: string; size?: 'sm' | 'md' | 'lg' }) {
  const dim = size === 'lg' ? 'h-9 w-12' : size === 'sm' ? 'h-4 w-6' : 'h-6 w-8'
  return <img src={FLAGS[iso2]} alt={`Flag of ${name}`} width={48} height={36} loading="lazy" className={`${dim} inline-block shrink-0 rounded-[3px] object-cover shadow-[0_0_0_1px_rgba(10,31,68,.12)]`} />
}

export function DemoNotice() {
  return (
    <p role="status" className="mb-6 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
      Demo mode: the database is not connected, so nothing you submit is saved.
    </p>
  )
}

export function Notice({ tone = 'info', children }: { tone?: 'info' | 'warn' | 'success'; children: ReactNode }) {
  const cls = tone === 'warn' ? 'border-amber-300 bg-amber-50 text-amber-900' : tone === 'success' ? 'border-leaf-100 bg-leaf-50 text-leaf-700' : 'border-navy-100 bg-navy-50 text-navy-800'
  return <p role={tone === 'warn' ? 'note' : 'status'} className={`rounded-xl border px-4 py-3 text-sm font-medium ${cls}`}>{children}</p>
}
