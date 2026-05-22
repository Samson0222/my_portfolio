'use client'

import { Brain, Code2, BarChart3, Layers, Globe, Cpu } from 'lucide-react'

const SKILLS = [
  {
    icon: Brain,
    title: 'AI & LLM Systems',
    tags: ['RAG Pipelines', 'Fine-tuning', 'Prompt Engineering', 'Agent Workflows'],
    description:
      'Designing and deploying production-grade LLM applications — from retrieval-augmented generation to autonomous multi-agent orchestration.',
  },
  {
    icon: Code2,
    title: 'Full-Stack Development',
    tags: ['Next.js', 'React', 'TypeScript', 'Node.js'],
    description:
      'End-to-end web applications with a focus on performance, accessibility, and modern developer experience.',
  },
  {
    icon: BarChart3,
    title: 'AI Strategy',
    tags: ['Roadmapping', 'Use-case Scoping', 'ROI Modelling', 'Stakeholder Alignment'],
    description:
      'Helping organisations identify where AI creates real leverage — and building the plan to get there.',
  },
  {
    icon: Layers,
    title: 'Generative UI',
    tags: ['WebGL', 'Three.js', 'Framer Motion', 'Shader Programming'],
    description:
      'Creating interactive 3D interfaces and data visualisations that bridge the gap between intelligence and delight.',
  },
  {
    icon: Globe,
    title: 'API & Integration',
    tags: ['REST', 'GraphQL', 'Webhooks', 'Anthropic SDK'],
    description:
      'Wiring AI capabilities into existing products through clean, resilient API architecture and integration patterns.',
  },
  {
    icon: Cpu,
    title: 'MLOps & Deployment',
    tags: ['Docker', 'Vercel', 'CI/CD', 'Observability'],
    description:
      'Shipping models and AI features with confidence — monitoring, versioning, and rollback strategies included.',
  },
]

function SkillCard({ skill }: { skill: (typeof SKILLS)[number] }) {
  const Icon = skill.icon
  return (
    <div
      className="flex-shrink-0 w-[280px] md:w-auto snap-start rounded-3xl p-6 flex flex-col gap-4 h-full"
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
      }}
    >
      <div
        className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0"
        style={{
          background: 'linear-gradient(135deg, var(--accent-from), var(--accent-to))',
        }}
      >
        <Icon size={20} strokeWidth={2} color="#fff" />
      </div>

      <div className="flex flex-col gap-2 flex-1">
        <h3
          className="text-base font-bold leading-snug"
          style={{ color: 'var(--text-primary)' }}
        >
          {skill.title}
        </h3>
        <p
          className="text-sm leading-relaxed flex-1"
          style={{ color: 'var(--text-secondary)' }}
        >
          {skill.description}
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5 mt-auto">
        {skill.tags.map(tag => (
          <span
            key={tag}
            className="px-2.5 py-1 rounded-full text-xs font-medium"
            style={{
              background: 'var(--background)',
              color: 'var(--text-secondary)',
              border: '1px solid var(--border)',
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}

export function Capabilities() {
  return (
    <section id="contact" className="py-24 px-4 md:px-8 lg:px-16">
      <div className="w-full max-w-6xl mx-auto">

        {/* Section header */}
        <div className="mb-12 text-center">
          <span
            className="text-xs font-semibold tracking-widest uppercase mb-3 block"
            style={{ color: 'var(--accent-secondary)' }}
          >
            What I do
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold"
            style={{ color: 'var(--text-primary)' }}
          >
            Capabilities
          </h2>
        </div>

        {/* Mobile: snap-x horizontal carousel */}
        <div
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-4 md:hidden"
          style={{ scrollPaddingLeft: '1rem' }}
        >
          {SKILLS.map(skill => (
            <SkillCard key={skill.title} skill={skill} />
          ))}
        </div>

        {/* Desktop: 3-col grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-4">
          {SKILLS.map(skill => (
            <SkillCard key={skill.title} skill={skill} />
          ))}
        </div>

      </div>
    </section>
  )
}
