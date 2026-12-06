export const cx = (...a: (string | false | null | undefined)[]) => a.filter(Boolean).join(' ')
export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())
// Loose phone check: 7-15 digits, optional +, spaces, dashes, brackets
export const isPhone = (v: string) => {
  const d = v.replace(/[^\d]/g, '')
  return /^[\d+\s().-]+$/.test(v.trim()) && d.length >= 7 && d.length <= 15
}
export const fmtDate = (iso?: string | null) =>
  iso ? new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : ''
