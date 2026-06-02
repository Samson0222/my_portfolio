'use client'

import { Shield, Globe, Network } from 'lucide-react'

const COLUMNS = [
  {
    icon: Shield,
    headline: 'Architecting for Reality',
    body: "Systems inevitably break, hardware faults occur, and unexpected edge cases arise in production. My approach to backend architecture is inherently defensive. Whether troubleshooting deep application deployment failures or ensuring the security of digital transactions, I engineer infrastructure that anticipates the unpredictable. By implementing strict deterministic state machines and robust recovery protocols, I build AI workflows that handle reality, ensuring absolute reliability when things don't go according to the 'happy path'.",
  },
  {
    icon: Globe,
    headline: 'Macro-Strategy to Micro-Execution',
    body: "Code cannot exist in a vacuum. Building impactful technology requires an understanding of broader global developments and cross-disciplinary needs. From tackling medical tech challenges to engineering enterprise IT solutions, I design architectures that directly serve higher-level strategic and economic realities. I do not just deploy models; I translate complex, real-world constraints into actionable, scalable server-side logic.",
  },
  {
    icon: Network,
    headline: 'The Symphony of Precision Tooling',
    body: "Building multi-agent AI architectures requires the same precise harmony found in an immersive symphony. It is about bringing the exact right instruments together. I leverage advanced AI-integrated development environments, specialized deep learning SDKs, and precision tool routing to orchestrate workflows where every component plays a distinct, synchronized role. I focus on harnessing these technologies to create elegant, unified ecosystems rather than chaotic collections of scripts.",
  },
]

export default function PhilosophySection() {
  return (
    <section className="py-24 px-4 md:px-8 max-w-[1200px] mx-auto w-full">
      <div className="text-center mb-12">
        <h2 className="gradient-text text-glow text-3xl font-bold">
          Engineering Philosophy
        </h2>
        <p className="text-sm mt-2" style={{ color: 'var(--text-secondary)' }}>
          The principles that guide every system I build.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {COLUMNS.map(({ icon: Icon, headline, body }) => (
          <div
            key={headline}
            className="relative p-8 rounded-3xl overflow-hidden"
            style={{
              background: 'color-mix(in srgb, var(--surface) 65%, transparent)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              border: '1px solid var(--border)',
              boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.18)',
            }}
          >
            {/* Dark mode ambient glow */}
            <div
              className="hidden dark:block absolute inset-0 pointer-events-none rounded-[24px]"
              style={{
                background: 'radial-gradient(circle at 30% 30%, rgba(255,197,45,0.12), transparent 65%)',
              }}
            />

            {/* Icon squircle */}
            <div
              className="relative z-10 w-12 h-12 rounded-[18px] flex items-center justify-center mb-6"
              style={{
                background: 'radial-gradient(circle at 30% 30%, rgba(229,148,0,0.15), transparent 70%)',
              }}
            >
              <Icon size={22} strokeWidth={1.5} color="var(--accent-from)" />
            </div>

            <h3 className="relative z-10 text-lg font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
              {headline}
            </h3>
            <p className="relative z-10 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {body}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
