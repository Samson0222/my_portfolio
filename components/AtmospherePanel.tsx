'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useTheme } from 'next-themes'
import { useBackground } from '@/components/backgrounds/BackgroundContext'

// ─── Types ────────────────────────────────────────────────────────────────────

interface Props {
  isOpen: boolean
  onClose: () => void
}

interface DarkSliders {
  density: number   // 2–30  → densityRatio = v/10
  radius: number    // 50–380 → repulsionRadius = v
  speed: number     // 1–4   → speedMultiplier mapped
  size: number      // 5–25  → baseSizeScale = v/10
  bloom: number     // 15–70 → glowFactor = v/10
  chaos: number     // 2–45  → wanderChaos = v/100
  pulse: number     // 2–30  → pulseSpeedScale = v/10
  stars: number     // 5–30  → starsScale = v/10
}

interface LightSliders {
  dropRadius: number    // 5–50
  perturbance: number   // 1–10  → perturbance = v/100
  chromatic: number     // 0–10  → chromaticAberration = v/100
  ring: number          // 0–100 → ringFactor = v/100
  shadow: number        // 0–60  → shadowIntensity = v/100
}

const DARK_INIT: DarkSliders   = { density: 10, radius: 220, speed: 2, size: 10, bloom: 38, chaos: 35, pulse: 10, stars: 15 }
const LIGHT_INIT: LightSliders = { dropRadius: 15, perturbance: 4, chromatic: 3, ring: 0, shadow: 2 }

// ─── Label helpers ────────────────────────────────────────────────────────────

const SPEED_LABELS = ['', 'Slow & Calm', 'Normal', 'High Velocity', 'Cosmic Storm']
const SPEED_MULTS  = [0, 0.45, 1.0, 1.8, 2.8]

function sizeLabel(v: number)  { return v < 7 ? 'Microscopic' : v < 12 ? 'Medium' : v < 18 ? 'Large Embers' : 'Volumetric Spores' }
function chaosLabel(v: number) { return v < 5 ? 'Linear Streams' : v < 16 ? 'Organic' : v < 30 ? 'Erratic Hover' : 'Swarmer Chaos' }

// ─── SliderRow ────────────────────────────────────────────────────────────────

function SliderRow({
  label, displayValue, min, max, value, onChange,
}: {
  label: string; displayValue: string
  min: number; max: number; value: number
  onChange: (v: number) => void
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex justify-between items-center text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
        <span>{label}</span>
        <span
          className="font-bold px-2 py-0.5 rounded text-[10px]"
          style={{
            color: 'var(--accent-from)',
            background: 'color-mix(in srgb, var(--accent-from) 10%, transparent)',
          }}
        >
          {displayValue}
        </span>
      </div>
      <input
        type="range" min={min} max={max} value={value}
        onChange={e => onChange(Number(e.target.value))}
        className="atmosphere-slider w-full"
      />
    </div>
  )
}

// ─── ColorRow ─────────────────────────────────────────────────────────────────

function ColorRow({ label, value, onChange }: { label: string; value: string; onChange: (hex: string) => void }) {
  return (
    <div className="flex items-center justify-between text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
      <span>{label}</span>
      <input
        type="color"
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-8 h-6 rounded cursor-pointer border-0 p-0"
        style={{ background: 'none' }}
      />
    </div>
  )
}

// ─── ControlGroup — labelled separator between sections ──────────────────────

function ControlGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <span
          className="text-[10px] font-bold tracking-widest uppercase shrink-0"
          style={{ color: 'var(--accent-from)' }}
        >
          {title}
        </span>
        <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
      </div>
      <div className="flex flex-col gap-3">
        {children}
      </div>
    </div>
  )
}

// ─── Main panel ───────────────────────────────────────────────────────────────

