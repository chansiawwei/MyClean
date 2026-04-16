'use client'

import { useState } from 'react'
import RevealOnScroll from './RevealOnScroll'

type Status = 'idle' | 'loading' | 'success' | 'error'

export default function Contact() {
  const [form, setForm]     = useState({ name: '', phone: '', service: '' })
  const [status, setStatus] = useState<Status>('idle')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Failed')
      setStatus('success')
      setForm({ name: '', phone: '', service: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="py-24 px-4 bg-midnight-900 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand-blue/8 blur-3xl rounded-full" />
      </div>

      <div className="relative max-w-3xl mx-auto text-center">
        <RevealOnScroll>
          <span className="text-brand-blue text-xs font-bold uppercase tracking-widest mb-3 block">Ready to Start?</span>
        </RevealOnScroll>
        <RevealOnScroll delay={100}>
          <h2 className="text-3xl md:text-5xl font-extrabold mb-5">
            Wake up to a kitchen{' '}
            <span className="bg-gradient-to-r from-brand-blue to-brand-green bg-clip-text text-transparent">
              you&apos;re proud of.
            </span>
          </h2>
        </RevealOnScroll>
        <RevealOnScroll delay={200}>
          <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto">
            Drop us a WhatsApp or fill the form below — we&apos;ll arrange a free site visit within 48 hours.
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={300}>
          <form onSubmit={handleSubmit} className="glow-border rounded-2xl card-glass p-8 text-left">
            <div className="grid sm:grid-cols-2 gap-5 mb-6">
              <div>
                <label htmlFor="name" className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">
                  Restaurant / Business Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  placeholder="e.g. Nasi Kandar Pelita SS2"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-midnight-700 border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-brand-blue/60 transition-all duration-200"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">
                  WhatsApp Number
                </label>
                <input
                  id="phone"
                  type="tel"
                  required
                  placeholder="+60 12 345 6789"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full bg-midnight-700 border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-brand-blue/60 transition-all duration-200"
                />
              </div>
            </div>

            <div className="mb-6">
              <label htmlFor="service" className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">
                I&apos;m interested in
              </label>
              <select
                id="service"
                required
                value={form.service}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
                className="w-full bg-midnight-700 border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-blue/60 transition-all duration-200 cursor-pointer"
              >
                <option value="" disabled>Select a service…</option>
                <option value="nightly">Nightly Standard Sweep &amp; Sanitize</option>
                <option value="deep">Audit-Ready Deep Clean</option>
                <option value="emergency">Emergency Post-Incident</option>
                <option value="trial">First Night Free Trial</option>
              </select>
            </div>

            {status === 'success' && (
              <p className="mb-4 text-sm text-brand-green font-medium text-center">
                Message sent! We&apos;ll be in touch within 24 hours.
              </p>
            )}
            {status === 'error' && (
              <p className="mb-4 text-sm text-red-400 font-medium text-center">
                Something went wrong. Please WhatsApp us directly.
              </p>
            )}

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://wa.me/60123456789?text=Hi%2C%20I'm%20interested%20in%20Midnight%20Audit%20F%26B%20sanitation%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2.5 py-4 rounded-xl bg-brand-green hover:bg-emerald-400 text-white font-bold text-sm transition-colors duration-200 cursor-pointer wa-pulse"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Message Us on WhatsApp
              </a>
              <button
                type="submit"
                disabled={status === 'loading'}
                className="flex-1 inline-flex items-center justify-center gap-2.5 py-4 rounded-xl bg-brand-blue hover:bg-sky-400 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold text-sm transition-colors duration-200 cursor-pointer"
              >
                {status === 'loading' ? (
                  <svg className="w-5 h-5 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                ) : (
                  <>
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                      <line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    Schedule a Site Visit
                  </>
                )}
              </button>
            </div>
          </form>
        </RevealOnScroll>
      </div>
    </section>
  )
}
