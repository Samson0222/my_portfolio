# Refinement Progress — About Me Page

## Status: In Progress (Refinement 13 applied)

---

## 15. About Page Layout & Hydration Fixes (Refinement 13)

### Change
Applied the latest Engineering Philosophy HUD Reticle design and fixed related About page layout/runtime warnings.

1. **Engineering Philosophy HUD Reticle**
   - Rebuilt `PhilosophySection` to follow the updated `context/demo.md` sample more closely.
   - Centered the section header and kept the title structure aligned with Technical Ecosystem (`text-glow` wrapper + `gradient-text text-glow` span).
   - Added a `max-w-5xl` reticle frame with `LOG_CONTAINER // SEC_01` label, glowing square markers, and gradient amber/gold corner bars.
   - Restored comfortable node-card rhythm: `p-6` content wrapper, single-line desktop header, active terminal label (`> Executing philosophy query...`), left body connector, and tighter active/inactive opacity states.

2. **Bento Grid width**
   - Narrowed the intro Bento Grid card wrapper to `max-w-5xl mx-auto` inside the normal `max-w-[1200px]` page section, so the visible cards align with the Engineering Philosophy reticle frame.

3. **Card 2 KLCC hydration mismatch**
   - Removed runtime `resolvedTheme` image selection from `Card2Flip`.
   - Rendered both fixed KLCC image layers instead: `/KLCC_light.png` with `dark:hidden`, and `/KLCC_dark.png` with `hidden dark:block`.
   - This keeps server/client markup stable and prevents the `src/srcSet` hydration mismatch.
   - Tuned the light-mode KLCC reveal for better image clarity, then replaced the broad readability scrim with small `.card2-env-chip` backplates behind the `.env` header, lines, and footer so the text is readable without making the skyline disappear.

4. **Ecosystem asset icon warning**
   - Added explicit `20px` width and height to local SVG asset icons (`RESTful APIs`, `Codex`) so Next/Image no longer warns about only one dimension being modified.

### Affected files
`PhilosophySection.tsx`, `BentoGrid.tsx`, `Card2Flip.tsx`, `EcosystemSection.tsx`, `app/globals.css`, `context/feature-spec/02-implementation-plan.md`, `context/refinement/02-refinement-progress-tracker.md`

---
## 14. Engineering Philosophy — Accordion Polish (Refinement 12) ✅

### Change
Four targeted fixes to `PhilosophySection` after visual review (screenshot `refinement3.png`).

1. **Section title gradient** — Changed `<h2 className="gradient-text text-glow ...">` to match EcosystemSection's nested structure: outer `<h2 text-glow>` with inner `<span className="gradient-text text-glow">`. Double glow now matches Technical Ecosystem exactly.

2. **Card `<h3>` title gradient** — Active card title now uses `gradient-text text-glow` on an inner `<span>`. Inactive title remains muted via `color: var(--text-secondary)`. The `<h3>` retains font-size transition independently.

3. **Card transparency** — Restored Refinement 5 standard: active `65%`, inactive `45%` (was `90%`/`50%`). Background sees through to the animated starfield at appropriate levels.

4. **Compactness** — Reduced header row padding from `p-6` → `p-4 md:p-5`, body padding from `px-6 pb-6` → `px-4 pb-4`, content indent from `pl-12` → `pl-8`, vertical line offset from `2.4rem` → `1.8rem`.

### Affected file
`PhilosophySection.tsx`

---

## 13. Engineering Philosophy — Active Protocol Accordion (Refinement 11) ✅

### Change
Replaced the 3-column static glassmorphism card grid in `PhilosophySection` with a single-column **Active Protocol Accordion** pattern.

- **Layout:** `flex flex-col gap-4` — single vertical stack, first item expanded by default (`activeIndex = 0`).
- **Per-item features:**
  - Giant watermark Lucide icon (`w-64 h-64`, `opacity: 0.04` active / `0.01` inactive, `scale-100/-rotate-12` vs `scale-95`).
  - Scanning line: remounted element per activation so animation always replays. Active: `animate-[scanAndRest_1.5s_ease-in-out_forwards]` with amber gradient + glow. Inactive: hover-only sweep via `group-hover:translate-y-[100px]`.
  - Header row: pulsing dot, icon, title on left; `[ TAG ]` chip + `// id` on right. Active/inactive states use distinct colors and sizes.
  - Expandable body: `grid-rows-[1fr]/grid-rows-[0fr]` CSS transition trick for smooth height animation without JS. Left vertical connector line from `var(--border)` gradient.
