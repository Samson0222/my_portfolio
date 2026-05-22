'use client'

import { Trophy, Star, Zap, Award } from 'lucide-react'

const CARDS = [
  {
    id: 1,
    icon: Trophy,
    label: 'Hackathon Winner',
    title: '1st Place — AI Track',
    body: 'Took first place at the National Tech Hackathon 2024, building a real-time AI triage system for emergency dispatch in 36 hours.',
    accent: true,
    colSpan: 'md:col-span-2',
    rowSpan: '',
  },
  {
    id: 2,
    icon: Star,
    label: 'Recognition',
    title: 'Dean\'s Award',
    body: 'Awarded for academic excellence and outstanding research contribution in AI systems design.',
    accent: false,
    colSpan: 'md:col-span-1',
    rowSpan: '',
  },
  {
    id: 3,
    icon: Zap,
    label: 'Open Source',
    title: 'Top Contributor',
    body: 'Core contributor to an open-source AI agent framework — 2k+ GitHub stars, adopted by 300+ developers worldwide.',
    accent: false,
    colSpan: 'md:col-span-1',
    rowSpan: 'md:row-span-2',
  },
  {
    id: 4,
    icon: Award,
    label: 'Publication',
    title: 'Research Paper',
    body: 'Co-authored a paper on context compression in long-horizon LLM agents, accepted at an international AI conference.',
    accent: false,
    colSpan: 'md:col-span-2',
    rowSpan: '',
  },
]

function BentoCard({ card }: { card: (typeof CARDS)[number] }) {
  const Icon = card.icon
  return (
    <div
      className={`${card.colSpan} ${card.rowSpan} rounded-3xl p-6 flex flex-col gap-4`}
      style={
        card.accent
          ? {
              background: 'linear-gradient(135deg, var(--accent-from), var(--accent-to))',
              border: '1px solid transparent',
            }
          : {
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
            }
      }
    >
      <div className="flex items-center gap-3">
        <div
          className="w-9 h-9 rounded-2xl flex items-center justify-center flex-shrink-0"
          style={
            card.accent
              ? { background: 'rgba(255,255,255,0.25)' }
              : {
                  background: 'linear-gradient(135deg, var(--accent-from), var(--accent-to))',
                }
          }
        >
          <Icon
            size={17}
            strokeWidth={2}
            color={card.accent ? '#fff' : '#fff'}
          />
        </div>
        <span
          className="text-xs font-semibold tracking-widest uppercase"
          style={{ color: card.accent ? 'rgba(255,255,255,0.8)' : 'var(--text-secondary)' }}
        >
          {card.label}
        </span>
      </div>

      <div className="flex flex-col gap-2">
        <h3
          className="text-xl font-bold leading-tight"
          style={{ color: card.accent ? '#fff' : 'var(--text-primary)' }}
        >
          {card.title}
        </h3>
        <p
          className="text-sm leading-relaxed"
          style={{ color: card.accent ? 'rgba(255,255,255,0.85)' : 'var(--text-secondary)' }}
        >
          {card.body}
        </p>
      </div>
    </div>
  )
}

export function AwardsBento() {
  return (
    <section id="playground" className="py-24 px-4 md:px-8 lg:px-16">
      <div className="w-full max-w-6xl mx-auto">

        {/* Section header */}
        <div className="mb-12 text-center">
          <span
            className="text-xs font-semibold tracking-widest uppercase mb-3 block"
            style={{ color: 'var(--accent-secondary)' }}
          >
            Accolades
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold"
            style={{ color: 'var(--text-primary)' }}
          >
            Awards &amp; Recognition
          </h2>
        </div>

        {/* Mobile: vertical flex-col */}
        <div className="flex flex-col gap-4 md:hidden">
          {CARDS.map(card => (
            <div
              key={card.id}
              className="rounded-3xl p-6 flex flex-col gap-4"
              style={
                card.accent
                  ? {
                      background: 'linear-gradient(135deg, var(--accent-from), var(--accent-to))',
                    }
                  : {
                      background: 'var(--surface)',
                      border: '1px solid var(--border)',
                      backdropFilter: 'blur(16px)',
                      WebkitBackdropFilter: 'blur(16px)',
                    }
              }
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-2xl flex items-center justify-center flex-shrink-0"
                  style={
                    card.accent
                      ? { background: 'rgba(255,255,255,0.25)' }
                      : {
                          background: 'linear-gradient(135deg, var(--accent-from), var(--accent-to))',
                        }
                  }
                >
                  <card.icon size={17} strokeWidth={2} color="#fff" />
                </div>
                <span
                  className="text-xs font-semibold tracking-widest uppercase"
                  style={{ color: card.accent ? 'rgba(255,255,255,0.8)' : 'var(--text-secondary)' }}
                >
                  {card.label}
                </span>
              </div>
              <div className="flex flex-col gap-2">
                <h3
                  className="text-xl font-bold leading-tight"
                  style={{ color: card.accent ? '#fff' : 'var(--text-primary)' }}
                >
                  {card.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: card.accent ? 'rgba(255,255,255,0.85)' : 'var(--text-secondary)' }}
                >
                  {card.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop: 3-col CSS Grid per Bento blueprint */}
        <div className="hidden md:grid md:grid-cols-3 gap-4 auto-rows-[minmax(180px,auto)]">
          {CARDS.map(card => (
            <BentoCard key={card.id} card={card} />
          ))}
        </div>

      </div>
    </section>
  )
}
