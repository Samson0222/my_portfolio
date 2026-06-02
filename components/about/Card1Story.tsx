export default function Card1Story() {
  return (
    <div
      className="relative p-8 rounded-3xl"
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
          background: 'radial-gradient(circle at 20% 20%, rgba(229,148,0,0.08), transparent 65%)',
        }}
      />

      <h2 className="gradient-text text-glow text-2xl font-bold">
        Engineering intelligence. Orchestrating reliability.
      </h2>

      <p className="text-sm leading-relaxed mt-4" style={{ color: 'var(--text-secondary)' }}>
        I am an AI engineer living at the intersection of complex logic and strategic execution.
        With a First Class Honours degree in Artificial Intelligence from Asia Pacific University,
        my work revolves around building robust, server-side automation that bridges the gap between
        cutting-edge models and real-world utility.
      </p>

      <p className="text-sm leading-relaxed mt-4" style={{ color: 'var(--text-secondary)' }}>
        While I spend my days architecting multi-agent workflows and enterprise-grade support engines,
        my true focus is on system resilience. I believe that an intelligent algorithm is only as
        valuable as the underlying infrastructure that supports it. Through rigorous harness
        engineering, I create deterministic environments where AI can operate predictably. By
        translating complex business requirements into actionable technical logic, I ensure that the
        solutions I build are not just smart, but unconditionally reliable, scalable, and secure.
      </p>
    </div>
  )
}
