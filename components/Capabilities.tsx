'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, useReducedMotion, type PanInfo } from 'framer-motion'
import { Network, Server, Terminal } from 'lucide-react'
import { StarBorder } from './StarBorder'

const CARD_GAP = 28

const BLOCKS = [
  {
    icon: Network,
    title: 'Intelligent Orchestration',
    description:
      'Designing and deploying deterministic, multi-agent architectures that automate intricate workflows and decision-making processes. By shifting away from chaotic, unpredictable prompts and moving toward structured state machines, I build reliable server-side AI systems capable of executing complex, multi-step operations with strict operational guardrails and absolute consistency.',
    highlights: ['multi-agent architectures', 'structured state machines'],
    tags: ['LangChain', 'LangGraph', 'OpenRouter', 'MCP', 'LLM Integration'],
  },
  {
    icon: Server,
    title: 'Resilient Infrastructure',
    description:
      'Engineering highly scalable server-side environments, high-precision retrieval pipelines, and optimized database queries that keep data moving flawlessly behind the scenes. I focus on system reliability, utilizing structural checkpointing and asynchronous testing to guarantee that client-server communication remains lightning-fast, secure, and entirely fault-tolerant under heavy production loads.',
    highlights: ['highly scalable server-side environments', 'entirely fault-tolerant'],
    tags: ['Backend Architecture', 'RESTful APIs', 'Database Management', 'System Reliability'],
  },
  {
    icon: Terminal,
    title: 'Modern Engineering & Strategy',
    description:
      'Leveraging cutting-edge, AI-integrated development workflows to rapidly prototype, write precision code, and deploy intelligent features at scale. I blend this technical agility with a rigorous business analyst background, translating user feedback, process maps, and high-level strategy into actionable backend implementations that solve real-world problems.',
    highlights: ['AI-integrated development workflows', 'rigorous business analyst background'],
    tags: ['Claude Code', 'Prompt Strategy', 'Workflow Automation', 'Technical Scoping'],
  },
]

const N = BLOCKS.length

function getOffset(i: number, active: number): number {
  let offset = (i - active + N) % N
  if (offset > Math.floor(N / 2)) offset -= N
  return offset
}

// ── Highlight renderer ────────────────────────────────────────────────────
function renderDescription(text: string, highlights: string[]): React.ReactNode {
  const lower = text.toLowerCase()
  const matches: { start: number; end: number }[] = []

  for (const h of highlights) {
    const pos = lower.indexOf(h.toLowerCase())
    if (pos !== -1) matches.push({ start: pos, end: pos + h.length })
  }

  matches.sort((a, b) => a.start - b.start)

  const nodes: React.ReactNode[] = []
  let cursor = 0
  for (const m of matches) {
    if (m.start < cursor) continue
    if (m.start > cursor) nodes.push(text.slice(cursor, m.start))
    nodes.push(
      <span key={m.start} style={{ color: 'var(--accent-from)', fontWeight: 500 }}>
        {text.slice(m.start, m.end)}
      </span>
    )
    cursor = m.end
  }
  if (cursor < text.length) nodes.push(text.slice(cursor))
  return <>{nodes}</>
}

// ── Separator ─────────────────────────────────────────────────────────────
function Separator() {
  return (
    <div
      className="w-full h-px my-6"
      style={{ background: 'color-mix(in srgb, var(--accent-secondary) 20%, transparent)' }}
    />
  )
}

