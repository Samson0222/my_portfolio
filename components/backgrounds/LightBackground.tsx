'use client'

import { WaterRipples } from './WaterRipples'
import { LightRays }    from './LightRays'

/**
 * Light-mode background — two-layer WebGL stack (mirrors the design guide's App.jsx):
 *   z-0  WaterRipples — OGL ping-pong wave simulation + gradient + specular sheen
 *   z-1  LightRays    — OGL procedural light rays from top-left (orange, 45 % opacity)
 */
export function LightBackground() {
  return (
    <>
      {/* Layer 1 — water simulation (renders the gradient background + refraction) */}
      <WaterRipples />

      {/* Layer 2 — warm procedural rays overlay, pointer-events disabled */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{ opacity: 0.8 }}
      >
        <LightRays />
      </div>
    </>
  )
}
