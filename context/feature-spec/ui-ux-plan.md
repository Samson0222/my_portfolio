System & Layout Role: Act as an expert UI/UX developer and designer specialized in the modern Apple aesthetic. Generate a premium, highly polished personal portfolio landing page with full responsiveness and a highly customized "Thematic" light/dark mode system. 

Global Theme & Interactive Backgrounds (Thematic Dual-Mode System):
Implement a thematic light/dark switch that changes the entire mood of the site. Use a premium sans-serif typography system with generous whitespace, high contrast hierarchy, and sleek tracking.
* ☀️ Light Mode ("Fresh Summer Water"): #EAF4F4 solid background. A custom **OGL** (WebGL) two-layer stack: `WaterRipples.tsx` (ping-pong wave heightmap simulation via OGL, gradient background warm peach `#FFC08A` top-left → icy blue `#A5E1E6` bottom-right, with specular sheen and chromatic aberration) + `LightRays.tsx` (procedural warm orange rays `#F96A07` from top-left corner, 80% opacity overlay). Mouse click/move drops ripples at cursor position on desktop. Runs on all viewports. Primary Text: #15332D. Accents: #FF9533 to #FFCE54 gradient / Solid #C9AA81 (profile card title only — all other highlighted text uses `var(--accent-from)` = #FF9533).
* 🌙 Dark Mode ("Midnight Ocean & Fireflies"): #081326 background. A native Canvas 2D particle engine (`DarkBackground.tsx`) with three rendering layers: (1) shimming starfield (1 star per 12000px²), (2) drifting firefly particles with organic flight physics and multi-stop radial gradient bloom (`#E59400` / `#FFE270` / `#E7F1FF`), (3) shooting stars with gradient tail fade. A soft gold radial aura follows the cursor on desktop (via `mousemove`/`mouseleave` — no touch binding) and gently repels nearby particles via cubic-curve force falloff. All particle params (density, repulsion radius, flight velocity, body size, glow bloom, chaos, pulse speed, stars scale) are live-adjustable via the AtmospherePanel. Primary Text: #E7F1FF. Accents: #E59400 to #FFE270 gradient / Solid #6C9EB3 (profile card title only — all other highlighted text uses `var(--accent-from)` = #E59400).
* Mobile Handling: Both background engines run on all viewport sizes. On mobile/touch: cursor interaction is automatically absent (dark mode binds only `window.mousemove` + `document.mouseleave` — no touch events; light mode only handles `click` and `mousemove` for drops). Animations continue on all viewports.
* Global Contrast Rule: Any text-white element inside an active gradient element (gradient CTA buttons, active navbar pills) must have [text-shadow:0_2px_4px_rgba(0,0,0,0.6)] applied in both light and dark modes.

Component 1: Floating Responsive Navigation Bar (Sticky Top)
* Mounted in app/layout.tsx — persists across all pages without re-mounting on navigation.
* Create a centered, floating pill-shaped header with a glassmorphism effect (backdrop-filter: blur(16px), subtle border).
* Left: `<button>` with a `<div className="gradient-accent" />` fill — no image, just the gradient. Clicking opens the Atmosphere Control Panel via `useOpenPanel()` (from `PanelContext`). Panel state lives in `PanelProvider` wrapping `<Navbar>` and children in `app/layout.tsx` (not in `app/page.tsx`).
* Center (Desktop Only, ≥768px): Text links: "Home", "About", "Projects", "Contact". ("Playground" is defined in NAV_LINKS but commented out — not shown.) Active link determined by `usePathname()` from next/navigation.
* Active State: Gradient pill background, text-white, [text-shadow:0_2px_4px_rgba(0,0,0,0.6)]. Active item remains at opacity-100 permanently.
* Inactive State: opacity-60 by default. On hover: transition to opacity-100.
* Right: Theme toggle (Moon/Sun via `next-themes`) + Hamburger (mobile only).
* Mobile Layout (<768px): Avatar button stays left; Theme Toggle + Hamburger right. Hamburger triggers a `w-72` right-side sheet that slides in via CSS `translateX` (not Framer Motion). Focus trap via mousedown-outside + Escape key. Sheet shows full nav links; closes on link click.

