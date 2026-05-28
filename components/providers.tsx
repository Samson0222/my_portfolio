'use client'

import { ThemeProvider } from 'next-themes'
import { BackgroundProvider } from '@/components/backgrounds/BackgroundContext'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      disableTransitionOnChange
    >
      <BackgroundProvider>
        {children}
      </BackgroundProvider>
    </ThemeProvider>
  )
}
