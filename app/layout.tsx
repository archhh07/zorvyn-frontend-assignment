import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Manrope } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { DarkModeProvider } from '@/components/DarkModeProvider'
import { Toaster } from '@/components/ui/sonner'

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FFFFFF' },
    { media: '(prefers-color-scheme: dark)', color: '#0F3460' },
  ],
  width: 'device-width',
  initialScale: 1,
  userScalable: true,
}

const poppins = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

const inter = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'FinanceFlow - Intelligent Financial Dashboard',
  description:
    'Premium fintech dashboard with automated insights, spending analysis, and intelligent financial management. Track transactions, analyze spending patterns, and get personalized financial recommendations.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: 'FinanceFlow - Intelligent Financial Dashboard',
    description:
      'Manage your finances with premium insights and intelligent spending analysis',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const isProduction = process.env.NODE_ENV === 'production'

  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <body className="font-inter antialiased">
        <DarkModeProvider>
          {children}
          <Toaster richColors position="top-right" />
        </DarkModeProvider>
        {isProduction ? <Analytics /> : null}
      </body>
    </html>
  )
}
