'use client'

import { useState } from 'react'

const QUOTES = [
  {
    text: 'The most profound technologies are those that disappear. They weave themselves into the fabric of everyday life.',
    author: 'Mark Weiser',
  },
  {
    text: 'First, solve the problem. Then, write the code.',
    author: 'John Johnson',
  },
  {
    text: 'Simplicity is the ultimate sophistication.',
    author: 'Leonardo da Vinci',
  },
]

export default function Card4SmartStack() {
  const [index] = useState(0)
  const quote = QUOTES[index]

  return (
    <div
      className="about-glass-card p-8 rounded-3xl relative overflow-hidden cursor-pointer h-full flex flex-col justify-between"
    >
      {/* Watermark */}
      <div
        className="absolute pointer-events-none select-none"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          fontSize: '10rem',
          color: 'var(--text-primary)',
          opacity: 0.08,
          fontFamily: 'serif',
          lineHeight: 1,
        }}
      >
        &ldquo;
      </div>

      {/* Quote */}
      <div className="relative z-10">
        <p className="text-sm leading-relaxed italic" style={{ color: 'var(--text-secondary)' }}>
          {quote.text}
        </p>
        <p className="text-xs font-medium mt-2" style={{ color: 'var(--accent-from)' }}>
          — {quote.author}
        </p>
      </div>

      {/* Pagination dots */}
      <div className="flex justify-center gap-2 mt-4 relative z-10">
        {QUOTES.map((_, i) => (
          <span
            key={i}
            className="transition-all duration-300"
            style={
              i === index
                ? {
                    width: '1rem',
                    height: '0.5rem',
                    borderRadius: '9999px',
                    background: 'linear-gradient(to right, var(--accent-from), var(--accent-to))',
                  }
                : {
                    width: '0.5rem',
                    height: '0.5rem',
                    borderRadius: '9999px',
                    background: 'var(--border)',
                  }
            }
          />
        ))}
      </div>
    </div>
  )
}
