'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

// ── Card dimensions & carousel geometry ─────────────────────────────────────
const CARD_W = 320
const CARD_H = 480
const CARD_STEP = CARD_W + 56

// ── SVG data URIs (white strokes for CSS mask-image) ─────────────────────────
function toDataUri(svg: string) {
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

const ORNAMENT_URI = toDataUri(
  '<svg xmlns="http://www.w3.org/2000/svg" width="52" height="52" viewBox="0 0 52 52" fill="none">' +
  '<path d="M6 6 L6 22" stroke="white" stroke-width="0.75" stroke-linecap="round"/>' +
  '<path d="M6 6 L22 6" stroke="white" stroke-width="0.75" stroke-linecap="round"/>' +
  '<path d="M6 6 Q11 15 20 10" stroke="white" stroke-width="0.75"/>' +
  '<path d="M6 6 Q15 11 10 20" stroke="white" stroke-width="0.75"/>' +
  '<path d="M6 6 Q18 18 22 22" stroke="white" stroke-width="0.55" stroke-dasharray="2 3"/>' +
  '<circle cx="15" cy="15" r="1.2" fill="white" opacity="0.55"/>' +
  '<circle cx="9" cy="9" r="0.9" fill="white" opacity="0.4"/>' +
  '<circle cx="19" cy="9" r="0.6" fill="white" opacity="0.3"/>' +
  '<circle cx="9" cy="19" r="0.6" fill="white" opacity="0.3"/>' +
  '</svg>'
)

const ICON_URI = {
  lightbulb: toDataUri(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/>' +
    '<path d="M9 18h6"/>' +
    '<path d="M10 22h4"/>' +
    '</svg>'
  ),
  heartPulse: toDataUri(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/>' +
    '<path d="M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>' +
    '</svg>'
  ),
  graduationCap: toDataUri(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/>' +
    '<path d="M22 10v6"/>' +
    '<path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>' +
    '</svg>'
  ),
  shieldCheck: toDataUri(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>' +
    '<path d="m9 12 2 2 4-4"/>' +
    '</svg>'
  ),
}

// ── Data ─────────────────────────────────────────────────────────────────────
const CARDS: {
  iconUri: string
  label: string
  title: string
  subtitle?: string
  description: string
}[] = [
  {
    iconUri: ICON_URI.lightbulb,
    label: 'Innovation & Enterprise',
    title: 'Finalist',
    subtitle: 'Hilti ITC 2024',
    description:
      'Developed an AI-powered HR system designed to strengthen enterprise talent acquisition capabilities.',
  },
  {
    iconUri: ICON_URI.heartPulse,
    label: 'Health & Technology',
    title: '3rd Prize',
    subtitle: 'Medical Grand Challenge',
    description:
      'Innovated at the intersection of healthcare and cutting-edge technology to tackle real-world medical challenges.',
  },
  {
    iconUri: ICON_URI.graduationCap,
    label: 'Academic Excellence',
    title: 'First Class Honours',
    subtitle: 'BSc Artificial Intelligence',
    description:
      'Awarded Bachelor of Computer Science, graduating with highest distinction and a deep, formalized understanding of intelligent systems.',
  },
  {
    iconUri: ICON_URI.shieldCheck,
    label: 'Security & Resilience',
    title: 'RCCE Workshop',
    subtitle: undefined,
    description:
      "Completed the 'Attack, Protect and How to Hack' cybersecurity workshop, ensuring security is built into the foundation of my development.",
  },
]

const N = CARDS.length

// ── Helpers ──────────────────────────────────────────────────────────────────
function getOffset(i: number, active: number): number {
  let offset = (i - active + N) % N
  if (offset > Math.floor(N / 2)) offset -= N
  return offset
}

// ── Gradient mask helper ──────────────────────────────────────────────────────
function GradientMask({ uri, size }: { uri: string; size: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        background: 'linear-gradient(to bottom right, var(--accent-from), var(--accent-to))',
        WebkitMaskImage: `url("${uri}")`,
        maskImage: `url("${uri}")`,
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
      }}
    />
  )
}

// ── Corner ornament ───────────────────────────────────────────────────────────
function CornerOrnament({ rotate = 0 }: { rotate?: number }) {
  return (
    <div
      style={{
        width: 52,
        height: 52,
        background: 'linear-gradient(to bottom right, var(--accent-from), var(--accent-to))',
        WebkitMaskImage: `url("${ORNAMENT_URI}")`,
        maskImage: `url("${ORNAMENT_URI}")`,
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        transform: `rotate(${rotate}deg)`,
        opacity: 0.65,
      }}
    />
  )
}

// ── Single card ───────────────────────────────────────────────────────────────
interface CardProps {
  card: (typeof CARDS)[number]
  offset: number
  isActive: boolean
  isFlipped: boolean
  onClick: () => void
  prefersReduced: boolean
}

