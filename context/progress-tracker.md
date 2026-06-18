# Progress Tracker

Update this file whenever the current phase, active feature, or implementation state changes.

## Current Phase

- Contact Page — Complete (Phases A + B)

## Current Goal

- None. Contact page shipped. Next likely task: Projects or Playground page.

## Completed

- **Contact Page — Phases A + B + Refinements**
  - `app/contact/page.tsx` — Server Component: dot-grid texture, top-right accent orb, bottom-left secondary orb, 3 pulsing dust particles, HUD status label (`Secure_Channel // Active`), gradient headline with Ethereal Halo filter (`drop-shadow` on accent-from/to), `text-sm whitespace-nowrap` subtitle (single-line desktop, matches About page size), `<SocialLinks />`, `<Footer />`.
  - `components/contact/SocialLinks.tsx` — `'use client'`: Framer Motion `staggerChildren` + `whileInView` entrance, `whileHover` lift, `useReducedMotion` guard. All 3 cards uniform glass style. Each card has an `ecosystem-icon-tile` (white/dark-navy bg) matching About page ecosystem cards: GitHub = `GithubIcon` from `@dev.icons/react` with dark-mode invert, LinkedIn = inline SVG with `fill="#0077B5"`, Email = `GoogleGmail` from `@dev.icons/react`. No sub-label handles. `ArrowUpRight` from lucide-react.
  - `tsc --noEmit` + `next build`: 0 errors, 0 warnings.

- **About Page — Phase A: Static Structure**
  - `app/about/page.tsx` — composes `BentoGrid` → `PhilosophySection` → `EcosystemSection` → `EtherealBlurBanner` → `Footer`.
  - `components/about/BentoGrid.tsx` — 12-col CSS grid shell assembling Cards 1–4.
  - `components/about/Card1Story.tsx` — glassmorphism card with gradient headline + two body paragraphs. Dark mode ambient glow blob.
  - `components/about/Card2Flip.tsx` — static front/back DOM structure with `perspective` wrapper. Front: avatar placeholder + flip hint. Back: macOS `.env` terminal with syntax-coloured lines. Flip logic is CSS `transform` state only (Framer Motion wired in Phase B).
  - `components/about/Card3Specialization.tsx` — two-column AI Orchestration / Backend Architecture layout with tag pills and internal desktop divider.
  - `components/about/Card4SmartStack.tsx` — static quote display with serif watermark and pagination dots (timer + AnimatePresence in Phase B).
  - `components/about/PhilosophySection.tsx` — 3-column grid (Shield / Globe / Network icons) with squircle icon containers and body copy (stagger animation in Phase B).
  - `components/about/EcosystemSection.tsx` — filter tab bar + auto-fill micro-card grid with gradient monogram logos (AnimatePresence layout in Phase B).
  - `components/about/EtherealBlurBanner.tsx` — blur blob container, gradient headline, pulsing dots.
  - `tsc --noEmit`: 0 errors, 0 warnings.

- **AtmospherePanel — trigger & slider expansion**
  - Trigger relocated: Navbar avatar (primary, always-visible) + Footer "⚙ Configure Canopy" button (secondary). Hero portrait is now purely visual — no interactive attributes.
  - `panelOpen` state lifted from `Hero.tsx` to `app/page.tsx`. `<Navbar>` and `<AtmospherePanel>` both mounted in `page.tsx`. `app/layout.tsx` no longer imports Navbar.
  - Light mode panel expanded from 2 sliders to 5 sliders + colour picker: Drop Radius, Water Sensitivity, Chromatic Aberration, Hollow Ring, Valley Shadow, Highlight Tint.
  - `changeLight` handler updated to switch-case across all 5 fields; `changeColor` handler added for hex picker.
  - `ColorRow` sub-component added (`<input type="color">`).
  - Default values updated: `dropRadius: 15`, `perturbance: 0.04`, `shadowIntensity: 0.02` (in both `LIGHT_INIT` and `DEFAULT_LIGHT_CONFIG`).
