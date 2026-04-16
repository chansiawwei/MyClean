import { getTranslations } from 'next-intl/server'
import RevealOnScroll from './RevealOnScroll'

export default async function WhyUs() {
  const t = await getTranslations('whyUs')

  const smallCards = [
    { iconBg: 'bg-brand-green/15', iconColor: 'text-brand-green', icon: <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />, title: t('card2Title'), body: t('card2Body'), delay: 100 },
    { iconBg: 'bg-sky-500/10',     iconColor: 'text-brand-blue',  icon: <><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></>, title: t('card3Title'), body: t('card3Body'), delay: 200 },
    { iconBg: 'bg-violet-500/10',  iconColor: 'text-violet-400',  icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,                                                                                                                  title: t('card4Title'), body: t('card4Body'), delay: 300 },
  ]

  return (
    <section id="why-us" className="py-24 px-4 bg-midnight-800">
      <div className="max-w-6xl mx-auto">
        <RevealOnScroll className="text-center mb-14">
          <span className="text-brand-blue text-xs font-bold uppercase tracking-widest mb-3 block">{t('label')}</span>
          <h2 className="text-3xl md:text-4xl font-extrabold">{t('headline')}</h2>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <RevealOnScroll className="md:col-span-2">
            <div className="glow-border rounded-2xl card-glass p-8 hover-lift cursor-default h-full">
              <div className="w-12 h-12 rounded-xl bg-brand-blue/15 flex items-center justify-center mb-5">
                <svg className="w-6 h-6 text-brand-blue" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{t('card1Title')}</h3>
              <p className="text-slate-400 leading-relaxed">{t('card1Body')}</p>
              <div className="mt-6 grid grid-cols-3 gap-4">
                {([['47', t('stat1')], ['3', t('stat2')], ['7h', t('stat3')]] as [string, string][]).map(([num, label]) => (
                  <div key={label} className="text-center">
                    <p className="text-2xl font-extrabold text-white">{num}</p>
                    <p className="text-slate-500 text-xs mt-1">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </RevealOnScroll>

          <div className="flex flex-col gap-5">
            {smallCards.map((card) => (
              <RevealOnScroll key={card.title} delay={card.delay}>
                <div className="rounded-2xl card-glass border border-white/[0.06] p-6 hover-lift cursor-default">
                  <div className={`w-10 h-10 rounded-xl ${card.iconBg} flex items-center justify-center mb-4`}>
                    <svg className={`w-5 h-5 ${card.iconColor}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      {card.icon}
                    </svg>
                  </div>
                  <h3 className="font-bold text-white mb-2">{card.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{card.body}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
