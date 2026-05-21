import type { Metadata } from 'next'
import { Inter, JetBrains_Mono, Syne } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/ui/ThemeProvider'

const display = Syne({ subsets: ['latin'], variable: '--font-display' })
const body = Inter({ subsets: ['latin'], variable: '--font-body' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' })

export const metadata: Metadata = {
  title: 'Noman Hussain — Laravel Developer',
  description:
    'Noman Hussain is a Laravel & full-stack developer specializing in scalable web applications, REST APIs, and SaaS platforms.',
  keywords: [
    'Noman Hussain',
    'Laravel Developer',
    'PHP Developer',
    'Full Stack Developer',
    'Pakistan',
    'Freelance Laravel',
    'REST API',
    'SaaS Developer',
  ],
  authors: [{ name: 'Noman Hussain', url: 'https://nomanhussain.dev' }],
  openGraph: {
    title: 'Noman Hussain — Laravel Developer',
    description: 'Scalable web apps, REST APIs & SaaS platforms built with Laravel.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${display.variable} ${body.variable} ${mono.variable} font-body`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
