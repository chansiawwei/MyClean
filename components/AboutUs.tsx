import { getTranslations } from 'next-intl/server'
import RevealOnScroll from './RevealOnScroll'

const valueIcons = [
  <path key="v1" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
  <><circle key="v2a" cx="12" cy="12" r="10" /><polyline key="v2b" points="12 6 12 12 16 14" /></>,
  <><path key="v3a" d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle key="v3b" cx="9" cy="7" r="4" /><path key="v3c" d="M23 21v-2a4 4 0 0 0-3-3.87" /><path key="v3d" d="M16 3.13a4 4 0 0 1 0 7.75" /></>,
]
const valueStyles = [
  { iconBg: 'bg-brand-blue/15',  iconColor: 'text-brand-blue'  },
  { iconBg: 'bg-brand-green/15', iconColor: 'text-brand-green' },
  { iconBg: 'bg-violet-500/10',  iconColor: 'text-violet-400'  },
]
const teamColors = ['from-brand-blue to-sky-400', 'from-brand-green to-emerald-400', 'from-violet-500 to-purple-400']
const teamInitials = ['AH', 'SK', 'RN']

export default async function AboutUs() {
  const t = await getTranslations('about')

  const stats = [
    { num: t('s1Num'), label: t('s1Label'), sub: t('s1Sub') },
    { num: t('s2Num'), label: t('s2Label'), sub: t('s2Sub') },
    { num: t('s3Num'), label: t('s3Label'), sub: t('s3Sub') },
    { num: t('s4Num'), label: t('s4Label'), sub: t('s4Sub') },
  ]
  const values  = [{ title: t('v1Title'), body: t('v1Body') }, { title: t('v2Title'), body: t('v2Body') }, { title: t('v3Title'), body: t('v3Body') }]
  const team    = [{ name: t('t1Name'), role: t('t1Role') }, { name: t('t2Name'), role: t('t2Role') }, { name: t('t3Name'), role: t('t3Role') }]
  const trusts  = [t('trust1'), t('trust2'), t('trust3'), t('trust4')]

  return (
    <section id="about" className="py-24 px-4 bg-midnight-900">
      <div className="max-w-6xl mx-auto">

        <RevealOnScroll className="text-center mb-16">
          <span className="text-brand-blue text-xs font-bold uppercase tracking-widest mb-3 block">{t('label')}</span>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
            {t('headline1')}<br />
            <span className="bg-gradient-to-r from-brand-blue to-brand-green bg-clip-text text-transparent">{t('headline2')}</span>
          </h2>
          <p className="text-slate-400 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">{t('body')}</p>
        </RevealOnScroll>

        <div className="grid md:grid-cols-2 gap-10 items-center mb-20">
          <RevealOnScroll>
            <div className="glow-border rounded-2xl card-glass p-8">
              <span className="text-brand-blue text-xs font-bold uppercase tracking-widest mb-3 block">{t('missionLabel')}</span>
              <p className="text-white text-xl font-semibold leading-relaxed mb-6">{t('mission')}</p>
              <div className="border-t border-white/[0.08] pt-6 space-y-3 text-sm text-slate-400">
                {trusts.map((text) => (
                  <p key={text} className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-brand-green flex-shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {text}
                  </p>
                ))}
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={200}>
            <div className="grid grid-cols-2 gap-4">
              {stats.map(({ num, label, sub }) => (
                <div key={label} className="rounded-2xl card-glass border border-white/[0.06] p-5 hover-lift cursor-default">
                  <p className="text-2xl font-extrabold text-white mb-1 stat-glow">{num}</p>
                  <p className="text-slate-300 text-xs font-semibold mb-0.5">{label}</p>
                  <p className="text-slate-600 text-xs">{sub}</p>
                </div>
              ))}
            </div>
          </RevealOnScroll>
        </div>

        <RevealOnScroll className="mb-16">
          <h3 className="text-xl font-bold text-white text-center mb-8">{t('valuesHeadline')}</h3>
          <div className="grid md:grid-cols-3 gap-5">
            {values.map((v, i) => (
              <RevealOnScroll key={v.title} delay={i * 100}>
                <div className="rounded-2xl card-glass border border-white/[0.06] p-6 hover-lift cursor-default">
                  <div className={`w-10 h-10 rounded-xl ${valueStyles[i].iconBg} flex items-center justify-center mb-4`}>
                    <svg className={`w-5 h-5 ${valueStyles[i].iconColor}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      {valueIcons[i]}
                    </svg>
                  </div>
                  <h4 className="font-bold text-white mb-2">{v.title}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">{v.body}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </RevealOnScroll>

        <RevealOnScroll>
          <h3 className="text-xl font-bold text-white text-center mb-8">{t('teamHeadline')}</h3>
          <div className="grid sm:grid-cols-3 gap-5 max-w-2xl mx-auto">
            {team.map((member, i) => (
              <RevealOnScroll key={member.name} delay={i * 100}>
                <div className="rounded-2xl card-glass border border-white/[0.06] p-6 text-center hover-lift cursor-default">
                  <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${teamColors[i]} flex items-center justify-center text-white font-bold text-lg mx-auto mb-3`}>
                    {teamInitials[i]}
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
