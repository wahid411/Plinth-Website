import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { Instrument_Sans } from 'next/font/google'
import { Providers } from '@/components/providers'
import './globals.css'

const sans = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Plinth: revenue operations, automated',
    template: '%s | Plinth',
  },
  description:
    'Plinth connects billing, CRM and your ledger, automates collections, and forecasts cash a quarter ahead.',
  openGraph: {
    title: 'Plinth: revenue operations, automated',
    description: 'Know what you will collect before the month starts.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ffffff',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={sans.variable}>
      <body>
        <a
          href="#main"
          className="sr-only rounded-control bg-ink px-4 py-2 text-sm font-medium text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60]"
        >
          Skip to content
        </a>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