- **New `globals.css` keyframe:** `@keyframes scanAndRest` — sweeps a line from `top: 0%` to `top: 100%`, rebounds to settle at `top: 80%` with `opacity: 0.5`.
- **Section header:** replaced plain headline + subtext with a "Core Principles" pill label (amber pulse dot, `font-mono`) above the `gradient-text text-glow` headline. Subtext updated to `"…Select a node to view logs."`.
- **Theme adaptation:** All hardcoded Tailwind dark colors from the demo replaced with `var(--surface)`, `var(--border)`, `var(--accent-from)`, `var(--text-primary)`, `var(--text-secondary)` via `color-mix()` for both light and dark mode support.

### Affected files
`PhilosophySection.tsx`, `app/globals.css`

---

## 12. Deterministic Grid — Light-Mode Ambient Background (Refinement 10) ✅

### Change
Replaced the single large soft radial gradient glow (`color-mix(var(--accent-from) 12%, transparent)`) in the top-right corner of `Card1Story` with a theme-aware split:

- **Light mode:** Deterministic Grid — `radial-gradient(#94A3B8 1px, transparent 1px)` at `12px 12px` spacing, `opacity-50`. Masked strictly to the top-right corner via `radial-gradient(circle at 85% 15%, black 0%, transparent 60%)` using both `maskImage` and `WebkitMaskImage`. Hidden in dark mode with `dark:hidden`.
- **Dark mode:** Original amber ambient glow preserved — `radial-gradient(circle at 85% 15%, color-mix(var(--accent-from) 12%, transparent), transparent 50%)`. Hidden in light mode with `hidden dark:block`.

The SVG triangle node and full-card subtle dot grid are unchanged.

### Affected file
`Card1Story.tsx`

---

## 1. Font Glow Effect ✅

- Replaced inline `style={{ filter: 'drop-shadow(...)' }}` on all gradient-text headlines with the `text-glow` CSS class.
- Matches the "Engineer" / "Strategist" pattern from `Hero.tsx` exactly: `className="gradient-text text-glow"`.
- Affected files: `Card1Story.tsx`, `PhilosophySection.tsx`, `EcosystemSection.tsx`, `EtherealBlurBanner.tsx`.

---

## 2. Glassmorphism Effect ✅ → Revised in Refinement 4

- Added `WebkitBackdropFilter: 'blur(16px)'` to all About Me cards.
- Added dark mode ambient radial glow overlay to `PhilosophySection` cards and `Card1Story` (matching the Hero ID Badge pattern).
- **Revision (Refinement 4):** Removed elevated `boxShadow` from all cards — see item 6 below.
- Affected files: `Card1Story.tsx`, `Card2Flip.tsx`, `Card3Specialization.tsx`, `Card4SmartStack.tsx`, `PhilosophySection.tsx`, `EcosystemSection.tsx`, `EtherealBlurBanner.tsx`.

---

## 3. Technical Ecosystem — Filter Bar Mobile Fix ✅

- Replaced Tailwind `overflow-x-auto` with inline `style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}` for iOS momentum scroll.
- Removed `snap-x` / `snap-start` classes that were adding scroll resistance and preventing smooth swipe on mobile.
- Scrollbar still hidden via `[scrollbar-width:none] [-ms-overflow-style:none]`.

---

## 4. Micro-Card Refinements ✅

### Hover removed
- Removed `onMouseEnter` / `onMouseLeave` handlers — micro-cards are static display elements.

### Size reduced for 2-column mobile layout
- Grid: `minmax(220px, 1fr)` → `minmax(130px, 1fr)` — fits 2 columns on a 375 px screen.
- Card padding: `p-3` → `p-2`, gap: `gap-3` → `gap-2`.
- Title: `text-sm` → `text-xs`.
- Subtitle: `text-xs` → `text-[10px]`.
- Logo tile: `w-8 h-8` → `w-7 h-7`.
- Filter bar buttons: `text-sm px-4 py-2` → `text-xs px-3 py-1.5`.
- Container padding: `p-6 md:p-12` → `p-4 md:p-8`.

### Real tech icons ✅
- Installed `simple-icons` v16 — brand SVG paths + hex colors.
- Created `TechIcon` component: renders brand SVG (white) on brand-colored square tile.
- Mapped 16 available icons: Python, TypeScript, Node.js, FastAPI, Next.js, LangChain, PostgreSQL, MongoDB, Supabase, Docker, Git & GitHub, GCP, PyCharm, IntelliJ IDEA, Postman, Claude Code.
- Fallback to accent-gradient monogram for: Java, RESTful APIs, LangGraph, Model Context Protocol, Skills, Agentic Workflows, Harness Engineering, RAG Pipelines, VS Code, Codex.

---

## 5. Micro-Card Grid & Icon Fixes (Refinement 3) ✅

