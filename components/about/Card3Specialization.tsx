'use client'

import { useState } from 'react'

const STATES = [
  {
    id: '01',
    label: 'Architecture',
    headline: 'Foundational Backend Routing',
    desc: 'Engineering high-throughput RESTful APIs, scalable databases, and live Server-Sent Events (SSE). I build the resilient structural foundation required for seamless client-server synchronization.',
    tags: ['Node.js', 'FastAPI', 'PostgreSQL', 'SSE'],
  },
  {
    id: '02',
    label: 'Orchestration',
    headline: 'Multi-Agent Workflows',
    desc: 'Bridging cutting-edge models with real-world utility. I develop deterministic state machines and tool-binding networks to ensure LLMs operate within predictable guardrails.',
    tags: ['LangGraph', 'MCP', 'State Machines', 'LLM Routing'],
  },
  {
    id: '03',
    label: 'Harnessing',
    headline: 'Deterministic Environments',
    desc: 'An intelligent algorithm is only as valuable as its underlying infrastructure. Through rigorous harness engineering, I translate complex requirements into reliable execution environments.',
    tags: ['Harness Engineering', 'System Resilience', 'Logic Translation'],
  },
]

export default function Card3Specialization() {
  const [active, setActive] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  const handleChange = (index: number) => {
    if (index === active) return
    setIsTransitioning(true)
    setTimeout(() => {
      setActive(index)
      setIsTransitioning(false)
    }, 150)
  }

  return (
    <div
      className="about-glass-card about-bento-edge-card relative rounded-3xl h-full flex flex-col overflow-hidden"
      style={{ padding: 0 }}
    >
      <div className="flex flex-col md:flex-row h-full w-full relative z-10">

        {/* ── Left/Top: State machine menu ─────────────────────────────── */}
        <div
          className="w-full md:w-[35%] flex flex-row md:flex-col justify-start md:justify-center no-scrollbar"
          style={{
            overflowX: 'auto',
            overflowY: 'hidden',
            WebkitOverflowScrolling: 'touch' as React.CSSProperties['WebkitOverflowScrolling'],
            borderBottom: '1px solid var(--border)',
            background: 'color-mix(in srgb, var(--nav-bg) 60%, transparent)',
          } as React.CSSProperties}
        >
          {/* md: border-right, hide bottom on desktop */}
          <div
            className="hidden md:block absolute top-0 right-0 h-full w-px"
            style={{ background: 'var(--border)' }}
          />

          {STATES.map((item, index) => {
            const isActive = active === index
            return (
              <button
                key={item.id}
                onClick={() => handleChange(index)}
                className="flex-shrink-0 md:flex-none py-3 md:py-6 px-5 md:px-6 text-center md:text-left relative flex flex-col justify-center min-w-[140px] md:min-w-0 transition-all duration-300"
                style={{ opacity: isActive ? 1 : 0.4 }}
                onMouseEnter={(e) => { if (!isActive) (e.currentTarget as HTMLButtonElement).style.opacity = '0.7' }}
                onMouseLeave={(e) => { if (!isActive) (e.currentTarget as HTMLButtonElement).style.opacity = '0.4' }}
              >
                {/* Active indicator — right line on desktop, bottom underline on mobile */}
                {isActive && (
                  <>
                    <div
                      className="hidden md:block absolute right-[-1px] top-1/2 w-6 h-px z-30"
                      style={{ background: 'var(--accent-from)' }}
                    />
                    <div
                      className="md:hidden absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] z-30"
                      style={{ width: '50%', background: 'var(--accent-from)' }}
                    />
                  </>
                )}

                <span
                  className="font-mono text-[10px] mb-1 transition-colors duration-300"
                  style={{ color: isActive ? 'var(--accent-from)' : 'var(--text-secondary)' }}
                >
                  SYS.STATE_{item.id}
                </span>
                <span
                  className="font-mono text-xs md:text-sm uppercase tracking-wider transition-colors duration-300"
                  style={{
                    color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                    fontWeight: isActive ? 700 : 400,
                  }}
                >
                  {isActive ? `[ ${item.label} ]` : item.label}
                </span>
              </button>
            )
          })}
        </div>

        {/* ── Right/Bottom: Content display ────────────────────────────── */}
        <div className="w-full md:w-[65%] p-6 md:p-8 relative flex flex-col justify-center" style={{ minHeight: '220px' }}>
          {/* Faint grid texture */}
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.02]"
            style={{
              backgroundImage: 'linear-gradient(0deg, transparent 24%, var(--text-primary) 25%, var(--text-primary) 26%, transparent 27%, transparent 74%, var(--text-primary) 75%, var(--text-primary) 76%, transparent 77%), linear-gradient(90deg, transparent 24%, var(--text-primary) 25%, var(--text-primary) 26%, transparent 27%, transparent 74%, var(--text-primary) 75%, var(--text-primary) 76%, transparent 77%)',
              backgroundSize: '30px 30px',
            }}
          />

          <div
            className="transition-all duration-200"
            style={{
              opacity: isTransitioning ? 0 : 1,
              filter: isTransitioning ? 'blur(4px)' : 'none',
              transform: isTransitioning ? 'scale(0.98)' : 'scale(1)',
            }}
          >
            {/* Executing label */}
            <div className="font-mono text-[10px] mb-2 flex gap-2 items-center" style={{ color: 'color-mix(in srgb, var(--accent-from) 70%, transparent)' }}>
              <span className="animate-[pulse_1s_ease-in-out_infinite]">▶</span>
              <span>EXECUTING_MODULE...</span>
            </div>

            <h3 className="text-lg md:text-xl font-mono font-semibold mb-3 tracking-tight" style={{ color: 'var(--text-primary)' }}>
              {STATES[active].headline}
            </h3>

            <p
              className="text-xs md:text-sm font-mono leading-relaxed text-justify mb-5 pl-4 py-0.5"
              style={{
                color: 'var(--text-secondary)',
                borderLeft: '1px solid color-mix(in srgb, var(--accent-from) 30%, transparent)',
              }}
            >
              {STATES[active].desc}
            </p>

            <div className="flex flex-wrap gap-2">
              {STATES[active].tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[9px] md:text-[10px] uppercase tracking-wider px-2 py-1 cursor-default"
                  style={{
                    background: 'color-mix(in srgb, var(--accent-from) 10%, transparent)',
                    color: 'var(--accent-from)',
                    border: '1px solid color-mix(in srgb, var(--accent-from) 20%, transparent)',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
