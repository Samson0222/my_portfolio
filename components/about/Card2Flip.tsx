'use client'

import { useState } from 'react'
import Image from 'next/image'

export default function Card2Flip() {
  const [isMobileRevealed, setIsMobileRevealed] = useState(false)

  return (
    <div
      className="about-glass-card about-bento-edge-card h-[300px] md:h-full relative group cursor-pointer rounded-3xl overflow-hidden"
      onClick={() => setIsMobileRevealed((v) => !v)}
      style={{ padding: 0, minHeight: '300px' }}
    >
      {/* Bottom layer: KLCC reveal */}
      <div className="absolute inset-0 z-0" style={{ background: 'var(--background)' }}>
        <Image
          src="/KLCC_light.png"
          alt="Kuala Lumpur Skyline"
          fill
          className="card2-klcc-light object-cover dark:hidden"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 40vw, 420px"
          priority
        />
        <Image
          src="/KLCC_dark.png"
          alt="Kuala Lumpur Skyline"
          fill
          className="hidden object-cover opacity-50 dark:block"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 40vw, 420px"
          priority
        />
        {/* Gradient vignette */}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to top, color-mix(in srgb, var(--background) 92%, transparent) 0%, transparent 72%)' }}
        />

        {/* .env IDE overlay */}
        <div className="absolute inset-0 p-5 flex flex-col font-mono text-xs">
          {/* File header */}
          <div
            className="relative z-10 flex items-center justify-between pb-3 mb-3"
            style={{ borderBottom: '1px solid rgba(255,255,255,0.10)' }}
          >
            <div className="card2-env-chip flex items-center gap-2 rounded-lg px-2 py-1 -ml-2">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--text-primary)' }}>
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
              <span className="font-medium tracking-wider" style={{ color: 'var(--text-primary)' }}>.env</span>
            </div>
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: 'var(--border)' }} />
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: 'var(--border)' }} />
            </div>
          </div>

          {/* Env content */}
          <div className="flex-grow leading-loose relative z-10" style={{ color: 'var(--text-secondary)' }}>
            <span className="card2-env-chip card2-env-text inline-block rounded-md px-1.5 py-0.5">
              <span style={{ color: 'var(--text-secondary)', opacity: 0.85 }}># SYS_ENV_CONFIG</span>
            </span><br />
            <span className="card2-env-chip card2-env-text inline-block rounded-md px-1.5 py-0.5">
              <span style={{ color: 'var(--accent-from)' }}>LOCATION</span>
              <span style={{ color: 'var(--text-primary)' }}>="Kuala Lumpur, MY"</span>
            </span><br />
            <span className="card2-env-chip card2-env-text inline-block rounded-md px-1.5 py-0.5">
              <span style={{ color: 'var(--accent-from)' }}>EDUCATION</span>
              <span style={{ color: 'var(--text-primary)' }}>="BSc AI, APU"</span>
            </span><br />
            <span className="card2-env-chip card2-env-text inline-block rounded-md px-1.5 py-0.5">
              <span style={{ color: 'var(--accent-from)' }}>STANDING</span>
              <span style={{ color: 'var(--text-primary)' }}>="First Class Hons"</span>
            </span><br />
            <span className="card2-env-chip card2-env-text inline-block rounded-md px-1.5 py-0.5">
              <span style={{ color: 'var(--accent-from)' }}>LANGUAGE</span>
              <span style={{ color: 'var(--text-primary)' }}>="[Chinese, English, Malay]"</span>
            </span><br />
            <span className="card2-env-chip card2-env-text inline-block rounded-md px-1.5 py-0.5">
              <span style={{ color: 'var(--accent-from)' }}>CORE_FOCUS</span>
              <span style={{ color: 'var(--text-primary)' }}>="AI Orchestration"</span>
            </span><br />
          </div>

          {/* Footer status */}
          <div
            className="relative z-10 mt-auto pt-4 flex items-center gap-2"
            style={{ borderTop: '1px solid rgba(255,255,255,0.10)', color: 'var(--text-secondary)' }}
          >
            <span className="card2-env-chip card2-env-text inline-flex items-center gap-2 rounded-lg px-2 py-1 -ml-2">
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#10B981', boxShadow: '0 0 8px rgba(16,185,129,0.8)' }} />
              <span>// System loaded</span>
            </span>
          </div>
        </div>
      </div>

      {/* Top layer: Telemetry HUD overlay (dissolves on hover / tap) */}
      <div
        className={`absolute inset-0 z-10 flex flex-col transition-opacity duration-500 md:group-hover:opacity-0 ${isMobileRevealed ? 'opacity-0' : 'opacity-100'}`}
        style={{ background: 'color-mix(in srgb, var(--surface) 90%, transparent)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }}
      >
        {/* HUD corner brackets — fixed to card edges */}
        <div className="absolute inset-5 pointer-events-none z-20">
          <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2" style={{ borderColor: 'color-mix(in srgb, var(--accent-from) 30%, transparent)' }} />
          <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2" style={{ borderColor: 'color-mix(in srgb, var(--accent-from) 30%, transparent)' }} />
          <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2" style={{ borderColor: 'color-mix(in srgb, var(--accent-from) 30%, transparent)' }} />
          <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2" style={{ borderColor: 'color-mix(in srgb, var(--accent-from) 30%, transparent)' }} />
        </div>

        {/* HUD telemetry data — safely inside bracket bounds */}
        <div className="absolute inset-8 pointer-events-none z-20">
          {/* Top-right status */}
          <div className="absolute top-0 right-0 flex items-center gap-2">
            <div
              className="w-1.5 h-1.5 rounded-full animate-[pulse_1.5s_ease-in-out_infinite]"
              style={{ background: '#4ADE80' }}
            />
            <span className="text-[9px] font-mono tracking-widest uppercase" style={{ color: 'var(--accent-from)', opacity: 0.8 }}>
              SYS.ONLINE
            </span>
          </div>

          {/* Bottom-left telemetry */}
          <div className="absolute bottom-0 left-0 font-mono tracking-wider flex flex-col gap-0.5" style={{ fontSize: '8px', color: 'var(--text-secondary)', opacity: 0.8 }}>
            <span>COORD: 3.158, 101.711</span>
            <span>STATE: DETERMINISTIC</span>
          </div>
        </div>

        {/* Centered avatar + name + hint */}
        <div className="absolute inset-0 flex flex-col justify-center items-center z-30 pointer-events-none">
          {/* Avatar with orbiting rings */}
          <div className="relative mb-5">
            <svg
              className="absolute inset-[-16px] animate-[spin_15s_linear_infinite]"
              style={{ width: 'calc(100% + 32px)', height: 'calc(100% + 32px)' }}
              viewBox="0 0 100 100"
            >
              <circle cx="50" cy="50" r="48" fill="none" stroke="#F59E0B" strokeWidth="1" strokeDasharray="4 8" opacity="0.6" />
              <circle cx="50" cy="50" r="40" fill="none" stroke="#94A3B8" strokeWidth="0.5" strokeDasharray="2 4" opacity="0.3" />
            </svg>
            <div
              className="w-24 h-24 rounded-full flex items-center justify-center relative z-10 shadow-xl"
              style={{ background: 'var(--surface)', border: '2px solid var(--border)' }}
            >
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--text-secondary)' }}>
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
          </div>

          {/* Name + hint */}
          <h3 className="font-semibold mb-1.5 text-lg" style={{ color: 'var(--text-primary)' }}>
            Samson Lai
          </h3>
          <p className="text-xs font-medium italic flex items-center justify-center gap-1.5" style={{ color: 'var(--accent-from)', opacity: 0.9 }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="animate-[spin_4s_linear_infinite]">
              <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.22-10.82L21.5 8" />
            </svg>
            <span className="hidden md:inline">Hover to inspect</span>
            <span className="inline md:hidden">Tap to inspect</span>
          </p>
        </div>
      </div>
    </div>
  )
}
