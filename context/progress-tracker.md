# Progress Tracker

Update this file whenever the current phase, active feature, or implementation state changes.

## Current Phase

- Phase 3: Framer Motion & Micro-Interactions

## Current Goal

- Wrap UI elements in `motion.div`, add `scale(1.02)` hover states, implement scroll-triggered fade-ups, and gate all animations behind a `useReducedMotion` check.

## Completed

- Plan audit & gap analysis between UI/UX plan and implementation plan.
- Patched `01-updated-implementation-plan.md` with: Inter typography, continuous CSS ripple cursor (replacing bubbles), explicit mobile cursor disable, Bento grid blueprint, next-themes default.
- **Phase 2: Static Layout Construction (Mobile-First)**
  - `components/Hero.tsx` — asymmetric 2-col desktop / vertical stack mobile, status pill, gradient headline, CTAs, avatar placeholder card.
  - `components/Journey.tsx` — 3-node timeline; left-spine mobile stack, alternating centre-spine desktop layout.
  - `components/AwardsBento.tsx` — Bento 3-col grid desktop (col-span-2 / col-span-1 / col-span-1 row-span-2 / col-span-2), vertical flex-col mobile.
  - `components/Capabilities.tsx` — 6 skill cards; `snap-x mandatory` horizontal carousel mobile, 3-col grid desktop.
  - `components/Footer.tsx` — minimalist flex layout with brand, SVG social icons, copyright.
  - `app/page.tsx` — all sections wired up; production build clean (0 errors, 0 warnings).
- **Phase 1: Environment & Foundation**
  - `globals.css` — full dual-palette CSS variable system (`--background`, `--surface`, `--text-primary`, `--accent-from/to`, etc.), `@variant dark` for class-based dark mode (next-themes compatible), gradient utilities, `.no-scrollbar` helper.
  - `components/providers.tsx` — `'use client'` ThemeProvider (`attribute="class"`, `defaultTheme="system"`, `disableTransitionOnChange`).
  - `app/layout.tsx` — Inter font via `next/font/google`, `suppressHydrationWarning`, wrapped in Providers.
  - `components/Navbar.tsx` — Floating glassmorphism pill, hydration-safe theme toggle (Moon/Sun), `IntersectionObserver` active-section tracking, mobile hamburger with sliding right sheet (outside-click + Escape close, body scroll lock).
  - `app/page.tsx` — Cleared boilerplate, Navbar mounted, placeholder sections with IDs (`#about`, `#projects`, `#playground`, `#contact`).
  - Production build: clean (0 errors, 0 warnings).

## In Progress

- Phase 3: Framer Motion animations — scroll-triggered fade-ups, hover scale states, `useReducedMotion` gating.

## Next Up

- Phase 3: Framer Motion & Micro-Interactions (all components).
- Phase 4: WebGL Backgrounds (R3F particle system dark mode, water shader light mode, DOM ripple cursor).
- Phase 5: Performance optimisation & mobile Canvas kill-switch.

## Open Questions

- Avatar image asset not yet provided — using a gradient placeholder for now.
- Section IDs are currently `#about / #projects / #playground / #contact`. Confirm these map correctly to Hero / Journey / Awards / Capabilities in the final design, or update the Navbar `NAV_LINKS` accordingly.

## Architecture Decisions

- **Tailwind v4** with `@variant dark` (class strategy) — no `tailwind.config.js` needed.
- **next-themes** sets `class="dark"` on `<html>`; Tailwind v4 dark variant is wired to pick this up.
- **R3F Canvas** must be `next/dynamic` with `ssr: false` — to be enforced when WebGL phase begins.
- **Squircles** → standard `border-radius: 24px` (`rounded-3xl`) for structural stability over `clip-path`.
- **Cursor** → Light mode: continuous DOM-based CSS ripple (stateless, disabled on `pointer: coarse`). Dark mode: WebGL raycaster on R3F particle system.

## Session Notes

- Repo: `c:/Coding/web-app/my-portfolio` — Next.js 16.2.6, React 19, Tailwind v4, Framer Motion 12, R3F 9, next-themes 0.4.6.
- Path alias `@/*` maps to project root.
- All component files live in `/components`. Use `'use client'` only at leaf-node level.
- CSS variable convention: define in `:root` / `.dark`, map to Tailwind via `@theme inline`.
