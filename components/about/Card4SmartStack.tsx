'use client'

import { useState, useEffect } from 'react'

const QUOTES = [
  {
    text: 'The most profound technologies are those that disappear.',
    author: 'Mark Weiser',
    role: 'Chief Scientist',
  },
  {
    text: 'First, solve the problem. Then, write the code.',
    author: 'John Johnson',
    role: 'Software Engineer',
  },
  {
    text: 'Simplicity is the ultimate sophistication.',
    author: 'Leonardo da Vinci',
    role: 'Polymath',
  },
]

const INTERVAL = 6000

export default function Card4SmartStack() {
  const [index, setIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    if (isHovered) return
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % QUOTES.length)
    }, INTERVAL)
    return () => clearInterval(timer)
  }, [isHovered])

  const handleNext = () => setIndex((i) => (i + 1) % QUOTES.length)

  return (
    <div
      className="about-glass-card about-bento-edge-card relative group cursor-pointer rounded-3xl overflow-hidden shrink-0 flex flex-col h-[260px] md:h-[350px]"
      style={{ padding: 0 }}
      onClick={handleNext}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Hover ambient glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, color-mix(in srgb, var(--accent-from) 5%, transparent), transparent 70%)' }}
      />

      {/* Corner accent marks */}
      <div
        className="absolute top-6 right-6 w-4 h-4 border-t-2 border-r-2 transition-all duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 pointer-events-none"
        style={{ borderColor: 'color-mix(in srgb, var(--border) 60%, transparent)' }}
      />
      <div
        className="absolute bottom-6 left-6 w-4 h-4 border-b-2 border-l-2 transition-all duration-500 group-hover:-translate-x-1 group-hover:translate-y-1 pointer-events-none"
        style={{ borderColor: 'color-mix(in srgb, var(--border) 60%, transparent)' }}
      />

      <div className="p-6 md:p-8 h-full flex flex-col relative z-10 pb-8">

        {/* System label */}
        <div
          className="flex items-center gap-2 mb-2 w-max px-3 py-1.5 rounded-full"
          style={{
            background: 'color-mix(in srgb, var(--surface) 80%, transparent)',
            border: '1px solid var(--border)',
            backdropFilter: 'blur(8px)',
          }}
        >
          <div className="w-1.5 h-1.5 rounded-full animate-[pulse_2s_ease-in-out_infinite]" style={{ background: 'var(--accent-from)' }} />
          <span className="font-mono text-[10px] tracking-widest uppercase" style={{ color: 'var(--text-secondary)' }}>
            System_Insights
          </span>
        </div>

        {/* Watermark quote mark */}
        <div
          className="absolute pointer-events-none select-none transition-all duration-1000 ease-out group-hover:-translate-y-4 group-hover:-rotate-6"
          style={{
            bottom: '-32px',
            right: '-16px',
            fontSize: '12rem',
            color: 'var(--text-primary)',
            opacity: 0.02,
            fontFamily: 'serif',
            lineHeight: 1,
          }}
        >
          &ldquo;
        </div>

        {/* Locked quote area — fixed height prevents layout shift */}
        <div className="flex-grow flex flex-col justify-center relative z-10 py-4 w-full mt-2">
          <div className="relative w-full h-[120px] md:h-[180px]">
            {QUOTES.map((quote, i) =>
              i === index ? (
                <div
                  key={i}
                  className="absolute inset-0 flex gap-4 md:gap-5 items-center animate-in fade-in slide-in-from-right-4 duration-700 ease-out"
                >
                  {/* Left amber bar */}
                  <div className="w-1 shrink-0" style={{ alignSelf: 'stretch', padding: '4px 0' }}>
                    <div
                      className="w-full h-full rounded-full"
                      style={{
                        background: 'linear-gradient(to bottom, var(--accent-from), color-mix(in srgb, var(--accent-from) 10%, transparent))',
                        boxShadow: '0 0 8px color-mix(in srgb, var(--accent-from) 30%, transparent)',
                      }}
                    />
                  </div>

                  {/* Quote text + attribution */}
                  <div className="flex flex-col justify-center h-full">
                    <p className="text-base md:text-xl leading-snug font-serif italic pr-4" style={{ color: 'var(--text-primary)' }}>
                      &ldquo;{quote.text}&rdquo;
                    </p>
                    <div className="mt-4 flex flex-col">
                      <p className="text-xs font-mono tracking-wide uppercase font-medium" style={{ color: 'var(--accent-from)' }}>
                        {quote.author}
                      </p>
                      <p className="text-[9px] md:text-[10px] tracking-wide uppercase mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                        {quote.role}
                      </p>
                    </div>
                  </div>
                </div>
              ) : null
            )}
          </div>
        </div>

        {/* Progress bar pagination */}
        <div className="absolute bottom-6 right-6 md:right-8 flex gap-2 z-20 items-center">
          {QUOTES.map((_, i) => (
            <div
              key={i}
              className="h-1.5 rounded-full transition-all duration-500 ease-out relative overflow-hidden"
              style={{
                width: i === index ? '4rem' : '0.75rem',
                background: i === index
                  ? 'color-mix(in srgb, var(--accent-from) 20%, transparent)'
                  : 'var(--border)',
              }}
            >
              {i === index && (
                <div
                  key={`progress-${index}`}
                  className="absolute top-0 left-0 h-full"
                  style={{
                    animation: `progressTravel ${INTERVAL}ms linear forwards`,
                    animationPlayState: isHovered ? 'paused' : 'running',
                  }}
                >
                  {/* Trailing gradient */}
                  <div
                    className="absolute top-0 right-0 h-full w-8"
                    style={{ background: 'linear-gradient(to left, var(--accent-from), transparent)', mixBlendMode: 'screen' }}
                  />
                  {/* Leading glare dot */}
                  <div
                    className="absolute right-[-2px] top-1/2 w-1.5 h-1.5 rounded-full -translate-y-1/2"
                    style={{
                      background: 'white',
                      boxShadow: `0 0 8px 2px color-mix(in srgb, var(--accent-from) 80%, transparent)`,
                    }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}
