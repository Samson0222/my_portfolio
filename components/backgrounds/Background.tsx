'use client'

import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'
import { DarkBackground } from './DarkBackground'
import { LightBackground } from './LightBackground'

export function Background() {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // Avoid hydration mismatch — render nothing on server
  useEffect(() => { setMounted(true) }, [])
  if (!mounted) return null

  return (
    <div className="fixed inset-0 z-0">
      {resolvedTheme === 'dark' ? <DarkBackground /> : <LightBackground />}
    </div>
  )
}
