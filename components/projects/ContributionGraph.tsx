'use client'

import { useState } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { GithubIcon } from '@dev.icons/react'
import type { ContributionDay } from '@/app/projects/page'

interface Cell {
  value: 0 | 1 | 2 | 3
  commits: number
  date: string
}

const COLS = 45
const ROWS = 7
const LEGEND_VALUES: Array<0 | 1 | 2 | 3> = [0, 1, 2, 3]
const MIN_YEAR = 2022
const CURRENT_YEAR = new Date().getFullYear()

function seededValue(column: number, row: number, salt = 0) {
  const x = Math.sin((column + 1) * 12.9898 + (row + 1) * 78.233 + salt * 37.719) * 43758.5453
  return x - Math.floor(x)
}

function buildGrid(contributions: ContributionDay[] | null): Cell[][] {
  if (contributions && contributions.length > 0) {
    const last = contributions.slice(-(COLS * ROWS))
    while (last.length < COLS * ROWS) last.unshift({ date: '', count: 0, level: 0 })
    return Array.from({ length: COLS }, (_, w) =>
      Array.from({ length: ROWS }, (_, d) => {
        const entry = last[w * ROWS + d]
        let value: 0 | 1 | 2 | 3 = 0
        if (entry.level >= 4)      value = 3
        else if (entry.level >= 3) value = 2
        else if (entry.level >= 1) value = 1
        return { value, commits: entry.count, date: entry.date }
      })
    )
  }

  return Array.from({ length: COLS }, (_, c) =>
    Array.from({ length: ROWS }, (_, r) => {
      const rand = seededValue(c, r)
      let value: 0 | 1 | 2 | 3 = 0
      if (rand > 0.88)      value = 3
      else if (rand > 0.70) value = 2
      else if (rand > 0.45) value = 1
      const mult = Math.floor(seededValue(c, r, 17) * 4) + 1
      return { value, commits: value * mult, date: '' }
    })
  )
}

interface Props {
  contributions: ContributionDay[] | null
  total: number | null
  initialYear: number
}

