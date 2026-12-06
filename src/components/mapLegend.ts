import type { CountryStatus } from '../data/countries'

export const FILL: Record<CountryStatus, string> = {
  network_country: '#8FA9D6',
  network_development: '#F2D58A',
  chapter_development: '#6AB82A',
  pilot_chapter: '#3E9B2A',
  active_chapter: '#1B6B34',
}

export const MAP_LEGEND: { status: CountryStatus; color: string }[] = (Object.keys(FILL) as CountryStatus[]).map((s) => ({ status: s, color: FILL[s] }))
