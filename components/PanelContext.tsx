'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import { AtmospherePanel } from './AtmospherePanel'

const PanelContext = createContext<() => void>(() => {})

const isDev = process.env.NODE_ENV === 'development'

export function PanelProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <PanelContext.Provider value={isDev ? () => setOpen(true) : () => {}}>
      {children}
      {isDev && <AtmospherePanel isOpen={open} onClose={() => setOpen(false)} />}
    </PanelContext.Provider>
  )
}

export const useOpenPanel = () => useContext(PanelContext)
