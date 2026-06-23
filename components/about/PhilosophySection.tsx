'use client'

import type { CSSProperties } from 'react'
import { useState } from 'react'
import { Globe, Network, Shield } from 'lucide-react'

const DATA = [
  {
    id: '01',
    title: 'Architecting for Reality',
    tag: 'FAULT_TOLERANCE',
    icon: Shield,
    text: "Systems inevitably break, hardware faults occur, and edge cases compound in production. My approach to backend architecture is inherently defensive. I don't just build for the 'happy path'; I engineer infrastructure subjected to rigorous stress tests to anticipate the unpredictable. By implementing strict deterministic state machines and robust recovery protocols, I ensure AI workflows handle reality with absolute, unbroken reliability.",
  },
  {
    id: '02',
    title: 'Macro-Strategy to Micro-Execution',
    tag: 'SYS_TRANSLATION',
    icon: Globe,
    text: "Code cannot exist in a vacuum. Building impactful technology requires mapping complex, real-world constraints directly into scalable server-side logic. From tackling dense medical tech challenges to engineering secure data pipelines, I design architectures that serve strict domain realities. I don't just deploy models; I translate sophisticated macro-strategies into actionable, highly deterministic micro-executions.",
  },
  {
    id: '03',
    title: 'The Symphony of Precision Tooling',
    tag: 'ORCHESTRATION',
    icon: Network,
    text: "Building multi-agent AI architectures isn't about stringing prompts together; it requires rigorous, graph-based orchestration. I leverage advanced AI frameworks, hybrid search pipelines, and precise conditional routing to dictate how data moves through a system. My focus is on strict harness engineering - bringing the exact right instruments together to create unified ecosystems rather than chaotic collections of scripts.",
  },
]

