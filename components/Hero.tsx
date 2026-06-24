'use client'

import Image from 'next/image'
import { motion, useReducedMotion, useMotionValue, useTransform, useSpring } from 'framer-motion'
import { Lock, Activity, Mail, Download } from 'lucide-react'

export function Hero() {
  const prefersReduced = useReducedMotion()

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), { stiffness: 300, damping: 30 })
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), { stiffness: 300, damping: 30 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => { mouseX.set(0); mouseY.set(0) }

  const buttonTransition = prefersReduced
    ? { duration: 0 }
    : { duration: 0.3, ease: [0.25, 1, 0.5, 1] as const }

  return (
    <>
      <section className="min-h-screen flex items-center pt-24 pb-16 px-4 md:px-8 lg:px-16">
        <div className="w-full max-w-6xl mx-auto flex flex-col gap-4">

          {/* ── Status pill — top center ─────────────────────────────────────── */}
          <div className="flex justify-center mb-12">
            <span
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full font-mono text-[10px] tracking-widest uppercase font-bold"
              style={{
                background: 'color-mix(in srgb, var(--nav-bg) 80%, transparent)',
                border: '1px solid var(--border)',
                color: 'var(--text-secondary)',
                boxShadow: '0 0 15px color-mix(in srgb, var(--background) 75%, transparent)',
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#4ADE80' }} />
              Available for new opportunities
            </span>
          </div>

          {/* ── Two-column row ───────────────────────────────────────────────── */}
          <div className="flex flex-col lg:grid lg:grid-cols-2 gap-8 lg:gap-10 items-stretch mx-auto w-full">

            {/* ── Avatar column: Developer ID Badge ──────────────────────────── */}
            <div
              className="flex justify-center"
              style={{ perspective: 1200 }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              <motion.div
                className="profile-colorful-card relative w-full max-w-sm lg:max-w-[300px] xl:max-w-[340px] rounded-[2.5rem] p-4 lg:p-5 xl:p-6 flex flex-col items-center"
                style={{
                  rotateX: prefersReduced ? 0 : rotateX,
                  rotateY: prefersReduced ? 0 : rotateY,
                  transformStyle: 'preserve-3d',
                  background: 'var(--surface)',
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                  border: '1px solid var(--border)',
                  boxShadow: '0 0 28px var(--card-active-glow), 0 4px 32px rgba(0,0,0,0.06), inset 0 1px 1px rgba(255,255,255,0.8)',
                }}
              >
                <div className="profile-glow-punch-wrapper z-0">
                  <div className="profile-glow-source profile-static-layer" />
                </div>

                <div className="profile-sharp-punch-wrapper z-0">
                  <div className="profile-sharp-source profile-static-layer" />
                </div>

                {/* Dark mode: internal amber glow */}
                <div
                  className="absolute inset-0 hidden dark:block pointer-events-none rounded-[2.5rem]"
                  style={{ background: 'radial-gradient(circle at 30% 30%, rgba(255,197,45,0.12), transparent 65%)' }}
                />

                {/* ── Top Bar ───────────────────────────────────────────── */}
                <div className="relative z-10 w-full flex justify-between items-center mb-6">
                  <div
                    className="flex items-center gap-2 px-3 py-1.5 rounded-full backdrop-blur-md"
                    style={{
                      background: 'var(--nav-bg)',
                      border: '1px solid var(--border)',
                      boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.9)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <Lock size={12} />
                    <span className="text-[10px] font-bold tracking-widest uppercase">Secure Access</span>
                  </div>
                  <div
                    className="p-1.5 rounded-full backdrop-blur-md"
                    style={{
                      background: 'var(--nav-bg)',
                      border: '1px solid var(--border)',
                      boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.9)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <Activity size={16} />
                  </div>
                </div>

                {/* ── Portrait ──────────────────────────────────────────── */}
                <div
                  className="group relative z-10 w-full aspect-square rounded-[2rem] mb-8 flex items-center justify-center overflow-hidden transition-all duration-300"
                  style={{
                    background: 'rgba(255,255,255,0.2)',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    border: '1px solid var(--border)',
                    boxShadow: 'inset 0 4px 20px rgba(28,69,60,0.05), 0 1px 1px rgba(255,255,255,0.5)',
                  }}
                >
                  <Image
                    src="/avatar.png"
                    alt="Samson Lai"
                    fill
                    sizes="(max-width: 768px) 100vw, 340px"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    priority
                  />
                </div>

                {/* ── Identity ──────────────────────────────────────────── */}
                <div className="relative z-10 text-center mb-8 w-full">
                  <h2
                    className="text-[1.6rem] font-extrabold tracking-[0.15em] uppercase mb-2 drop-shadow-sm"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    Samson Lai
                  </h2>
                  <p
                    className="text-[0.7rem] font-bold tracking-[0.2em] uppercase"
                    style={{ color: 'var(--accent-secondary)' }}
                  >
                    AI Developer &amp; Strategist
                  </p>
                  <div
                    className="w-3/4 h-[2px] rounded-full mx-auto mt-6 opacity-60"
                    style={{ background: 'linear-gradient(90deg, transparent, var(--accent-from), var(--accent-to), transparent)' }}
                  />
                </div>

                {/* ── Social Icons ──────────────────────────────────────── */}
                <div className="relative z-10 flex justify-center gap-4 w-full">
                  {[
                    {
                      href: 'https://github.com/Samson0222',
                      icon: (
                        <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                        </svg>
                      ),
                    },
                    {
                      href: 'https://linkedin.com/in/samsonlai0222',
                      icon: (
                        <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                          <rect x="2" y="9" width="4" height="12" />
                          <circle cx="4" cy="4" r="2" />
                        </svg>
                      ),
                    },
                    {
                      href: 'https://mail.google.com/mail/?view=cm&to=samsonlai020222@gmail.com',
                      icon: <Mail size={20} strokeWidth={1.5} />,
                    },
                  ].map(({ href, icon }) => (
                    <a
                      key={href}
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-lg"
                      style={{
                        background: 'var(--nav-bg)',
                        border: '1px solid var(--border)',
                        boxShadow: '0 4px 12px rgba(28,69,60,0.05), inset 0 1px 1px rgba(255,255,255,0.9)',
                        color: 'var(--text-primary)',
                      }}
                      onMouseEnter={e => {
                        const el = e.currentTarget as HTMLElement
                        el.style.background = 'var(--surface-solid)'
                        el.style.transform = 'translateY(-4px)'
                        el.style.boxShadow = '0 8px 16px var(--card-active-glow)'
                        el.style.color = 'var(--accent-from)'
                      }}
                      onMouseLeave={e => {
                        const el = e.currentTarget as HTMLElement
                        el.style.background = 'var(--nav-bg)'
                        el.style.transform = 'translateY(0)'
                        el.style.boxShadow = '0 4px 12px rgba(28,69,60,0.05), inset 0 1px 1px rgba(255,255,255,0.9)'
                        el.style.color = 'var(--text-primary)'
                      }}
                    >
                      {icon}
                    </a>
                  ))}
                </div>

              </motion.div>
            </div>

            {/* ── Content column ──────────────────────────────────────────────── */}
            <div className="h-full flex flex-col justify-center gap-6 items-center text-center lg:items-start lg:text-left">

              {/* Headline */}
              <h1
                className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight tracking-tight text-glow"
                style={{ color: 'var(--text-primary)' }}
              >
                <span className="block">Hi, I&apos;m Samson.</span>
                <span className="block">
                  <span className="gradient-text text-glow">Engineer</span> by trade.{' '}
                  <span className="gradient-text text-glow">Strategist</span> by nature.
                </span>
              </h1>

              {/* Description */}
              <p
                className="text-sm md:text-base leading-relaxed max-w-lg text-justify"
                style={{ color: 'var(--text-secondary)' }}
              >
                I am a recent AI graduate with{' '}
                <span style={{ color: 'var(--accent-from)', fontWeight: 500 }}>First Class Honours</span>{' '}
                who thrives on building complex systems beneath the surface. My focus lies in orchestrating{' '}
                <span style={{ color: 'var(--accent-from)', fontWeight: 500 }}>intelligent multi-agent workflows</span>{' '}
                and engineering highly{' '}
                <span style={{ color: 'var(--accent-from)', fontWeight: 500 }}>resilient backend architectures</span>.
                By blending advanced server-side automation with a sharp business analyst mindset, I translate ambitious
                strategic goals into{' '}
                <span style={{ color: 'var(--accent-from)', fontWeight: 500 }}>secure, deterministic digital solutions</span>.
              </p>

              {/* CTAs */}
              <div className="mt-auto flex flex-row gap-1.5 sm:gap-3 md:gap-4 justify-center lg:justify-start">
                <motion.a
                  href="/Samson_Lai_CV.pdf"
                  download="Samson_Lai_CV.pdf"
                  whileHover={prefersReduced ? undefined : { scale: 1.02 }}
                  transition={buttonTransition}
                  className="flex items-center gap-1 justify-center rounded-full font-semibold text-sm px-3 py-2 sm:px-4 sm:py-2.5 md:text-base md:px-6 md:py-3"
                  style={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                    backdropFilter: 'blur(16px)',
                    WebkitBackdropFilter: 'blur(16px)',
                    color: 'var(--text-primary)',
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLElement
                    el.style.background = 'color-mix(in srgb, var(--accent-from) 12%, var(--surface))'
                    el.style.color = 'var(--accent-from)'
                    el.style.borderColor = 'var(--accent-from)'
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLElement
                    el.style.background = 'var(--surface)'
                    el.style.color = 'var(--text-primary)'
                    el.style.borderColor = 'var(--border)'
                  }}
                >
                  <Download size={14} strokeWidth={2} />
                  Download CV
                </motion.a>

                <motion.a
                  href="/projects"
                  whileHover={prefersReduced ? undefined : { scale: 1.02 }}
                  transition={buttonTransition}
                  className="flex items-center justify-center rounded-full font-semibold text-sm px-3 py-2 sm:px-4 sm:py-2.5 md:text-base md:px-6 md:py-3"
                  style={{
                    background: 'linear-gradient(to right, var(--accent-from), var(--accent-to))',
                    color: '#fff',
                    textShadow: '0 2px 4px rgba(0,0,0,0.6)',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.15)',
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
                  className="flex items-center justify-center rounded-full font-semibold text-sm px-3 py-2 sm:px-4 sm:py-2.5 md:text-base md:px-6 md:py-3"
                  style={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                    backdropFilter: 'blur(16px)',
                    WebkitBackdropFilter: 'blur(16px)',
                    color: 'var(--text-primary)',
                  }}
                  onMouseEnter={e => {
                    ;(e.currentTarget as HTMLElement).style.background = 'color-mix(in srgb, var(--accent-from) 12%, var(--surface))'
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

    </>
  )
}
