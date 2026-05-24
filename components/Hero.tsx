'use client'

import { motion, useReducedMotion } from 'framer-motion'

export function Hero() {
  const prefersReduced = useReducedMotion()

  const buttonTransition = prefersReduced
    ? { duration: 0 }
    : { duration: 0.3, ease: [0.25, 1, 0.5, 1] as const }

  return (
    <section
      className="min-h-screen flex items-center pt-24 pb-16 px-4 md:px-8 lg:px-16"
    >
      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-8 items-center">

        {/* ── Left col: avatar — order-1 on desktop ───────────────────────── */}
        <div className="flex justify-center md:justify-start order-1">
          <div className="relative">
            {/* Outer soft glow */}
            <div
              className="absolute -inset-4 rounded-full blur-2xl opacity-30"
              style={{
                background: 'linear-gradient(135deg, var(--accent-from), var(--accent-to))',
              }}
            />
            {/* Mid ring */}
            <div
              className="absolute -inset-1.5 rounded-full opacity-40"
              style={{
                border: '1px solid var(--accent-from)',
              }}
            />
            {/* Inner ring */}
            <div
              className="absolute -inset-0.5 rounded-full"
              style={{
                border: '1.5px solid var(--accent-from)',
                opacity: 0.7,
              }}
            />
            {/* Avatar circle */}
            <div
              className="relative w-64 h-64 md:w-72 md:h-72 lg:w-96 lg:h-96 rounded-full overflow-hidden"
              style={{
                border: '2px solid var(--accent-from)',
              }}
            >
              <div className="w-full h-full gradient-accent opacity-80" />
              {/* Overlay label — remove once real avatar is provided */}
              <div className="absolute inset-0 flex items-end p-5">
                <div className="flex flex-col gap-0.5">
                  <span className="text-base font-bold" style={{ color: '#fff' }}>
                    Samson Lai
                  </span>
                  <span className="text-xs" style={{ color: 'rgba(255,255,255,0.75)' }}>
                    AI Developer &amp; Strategist
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Right col: text content — order-2 on desktop ────────────────── */}
        <div className="flex flex-col gap-6 order-2">

          {/* Status pill */}
          <div className="flex items-center gap-2 w-fit">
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
              AI Developer &amp; Strategist
            </span>
          </div>

          {/* Headline */}
          <div className="flex flex-col gap-2">
            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              Hi, I&apos;m Samson.{' '}
              <span className="gradient-text">Engineer</span>{' '}
              by trade.{' '}
              <span className="gradient-text">Strategist</span>{' '}
              by nature.
            </h1>
          </div>

          {/* Sub-headline */}
          <p
            className="text-base md:text-lg leading-relaxed max-w-md"
            style={{ color: 'var(--text-secondary)' }}
          >
            I am a recent AI graduate who loves building beneath the surface. From engineering resilient{' '}
            <span style={{ color: 'var(--accent-secondary)' }}>backend architectures</span>{' '}
            to orchestrating{' '}
            <span style={{ color: 'var(--accent-secondary)' }}>multi-agent workflows</span>
            , I turn complex technical challenges into intelligent, real-world solutions.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 mt-2">
            <motion.a
              href="/projects"
              whileHover={prefersReduced ? undefined : { scale: 1.02 }}
              transition={buttonTransition}
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold"
              style={{
                background: 'linear-gradient(to right, var(--accent-from), var(--accent-to))',
                color: '#fff',
                boxShadow: '0 4px 15px rgba(0,0,0,0.15)',
                transition: 'box-shadow 0.3s cubic-bezier(0.25, 1, 0.5, 1), filter 0.3s cubic-bezier(0.25, 1, 0.5, 1)',
              }}
              onMouseEnter={e => {
                ;(e.currentTarget as HTMLElement).style.boxShadow =
                  '0 6px 25px rgba(0,0,0,0.25)'
                ;(e.currentTarget as HTMLElement).style.filter = 'brightness(1.1)'
              }}
              onMouseLeave={e => {
                ;(e.currentTarget as HTMLElement).style.boxShadow =
                  '0 4px 15px rgba(0,0,0,0.15)'
                ;(e.currentTarget as HTMLElement).style.filter = 'brightness(1)'
              }}
            >
              View my work
            </motion.a>
            <motion.a
              href="/about"
              whileHover={prefersReduced ? undefined : { scale: 1.02 }}
              transition={buttonTransition}
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold"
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
    </section>
  )
}
