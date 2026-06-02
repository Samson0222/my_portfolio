'use client'

import { User } from 'lucide-react'
import { useState } from 'react'

export default function Card2Flip() {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <div
      className="p-6 rounded-3xl h-full flex flex-col items-center justify-center cursor-pointer"
      style={{
        background: 'color-mix(in srgb, var(--surface) 65%, transparent)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: '1px solid var(--border)',
        boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.18)',
      }}
      onClick={() => setIsFlipped((v) => !v)}
    >
      <div style={{ perspective: '1200px' }} className="w-full h-full">
        <div
          style={{
            transformStyle: 'preserve-3d',
            transform: `rotateY(${isFlipped ? 180 : 0}deg)`,
            transition: 'transform 0.55s cubic-bezier(0.25,1,0.5,1)',
            position: 'relative',
            width: '100%',
            height: '100%',
          }}
        >
          {/* Front face */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center rounded-3xl overflow-hidden"
            style={{ backfaceVisibility: 'hidden' }}
          >
            {/* Dark ambient */}
            <div
              className="hidden dark:block absolute inset-0 pointer-events-none rounded-[24px]"
              style={{
                background: 'radial-gradient(circle at 50% 35%, rgba(229,148,0,0.14), rgba(100,155,179,0.08) 55%, transparent 75%)',
              }}
            />
            {/* Light ambient */}
            <div
              className="dark:hidden absolute inset-0 pointer-events-none rounded-[24px]"
              style={{
                background: 'radial-gradient(circle at 50% 35%, rgba(100,200,210,0.14), rgba(255,149,51,0.08) 55%, transparent 75%)',
              }}
            />

            {/* Avatar placeholder */}
            <div
              className="w-24 h-24 rounded-full mx-auto flex items-center justify-center"
              style={{
                background: 'var(--surface)',
                border: '2px solid var(--border)',
              }}
            >
              <User size={48} color="var(--text-secondary)" />
            </div>

            <p className="text-sm font-semibold mt-4 text-center" style={{ color: 'var(--text-primary)' }}>
              Samson Lai | AI Engineer
            </p>
            <p className="text-xs italic mt-2 opacity-70" style={{ color: 'var(--accent-from)' }}>
              Tap to reveal
            </p>
          </div>

          {/* Back face — macOS .env terminal */}
          <div
            className="absolute inset-0 rounded-3xl overflow-hidden"
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
              background: '#0d1117',
            }}
          >
            {/* Title bar */}
            <div
              className="flex items-center gap-2 px-4 py-3"
              style={{ borderBottom: '1px solid rgba(255,255,255,0.10)' }}
            >
              <span className="w-3 h-3 rounded-full" style={{ background: '#ff5f57' }} />
              <span className="w-3 h-3 rounded-full" style={{ background: '#ffbd2e' }} />
              <span className="w-3 h-3 rounded-full" style={{ background: '#28c840' }} />
              <span className="text-xs font-mono ml-2" style={{ color: 'rgba(255,255,255,0.40)' }}>~/.env</span>
            </div>

            {/* Terminal body */}
            <div className="p-5 font-mono text-xs leading-7">
              <p style={{ color: '#6e7681' }}>// SYS_ENV_CONFIG</p>
              <EnvLine k="LOCATION" v='"Kuala Lumpur, MY"' />
              <EnvLine k="EDUCATION" v='"BSc (Hons) AI, APU"' />
              <EnvLine k="ACADEMIC_STANDING" v='"First Class Honours"' />
              <EnvLine k="CORE_FOCUS" v='"Backend Orchestration"' />
              <p>
                <span style={{ color: 'var(--accent-from)' }}>LANGUAGES</span>
                <span style={{ color: '#e6edf3' }}>=</span>
                <span style={{ color: '#ff7b72' }}>[</span>
                <span style={{ color: '#a5d6ff' }}>&quot;Python&quot;</span>
                <span style={{ color: '#e6edf3' }}>, </span>
                <span style={{ color: '#a5d6ff' }}>&quot;JavaScript&quot;</span>
                <span style={{ color: '#e6edf3' }}>, </span>
                <span style={{ color: '#a5d6ff' }}>&quot;SQL&quot;</span>
                <span style={{ color: '#ff7b72' }}>]</span>
              </p>
              <EnvLine k="STATUS" v='"Building for the future."' />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function EnvLine({ k, v }: { k: string; v: string }) {
  return (
    <p>
      <span style={{ color: 'var(--accent-from)' }}>{k}</span>
      <span style={{ color: '#e6edf3' }}>=</span>
      <span style={{ color: '#a5d6ff' }}>{v}</span>
    </p>
  )
}
