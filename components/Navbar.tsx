'use client'

import { useState, useEffect, useRef } from 'react'
import { useTheme } from 'next-themes'
import { Moon, Sun, Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { label: 'About',      href: '#about' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Playground', href: '#playground' },
  { label: 'Contact',    href: '#contact' },
]

export function Navbar() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeHref, setActiveHref] = useState('')
  const sheetRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Close sheet on outside click or Escape
  useEffect(() => {
    if (!mobileOpen) return
    const onMouseDown = (e: MouseEvent) => {
      if (sheetRef.current && !sheetRef.current.contains(e.target as Node)) {
        setMobileOpen(false)
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    document.addEventListener('mousedown', onMouseDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onMouseDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileOpen])

  // Lock body scroll while sheet is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  // Track active section via IntersectionObserver
  useEffect(() => {
    const sectionIds = NAV_LINKS.map(l => l.href.slice(1))
    const observers: IntersectionObserver[] = []

    sectionIds.forEach(id => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveHref(`#${id}`) },
        { threshold: 0.4 }
      )
      obs.observe(el)
      observers.push(obs)
    })

    return () => observers.forEach(o => o.disconnect())
  }, [])

  const toggleTheme = () => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')

  return (
    <>
      {/* ── Floating pill header ─────────────────────────────────────────── */}
      <header className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
        <nav
          className="flex items-center gap-3 px-3 py-2 rounded-full pointer-events-auto"
          style={{
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            background: 'var(--nav-bg)',
            border: '1px solid var(--border)',
            boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
          }}
          aria-label="Primary navigation"
        >
          {/* Avatar / home link */}
          <a
            href="#"
            aria-label="Home"
            className="flex-shrink-0 w-8 h-8 rounded-full overflow-hidden"
            style={{ border: '1.5px solid var(--border)' }}
          >
            <div className="w-full h-full gradient-accent" />
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-0.5">
            {NAV_LINKS.map(link => {
              const isActive = activeHref === link.href
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setActiveHref(link.href)}
                  className="px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200"
                  style={
                    isActive
                      ? {
                          background: `linear-gradient(to right, var(--accent-from), var(--accent-to))`,
                          color: 'var(--active-text)',
                        }
                      : { color: 'var(--text-primary)' }
                  }
                >
                  {link.label}
                </a>
              )
            })}
          </div>

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="w-8 h-8 flex items-center justify-center rounded-full transition-colors"
            style={{ color: 'var(--text-primary)' }}
            onMouseEnter={e =>
              (e.currentTarget.style.background = 'var(--surface)')
            }
            onMouseLeave={e =>
              (e.currentTarget.style.background = 'transparent')
            }
          >
            {mounted ? (
              resolvedTheme === 'dark' ? (
                <Sun size={15} strokeWidth={2} />
              ) : (
                <Moon size={15} strokeWidth={2} />
              )
            ) : (
              <span className="w-4 h-4" />
            )}
          </button>

          {/* Hamburger — mobile only */}
          <button
            className="md:hidden w-8 h-8 flex items-center justify-center rounded-full transition-colors"
            style={{ color: 'var(--text-primary)' }}
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            onMouseEnter={e =>
              (e.currentTarget.style.background = 'var(--surface)')
            }
            onMouseLeave={e =>
              (e.currentTarget.style.background = 'transparent')
            }
          >
            <Menu size={15} strokeWidth={2} />
          </button>
        </nav>
      </header>

      {/* ── Mobile overlay ───────────────────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-[55] md:hidden transition-opacity duration-300"
        style={{
          background: 'rgba(0,0,0,0.45)',
          backdropFilter: 'blur(4px)',
          pointerEvents: mobileOpen ? 'auto' : 'none',
          opacity: mobileOpen ? 1 : 0,
        }}
      />

      {/* ── Mobile sliding sheet ─────────────────────────────────────────── */}
      <div
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className="fixed top-0 right-0 h-full w-72 z-[60] md:hidden flex flex-col"
        style={{
          background: 'var(--surface-solid)',
          borderLeft: '1px solid var(--border)',
          transform: mobileOpen ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 0.32s cubic-bezier(0.25, 1, 0.5, 1)',
        }}
      >
        {/* Sheet header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-4">
          <span className="text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>
            Navigation
          </span>
          <button
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
            className="w-8 h-8 flex items-center justify-center rounded-full transition-colors"
            style={{ color: 'var(--text-primary)' }}
            onMouseEnter={e =>
              (e.currentTarget.style.background = 'var(--surface)')
            }
            onMouseLeave={e =>
              (e.currentTarget.style.background = 'transparent')
            }
          >
            <X size={15} strokeWidth={2} />
          </button>
        </div>

        {/* Sheet links */}
        <nav className="flex flex-col gap-1 px-4">
          {NAV_LINKS.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => { setActiveHref(link.href); setMobileOpen(false) }}
              className="px-4 py-3 rounded-2xl text-base font-medium transition-colors"
              style={{ color: 'var(--text-primary)' }}
              onMouseEnter={e =>
                (e.currentTarget.style.background = 'var(--surface)')
              }
              onMouseLeave={e =>
                (e.currentTarget.style.background = 'transparent')
              }
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </>
  )
}
