/** Animated 3D "growth" scene built from the logo's rising bars and swoosh. Pure CSS/SVG, no images. */
const BARS = [32, 48, 64, 82, 100]

export default function GrowthScene() {
  return (
    <div className="relative flex w-full flex-col overflow-hidden rounded-3xl bg-navy-900 p-7 text-white shadow-soft sm:p-9 lg:aspect-[5/6]" aria-hidden>
      <div className="scene-glow" />
      <div className="relative flex flex-1 items-end justify-center pb-4 pt-10" style={{ perspective: '900px' }}>
        <div className="scene" style={{ transformStyle: 'preserve-3d' }}>
          {BARS.map((h, i) => (
            <div key={h} className="bar" style={{ height: `${h * 1.9}px`, animationDelay: `${i * 160}ms` }}>
              <span className="face front" /><span className="face side" /><span className="face top" />
            </div>
          ))}
        </div>
        <svg className="swoosh" viewBox="0 0 300 120" fill="none">
          <path d="M6 112 C 90 96, 190 62, 292 8" stroke="#7BC043" strokeWidth="5" strokeLinecap="round" />
          <path d="M292 8 L 276 10 M292 8 L 285 22" stroke="#7BC043" strokeWidth="5" strokeLinecap="round" />
        </svg>
        <span className="orb orb-a" /><span className="orb orb-b" />
      </div>
      <div className="relative">
        <p className="text-3xl font-extrabold leading-[1.1] sm:text-4xl">Educate. <span className="text-leaf-400">Empower.</span> Thrive.</p>
        <ul className="mt-5 space-y-2 border-t border-white/20 pt-4 text-[0.92rem] text-white/85">
          <li><span className="font-bold text-leaf-400">April</span> · Financial Literacy Month</li>
          <li><span className="font-bold text-leaf-400">October</span> · Estate &amp; Gift Planning Awareness Month</li>
        </ul>
      </div>
    </div>
  )
}
