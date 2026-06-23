'use client'

import { ArrowUpRight } from 'lucide-react'
import { GithubIcon } from '@dev.icons/react'
import type { ContributionDay } from '@/app/projects/page'

interface Cell {
  value: 0 | 1 | 2 | 3
  commits: number
  date: string
}

const DESKTOP_COLS = 45
const MOBILE_COLS = 16
const ROWS = 7
const LEGEND_VALUES: Array<0 | 1 | 2 | 3> = [0, 1, 2, 3]
const FUTURE_COLS = 1
const MS_PER_DAY = 24 * 60 * 60 * 1000
const MONTH_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function toDateKey(date: Date) {
  return date.toISOString().slice(0, 10)
}

function addDays(date: Date, days: number) {
  return new Date(date.getTime() + days * MS_PER_DAY)
}

function startOfTodayUtc() {
  const now = new Date()
  return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()))
}

function seededValue(column: number, row: number, salt = 0) {
  const x = Math.sin((column + 1) * 12.9898 + (row + 1) * 78.233 + salt * 37.719) * 43758.5453
  return x - Math.floor(x)
}

function buildGrid(contributions: ContributionDay[] | null, cols: number): Cell[][] {
  const today = startOfTodayUtc()
  const end = addDays(today, FUTURE_COLS * ROWS)
  const start = addDays(end, -(cols * ROWS - 1))

  if (contributions && contributions.length > 0) {
    const byDate = new Map(contributions.map((entry) => [entry.date, entry]))
    return Array.from({ length: cols }, (_, w) =>
      Array.from({ length: ROWS }, (_, d) => {
        const date = addDays(start, w * ROWS + d)
        const dateKey = toDateKey(date)
        const entry = byDate.get(dateKey)
        let value: 0 | 1 | 2 | 3 = 0
        if (entry && entry.level >= 4)      value = 3
        else if (entry && entry.level >= 3) value = 2
        else if (entry && entry.level >= 1) value = 1
        return { value, commits: entry?.count ?? 0, date: dateKey }
      })
    )
  }

  return Array.from({ length: cols }, (_, c) =>
    Array.from({ length: ROWS }, (_, r) => {
      const date = addDays(start, c * ROWS + r)
      const isFuture = date > today
      const rand = seededValue(c, r)
      let value: 0 | 1 | 2 | 3 = 0
      if (!isFuture) {
        if (rand > 0.88)      value = 3
        else if (rand > 0.70) value = 2
        else if (rand > 0.45) value = 1
      }
      const mult = Math.floor(seededValue(c, r, 17) * 4) + 1
      return { value, commits: value * mult, date: toDateKey(date) }
    })
  )
}

function ContributionGrid({
  grid,
  cols,
  className = '',
  cellSize,
  minMonthLabelGap = 0,
}: {
  grid: Cell[][]
  cols: number
  className?: string
  cellSize?: string
  minMonthLabelGap?: number
}) {
  const columnTrack = cellSize ?? 'minmax(0, 1fr)'
  let lastMonthLabelIndex = -Infinity
  const monthLabels = grid.map((column, index) => {
    const date = column[0]?.date ? new Date(`${column[0].date}T00:00:00Z`) : null
    if (!date) return ''
    const previousDate = index > 0 && grid[index - 1][0]?.date
      ? new Date(`${grid[index - 1][0].date}T00:00:00Z`)
      : null

    const startsMonth = index === 0 || date.getUTCMonth() !== previousDate?.getUTCMonth()
    const hasRoom = index - lastMonthLabelIndex >= minMonthLabelGap

    if (startsMonth && hasRoom) {
      lastMonthLabelIndex = index
      return MONTH_LABELS[date.getUTCMonth()]
    }

    return ''
  })

  return (
    <div className={className}>
      <div className="flex gap-2 items-start mb-1.5">
        <div className="w-[21px] shrink-0" />
        <div
          className="flex-1 grid text-[10px] font-mono font-bold select-none"
          style={{
            gridTemplateColumns: `repeat(${cols}, ${columnTrack})`,
            color: 'var(--text-secondary)',
            justifyContent: cellSize ? 'center' : undefined,
            opacity: 0.75,
          }}
        >
          {monthLabels.map((label, index) => (
            <span key={`${label}-${index}`} className="whitespace-nowrap">
              {label}
            </span>
          ))}
        </div>
      </div>

      <div className="flex gap-2 items-start">
        <div
          className="flex flex-col justify-between text-[9px] font-mono font-bold pt-0.5 select-none shrink-0 self-stretch"
          style={{ color: 'var(--text-secondary)', opacity: 0.55 }}
        >
          <span>Mon</span>
          <span>Wed</span>
          <span>Fri</span>
        </div>

        <div
          className="flex-1"
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${cols}, ${columnTrack})`,
            gridTemplateRows: 'repeat(7, auto)',
            gridAutoFlow: 'column',
            gap: '3px',
            justifyContent: cellSize ? 'center' : undefined,
          }}
        >
          {grid.flatMap((col, cIdx) =>
            col.map((cell, rIdx) => (
              <div
                key={`${cIdx}-${rIdx}`}
                className="contribution-cell rounded-[2px] relative cursor-pointer transition-transform duration-150 hover:scale-125 hover:z-50"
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
                    ? `${cell.commits} commits - ${cell.date}`
                    : `${cell.commits} commits`}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

interface Props {
  contributions: ContributionDay[] | null
  total: number | null
  initialYear: number
}

export default function ContributionGraph({ contributions, total, initialYear }: Props) {
  const desktopGrid = buildGrid(contributions, DESKTOP_COLS)
  const mobileGrid = buildGrid(contributions, MOBILE_COLS)
  const displayTotal = total ?? 0

  return (
    <div className="project-colorful-card about-glass-card relative w-full rounded-2xl overflow-visible p-6 md:p-8">
      {/* Colorful glow border (light mode only) */}
      <div className="project-glow-punch-wrapper z-0">
        <div className="project-glow-source project-static-layer" />
      </div>
      <div className="project-sharp-punch-wrapper z-0">
        <div className="project-sharp-source project-static-layer" />
      </div>

      {/* Header */}
      <div
        className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-5 pr-32 md:pr-0"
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
            <p className="text-[11px] font-mono font-bold tracking-wider mt-0.5" style={{ color: 'var(--text-secondary)' }}>
              {initialYear}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-5">
          <div>
            <span
              className="text-2xl font-black tabular-nums"
              style={{ color: 'var(--accent-from)' }}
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
            className="glass-accent-btn absolute right-0 top-0 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold md:static md:px-4 md:py-2 md:text-sm"
          >
            View Profile
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Grid — fills full card width, cells are perfect squares */}
      <div
        className="relative z-10 w-full"
      >
        <ContributionGrid
          grid={mobileGrid}
          cols={MOBILE_COLS}
          className="md:hidden w-full max-w-[420px] mx-auto"
          cellSize="clamp(13px, 3.8vw, 16px)"
          minMonthLabelGap={3}
        />
        <ContributionGrid grid={desktopGrid} cols={DESKTOP_COLS} className="hidden md:block" />
        <div className="hidden gap-2 items-start">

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
            {desktopGrid.flatMap((col, cIdx) =>
              col.map((cell, rIdx) => (
                <div
                  key={`${cIdx}-${rIdx}`}
                  className="contribution-cell rounded-[2px] relative cursor-pointer transition-transform duration-150 hover:scale-125 hover:z-50"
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
