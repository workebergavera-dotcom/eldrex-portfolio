import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { ThemeProvider } from 'next-themes'
import ThemeToggle from '@/components/ThemeToggle'
import MouseEffects from '@/components/MouseEffects'
import './globals.css'

export const metadata: Metadata = {
  title: 'Eldrex Bergavera — Automation & AI Systems Architect',
  description:
    'GHL Certified Admin and Automation Architect based in Manila. Ask me anything about projects, skills, and how I can automate your business.',
  keywords: [
    'GoHighLevel',
    'GHL Admin',
    'Automation Architect',
    'AI Systems',
    'n8n',
    'Zapier',
    'Make',
    'CRM',
    'Eldrex Bergavera',
  ],
  openGraph: {
    title: 'Eldrex Bergavera — Automation & AI Systems Architect',
    description:
      'Ask me anything about my projects, skills, and how I can automate your business.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased bg-[#f8fafc] dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 overflow-hidden h-[100dvh]">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <MouseEffects />
          <ThemeToggle />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
