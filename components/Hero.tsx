'use client'

import { ArrowRight, Sparkles } from 'lucide-react'

export function Hero() {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center pt-24 pb-16 px-4 md:px-8 lg:px-16"
    >
      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-8 items-center">

        {/* ── Left col: text content ───────────────────────────────────────── */}
        <div className="flex flex-col gap-6 order-2 md:order-1">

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
              Available for new projects
              <Sparkles size={11} />
            </span>
          </div>

          {/* Headline */}
          <div className="flex flex-col gap-2">
            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              Building AI that
              <br />
              <span className="gradient-text">thinks with you,</span>
              <br />
              not for you.
            </h1>
          </div>

          {/* Sub-headline */}
          <p
            className="text-base md:text-lg leading-relaxed max-w-md"
            style={{ color: 'var(--text-secondary)' }}
          >
            I&apos;m Samson Lai — an AI Developer &amp; Strategist crafting intelligent
            systems, generative interfaces, and human-centred AI experiences.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 mt-2">
            <a
              href="#projects"
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-opacity hover:opacity-90"
              style={{
                background: 'linear-gradient(to right, var(--accent-from), var(--accent-to))',
                color: '#fff',
              }}
            >
              View my work
              <ArrowRight size={15} strokeWidth={2.5} />
            </a>
            <a
              href="#contact"
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-colors"
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                color: 'var(--text-primary)',
              }}
            >
              Get in touch
            </a>
          </div>
        </div>

        {/* ── Right col: avatar / visual ───────────────────────────────────── */}
        <div className="flex justify-center md:justify-end order-1 md:order-2">
          <div className="relative">
            {/* Outer glow ring */}
            <div
              className="absolute inset-0 rounded-3xl blur-2xl opacity-40 scale-105"
              style={{
                background: 'linear-gradient(135deg, var(--accent-from), var(--accent-to))',
              }}
            />
            {/* Avatar placeholder card */}
            <div
              className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-3xl overflow-hidden"
              style={{
                border: '1px solid var(--border)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                background: 'var(--surface)',
              }}
            >
              <div className="w-full h-full gradient-accent opacity-80" />
              {/* Overlay label — remove once real avatar is provided */}
              <div className="absolute inset-0 flex items-end p-5">
                <div className="flex flex-col gap-0.5">
                  <span
                    className="text-base font-bold"
                    style={{ color: '#fff' }}
                  >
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

      </div>
    </section>
  )
}