// ── Tag ───────────────────────────────────────────────────────────────────
function Tag({ label }: { label: string }) {
  const [hovered, setHovered] = useState(false)
  return (
    <span
      className="px-2.5 py-1 rounded-full text-xs font-medium cursor-default"
      style={{
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        background: 'color-mix(in srgb, var(--surface) 80%, transparent)',
        border: `1px solid ${hovered ? 'var(--accent-from)' : 'var(--border)'}`,
        color: hovered ? 'var(--accent-from)' : 'var(--text-secondary)',
        transition: 'color 0.2s, border-color 0.2s',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {label}
    </span>
  )
}

// ── Shared card body layout ───────────────────────────────────────────────
function CardContent({ block }: { block: (typeof BLOCKS)[number] }) {
  const Icon = block.icon
  return (
    <>
      <div className="flex flex-row items-center gap-3">
        <Icon size={20} strokeWidth={1.5} style={{ color: 'var(--accent-from)' }} />
        <h3 className="text-lg font-bold leading-snug" style={{ color: 'var(--text-primary)' }}>
          {block.title}
        </h3>
      </div>

      <Separator />

      <p className="flex-1 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
        {renderDescription(block.description, block.highlights)}
      </p>

      <Separator />

      <div className="flex flex-wrap gap-1.5">
        {block.tags.map(tag => (
          <Tag key={tag} label={tag} />
        ))}
      </div>
    </>
  )
}

// ── Desktop card — conic sweep border + gradient blobs ────────────────────
function DesktopBlockCard({ block }: { block: (typeof BLOCKS)[number] }) {
  return (
    <StarBorder
      as="div"
      color="var(--accent-from)"
      speed="4s"
      className="rounded-3xl w-[85vw] max-w-[360px] shrink-0"
    >
      <div className="relative flex flex-col h-full p-6 overflow-hidden">
        {/* Decorative gradient blobs */}
        <div
          className="absolute top-0 right-0 w-48 h-48 rounded-full blur-3xl opacity-60 pointer-events-none"
          style={{
            background: 'color-mix(in srgb, var(--accent-from) 20%, transparent)',
            transform: 'translate(30%, -30%)',
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-40 h-40 rounded-full blur-3xl opacity-40 pointer-events-none"
          style={{
            background: 'color-mix(in srgb, var(--accent-to) 15%, transparent)',
            transform: 'translate(-25%, 25%)',
          }}
        />
        <CardContent block={block} />
      </div>
    </StarBorder>
  )
}

// ── Mobile card — Section 4 absolute-positioned carousel card ─────────────
function MobileCapabilityCard({
  block,
  offset,
  isActive,
  cardWidth,
  cardHeight,
  cardStep,
  onClick,
  prefersReduced,
}: {
  block: (typeof BLOCKS)[number]
  offset: number
  isActive: boolean
  cardWidth: number
  cardHeight: number
  cardStep: number
  onClick: () => void
  prefersReduced: boolean
}) {
  const absOffset = Math.abs(offset)

  return (
    <motion.div
      className="absolute cursor-pointer select-none"
      style={{
        width: cardWidth,
        height: cardHeight,
        left: '50%',
        top: '50%',
        marginLeft: -cardWidth / 2,
        marginTop: -cardHeight / 2,
      }}
      animate={{
        x: offset * cardStep,
        scale: isActive ? 1 : 0.85,
        opacity: absOffset <= 1 ? (isActive ? 1 : 0.5) : 0,
        zIndex: isActive ? 10 : 5,
      }}
      transition={
        prefersReduced
          ? { duration: 0 }
          : { duration: 0.55, ease: [0.25, 1, 0.5, 1] as const }
      }
      onClick={onClick}
    >
      <div
        className="relative w-full h-full rounded-3xl overflow-hidden flex flex-col p-6"
        style={{
          background: 'var(--surface)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid var(--border)',
          boxShadow: isActive
            ? '0 0 28px var(--card-active-glow), 0 4px 32px rgba(0,0,0,0.06)'
            : 'none',
        }}
      >
        {/* Decorative gradient blobs */}
        <div
          className="absolute top-0 right-0 w-44 h-44 rounded-full blur-3xl opacity-50 pointer-events-none"
          style={{
            background: 'color-mix(in srgb, var(--accent-from) 25%, transparent)',
            transform: 'translate(25%, -25%)',
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-36 h-36 rounded-full blur-3xl opacity-40 pointer-events-none"
          style={{
            background: 'color-mix(in srgb, var(--accent-to) 20%, transparent)',
            transform: 'translate(-25%, 25%)',
          }}
        />
        <CardContent block={block} />
      </div>
    </motion.div>
  )
}

// ── Section ───────────────────────────────────────────────────────────────
export function Capabilities() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [cardWidth, setCardWidth] = useState(300)
  const [cardHeight, setCardHeight] = useState(480)
  const prefersReduced = useReducedMotion() ?? false
  const isDraggingRef = useRef(false)

  useEffect(() => {
    const update = () => {
      const w = Math.min(window.innerWidth * 0.82, 340)
      const h = Math.min(Math.max(window.innerHeight * 0.7, 420), 520)
      setCardWidth(w)
      setCardHeight(h)
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const cardStep = cardWidth + CARD_GAP

  const navigate = (dir: 1 | -1) => {
    setActiveIndex(prev => ((prev + dir) % N + N) % N)
  }

  return (
    <section className="py-24 pb-40 px-4 md:px-8 lg:px-16">
      <div className="w-full max-w-6xl mx-auto">

        {/* Section header */}
        <div className="mb-12 text-center">
          <h2
            className="text-3xl md:text-4xl font-bold mb-3"
            style={{ color: 'var(--text-primary)' }}
          >
            Core <span className="gradient-text">Capabilities</span>.
          </h2>
          <p className="text-sm md:text-base" style={{ color: 'var(--text-secondary)' }}>
            The methodologies and instruments I use to turn strategic ideas into functional reality.
          </p>
        </div>

        {/* Mobile + Tablet: Section 4-style infinite carousel (< 1024px) */}
        <div className="lg:hidden">
          <div
            className="relative w-full overflow-hidden"
            style={{ height: cardHeight + 40 }}
          >
            <motion.div
              className="absolute inset-0"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              dragMomentum={false}
              onDragStart={() => { isDraggingRef.current = true }}
              onDragEnd={(_: unknown, info: PanInfo) => {
                if (Math.abs(info.offset.x) > 60 || Math.abs(info.velocity.x) > 400) {
                  navigate(info.offset.x > 0 ? -1 : 1)
                }
                setTimeout(() => { isDraggingRef.current = false }, 50)
              }}
              style={{ touchAction: 'pan-y' }}
            >
              {BLOCKS.map((block, i) => (
                <MobileCapabilityCard
                  key={block.title}
                  block={block}
                  offset={getOffset(i, activeIndex)}
                  isActive={getOffset(i, activeIndex) === 0}
                  cardWidth={cardWidth}
                  cardHeight={cardHeight}
                  cardStep={cardStep}
                  onClick={() => {
                    if (isDraggingRef.current) return
                    const off = getOffset(i, activeIndex)
                    if (off !== 0) setActiveIndex(i)
                  }}
                  prefersReduced={prefersReduced}
                />
              ))}
            </motion.div>
          </div>

          {/* Dot indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {BLOCKS.map((_, i) => (
              <button
                key={i}
                aria-label={`Go to capability ${i + 1}`}
                className="rounded-full transition-all duration-300"
                style={{
                  width: activeIndex === i ? 20 : 8,
                  height: 8,
                  background: activeIndex === i
                    ? 'linear-gradient(to right, var(--accent-from), var(--accent-to))'
                    : 'var(--border)',
                }}
                onClick={() => setActiveIndex(i)}
              />
            ))}
          </div>
        </div>

        {/* Desktop: centered flex row (>= 1024px) */}
        <div className="hidden lg:flex lg:flex-row lg:justify-center lg:gap-8 items-stretch">
          {BLOCKS.map(block => (
            <DesktopBlockCard key={block.title} block={block} />
          ))}
        </div>

      </div>
    </section>
  )
}
