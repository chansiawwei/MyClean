'use client'

import { useLocale } from 'next-intl'
import { useRouter, usePathname } from 'next/navigation'
import { useTransition } from 'react'

export default function LanguageSwitcher() {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()
  const [isPending, startTransition] = useTransition()

  function switchLocale(next: string) {
    // Pathname includes the locale prefix, e.g. /en/... or /zh/...
    // Replace the leading locale segment with the new one.
    const segments = pathname.split('/')
    segments[1] = next
    startTransition(() => {
      router.replace(segments.join('/'))
    })
  }

  return (
    <div className="flex items-center gap-1 rounded-xl border border-white/[0.08] bg-white/[0.04] p-1">
      {(['en', 'zh'] as const).map((l) => (
        <button
          key={l}
          onClick={() => switchLocale(l)}
          disabled={isPending}
          className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all duration-200 cursor-pointer ${
            locale === l
              ? 'bg-brand-blue text-white'
              : 'text-slate-400 hover:text-white'
          }`}
          aria-label={l === 'en' ? 'Switch to English' : '切换至中文'}
        >
          {l === 'en' ? 'EN' : '中文'}
        </button>
      ))}
    </div>
  )
}
