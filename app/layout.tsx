import type { Metadata } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Clean.my — F&B Sanitation Specialists',
  description:
    'Professional after-hours deep cleaning and sanitation for Malaysian F&B establishments. Audit-ready by morning, zero disruption to your operations.',
  metadataBase: new URL('https://clean.my'),
  openGraph: {
    title: 'Clean.my — F&B Sanitation Specialists',
    description: 'Your kitchen, audit-ready by morning.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body>{children}</body>
    </html>
  )
}