function AwardCard({ card, offset, isActive, isFlipped, onClick, prefersReduced }: CardProps) {
  const absOffset = Math.abs(offset)

  const glassFace: React.CSSProperties = {
    background: 'var(--surface)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
    border: '1px solid rgba(201,170,129,0.2)',
    boxShadow: isActive ? '0 0 28px var(--card-active-glow), 0 4px 32px rgba(0,0,0,0.06)' : 'none',
  }

  return (
    <motion.div
      className="absolute cursor-pointer select-none"
      style={{
        width: CARD_W,
        height: CARD_H,
        left: '50%',
        top: '50%',
        marginLeft: -CARD_W / 2,
        marginTop: -CARD_H / 2,
      }}
      animate={{
        x: offset * CARD_STEP,
        scale: isActive ? 1 : 0.85,
        opacity: absOffset <= 1 ? (isActive ? 1 : 0.5) : 0,
        zIndex: isActive ? 10 : 5,
      }}
      transition={prefersReduced ? { duration: 0 } : {
        duration: 0.55,
        ease: [0.25, 1, 0.5, 1] as const,
      }}
      onClick={onClick}
    >
      {/* 3D flip wrapper */}
      <div className="w-full h-full" style={{ perspective: 1200 }}>
        <motion.div
          className="relative w-full h-full"
          style={{ transformStyle: 'preserve-3d' }}
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={prefersReduced ? { duration: 0 } : {
            duration: 0.65,
            ease: [0.25, 1, 0.5, 1] as const,
          }}
        >

          {/* ── FRONT FACE ──────────────────────────────────────────────── */}
          <div
            className="absolute inset-0 rounded-3xl overflow-hidden flex flex-col items-center justify-center"
            style={{ backfaceVisibility: 'hidden', ...glassFace }}
          >
            {/* Watercolor blobs */}
            <div className="absolute top-0 right-0 w-48 h-48 rounded-full blur-3xl pointer-events-none"
              style={{ background: 'rgba(255,200,120,0.12)', transform: 'translate(30%, -30%)' }} />
            <div className="absolute bottom-0 left-0 w-40 h-40 rounded-full blur-3xl pointer-events-none"
              style={{ background: 'rgba(100,190,210,0.10)', transform: 'translate(-25%, 25%)' }} />

            {/* Inset border frame */}
            <div className="absolute rounded-2xl pointer-events-none"
              style={{ inset: 16, border: '1px solid rgba(201,170,129,0.35)' }} />

            {/* Corner ornaments */}
            <div className="absolute top-3 left-3 pointer-events-none">
              <CornerOrnament rotate={0} />
            </div>
            <div className="absolute bottom-3 right-3 pointer-events-none">
              <CornerOrnament rotate={180} />
            </div>

            {/* Icon with radial glow */}
            <div
              className="relative z-10 w-20 h-20 rounded-full flex items-center justify-center mb-5"
              style={{ background: 'radial-gradient(circle, rgba(201,170,129,0.18) 0%, transparent 70%)' }}
            >
              <GradientMask uri={card.iconUri} size={36} />
            </div>

            {/* Category label */}
            <p
              className="relative z-10 text-xs font-semibold tracking-widest uppercase text-center px-10 leading-relaxed"
              style={{ color: 'var(--text-primary)' }}
            >
              {card.label}
            </p>

            {/* Flip cue — only on active card */}
            {isActive && (
              <p className="absolute bottom-8 text-xs italic z-10"
                style={{ color: 'var(--accent-from)', opacity: 0.75 }}>
                Click to read more
              </p>
            )}
          </div>

          {/* ── BACK FACE ───────────────────────────────────────────────── */}
          <div
            className="absolute inset-0 rounded-3xl overflow-hidden flex flex-col"
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)', ...glassFace }}
          >
            {/* Watercolor blobs */}
            <div className="absolute top-0 left-0 w-48 h-48 rounded-full blur-3xl pointer-events-none"
              style={{ background: 'rgba(255,200,120,0.12)', transform: 'translate(-30%, -30%)' }} />
            <div className="absolute bottom-0 right-0 w-40 h-40 rounded-full blur-3xl pointer-events-none"
              style={{ background: 'rgba(100,190,210,0.10)', transform: 'translate(25%, 25%)' }} />

            {/* Inset border frame */}
            <div className="absolute rounded-2xl pointer-events-none"
              style={{ inset: 16, border: '1px solid rgba(201,170,129,0.35)' }} />

            {/* Corner ornaments */}
            <div className="absolute top-3 left-3 pointer-events-none">
              <CornerOrnament rotate={0} />
            </div>
            <div className="absolute bottom-3 right-3 pointer-events-none">
              <CornerOrnament rotate={180} />
            </div>

            {/* Vertically-centered text content */}
            <div className="relative z-10 flex flex-col justify-center flex-1 px-10 gap-4">
              <h3 className="text-2xl font-bold leading-tight" style={{ color: 'var(--text-primary)' }}>
                {card.title}
              </h3>
              {card.subtitle && (
                <p className="text-sm font-medium" style={{ color: 'var(--accent-from)' }}>
                  {card.subtitle}
                </p>
              )}
              <div style={{ width: 48, height: 1, background: 'var(--accent-from)', opacity: 0.5 }} />
              <p className="text-sm leading-relaxed text-justify" style={{ color: 'var(--text-secondary)' }}>
                {card.description}
              </p>
            </div>
          </div>

        </motion.div>
      </div>
    </motion.div>
  )
}

