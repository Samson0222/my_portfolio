'use client'

import { motion, useReducedMotion } from 'framer-motion'

const NODES = [
  {
    date: 'Nov 2022 – Dec 2025',
    bigTitle: 'BSc (Hons) Artificial Intelligence',
    label: 'Academic Foundation',
    org: 'Asia Pacific University (APU)',
    description:
      'Graduated with First Class Honours. Built a strong foundation in complex problem-solving, specializing in artificial intelligence and backend orchestration.',
    highlights: ['First Class Honours'],
  },
  {
    date: 'Aug 2024 – Nov 2024',
    bigTitle: 'Business Analyst',
    label: 'Strategic Execution',
    org: 'Hilti',
    description:
      'Configured technical enterprise platforms and automated core business operations. Translated user feedback and business needs into actionable development workflows, bridging the gap between strategy and technical execution.',
    highlights: ['automated core business operations'],
  },
  {
    date: 'Dec 2023 – Jun 2024',
    bigTitle: 'Backend Developer',
    label: 'Core Engineering',
    org: 'Foodport',
    description:
      'Developed RESTful APIs to seamlessly connect user interfaces with backend infrastructure. Designed efficient data retrieval architectures to ensure system reliability and smooth client-server communication.',
    highlights: ['RESTful APIs', 'efficient data retrieval'],
  },
]

function highlightText(text: string, highlights: string[]) {
  if (!highlights.length) return <>{text}</>
  const pattern = highlights.map(h => h.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')
  const regex = new RegExp(`(${pattern})`, 'gi')
  const parts = text.split(regex)
  return (
    <>
      {parts.map((part, i) =>
        highlights.some(h => h.toLowerCase() === part.toLowerCase()) ? (
          <span key={i} style={{ color: 'var(--accent-from)', fontWeight: 500 }}>
            {part}
          </span>
        ) : (
          part
        )
      )}
    </>
  )
}

export function Journey() {
  const prefersReduced = useReducedMotion()

  return (
    <section className="py-24 px-4 md:px-8 lg:px-16">
      <div className="w-full max-w-6xl mx-auto">

        {/* Section header */}
        <div className="mb-16 text-center">
          <h2
            className="text-3xl md:text-4xl font-bold mb-3 text-glow"
            style={{ color: 'var(--text-primary)' }}
          >
            <span className="gradient-text text-glow">The Path</span> So Far
          </h2>
          <p className="text-sm md:text-base" style={{ color: 'var(--text-secondary)' }}>
            A brief look at my professional and academic foundation.
          </p>
        </div>

        {/* ── Mobile layout: left-rail spine ──────────────────────────────── */}
        <div className="flex flex-col gap-8 md:hidden relative">
          <div
            className="absolute left-0 top-0 bottom-0 w-px"
            style={{ background: 'var(--spine-color)' }}
          />
          {NODES.map((node, i) => (
            <motion.div
              key={i}
              className="pl-6 relative"
              initial={prefersReduced ? undefined : { opacity: 0, y: 24 }}
              whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              {/* Mobile dot */}
              <div
                className="absolute left-0 -translate-x-1/2 top-6 w-3 h-3 rounded-full"
                style={{
                  background: 'linear-gradient(to bottom right, var(--accent-from), var(--accent-to))',
                  boxShadow: '0 0 10px var(--accent-from), 0 0 20px var(--accent-from)',
                }}
              />
              <div
                className="rounded-3xl p-6"
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                }}
              >
                {/* Date inside card on mobile */}
                <span
                  className="text-xs mb-2 block"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {node.date}
                </span>
                {/* Title row with label pill */}
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h3
                    className="text-xl font-bold leading-snug"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {node.bigTitle}
                  </h3>
                  <span
                    className="rounded-full px-2.5 py-0.5 text-xs font-medium"
                    style={{
                      background: 'var(--surface)',
                      border: '1px solid var(--border)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {node.label}
                  </span>
                </div>
                <span
                  className="text-sm font-medium mb-3 block"
                  style={{ color: 'var(--accent-from)' }}
                >
                  {node.org}
                </span>
                <p className="text-sm leading-relaxed text-justify" style={{ color: 'var(--text-secondary)' }}>
                  {highlightText(node.description, node.highlights)}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Desktop layout: asymmetric grid, spine at ~22% boundary ─────── */}
        <div className="hidden md:block relative">
          {/* Spine line at 22% */}
          <div
            className="absolute top-0 bottom-0 w-px"
            style={{
              left: '22%',
              background: 'var(--spine-color)',
            }}
          />

          <div className="flex flex-col gap-10">
            {NODES.map((node, i) => (
              <motion.div
                key={i}
                className="grid items-start"
                style={{ gridTemplateColumns: '22% 78%' }}
                initial={prefersReduced ? undefined : { opacity: 0, y: 24 }}
                whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                {/* Date column */}
                <div className="text-right pr-6 pt-6">
                  <span
                    className="text-xs leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {node.date}
                  </span>
                </div>

                {/* Card column with spine dot */}
                <div className="pl-8 relative">
                  {/* Spine dot */}
                  <div
                    className="absolute -left-2 top-6 w-4 h-4 rounded-full -translate-x-1/2"
                    style={{
                      background: 'linear-gradient(to bottom right, var(--accent-from), var(--accent-to))',
                      boxShadow: '0 0 10px var(--accent-from), 0 0 20px var(--accent-from)',
                      border: '2px solid var(--background)',
                    }}
                  />
                  <div
                    className="rounded-3xl p-6"
                    style={{
                      background: 'var(--surface)',
                      border: '1px solid var(--border)',
                      backdropFilter: 'blur(16px)',
                      WebkitBackdropFilter: 'blur(16px)',
                    }}
                  >
                    {/* Title row with label pill */}
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3
                        className="text-xl font-bold leading-snug"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {node.bigTitle}
                      </h3>
                      <span
                        className="rounded-full px-2.5 py-0.5 text-xs font-medium"
                        style={{
                          background: 'var(--surface)',
                          border: '1px solid var(--border)',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        {node.label}
                      </span>
                    </div>
                    <span
                      className="text-sm font-medium mb-3 block"
                      style={{ color: 'var(--accent-from)' }}
                    >
                      {node.org}
                    </span>
                    <p className="text-sm leading-relaxed text-justify" style={{ color: 'var(--text-secondary)' }}>
                      {highlightText(node.description, node.highlights)}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
