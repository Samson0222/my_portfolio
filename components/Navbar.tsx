'use client'

import { useState, useEffect, useRef } from 'react'
import { useTheme } from 'next-themes'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Moon, Sun, Menu, X } from 'lucide-react'
import { useOpenPanel } from './PanelContext'

const NAV_LINKS = [
  { label: 'Home',       href: '/' },
  { label: 'About',      href: '/about' },
  { label: 'Projects',   href: '/projects' },
  // { label: 'Playground', href: '/playground' },
  { label: 'Contact',    href: '/contact' },
]

export function Navbar() {
  const openPanel = useOpenPanel()
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const sheetRef = useRef<HTMLDivElement>(null)
  const pathname = usePathname()

  useEffect(() => { setMounted(true) }, [])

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

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const toggleTheme = () => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href)

  // Separator — hidden on mobile, visible on desktop
  const separator = (
    <div
      className="hidden md:block h-5 w-px flex-shrink-0"
      style={{ background: 'var(--border)' }}
    />
  )

  return (
    <>
      {/* ── Floating pill header ─────────────────────────────────────────── */}
      <header className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
        <nav
          className="flex items-center gap-4 px-4 py-2 rounded-full pointer-events-auto
                     w-[90vw] max-w-md md:w-auto md:max-w-none"
          style={{
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            background: 'var(--nav-bg)',
            border: '1px solid var(--border)',
            boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
          }}
          aria-label="Primary navigation"
        >
          {/* Avatar — always visible; panel trigger is dev-only */}
          <button
            onClick={process.env.NODE_ENV === 'development' ? openPanel : undefined}
            aria-label={process.env.NODE_ENV === 'development' ? 'Open Atmosphere Control Panel' : undefined}
            className="flex-shrink-0 w-8 h-8 rounded-full overflow-hidden transition-all hover:scale-110 active:scale-95"
            style={{
              border: '1.5px solid var(--border)',
              cursor: process.env.NODE_ENV === 'development' ? 'pointer' : 'default',
            }}
          >
            <Image
              src="/navbar_avatar.png"
              alt="Samson Lai"
              width={32}
              height={32}
              className="w-full h-full object-cover object-center"
            />
          </button>

          {separator}

          {/* Desktop links — hidden on mobile */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(link => {
              const active = isActive(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200"
                  style={
                    active
                      ? {
                          background: `linear-gradient(to right, var(--accent-from), var(--accent-to))`,
                          color: '#fff',
                          textShadow: '0 2px 4px rgba(0,0,0,0.6)',
                          opacity: 1,
                        }
                      : {
                          color: 'var(--text-primary)',
                          opacity: 0.6,
                        }
                  }
                  onMouseEnter={e => {
                    if (!active) (e.currentTarget as HTMLElement).style.opacity = '1'
                  }}
                  onMouseLeave={e => {
                    if (!active) (e.currentTarget as HTMLElement).style.opacity = '0.6'
                  }}
                >
                  {link.label}
                </Link>
              )
            })}
          </div>

          {separator}

          {/* Mobile spacer — pushes right controls to the far right */}
          <div className="flex-1 md:hidden" />

          {/* Right controls — theme toggle + hamburger */}
          <div className="flex items-center gap-2">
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
          </div>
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
          {NAV_LINKS.map(link => {
            const active = isActive(link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 rounded-2xl text-base font-medium transition-all duration-200"
                style={
                  active
                    ? {
                        background: `linear-gradient(to right, var(--accent-from), var(--accent-to))`,
                        color: '#fff',
                        textShadow: '0 2px 4px rgba(0,0,0,0.6)',
                      }
                    : { color: 'var(--text-primary)' }
                }
                onMouseEnter={e => {
                  if (!active) (e.currentTarget as HTMLElement).style.background = 'var(--surface)'
                }}
                onMouseLeave={e => {
                  if (!active) (e.currentTarget as HTMLElement).style.background = 'transparent'
                }}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>
      </div>
    </>
  )
}
