import { FRAMEWORK as F } from '../data/framework'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** Year-at-a-glance bars drawn from the framework's annual implementation cycle. Scrolls sideways on small screens. */
export function YearCycle() {
  return (
    <div className="overflow-x-auto rounded-3xl border border-line bg-white p-5 sm:p-7" role="group" aria-label="The FAA year at a glance">
      <div className="min-w-[640px]">
        <div className="grid grid-cols-[13rem_repeat(12,1fr)] gap-y-2 text-sm">
          <span />
          {MONTHS.map((m, i) => (<span key={m} className={`text-center text-xs font-semibold ${i === 3 || i === 9 ? 'text-leaf-700' : 'text-ink-mute'}`}>{m}</span>))}
          {F.cycle.map((c) => (
            <div key={c.label} className="contents">
              <span className={`self-center pr-3 text-[0.8rem] leading-tight ${c.flagship ? 'font-bold text-navy-900' : 'text-ink-soft'}`}>{c.label}</span>
              <span className="relative col-span-12 h-7 self-center rounded bg-navy-50/60" style={{ gridColumn: '2 / span 12' }}>
                <span className={`absolute inset-y-0 rounded ${c.flagship ? 'bg-leaf-600' : 'bg-navy-800/80'}`} style={{ left: `${((c.from - 1) / 12) * 100}%`, width: `${((c.to - c.from + 1) / 12) * 100}%` }} />
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