### Grid layout capped at 4 desktop / 2 mobile
- Replaced `auto-fill minmax(130px, 1fr)` with explicit `grid-cols-2 md:grid-cols-4`.
- Guarantees exactly 2 columns on mobile (≤768px) and exactly 4 on desktop — no layout ambiguity.

### Card sizes increased to match wider columns
- Icon tile: `w-7 h-7 rounded-lg` → `w-9 h-9 rounded-xl`, SVG: 14px → 18px.
- Card padding: `p-2 gap-2` → `p-3 gap-3`.
- Title: `text-xs` → `text-sm`.
- Subtitle: `text-[10px]` → `text-xs`.

### Two additional brand icons mapped
- `Java` → `siOpenjdk` (hex `#000000`) — OpenJDK is the authoritative Java brand icon in simple-icons v16; `siJava` does not exist.
- `LangGraph` → `siLanggraph` (hex `#7FC8FF`) — available in v16.
- Total mapped icons: 18. Remaining monogram fallbacks: RESTful APIs, Model Context Protocol, Skills, Agentic Workflows, Harness Engineering, RAG Pipelines, VS Code, Codex.

---

## 6. Card Glow Removal — Transparent Glassmorphism (Refinement 4) ✅

### Problem
All About Me cards had `boxShadow: '0 0 28px var(--card-active-glow), 0 4px 32px rgba(0,0,0,0.06), inset 0 1px 1px rgba(255,255,255,0.8)'` producing a visible amber glow ring around every card.

### Fix
Removed `boxShadow` entirely from all About Me components. Cards now use only the base glassmorphism pattern:
```
background: var(--surface)
backdropFilter: blur(16px)
WebkitBackdropFilter: blur(16px)
border: 1px solid var(--border)
```
This matches the Capabilities section desktop cards (no outer box-shadow), allowing the animated page background to show through clearly.

### Affected files
`Card1Story.tsx`, `Card2Flip.tsx`, `Card3Specialization.tsx`, `Card4SmartStack.tsx`, `PhilosophySection.tsx` (all 3 column cards), `EcosystemSection.tsx` (outer container), `EtherealBlurBanner.tsx`.

---

## 7. Card Transparency Match — Capabilities Style (Refinement 5) ✅

### Problem
After removing the amber glow (`boxShadow`), About Me cards still appeared more opaque/flat than the Capabilities section cards. The `--surface` variable at 74% opacity in dark mode (`rgba(26,43,76,0.74)`) was too heavy — the animated starfield background barely showed through. Additionally, the cards lacked the subtle glass top-edge highlight present on Capabilities `inner-content`.

### Fix
1. Replaced `background: 'var(--surface)'` with `background: 'color-mix(in srgb, var(--surface) 65%, transparent)'` on all main About Me cards — reduces effective opacity to ~48% in dark mode, letting the starfield breathe through.
2. EcosystemSection outer container + micro-cards use `55%` (slightly more transparent) to compensate for the double-layer nesting that would otherwise stack opacity.
3. Added `boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.18)'` to all cards — the subtle top-edge glass sheen that the Capabilities `inner-content` CSS class carries. This is an internal highlight, not an outer glow.

### CSS pattern used
`color-mix(in srgb, var(--surface) 65%, transparent)` — already present in the codebase (`Tag` component in `Capabilities.tsx` uses `80%`). No new CSS variables needed.

### Affected files
`Card1Story.tsx`, `Card2Flip.tsx`, `Card3Specialization.tsx`, `Card4SmartStack.tsx`, `PhilosophySection.tsx`, `EcosystemSection.tsx` (outer container + micro-cards), `EtherealBlurBanner.tsx`.

---

## 8. Devicons React Migration (Refinement 6) ✅

- Replaced `simple-icons` SVG path rendering with full-color components from `@dev.icons/react`.
- Added exact catalog icons for `Model Context Protocol` and `VS Code`; `Java` now uses the Java logo rather than the OpenJDK substitute.
- Standardized logo rendering on a light contrast tile so dark marks remain legible in both themes.
- Total mapped icons: 20. Remaining monogram fallbacks: RESTful APIs, Skills, Agentic Workflows, Harness Engineering, RAG Pipelines, Codex.

---

## 9. Theme-Aware Tiles & Custom SVGs (Refinement 7) ✅

- Icon tiles now use a white background in light mode and a deep navy background in dark mode.
- Added targeted dark-mode inversion for black-heavy Devicons that need it: LangGraph and GitHub. Next.js preserves its native black badge and white `N`.
- Replaced four remaining monograms with compact code-native SVG marks: RAG Pipelines, Skills, Agentic Workflows, and Harness Engineering.
- Replaced the RESTful APIs and Codex generated glyphs with the provided `rest-api-icon.svg` and `codex-color.svg` assets.
- All 26 ecosystem entries now render an icon.