export default function ContributionGraph({ contributions: initialContributions, total: initialTotal, initialYear }: Props) {
  const [year, setYear]                     = useState(initialYear)
  const [contributions, setContributions]   = useState(initialContributions)
  const [total, setTotal]                   = useState(initialTotal)
  const [loading, setLoading]               = useState(false)

  const changeYear = async (newYear: number) => {
    if (newYear === year || loading) return
    setLoading(true)
    setYear(newYear)
    try {
      const res = await fetch(
        `https://github-contributions-api.jogruber.de/v4/Samson0222?y=${newYear}`
      )
      if (res.ok) {
        const data = await res.json() as { contributions: ContributionDay[] }
        const newTotal = data.contributions.reduce((sum, d) => sum + d.count, 0)
        setContributions(data.contributions)
        setTotal(newTotal)
      }
    } catch {
      // keep previous data on error
    } finally {
      setLoading(false)
    }
  }

  const grid = buildGrid(contributions)
  const displayTotal = total ?? 0

  return (
    <div className="project-colorful-card about-glass-card relative w-full rounded-2xl overflow-hidden p-6 md:p-8">
      {/* Colorful glow border (light mode only) */}
      <div className="project-glow-punch-wrapper z-0">
        <div className="project-glow-source project-static-layer" />
      </div>
      <div className="project-sharp-punch-wrapper z-0">
        <div className="project-sharp-source project-static-layer" />
      </div>

      {/* Header */}
      <div
        className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-5"
        style={{ borderBottom: '1px solid var(--border)' }}
      >
        <div className="flex items-center gap-3">
          <div className="ecosystem-icon-tile w-9 h-9 rounded-xl flex items-center justify-center shrink-0">
            <GithubIcon
              size={20}
              className="ecosystem-devicon ecosystem-devicon-invert-dark"
              aria-hidden="true"
              focusable="false"
            />
          </div>
          <div>
            <h3 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
              Commit Activity
            </h3>
            {/* Year navigator */}
            <div className="flex items-center gap-0.5 mt-0.5">
              <button
                onClick={() => changeYear(year - 1)}
                disabled={year <= MIN_YEAR || loading}
                aria-label="Previous year"
                className="w-5 h-5 flex items-center justify-center rounded transition-colors disabled:opacity-30"
                style={{ color: 'var(--text-secondary)' }}
                onMouseEnter={e => {
                  if (!((e.currentTarget as HTMLButtonElement).disabled))
                    (e.currentTarget as HTMLElement).style.color = 'var(--accent-from)'
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)'
                }}
              >
                <ChevronLeft size={12} strokeWidth={2.5} />
              </button>
              <span
                className="text-[11px] font-mono font-bold tracking-wider tabular-nums w-10 text-center select-none"
                style={{ color: 'var(--text-secondary)' }}
              >
                {year}
              </span>
              <button
                onClick={() => changeYear(year + 1)}
                disabled={year >= CURRENT_YEAR || loading}
                aria-label="Next year"
                className="w-5 h-5 flex items-center justify-center rounded transition-colors disabled:opacity-30"
                style={{ color: 'var(--text-secondary)' }}
                onMouseEnter={e => {
                  if (!((e.currentTarget as HTMLButtonElement).disabled))
                    (e.currentTarget as HTMLElement).style.color = 'var(--accent-from)'
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)'
                }}
              >
                <ChevronRight size={12} strokeWidth={2.5} />
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-5">
          <div>
            <span
              className="text-2xl font-black tabular-nums transition-opacity duration-200"
              style={{ color: 'var(--accent-from)', opacity: loading ? 0.4 : 1 }}
            >
              {displayTotal.toLocaleString()}
            </span>
            <span
              className="block text-[10px] font-mono tracking-wider uppercase mt-0.5"
              style={{ color: 'var(--text-secondary)' }}
            >
              Contributions
            </span>
          </div>
          <a
            href="https://github.com/Samson0222"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-accent-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-semibold text-xs sm:text-sm"
          >
            View Profile
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Grid — fills full card width, cells are perfect squares */}
      <div
        className="relative z-10 w-full transition-opacity duration-200"
        style={{ opacity: loading ? 0.4 : 1 }}
      >
        <div className="flex gap-2 items-start">

          {/* Day-of-week labels */}
          <div
            className="flex flex-col justify-between text-[9px] font-mono font-bold pt-0.5 select-none shrink-0 self-stretch"
            style={{ color: 'var(--text-secondary)', opacity: 0.55 }}
          >
            <span>Mon</span>
            <span>Wed</span>
            <span>Fri</span>
          </div>

          {/* CSS grid: 45 equal square columns, 7 rows */}
          <div
            className="flex-1"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(45, 1fr)',
              gridTemplateRows: 'repeat(7, auto)',
              gridAutoFlow: 'column',
              gap: '3px',
            }}
          >
            {grid.flatMap((col, cIdx) =>
              col.map((cell, rIdx) => (
                <div
                  key={`${cIdx}-${rIdx}`}
                  className="contribution-cell rounded-[2px] relative cursor-pointer transition-transform duration-150 hover:scale-125"
                  data-value={cell.value}
                  style={{ aspectRatio: '1', border: '0.5px solid rgba(226, 232, 240, 0.25)' }}
                >
                  <div
                    className="contribution-tooltip absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-2 text-[9px] font-mono font-medium py-1 px-2 rounded-md shadow-lg whitespace-nowrap pointer-events-none"
                    style={{
                      background: 'var(--text-primary)',
                      color: 'var(--background)',
                    }}
                  >
                    {cell.date
                      ? `${cell.commits} commits · ${cell.date}`
                      : `${cell.commits} commits`}
                  </div>
                </div>
              ))
            )}
          </div>

        </div>
      </div>

      {/* Legend */}
      <div
        className="relative z-10 flex items-center justify-end gap-1.5 mt-3 text-[10px] font-mono select-none"
        style={{ color: 'var(--text-secondary)' }}
      >
        <span>Less</span>
        {LEGEND_VALUES.map((v) => (
          <div
            key={v}
            className="contribution-cell w-2.5 h-2.5 rounded-[2px]"
            data-value={v}
            style={{ border: '0.5px solid rgba(226, 232, 240, 0.25)' }}
          />
        ))}
        <span>More</span>
      </div>
    </div>
  )
}
