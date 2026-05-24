'use client'

import { useState } from 'react'

const BLOCKS = [
  {
    title: 'Intelligent Orchestration',
    description:
      'Designing deterministic, multi-agent workflows that automate complex tasks and decision-making without sacrificing reliability.',
    highlight: 'multi-agent workflows',
    tags: ['LangGraph', 'OpenRouter', 'Model Context Protocol (MCP)', 'LLM Integration'],
  },
  {
    title: 'Resilient Infrastructure',
    description:
      'Engineering robust server-side architectures, seamless APIs, and data pipelines that keep systems running smoothly behind the scenes.',
    highlight: 'server-side architectures',
    tags: ['Backend Architecture', 'RESTful APIs', 'Database Management', 'System Reliability'],
  },
  {
    title: 'Modern Engineering & Strategy',
    description:
      'Leveraging AI-augmented development environments for precision coding, rapid prototyping, and translating business requirements into technical execution.',
    highlight: 'AI-augmented development environments',
    tags: ['Cursor', 'Prompt Strategy', 'Workflow Automation', 'Technical Scoping'],
  },
]

function highlightText(text: string, highlight: string) {
  const idx = text.toLowerCase().indexOf(highlight.toLowerCase())
  if (idx === -1) return <>{text}</>
  return (
    <>
      {text.slice(0, idx)}
      <span style={{ color: 'var(--accent-from)' }}>{text.slice(idx, idx + highlight.length)}</span>
      {text.slice(idx + highlight.length)}
    </>
  )
}

function Tag({ label }: { label: string }) {
  const [hovered, setHovered] = useState(false)
  return (
    <span
      className="px-2.5 py-1 rounded-full text-xs font-medium transition-colors duration-200 cursor-default"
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

function BlockCard({ block }: { block: (typeof BLOCKS)[number] }) {
  return (
    <div
      className="flex-shrink-0 w-[85vw] md:w-auto snap-center rounded-3xl p-6 flex flex-col gap-4 h-full"
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
      }}
    >
      <h3
        className="text-lg font-bold leading-snug"
        style={{ color: 'var(--text-primary)' }}
      >
        {block.title}
      </h3>
      <p
        className="text-sm leading-relaxed flex-1"
        style={{ color: 'var(--text-secondary)' }}
      >
        {highlightText(block.description, block.highlight)}
      </p>
      <div className="flex flex-wrap gap-1.5 mt-auto">
        {block.tags.map(tag => (
          <Tag key={tag} label={tag} />
        ))}
      </div>
    </div>
  )
}

export function Capabilities() {
  return (
    <section className="py-24 px-4 md:px-8 lg:px-16">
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

        {/* Mobile: snap-x horizontal carousel */}
        <div
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-4 md:hidden scroll-pl-4"
        >
          {BLOCKS.map(block => (
            <BlockCard key={block.title} block={block} />
          ))}
        </div>

        {/* Desktop: 3-col grid, single row */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 items-stretch">
          {BLOCKS.map(block => (
            <BlockCard key={block.title} block={block} />
          ))}
        </div>

      </div>
    </section>
  )
}
