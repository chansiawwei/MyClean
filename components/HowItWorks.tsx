import { getTranslations } from 'next-intl/server'
import RevealOnScroll from './RevealOnScroll'

export default async function HowItWorks() {
  const t = await getTranslations('howItWorks')

  const steps = [
    { number: '1', time: t('step1Time'), timeColor: 'text-brand-blue',  bgColor: 'bg-brand-blue',                          title: t('step1Title'), body: t('step1Body'), connector: true,  featured: false },
    { number: '2', time: t('step2Time'), timeColor: 'text-sky-300',     bgColor: 'bg-midnight-600 border-2 border-brand-blue/40', title: t('step2Title'), body: t('step2Body'), connector: true,  featured: false },
    { number: '3', time: t('step3Time'), timeColor: 'text-slate-400',   bgColor: 'bg-midnight-600 border-2 border-brand-blue/40', title: t('step3Title'), body: t('step3Body'), connector: true,  featured: false },
    { number: '✓', time: t('step4Time'), timeColor: 'text-brand-green', bgColor: 'bg-brand-green',                          title: t('step4Title'), body: t('step4Body'), connector: false, featured: true  },
  ]

  return (
    <section id="how-it-works" className="py-24 px-4 bg-midnight-900">
      <div className="max-w-5xl mx-auto">
        <RevealOnScroll className="text-center mb-14">
          <span className="text-brand-blue text-xs font-bold uppercase tracking-widest mb-3 block">{t('label')}</span>
          <h2 className="text-3xl md:text-4xl font-extrabold">{t('headline')}</h2>
          <p className="text-slate-400 mt-3 max-w-xl mx-auto">{t('sub')}</p>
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
