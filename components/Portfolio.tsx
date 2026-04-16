'use client'

import { useRef } from 'react'
import Image from 'next/image'
import RevealOnScroll from './RevealOnScroll'

const pairs = [
  {
    title: 'Kitchen Surfaces & Countertops',
    body: 'Grease-caked prep counters stripped, degreased, and sanitized to food-safe standards overnight.',
    before: { src: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=800&q=80', alt: 'Greasy kitchen surfaces before cleaning' },
    after:  { src: 'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=800&q=80', alt: 'Clean kitchen surfaces after Midnight Audit deep clean' },
  },
  {
    title: 'Cooking Line & Equipment',
    body: 'End-of-service cooking equipment deep cleaned with commercial degreasers — audit-ready by 6 AM.',
    before: { src: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&q=80', alt: 'Busy post-service cooking line before cleaning' },
    after:  { src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80', alt: 'Gleaming restaurant kitchen after overnight sanitation' },
  },
  {
    title: 'Full Kitchen Environment',
    body: 'From cluttered post-service chaos to an immaculate, inspection-ready kitchen. Every night, without fail.',
    before: { src: 'https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=800&q=80', alt: 'Busy restaurant kitchen during service before cleaning' },
    after:  { src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80', alt: 'Spotlessly clean kitchen after overnight service' },
  },
]

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 px-4 bg-midnight-800">
      <div className="max-w-6xl mx-auto">
        <RevealOnScroll className="text-center mb-14">
          <span className="text-brand-blue text-xs font-bold uppercase tracking-widest mb-3 block">Our Work</span>
          <h2 className="text-3xl md:text-4xl font-extrabold">The Midnight Difference.</h2>
          <p className="text-slate-400 mt-3 max-w-xl mx-auto">
            Every photo was taken in the same kitchen — before and after our team works through the night.
            Drag the slider to see the transformation.
          </p>
        </RevealOnScroll>

        <div className="grid md:grid-cols-3 gap-6">
          {pairs.map((pair, i) => (
            <RevealOnScroll key={pair.title} delay={i * 100}>
              <CompareSlider pair={pair} />
              <div className="mt-4 px-1">
                <h3 className="font-bold text-white text-sm mb-1">{pair.title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed">{pair.body}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        <RevealOnScroll className="text-center mt-8">
          <p className="text-slate-600 text-xs flex items-center justify-center gap-2">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 9l-3 3 3 3M9 5l3-3 3 3M15 19l-3 3-3-3M19 9l3 3-3 3M2 12h20M12 2v20" />
            </svg>
            Drag the slider left and right to compare
          </p>
        </RevealOnScroll>
      </div>
    </section>
  )
}

function CompareSlider({ pair }: { pair: (typeof pairs)[number] }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const clipRef      = useRef<HTMLDivElement>(null)
  const imgRef       = useRef<HTMLImageElement>(null)
  const dividerRef   = useRef<HTMLDivElement>(null)
  const handleRef    = useRef<HTMLDivElement>(null)
  const dragging     = useRef(false)

  function setPos(clientX: number) {
    const container = containerRef.current
    if (!container) return
    const rect = container.getBoundingClientRect()
    const pct  = Math.max(0.03, Math.min(0.97, (clientX - rect.left) / rect.width))
    if (clipRef.current)    clipRef.current.style.width   = `${pct * 100}%`
    if (imgRef.current)     imgRef.current.style.width    = `${100 / pct}%`
    if (dividerRef.current) dividerRef.current.style.left = `${pct * 100}%`
    if (handleRef.current)  handleRef.current.style.left  = `${pct * 100}%`
  }

  return (
    <div
      ref={containerRef}
      className="relative rounded-2xl overflow-hidden aspect-[4/3] cursor-ew-resize select-none shadow-2xl shadow-black/50"
      onMouseDown={(e) => { dragging.current = true; setPos(e.clientX) }}
      onMouseMove={(e) => { if (dragging.current) setPos(e.clientX) }}
      onMouseUp={()   => { dragging.current = false }}
      onMouseLeave={() => { dragging.current = false }}
      onTouchStart={(e) => { dragging.current = true; setPos(e.touches[0].clientX) }}
      onTouchMove={(e)  => { if (dragging.current) setPos(e.touches[0].clientX) }}
      onTouchEnd={()   => { dragging.current = false }}
    >
      {/* After image — full width base */}
      <Image
        src={pair.after.src}
        alt={pair.after.alt}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw, 33vw"
        draggable={false}
      />

      {/* Before image — clipped */}
      <div ref={clipRef} className="absolute inset-0 overflow-hidden" style={{ width: '50%' }}>
        <img
          ref={imgRef}
          src={pair.before.src}
          alt={pair.before.alt}
          className="absolute inset-0 h-full object-cover"
          style={{ width: '200%' }}
          draggable={false}
        />
      </div>

      {/* Divider */}
      <div ref={dividerRef} className="absolute top-0 bottom-0 w-0.5 bg-white/90 shadow-lg z-20 pointer-events-none" style={{ left: '50%' }} />

      {/* Handle */}
      <div
        ref={handleRef}
        className="absolute top-1/2 z-30 pointer-events-none"
        style={{ left: '50%', transform: 'translateX(-50%) translateY(-50%)' }}
      >
        <div className="w-9 h-9 rounded-full bg-white shadow-xl flex items-center justify-center">
          <svg className="w-5 h-5 text-midnight-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="15 18 9 12 15 6" /><polyline points="9 6 15 12 9 18" />
          </svg>
        </div>
      </div>

      {/* Labels */}
      <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-sm text-white text-xs font-bold uppercase tracking-wider pointer-events-none">
        Before
      </span>
      <span className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-lg bg-brand-green/80 backdrop-blur-sm text-white text-xs font-bold uppercase tracking-wider pointer-events-none">
        After
      </span>
    </div>
  )
}
