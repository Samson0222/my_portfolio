'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { useTheme } from 'next-themes'

const CARDS = [
  {
    label: 'Innovation & Enterprise',
    title: 'National Finalist',
    subtitle: 'Hilti ITC 2024',
    description:
      'Developed an AI-powered HR system designed to strengthen enterprise talent acquisition capabilities.',
    colSpan: 'md:col-span-2',
  },
  {
    label: 'Health & Technology',
    title: 'Competitor',
    subtitle: 'Medical Grand Challenge (Team CarciScan)',
    description:
      'Innovated at the intersection of healthcare and cutting-edge technology to tackle real-world medical challenges.',
    colSpan: 'md:col-span-1',
  },
  {
    label: 'Academic Excellence',
    title: 'First Class Honours',
    subtitle: 'BSc Artificial Intelligence',
    description:
      'Awarded Bachelor of Computer Science, graduating with highest distinction and a deep, formalized understanding of intelligent systems.',
    colSpan: 'md:col-span-1',
  },
  {
    label: 'Security & Resilience',
    title: 'RCCE Workshop',
    subtitle: undefined,
    description:
      "Completed the 'Attack, Protect and How to Hack' cybersecurity workshop, ensuring security is built into the foundation of my development.",
    colSpan: 'md:col-span-2',
  },
]

function BentoCard({ card }: { card: (typeof CARDS)[number] }) {
  const { resolvedTheme } = useTheme()
  const prefersReduced = useReducedMotion()

  const glowShadow =
    resolvedTheme === 'dark'
      ? '0 0 24px rgba(255, 197, 45, 0.4)'
      : '0 0 24px rgba(239, 162, 105, 0.5)'

  return (
    <motion.div
      className={`${card.colSpan} rounded-3xl p-6 flex flex-col gap-3`}
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
      }}
      whileHover={prefersReduced ? undefined : { scale: 1.02, boxShadow: glowShadow }}
      transition={prefersReduced ? undefined : { duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
    >
      <span
        className="text-xs font-semibold tracking-widest uppercase"
        style={{ color: 'var(--accent-secondary)' }}
      >
        {card.label}
      </span>
      <h3
        className="text-xl font-bold leading-tight"
        style={{ color: 'var(--text-primary)' }}
      >
        {card.title}
      </h3>
      {card.subtitle && (
        <span
          className="text-sm"
          style={{ color: 'var(--accent-secondary)' }}
        >
          {card.subtitle}
        </span>
      )}
      <p
        className="text-sm leading-relaxed"
        style={{ color: 'var(--text-secondary)' }}
      >
        {card.description}
      </p>
    </motion.div>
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

        {/* Mobile: vertical stack */}
        <div className="flex flex-col gap-6 md:hidden">
          {CARDS.map((card, i) => (
            <BentoCard key={i} card={card} />
          ))}
        </div>

        {/* Desktop: 3-col CSS Grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-6">
          {CARDS.map((card, i) => (
            <BentoCard key={i} card={card} />
          ))}
        </div>

      </div>
    </section>
  )
}
