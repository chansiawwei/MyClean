import RevealOnScroll from './RevealOnScroll'

const services = [
  {
    tag: 'Nightly',
    tagColor: 'text-brand-blue',
    iconColor: 'bg-brand-blue/15',
    title: 'Standard Sweep & Sanitize',
    description:
      'Comprehensive surface cleaning across all dining areas, kitchen floor degreasing, bin removal, and sanitation spray-down. Completed before 6 AM every night.',
    features: [
      'Dining area + kitchen floors',
      'Surface disinfection (food-safe agents)',
      'Nightly photo report via WhatsApp',
    ],
    featured: false,
    icon: (
      <svg className="w-5 h-5 text-brand-blue" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 22l4-4m0 0L18.5 6.5a2.121 2.121 0 000-3L17 2a2.121 2.121 0 00-3 0L7 7m0 11l-4-4" /><path d="M7 7l3 3" />
      </svg>
    ),
  },
  {
    tag: 'Deep Clean',
    tagColor: 'text-brand-green',
    iconColor: 'bg-brand-green/15',
    title: 'Audit-Ready Deep Clean',
    description:
      'Intensive full-kitchen overhaul targeting exhaust hoods, commercial deep fryers, behind-equipment grease traps, and cold storage units. Scheduled weekly or bi-weekly.',
    features: [
      'Exhaust hood & duct degreasing',
      'Grease trap & drainage flush',
      'Cold storage & walk-in units',
      'QC Lead digital sign-off checklist',
    ],
    featured: true,
    icon: (
      <svg className="w-5 h-5 text-brand-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><polyline points="9 12 11 14 15 10" />
      </svg>
    ),
  },
  {
    tag: 'Emergency',
    tagColor: 'text-red-400',
    iconColor: 'bg-red-500/10',
    title: 'Post-Incident Rapid Response',
    description:
      'Same-night emergency dispatch for pest control aftermath, localized contamination events, or pre-inspection situations. We mobilize within 2 hours.',
    features: [
      '2-hour emergency mobilization',
      'Contamination containment protocol',
      'Compliance documentation provided',
    ],
    featured: false,
    icon: (
      <svg className="w-5 h-5 text-red-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
    ),
  },
]

export default function Services() {
  return (
    <section id="services" className="py-24 px-4 bg-midnight-800 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-brand-blue/5 blur-3xl rounded-full pointer-events-none" aria-hidden="true" />

      <div className="relative max-w-6xl mx-auto">
        <RevealOnScroll className="text-center mb-14">
          <span className="text-brand-blue text-xs font-bold uppercase tracking-widest mb-3 block">Services Portfolio</span>
          <h2 className="text-3xl md:text-4xl font-extrabold">Everything your kitchen needs. Nothing it doesn&apos;t.</h2>
        </RevealOnScroll>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <RevealOnScroll key={s.title} delay={i * 100}>
              <article
                className={`h-full hover-lift cursor-default ${
                  s.featured
                    ? 'relative rounded-2xl p-px overflow-hidden'
                    : s.tag === 'Emergency'
                    ? 'rounded-2xl card-glass border border-white/[0.06] p-7'
                    : 'glow-border rounded-2xl card-glass p-7'
                }`}
                style={
                  s.featured
                    ? { background: 'linear-gradient(135deg, #0EA5E9 0%, #10B981 100%)' }
                    : undefined
                }
              >
                {s.featured ? (
                  <div className="rounded-2xl bg-midnight-800 p-7 h-full relative">
                    <span className="absolute top-5 right-5 px-2.5 py-1 rounded-full bg-brand-blue/20 text-brand-blue text-[10px] font-bold uppercase tracking-wider">
                      Most Popular
                    </span>
                    <ServiceContent s={s} />
                  </div>
                ) : (
                  <ServiceContent s={s} />
                )}
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}

function ServiceContent({ s }: { s: (typeof services)[number] }) {
  return (
    <>
      <div className={`w-11 h-11 rounded-xl ${s.iconColor} flex items-center justify-center mb-5`}>
        {s.icon}
      </div>
      <span className={`text-xs font-semibold ${s.tagColor} uppercase tracking-widest mb-2 block`}>{s.tag}</span>
      <h3 className="text-lg font-bold text-white mb-3">{s.title}</h3>
      <p className="text-slate-400 text-sm leading-relaxed mb-5">{s.description}</p>
      <ul className="space-y-2 text-sm text-slate-400">
        {s.features.map((f) => (
          <li key={f} className="flex items-center gap-2">
            <svg className="w-4 h-4 text-brand-green flex-shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {f}
          </li>
        ))}
      </ul>
    </>
  )
}