---

## 10. Open Ecosystem Layout & Text Navigation (Refinement 8) ✅

- Removed the large glass container around the filter navigation and ecosystem grid.
- Kept the individual glass micro-cards floating directly on the animated page background.
- Centered the category navigation on desktop while preserving horizontal swipe scrolling on mobile.
- Replaced filled pill tabs with a quieter text-only pattern: muted inactive labels and an accent-colored active label with a slim glowing gradient underline.

---

## 11. Bento Grid HUD Redesign (Refinement 9) ✅

### Grid layout
- Changed column spans from 7/5 to **8/4** split across all 4 cards.
- Row 2 now places **Card4 (Quote, col-4)** on the left and **Card3 (Specialization, col-8)** on the right (previously reversed).
- Added `auto-rows-min` to the grid container.
- Mobile ordering: Avatar (1) → Story (2) → Specialization (3) → Quote (4).

### Card 1 — Story
- Added **"System_Architect // Bio"** HUD label with pulsing amber dot.
- Added **rotating triangular SVG node** (`animate-[spin_90s_linear_infinite]`, fixed amber/slate colors) in top-right corner. `opacity-20 md:opacity-60`, scales on group-hover.
- Ambient glow blob and dot grid background textures added.
- Body text restructured with a **left-border amber accent** (`border-left: 2px solid color-mix(accent-from 20%)`), amber node bullet, and bold key terms in `var(--text-primary)`.
- Content constrained to `w-full md:w-[85%]` to avoid SVG overlap.

### Card 2 — Avatar (replaces 3D flip)
- **Removed 3D flip entirely.** Replaced with an **opacity-dissolve reveal** pattern.
- Bottom layer: **KLCC skyline** — theme-aware (`/KLCC_dark.png` or `/KLCC_light.png` from `public/`, selected via `useTheme`). Images copied from `context/screenshots/` to `public/`.
- KLCC layer includes a `.env` IDE overlay using CSS variable colors (accent-from keys, text-primary values).
- Top layer: **Telemetry HUD overlay** (`color-mix(surface 90%, transparent)` + `backdrop-blur`).
  - 4 corner brackets at `inset-5` using `color-mix(accent-from 30%)`.
  - Telemetry data at `inset-8`: amber pulsing `SYS.ONLINE` badge (top-right), `COORD` + `STATE` lines (bottom-left).
  - Centered avatar with `animate-[spin_15s_linear_infinite]` orbiting SVG rings, name, and `"Hover/Tap to inspect"` hint.
- Desktop: dissolves on `md:group-hover:opacity-0`. Mobile: toggles via `isMobileRevealed` state.
- Card height: `h-[300px] md:h-full` (`minHeight: 300px`).

### Card 3 — Specialization (replaces two-column layout)
- **Removed two-column static layout.** Replaced with a **3-state interactive HUD**.
- Left sidebar (desktop) / horizontal tab row (mobile): 3 states — `Architecture`, `Orchestration`, `Harnessing`.
  - Each tab shows `SYS.STATE_01/02/03` + label. Active state: brackets `[ label ]`, bold, full opacity, amber accent indicator.
  - Desktop active indicator: `w-6 h-px` amber right-side line. Mobile: `50% h-[2px]` bottom underline.
  - State change triggers 150ms `isTransitioning` blur-out before swap.
- Right content panel: `▶ EXECUTING_MODULE...` pulsing label, headline, description with left amber border, flat square tag chips (no rounded-full).
- Sidebar background: `color-mix(nav-bg 60%, transparent)`. No outer header — card starts directly with the menu/content split.

### Card 4 — Smart Stack (System Insights)
- Fixed card height: `h-[350px]`.
- Added **"System_Insights"** pill label with amber pulse dot.
- Inner quote container locked to `height: 180px` to prevent layout shift.
- Quotes now include a `role` field (`Chief Scientist`, `Software Engineer`, `Polymath`).
- Quote display: `animate-in slide-in-from-right-4` CSS entry animation per quote change.
- Added **left amber gradient bar** as visual accent (`w-1 h-full` gradient + glow shadow).
- **Progress bar pagination** replaces simple dots:
  - Active: `w-16 h-1.5` track with `progressTravel` CSS animation (from `globals.css` keyframe).
  - Leading **glare dot** (white, `boxShadow: accent-from glow`) tracks the fill edge.
  - `animationPlayState: isHovered ? 'paused' : 'running'`.
- Corner accent marks animate on group-hover. Watermark `"` lifts + rotates on hover.
