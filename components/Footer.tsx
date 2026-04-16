import { getTranslations } from 'next-intl/server'

export default async function Footer() {
  const t = await getTranslations('footer')

  const links = {
    [t('groupServices')]: [
      { label: t('l1'), href: '#services'      },
      { label: t('l2'), href: '#services'      },
      { label: t('l3'), href: '#services'      },
    ],
    [t('groupCompany')]: [
      { label: t('l4'), href: '#about'         },
      { label: t('l5'), href: '#how-it-works'  },
      { label: t('l6'), href: '#portfolio'     },
    ],
  }

  return (
    <footer className="bg-midnight-950 border-t border-white/[0.05] py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 mb-10">

          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="font-extrabold text-base tracking-tight text-white">
                Clean<span className="text-brand-blue">.my</span>
              </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs">{t('tagline')}</p>
            <p className="text-slate-600 text-xs mt-4">{t('hours')}</p>
          </div>

          {Object.entries(links).map(([group, items]) => (
            <div key={group}>
              <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-4">{group}</h4>
              <ul className="space-y-2.5 text-sm text-slate-500">
                {items.map(({ label, href }) => (
                  <li key={label}>
                    <a href={href} className="hover:text-slate-300 transition-colors cursor-pointer">{label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/[0.05] pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-600 text-xs">© {new Date().getFullYear()} {t('copyright')}</p>
          <p className="text-slate-600 text-xs">{t('location')}</p>
        </div>
      </div>
    </footer>
  )
}
