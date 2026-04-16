import RevealOnScroll from './RevealOnScroll'

const painPoints = [
  'Fatigue-driven cleaning misses hidden grease build-up that inspectors catch immediately',
  'One failed DBKL audit can cost you your operating licence — and weeks of lost revenue',
  'A single hygiene review on Google or social media can devastate months of brand building',
]

export default function Problem() {
  return (
    <section className="py-24 px-4 bg-midnight-900">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Pain points */}
        <RevealOnScroll>
          <span className="text-brand-blue text-xs font-bold uppercase tracking-widest mb-3 block">The Problem</span>
          <h2 className="text-3xl md:text-4xl font-extrabold leading-tight mb-6">
            Your closing staff are exhausted.<br />
            <span className="text-slate-400">Your kitchen suffers for it.</span>
          </h2>
          <p className="text-slate-400 text-base leading-relaxed mb-8">
            After a 12-hour shift, asking kitchen staff to deep-clean exhaust hoods, grease traps,
            and cold storage is a recipe for shortcuts. And shortcuts fail health audits.
          </p>
          <ul className="space-y-4">
            {painPoints.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <div className="mt-0.5 w-6 h-6 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center flex-shrink-0">
                  <svg className="w-3 h-3 text-red-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">{point}</p>
              </li>
            ))}
          </ul>
        </RevealOnScroll>

        {/* Stat cards */}
        <RevealOnScroll delay={200}>
          <div className="grid grid-cols-2 gap-4">
            <div className="glow-border rounded-2xl card-glass p-6 hover-lift cursor-default col-span-2">
              <p className="text-5xl font-extrabold stat-glow text-brand-blue mb-2">73%</p>
              <p className="text-slate-400 text-sm leading-relaxed">
                of Malaysian restaurant health violations are linked to inadequate after-hours cleaning procedures
              </p>
            </div>
            <div className="rounded-2xl card-glass p-5 border border-white/[0.06] hover-lift cursor-default">
              <p className="text-3xl font-extrabold text-white mb-1">RM 5K+</p>
              <p className="text-slate-500 text-xs leading-relaxed">average cost per failed health audit (fines + rectification)</p>
            </div>
            <div className="rounded-2xl card-glass p-5 border border-white/[0.06] hover-lift cursor-default">
              <p className="text-3xl font-extrabold text-white mb-1">4.8x</p>
              <p className="text-slate-500 text-xs leading-relaxed">higher staff turnover in kitchens tasked with late-night cleaning duties</p>
            </div>
          </div>
        </RevealOnScroll>

      </div>
    </section>
  )
}
