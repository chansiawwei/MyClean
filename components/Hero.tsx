import RevealOnScroll from './RevealOnScroll'

export default function Hero() {
  return (
    <section className="hero-bg noise relative min-h-screen flex flex-col items-center justify-center px-4 pt-28 pb-20 overflow-hidden">
      {/* Grid lines */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
        aria-hidden="true"
      />
      {/* Orbs */}
      <div className="absolute top-1/3 left-1/4 w-72 h-72 rounded-full bg-brand-blue/10 blur-3xl pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-brand-green/8 blur-3xl pointer-events-none" aria-hidden="true" />

      <div className="relative max-w-4xl mx-auto text-center">
        {/* Badge */}
        <RevealOnScroll>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-brand-blue/30 bg-brand-blue/10 text-brand-blue text-xs font-semibold mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-pulse-slow inline-block" />
            Available Tonight · Klang Valley, Malaysia
          </div>
        </RevealOnScroll>

        {/* Headline */}
        <RevealOnScroll delay={100}>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.08] tracking-tight mb-6">
            Your Kitchen,{' '}
            <span className="block bg-gradient-to-r from-brand-blue via-sky-300 to-brand-green bg-clip-text text-transparent">
              Audit-Ready
            </span>
            by Morning.
          </h1>
        </RevealOnScroll>

        {/* Sub */}
        <RevealOnScroll delay={200}>
          <p className="text-slate-400 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-10">
            We deep-clean and sanitize your F&amp;B establishment every night while you sleep —
            so you never have to worry about a health inspection again.
          </p>
        </RevealOnScroll>

        {/* CTA group */}
        <RevealOnScroll delay={300}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl bg-brand-blue hover:bg-sky-400 text-white font-bold text-base transition-all duration-200 cursor-pointer shadow-lg shadow-sky-500/20 hover:shadow-sky-400/30"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              Book a Free Night Trial
            </a>
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl border border-white/10 hover:border-white/20 bg-white/[0.04] hover:bg-white/[0.07] text-white font-semibold text-base transition-all duration-200 cursor-pointer"
            >
              See How It Works
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </a>
          </div>
        </RevealOnScroll>

        {/* Trust strip */}
        <RevealOnScroll delay={400}>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500">
            {[
              'Ministry of Health compliant chemicals',
              '11 PM – 6 AM operations, zero disruption',
              'Before & after photo report every night',
            ].map((text) => (
              <span key={text} className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-brand-green flex-shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {text}
              </span>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  )
}
