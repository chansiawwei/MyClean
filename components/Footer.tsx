const links = {
  Services: [
    { label: 'Nightly Standard Clean',  href: '#services'  },
    { label: 'Audit-Ready Deep Clean',  href: '#services'  },
    { label: 'Emergency Response',      href: '#services'  },
  ],
  Company: [
    { label: 'About Us',     href: '#about'     },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Portfolio',    href: '#portfolio' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-midnight-950 border-t border-white/[0.05] py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 mb-10">

          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="font-extrabold text-base tracking-tight text-white">
                Clean<span className="text-brand-blue">.my</span>
              </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
              Professional after-hours F&amp;B sanitation. Keeping Malaysian kitchens audit-ready, one night at a time.
            </p>
            <p className="text-slate-600 text-xs mt-4">Operations: 11:00 PM – 6:00 AM · Klang Valley</p>
          </div>

          {/* Nav groups */}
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
          <p className="text-slate-600 text-xs">© {new Date().getFullYear()} Clean.my F&amp;B Sanitation. All rights reserved.</p>
          <p className="text-slate-600 text-xs">Kuala Lumpur, Malaysia · SSM Registered</p>
        </div>
      </div>
    </footer>
  )
}
