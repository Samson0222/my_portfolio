import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from '@/components/providers'
import { Background } from '@/components/backgrounds/Background'
import { PanelProvider } from '@/components/PanelContext'
import { Navbar } from '@/components/Navbar'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Samson — AI Developer & Strategist',
  description:
    'Personal portfolio of Samson, an AI Developer & Strategist specializing in backend architectures and multi-agent workflows.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <body className="min-h-screen antialiased">
        <Providers>
          {/* Fixed full-screen background — z-0, behind all content */}
          <Background />

          {/* Page content — z-[1] ensures it renders above the background */}
          <PanelProvider>
            <div className="relative z-[1]">
              <Navbar />
              {children}
            </div>
          </PanelProvider>
        </Providers>
      </body>
    </html>
  )
}
