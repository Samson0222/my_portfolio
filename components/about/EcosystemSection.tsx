'use client'

import { useState } from 'react'
import {
  siPython, siTypescript, siNodedotjs, siFastapi, siNextdotjs,
  siLangchain, siLanggraph, siPostgresql, siMongodb, siSupabase,
  siDocker, siGithub, siGooglecloud, siOpenjdk,
  siPycharm, siIntellijidea, siPostman, siClaudecode,
} from 'simple-icons'

type SimpleIcon = { hex: string; path: string }

const SI_MAP: Record<string, SimpleIcon> = {
  'Python':         siPython,
  'TypeScript':     siTypescript,
  'Java':           siOpenjdk,
  'Node.js':        siNodedotjs,
  'FastAPI':        siFastapi,
  'Next.js':        siNextdotjs,
  'LangGraph':      siLanggraph,
  'LangChain':      siLangchain,
  'PostgreSQL':     siPostgresql,
  'MongoDB':        siMongodb,
  'Supabase':       siSupabase,
  'Docker':         siDocker,
  'Git & GitHub':   siGithub,
  'GCP':            siGooglecloud,
  'PyCharm':        siPycharm,
  'IntelliJ IDEA':  siIntellijidea,
  'Postman':        siPostman,
  'Claude Code':    siClaudecode,
}

function TechIcon({ title }: { title: string }) {
  const icon = SI_MAP[title]

  if (icon) {
    const bg = `#${icon.hex}`
    return (
      <div
        className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
        style={{ background: bg }}
      >
        <svg
          role="img"
          viewBox="0 0 24 24"
          width={18}
          height={18}
          fill="white"
          aria-label={title}
        >
          <path d={icon.path} />
        </svg>
      </div>
    )
  }

  // Fallback: accent gradient monogram
  const initials = title
    .split(/[\s&.]+/)
    .slice(0, 2)
    .map((w) => w[0] ?? '')
    .join('')
    .toUpperCase()

  return (
    <div
      className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-[10px] font-bold text-white"
      style={{ background: 'linear-gradient(135deg, var(--accent-from), var(--accent-to))' }}
    >
      {initials}
    </div>
  )
}

const TECH_STACK = {
  'Web Development': [
    { title: 'Python',       subtitle: 'Core Architectural Logic'  },
    { title: 'TypeScript',   subtitle: 'Type-Safe Development'     },
    { title: 'Java',         subtitle: 'Enterprise Architecture'   },
    { title: 'RESTful APIs', subtitle: 'Architectural Standards'   },
    { title: 'Node.js',      subtitle: 'Server-Side Execution'     },
    { title: 'FastAPI',      subtitle: 'High-Performance Python'   },
    { title: 'Next.js',      subtitle: 'React Framework'           },
  ],
  'AI & Orchestration': [
    { title: 'LangGraph',              subtitle: 'State Machine Framework'   },
    { title: 'LangChain',              subtitle: 'LLM Integration'           },
    { title: 'RAG Pipelines',          subtitle: 'Knowledge Retrieval'       },
    { title: 'Model Context Protocol', subtitle: 'Dynamic Tool Binding'      },
    { title: 'Skills',                 subtitle: 'Agent Capabilities'        },
    { title: 'Agentic Workflows',      subtitle: 'Autonomous Execution'      },
    { title: 'Harness Engineering',    subtitle: 'Operational Guardrails'    },
  ],
  'Data & Storage': [
    { title: 'PostgreSQL', subtitle: 'Relational Database'    },
    { title: 'MongoDB',    subtitle: 'NoSQL Database'         },
    { title: 'Supabase',   subtitle: 'Managed Infrastructure' },
  ],
  'Infrastructure': [
    { title: 'Docker',       subtitle: 'Containerization'     },
    { title: 'Git & GitHub', subtitle: 'Version Control'      },
    { title: 'GCP',          subtitle: 'Cloud Infrastructure' },
  ],
  'Tools': [
    { title: 'VS Code',       subtitle: 'Primary IDE'          },
    { title: 'PyCharm',       subtitle: 'Python Environment'   },
    { title: 'IntelliJ IDEA', subtitle: 'Java Environment'     },
    { title: 'Claude Code',   subtitle: 'AI-Augmented Logic'   },
    { title: 'Codex',         subtitle: 'Syntax Generation'    },
    { title: 'Postman',       subtitle: 'API Verification'     },
  ],
} as const

type TabKey = keyof typeof TECH_STACK | 'View All'
const TABS: TabKey[] = ['View All', ...Object.keys(TECH_STACK) as (keyof typeof TECH_STACK)[]]

export default function EcosystemSection() {
  const [activeTab, setActiveTab] = useState<TabKey>('View All')

  type StackItem = { title: string; subtitle: string }
  const visibleItems: StackItem[] =
    activeTab === 'View All'
      ? (Object.values(TECH_STACK) as unknown as StackItem[][]).flat()
      : [...TECH_STACK[activeTab as keyof typeof TECH_STACK]]

  return (
    <section className="py-24 px-4 md:px-8">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-12">
          <h2 className="gradient-text text-glow text-3xl font-bold">
            Technical Ecosystem
          </h2>
          <p className="text-sm mt-2" style={{ color: 'var(--text-secondary)' }}>
            The tools and technologies I use to bring ideas to life.
          </p>
        </div>

        <div
          className="w-full p-4 md:p-8 rounded-3xl"
          style={{
            background: 'color-mix(in srgb, var(--surface) 55%, transparent)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: '1px solid var(--border)',
            boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.18)',
          }}
        >
          {/* Filter bar — horizontal scroll on mobile */}
          <div
            className="flex flex-row gap-2 pb-1 mb-4 [scrollbar-width:none] [-ms-overflow-style:none]"
            style={{
              overflowX: 'auto',
              WebkitOverflowScrolling: 'touch' as React.CSSProperties['WebkitOverflowScrolling'],
            }}
          >
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className="rounded-full px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-all duration-200 shrink-0"
                style={
                  activeTab === tab
                    ? {
                        background: 'linear-gradient(to right, var(--accent-from), var(--accent-to))',
                        color: 'white',
                        textShadow: '0 2px 4px rgba(0,0,0,0.6)',
                        border: '1px solid transparent',
                      }
                    : {
                        background: 'var(--nav-bg)',
                        border: '1px solid var(--border)',
                        color: 'var(--text-secondary)',
                      }
                }
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Grid — 2 cols mobile, 4 cols desktop */}
          <div className="grid gap-3 grid-cols-2 md:grid-cols-4">
            {visibleItems.map((item) => (
              <div
                key={item.title}
                className="p-3 rounded-2xl flex flex-row items-center gap-3"
                style={{
                  background: 'color-mix(in srgb, var(--surface) 55%, transparent)',
                  border: '1px solid var(--border)',
                  backdropFilter: 'blur(8px)',
                  WebkitBackdropFilter: 'blur(8px)',
                }}
              >
                <TechIcon title={item.title} />
                <div className="min-w-0">
                  <p className="text-sm font-semibold truncate leading-tight" style={{ color: 'var(--text-primary)' }}>
                    {item.title}
                  </p>
                  <p className="text-xs truncate leading-tight mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                    {item.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