export function AtmospherePanel({ isOpen, onClose }: Props) {
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === 'dark'
  const { darkConfig, lightConfig, darkAPI, lightAPI } = useBackground()

  const [darkSliders, setDarkSliders]   = useState<DarkSliders>(DARK_INIT)
  const [lightSliders, setLightSliders] = useState<LightSliders>(LIGHT_INIT)
  const [highlightColor, setHighlightColor] = useState('#ffffff')
  const [glowBlur, setGlowBlur]         = useState(15)
  const [glowOpacity, setGlowOpacity]   = useState(90)

  // Sync from live config + CSS vars on open
  useEffect(() => {
    if (!isOpen) return

    const root = document.documentElement
    const blurStr = getComputedStyle(root).getPropertyValue('--text-glow-blur').trim()
    const opacStr = getComputedStyle(root).getPropertyValue('--text-glow-opacity').trim()
    setGlowBlur(parseInt(blurStr) || 15)
    setGlowOpacity(Math.round(parseFloat(opacStr) * 100) || (isDark ? 80 : 90))

    if (isDark) {
      const c = darkConfig.current
      const speedIdx = SPEED_MULTS.indexOf(c.speedMultiplier)
      setDarkSliders({
        density: Math.round(c.densityRatio * 10),
        radius:  c.repulsionRadius,
        speed:   speedIdx > 0 ? speedIdx : 2,
        size:    Math.round(c.baseSizeScale * 10),
        bloom:   Math.round(c.glowFactor * 10),
        chaos:   Math.round(c.wanderChaos * 100),
        pulse:   Math.round(c.pulseSpeedScale * 10),
        stars:   Math.round(c.starsScale * 10),
      })
    } else {
      const c = lightConfig.current
      setLightSliders({
        dropRadius:  c.dropRadius,
        perturbance: Math.round(c.perturbance * 100),
        chromatic:   Math.round(c.chromaticAberration * 100),
        ring:        Math.round(c.ringFactor * 100),
        shadow:      Math.round(c.shadowIntensity * 100),
      })
      setHighlightColor(c.highlightColor)
    }
  }, [isOpen, isDark, darkConfig, lightConfig])

  // Escape to close
  useEffect(() => {
    if (!isOpen) return
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [isOpen, onClose])

  // ── Handlers ──────────────────────────────────────────────────────────────

  const changeDark = (key: keyof DarkSliders, raw: number) => {
    setDarkSliders(prev => ({ ...prev, [key]: raw }))
    const c = darkConfig.current
    switch (key) {
      case 'density': c.densityRatio    = raw / 10;               darkAPI.current?.adjustParticles();        break
      case 'radius':  c.repulsionRadius = raw;                                                               break
      case 'speed':   c.speedMultiplier = SPEED_MULTS[raw] ?? 1.0;                                          break
      case 'size':    c.baseSizeScale   = raw / 10;               darkAPI.current?.syncParticleProperties(); break
      case 'bloom':   c.glowFactor      = raw / 10;                                                          break
      case 'chaos':   c.wanderChaos     = raw / 100;                                                         break
      case 'pulse':   c.pulseSpeedScale = raw / 10;               darkAPI.current?.syncParticleProperties(); break
      case 'stars':   c.starsScale      = raw / 10;               darkAPI.current?.reinitStars();            break
    }
  }

  const changeLight = (key: keyof LightSliders, raw: number) => {
    setLightSliders(prev => ({ ...prev, [key]: raw }))
    const c = lightConfig.current
    switch (key) {
      case 'dropRadius':  c.dropRadius          = raw;       break
      case 'perturbance': { const v = raw / 100; c.perturbance = v; lightAPI.current?.updatePerturbance(v); break }
      case 'chromatic':   c.chromaticAberration = raw / 100; break
      case 'ring':        c.ringFactor          = raw / 100; break
      case 'shadow':      c.shadowIntensity     = raw / 100; break
    }
  }

  const changeColor = (hex: string) => {
    setHighlightColor(hex)
    lightConfig.current.highlightColor = hex
  }

  const changeGlowBlur = (v: number) => {
    setGlowBlur(v)
    document.documentElement.style.setProperty('--text-glow-blur', `${v}px`)
  }

  const changeGlowOpacity = (v: number) => {
    setGlowOpacity(v)
    document.documentElement.style.setProperty('--text-glow-opacity', (v / 100).toFixed(2))
  }

  const panelShadow = isDark
    ? '0 30px 60px rgba(0,0,0,0.6), 0 0 50px rgba(229,148,0,0.12)'
    : '0 30px 60px rgba(0,0,0,0.12), 0 0 50px rgba(201,170,129,0.12)'

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="atmosphere-overlay"
          className="fixed inset-0 z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="absolute inset-0" onPointerDown={onClose} />

          <div className="relative z-10 flex items-center justify-center w-full h-full p-4 pointer-events-none">
            <motion.div
              className="pointer-events-auto w-full max-w-md rounded-3xl p-6 sm:p-8 flex flex-col gap-5"
              initial={{ scale: 0.96, y: 8 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 8 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              onPointerDown={e => e.stopPropagation()}
              style={{
                background: 'var(--surface)',
                backdropFilter: 'blur(24px)',
                WebkitBackdropFilter: 'blur(24px)',
                border: '1px solid var(--border)',
                boxShadow: panelShadow,
              }}
            >
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="flex flex-col gap-1">
                  <span
                    className="text-xs font-bold tracking-wider uppercase flex items-center gap-1.5"
                    style={{ color: 'var(--accent-from)' }}
                  >
                    <span className="w-2 h-2 rounded-full animate-ping" style={{ background: 'var(--accent-from)' }} />
                    {isDark ? 'Midnight Ocean' : 'Fresh Summer'}
                  </span>
                  <h2 className="text-xl font-black tracking-tight" style={{ color: 'var(--text-primary)' }}>
                    Configure Canopy
                  </h2>
                </div>
                <button
                  onClick={onClose}
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-lg font-bold transition-colors"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.1)' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.05)' }}
                  aria-label="Close panel"
                >
                  ×
                </button>
              </div>

              <div style={{ height: 1, background: 'var(--border)' }} />

              {/* Grouped sliders */}
              {isDark ? (
                <div className="atmosphere-scroll flex flex-col gap-6 overflow-y-auto pr-1" style={{ maxHeight: '55vh' }}>
                  <ControlGroup title="Firefly Field">
                    <SliderRow label="Firefly Density"       displayValue={`${(darkSliders.density / 10).toFixed(1)}x`} min={2}  max={30}  value={darkSliders.density} onChange={v => changeDark('density', v)} />
                    <SliderRow label="Repulsion Radius"      displayValue={`${darkSliders.radius}px`}                    min={50} max={380} value={darkSliders.radius}  onChange={v => changeDark('radius', v)} />
                    <SliderRow label="Flight Velocity"       displayValue={SPEED_LABELS[darkSliders.speed]}              min={1}  max={4}   value={darkSliders.speed}   onChange={v => changeDark('speed', v)} />
                    <SliderRow label="Firefly Body Size"     displayValue={sizeLabel(darkSliders.size)}                  min={5}  max={25}  value={darkSliders.size}    onChange={v => changeDark('size', v)} />
                    <SliderRow label="Glow Bloom Scale"      displayValue={`${(darkSliders.bloom / 10).toFixed(1)}x`}    min={15} max={70}  value={darkSliders.bloom}   onChange={v => changeDark('bloom', v)} />
                    <SliderRow label="Flight Chaos"          displayValue={chaosLabel(darkSliders.chaos)}                min={2}  max={45}  value={darkSliders.chaos}   onChange={v => changeDark('chaos', v)} />
                    <SliderRow label="Pulse Speed"           displayValue={`${(darkSliders.pulse / 10).toFixed(1)}x`}    min={2}  max={30}  value={darkSliders.pulse}   onChange={v => changeDark('pulse', v)} />
                    <SliderRow label="Background Stars"      displayValue={`${(darkSliders.stars / 10).toFixed(1)}x`}    min={5}  max={30}  value={darkSliders.stars}   onChange={v => changeDark('stars', v)} />
                  </ControlGroup>
                  <ControlGroup title="Typography">
                    <SliderRow label="Glow Blur"      displayValue={`${glowBlur}px`}   min={0} max={30}  value={glowBlur}    onChange={changeGlowBlur} />
                    <SliderRow label="Glow Intensity" displayValue={`${glowOpacity}%`} min={0} max={100} value={glowOpacity} onChange={changeGlowOpacity} />
                  </ControlGroup>
                </div>
              ) : (
                <div className="atmosphere-scroll flex flex-col gap-6 overflow-y-auto pr-1" style={{ maxHeight: '55vh' }}>
                  <ControlGroup title="Water Ripple">
                    <SliderRow label="Drop Radius"          displayValue={`${lightSliders.dropRadius}px`}              min={5}   max={50}  value={lightSliders.dropRadius}  onChange={v => changeLight('dropRadius', v)} />
                    <SliderRow label="Water Sensitivity"    displayValue={(lightSliders.perturbance / 100).toFixed(2)}  min={1}   max={10}  value={lightSliders.perturbance} onChange={v => changeLight('perturbance', v)} />
                    <SliderRow label="Chromatic Aberration" displayValue={(lightSliders.chromatic / 100).toFixed(2)}    min={0}   max={10}  value={lightSliders.chromatic}   onChange={v => changeLight('chromatic', v)} />
                    <SliderRow label="Hollow Ring"          displayValue={`${lightSliders.ring}%`}                      min={0}   max={100} value={lightSliders.ring}        onChange={v => changeLight('ring', v)} />
                    <SliderRow label="Valley Shadow"        displayValue={`${lightSliders.shadow}%`}                    min={0}   max={60}  value={lightSliders.shadow}      onChange={v => changeLight('shadow', v)} />
                    <ColorRow  label="Highlight Tint"       value={highlightColor}                                      onChange={changeColor} />
                  </ControlGroup>
                  <ControlGroup title="Typography">
                    <SliderRow label="Glow Blur"      displayValue={`${glowBlur}px`}   min={0} max={30}  value={glowBlur}    onChange={changeGlowBlur} />
                    <SliderRow label="Glow Intensity" displayValue={`${glowOpacity}%`} min={0} max={100} value={glowOpacity} onChange={changeGlowOpacity} />
                  </ControlGroup>
                </div>
              )}

              <div style={{ height: 1, background: 'var(--border)' }} />

              {/* Action buttons */}
              {isDark ? (
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => darkAPI.current?.triggerShootingStar()}
                    className="px-4 py-3 rounded-xl text-sm font-semibold transition-all active:scale-95 select-none"
                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.1)' }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.05)' }}
                  >
                    🌠 Launch Star
                  </button>
                  <button
                    onClick={() => darkAPI.current?.triggerShockwave()}
                    className="px-4 py-3 rounded-xl text-sm font-bold transition-all hover:scale-[1.02] active:scale-[0.98] select-none"
                    style={{ background: 'linear-gradient(to right, var(--accent-from), var(--accent-to))', color: '#111827', boxShadow: '0 4px 12px rgba(0,0,0,0.2)' }}
                  >
                    💥 Shockwave
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => lightAPI.current?.splash()}
                  className="w-full px-4 py-3 rounded-xl text-sm font-bold transition-all hover:scale-[1.02] active:scale-[0.98] select-none"
                  style={{ background: 'linear-gradient(to right, var(--accent-from), var(--accent-to))', color: '#111827', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                >
                  💧 Splash!
                </button>
              )}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
