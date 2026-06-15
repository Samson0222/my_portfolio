'use client'

import Image from 'next/image'
import { useState } from 'react'
import {
  Python, TypescriptIcon, Java, NodejsIcon, FastapiIcon, NextjsIcon,
  Langchain, LanggraphIcon, Postgresql, MongodbIcon, SupabaseIcon,
  DockerIcon, GithubIcon, GoogleCloud, Pycharm, IntellijIdea,
  PostmanIcon, ClaudeCode, VisualStudioCode, McpIcon,
  type Icon,
} from '@dev.icons/react'
import {
  AgenticWorkflowsIcon,
  HarnessEngineeringIcon,
  RagPipelinesIcon,
  SkillsIcon,
  type EcosystemCustomIcon,
} from './EcosystemCustomIcons'

const DEVICON_MAP: Record<string, { icon: Icon; invertInDark?: boolean }> = {
  'Python':                 { icon: Python },
  'TypeScript':             { icon: TypescriptIcon },
  'Java':                   { icon: Java },
  'Node.js':                { icon: NodejsIcon },
  'FastAPI':                { icon: FastapiIcon },
  'Next.js':                { icon: NextjsIcon },
  'LangGraph':              { icon: LanggraphIcon, invertInDark: true },
  'LangChain':              { icon: Langchain },
  'Model Context Protocol': { icon: McpIcon },
  'PostgreSQL':             { icon: Postgresql },
  'MongoDB':                { icon: MongodbIcon },
  'Supabase':               { icon: SupabaseIcon },
  'Docker':                 { icon: DockerIcon },
  'Git & GitHub':           { icon: GithubIcon, invertInDark: true },
  'GCP':                    { icon: GoogleCloud },
  'VS Code':                { icon: VisualStudioCode },
  'PyCharm':                { icon: Pycharm },
  'IntelliJ IDEA':          { icon: IntellijIdea },
  'Postman':                { icon: PostmanIcon },
  'Claude Code':            { icon: ClaudeCode },
}

const CUSTOM_ICON_MAP: Record<string, EcosystemCustomIcon> = {
  'RAG Pipelines':       RagPipelinesIcon,
  'Skills':              SkillsIcon,
  'Agentic Workflows':   AgenticWorkflowsIcon,
  'Harness Engineering': HarnessEngineeringIcon,
}

const ASSET_ICON_MAP: Record<string, string> = {
  'RESTful APIs': '/icons/rest-api-icon.svg',
  'Codex': '/icons/codex-color.svg',
}

function TechIcon({ title }: { title: string }) {
  const devicon = DEVICON_MAP[title]
  const CustomIcon = CUSTOM_ICON_MAP[title]
  const assetIcon = ASSET_ICON_MAP[title]

  if (devicon) {
    const Icon = devicon.icon
    return (
      <div className="ecosystem-icon-tile w-9 h-9 rounded-xl flex items-center justify-center shrink-0">
        <Icon
          className={devicon.invertInDark ? 'ecosystem-devicon ecosystem-devicon-invert-dark' : 'ecosystem-devicon'}
          size={20}
          aria-hidden="true"
          focusable="false"
        />
      </div>
    )
  }

  if (CustomIcon) {
    return (
      <div className="ecosystem-icon-tile w-9 h-9 rounded-xl flex items-center justify-center shrink-0">
        <CustomIcon className="ecosystem-custom-icon" width={20} height={20} />
      </div>
    )
  }

  if (assetIcon) {
    return (
      <div className="ecosystem-icon-tile w-9 h-9 rounded-xl flex items-center justify-center shrink-0">
        <Image
          src={assetIcon}
          alt=""
          aria-hidden="true"
          className="ecosystem-image-icon"
          width={20}
          height={20}
          style={{ width: '20px', height: '20px' }}
          unoptimized
        />
      </div>
    )
  }

  return null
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
          <h2 className="text-3xl md:text-4xl font-bold mb-3 text-glow">
            <span className="gradient-text text-glow">Technical Ecosystem</span>
          </h2>
          <p className="text-sm mt-2" style={{ color: 'var(--text-secondary)' }}>
            The tools and technologies I use to bring ideas to life.
          </p>
        </div>

        {/* Filter bar — centered on desktop, horizontal scroll on mobile */}
        <div
          className="flex flex-row md:justify-center gap-1 pb-1 [scrollbar-width:none] [-ms-overflow-style:none]"
          style={{
            overflowX: 'auto',
            WebkitOverflowScrolling: 'touch' as React.CSSProperties['WebkitOverflowScrolling'],
          }}
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab

            return (
              <button
                key={tab}
                aria-pressed={isActive}
                onClick={() => setActiveTab(tab)}
                className="relative px-3 py-2.5 text-xs md:text-sm font-semibold whitespace-nowrap transition-colors duration-200 shrink-0"
                style={{ color: isActive ? 'var(--accent-from)' : 'var(--text-secondary)' }}
              >
                {tab}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full"
                    style={{
                      background: 'linear-gradient(to right, var(--accent-from), var(--accent-to))',
                      boxShadow: '0 0 12px var(--card-active-glow)',
                    }}
                  />
                )}
              </button>
            )
          })}
        </div>

        {/* Grid — 2 cols mobile, 4 cols desktop */}
        <div className="grid gap-3 grid-cols-2 md:grid-cols-4 mt-8">
          {visibleItems.map((item) => (
            <div
              key={item.title}
              className="about-glass-nested p-3 rounded-2xl flex flex-row items-center gap-3"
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
    </section>
  )
}
