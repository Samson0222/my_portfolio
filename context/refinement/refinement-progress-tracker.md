# Progress Tracker

Update this file whenever the current phase, active feature, or implementation state changes.

## Current Phase

Phase 3.5 — Refinement & Corrections

## Current Goal

Executing second-pass refinements from `02-refinement.md`. Sections 1–4 complete. Section 5 pending.

## Completed

- **Section 0 — Project Structure:** Created placeholder pages for `/about`, `/projects`, `/playground`, `/contact`. Each renders a centered "X Page Coming Soon" message respecting the theme.
- **Section 1 — Navbar:**
  - Added "Home" link; all 5 links use Next.js `<Link href="/">` routing (not anchor scrolling).
  - Replaced `IntersectionObserver` + `activeHref` state with `usePathname()` active detection.
  - Avatar changed from `<a href="#">` to a non-interactive `<div>`.
  - Added visible vertical separators (`1px solid var(--border)`) between avatar/links and links/toggle zones.
  - Desktop link gap increased to `gap-1`; outer nav gap increased to `gap-4`.
  - Mobile sheet updated to include "Home" and uses `<Link>` components.
- **Section 2 — Hero (2026-05-24 refinement pass):**
  - Status pill moved to absolute top-center above two-column row; text changed to "Available for new opportunities".
  - Avatar converted from `rounded-full` to `rounded-3xl` squircle; 3D tilt via `useMotionValue` + `useTransform` + `useSpring` (rotateX/rotateY), perspective wrapper on parent, guarded by `useReducedMotion`.
  - Headline forced into two `<span className="block">` lines; gradient applied to "Engineer" and "Strategist"; font reduced to `text-5xl lg:text-6xl`.
  - Description updated to new copy; four phrases highlighted with `var(--accent-secondary)` + `fontWeight: 500`.
  - CTAs always `flex-row`; explicit responsive sizing `text-xs px-3 py-2` → `md:text-base md:px-6 md:py-3`; `gap-4 md:gap-8`.
  - Content column uses `items-center text-center md:items-start md:text-left` for tablet/mobile centering.
- **Section 3 — Journey (2026-05-24 refinement pass):**
  - `NODES` reordered to reverse-chronological by end date: APU (Node 1), Hilti (Node 2), Foodport (Node 3).
  - APU date fixed from `[Insert Date]` to `Nov 2022 – Dec 2025`.
- **Section 4 — Awards Flip Cards (2026-05-24, v2 portrait redesign from current-issue.md):**
  - Cards redesigned as strict portrait format: `w-[280px] h-[380px]`, `rounded-3xl`.
  - Desktop layout changed from `grid-cols-2` to `flex flex-wrap justify-center gap-6 lg:gap-8` — cards never stretch horizontally.
  - Mobile: horizontal `snap-x snap-mandatory` carousel maintained; cards use their own fixed `w-[280px]` width.
  - Front face redesigned: centered `flex-col items-center justify-center` layout — large lucide icon (size 44) inside a glowing radial circle, category label below, "Click to flip" cue anchored `absolute bottom-4 right-4`.
  - Back face hierarchy: Big Title (top) → Subtitle in `var(--accent-secondary)` (conditional) → Description pushed to bottom via `mt-auto`.
  - Icons added per card: `Lightbulb`, `HeartPulse`, `GraduationCap`, `ShieldCheck` (from lucide-react).
  - Icon glow: `color-mix(in srgb, var(--accent-from) 12%, transparent)` background + `box-shadow` with same mix at 20%.
  - 3D flip mechanics, `useReducedMotion` opacity fallback, and glassmorphism unchanged.

## In Progress

- None.

## Next Up

- **Section 5 — Capabilities (`Capabilities.tsx`):** Expanded copy with `gradient-text` highlights, ref-based glare effect (no useState), Framer Motion `drag="x"` mobile carousel with `useTransform` scale/opacity interpolation.
- Phase 4: WebGL Backgrounds & Complex Logic (React Three Fiber)
  - Dark mode: THREE.Points particle system + WebGL raycaster cursor.
  - Light mode: GLSL water plane shader + DOM ripple cursor (disabled on mobile).

## Open Questions

- None currently.

## Architecture Decisions

- Multi-page routing (not SPA) confirmed: each page is a separate Next.js route under `app/`.
- Active nav state uses `usePathname()`, not `IntersectionObserver`.
- Journey desktop layout uses inline `gridTemplateColumns` style (not Tailwind arbitrary values) to achieve the 22/78 split cleanly.

## Session Notes

- All refinement.md sections 0–6 implemented in one session (2026-05-23).
- `color-mix()` used for secondary button hover background fill — supported in all modern browsers; no polyfill needed.
