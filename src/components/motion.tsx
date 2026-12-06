import { useEffect, useRef, useState, type ElementType, type ReactNode, type PointerEvent } from 'react'

/** Fades and lifts a block into view once, when it is scrolled to. Does nothing for people who prefer reduced motion. */
export function Reveal({ as: Tag = 'div', className = '', children, delay = 0 }: { as?: ElementType; className?: string; children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLElement>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') { setSeen(true); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <Tag ref={ref} className={`reveal ${seen ? 'reveal-in' : ''} ${className}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>{children}</Tag>
}

/** Gentle 3D tilt that follows the pointer. Purely decorative. */
export function Tilt({ className = '', children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return
    const el = ref.current; if (!el) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--ry', `${x * 7}deg`); el.style.setProperty('--rx', `${-y * 7}deg`)
  }
  const leave = () => { ref.current?.style.setProperty('--ry', '0deg'); ref.current?.style.setProperty('--rx', '0deg') }
  return <div ref={ref} onPointerMove={move} onPointerLeave={leave} className={`tilt ${className}`}>{children}</div>
}

/** Shows a photo only if the file exists in /public, so empty slots never leave a broken image. */
export function OptionalPhoto({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const [ok, setOk] = useState(false)
  return <img src={src} alt={ok ? alt : ''} loading="lazy" onLoad={() => setOk(true)} onError={() => setOk(false)} className={`${ok ? '' : 'hidden'} ${className}`} />
}

/** Shows a video only if /public/videos/<name>.mp4 exists. */
export function OptionalVideo({ src, poster, title }: { src: string; poster?: string; title: string }) {
  const [ok, setOk] = useState(false)
  return (
    <video src={src} poster={poster} controls preload="metadata" playsInline aria-label={title}
      onLoadedMetadata={() => setOk(true)} onError={() => setOk(false)}
      className={`${ok ? '' : 'hidden'} aspect-video w-full rounded-3xl bg-navy-900 shadow-soft`} />
  )
}

/** "In pictures" band. It stays invisible until you add files to /public/images/photos (1.jpg to 4.jpg) or /public/videos/faa-intro.mp4. */
export function MediaBand() {
  const [n, setN] = useState(0)
  const [video, setVideo] = useState(false)
  return (
    <section className={n || video ? 'section' : 'hidden'} aria-label="Photos and video">
      <div className="container-page">
        <p className="eyebrow mb-3">In pictures</p>
        <h2 className="h2 mb-8 max-w-2xl">FAA in the community.</h2>
        <video src="/videos/faa-intro.mp4" controls preload="metadata" playsInline aria-label="FAA introduction video"
          onLoadedMetadata={() => setVideo(true)} className={`${video ? 'mb-6' : 'hidden'} aspect-video w-full rounded-3xl bg-navy-900 shadow-soft`} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <img key={i} src={`/images/photos/${i}.jpg`} alt="" loading="lazy" onLoad={() => setN((c) => c + 1)} onError={(e) => { e.currentTarget.style.display = 'none' }}
              className="aspect-[4/5] w-full rounded-2xl object-cover" />
          ))}
        </div>
      </div>
    </section>
  )
}
