import { getTranslations } from 'next-intl/server'
import RevealOnScroll from './RevealOnScroll'

export default async function Problem() {
  const t = await getTranslations('problem')

  const painPoints = [t('pain1'), t('pain2'), t('pain3')]

  return (
    <section className="py-24 px-4 bg-midnight-900">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        <RevealOnScroll>
          <span className="text-brand-blue text-xs font-bold uppercase tracking-widest mb-3 block">{t('label')}</span>
          <h2 className="text-3xl md:text-4xl font-extrabold leading-tight mb-6">
            {t('headline1')}<br />
            <span className="text-slate-400">{t('headline2')}</span>
          </h2>
          <p className="text-slate-400 text-base leading-relaxed mb-8">{t('body')}</p>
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

        <RevealOnScroll delay={200}>
          <div className="grid grid-cols-2 gap-4">
            <div className="glow-border rounded-2xl card-glass p-6 hover-lift cursor-default col-span-2">
              <p className="text-5xl font-extrabold stat-glow text-brand-blue mb-2">{t('stat1Value')}</p>
              <p className="text-slate-400 text-sm leading-relaxed">{t('stat1Label')}</p>
            </div>
            <div className="rounded-2xl card-glass p-5 border border-white/[0.06] hover-lift cursor-default">
              <p className="text-3xl font-extrabold text-white mb-1">{t('stat2Value')}</p>
              <p className="text-slate-500 text-xs leading-relaxed">{t('stat2Label')}</p>
            </div>
            <div className="rounded-2xl card-glass p-5 border border-white/[0.06] hover-lift cursor-default">
              <p className="text-3xl font-extrabold text-white mb-1">{t('stat3Value')}</p>
              <p className="text-slate-500 text-xs leading-relaxed">{t('stat3Label')}</p>
            </div>
          </div>
        </RevealOnScroll>

      </div>
    </section>
  )
}
