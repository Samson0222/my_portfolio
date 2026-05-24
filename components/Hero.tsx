'use client'

import { motion, useReducedMotion, useMotionValue, useTransform, useSpring } from 'framer-motion'

export function Hero() {
  const prefersReduced = useReducedMotion()

  // 3D tilt — normalized mouse position (-0.5 to 0.5) within avatar bounds
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), { stiffness: 300, damping: 30 })
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), { stiffness: 300, damping: 30 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  const buttonTransition = prefersReduced
    ? { duration: 0 }
    : { duration: 0.3, ease: [0.25, 1, 0.5, 1] as const }

  return (
    <section className="min-h-screen flex items-center pt-24 pb-16 px-4 md:px-8 lg:px-16">
      <div className="w-full max-w-6xl mx-auto flex flex-col gap-10">

        {/* ── Status pill — top center ─────────────────────────────────────── */}
        <div className="flex justify-center">
          <span
            className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium"
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              color: 'var(--text-secondary)',
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ background: '#4ADE80' }}
            />
            Available for new opportunities
          </span>
        </div>

        {/* ── Two-column row ───────────────────────────────────────────────── */}
        <div className="flex flex-col md:flex-row gap-12 items-center">

          {/* Avatar column */}
          <div
            className="flex-shrink-0 flex justify-center md:justify-start"
            style={{ perspective: 1000 }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <motion.div
              style={{
                rotateX: prefersReduced ? 0 : rotateX,
                rotateY: prefersReduced ? 0 : rotateY,
              }}
            >
              <div
                className="relative w-64 h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-3xl overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, var(--surface), color-mix(in srgb, var(--accent-from) 20%, var(--surface)))',
                  border: '1px solid var(--border)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.1)',
                }}
              >
                {/* Subtle inner radial glow */}
                <div
                  className="absolute inset-0 opacity-40"
                  style={{
                    background: 'radial-gradient(circle at 35% 35%, var(--accent-from), transparent 60%)',
                  }}
                />
              </div>
            </motion.div>
          </div>

          {/* Content column — centered on mobile/tablet, left-aligned on desktop */}
          <div className="flex flex-col gap-6 items-center text-center md:items-start md:text-left">

            {/* Headline */}
            <h1
              className="text-5xl lg:text-6xl font-bold leading-tight tracking-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              <span className="block">Hi, I&apos;m Samson.</span>
              <span className="block">
                <span className="gradient-text">Engineer</span> by trade.{' '}
                <span className="gradient-text">Strategist</span> by nature.
              </span>
            </h1>

            {/* Description */}
            <p
              className="text-sm md:text-base leading-relaxed max-w-lg"
              style={{ color: 'var(--text-secondary)' }}
            >
              I am a recent AI graduate with{' '}
              <span style={{ color: 'var(--accent-secondary)', fontWeight: 500 }}>
                First Class Honours
              </span>{' '}
              who thrives on building complex systems beneath the surface. My focus lies in
              orchestrating{' '}
              <span style={{ color: 'var(--accent-secondary)', fontWeight: 500 }}>
                intelligent multi-agent workflows
              </span>{' '}
              and engineering highly{' '}
              <span style={{ color: 'var(--accent-secondary)', fontWeight: 500 }}>
                resilient backend architectures
              </span>
              . By blending advanced server-side automation with a sharp business analyst
              mindset, I translate ambitious strategic goals into{' '}
              <span style={{ color: 'var(--accent-secondary)', fontWeight: 500 }}>
                secure, deterministic digital solutions
              </span>
              .
            </p>

            {/* CTAs — always flex-row, never stack */}
            <div className="flex flex-row gap-4 md:gap-8 justify-center md:justify-start">
              <motion.a
                href="/projects"
                whileHover={prefersReduced ? undefined : { scale: 1.02 }}
                transition={buttonTransition}
                className="flex items-center justify-center rounded-full font-semibold
                           text-xs px-3 py-2 sm:text-sm md:text-base md:px-6 md:py-3"
                style={{
                  background: 'linear-gradient(to right, var(--accent-from), var(--accent-to))',
                  color: '#fff',
                  textShadow: '0 2px 4px rgba(0,0,0,0.6)',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.15)',
                  transition: 'box-shadow 0.3s cubic-bezier(0.25, 1, 0.5, 1), filter 0.3s cubic-bezier(0.25, 1, 0.5, 1)',
                }}
                onMouseEnter={e => {
                  ;(e.currentTarget as HTMLElement).style.boxShadow = '0 6px 25px rgba(0,0,0,0.25)'
                  ;(e.currentTarget as HTMLElement).style.filter = 'brightness(1.1)'
                }}
                onMouseLeave={e => {
                  ;(e.currentTarget as HTMLElement).style.boxShadow = '0 4px 15px rgba(0,0,0,0.15)'
                  ;(e.currentTarget as HTMLElement).style.filter = 'brightness(1)'
                }}
              >
                View My Work
              </motion.a>

              <motion.a
                href="/about"
                whileHover={prefersReduced ? undefined : { scale: 1.02 }}
                transition={buttonTransition}
                className="flex items-center justify-center rounded-full font-semibold
                           text-xs px-3 py-2 sm:text-sm md:text-base md:px-6 md:py-3"
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  color: 'var(--text-primary)',
                  transition: 'background 0.3s cubic-bezier(0.25, 1, 0.5, 1), color 0.3s cubic-bezier(0.25, 1, 0.5, 1), border-color 0.3s cubic-bezier(0.25, 1, 0.5, 1)',
                }}
                onMouseEnter={e => {
                  ;(e.currentTarget as HTMLElement).style.background =
                    'color-mix(in srgb, var(--accent-from) 12%, var(--surface))'
                  ;(e.currentTarget as HTMLElement).style.color = 'var(--accent-from)'
                  ;(e.currentTarget as HTMLElement).style.borderColor = 'var(--accent-from)'
                }}
                onMouseLeave={e => {
                  ;(e.currentTarget as HTMLElement).style.background = 'var(--surface)'
                  ;(e.currentTarget as HTMLElement).style.color = 'var(--text-primary)'
                  ;(e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'
                }}
              >
                Read My Story →
              </motion.a>
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}
