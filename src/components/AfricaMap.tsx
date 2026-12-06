import { useEffect, useRef } from 'react'
import L from 'leaflet'
import { feature } from 'topojson-client'
import type { Topology } from 'topojson-specification'
import atlas from 'world-atlas/countries-110m.json'
import type { Country } from '../data/countries'

import { FILL } from './mapLegend'
const BASE = '#E8EDF4'
const AFRICA_BOUNDS: L.LatLngBoundsLiteral = [[-35.5, -19], [37.8, 52]]

interface Props {
  countries: Country[]
  selected?: string
  onSelect: (slug: string) => void
  height?: string
}

export default function AfricaMap({ countries, selected, onSelect, height = 'h-[380px] sm:h-[520px]' }: Props) {
  const el = useRef<HTMLDivElement>(null)
  const map = useRef<L.Map | null>(null)
  const layers = useRef<Record<string, L.Path>>({})
  const latest = useRef({ countries, selected, onSelect })
  latest.current = { countries, selected, onSelect }

  const styleFor = (name: string): L.PathOptions => {
    const c = latest.current.countries.find((x) => x.mapName === name)
    if (!c) return { fillColor: BASE, fillOpacity: 1, color: '#FFFFFF', weight: 0.8 }
    const isSel = c.slug === latest.current.selected
    return { fillColor: FILL[c.status], fillOpacity: 1, color: isSel ? '#0A1F44' : '#FFFFFF', weight: isSel ? 2.5 : 1.2 }
  }

  useEffect(() => {
    if (!el.current || map.current) return
    const m = L.map(el.current, {
      zoomControl: true, attributionControl: false, scrollWheelZoom: false, dragging: !L.Browser.mobile,
      zoomSnap: 0.25, doubleClickZoom: true, keyboard: false, worldCopyJump: false,
    })
    m.fitBounds(AFRICA_BOUNDS)
    m.setMinZoom(m.getZoom() - 0.25)
    m.setMaxBounds(L.latLngBounds(AFRICA_BOUNDS).pad(0.25))
    map.current = m

    const topo = atlas as unknown as Topology
    const fc = feature(topo, topo.objects.countries) as GeoJSON.FeatureCollection<GeoJSON.Geometry, { name: string }>
    L.geoJSON(fc, {
      style: (f) => styleFor(f?.properties.name ?? ''),
      onEachFeature: (f, layer) => {
        const name = f.properties.name
        const c = latest.current.countries.find((x) => x.mapName === name)
        if (!c) return
        layers.current[c.slug] = layer as L.Path
        layer.bindTooltip(c.name, { sticky: true, direction: 'top', className: 'faa-tip' })
        layer.on('click', () => latest.current.onSelect(c.slug))
        layer.on('mouseover', () => (layer as L.Path).setStyle({ weight: 2.5, color: '#0A1F44' }))
        layer.on('mouseout', () => (layer as L.Path).setStyle(styleFor(name)))
        ;(layer as L.Path).getElement()?.setAttribute('style', 'cursor:pointer')
      },
    }).addTo(m)
    // Network countries sit above their neighbours so borders stay crisp.
    Object.values(layers.current).forEach((l) => l.bringToFront())

    const ro = new ResizeObserver(() => m.invalidateSize())
    ro.observe(el.current)
    return () => { ro.disconnect(); m.remove(); map.current = null; layers.current = {} }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    for (const c of countries) layers.current[c.slug]?.setStyle(styleFor(c.mapName))
    if (selected) layers.current[selected]?.bringToFront()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [countries, selected])

  return (
    <div className={`relative w-full overflow-hidden rounded-3xl border border-line bg-navy-50 ${height}`}>
      <div ref={el} className="h-full w-full !bg-navy-50" role="application" aria-label="Interactive map of Africa. Use the country list below the map for keyboard access." />
    </div>
  )
}