- **Light mode background — OGL custom WebGL water ripple**
  - Replaced `jquery.ripples` with a fully custom OGL-based ping-pong FBO water simulation in `components/backgrounds/WaterRipples.tsx`.
  - Ping-pong FBO at 512×512. UPDATE shader: wave equation propagation + damping + 8-drop injection per frame. DISPLAY shader: chromatic aberration, half-Lambert shading, specular highlight, ring/solid bump blend.
  - Gradient texture computed via `hexToRgb`: warm peach (`#FFC08A`) top-left, icy blue (`#A5E1E6`) bottom-right.
  - Fixed OGL `uDrops` uniform supply: key must be base name `'uDrops'`, value must be plain `Array` (not `Float32Array`) — OGL's `Program.use()` uses `Array.isArray()` as the upload guard.
  - All 13 parameters (damping, glossiness, perturbance, chromaticAberration, ringFactor, shadowIntensity, highlightColor, etc.) wired to `lightConfig` ref — live-updated by AtmospherePanel sliders each frame via `syncUniforms()`.
  - Ambient Bezier-path trail runs on all viewports. Desktop: mouse move + click add drops. Touch: mouse handlers excluded.
- **Phase 4 background visibility fix**
  - Root cause: `app/page.tsx` painted an opaque full-page `var(--background)` layer above the fixed `<Background />` canvas.
  - Fix: Removed the inline page background from the home root.
- **Phase 4: Interactive Backgrounds & Control Panel**
  - `components/backgrounds/BackgroundContext.tsx` — shared `DarkConfig`/`LightConfig` refs + `DarkEngineAPI`/`LightEngineAPI` refs + `BackgroundProvider` + `useBackground()` hook.
  - `components/backgrounds/DarkBackground.tsx` — Canvas 2D three-layer engine: shimming starfield (1/12000px²), organic firefly particles with cubic-curve cursor repulsion (desktop only, `mouse.active` gate), shooting stars.
  - `components/backgrounds/WaterRipples.tsx` — OGL WebGL custom ping-pong FBO water simulation (see above).
  - `components/backgrounds/Background.tsx` — Theme-aware switcher, mounted in `layout.tsx` as `fixed inset-0 z-0`.
  - `components/AtmospherePanel.tsx` — Glassmorphic `AnimatePresence` panel. Dark mode: 8 sliders + Launch Star + Shockwave. Light mode: 5 sliders + colour picker + Splash button.
  - `app/globals.css` — `.atmosphere-slider` + `.atmosphere-scroll` custom CSS classes.
  - `components/providers.tsx` — Wrapped with `BackgroundProvider`.
  - Production build: clean (0 errors, 0 warnings).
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

- Nothing actively in progress.

## Next Up

- Avatar image asset (currently using User icon placeholder).
- Remaining Phase 3.5 item: ref-based mouse-tracking glare on Capabilities cards.

## Open Questions

- Avatar image asset not yet provided — using a gradient placeholder for now.
- Section IDs are currently `#about / #projects / #playground / #contact`. Confirm these map correctly to Hero / Journey / Awards / Capabilities in the final design, or update the Navbar `NAV_LINKS` accordingly.

## Architecture Decisions

- **Tailwind v4** with `@variant dark` (class strategy) — no `tailwind.config.js` needed.
- **next-themes** sets `class="dark"` on `<html>`; Tailwind v4 dark variant is wired to pick this up.
- **No Three.js / R3F** — backgrounds use native Canvas 2D (dark mode) and jquery.ripples (light mode). No `next/dynamic` with `ssr: false` required for backgrounds.
- **Squircles** → standard `border-radius: 24px` (`rounded-3xl`) for structural stability over `clip-path`.
- **Background mounting** → `Background.tsx` is a `fixed inset-0 z-0` wrapper in `layout.tsx`, reads `resolvedTheme` from next-themes, renders the correct engine.
- **Cursor interaction** → Dark mode: `mouse.active` gate; never set true on touch events. Light mode: `interactive: true/false` prop to jquery.ripples. Both ambient animations run on all viewports.
- **Control Panel** → `panelOpen` state lives in `app/page.tsx`. Two triggers: Navbar avatar (always visible) + Footer "Configure Canopy" button. Hero portrait is purely visual. Panel mounted once in `page.tsx`; Navbar also moved to `page.tsx` to share the state.
- **Light mode background** → OGL custom WebGL ping-pong FBO simulation in `WaterRipples.tsx` (not jquery.ripples). All parameters live-mutable via `lightConfig` ref without React re-renders.

## Session Notes

- Repo: `c:/Coding/web-app/my-portfolio` — Next.js 16.2.6, React 19, Tailwind v4, Framer Motion 12, R3F 9, next-themes 0.4.6.
- Path alias `@/*` maps to project root.
- All component files live in `/components`. Use `'use client'` only at leaf-node level.
- CSS variable convention: define in `:root` / `.dark`, map to Tailwind via `@theme inline`.
