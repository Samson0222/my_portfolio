# Progress Tracker

Update this file whenever the current phase, active feature, or implementation state changes.

## Current Phase

Phase 3.5 — Refinement & Corrections

## Current Goal

Section 2 (Hero) responsive scaling & button fix implemented. Awaiting approval before commit.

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
- **Section 2 — Hero (2026-05-25 responsive scaling & button fix):**
  - **Button vertical distortion fixed:** CTA wrapper uses `mt-auto` to push buttons to the bottom of the flex column without stretching them. Buttons dictate their own height via padding only.
  - **Proportional scaling:** ID Badge `max-w-sm lg:max-w-[300px] xl:max-w-[340px]`; padding `p-4 lg:p-5 xl:p-6`; User icon reduced to `size={48}` (was 64) at default, `xl:w-16 xl:h-16` on wide screens. Headline uses `text-4xl lg:text-5xl xl:text-6xl` fluid steps.
  - **Graceful stacking:** Layout changed to `flex-col lg:grid lg:grid-cols-2` — stacks vertically below `lg:` (1024px). Badge centers via `flex justify-center max-w-sm`. Text column centers with `items-center text-center lg:items-start lg:text-left`. Gap reduced to `gap-10` on desktop.
- **Section 2 — Hero (2026-05-25 ID Badge redesign):**
  - **Status bar spacing:** Added `mb-12` to status pill wrapper for breathing room above two-column row.
  - **Layout centering fixed:** Two-column row converted from `flex-row` to `grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12` with `mx-auto w-full` — content perfectly centered.
  - **Height sync:** Parent grid uses `items-stretch`; right text column uses `h-full flex flex-col justify-center` so headline/description/CTAs are vertically centered against the tall ID card.
  - **Developer ID Badge:** Replaced empty gradient box with full premium profile card. Card uses 2px border wrapper + theme-aware inner face (`backdrop-blur-20px`). Light mode: `rgba(242,248,248,0.6)` frosted glass, `border-black/8`. Dark mode: `rgba(26,43,76,0.45)` glass + `radial-gradient` ambient glow at 30%/30% in gold (`rgba(255,197,45,0.15)`).
  - **Top bar:** Lock icon + "SECURE ACCESS" pill badge (left) + Activity pulse icon (right), `font-mono tracking-widest opacity-70`.
  - **Portrait:** `aspect-square` recessed container with inset shadow; `<User size={64} opacity-20>` silhouette centered.
  - **Identity:** "SAMSON LAI" (`text-2xl tracking-[0.2em]`) + "AI DEVELOPER & STRATEGIST" (`text-[0.6rem] tracking-[0.2em]`) in `var(--accent-secondary)`.
  - **Gradient divider** (`linear-gradient` fading at edges) separates identity from socials.
  - **Social icons:** GitHub, LinkedIn, Mail as hollow `rounded-full p-3 border` buttons, `opacity-50` → `opacity-100` on hover.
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

