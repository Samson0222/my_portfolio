# Progress Tracker

Update this file whenever the current phase, active feature, or implementation state changes.

## Current Phase

Phase 3.5 — Refinement & Corrections

## Current Goal

All refinements from `refinement.md` sections 0–6 are complete. Ready for Phase 4 (WebGL).

## Completed

- **Section 0 — Project Structure:** Created placeholder pages for `/about`, `/projects`, `/playground`, `/contact`. Each renders a centered "X Page Coming Soon" message respecting the theme.
- **Section 1 — Navbar:**
  - Added "Home" link; all 5 links use Next.js `<Link href="/">` routing (not anchor scrolling).
  - Replaced `IntersectionObserver` + `activeHref` state with `usePathname()` active detection.
  - Avatar changed from `<a href="#">` to a non-interactive `<div>`.
  - Added visible vertical separators (`1px solid var(--border)`) between avatar/links and links/toggle zones.
  - Desktop link gap increased to `gap-1`; outer nav gap increased to `gap-4`.
  - Mobile sheet updated to include "Home" and uses `<Link>` components.
- **Section 2 — Hero:**
  - Column order swapped: avatar is `order-1` (left), text content is `order-2` (right) on desktop.
  - Avatar changed to `rounded-full` (circular) with multi-layered glowing rings (outer glow, mid ring, inner ring).
  - Status pill text changed to "AI Developer & Strategist"; `<Sparkles>` icon removed.
  - Headline changed to "Hi, I'm Samson. Engineer by trade. Strategist by nature." with gradient on "Engineer" and "Strategist".
  - Sub-headline updated to spec copy with "backend architectures" and "multi-agent workflows" highlighted in `var(--accent-secondary)`.
  - Secondary button label changed to "Read My Story →" (no icon component).
  - Both buttons use Framer Motion `whileHover={{ scale: 1.02 }}` with `cubic-bezier(0.25, 1, 0.5, 1)` transition.
  - Primary button hover: expanded drop-shadow + `brightness(1.1)`.
  - Secondary button hover: accent fill background, text/border shift to `var(--accent-from)`.
- **Section 3 — Journey:**
  - Header changed to "The Path So Far." with gradient on "The Path"; subtext added.
  - `NODES` array replaced with correct real data (Hilti, Foodport, APU).
  - New node shape: `date`, `bigTitle`, `label`, `org`, `description`, `highlights[]`. `side` field removed.
  - Each card has Big Title + label pill in a `flex-wrap` row; org colored in `var(--accent-secondary)`.
  - Highlight keywords in descriptions wrapped in `var(--accent-secondary)` spans.
  - Desktop: asymmetric CSS Grid (22% date column, 78% card column); spine at 22% boundary.
  - Mobile: dates render inside the card (full date string, not just year).
  - Node dots have glowing `box-shadow: 0 0 10px var(--accent-from), 0 0 20px var(--accent-from)`.
  - Scroll-triggered fade-up animations via Framer Motion `whileInView`, guarded with `useReducedMotion`.
- **Section 4 — Awards Bento:**
  - Header changed to "My Awards & Recognition." with gradient on "Awards & Recognition"; subtext added.
  - `CARDS` array replaced with correct real data (4 awards). All icons removed.
  - New card shape: `label`, `title`, `subtitle?`, `description`, `colSpan`. `icon`, `accent`, `rowSpan`, `body` removed.
  - All cards use identical glassmorphism base; no gradient-fill card.
  - `subtitle` line added between title and description, styled in `var(--accent-secondary)`.
  - Desktop grid: `gap-6` (was `gap-4`); `auto-rows` constraint removed; `md:row-span-2` removed.
  - Hover: `scale(1.02)` + theme-aware box-shadow glow via `useTheme()`.
- **Section 5 — Core Capabilities:**
  - Header changed to "Core Capabilities." with gradient on "Capabilities"; subtext added.
  - `SKILLS` array (6 items) replaced with `BLOCKS` (3 items). All icons removed.
  - New block shape: `title`, `description`, `highlight`, `tags[]`.
  - Highlight keywords in descriptions wrapped in `var(--accent-from)` (primary accent).
  - Desktop: `grid-cols-3 gap-6 items-stretch` — 3 cards, single row.
  - Mobile carousel: `w-[85vw] snap-center`; container has `scroll-pl-4`.
  - Toolkit tags: frosted-glass (`backdrop-filter: blur(12px)`), hover transitions `color` and `borderColor` to `var(--accent-from)`.
- **Section 6 — Footer:**
  - LinkedIn URL updated to `https://www.linkedin.com/in/samson-lai-942a3b259`.
  - Email href changed to Gmail compose URL (`https://mail.google.com/mail/?view=cm&to=...`).
  - Tooltips added to all 3 social icon buttons via `relative group` + absolutely positioned `<span>`.

## In Progress

- None.

## Next Up

- Phase 4: WebGL Backgrounds & Complex Logic (React Three Fiber)
  - Dark mode: THREE.Points particle system + WebGL raycaster cursor.
  - Light mode: GLSL water plane shader + DOM ripple cursor (disabled on mobile).

## Open Questions

- BSc graduation date for the APU node is currently `[Insert Date]` — needs to be filled in once confirmed.

## Architecture Decisions

- Multi-page routing (not SPA) confirmed: each page is a separate Next.js route under `app/`.
- Active nav state uses `usePathname()`, not `IntersectionObserver`.
- Journey desktop layout uses inline `gridTemplateColumns` style (not Tailwind arbitrary values) to achieve the 22/78 split cleanly.

## Session Notes

- All refinement.md sections 0–6 implemented in one session (2026-05-23).
- `color-mix()` used for secondary button hover background fill — supported in all modern browsers; no polyfill needed.