// ── Section ───────────────────────────────────────────────────────────────────
export function AwardsBento() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [flippedIndex, setFlippedIndex] = useState<number | null>(null)
  const prefersReduced = useReducedMotion() ?? false
  const isDraggingRef = useRef(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  const navigate = (dir: 1 | -1) => {
    setFlippedIndex(null)
    setActiveIndex(prev => ((prev + dir) % N + N) % N)
  }

  const handleCardClick = (i: number) => {
    if (isDraggingRef.current) return
    const offset = getOffset(i, activeIndex)
    if (offset === 0) {
      setFlippedIndex(prev => (prev === i ? null : i))
    } else {
      setFlippedIndex(null)
      setActiveIndex(i)
    }
  }

  return (
    <section className="py-24 px-4 md:px-8 lg:px-16">
      <div className="w-full max-w-6xl mx-auto">

        {/* Section header */}
        <div className="mb-16 text-center">
          <h2
            className="text-3xl md:text-4xl font-bold mb-3 text-glow"
            style={{ color: 'var(--text-primary)' }}
          >
            My <span className="gradient-text text-glow">Awards &amp; Recognition</span>
          </h2>
          <p className="text-sm md:text-base text-justify md:text-center max-w-sm mx-auto md:max-w-none" style={{ color: 'var(--text-secondary)' }}>
            Milestones in innovation, academic excellence, and competitive problem-solving.
          </p>
        </div>

        {/* Carousel — overflow-hidden kills horizontal scrollbar */}
        <div className="relative w-full overflow-hidden" style={{ height: CARD_H + 40 }}>

          {/* Draggable card track (mobile swipe) */}
          <motion.div
            className="absolute inset-0"
            drag={isMobile ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            dragMomentum={false}
            onDragStart={() => { isDraggingRef.current = true }}
            onDragEnd={(_, info) => {
              if (Math.abs(info.offset.x) > 60 || Math.abs(info.velocity.x) > 400) {
                navigate(info.offset.x > 0 ? -1 : 1)
              }
              setTimeout(() => { isDraggingRef.current = false }, 50)
            }}
            style={{ touchAction: 'pan-y' }}
          >
            {CARDS.map((card, i) => (
              <AwardCard
                key={i}
                card={card}
                offset={getOffset(i, activeIndex)}
                isActive={getOffset(i, activeIndex) === 0}
                isFlipped={flippedIndex === i}
                onClick={() => handleCardClick(i)}
                prefersReduced={prefersReduced}
              />
            ))}
          </motion.div>

          {/* Previous button — desktop only */}
          <button
            aria-label="Previous award"
            className="hidden md:flex absolute left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full items-center justify-center transition-all duration-200 hover:scale-110 hover:opacity-100 opacity-70"
            style={{
              background: 'var(--surface)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              border: '1px solid var(--border)',
            }}
            onClick={() => navigate(-1)}
          >
            <ChevronLeft size={20} style={{ color: 'var(--text-primary)' }} />
          </button>

          {/* Next button — desktop only */}
          <button
            aria-label="Next award"
            className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full items-center justify-center transition-all duration-200 hover:scale-110 hover:opacity-100 opacity-70"
            style={{
              background: 'var(--surface)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              border: '1px solid var(--border)',
            }}
            onClick={() => navigate(1)}
          >
            <ChevronRight size={20} style={{ color: 'var(--text-primary)' }} />
          </button>

        </div>

        {/* Dot indicators */}
        <div className="flex justify-center gap-2 mt-6">
          {CARDS.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to card ${i + 1}`}
              className="rounded-full transition-all duration-300"
              style={{
                width: activeIndex === i ? 20 : 8,
                height: 8,
                background: activeIndex === i
                  ? 'linear-gradient(to right, var(--accent-from), var(--accent-to))'
                  : 'var(--border)',
              }}
              onClick={() => { setFlippedIndex(null); setActiveIndex(i) }}
            />
          ))}
        </div>

      </div>
    </section>
  )
}
