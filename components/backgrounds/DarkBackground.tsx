'use client'

import { useEffect, useRef } from 'react'
import { useBackground } from '@/components/backgrounds/BackgroundContext'

// ─── Palette ──────────────────────────────────────────────────────────────────
const COLORS = { primary: '#E7F1FF', gold: '#E59400', brightGold: '#FFE270' }

function hexToRgb(hex: string) {
  const s = /^#?([a-f\d])([a-f\d])([a-f\d])$/i
  hex = hex.replace(s, (_, r, g, b) => r + r + g + g + b + b)
  const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return m
    ? { r: parseInt(m[1], 16), g: parseInt(m[2], 16), b: parseInt(m[3], 16) }
    : { r: 229, g: 148, b: 0 }
}

export function DarkBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { darkConfig, darkAPI } = useBackground()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    // getContext('2d') never returns null for the '2d' identifier
    const ctx = canvas.getContext('2d')!  // eslint-disable-line @typescript-eslint/no-non-null-assertion

    const cfg = darkConfig  // stable ref alias
    let width = 0
    let height = 0
    let animFrameId = 0
    let frameCount = 0
    const mouse = { x: -1000, y: -1000, active: false }

    // ─── BackgroundStar ────────────────────────────────────────────────────
    class BackgroundStar {
      x: number; y: number; size: number; alpha: number
      shimmerPhase: number; shimmerSpeed: number

      constructor() {
        this.x = Math.random() * width
        this.y = Math.random() * height
        this.size = (Math.random() * 0.9 + 0.35) * cfg.current.starsScale
        this.alpha = (Math.random() * 0.45 + 0.25) * cfg.current.starsScale
        this.shimmerPhase = Math.random() * Math.PI * 2
        this.shimmerSpeed = Math.random() * 0.012 + 0.004
      }

      update() { this.shimmerPhase += this.shimmerSpeed }

      draw() {
        ctx.globalAlpha = Math.min(1.0, this.alpha * (0.45 + Math.sin(this.shimmerPhase) * 0.55))
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fillStyle = COLORS.primary
        ctx.fill()
        ctx.globalAlpha = 1
      }
    }

    // ─── Particle (Firefly) ────────────────────────────────────────────────
    class Particle {
      x: number; y: number; isPushed: boolean; ax: number; ay: number
      baseSize!: number; size!: number; color!: string
      angle!: number; baseSpeed!: number; speed!: number; vx!: number; vy!: number
      pulsePhase!: number; pulseSpeed!: number; baseAlpha!: number; alpha!: number
      flightPhase!: number; flightSpeed!: number

      constructor(isInitial = false) {
        this.x = Math.random() * width
        this.y = Math.random() * height
        this.isPushed = false; this.ax = 0; this.ay = 0
        this.resetProperties()
        if (!isInitial) this.alpha = 0
      }

      resetProperties() {
        const c = cfg.current
        this.baseSize = (Math.random() * 1.8 + 1.2) * c.baseSizeScale
        this.size = this.baseSize
        const r = Math.random()
        this.color = r < 0.55 ? COLORS.gold : r < 0.88 ? COLORS.brightGold : COLORS.primary
        this.angle = Math.random() * Math.PI * 2
        this.baseSpeed = Math.random() * 0.35 + 0.15
        this.speed = this.baseSpeed
        this.vx = Math.cos(this.angle) * this.speed
        this.vy = Math.sin(this.angle) * this.speed - 0.08
        this.pulsePhase = Math.random() * Math.PI * 2
        this.pulseSpeed = (Math.random() * 0.012 + 0.005) * c.pulseSpeedScale
        this.baseAlpha = Math.random() * 0.35 + 0.5
        this.alpha = this.baseAlpha
        this.flightPhase = Math.random() * Math.PI * 2
        this.flightSpeed = Math.random() * 0.015 + 0.005
      }

      update() {
        const c = cfg.current
        this.flightPhase += this.flightSpeed
        const flightMod = 0.3 + Math.abs(Math.sin(this.flightPhase)) * 0.95
        this.speed = this.baseSpeed * flightMod
        this.angle += (Math.random() - 0.5) * c.wanderChaos

        const targetVx = Math.cos(this.angle) * this.speed
        const targetVy = Math.sin(this.angle) * this.speed - 0.06

        // Cursor repulsion — cubic curve force falloff
        if (mouse.active) {
          const dx = this.x - mouse.x
          const dy = this.y - mouse.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < c.repulsionRadius) {
            this.isPushed = true
            const nd = (c.repulsionRadius - dist) / c.repulsionRadius
            const force = Math.pow(nd, 2.5)
            this.ax += (dx / (dist || 1)) * force * 1.1
            this.ay += (dy / (dist || 1)) * force * 1.1
          } else {
            this.isPushed = false
          }
        } else {
          this.isPushed = false
        }

        this.vx += this.ax; this.vy += this.ay
        this.ax = 0; this.ay = 0

        if (this.isPushed) {
          this.vx *= 0.90; this.vy *= 0.90
        } else {
          this.vx += (targetVx - this.vx) * 0.08
          this.vy += (targetVy - this.vy) * 0.08
          const vel = Math.sqrt(this.vx ** 2 + this.vy ** 2)
          if (vel > this.speed * c.speedMultiplier * 1.35) { this.vx *= 0.82; this.vy *= 0.82 }
        }

        const vel = Math.sqrt(this.vx ** 2 + this.vy ** 2)
        const cap = 4.2 * c.speedMultiplier
        if (vel > cap) { this.vx = (this.vx / vel) * cap; this.vy = (this.vy / vel) * cap }

        this.x += this.vx * c.speedMultiplier
        this.y += this.vy * c.speedMultiplier

        this.pulsePhase += this.pulseSpeed
        this.size = this.baseSize + Math.sin(this.pulsePhase) * 0.45
        const hoverBoost = (1.25 - flightMod) * 0.25
        this.alpha = this.alpha < this.baseAlpha
          ? Math.min(this.baseAlpha, this.alpha + 0.02)
          : Math.max(0.18, Math.min(1.0, this.baseAlpha + Math.sin(this.pulsePhase) * 0.2 + hoverBoost))

        const margin = 35
        if (this.x < -margin || this.x > width + margin || this.y < -margin || this.y > height + margin) {
          this.x = Math.random() * width
          this.y = Math.random() * height
          this.resetProperties()
          this.alpha = 0
        }
      }

      draw() {
        const c = cfg.current
        const glowR = Math.max(1, this.size * c.glowFactor)
        const grad = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, glowR)
        const a = Math.max(0.12, Math.min(1.0, this.alpha))
        const rgb = hexToRgb(this.color)
        grad.addColorStop(0,    `rgba(255,255,248,${(a * 0.95).toFixed(3)})`)
        grad.addColorStop(0.15, `rgba(${rgb.r},${rgb.g},${rgb.b},${(a * 0.55).toFixed(3)})`)
        grad.addColorStop(0.45, `rgba(${rgb.r},${rgb.g},${rgb.b},${(a * 0.12).toFixed(3)})`)
        grad.addColorStop(1,    `rgba(${rgb.r},${rgb.g},${rgb.b},0)`)
        ctx.globalAlpha = 1.0
        ctx.beginPath()
        ctx.arc(this.x, this.y, glowR, 0, Math.PI * 2)
        ctx.fillStyle = grad
        ctx.fill()
      }
    }

    // ─── ShootingStar ──────────────────────────────────────────────────────
    class ShootingStar {
      x = 0; y = 0; length = 0; speed = 0; angle = 0; opacity = 0
      active = false; delay: number

      constructor() { this.delay = Math.random() * 200 + 100 }

      reset() {
        this.active = true
        if (Math.random() > 0.4) { this.x = Math.random() * width * 0.6; this.y = -40 }
        else { this.x = -40; this.y = Math.random() * height * 0.6 }
        this.length = Math.random() * 100 + 60
        this.speed = Math.random() * 10 + 8
        this.angle = Math.PI / 4.1 + (Math.random() * 0.12 - 0.06)
        this.opacity = 1.0
        this.delay = Math.random() * 800 + 300
      }

      update() {
        if (!this.active) { if (--this.delay <= 0) this.reset(); return }
        this.x += Math.cos(this.angle) * this.speed
        this.y += Math.sin(this.angle) * this.speed
        this.opacity -= 0.008
        if (this.opacity <= 0 || this.x > width + 100 || this.y > height + 100) this.active = false
      }

      draw() {
        if (!this.active) return
        const tx = this.x - Math.cos(this.angle) * this.length
        const ty = this.y - Math.sin(this.angle) * this.length
        const grad = ctx!.createLinearGradient(this.x, this.y, tx, ty)
        grad.addColorStop(0,   `rgba(231,241,255,${this.opacity.toFixed(3)})`)
        grad.addColorStop(0.3, `rgba(229,148,0,${(this.opacity * 0.4).toFixed(3)})`)
        grad.addColorStop(1,   `rgba(229,148,0,0)`)
        ctx!.globalAlpha = 1
        ctx!.beginPath()
        ctx!.moveTo(this.x, this.y)
        ctx!.lineTo(tx, ty)
        ctx!.strokeStyle = grad
        ctx!.lineWidth = 1.8
        ctx!.stroke()
      }
    }

    // ─── Collections ──────────────────────────────────────────────────────
    const bgStars: BackgroundStar[] = []
    const particles: Particle[] = []
    const shootingStars: ShootingStar[] = []

    // ─── Engine helpers ────────────────────────────────────────────────────
    function initBackgroundStars() {
      bgStars.length = 0
      const count = Math.floor((width * height) / 12000)
      for (let i = 0; i < count; i++) bgStars.push(new BackgroundStar())
    }

    function adjustParticleCount() {
      const target = Math.max(10, Math.min(
        Math.floor((width * height) / (9000 / cfg.current.densityRatio)),
        400,
      ))
      while (particles.length < target) particles.push(new Particle(false))
      if (particles.length > target) particles.splice(target)
    }

    function triggerShootingStar() {
      const inactive = shootingStars.find(s => !s.active)
      if (inactive) { inactive.reset() } else { const s = new ShootingStar(); s.reset(); shootingStars.push(s) }
    }

    function triggerShockwave() {
      const cx = mouse.active ? mouse.x : width / 2
      const cy = mouse.active ? mouse.y : height / 2
      particles.forEach(p => {
        const dx = p.x - cx; const dy = p.y - cy
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 400) { const f = (400 - dist) / 400; p.ax += (dx / dist) * f * 16; p.ay += (dy / dist) * f * 16 }
      })
    }

    function syncParticleProperties() {
      particles.forEach(p => {
        p.baseSize = (Math.random() * 1.8 + 1.2) * cfg.current.baseSizeScale
        p.pulseSpeed = (Math.random() * 0.012 + 0.005) * cfg.current.pulseSpeedScale
      })
    }

    // ─── Resize ───────────────────────────────────────────────────────────
    function resize() {
      const dpr = window.devicePixelRatio || 1
      width = window.innerWidth
      height = window.innerHeight
      // canvas is non-null; checked above — TS narrowing doesn't survive closures
      canvas!.width = width * dpr
      canvas!.height = height * dpr
      ctx.scale(dpr, dpr)
      initBackgroundStars()
      adjustParticleCount()
    }

    // ─── Animation loop ────────────────────────────────────────────────────
    function animate() {
      animFrameId = requestAnimationFrame(animate)
      ctx.clearRect(0, 0, width, height)

      // Gold cursor aura
      if (mouse.active) {
        const r = cfg.current.repulsionRadius
        const aura = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, r * 1.4)
        aura.addColorStop(0,   'rgba(229,148,0,0.06)')
        aura.addColorStop(0.6, 'rgba(229,148,0,0.01)')
        aura.addColorStop(1,   'rgba(229,148,0,0)')
        ctx.fillStyle = aura
        ctx.beginPath()
        ctx.arc(mouse.x, mouse.y, r * 1.4, 0, Math.PI * 2)
        ctx.fill()
      }

      for (const s of bgStars)       { s.update(); s.draw() }
      for (const p of particles)      { p.update(); p.draw() }
      for (const s of shootingStars)  { s.update(); s.draw() }

      // Lazily sync particle count every 60 frames (density slider changes)
      if (++frameCount % 60 === 0) adjustParticleCount()
    }

    // ─── Event listeners (desktop mouse only — no touch binding) ───────────
    const onMouseMove = (e: MouseEvent) => { mouse.x = e.clientX; mouse.y = e.clientY; mouse.active = true }
    const onMouseLeave = () => { mouse.x = -1000; mouse.y = -1000; mouse.active = false }

    window.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mouseleave', onMouseLeave)
    window.addEventListener('resize', resize)

    // ─── Init ──────────────────────────────────────────────────────────────
    resize()
    shootingStars.push(new ShootingStar(), new ShootingStar())
    animate()

    // Register imperative API
    darkAPI.current = { triggerShootingStar, triggerShockwave, syncParticleProperties, reinitStars: initBackgroundStars, adjustParticles: adjustParticleCount }

    return () => {
      cancelAnimationFrame(animFrameId)
      window.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseleave', onMouseLeave)
      window.removeEventListener('resize', resize)
      darkAPI.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ pointerEvents: 'none' }}
    />
  )
}
