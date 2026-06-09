import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/ui/ThemeProvider'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Noman Hussain — Laravel Developer',
  description: 'Laravel Developer with 1+ year of hands-on experience building scalable web applications, REST APIs, ERP solutions, POS systems, and real-time management platforms.',
  keywords: ['Laravel Developer', 'PHP Developer', 'REST API', 'ERP', 'POS System', 'Noman Hussain', 'Full Stack Developer'],
  authors: [{ name: 'Noman Hussain' }],
  creator: 'Noman Hussain',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://nomanlaravel.dev',
    title: 'Noman Hussain — Laravel Developer',
    description: 'Building scalable web applications, REST APIs, ERP & POS systems with Laravel & PHP.',
    siteName: 'Noman Hussain Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Noman Hussain — Laravel Developer',
    description: 'Building scalable web applications, REST APIs, ERP & POS systems with Laravel & PHP.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
      </head>
      <body className={`${inter.variable} font-body bg-surface-900 text-slate-100`}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
