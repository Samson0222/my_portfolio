'use client'

import { createContext, useContext, useRef } from 'react'
import type { ReactNode } from 'react'

export interface DarkConfig {
  densityRatio: number
  repulsionRadius: number
  speedMultiplier: number
  glowFactor: number
  baseSizeScale: number
  wanderChaos: number
  pulseSpeedScale: number
  starsScale: number
}

export interface LightConfig {
  dropRadius: number
  perturbance: number
  chromaticAberration: number
  ringFactor: number
  shadowIntensity: number
  highlightColor: string
}

export interface DarkEngineAPI {
  triggerShootingStar: () => void
  triggerShockwave: () => void
  syncParticleProperties: () => void
  reinitStars: () => void
  adjustParticles: () => void
}

export interface LightEngineAPI {
  splash: () => void
  updatePerturbance: (value: number) => void
}

interface BackgroundContextValue {
  darkConfig: React.MutableRefObject<DarkConfig>
  lightConfig: React.MutableRefObject<LightConfig>
  darkAPI: React.MutableRefObject<DarkEngineAPI | null>
  lightAPI: React.MutableRefObject<LightEngineAPI | null>
}

const BackgroundContext = createContext<BackgroundContextValue | null>(null)

export const DEFAULT_DARK_CONFIG: DarkConfig = {
  densityRatio: 1.0,
  repulsionRadius: 220,
  speedMultiplier: 1.0,
  glowFactor: 3.8,
  baseSizeScale: 1.0,
  wanderChaos: 0.35,
  pulseSpeedScale: 1.0,
  starsScale: 1.5,
}

export const DEFAULT_LIGHT_CONFIG: LightConfig = {
  dropRadius: 15,
  perturbance: 0.04,
  chromaticAberration: 0.03,
  ringFactor: 0.0,
  shadowIntensity: 0.02,
  highlightColor: '#ffffff',
}

export function BackgroundProvider({ children }: { children: ReactNode }) {
  const darkConfig = useRef<DarkConfig>({ ...DEFAULT_DARK_CONFIG })
  const lightConfig = useRef<LightConfig>({ ...DEFAULT_LIGHT_CONFIG })
  const darkAPI = useRef<DarkEngineAPI | null>(null)
  const lightAPI = useRef<LightEngineAPI | null>(null)

  return (
    <BackgroundContext.Provider value={{ darkConfig, lightConfig, darkAPI, lightAPI }}>
      {children}
    </BackgroundContext.Provider>
  )
}

export function useBackground() {
  const ctx = useContext(BackgroundContext)
  if (!ctx) throw new Error('useBackground must be used within BackgroundProvider')
  return ctx
}
