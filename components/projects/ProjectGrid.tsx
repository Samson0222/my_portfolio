'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import ProjectCard, { type Project } from './ProjectCard'

const PROJECT_DATA: Project[] = [
  {
    id: '01',
    name: 'Autonomous Support Engine',
    tags: ['LANGGRAPH', 'LANGCHAIN', 'RAG', 'GEMINI', 'QWEN'],
    text: "A fully autonomous customer support agent uses LangGraph and LangChain to classify tickets, investigate issues, and draft and evaluate responses without any human intervention.",
    category: 'AI / ML',
    lang: 'PYTHON',
    langColor: '#38bdf8',
    stars: 0,
    forks: 0,
    url: 'https://github.com/Samson0222/autonomous-support-engine',
  },
  {
    id: '02',
    name: 'Minus AI',
    tags: ['LANGGRAPH', 'FASTAPI', 'MCP', 'SSE-STREAMING', 'WEB-SPEECH-API', 'GEMINI-FLASH', 'QWEN-72B'],
    text: "A voice-activated multi-agent orchestrator implementing real-time SSE streaming and MCP integration for secure, hands-free Google Workspace automation.",
    category: 'AI / ML',
    lang: 'PYTHON',
    langColor: '#38bdf8',
    stars: 0,
    forks: 0,
    url: 'https://github.com/Samson0222/minus-ai',
  },
  {
    id: '03',
    name: 'Advanced RAG Package',
    tags: ['LANGGRAPH', 'QDRANT', 'LITELLM', 'RAG', 'CRAG'],
    text: "An asynchronous, production-grade Multimodal Agentic RAG engine featuring a self-correcting Corrective RAG (CRAG) verification loop, true hybrid vector search, and unified pipeline controls.",
    category: 'AI / ML',
    lang: 'PYTHON',
    langColor: '#38bdf8',
    stars: 0,
    forks: 0,
    url: 'https://github.com/Samson0222/advanced-rag-package',
  },
  {
    id: '04',
    name: 'Memory SDK',
    tags: ['PYTHON', 'PGVECTOR', 'QDRANT'],
    text: "A decoupled, asynchronous Python SDK implementing a \"Two-Brain\" memory system (vector archive and mutable state) for autonomous AI agents.",
    category: 'AI / ML',
    lang: 'PYTHON',
    langColor: '#38bdf8',
    stars: 0,
    forks: 0,
    url: 'https://github.com/Samson0222/memory-sdk',
  },
]

const GHOST_TAGS = ['TYPESCRIPT', 'PRISMA', 'AI-AGENT', 'REAL-TIME', 'CANVAS']

function SectionDivider({ label, ledColor }: { label: string; ledColor: string }) {
  return (
    <div className="flex items-center gap-4">
      <div
        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full font-mono text-[10px] tracking-widest uppercase font-bold shrink-0"
        style={{
          background: 'color-mix(in srgb, var(--nav-bg) 80%, transparent)',
          border: '1px solid var(--border)',
          color: 'var(--text-secondary)',
          boxShadow: '0 0 15px color-mix(in srgb, var(--background) 75%, transparent)',
        }}
      >
        <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: ledColor }} />
        {label}
      </div>
      <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
    </div>
  )
}

function GhostAICard() {
  return (
    <div
      className="relative rounded-2xl overflow-hidden group transition-transform duration-300 hover:-translate-y-1"
      style={{
        background: 'color-mix(in srgb, var(--surface) 70%, transparent)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: '1.5px dashed color-mix(in srgb, #F59E0B 35%, var(--border))',
        boxShadow: '0 0 28px color-mix(in srgb, #F59E0B 4%, transparent)',
      }}
    >
      {/* Amber scan line — loops continuously to signal active build */}
      <motion.div
        className="absolute left-0 w-full h-[1.5px] pointer-events-none z-20"
        style={{
          background: 'linear-gradient(to right, transparent, color-mix(in srgb, #F59E0B 70%, transparent), transparent)',
          boxShadow: '0 0 8px rgba(245,158,11,0.5)',
        }}
        animate={{ top: ['0%', '100%'] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'linear', repeatDelay: 0.8 }}
      />

      <div className="relative z-10 p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-6">

        {/* Left: name, badge, description, tags */}
        <div className="flex-1 space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="text-xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
              Ghost AI
            </h3>
            <span
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-[10px] tracking-widest uppercase font-bold"
              style={{
                background: 'color-mix(in srgb, #F59E0B 10%, transparent)',
                border: '1px solid color-mix(in srgb, #F59E0B 40%, transparent)',
                color: '#F59E0B',
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#F59E0B' }} />
              In Progress
            </span>
          </div>

          <p className="text-xs leading-relaxed max-w-2xl" style={{ color: 'var(--text-secondary)' }}>
            A real-time collaborative workspace where you describe a system in plain English and an AI agent maps it onto a shared canvas live — when your team is done designing together, the app generates a complete technical specification ready to build from.
          </p>

          <div className="flex flex-wrap gap-1.5">
            {GHOST_TAGS.map(tag => (
              <span
                key={tag}
                className="text-[9px] font-mono tracking-wider font-bold px-2 py-0.5 rounded"
                style={{
                  background: 'color-mix(in srgb, var(--surface) 80%, transparent)',
                  border: '1px solid var(--border)',
                  color: 'var(--text-secondary)',
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Right: lang + link */}
        <div className="flex md:flex-col items-center md:items-end gap-4 md:gap-5 shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: '#3178c6' }} />
            <span className="font-mono text-[10px] font-extrabold tracking-wide" style={{ color: 'var(--text-secondary)' }}>
              TYPESCRIPT
            </span>
          </div>
          <a
            href="https://github.com/Samson0222/ghost-ai"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-accent-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-semibold text-xs sm:text-sm shrink-0"
          >
            View Repo
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </div>
  )
}

export default function ProjectGrid() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="space-y-10">

      {/* Currently Building */}
      <div className="space-y-4">
        <SectionDivider label="Currently Building" ledColor="#F59E0B" />
        <GhostAICard />
      </div>

      {/* Live Projects */}
      <div className="space-y-5">
        <SectionDivider label="Live Projects" ledColor="#4ADE80" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROJECT_DATA.map((project, index) => (
            <motion.div
              key={project.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: [0.25, 1, 0.5, 1] as const,
              }}
              className="flex flex-col"
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>
      </div>

    </section>
  )
}