Component 2: Section 1 — The Hero Intro
* Layout (Desktop): Full-height (`min-h-screen`) with `pt-24 pb-16`. Outer `flex flex-col` wrapper (max-w-6xl mx-auto): Status Pill centered at top (`mb-12`), then a two-column section below using `flex flex-col lg:grid lg:grid-cols-2 gap-8 lg:gap-10` — grid activates at `lg` (1024px), not `md`. Text column: `h-full flex flex-col justify-center`.
* Layout (Mobile/Tablet, stacked): Single-column. Content centered (`items-center text-center`). At `lg:` switches to `items-start text-left`.
* Status Pill (Top Center):
    * Centered above the two-column grid via flex justify-center mb-12.
    * Text: "Available for new opportunities" with a pulsing green (#4ADE80) indicator dot.
    * Style: bg-[var(--surface)] backdrop-blur-[16px] border border-[var(--border)] rounded-full text-xs text-[var(--text-secondary)].
* Avatar Container — Developer ID Badge:
    * 3D Tilt: Parent wrapper style={{ perspective: 1200 }}. useMotionValue + useTransform + useSpring map mouse coords to rotateX (±4°) and rotateY (±10°). Resets to 0 on onMouseLeave. Disabled entirely if useReducedMotion returns true.
    * Card: `motion.div` with `profile-colorful-card` CSS class (hole-punch gradient border, light-mode only). `rounded-[2.5rem]`, `p-4 lg:p-5 xl:p-6`, `max-w-sm lg:max-w-[300px] xl:max-w-[340px]`. `bg: var(--surface)`, `backdropFilter: blur(20px)`, `border: 1px solid var(--border)`. `boxShadow: 0 0 28px var(--card-active-glow), 0 4px 32px rgba(0,0,0,0.06), inset 0 1px 1px rgba(255,255,255,0.8)`. Dark mode adds a radial amber glow (rgba(255,197,45,0.12)) at top-left corner via an absolute overlay div.
    * Top Bar: `<Lock size={12}>` + "Secure Access" text in a rounded-full pill (var(--nav-bg), border, inset-shadow) on the left. `<Activity size={16}>` in a matching pill on the right.
    * Portrait Area: Full-width `aspect-square rounded-[2rem]` overflow-hidden box. `bg: rgba(255,255,255,0.2)`, `backdropFilter: blur(12px)`, `border: 1px solid var(--border)`. Contains `<Image src="/avatar.png" fill sizes="(max-width: 768px) 100vw, 340px" className="object-cover object-top group-hover:scale-105 transition-transform duration-500">`. **Purely visual — no click interaction.** The Atmosphere Control Panel is opened via the Navbar avatar.
    * Identity: Name "Samson Lai" (text-[1.6rem] font-extrabold tracking-[0.15em] uppercase, var(--text-primary)). Title "AI Developer & Strategist" (text-[0.7rem] tracking-[0.2em] uppercase, var(--accent-secondary)) — profile card uses its own `accent-secondary` color. A 2px gradient divider (accent-from → accent-to, fading at edges, `w-3/4 mt-6`) sits below the title.
    * Social Icons: Three `w-12 h-12 rounded-full` glassmorphic buttons (`var(--nav-bg)` bg, border, inset-shadow). Links: GitHub (`https://github.com/Samson0222`), LinkedIn (`https://linkedin.com/in/samsonlai0222`), Email (`https://mail.google.com/mail/?view=cm&to=samsonlai020222@gmail.com`). GitHub and LinkedIn use inline stroke SVGs. Mail uses `<Mail size={20} strokeWidth={1.5}>` from lucide-react. On hover: `background: var(--surface-solid)`, `transform: translateY(-4px)`, `boxShadow: 0 8px 16px var(--card-active-glow)`, `color: var(--accent-from)` — all applied via `onMouseEnter`/`onMouseLeave` inline handlers.
* Headline:
    * Size: `text-4xl lg:text-5xl xl:text-6xl` — responsive ramp.
    * Forced two-line break via `<span className="block">`:
        * Line 1: "Hi, I'm Samson."
        * Line 2: "Engineer by trade. Strategist by nature." — gradient-text applied to "Engineer" and "Strategist" individually.
* Description:
    * Size: text-sm or text-base with leading-relaxed.
    * Copy: "I am a recent AI graduate with First Class Honours who thrives on building complex systems beneath the surface. My focus lies in orchestrating intelligent multi-agent workflows and engineering highly resilient backend architectures. By blending advanced server-side automation with a sharp business analyst mindset, I translate ambitious strategic goals into secure, deterministic digital solutions."
    * Highlighted phrases (apply both var(--accent-from) color AND font-medium):
        * "First Class Honours"
        * "intelligent multi-agent workflows"
        * "resilient backend architectures"
        * "secure, deterministic digital solutions"
* CTAs (Button Hover Dynamics):
    * Layout: `flex flex-row gap-4 md:gap-6`. `justify-center lg:justify-start`. Never stacks vertically.
    * Sizing: `text-sm px-5 py-2.5 md:text-base md:px-6 md:py-3`. `rounded-full font-semibold`.
    * Primary ("View My Work" → `/projects`): Gradient background (`linear-gradient(to right, var(--accent-from), var(--accent-to))`), text-white with text-shadow. On hover: `filter: brightness(1.1)`, expanded box-shadow glow. `whileHover={{ scale: 1.02 }}`.
    * Secondary ("Read My Story →" → `/about`): `var(--surface)` glass, `border: 1px solid var(--border)`, `backdropFilter: blur(16px)`. On hover: background tints to `color-mix(in srgb, var(--accent-from) 12%, var(--surface))`, text + border shift to `var(--accent-from)`. `whileHover={{ scale: 1.02 }}`.

Component 3: Section 2 — My Journey (Timeline)
* Layout (Desktop): Asymmetrical vertical timeline via CSS grid (`gridTemplateColumns: '22% 78%'`). Spine is a `1px` absolute element at `left: 22%` using `var(--spine-color)` CSS variable. Dates in the left 22% column, right-aligned. Glassmorphism cards in the right 78% column.
* Layout (Mobile): Spine at `absolute left-0` (far-left edge). Dates move inside the card above the Big Title.
* Nodes & Animation: Desktop dot: `w-4 h-4 rounded-full` with `gradient(accent-from → accent-to)` fill, `border: 2px solid var(--background)`, and `boxShadow: 0 0 10px var(--accent-from), 0 0 20px var(--accent-from)`. Mobile dot: `w-3 h-3` (smaller). `whileInView: opacity 0→1, y 24→0` with `delay: i * 0.1s`. Guarded by useReducedMotion.
* Content & Typography Hierarchy: 
    * Headline: "The Path So Far." (Gradient on "The Path"). Subtext: "A brief look at my professional and academic foundation."
    * Big Title (Role/Degree): High-contrast, bold, text-xl.
    * Node Label: A pill-shaped container (subtle border/background). Inline-right of Big Title on Desktop; wraps below on Mobile.
    * Secondary Title (Organization): Colored using var(--accent-from).
    * Description: text-sm, var(--text-secondary). Highlighted keywords in var(--accent-from) with font-weight 500.
* Node 1 (Top — most recent end date):
    * Date: "Nov 2022 – Dec 2025"
    * Big Title: "BSc (Hons) Artificial Intelligence" | Label: "Academic Foundation"
    * Secondary Title: "Asia Pacific University (APU)"
    * Description: "Graduated with First Class Honours. Built a strong foundation in complex problem-solving, specializing in artificial intelligence and backend orchestration." (Highlight "First Class Honours").
* Node 2 (Middle):
    * Date: "Aug 2024 – Nov 2024"
    * Big Title: "Business Analyst" | Label: "Strategic Execution"
    * Secondary Title: "Hilti"
    * Description: "Configured technical enterprise platforms and automated core business operations. Translated user feedback and business needs into actionable development workflows, bridging the gap between strategy and technical execution." (Highlight "automated core business operations").
* Node 3 (Bottom):
    * Date: "Dec 2023 – Jun 2024"
    * Big Title: "Backend Developer" | Label: "Core Engineering"
    * Secondary Title: "Foodport"
    * Description: "Developed RESTful APIs to seamlessly connect user interfaces with backend infrastructure. Designed efficient data retrieval architectures to ensure system reliability and smooth client-server communication." (Highlight "RESTful APIs" and "efficient data retrieval").

Component 4: Section 3 — My Awards (Infinite 3D Carousel)
* Layout (All viewports): Infinite centered carousel. Active card: scale 1, opacity 1. Side cards (offset ±1): scale 0.85, opacity 0.5. Cards beyond offset ±1: opacity 0 (invisible). Card dimensions: w-[320px] h-[480px], rounded-3xl.
* Navigation: Prev/Next `w-12 h-12 rounded-full` glassmorphism buttons at `left-6` / `right-6` (desktop only — `hidden md:flex`). Dot indicator row below carousel. Clicking an inactive side card centers it (click-to-center). Navigating auto-unflips the active card. Mobile swipe: `drag={isMobile ? 'x' : false}` on a Framer Motion wrapper; threshold `>60px` or velocity `>400px/s`.
* Interaction: 3D flip (rotateY) triggered onClick on the active card only. useReducedMotion guard: duration: 0 for both carousel and flip transitions.
* Aesthetics (Glassmorphism theme-aware): Card background is `var(--surface)` (semi-transparent) with `backdrop-filter: blur(16px)`. Text uses CSS variables: title `var(--text-primary)`, description `var(--text-secondary)`, accent `var(--accent-from)`. Border: `1px solid rgba(201,170,129,0.2)`.
    * Watercolor blobs: two blur-3xl radial gradient divs at opposing corners (warm amber + cool teal).
    * Inset border frame: 16px inset, 1px solid rgba(201,170,129,0.35), rounded-2xl.
    * Corner ornaments: Custom SVG data URI (L-shaped lines + dot accents, not botanical) masked as `WebkitMaskImage`, filled via `linear-gradient(accent-from → accent-to)`, opacity 0.65. Top-left `rotate(0)`, bottom-right `rotate(180deg)`.
* Front Face: Centered layout. CSS `mask-image` gradient icon (custom inline SVG data URI — not lucide-react) inside `w-20 h-20 rounded-full` radial glow circle (`rgba(201,170,129,0.18)`). Category label below (`text-xs tracking-widest uppercase`, `var(--text-primary)`). "Click to read more" italic cue (`var(--accent-from)`, opacity 0.75) at `absolute bottom-8` — only visible on active card.
* Back Face: Title → conditional Subtitle (`var(--accent-from)`) → decorative divider (`var(--accent-from)`) → Description. All vertically centered.
* Section Header: "My Awards & Recognition." (gradient on "Awards & Recognition"). Subtext: "Milestones in innovation, academic excellence, and competitive problem-solving."
* Card 1: Lightbulb SVG | Label: "Innovation & Enterprise" | Back: "Finalist" / "Hilti ITC 2024" | Desc: "Developed an AI-powered HR system designed to strengthen enterprise talent acquisition capabilities."
* Card 2: HeartPulse SVG | Label: "Health & Technology" | Back: "3rd Prize" / "Medical Grand Challenge" | Desc: "Innovated at the intersection of healthcare and cutting-edge technology to tackle real-world medical challenges."
* Card 3: GraduationCap SVG | Label: "Academic Excellence" | Back: "First Class Honours" / "BSc Artificial Intelligence" | Desc: "Awarded Bachelor of Computer Science, graduating with highest distinction and a deep, formalized understanding of intelligent systems."
* Card 4: ShieldCheck SVG | Label: "Security & Resilience" | Back: "RCCE Workshop" / (no subtitle) | Desc: "Completed the 'Attack, Protect and How to Hack' cybersecurity workshop..."

Component 5: Section 4 — Core Capabilities
* Layout (Desktop ≥ 1024px): Centered flex row (`lg:flex lg:flex-row lg:justify-center lg:gap-8 items-stretch`) at the lg: breakpoint. Each card: `w-[85vw] max-w-[360px] shrink-0` (no `h-full`) inside a StarBorder wrapper — `items-stretch` on the parent row equalises all card heights; `flex-1` on description pushes tags flush to the bottom. Dark mode ambient glow overlay (`hidden dark:block` radial-gradient at 30% 30%, rgba(255,197,45,0.12)) — same pattern as Hero ID Badge. No corner gradient blobs.
* Layout (Mobile + Tablet < 1024px): `getOffset(i, active)` modulo normalization. Cards are `position: absolute`, centered, animated via Framer Motion `animate={{ x: offset * cardStep, scale, opacity, zIndex }}`. Active: scale 1 opacity 1. Adjacent ±1: scale 0.85 opacity 0.5. Beyond: opacity 0. `cardWidth = Math.min(window.innerWidth * 0.82, 340)`, `cardHeight = Math.min(Math.max(window.innerHeight * 0.6, 360), 440)` — computed dynamically on resize. `cardStep = cardWidth + 28`. Drag wrapper captures swipe (offset > 60px or velocity > 400px/s → navigate). Dot indicators below. Cards use `var(--surface)` glassmorphism + same dark mode ambient glow as desktop. `boxShadow: inset 0 1px 1px rgba(255,255,255,0.8)` always; active adds `0 0 28px var(--card-active-glow), 0 4px 32px rgba(0,0,0,0.06)`.
* Card Wrapper (Desktop): `<StarBorder as="div" color="var(--accent-from)" speed="4s" className="rounded-3xl w-[85vw] max-w-[360px] shrink-0">`. StarBorder uses a mask-based conic-gradient border: `.border-gradient-spin` (z-index 20) uses `padding: 1px; mask-composite: exclude` to clip the gradient to only the 1px outer ring — the card face is never covered. `.inner-content` uses `background: var(--surface); backdrop-filter: blur(16px); border-radius: inherit` — real glassmorphism. `.star-border-container` carries `box-shadow: 0 0 28px var(--card-active-glow), 0 4px 32px rgba(0,0,0,0.06)`. No hover effects — always-on to prevent future WebGL cursor conflicts.
* Card Internal Layout (three sections):
    * Header: flex flex-row items-center gap-3 — Icon (lucide-react, var(--accent-from)) + Title (text-lg font-bold, var(--text-primary)).
    * Gradient Separator: h-[2px] rounded-full, linear-gradient(90deg, transparent → accent-from → accent-to → transparent), opacity 0.5 — matches Hero ID Badge divider.
    * Body: Description text-sm leading-relaxed var(--text-secondary), flex-1.
    * Flat Separator: h-px, color-mix(in srgb, var(--accent-secondary) 20%, transparent), my-6.
    * Footer: Toolkit Tags (flush at bottom).
* Icons (inline with title): Block 1 → Network, Block 2 → Server, Block 3 → Terminal. All size={20} strokeWidth={1.5} color=var(--accent-from).
* Toolkit Tags: Frosted-glass pill buttons. On hover: text and border transition to var(--accent-from).
* Section Padding: py-24 pb-40 — luxurious whitespace before the footer.
* Content & Typography:
    * Headline: "Core Capabilities." (gradient on "Capabilities"). Subtext: "The methodologies and instruments I use to turn strategic ideas into functional reality."
    * Highlighted phrases: solid color `var(--accent-from)` + font-weight 500 (NOT gradient-text — too noisy in long paragraphs). Same color used for org names in Journey and accent labels in AwardsBento.
* Block 1 — Intelligent Orchestration (icon: Network):
    * Description: "Designing and deploying deterministic, multi-agent architectures that automate intricate workflows and decision-making processes. By shifting away from chaotic, unpredictable prompts and moving toward structured state machines, I build reliable server-side AI systems capable of executing complex, multi-step operations with strict operational guardrails and absolute consistency."
    * Highlights: "multi-agent architectures", "structured state machines"
    * Tags: LangChain • LangGraph • OpenRouter • MCP • LLM Integration
* Block 2 — Resilient Infrastructure (icon: Server):
    * Description: "Engineering highly scalable server-side environments, high-precision retrieval pipelines, and optimized database queries that keep data moving flawlessly behind the scenes. I focus on system reliability, utilizing structural checkpointing and asynchronous testing to guarantee that client-server communication remains lightning-fast, secure, and entirely fault-tolerant under heavy production loads."
    * Highlights: "highly scalable server-side environments", "entirely fault-tolerant"
    * Tags: Backend Architecture • RESTful APIs • Database Management • System Reliability
* Block 3 — Modern Engineering & Strategy (icon: Terminal):
    * Description: "Leveraging cutting-edge, AI-integrated development workflows to rapidly prototype, write precision code, and deploy intelligent features at scale. I blend this technical agility with a rigorous business analyst background, translating user feedback, process maps, and high-level strategy into actionable backend implementations that solve real-world problems."
    * Highlights: "AI-integrated development workflows", "rigorous business analyst background"
    * Tags: Claude Code • Prompt Strategy • Workflow Automation • Technical Scoping

Component 6: Section 5 — The Footer (CTA)
* Layout (Desktop): `flex flex-row` with `justify-between`. Brand section left (`hidden sm:flex` — hidden on mobile), social icons center, copyright right. `py-12`, `1px solid var(--border)` top.
* Layout (Mobile): Brand section hidden. Social links row centered; copyright centered underneath.
* Aesthetics: `text-sm` font. Icon buttons: `w-9 h-9 rounded-full`, border, `color: var(--text-secondary)`. On hover: `background: var(--surface)`, `color: var(--text-primary)`. Tooltip: absolute `glassmorphism` pill at `-top-8` on hover.
* Social Links: GitHub (`https://github.com/Samson0222`), LinkedIn (`https://www.linkedin.com/in/samson-lai-942a3b259`), Email (`https://mail.google.com/mail/?view=cm&to=samsonlai020222@gmail.com`). GitHub and LinkedIn use filled SVG paths. Email uses `<Mail size={15} strokeWidth={2}>` from lucide-react. Note: **No "Configure Canopy" button** — that trigger was removed from the footer.
* Copyright: `"© {new Date().getFullYear()} Samson Lai. All rights reserved."` (dynamic year).

Component 7: Atmosphere Control Panel
* Trigger: **Only** — clicking the Navbar avatar button. Hero portrait has no click handler. Footer has no "Configure Canopy" button. Panel state lives in `PanelProvider` (in `layout.tsx`), accessed via `useOpenPanel()` context hook. Single instance mounted in `PanelProvider` and shared across all pages.
* Position & Animation: `fixed inset-0 z-50`. Click backdrop (`absolute inset-0 onPointerDown`) closes panel. Framer Motion `AnimatePresence` — entry `opacity: 0→1, scale: 0.96→1, y: 8→0` over 0.2s ease. Exit: reverse.
* Aesthetics: `w-full max-w-md rounded-3xl p-6 sm:p-8`. Glassmorphic (`background: var(--surface)`, `backdropFilter: blur(24px)`, `border: 1px solid var(--border)`). No backdrop overlay. Box-shadow: dark `0 30px 60px rgba(0,0,0,0.6), 0 0 50px rgba(229,148,0,0.12)`; light `0 30px 60px rgba(0,0,0,0.12), 0 0 50px rgba(201,170,129,0.12)`.
* Header: Left — `animate-ping` accent dot + mode badge (`"Midnight Ocean"` / `"Fresh Summer"`, var(--accent-from)) + `"Configure Canopy"` (text-xl font-black, var(--text-primary)). Right — `w-9 h-9 rounded-xl` close button (×).
* Dark Mode Controls — grouped in `ControlGroup` sections with accent-colored separator labels:
    * "Firefly Field" group: Firefly Density (2–30, default 10, x/10 display), Repulsion Radius (50–380px, default 220), Flight Velocity (1–4, 4-step label: Slow & Calm / Normal / High Velocity / Cosmic Storm), Firefly Body Size (5–25, 4-step label: Microscopic / Medium / Large Embers / Volumetric Spores), Glow Bloom Scale (15–70, x/10 display), Flight Chaos (2–45, 4-step label: Linear Streams / Organic / Erratic Hover / Swarmer Chaos), Pulse Speed (2–30, x/10 display), Background Stars (5–30, x/10 display).
    * "Typography" group: Glow Blur (0–30px, sets `--text-glow-blur` CSS var), Glow Intensity (0–100%, sets `--text-glow-opacity` CSS var). Both modes share this group.
    * Action Buttons (2-column grid): "🌠 Launch Star" (secondary glass) + "💥 Shockwave" (primary gradient) — triggers radial particle burst outward from cursor position.
* Light Mode Controls — grouped:
    * "Water Ripple" group: Drop Radius (5–50px, default 15), Water Sensitivity (1–10, default 4, shown as v/100), Chromatic Aberration (0–10, default 3, shown as v/100), Hollow Ring (0–100%, default 0%), Valley Shadow (0–60%, default 2%), Highlight Tint (color picker, default #ffffff).
    * "Typography" group: same Glow Blur + Glow Intensity sliders as dark mode.
    * Action Button: "💧 Splash!" (full-width gradient) — calls `lightAPI.current?.splash()`.
* Slider Style: `atmosphere-slider` CSS class (custom 4px track, custom thumb). Value badge: accent-from tinted background, `text-[10px] font-bold`. Scrollable via `atmosphere-scroll` class. Max height `55vh`.
* Close: Outside click (`onPointerDown` on backdrop overlay) or Escape key.
