# Progress Tracker

Update this file whenever the current phase, active feature, or implementation state changes.

## Current Phase

Phase 3.5 — Refinement & Corrections

## Current Goal

Executing second-pass refinements from `02-refinement.md`. Sections 1–4 complete. **Section 5 next.**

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
- **Section 4 — Awards Carousel (2026-05-25, v3 final — theme-aligned infinite carousel):**
  - **Full component rewrite** from portrait flip-card grid to infinite centered 3D carousel (`w-[320px] h-[480px]`, `rounded-3xl`).
  - **Infinite carousel mechanics:** `getOffset(i, active)` with modulo normalization; active card `scale: 1 opacity: 1`, adjacent `scale: 0.85 opacity: 0.5`, beyond ±1 invisible.
  - **Theme-aware glassmorphism:** Card faces use `var(--surface)` + `backdrop-filter: blur(16px)` — light mode `rgba(255,255,255,0.4)`, dark mode `rgba(26,43,76,0.5)`. Text uses `var(--text-primary)` and `var(--text-secondary)`.
  - **Thematic glow:** Active card `box-shadow: 0 0 28px var(--card-active-glow)`. New CSS variable `--card-active-glow` added to `:root` (`rgba(239,162,105,0.4)`) and `.dark` (`rgba(255,197,45,0.4)`).
  - **CSS mask-image gradient icons & ornaments:** Replaced raw lucide-react icon imports with SVG data URI strings (white strokes). `GradientMask` component applies `linear-gradient(--accent-from → --accent-to)` shaped by the mask — icons and corner ornaments dynamically inherit the theme gradient.
  - **Glare sweep removed:** Deleted `@keyframes award-glare-sweep` and `.award-glare` class from `globals.css`.
  - **Scrollbar fixed:** Carousel wrapper uses `className="relative w-full overflow-hidden"` — no horizontal scrollbar ever appears.
  - **Desktop nav buttons:** Glassmorphism `hidden md:flex` absolute buttons at `left-6`/`right-6` with `var(--surface)` + `backdrop-filter: blur(12px)` + `var(--border)`.
  - **Mobile swipe:** Framer Motion `drag="x"` on the card track with `dragElastic={0.2}`, `dragMomentum={false}`, `onDragEnd` velocity/offset threshold navigation. `isDraggingRef` prevents accidental flip on swipe end.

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