- **Section 5 — Capabilities v2 (2026-05-25, refined pass #2 from `current-issue.md`):**
  - **StarBorder wrapper:** New `components/StarBorder.tsx` (React Bits pattern). Desktop cards wrapped in `<StarBorder color="var(--accent-from)" speed="8s" className="rounded-3xl ...">`. CSS in `globals.css`: `.star-border-container` (1px padding, overflow:hidden), `.border-gradient-top/bottom` (radial gradient radials animated alternate).
  - **Icons:** `lucide-react` icons inline with card titles — `<Network>` (Orchestration), `<Server>` (Infrastructure), `<Terminal>` (Strategy). `size={20} strokeWidth={1.5} color="var(--accent-from)"`. Shared `<CardContent />` component used in both desktop and mobile cards.
  - **Separators:** Two `<Separator />` divs (`h-px`, `color-mix(in srgb, var(--accent-secondary) 20%, transparent)`) between Header→Body and Body→Footer sections. `my-6` spacing.
  - **Highlight style changed:** `gradient-text` class removed from `renderDescription()`. Now uses `style={{ color: 'var(--accent-from)', fontWeight: 500 }}` — solid accent color is cleaner in long paragraphs.
  - **No hover/glare effects:** StarBorder animation is always-on (no hover trigger) to prevent future WebGL cursor conflicts. No Framer Motion in this component.
  - **Breakpoint raised to `lg:`:** Desktop flex row and mobile carousel split at 1024px.
  - **Bottom padding:** Section wrapper uses `py-24 pb-40` — luxurious whitespace before the footer.

- **Section 5 — Capabilities v5 (2026-05-25, conic sweep border + Section 4-style infinite carousel):**
  - **StarBorder rewritten — conic gradient sweep:** Replaced radial blob animation (`.border-gradient-bottom/top`) with a single `.border-gradient-spin` div using `conic-gradient(from var(--star-border-angle) at 50% 50%, transparent 35%, var(--star-color) 50%, transparent 65%)`. `@property --star-border-angle { syntax: '<angle>' }` enables smooth interpolation. Sweeping spotlight effect is visibly more dramatic than the radial blob approach. Speed changed from `8s` to `4s`.
  - **Gradient blobs added to cards:** Both desktop (StarBorder) and mobile cards now have two `blur-3xl` radial gradient blobs at opposing corners: top-right `var(--accent-from)` (20% opacity), bottom-left `var(--accent-to)` (15% opacity). Adds visible color depth without breaking the opaque surface or glassmorphism.
  - **Mobile carousel converted to Section 4 pattern:** Replaced Framer Motion drag-track approach with `getOffset(i, active)` modulo-based infinite carousel. Cards are `position: absolute` centered with `x: offset * cardStep`. Active: `scale:1 opacity:1`, adjacent ±1: `scale:0.85 opacity:0.5`, beyond: `opacity:0`. Spring-less `animate()` with `ease: [0.25, 1, 0.5, 1]` transition.
  - **Dot indicators added:** Same pill-style dots as Section 4 (`width: 20 active, 8 inactive`, gradient fill when active).
  - **`cardHeight` state added:** `Math.min(Math.max(window.innerHeight * 0.7, 420), 520)` — responsive height that works landscape and portrait. `cardStep = cardWidth + 28`.
  - **Swipe gesture:** Same Section 4 pattern — drag wrapper `position: absolute inset-0`, `dragConstraints: 0,0`, `onDragEnd` checks offset > 60px or velocity > 400px/s to navigate.

- **Section 5 — Capabilities v4 (2026-05-25, final StarBorder fix + carousel restore):**
  - **StarBorder bleed fully fixed:** `.inner-content` changed from `rgba(255,255,255,0.95)` to `var(--surface-solid)` (`#FFFFFF` light / `#1A2B4C` dark — fully opaque). Root cause: any semi-transparent background allows the animated gradient blobs (z-index: 0) to show through the card face. Only `var(--surface-solid)` guarantees the gradient is visible solely through the 1px `padding` gap on `.star-border-container`. Removed `backdrop-filter` (no effect on opaque backgrounds) and `.dark .inner-content` override rule.
  - **Framer Motion drag carousel restored:** CSS `snap-x` approach (v3) dropped — it did not reproduce the Section 4 active/adjacent scale-opacity effect. Restored `useMotionValue`, `useTransform`, `useReducedMotion`, `animate`, `PanInfo`. `MobileCard` uses continuous `useTransform` interpolation: scale `[0.9, 1, 0.9]`, opacity `[0.6, 1, 0.6]`. `onDragEnd` snaps via velocity projection + spring animation.
  - **Card sizing updated:** `cardWidth = Math.min(window.innerWidth * 0.85, 360)` (was `window.innerWidth * 0.75`). `CARD_GAP = 24` (gap-6, was 16). Matches CSS `w-[85vw] max-w-[360px] shrink-0`.
  - **Desktop layout:** `lg:flex lg:flex-row lg:justify-center lg:gap-8 items-stretch` (flex row, not CSS grid).
  - **Mobile cards retain glassmorphism:** `var(--surface)` + `backdrop-filter: blur(16px)` + `1px var(--border)` — genuine glassmorphism without StarBorder animation conflict.

- **Phase 4: WebGL Backgrounds (2026-05-28 — OGL implementation):**
  - **`ogl` installed** (`npm install ogl`) — minimal, high-performance WebGL library with built-in TypeScript types. No Three.js/R3F used for backgrounds (Canvas 2D for dark mode, OGL WebGL for light mode).
  - **`components/backgrounds/WaterRipples.tsx`** — OGL ping-pong double-buffered 2D wave simulation (512×512 FBO). GLSL update shader: Elias wave propagation + per-frame drop injection (max 8 drops). GLSL display shader: refraction displacement + diagonal gradient (`#d1ecee → #f4fcfc → #fbd9b9`) + specular sheen. Automated Bezier-path ambient trail (30 ms drop interval, 5% burst chance, 1–3 s pause between arcs). Window-level mouse/touch forwarding (canvas `pointer-events: none` — page content retains all interactions). Integrates with `BackgroundContext`: reads `lightConfig.current.perturbance` live each frame; registers `lightAPI.current.{ splash, updatePerturbance }` for AtmospherePanel.
  - **`components/backgrounds/LightRays.tsx`** — OGL procedural light rays shader overlay (`alpha: true` canvas). GLSL: dual `rayStrength()` functions with spread, falloff, pulsation, distortion, refraction, and saturation controls. Portfolio defaults: `raysOrigin='top-left'`, `raysColor='#FF9533'` (matches `--accent-from`), `raysSpeed=1.3`, `lightSpread=1.7`, `rayLength=1.0`. IntersectionObserver pauses WebGL when off-screen. Standalone (no BackgroundContext coupling).
  - **`components/backgrounds/LightBackground.tsx`** — Thin composition layer: `WaterRipples` (z-0) + `LightRays` wrapper (z-1, `opacity: 0.45`, `pointer-events: none`). Exactly mirrors the design guide's three-layer layout pattern.
  - **Background.tsx vs BackgroundContext.tsx — no duplication:** confirmed distinct roles. `Background.tsx` is the rendering switcher (DarkBackground vs LightBackground by theme). `BackgroundContext.tsx` is shared state (config refs + imperative API refs bridging engines ↔ AtmospherePanel). Both are necessary.
  - **Dark mode background unchanged:** `DarkBackground.tsx` (Canvas 2D three-layer engine) remains as implemented in Phase 4.
  - Production build: clean (0 errors, 0 warnings).

## In Progress

- None.

## Next Up

- Phase 5: Performance & mobile verification.
  - Confirm touch devices: `pointer: coarse` → water interaction fires via touch events; light rays `pointer-events: none`.
  - Verify DPR scaling on high-density displays for both Canvas 2D (dark) and OGL (light).

## Open Questions

- None currently.

## Architecture Decisions

- Multi-page routing (not SPA) confirmed: each page is a separate Next.js route under `app/`.
- Active nav state uses `usePathname()`, not `IntersectionObserver`.
- Journey desktop layout uses inline `gridTemplateColumns` style (not Tailwind arbitrary values) to achieve the 22/78 split cleanly.
- **Light mode background stack:** OGL-based (no CDN deps, no jQuery). WaterRipples owns the gradient + refraction physics; LightRays overlays warm procedural rays at 45% opacity.
- **No next/dynamic needed for OGL:** all WebGL code lives inside `useEffect` (client-only). OGL appends its canvas imperatively — no JSX `<Canvas>` tag that would require `ssr: false`.

## Session Notes

- All refinement.md sections 0–6 implemented in one session (2026-05-23).
- `color-mix()` used for secondary button hover background fill — supported in all modern browsers; no polyfill needed.
- OGL chosen over jquery.ripples (CDN) for reliability and npm bundle compatibility (2026-05-28).
