'use client'

import type { CSSProperties } from 'react'
import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { GithubIcon, GoogleGmail } from '@dev.icons/react'

// Accent orange (#FF9533) → Icy (#A5E1E6) interpolated by cursor X position (0–100)
const GLOW_LEFT = { r: 251, g: 146, b: 60 }
const GLOW_MID = { r: 250, g: 204, b: 21 }
const GLOW_RIGHT = { r: 14, g: 165, b: 233 }

function interpolateGlowColor(ratio: number) {
  const t = Math.max(0, Math.min(1, ratio))
  const start = t < 0.5 ? GLOW_LEFT : GLOW_MID
  const end = t < 0.5 ? GLOW_MID : GLOW_RIGHT
  const localRatio = t < 0.5 ? t * 2 : (t - 0.5) * 2
  const r = Math.round(start.r + localRatio * (end.r - start.r))
  const g = Math.round(start.g + localRatio * (end.g - start.g))
  const b = Math.round(start.b + localRatio * (end.b - start.b))

  return `${r}, ${g}, ${b}`
}

const LinkedinSVG = () => (
  <svg width={20} height={20} viewBox="0 0 24 24" fill="#0077B5">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
)

const CONTACTS = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/Samson0222',
    renderIcon: () => (
      <GithubIcon
        className="ecosystem-devicon ecosystem-devicon-invert-dark"
        size={20}
        aria-hidden="true"
        focusable="false"
      />
    ),
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/samson-lai-942a3b259',
    renderIcon: () => <LinkedinSVG />,
  },
  {
    id: 'email',
    label: 'Email',
    href: 'https://mail.google.com/mail/?view=cm&to=samsonlai020222@gmail.com',
    renderIcon: () => (
      <GoogleGmail size={20} aria-hidden="true" focusable="false" />
    ),
  },
] as const

export default function SocialLinks() {
  const shouldReduceMotion = useReducedMotion()
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [glare, setGlare] = useState({
    x: 90,
    y: 30,
    rgb: '250, 204, 21',
  })

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    setGlare({
      x,
      y,
      rgb: interpolateGlowColor(x / rect.width),
    })
  }

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: shouldReduceMotion ? 0 : 0.1 } },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.25, 1, 0.5, 1] as const },
    },
  }

  return (
    <motion.div
      className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
    >
      {CONTACTS.map((item) => {
        const isActive = isHovered(item.id)
        const colorString = `rgba(${glare.rgb}, 1)`
        const outerGlowString = `rgba(${glare.rgb}, 0.5)`

        return (
          <motion.a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            variants={itemVariants}
            whileHover={shouldReduceMotion ? {} : { y: -2 }}
            transition={{ duration: 0.15, ease: [0.25, 1, 0.5, 1] as const }}
            className="contact-dynamic-button dynamic-shadow group relative w-full sm:w-[204px] h-[68px] rounded-[22px] cursor-pointer"
            data-active={isActive && !shouldReduceMotion ? 'true' : 'false'}
            style={{
              '--x': `${glare.x}px`,
              '--y': `${glare.y}px`,
              '--glow-rgb': glare.rgb,
              '--glow-color': colorString,
              '--outer-glow': outerGlowString,
            } as CSSProperties}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setHoveredId(item.id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            {/* Layer 1: Broad soft diffused glow */}
            <div
              className="contact-glare-glow absolute inset-0 rounded-[20px] pointer-events-none transition-opacity duration-300"
            />

            {/* Layer 2: Tight bright highlight core */}
            <div
              className="contact-glare-highlight absolute inset-0 rounded-[20px] pointer-events-none transition-opacity duration-300"
            />

            {/* Inner button */}
            <div
              className="contact-dynamic-inner relative z-10 flex h-full w-full items-center gap-3.5 px-5"
            >
              {/* Icon tile */}
              <div className="ecosystem-icon-tile w-10 h-10 rounded-xl flex items-center justify-center shrink-0">
                {item.renderIcon()}
              </div>

              {/* Label */}
              <span
                className="flex-1 text-[15px] font-semibold"
                style={{ color: 'var(--text-primary)' }}
              >
                {item.label}
              </span>

              {/* Arrow */}
              <ArrowUpRight
                size={16}
                className="shrink-0 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 -translate-y-1 group-hover:translate-y-0 transition-all duration-200"
                style={{ color: 'var(--accent-from)' }}
              />
            </div>
          </motion.a>
        )
      })}
    </motion.div>
  )

  function isHovered(id: string) {
    return hoveredId === id
  }
}
