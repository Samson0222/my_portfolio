'use client'

export default function Card3Specialization() {
  return (
    <div
      className="p-8 rounded-3xl"
      style={{
        background: 'color-mix(in srgb, var(--surface) 65%, transparent)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: '1px solid var(--border)',
        boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.18)',
      }}
    >
      <h3 className="text-xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
        Engineering &amp; Specialization
      </h3>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Column 1 */}
        <div className="flex-1">
          <p className="text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: 'var(--accent-from)' }}>
            AI Orchestration
          </p>
          <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
            Developing deterministic state machines and dynamic tool-binding to ensure Large Language
            Models operate with strict operational guardrails.
          </p>
          <div className="flex flex-wrap gap-2">
            {['LangGraph', 'Model Context Protocol (MCP)', 'Harness Engineering'].map((tag) => (
              <span
                key={tag}
                className="rounded-full px-3 py-1 text-xs font-medium transition-all duration-200 cursor-default"
                style={{
                  background: 'var(--nav-bg)',
                  border: '1px solid var(--border)',
                  color: 'var(--text-secondary)',
                  backdropFilter: 'blur(8px)',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLSpanElement
                  el.style.color = 'var(--accent-from)'
                  el.style.borderColor = 'var(--accent-from)'
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLSpanElement
                  el.style.color = 'var(--text-secondary)'
                  el.style.borderColor = 'var(--border)'
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Desktop divider */}
        <div className="hidden md:block w-px self-stretch opacity-60" style={{ background: 'var(--border)' }} />

        {/* Column 2 */}
        <div className="flex-1">
          <p className="text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: 'var(--accent-from)' }}>
            Backend Architecture
          </p>
          <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
            Engineering high-performance RESTful APIs, live Server-Sent Events (SSE) streaming, and
            scalable databases for seamless client-server communication.
          </p>
          <div className="flex flex-wrap gap-2">
            {['Node.js', 'FastAPI', 'PostgreSQL'].map((tag) => (
              <span
                key={tag}
                className="rounded-full px-3 py-1 text-xs font-medium transition-all duration-200 cursor-default"
                style={{
                  background: 'var(--nav-bg)',
                  border: '1px solid var(--border)',
                  color: 'var(--text-secondary)',
                  backdropFilter: 'blur(8px)',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLSpanElement
                  el.style.color = 'var(--accent-from)'
                  el.style.borderColor = 'var(--accent-from)'
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLSpanElement
                  el.style.color = 'var(--text-secondary)'
                  el.style.borderColor = 'var(--border)'
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
