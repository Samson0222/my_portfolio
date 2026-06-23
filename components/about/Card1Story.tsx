export default function Card1Story() {
  return (
    <div className="about-glass-card about-bento-edge-card relative p-6 md:p-8 rounded-3xl overflow-hidden group h-full flex flex-col">
      {/* Light mode: soft orange glow at top-right corner */}
      <div
        className="absolute inset-0 pointer-events-none dark:hidden"
        style={{ background: 'radial-gradient(circle at 85% 15%, rgba(255, 149, 51, 0.18), transparent 55%)' }}
      />

      {/* Light mode: Deterministic Grid — localized blueprint matrix, top-right corner */}
      <div
        className="absolute inset-0 pointer-events-none z-0 opacity-50 dark:hidden"
        style={{
          backgroundImage: 'radial-gradient(#94A3B8 1px, transparent 1px)',
          backgroundSize: '12px 12px',
          maskImage: 'radial-gradient(circle at 85% 15%, black 0%, transparent 60%)',
          WebkitMaskImage: 'radial-gradient(circle at 85% 15%, black 0%, transparent 60%)',
        }}
      />

      {/* Dark mode: Ambient glow — accent-from tint at top-right corner */}
      <div
        className="absolute inset-0 pointer-events-none hidden dark:block"
        style={{ background: 'radial-gradient(circle at 85% 15%, color-mix(in srgb, var(--accent-from) 12%, transparent), transparent 50%)' }}
      />

      {/* Subtle dot grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(var(--text-primary) 1px, transparent 1px)',
          backgroundSize: '16px 16px',
        }}
      />

      {/* Rotating triangular network node — decorative, top-right */}
      <div className="absolute top-[-10px] right-[-10px] pointer-events-none transition-transform duration-700 group-hover:scale-105 z-10">
        <svg
          width="220"
          height="220"
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="overflow-visible animate-[spin_90s_linear_infinite]"
        >
          <circle cx="60" cy="60" r="50" style={{ stroke: 'var(--accent-from)' }} strokeWidth="0.75" strokeDasharray="4 6" opacity="0.6" />
          <circle cx="60" cy="60" r="30" stroke="#94A3B8" strokeWidth="0.75" strokeDasharray="2 4" opacity="0.5" />
          <path d="M60 10 L103.3 85 L16.7 85 Z" stroke="url(#tri-grad)" strokeWidth="1" fill="none" opacity="0.8" />
          <path d="M60 60 L60 10"    stroke="#94A3B8" strokeWidth="0.75" opacity="0.6" />
          <path d="M60 60 L103.3 85" stroke="#94A3B8" strokeWidth="0.75" opacity="0.6" />
          <path d="M60 60 L16.7 85"  stroke="#94A3B8" strokeWidth="0.75" opacity="0.6" />
          <circle cx="60"    cy="10" r="3.5" style={{ fill: 'var(--accent-from)' }} opacity="0.9" />
          <circle cx="103.3" cy="85" r="3.5" style={{ fill: 'var(--accent-from)' }} opacity="0.9" />
          <circle cx="16.7"  cy="85" r="3.5" style={{ fill: 'var(--accent-from)' }} opacity="0.9" />
          <circle cx="60" cy="60" r="7" fill="transparent" style={{ stroke: 'var(--accent-from)' }} strokeWidth="2" />
          <circle cx="60" cy="60" r="2.5" style={{ fill: 'var(--accent-from)' }} className="animate-pulse" />
          <defs>
            <linearGradient id="tri-grad" x1="60" y1="10" x2="60" y2="85" gradientUnits="userSpaceOnUse">
              <stop offset="0%"   style={{ stopColor: 'var(--accent-from)' }} />
              <stop offset="100%" stopColor="#64748B" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Content — constrained width so text stays clear of the SVG */}
      <div className="flex flex-col gap-5 relative z-10 w-full md:w-[85%]">
        {/* System label */}
        <div className="flex items-center gap-2">
          <div
            className="w-1.5 h-1.5 rounded-full animate-pulse"
            style={{ background: 'var(--accent-from)', boxShadow: '0 0 8px var(--accent-from)' }}
          />
          <span className="font-mono text-[10px] tracking-widest uppercase" style={{ color: 'var(--accent-from)' }}>
            System_Architect // Bio
          </span>
        </div>

        {/* Headline */}
        <h2 className="gradient-text text-glow text-2xl md:text-3xl font-bold tracking-tight">
          Engineering intelligence.<br className="hidden md:block" /> Orchestrating reliability.
        </h2>

        {/* Body — left-border accent with amber node */}
        <div
          className="flex flex-col gap-4 text-sm leading-relaxed text-justify mt-2 pl-4 md:pl-5 relative"
          style={{
            color: 'var(--text-secondary)',
            borderLeft: '2px solid color-mix(in srgb, var(--accent-from) 20%, transparent)',
          }}
        >
          <div
            className="absolute left-[-5px] top-1.5 w-2 h-2 rounded-full"
            style={{
              border: '1px solid color-mix(in srgb, var(--accent-from) 50%, transparent)',
              background: 'var(--background)',
            }}
          />
          <p>
            I am an AI engineer living at the intersection of complex logic and strategic execution.
            With a{' '}
            <strong className="font-medium" style={{ color: 'var(--accent-from)' }}>First Class Honours</strong>{' '}
            degree in Artificial Intelligence from Asia Pacific University, my work revolves around
            building robust, server-side automation that bridges the gap between cutting-edge models
            and real-world utility.
          </p>
          <p>
            While I spend my days architecting{' '}
            <strong className="font-medium" style={{ color: 'var(--accent-from)' }}>multi-agent workflows</strong>{' '}
            and enterprise-grade support engines, my true focus is on system resilience. I believe
            that an intelligent algorithm is only as valuable as the underlying infrastructure that
            supports it. Through rigorous{' '}
            <strong className="font-medium" style={{ color: 'var(--accent-from)' }}>harness engineering</strong>,
            I create{' '}
            <strong className="font-medium" style={{ color: 'var(--accent-from)' }}>deterministic environments</strong>{' '}
            where AI can operate predictably.
          </p>
        </div>
      </div>
    </div>
  )
}
