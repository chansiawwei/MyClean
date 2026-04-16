import RevealOnScroll from './RevealOnScroll'

const values = [
  {
    icon: (
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    ),
    iconBg: 'bg-brand-blue/15',
    iconColor: 'text-brand-blue',
    title: 'Precision',
    body: 'A 47-point digital checklist leaves nothing to memory or fatigue. Every surface is accounted for, every night.',
  },
  {
    icon: (
      <>
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </>
    ),
    iconBg: 'bg-brand-green/15',
    iconColor: 'text-brand-green',
    title: 'Reliability',
    body: 'Strict 11 PM – 6 AM operations. Your opening team never waits. Your QC report is there before sunrise, every single day.',
  },
  {
    icon: (
      <>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    iconBg: 'bg-violet-500/10',
    iconColor: 'text-violet-400',
    title: 'Trained Teams',
    body: 'Every cleaner goes through F&B-specific sanitation training before their first deployment. No shortcuts, no on-the-job learning.',
  },
]

const team = [
  { initials: 'AH', name: 'Ahmad Haziq', role: 'Founder & Operations Lead', color: 'from-brand-blue to-sky-400' },
  { initials: 'SK', name: 'Siti Khadijah', role: 'Head of Quality Control', color: 'from-brand-green to-emerald-400' },
  { initials: 'RN', name: 'Rajan Nair', role: 'Client Success Manager', color: 'from-violet-500 to-purple-400' },
]

export default function AboutUs() {
  return (
    <section id="about" className="py-24 px-4 bg-midnight-900">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <RevealOnScroll className="text-center mb-16">
          <span className="text-brand-blue text-xs font-bold uppercase tracking-widest mb-3 block">About Us</span>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
            Built for one purpose.<br />
            <span className="bg-gradient-to-r from-brand-blue to-brand-green bg-clip-text text-transparent">
              Protecting Malaysian kitchens.
            </span>
          </h2>
          <p className="text-slate-400 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
            Midnight Audit was founded on a simple observation: restaurants pour everything into their food and
            their guests — and are left exhausted when it comes to sanitation. We built a company that exists
            solely to carry that burden, so F&amp;B owners can focus on what they do best.
          </p>
        </RevealOnScroll>

        {/* Mission + image side-by-side */}
        <div className="grid md:grid-cols-2 gap-10 items-center mb-20">
          <RevealOnScroll>
            <div className="glow-border rounded-2xl card-glass p-8">
              <span className="text-brand-blue text-xs font-bold uppercase tracking-widest mb-3 block">Our Mission</span>
              <p className="text-white text-xl font-semibold leading-relaxed mb-6">
                &ldquo;To safeguard the reputation and operational licences of Malaysian F&amp;B establishments
                through rigorous, specialized after-hours sanitation.&rdquo;
              </p>
              <div className="border-t border-white/[0.08] pt-6 space-y-3 text-sm text-slate-400">
                <p className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-brand-green flex-shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Based in Klang Valley, serving the Greater KL area
                </p>
                <p className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-brand-green flex-shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  SSM-registered Malaysian company
                </p>
                <p className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-brand-green flex-shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Only MOH-approved, food-safe cleaning agents used
                </p>
                <p className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-brand-green flex-shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  HACCP-aligned procedures for all deep-clean services
                </p>
              </div>
            </div>
          </RevealOnScroll>

          {/* Stats grid */}
          <RevealOnScroll delay={200}>
            <div className="grid grid-cols-2 gap-4">
              {[
                { num: '11PM', label: 'We clock in when you clock out', sub: 'Every night, 365 days a year' },
                { num: '100%', label: 'F&B-focused', sub: 'We never clean offices or retail' },
                { num: '47pt', label: 'QC Checklist', sub: 'Digitally signed off every visit' },
                { num: '2hr', label: 'Emergency Response', sub: 'Same-night rapid dispatch' },
              ].map(({ num, label, sub }) => (
                <div key={label} className="rounded-2xl card-glass border border-white/[0.06] p-5 hover-lift cursor-default">
                  <p className="text-2xl font-extrabold text-white mb-1 stat-glow">{num}</p>
                  <p className="text-slate-300 text-xs font-semibold mb-0.5">{label}</p>
                  <p className="text-slate-600 text-xs">{sub}</p>
                </div>
              ))}
            </div>
          </RevealOnScroll>
        </div>

        {/* Values */}
        <RevealOnScroll className="mb-16">
          <h3 className="text-xl font-bold text-white text-center mb-8">What we stand for</h3>
          <div className="grid md:grid-cols-3 gap-5">
            {values.map((v, i) => (
              <RevealOnScroll key={v.title} delay={i * 100}>
                <div className="rounded-2xl card-glass border border-white/[0.06] p-6 hover-lift cursor-default">
                  <div className={`w-10 h-10 rounded-xl ${v.iconBg} flex items-center justify-center mb-4`}>
                    <svg className={`w-5 h-5 ${v.iconColor}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      {v.icon}
                    </svg>
                  </div>
                  <h4 className="font-bold text-white mb-2">{v.title}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">{v.body}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </RevealOnScroll>

        {/* Team */}
        <RevealOnScroll>
          <h3 className="text-xl font-bold text-white text-center mb-8">The team behind your clean kitchen</h3>
          <div className="grid sm:grid-cols-3 gap-5 max-w-2xl mx-auto">
            {team.map((member, i) => (
              <RevealOnScroll key={member.name} delay={i * 100}>
                <div className="rounded-2xl card-glass border border-white/[0.06] p-6 text-center hover-lift cursor-default">
                  <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${member.color} flex items-center justify-center text-white font-bold text-lg mx-auto mb-3`}>
                    {member.initials}
                  </div>
                  <p className="text-white font-semibold text-sm">{member.name}</p>
                  <p className="text-slate-500 text-xs mt-1">{member.role}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </RevealOnScroll>

      </div>
    </section>
  )
}