function FrameCorner({ position }: { position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' }) {
  const isTop = position.startsWith('top')
  const isLeft = position.endsWith('left')

  return (
    <div className={`absolute h-20 w-20 pointer-events-none ${isTop ? 'top-0' : 'bottom-0'} ${isLeft ? 'left-0' : 'right-0'}`}>
      <div
        className={`absolute h-0.5 w-full ${isTop ? 'top-0' : 'bottom-0'} ${isLeft ? 'left-0' : 'right-0'}`}
        style={{
          background: isLeft
            ? 'linear-gradient(to right, var(--accent-from), var(--accent-to), transparent)'
            : 'linear-gradient(to left, var(--accent-from), var(--accent-to), transparent)',
          boxShadow: '0 0 18px color-mix(in srgb, var(--accent-from) 45%, transparent)',
        }}
      />
      <div
        className={`absolute h-full w-0.5 ${isTop ? 'top-0' : 'bottom-0'} ${isLeft ? 'left-0' : 'right-0'}`}
        style={{
          background: isTop
            ? 'linear-gradient(to bottom, var(--accent-from), var(--accent-to), transparent)'
            : 'linear-gradient(to top, var(--accent-from), var(--accent-to), transparent)',
          boxShadow: '0 0 18px color-mix(in srgb, var(--accent-from) 45%, transparent)',
        }}
      />
    </div>
  )
}

export default function PhilosophySection() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section className="py-24 px-4 md:px-8 max-w-[1200px] mx-auto w-full">
      <header className="space-y-6 max-w-3xl mx-auto mb-14 text-center flex flex-col items-center">
        <div
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full font-mono text-[10px] tracking-widest uppercase font-bold"
          style={{
            background: 'color-mix(in srgb, var(--nav-bg) 80%, transparent)',
            border: '1px solid var(--border)',
            color: 'var(--text-secondary)',
            boxShadow: '0 0 15px color-mix(in srgb, var(--background) 75%, transparent)',
          }}
        >
          <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#4ADE80' }} />
          Core Principles
        </div>
        <h2 className="text-3xl md:text-4xl font-bold mb-3 text-glow">
          <span className="gradient-text text-glow">Engineering Philosophy</span>
        </h2>
        <p className="text-sm max-w-xl leading-relaxed text-justify" style={{ color: 'var(--text-secondary)' }}>
          Bridging the gap between conceptual models and deterministic utility through rigorous server-side automation. Select a node to view logs.
        </p>
      </header>

      <div className="relative w-full max-w-5xl mx-auto p-6 md:p-10 group/philosophy-frame">
        <div
          className="absolute -top-3 left-1/2 z-20 -translate-x-1/2 rounded px-4 py-0.5 font-mono text-[10px] tracking-widest transition-all duration-500"
          style={{
            background: 'var(--phil-label-bg)',
            border: '1px solid color-mix(in srgb, var(--accent-from) 35%, var(--border))',
            color: 'color-mix(in srgb, var(--accent-from) 72%, var(--text-secondary))',
            boxShadow: '0 0 18px color-mix(in srgb, var(--accent-from) 12%, transparent)',
          }}
        >
          LOG_CONTAINER // SEC_01
        </div>

        <FrameCorner position="top-left" />
        <FrameCorner position="top-right" />
        <FrameCorner position="bottom-left" />
        <FrameCorner position="bottom-right" />

        <div
          className="absolute -left-1 -top-1 h-2 w-2"
          style={{
            background: 'var(--accent-from)',
            boxShadow: '0 0 16px color-mix(in srgb, var(--accent-from) 70%, transparent)',
          }}
        />
        <div
          className="absolute -bottom-1 -right-1 h-2 w-2"
          style={{
            background: 'var(--accent-from)',
            boxShadow: '0 0 16px color-mix(in srgb, var(--accent-from) 70%, transparent)',
          }}
        />

        <div className="relative z-10 flex w-full flex-col gap-4">
          {DATA.map((item, index) => {
            const isActive = activeIndex === index
            const Icon = item.icon
            const edgeVars = {
              '--phil-glare-saturate': '200%',
              '--phil-glare-opacity': 0.2,
              '--phil-glare-border': isActive ? '1.5px' : '1px',
              '--phil-glare-edge-blur': '0px',
              '--phil-glare-glow': isActive ? '8px' : '0px',
              '--phil-glare-glow-opacity': isActive ? 0.14 : 0,
            } as CSSProperties

            return (
              <div
                key={item.id}
                data-active={isActive ? 'true' : 'false'}
                className="philosophy-colorful-card relative group backdrop-blur-xl border transition-all duration-500 rounded-2xl cursor-pointer overflow-hidden"
                style={{
                  ...edgeVars,
                  background: isActive
                    ? 'var(--phil-item-bg-active)'
                    : 'var(--phil-item-bg)',
                  borderColor: 'transparent',
                  boxShadow: isActive
                    ? '0 15px 35px color-mix(in srgb, var(--accent-from) 4%, transparent)'
                    : '0 4px 12px rgba(0, 0, 0, 0.01)',
                }}
                onClick={() => setActiveIndex(index)}
              >
                <div className="philosophy-glow-punch-wrapper z-0">
                  <div className="philosophy-glow-source philosophy-static-layer" />
                </div>

                <div className="philosophy-sharp-punch-wrapper z-0">
                  <div className="philosophy-sharp-source philosophy-static-layer" />
                </div>

                <Icon
                  className={`absolute -right-8 -bottom-8 w-64 h-64 pointer-events-none transition-all duration-700 ease-out z-0 ${isActive ? 'scale-100 -rotate-12' : 'scale-95'}`}
                  style={{
                    color: isActive ? 'var(--accent-from)' : 'var(--text-primary)',
                    opacity: isActive ? 0.04 : 0.01,
                  }}
                />

                {isActive ? (
                  <div
                    className="absolute left-0 w-full h-[2px] pointer-events-none z-20 animate-[scanAndRest_2s_ease-in-out_forwards]"
                    style={{
                      background: 'linear-gradient(to right, transparent, color-mix(in srgb, var(--accent-from) 80%, transparent), transparent)',
                      boxShadow: '0 0 12px color-mix(in srgb, var(--accent-from) 60%, transparent)',
                    }}
                  />
                ) : (
                  <div
                    className="absolute left-0 top-0 w-full h-[2px] pointer-events-none z-20 opacity-0 -translate-y-full group-hover:opacity-100 group-hover:translate-y-[100px] transition-all duration-1000 ease-linear"
                    style={{
                      background: 'linear-gradient(to right, transparent, color-mix(in srgb, var(--accent-from) 30%, transparent), transparent)',
                    }}
                  />
                )}

                <div className="relative z-10 p-6">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex min-w-0 items-center gap-4">
                      <div
                        className={`w-2 h-2 shrink-0 rounded-full transition-all duration-500 ${isActive ? 'animate-pulse' : ''}`}
                        style={{
                          background: isActive
                            ? 'var(--accent-from)'
                            : 'color-mix(in srgb, var(--text-secondary) 35%, transparent)',
                          boxShadow: isActive ? '0 0 8px var(--accent-from)' : 'none',
                        }}
                      />
                      <Icon
                        size={20}
                        strokeWidth={1.5}
                        className="shrink-0 transition-colors duration-500"
                        style={{ color: isActive ? 'var(--accent-from)' : 'var(--text-secondary)' }}
                      />
                      <h3
                        className={`truncate font-bold transition-colors duration-500 ${isActive ? 'text-lg' : 'text-base'}`}
                        style={{ color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)' }}
                      >
                        {item.title}
                      </h3>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      <span
                        className="hidden rounded border px-2 py-1 font-mono text-[10px] tracking-widest uppercase transition-colors duration-500 sm:block"
                        style={isActive ? {
                          color: 'var(--accent-from)',
                          background: 'color-mix(in srgb, var(--background) 55%, transparent)',
                          borderColor: 'color-mix(in srgb, var(--accent-from) 30%, transparent)',
                        } : {
                          color: 'color-mix(in srgb, var(--text-secondary) 62%, transparent)',
                          background: 'color-mix(in srgb, var(--background) 40%, transparent)',
                          borderColor: 'color-mix(in srgb, var(--border) 70%, transparent)',
                        }}
                      >
                        [ {item.tag} ]
                      </span>
                      <span
                        className="font-mono text-xs transition-colors duration-500"
                        style={{
                          color: isActive
                            ? 'color-mix(in srgb, var(--accent-from) 50%, transparent)'
                            : 'color-mix(in srgb, var(--text-secondary) 40%, transparent)',
                        }}
                      >
                        // {item.id}
                      </span>
                    </div>
                  </div>

                  <div className={`grid transition-all duration-500 ease-in-out ${isActive ? 'grid-rows-[1fr] opacity-100 mt-4' : 'grid-rows-[0fr] opacity-40 mt-0'}`}>
                    <div className="overflow-hidden">
                      <div
                        className="ml-1 border-l pb-2 pl-11 pr-4"
                        style={{ borderColor: 'color-mix(in srgb, var(--border) 70%, transparent)' }}
                      >
                        <span
                          className="mb-3 block font-mono text-[10px] uppercase tracking-wider"
                          style={{ color: 'color-mix(in srgb, var(--accent-from) 72%, transparent)' }}
                        >
                          &gt; Executing philosophy query...
                        </span>
                        <p className="text-sm leading-relaxed text-justify" style={{ color: 'var(--text-primary)' }}>
                          {item.text}
                        </p>
                        <div
                          className="h-[2px] w-full mt-5 origin-left animate-[philosophyRestLine_2s_ease-in-out_forwards]"
                          style={{
                            background: 'linear-gradient(to right, color-mix(in srgb, var(--accent-from) 35%, transparent), transparent)',
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
