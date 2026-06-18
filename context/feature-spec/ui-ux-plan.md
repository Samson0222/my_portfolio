System & Layout Role: Act as an expert UI/UX developer and designer specialized in the modern Apple aesthetic. Generate a premium, highly polished personal portfolio landing page with full responsiveness and a highly customized "Thematic" light/dark mode system. 

Global Theme & Interactive Backgrounds (Thematic Dual-Mode System):
Implement a thematic light/dark switch that changes the entire mood of the site. Use a premium sans-serif typography system with generous whitespace, high contrast hierarchy, and sleek tracking.
* ☀️ Light Mode ("Fresh Summer Water"): #EAF4F4 solid background. A `jquery.ripples` WebGL water simulation layer is mounted over it. Gradient texture generated programmatically in Canvas 2D: icy blue #d1ecee (top-left) → bright white #f4fcfc (center) → warm peach #fbd9b9 (bottom-right). An automated Bezier-path ambient animation continuously drops ripples (every 30ms, pausing 1–3s between paths) — runs on all viewports. Real mouse hover/click interaction is layered on top on desktop only. Primary Text: #15332D. Accents: #FF9533 to #FFCE54 gradient / Solid #C9AA81 (profile card title only — all other highlighted text uses `var(--accent-from)` = #FF9533).
* 🌙 Dark Mode ("Midnight Ocean & Fireflies"): #081326 background. A native Canvas 2D particle engine with three rendering layers: (1) shimming static starfield (1 star per 12000px²), (2) drifting firefly particles with organic flight physics and multi-stop radial gradient bloom (#E59400 / #FFE270 / #E7F1FF), (3) shooting stars with gradient tail fade. A soft gold radial aura follows the cursor on desktop, gently repelling nearby particles via cubic-curve force falloff. Primary Text: #E7F1FF. Accents: #E59400 to #FFE270 gradient / Solid #6C9EB3 (profile card title only — all other highlighted text uses `var(--accent-from)` = #E59400).
* Mobile Handling: Both background engines run on all viewport sizes. On mobile/touch: cursor interaction is disabled (dark mode never activates repulsion; light mode sets `interactive: false`). Ambient animations continue on all viewports.
* Global Contrast Rule: Any text-white element inside an active gradient element (gradient CTA buttons, active navbar pills) must have [text-shadow:0_2px_4px_rgba(0,0,0,0.6)] applied in both light and dark modes.

Component 1: Floating Responsive Navigation Bar (Sticky Top)
* Mounted in app/layout.tsx — persists across all pages without re-mounting on navigation.
* Create a centered, floating pill-shaped header with a glassmorphism effect (backdrop-filter: blur(16px), subtle border).
* Left: Gradient avatar pill, **clickable** — opens the Atmosphere Control Panel (`onOpenPanel()`). Links to `/` on mobile sheet.
* Center (Desktop Only, ≥768px): Text links: "Home", "About", "Projects", "Playground", "Contact". Active link determined by usePathname() from next/navigation.
* Active State: Gradient pill background, text-white, [text-shadow:0_2px_4px_rgba(0,0,0,0.6)]. Active item remains at opacity-100 permanently.
* Inactive State: opacity-60 by default. On hover: transition to opacity-100.
* Right: Theme toggle switch (Moon/Sun icon).
* Mobile Layout (<768px): Hide center links. Mobile pill container: w-[90vw] or w-full max-w-md, justify-between. Avatar stays absolute left; Theme Toggle + Hamburger stay absolute right. Hamburger triggers a sliding right-side sheet with focus trap and close-on-click-outside.

