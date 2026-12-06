import { useEffect, useState } from 'react'
import { COUNTRIES, type Country, type CountryStatus, type Representative } from '../data/countries'
import { PROGRAMMES, type Programme } from '../data/programmes'
import { STARTER_RESOURCES, type Resource } from '../data/resources'
import { isConfigured, supabase } from './supabase'

/**
 * Each hook starts from verified built-in content, so pages render instantly and work before the database is set up.
 * When Supabase is connected, rows published from the admin area override the built-in values.
 */

export function useCountries(): Country[] {
  const [list, setList] = useState<Country[]>(COUNTRIES)
  useEffect(() => {
    if (!isConfigured) return
    let alive = true
    supabase.from('countries').select('slug,status,intro,activities,representatives').then(({ data }) => {
      if (!alive || !data) return
      setList(
        COUNTRIES.map((c) => {
          const d = data.find((r) => r.slug === c.slug)
          if (!d) return c
          const reps = (Array.isArray(d.representatives) ? d.representatives : []) as Representative[]
          return {
            ...c,
            status: (d.status as CountryStatus) ?? c.status,
            intro: d.intro || c.intro,
            activities: Array.isArray(d.activities) ? (d.activities as string[]) : c.activities,
            // Only people marked "verified" by an administrator are shown publicly.
            representatives: reps.filter((r) => r.verified && r.name?.trim()),
          }
        }),
      )
    })
    return () => { alive = false }
  }, [])
  return list
}

export function useProgrammes(): Programme[] {
  const [list, setList] = useState<Programme[]>(PROGRAMMES)
  useEffect(() => {
    if (!isConfigured) return
    let alive = true
    supabase.from('programmes').select('slug,title,short,serves,activities,participate,published').then(({ data }) => {
      if (!alive || !data || !data.length) return
      setList(
        PROGRAMMES.flatMap((p) => {
          const r = data.find((x) => x.slug === p.slug)
          if (!r) return [p]
          if (!r.published) return []
          return [{ ...p, title: r.title, short: r.short, serves: r.serves, participate: r.participate, activities: Array.isArray(r.activities) ? (r.activities as string[]) : p.activities }]
        }),
      )
    })
    return () => { alive = false }
  }, [])
  return list
}

interface ResourceRow { id: string; title: string; category: string; summary: string | null; url: string; source: string | null; kind: 'resource' | 'announcement'; published_at: string | null }

function useResourceRows(): ResourceRow[] | null {
  const [rows, setRows] = useState<ResourceRow[] | null>(null)
  useEffect(() => {
    if (!isConfigured) return
    let alive = true
    supabase.from('resources').select('id,title,category,summary,url,source,kind,published_at').eq('published', true)
      .order('published_at', { ascending: false, nullsFirst: false })
      .then(({ data }) => { if (alive && data) setRows(data as ResourceRow[]) })
    return () => { alive = false }
  }, [])
  return rows
}

export function useResources(): Resource[] {
  const rows = useResourceRows()
  const items = rows?.filter((r) => r.kind === 'resource')
  if (!items || items.length === 0) return STARTER_RESOURCES
  return items.map((r) => ({ id: r.id, title: r.title, category: r.category, description: r.summary ?? '', url: r.url, source: r.source ?? '', published: r.published_at ?? undefined }))
}

export interface Announcement { id: string; title: string; body: string; url?: string | null; published_at: string }

export function useAnnouncements(): Announcement[] {
  const rows = useResourceRows()
  return (rows ?? []).filter((r) => r.kind === 'announcement').map((r) => ({ id: r.id, title: r.title, body: r.summary ?? '', url: r.url, published_at: r.published_at ?? new Date().toISOString() }))
}
