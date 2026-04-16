import RevealOnScroll from './RevealOnScroll'

const steps = [
  {
    number: '1',
    time: '11:00 PM',
    timeColor: 'text-brand-blue',
    bgColor: 'bg-brand-blue',
    title: 'Your team closes up & leaves',
    body: 'Your staff finishes service and heads home to rest. Our team is already on the way.',
    connector: true,
  },
  {
    number: '2',
    time: '11:30 PM – 4:00 AM',
    timeColor: 'text-sky-300',
    bgColor: 'bg-midnight-600 border-2 border-brand-blue/40',
    title: 'Our 3-person pod goes to work',
    body: 'Commercial steam cleaners, food-safe degreasers, and our 47-point digital checklist. Every surface, drain, and hood gets the treatment.',
    connector: true,
  },
  {
    number: '3',
    time: '4:30 AM',
    timeColor: 'text-slate-400',
    bgColor: 'bg-midnight-600 border-2 border-brand-blue/40',
    title: 'QC Lead signs off & sends report',
    body: 'The Quality Control Lead completes the digital checklist and fires a before/after photo report directly to your WhatsApp before sunrise.',
    connector: true,
  },
  {
    number: '✓',
    time: '6:00 AM',
    timeColor: 'text-brand-green',
    bgColor: 'bg-brand-green',
    title: 'Your team walks into a spotless kitchen',
    body: 'Audit-ready, compliant, and smelling clean. Every single morning. Without lifting a finger.',
    connector: false,
    featured: true,
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-4 bg-midnight-900">
      <div className="max-w-5xl mx-auto">
        <RevealOnScroll className="text-center mb-14">
          <span className="text-brand-blue text-xs font-bold uppercase tracking-widest mb-3 block">The Process</span>
          <h2 className="text-3xl md:text-4xl font-extrabold">A night in the life of your kitchen.</h2>
          <p className="text-slate-400 mt-3 max-w-xl mx-auto">
            From your team&apos;s last shift to your morning opening — we handle everything in between.
          </p>
        </RevealOnScroll>

        <div className="max-w-lg mx-auto space-y-6">
          {steps.map((step, i) => (
            <RevealOnScroll key={step.time} delay={i * 100}>
              <div className="relative flex gap-5">
                <div className={`flex-shrink-0 ${step.connector ? 'step-line' : ''} relative`}>
                  <div className={`w-10 h-10 rounded-full ${step.bgColor} flex items-center justify-center text-white font-bold text-sm`}>
                    {step.number}
                  </div>
                </div>
                <div className={`flex-1 p-5 rounded-2xl border border-white/[0.06] ${step.featured ? 'glow-border card-glass' : 'card-glass'}`}>
                  <div className="flex items-center gap-2 mb-2">
                    <svg className={`w-4 h-4 ${step.timeColor}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                    </svg>
                    <span className={`text-xs ${step.timeColor} font-semibold uppercase tracking-wide`}>{step.time}</span>
                  </div>
                  <h3 className="font-bold text-white mb-1">{step.title}</h3>
                  <p className="text-slate-400 text-sm">{step.body}</p>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