Component 2: Section 1 — The Hero Intro
* Layout (Desktop): Full-height (min-h-screen). Outer flex-col wrapper (max-w-6xl mx-auto): Status Pill centered at top (mb-12), then a two-column grid (grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-stretch) below. items-stretch keeps avatar card and text column the same height. Text column uses h-full flex flex-col justify-center.
* Layout (Tablet, stacked): Grid collapses to single column. Content centers via items-center text-center. At md: switches to items-start text-left.
* Layout (Mobile): Same single-column centered stack.
* Status Pill (Top Center):
    * Centered above the two-column grid via flex justify-center mb-12.
    * Text: "Available for new opportunities" with a pulsing green (#4ADE80) indicator dot.
    * Style: bg-[var(--surface)] backdrop-blur-[16px] border border-[var(--border)] rounded-full text-xs text-[var(--text-secondary)].
* Avatar Container — Developer ID Badge:
    * 3D Tilt: Parent wrapper style={{ perspective: 1200 }}. useMotionValue + useTransform + useSpring map mouse coords to rotateX (±4°) and rotateY (±10°). Resets to 0 on onMouseLeave. Disabled entirely if useReducedMotion returns true.
    * Card: motion.div, rounded-[2.5rem] p-6 max-w-[340px], bg-[var(--surface)] backdrop-blur-[20px] border border-[var(--border)]. box-shadow: `0 0 28px var(--card-active-glow), 0 4px 32px rgba(0,0,0,0.06), inset 0 1px 1px rgba(255,255,255,0.8)`. Dark mode adds a radial amber glow (rgba(255,197,45,0.12)) at top-left corner via an absolutely positioned overlay div.
    * Top Bar: Lock icon + "Secure Access" text in a rounded-full pill (bg-[var(--nav-bg)] backdrop-blur border inset-shadow) on the left. Activity icon in a matching pill on the right.
    * Portrait Area: Full-width aspect-square rounded-[2rem] box. bg-[rgba(255,255,255,0.2)] backdrop-blur border, with a white-to-transparent overlay for depth. User silhouette icon (lucide-react User, size 64, color var(--text-secondary)) centered; scales up 110% on hover. **Purely visual — no click interaction.** The Atmosphere Control Panel is opened via the Navbar avatar.
    * Identity: Name "Samson Lai" (text-[1.6rem] font-extrabold tracking-[0.15em] uppercase, var(--text-primary)). Title "AI Developer & Strategist" (text-[0.7rem] tracking-[0.2em] uppercase, var(--accent-secondary)) — profile card keeps its own accent color. A 2px gradient divider (accent-from → accent-to, fading at edges) sits below the title.
    * Social Icons: Three w-12 h-12 rounded-full glassmorphic buttons (bg-[var(--nav-bg)] backdrop-blur border inset-shadow). Links: GitHub, LinkedIn, Email. On hover: background fills to var(--surface-solid), lifts translateY(-4px), glows via var(--card-active-glow), icon color shifts to var(--accent-from). GitHub and LinkedIn use inline SVG (not lucide-react — those icons don't exist in v1.x). Mail uses lucide-react Mail. **Email href:** `https://mail.google.com/mail/?view=cm&to=samsonlai020222@gmail.com` (opens Gmail compose in new tab).
* Headline:
    * Size: text-5xl or text-6xl on desktop (refined down from previous 6xl/7xl).
    * Forced two-line break via <span className="block">:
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
    * Layout: flex flex-row always (never stacks vertically). Gap: gap-6 or gap-8 on desktop. justify-center when stacked on tablet/mobile.
    * Explicit responsive sizing: text-xs px-3 py-2 on mobile → sm:text-sm → md:text-base px-6 py-3 on desktop.
    * Primary ("View My Work"): Gradient background, text-white with text-shadow. On hover: scale(1.02), intensify gradient brightness, expand drop shadow glow. Transition: all 0.3s cubic-bezier(0.25, 1, 0.5, 1).
    * Secondary ("Read My Story →"): Glassy outline. On hover: scale(1.02), background fills with a soft, low-opacity wash of the primary accent color, text/border shift to full accent color.

Component 3: Section 2 — My Journey (Timeline)
* Layout (Desktop): Asymmetrical vertical timeline. The semi-transparent spine is positioned off-center to the left (~22% width mark). Dates sit on the left side of the spine, right-aligned towards the node. Glassmorphism content cards sit on the right side of the spine.
* Layout (Mobile): Shift the spine to the far-left edge. Dates move inside the content card, stacking cleanly above the Big Title.
* Nodes & Animation: Nodes use the primary accent color with a glowing drop-shadow. Scroll-triggered fade-up animations guarded with useReducedMotion.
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
* Navigation: Prev/Next circular glassmorphism buttons positioned at computed offsets from center. Dot indicator row below carousel. Clicking an inactive side card centers it (click-to-center). Navigating auto-unflips the active card.
* Interaction: 3D flip (rotateY) triggered onClick on the active card only. useReducedMotion guard: duration: 0 for both carousel and flip transitions.
* Aesthetics (Glassmorphism theme-aware): Card background is `var(--surface)` (semi-transparent) with `backdrop-filter: blur(16px)`. Text uses CSS variables: title `var(--text-primary)`, description `var(--text-secondary)`, accent `var(--accent-from)`. Border: `1px solid rgba(201,170,129,0.2)`.
    * Watercolor blobs: two blur-3xl radial gradient divs at opposing corners (warm amber + cool teal).
    * Inset border frame: 16px inset, 1px solid rgba(201,170,129,0.35), rounded-2xl.
    * Corner ornaments: SVG botanical line-art (CSS mask-image, gradient-filled) at top-left and bottom-right.
* Front Face: Centered layout. CSS mask-image gradient icon (SVG data URI) inside radial glow circle. Category label below (tracking-widest uppercase, `var(--text-primary)`). "Click to read more" italic cue (`var(--accent-from)`, opacity 0.75) at absolute bottom — only visible on active card.
* Back Face: Title → conditional Subtitle (`var(--accent-from)`) → decorative divider (`var(--accent-from)`) → Description. All vertically centered.
* Section Header: "My Awards & Recognition." (gradient on "Awards & Recognition"). Subtext: "Milestones in innovation, academic excellence, and competitive problem-solving."
* Card 1: Lightbulb | "Innovation & Enterprise" / "Finalist" | "Hilti ITC 2024"
* Card 2: HeartPulse | "Health & Technology" / "3rd Prize" | "Medical Grand Challenge"
* Card 3: GraduationCap | "Academic Excellence" / "First Class Honours" | "BSc Artificial Intelligence"
* Card 4: ShieldCheck | "Security & Resilience" / "RCCE Workshop" | (No Subtitle)

Component 5: Section 4 — Core Capabilities
* Layout (Desktop ≥ 1024px): Centered flex row (`lg:flex lg:flex-row lg:justify-center lg:gap-8 items-stretch`) at the lg: breakpoint. Each card: `w-[85vw] max-w-[360px] shrink-0` (no `h-full`) inside a StarBorder wrapper — `items-stretch` on the parent row equalises all card heights; `flex-1` on description pushes tags flush to the bottom. Dark mode ambient glow overlay (`hidden dark:block` radial-gradient at 30% 30%, rgba(255,197,45,0.12)) — same pattern as Hero ID Badge. No corner gradient blobs.
* Layout (Mobile + Tablet < 1024px): Section 4-style infinite carousel. `getOffset(i, active)` modulo normalization. Cards are `position: absolute`, centered, animated via Framer Motion `animate={{ x: offset * cardStep, scale, opacity, zIndex }}`. Active: scale 1 opacity 1. Adjacent ±1: scale 0.85 opacity 0.5. Beyond: opacity 0. Drag wrapper captures swipe (offset > 60px or velocity > 400px/s → navigate). Dot indicators below. Cards use `var(--surface)` glassmorphism + same dark mode ambient glow as desktop. `box-shadow: inset 0 1px 1px rgba(255,255,255,0.8)` always; active adds `0 0 28px var(--card-active-glow), 0 4px 32px rgba(0,0,0,0.06)`.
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
    * Tags: LangGraph • OpenRouter • Model Context Protocol (MCP) • LLM Integration
* Block 2 — Resilient Infrastructure (icon: Server):
    * Description: "Engineering highly scalable server-side environments, high-precision retrieval pipelines, and optimized database queries that keep data moving flawlessly behind the scenes. I focus on system reliability, utilizing structural checkpointing and asynchronous testing to guarantee that client-server communication remains lightning-fast, secure, and entirely fault-tolerant under heavy production loads."
    * Highlights: "highly scalable server-side environments", "entirely fault-tolerant"
    * Tags: Backend Architecture • RESTful APIs • Database Management • System Reliability
* Block 3 — Modern Engineering & Strategy (icon: Terminal):
    * Description: "Leveraging cutting-edge, AI-integrated development workflows to rapidly prototype, write precision code, and deploy intelligent features at scale. I blend this technical agility with a rigorous business analyst background, translating user feedback, process maps, and high-level strategy into actionable backend implementations that solve real-world problems."
    * Highlights: "AI-integrated development workflows", "rigorous business analyst background"
    * Tags: Cursor • Prompt Strategy • Workflow Automation • Technical Scoping

Component 6: Section 5 — The Footer (CTA)
* Layout (Desktop): Minimalist full-width footer, faint 1px top border. Brand section left, social icons center, copyright right.
* Layout (Mobile): Vertical stack. Social links centered in a row, copyright centered underneath.
* Aesthetics: Solid, formal typography (14px). Hovering over links transitions text to the primary accent color. Each icon has a tooltip on hover showing the link label.
* Social Links: GitHub (https://github.com/Samson0222), LinkedIn (https://www.linkedin.com/in/samson-lai-942a3b259), Email (`https://mail.google.com/mail/?view=cm&to=samsonlai020222@gmail.com`). Same Gmail compose URL used on both the footer email icon and the profile card email icon.
* Copyright: "© 2026 Samson Lai. All rights reserved." (dynamic year via new Date().getFullYear()).

Component 7: Atmosphere Control Panel
* Trigger: **Primary** — clicking the Navbar avatar (gradient pill, always visible). **Secondary** — "⚙ Configure Canopy" button in the Footer. Hero portrait is purely visual with no click handler. `panelOpen` state lives in `app/page.tsx`; single panel instance mounted there.
* Position & Animation: Fixed, centered viewport, z-50. Framer Motion AnimatePresence — entry `opacity: 0 → 1, scale: 0.96 → 1, y: 8 → 0` over 0.2s. Exit: reverse.
* Aesthetics: Glassmorphic panel (`background: var(--surface)`, `backdrop-filter: blur(24px)`, `border: 1px solid var(--border)`). No backdrop overlay — background effect remains visible through the glass. Box-shadow: dark mode `0 30px 60px rgba(0,0,0,0.6), 0 0 50px rgba(229,148,0,0.12)`; light mode `0 30px 60px rgba(0,0,0,0.12), 0 0 50px rgba(201,170,129,0.12)`.
* Header: Left — pulsing accent dot + mode badge label (`"Midnight Ocean"` / `"Fresh Summer"`) + title `"Configure Canopy"` (font-black). Right — close button (×, glassmorphic pill).
* Dark Mode Controls (firefly particle params):
    * Sliders: Firefly Density (1/10x steps), Repulsion Radius (px), Flight Velocity (4-step label), Firefly Body Size (4-step label), Glow Bloom Scale (1/10x steps), Flight Chaos / Wander (4-step label), Pulse Speed (1/10x steps), Background Stars Scale (1/10x steps).
    * Action Buttons: "Launch Shooting Star" (secondary glass), "Shockwave" (primary gradient) — triggers radial particle burst.
* Light Mode Controls (water ripple params):
    * Sliders: Drop Radius (px, default 15), Water Sensitivity / perturbance (1/100 steps, default 0.04), Chromatic Aberration (1/100 steps, default 0.03), Hollow Ring (%, default 0%), Valley Shadow (%, default 2%).
    * Colour Picker: Highlight Tint (hex, default #ffffff).
    * Action Button: "Splash!" — drops a large ripple at center.
* Slider Style: 4px track, custom thumb (14px circle, white, glow shadow, scale-125 on hover). Value displayed as accent-colored badge (text-[10px] font-bold). Scrollable slider list with custom thin scrollbar.
* Close: Outside click (fixed backdrop onPointerDown) or Escape key.
