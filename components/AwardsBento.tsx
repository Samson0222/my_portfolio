'use client'

import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Lightbulb, HeartPulse, GraduationCap, ShieldCheck, RotateCw } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const CARDS: {
  icon: LucideIcon
  label: string
  title: string
  subtitle?: string
  description: string
}[] = [
  {
    icon: Lightbulb,
    label: 'Innovation & Enterprise',
    title: 'National Finalist',
    subtitle: 'Hilti ITC 2024 (Team VeraxAI)',
    description:
      'Developed an AI-powered HR system designed to strengthen enterprise talent acquisition capabilities.',
  },
  {
    icon: HeartPulse,
    label: 'Health & Technology',
    title: '3rd Prize',
    subtitle: 'Medical Grand Challenge (Team CarciScan)',
    description:
      'Innovated at the intersection of healthcare and cutting-edge technology to tackle real-world medical challenges.',
  },
  {
    icon: GraduationCap,
    label: 'Academic Excellence',
    title: 'First Class Honours',
    subtitle: 'BSc Artificial Intelligence',
    description:
      'Awarded Bachelor of Computer Science, graduating with highest distinction and a deep, formalized understanding of intelligent systems.',
  },
  {
    icon: ShieldCheck,
    label: 'Security & Resilience',
    title: 'RCCE Workshop',
    subtitle: undefined,
    description:
      "Completed the 'Attack, Protect and How to Hack' cybersecurity workshop, ensuring security is built into the foundation of my development.",
  },
]

function FlipCard({ card }: { card: (typeof CARDS)[number] }) {
  const [flipped, setFlipped] = useState(false)
  const prefersReduced = useReducedMotion()
  const Icon = card.icon

  const glassFront = {
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
  }

  const glassBack = {
    background: 'color-mix(in srgb, var(--accent-from) 10%, var(--surface))',
    border: '1px solid var(--border)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
  }

  // ── Reduced-motion fallback: opacity crossfade ───────────────────────────
  if (prefersReduced) {
    return (
      <div
        className="relative w-[280px] h-[380px] rounded-3xl cursor-pointer overflow-hidden"
        onClick={() => setFlipped(f => !f)}
      >
        {/* Front */}
        <motion.div
          className="absolute inset-0 rounded-3xl flex flex-col items-center justify-center p-6 text-center gap-4"
          style={glassFront}
          animate={{ opacity: flipped ? 0 : 1 }}
          transition={{ duration: 0.15 }}
        >
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center"
            style={{
              background: 'color-mix(in srgb, var(--accent-from) 12%, transparent)',
              boxShadow: '0 0 28px color-mix(in srgb, var(--accent-from) 20%, transparent)',
            }}
          >
            <Icon size={44} style={{ color: 'var(--accent-from)' }} />
          </div>
          <span
            className="text-xs font-semibold tracking-widest uppercase"
            style={{ color: 'var(--accent-secondary)' }}
          >
            {card.label}
          </span>
          <div className="absolute bottom-4 right-4 flex items-center gap-1.5 opacity-50">
            <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>Click to flip</span>
            <RotateCw size={13} style={{ color: 'var(--text-secondary)' }} />
          </div>
        </motion.div>
        {/* Back */}
        <motion.div
          className="absolute inset-0 rounded-3xl p-6 flex flex-col"
          style={glassBack}
          animate={{ opacity: flipped ? 1 : 0 }}
          initial={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          <h3 className="text-2xl font-bold leading-tight mb-2" style={{ color: 'var(--text-primary)' }}>
            {card.title}
          </h3>
          {card.subtitle && (
            <span className="text-sm font-semibold mb-3" style={{ color: 'var(--accent-secondary)' }}>
              {card.subtitle}
            </span>
          )}
          <p className="text-sm leading-relaxed mt-auto" style={{ color: 'var(--text-secondary)' }}>
            {card.description}
          </p>
        </motion.div>
      </div>
    )
  }

  // ── Full 3D flip ─────────────────────────────────────────────────────────
  return (
    <div
      className="w-[280px] h-[380px] cursor-pointer"
      style={{ perspective: 1000 }}
      onClick={() => setFlipped(f => !f)}
    >
      <motion.div
        className="relative w-full h-full"
        style={{ transformStyle: 'preserve-3d' }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] as const }}
      >
        {/* Front face */}
        <div
          className="absolute inset-0 rounded-3xl flex flex-col items-center justify-center p-6 text-center gap-4"
          style={{ ...glassFront, backfaceVisibility: 'hidden' }}
        >
          {/* Icon with radial glow circle */}
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center"
            style={{
              background: 'color-mix(in srgb, var(--accent-from) 12%, transparent)',
              boxShadow: '0 0 28px color-mix(in srgb, var(--accent-from) 20%, transparent)',
            }}
          >
            <Icon size={44} style={{ color: 'var(--accent-from)' }} />
          </div>
          {/* Category label */}
          <span
            className="text-xs font-semibold tracking-widest uppercase"
            style={{ color: 'var(--accent-secondary)' }}
          >
            {card.label}
          </span>
          {/* Flip cue — anchored bottom right */}
          <div className="absolute bottom-4 right-4 flex items-center gap-1.5 opacity-50 animate-pulse">
            <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>Click to flip</span>
            <RotateCw size={13} style={{ color: 'var(--text-secondary)' }} />
          </div>
        </div>

        {/* Back face — initialized at rotateY 180 so it starts hidden */}
        <div
          className="absolute inset-0 rounded-3xl p-6 flex flex-col"
          style={{
            ...glassBack,
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
        >
          <h3
            className="text-2xl font-bold leading-tight mb-2"
            style={{ color: 'var(--text-primary)' }}
          >
            {card.title}
          </h3>
          {card.subtitle && (
            <span
              className="text-sm font-semibold mb-3"
              style={{ color: 'var(--accent-secondary)' }}
            >
              {card.subtitle}
            </span>
          )}
          <p
            className="text-sm leading-relaxed mt-auto"
            style={{ color: 'var(--text-secondary)' }}
          >
            {card.description}
          </p>
        </div>
      </motion.div>
    </div>
  )
}

export function AwardsBento() {
  return (
    <section className="py-24 px-4 md:px-8 lg:px-16">
      <div className="w-full max-w-6xl mx-auto">

        {/* Section header */}
        <div className="mb-12 text-center">
          <h2
            className="text-3xl md:text-4xl font-bold mb-3"
            style={{ color: 'var(--text-primary)' }}
          >
            My <span className="gradient-text">Awards &amp; Recognition</span>.
          </h2>
          <p className="text-sm md:text-base" style={{ color: 'var(--text-secondary)' }}>
            Milestones in innovation, academic excellence, and competitive problem-solving.
          </p>
        </div>

        {/* Mobile: horizontal scroll-snap carousel */}
        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-4 scroll-pl-4 px-4 md:hidden">
          {CARDS.map((card, i) => (
            <div key={i} className="flex-shrink-0 snap-center">
              <FlipCard card={card} />
            </div>
          ))}
        </div>

        {/* Desktop: centered flex-wrap — cards stay portrait, do not stretch */}
        <div className="hidden md:flex flex-wrap justify-center gap-6 lg:gap-8">
          {CARDS.map((card, i) => (
            <FlipCard key={i} card={card} />
          ))}
        </div>

      </div>
    </section>
  )
}
