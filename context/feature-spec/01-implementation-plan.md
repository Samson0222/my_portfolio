# Personal Portfolio - Implementation Plan

## 1. Project Overview
A premium personal portfolio for an AI Developer & Strategist. Features a "Thematic Dual-Mode System" (Light/Dark) with interactive WebGL backgrounds, Apple-style UI components, and strict mobile responsiveness.

The portfolio is a **multi-page website** with 5 pages: Home, About, Projects, Playground, and Contact. The current implementation focus is the **Home page**. All other pages are placeholder "Coming Soon" pages until later phases.

## 2. Project Structure

```
app/
  layout.tsx              ← Global layout: Navbar, ThemeProvider, fonts
  page.tsx                ← Home page (all homepage sections)
  about/page.tsx          ← "About Page Coming Soon" placeholder
  projects/page.tsx       ← "Projects Page Coming Soon" placeholder
  playground/page.tsx     ← "Playground Page Coming Soon" placeholder
  contact/page.tsx        ← "Contact Page Coming Soon" placeholder

components/
  Navbar.tsx              ← Global navigation bar (mounted in layout.tsx)
  Hero.tsx                ← Home: hero section
  Journey.tsx             ← Home: timeline/journey section
  AwardsBento.tsx         ← Home: awards flip cards (renamed from bento grid)
  Capabilities.tsx        ← Home: capabilities carousel
  Footer.tsx              ← Global footer
  providers.tsx           ← ThemeProvider wrapper
```

## 3. Tech Stack & Optimization
* **Framework:** Next.js (App Router, React)
* **Styling:** Tailwind CSS (Note: Stick to standard `border-radius: 24px` for structural stability over complex clip-path squircles).
* **Animations:** Framer Motion (Must respect `prefers-reduced-motion` for accessibility).
* **3D / WebGL:** Three.js + React Three Fiber. **CRITICAL:** All components containing R3F `<Canvas>` must be imported using `next/dynamic` with `ssr: false` to prevent hydration errors and optimize initial bundle size.
* **Theme Management:** `next-themes` (Default to `system`, enable `disableTransitionOnChange` to prevent load flashing).
* **Typography:** Use `next/font/google` configuring **Inter** as the primary global sans-serif font for maximum legibility and the premium Apple aesthetic.
* **Icons:** `lucide-react`

## 4. Thematic Design System

### ☀️ Light Mode: "Fresh Summer Water & Citrus"
* **Background:** `#EAF4F4`.
* **3D Canvas:** Custom GLSL ShaderMaterial on a plane geometry to simulate undulating water (requires vertex displacement).
* **Cursor:** DOM-based overlay. A continuous, subtle, low-opacity CSS ripple that trails the cursor, reinforcing the water metaphor. CRITICAL: Must be explicitly disabled on mobile/touch devices (e.g., using `@media (pointer: coarse)` or screen size `<768px`).
* **Surface/Cards:** `#FFFFFF` (40% opacity, glassmorphism blur).
* **Primary Text:** `#15332D`. Accents: Gradient `#E37A2C` to `#FEB45E` / Solid `#C9AA81`.

### 🌙 Dark Mode: "Midnight Ocean & Fireflies"
* **Background:** `#081326`.
* **3D Canvas:** Particle system (`THREE.Points`).
* **Cursor:** WebGL-integrated. Acts as a light source/raycaster that gently repels nearby particles.
* **Surface/Cards:** `#1A2B4C` (glassmorphism blur).
* **Primary Text:** `#E7F1FF`. Accents: Gradient `#E59400` to `#FFE270` / Solid `#6C9EB3`.

### Global Contrast Rule
* Any `text-white` element sitting inside an active gradient element (gradient CTA buttons, active navbar pills) must include `[text-shadow:0_2px_4px_rgba(0,0,0,0.6)]` in **both** light and dark modes for guaranteed readability.

---

## 5. Hero Section Spec

### Layout
* **Desktop:** Full-height (`min-h-screen`). A `flex-col` outer wrapper (`max-w-6xl mx-auto`) with the Status Pill centered at the top (`mb-12`), then a two-column grid below (`grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-stretch mx-auto w-full`).
* **Tablet / Mobile:** Grid collapses to single column. All content centers via `items-center text-center`. Text column switches to `md:items-start md:text-left` at ≥768px.
* **Height sync:** `items-stretch` on the grid row + `h-full flex flex-col justify-center` on the text column keeps both columns the same height.

### Status Pill
* Centered above the two-column grid via `flex justify-center mb-12`.
* Text: `"Available for new opportunities"` with a pulsing green (`#4ADE80`) indicator dot.
* Style: `bg-[var(--surface)] border border-[var(--border)] backdrop-blur-[16px] rounded-full text-xs font-medium text-[var(--text-secondary)]`.

### Avatar Container — Developer ID Badge
* **3D Tilt:** Parent wrapper `style={{ perspective: 1200 }}`. `useMotionValue` + `useTransform` + `useSpring` map mouse coords to `rotateX` (±4°) and `rotateY` (±10°). Resets to 0 on `onMouseLeave`. Fully disabled when `useReducedMotion` returns true.
* **Card base:** `motion.div` with `rounded-[2.5rem] p-6 flex flex-col items-center max-w-[340px]`. Style: `bg-[var(--surface)] backdrop-blur-[20px] border border-[var(--border)] box-shadow: 0 0 28px var(--card-active-glow), 0 4px 32px rgba(0,0,0,0.06), inset 0 1px 1px rgba(255,255,255,0.8)`.
* **Dark mode ambient glow:** Absolutely positioned `div` (`hidden dark:block pointer-events-none`) with `radial-gradient(circle at 30% 30%, rgba(255,197,45,0.12), transparent 65%)`.
* **Top Bar:** `flex justify-between items-center mb-6`.
  * Left: pill (`rounded-full bg-[var(--nav-bg)] backdrop-blur-md border border-[var(--border)] inset-shadow`) containing `<Lock size={12} />` + `"Secure Access"` (`text-[10px] font-bold tracking-widest uppercase`).
  * Right: `<Activity size={16} />` in a matching rounded-full pill.
* **Portrait:** `w-full aspect-square rounded-[2rem] mb-8`. Style: `bg-[rgba(255,255,255,0.2)] backdrop-blur-[12px] border border-[var(--border)] inset shadow`. Contains a `bg-gradient-to-br from-white/40 to-transparent mix-blend-overlay` overlay + `<User size={64} strokeWidth={1.5} color="var(--text-secondary)">` centered. User icon scales to 110% on hover (`group-hover:scale-110`).
* **Identity block:** `text-center mb-8`.
  * Name: `text-[1.6rem] font-extrabold tracking-[0.15em] uppercase` in `var(--text-primary)`.
  * Title: `text-[0.7rem] font-bold tracking-[0.2em] uppercase` in `var(--accent-secondary)`.
  * Gradient divider: `w-3/4 h-[2px] rounded-full mx-auto mt-6 opacity-60` with `linear-gradient(90deg, transparent, var(--accent-from), var(--accent-to), transparent)`.
* **Social Icons:** Three `w-12 h-12 rounded-full` buttons in `flex justify-center gap-4`. Style: `bg-[var(--nav-bg)] backdrop-blur-lg border border-[var(--border)] inset-shadow`. On hover: `background → var(--surface-solid)`, `translateY(-4px)`, `box-shadow: 0 8px 16px var(--card-active-glow)`, `color → var(--accent-from)`. Icons: GitHub SVG inline, LinkedIn SVG inline, `<Mail size={20} strokeWidth={1.5} />` (lucide-react). Note: `Github` and `Linkedin` do not exist in lucide-react v1.x — use inline SVG paths.

### Headline
* Font size: `text-5xl` or `text-6xl` on desktop (stepped down from previous 6xl/7xl).
* Forced two-line break using `<span className="block">`:
  * Line 1: `"Hi, I'm Samson."`
  * Line 2: `"Engineer by trade. Strategist by nature."` — primary gradient applied to `"Engineer"` and `"Strategist"` individually via `<span className="gradient-text">`.

### Description
* Font size: `text-sm` or `text-base` with generous `leading-relaxed`.
* Copy: `"I am a recent AI graduate with First Class Honours who thrives on building complex systems beneath the surface. My focus lies in orchestrating intelligent multi-agent workflows and engineering highly resilient backend architectures. By blending advanced server-side automation with a sharp business analyst mindset, I translate ambitious strategic goals into secure, deterministic digital solutions."`
* Highlighted phrases — apply **both** `style={{ color: 'var(--accent-secondary)' }}` and `font-medium`:
  * `"First Class Honours"`
  * `"intelligent multi-agent workflows"`
  * `"resilient backend architectures"`
  * `"secure, deterministic digital solutions"`

### CTA Buttons
* Layout: `flex flex-row` (always side-by-side, never stacking vertically).
* Desktop gap: `gap-6` or `gap-8`.
* Explicit responsive sizing to prevent mobile overflow:
  * Mobile: `text-xs px-3 py-2`
  * `sm:text-sm`
  * `md:text-base px-6 py-3`
* When stacked vertically (tablet/mobile), the button row uses `justify-center`.

---

## 6. Journey / Timeline Section Spec

### Layout (Desktop)
- Two-column asymmetric CSS Grid inside the section container.
- **Column 1 (left, ~22% width):** Date string, `text-right`, vertically aligned to the node dot.
- **Column 2 (right, ~78% width):** Glassmorphism content cards, stacked vertically.
- The timeline spine is a `1px` vertical line positioned at the column boundary (or absolutely at the ~22% mark), styled with `var(--spine-color)` (semi-transparent).
- Node dots sit on the spine at the column boundary, centered on the card's title row.

### Layout (Mobile)
- Spine moves to the far-left edge of the section (absolute left rail).
- Dates move inside the content card, displayed at the top of the card above the Big Title.
- Cards are full-width, stacked vertically with left padding to clear the spine.

### Card Typography Hierarchy
1. **Date** — shown in left column (desktop) or top of card (mobile). `text-sm`, `var(--text-secondary)`.
2. **Big Title** (role/degree name) — `text-xl`, bold, `var(--text-primary)`.
3. **Node Label** — pill-shaped tag (`rounded-full`, subtle border + `var(--surface)` background, `text-xs`). Inline-right of Big Title on desktop; wraps below on mobile via `flex-wrap`.
4. **Organization** — `text-sm`, colored with `var(--accent-secondary)`.
5. **Description** — `text-sm`, `var(--text-secondary)`. Highlighted keywords wrapped in `<span style={{ color: 'var(--accent-secondary)' }}>`.

### Node Dots
- Circle with gradient fill (`var(--accent-from)` → `var(--accent-to)`).
- Glowing drop-shadow: `box-shadow: 0 0 10px var(--accent-from), 0 0 20px var(--accent-from)`.

### Section Header
- Headline: `"The Path So Far."` — gradient applied to `"The Path"` only.
- Subtext: `"A brief look at my professional and academic foundation."`

### Node Data (Reverse Chronological by End Date)
```ts
const NODES = [
  {
    date: 'Nov 2022 – Dec 2025',
    bigTitle: 'BSc (Hons) Artificial Intelligence',
    label: 'Academic Foundation',
    org: 'Asia Pacific University (APU)',
    description: 'Graduated with First Class Honours. Built a strong foundation in complex problem-solving, specializing in artificial intelligence and backend orchestration.',
    highlights: ['First Class Honours'],
  },
  {
    date: 'Aug 2024 – Nov 2024',
    bigTitle: 'Business Analyst',
    label: 'Strategic Execution',
    org: 'Hilti',
    description: 'Configured technical enterprise platforms and automated core business operations. Translated user feedback and business needs into actionable development workflows, bridging the gap between strategy and technical execution.',
    highlights: ['automated core business operations'],
  },
  {
    date: 'Dec 2023 – Jun 2024',
    bigTitle: 'Backend Developer',
    label: 'Core Engineering',
    org: 'Foodport',
    description: 'Developed RESTful APIs to seamlessly connect user interfaces with backend infrastructure. Designed efficient data retrieval architectures to ensure system reliability and smooth client-server communication.',
    highlights: ['RESTful APIs', 'efficient data retrieval'],
  },
]
```

### Animations
- Each card: `<motion.div>` with `initial={{ opacity: 0, y: 24 }}`, `whileInView={{ opacity: 1, y: 0 }}`, `viewport={{ once: true }}`, staggered `transition={{ delay: index * 0.1 }}`.
- Guarded with `useReducedMotion`.

---

## 7. Awards Section Spec (Infinite 3D Carousel)

> Replaces all previous grid/portrait-card layouts.

### Layout
- **All viewports:** Infinite centered carousel. Active card at `scale: 1`, `opacity: 1`, `z-index: 10`. Adjacent cards (offset ±1) at `scale: 0.85`, `opacity: 0.5`. Cards at offset ±2+ are invisible (`opacity: 0`).
- Card dimensions: `w-[320px] h-[480px]`, `rounded-3xl`.
- Navigation: Prev/Next circular buttons positioned at `calc(50% ± (CARD_W/2 + CARD_STEP))`. Dot indicator row below.
- Click-to-center: clicking an inactive side card advances the carousel to it.
- Auto-unflip: navigating away resets the flipped card to its front face.

### Infinite Loop Mechanics
- Render all N cards simultaneously. Each card's position is derived from `getOffset(i, activeIndex)`.
- `getOffset(i, active)`: compute `(i - active + N) % N`, then normalize values > `N/2` by subtracting `N` — giving offsets in range `[-(N/2), +(N/2)]`.
- On navigate, `setActiveIndex(prev => ((prev + dir) % N + N) % N)`.

### 3D Flip — Technical DOM Structure
```
[motion.div — carousel slot]  animate={{ x, scale, opacity, zIndex }}
  └─ [div — perspective: 1200]
       └─ [motion.div — preserve-3d]  animate={{ rotateY: isFlipped ? 180 : 0 }}
            ├─ [Front face div]  backfaceVisibility: hidden
            └─ [Back face div]   backfaceVisibility: hidden, transform: rotateY(180deg)
```
- Flip triggered strictly `onClick` on the active card only.
- `useReducedMotion` guard: `transition={{ duration: 0 }}` on both carousel and flip animations.

### Card Aesthetics (Both Faces — Fixed Background)
- Background: `#f2f8f8` (fixed, not theme-aware) — certificate/award card aesthetic.
- Text colors hardcoded for readability on `#f2f8f8`: Title `#15332D`, description `rgba(21,51,45,0.65)`, accent `#C9AA81`.
- Active card box-shadow: `0 20px 60px rgba(0,0,0,0.12), 0 4px 20px rgba(201,170,129,0.15)`.

### Premium Card Embellishments
- **Watercolor blobs:** Two `div`s with `blur-3xl` radial gradients at opposing corners. Colors: warm amber `rgba(255,200,120,0.12)` and cool teal `rgba(100,190,210,0.10)`.
- **Inset border frame:** `div` at `inset: 16px`, `border: 1px solid rgba(201,170,129,0.35)`, `rounded-2xl`, `overflow-hidden`. Contains the `.award-glare` sweep element.
- **Glare sweep animation** (CSS): `.award-glare` class in `globals.css` — `28%` wide white gradient strip, `animation: award-glare-sweep 5s ease-in-out infinite`.
- **Corner ornaments:** SVG `<CornerOrnament>` at top-left (`rotate: 0`) and bottom-right (`rotate: 180`). Botanical line art at `#C9AA81`, `opacity: 0.65`.

### Front Face Content
- Centered layout: `flex flex-col items-center justify-center`.
- Icon: lucide-react, `size={36}`, `strokeWidth={1.4}`, `color="#C9AA81"`. Inside radial glow circle.
- Category label: `text-xs font-semibold tracking-widest uppercase`, `color: #15332D`.
- Flip cue: `"Click to read more"` — italic, `color: #C9AA81`, only visible on active card.

### Back Face Content
- Layout: `flex flex-col justify-center flex-1 px-10 gap-4`.
- Title: `text-2xl font-bold`, `#15332D`.
- Subtitle: `text-sm font-medium`, `#C9AA81` — conditionally rendered (absent for Card 4).
- Divider: `w-12 h-px`, `background: #C9AA81`, `opacity: 0.5`.
- Description: `text-sm leading-relaxed`, `rgba(21,51,45,0.65)`.

### Section Header
- Headline: `"My Awards & Recognition."` — gradient applied to `"Awards & Recognition"` only.
- Subtext: `"Milestones in innovation, academic excellence, and competitive problem-solving."`

### Card Data
```ts
const CARDS = [
  { icon: Lightbulb,     label: 'Innovation & Enterprise', title: 'Finalist',           subtitle: 'Hilti ITC 2024',            description: '...' },
  { icon: HeartPulse,    label: 'Health & Technology',     title: '3rd Prize',           subtitle: 'Medical Grand Challenge',   description: '...' },
  { icon: GraduationCap, label: 'Academic Excellence',     title: 'First Class Honours', subtitle: 'BSc Artificial Intelligence', description: '...' },
  { icon: ShieldCheck,   label: 'Security & Resilience',   title: 'RCCE Workshop',       subtitle: undefined,                   description: '...' },
]
```

---

## 8. Core Capabilities Section Spec

### Layout (Desktop — ≥ 1024px)
- `hidden lg:flex lg:flex-row lg:justify-center lg:gap-8 items-stretch` — centered flex row.
- Each card: `<StarBorder ... className="rounded-3xl w-[85vw] max-w-[360px] shrink-0">` — **no `h-full`**. `items-stretch` on the parent row equalises all card heights. `flex-1` on the description paragraph pushes toolkit tags flush to the bottom.
- **Dark mode ambient glow:** `hidden dark:block absolute inset-0 pointer-events-none rounded-[20px]` overlay with `radial-gradient(circle at 30% 30%, rgba(255,197,45,0.12), transparent 65%)` — same pattern as the Hero ID Badge. No corner gradient blobs.

### Card Wrapper — StarBorder CSS (Desktop only)
- `<StarBorder as="div" color="var(--accent-from)" speed="4s" className="rounded-3xl w-[85vw] max-w-[360px] shrink-0">`.
- **`.star-border-container` CSS:** `display: flex; flex-direction: column` (no padding). Box-shadow: `0 0 28px var(--card-active-glow), 0 4px 32px rgba(0,0,0,0.06)` — same glow pattern as Awards active card. `.dark` variant inherits naturally via `--card-active-glow` CSS variable.
- **`.border-gradient-spin` CSS:** `position: absolute; inset: 0; z-index: 20; padding: 1px; border-radius: inherit`. Spinning `conic-gradient`. Uses `mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); mask-composite: exclude` — clips the gradient to only the 1px padding ring, hiding it over the card face. This allows `.inner-content` to be semi-transparent glass without the gradient bleeding through.
- **`.inner-content` CSS:** `background: var(--surface)` (semi-transparent glassmorphism), `backdrop-filter: blur(16px)`, `border-radius: inherit`, `z-index: 10`, `flex: 1`, `min-height: 0`, `box-shadow: inset 0 1px 1px rgba(255,255,255,0.8)`.
- `--star-color` and `--animation-speed` set as inline CSS variables on the `.star-border-container` element; inherited by children.
- **No hover effects:** StarBorder animation is always-on to avoid future conflicts with the WebGL cursor.

### Layout (Mobile + Tablet — < 1024px) — Section 4-style infinite carousel
- Mirrors `AwardsBento` pattern exactly: `getOffset(i, active)` modulo normalization, all cards `position: absolute` centered, animated with Framer Motion `animate={{ x, scale, opacity, zIndex }}`.
- `getOffset(i, active)`: `(i - active + N) % N`, then if `> Math.floor(N/2)` subtract N → range `[-(N/2), +(N/2)]`.
- Active card: `scale: 1, opacity: 1, zIndex: 10`. Adjacent (|offset| = 1): `scale: 0.85, opacity: 0.5, zIndex: 5`. Beyond: `opacity: 0`.
- `cardWidth = Math.min(window.innerWidth * 0.82, 340)`. `cardHeight = Math.min(Math.max(window.innerHeight * 0.7, 420), 520)`. Both computed in `useEffect` with resize listener.
- `CARD_GAP = 28`. `cardStep = cardWidth + CARD_GAP`.
- **Drag wrapper:** `<motion.div className="absolute inset-0" drag="x" dragConstraints={{ left:0, right:0 }} dragElastic={0.2} dragMomentum={false}>`. `onDragEnd`: if `|offset.x| > 60` or `|velocity.x| > 400`, navigate ±1. `isDraggingRef` prevents accidental clicks on swipe end.
- **Loop:** `setActiveIndex(prev => ((prev + dir) % N + N) % N)`.
- **Dot indicators:** Same pill-style as Section 4 — width 20 (active) / 8 (inactive), `linear-gradient(to right, var(--accent-from), var(--accent-to))` when active, `var(--border)` otherwise.
- Mobile cards use `var(--surface)` glassmorphism + `border: 1px solid var(--border)` + `box-shadow: inset 0 1px 1px rgba(255,255,255,0.8)` always; active state adds `0 0 28px var(--card-active-glow), 0 4px 32px rgba(0,0,0,0.06)`.
- **Dark mode ambient glow:** Same `hidden dark:block` radial overlay as desktop cards. No corner gradient blobs.

### Card Internal Layout (three sections + two separators)
```
[Header: Icon + Title]
[Gradient Separator — linear-gradient(transparent → accent-from → accent-to → transparent, opacity 0.5)]
[Body: Description — flex-1]
[Flat Separator — color-mix(var(--accent-secondary) 20%, transparent)]
[Footer: Toolkit Tags]
```
- First separator (header → body): gradient fade matching the Hero ID Badge divider style. `h-[2px] rounded-full`.
- Second separator (body → tags): subtle flat `h-px` line.
- `my-6` on both separators. Tags pushed to the bottom by `flex-1` on the description paragraph.

### Icons (lucide-react, inline with title)
- Block 1 (Orchestration): `<Network size={20} strokeWidth={1.5} />`
- Block 2 (Infrastructure): `<Server size={20} strokeWidth={1.5} />`
- Block 3 (Strategy): `<Terminal size={20} strokeWidth={1.5} />`
- Icon color: `var(--accent-from)`.

### Card Typography Hierarchy
1. **Header row** — `flex flex-row items-center gap-3`: Icon (`var(--accent-from)`) + Title (`text-lg font-bold`, `var(--text-primary)`).
2. **Gradient Separator** — `h-[2px] rounded-full`, `linear-gradient(90deg, transparent, var(--accent-from), var(--accent-to), transparent)`, `opacity: 0.5`. Matches Hero ID Badge divider style.
3. **Description** — `text-sm`, `leading-relaxed`, `var(--text-secondary)`, `flex-1`. Highlighted phrases: solid `color: var(--accent-from)` + `font-weight: 500` (no `gradient-text` — too visually noisy in long paragraphs).
4. **Flat Separator** — `h-px`, `color-mix(in srgb, var(--accent-secondary) 20%, transparent)`.
5. **Tags** — frosted-glass pill buttons. Style: `backdropFilter: blur(12px)`, `color-mix(var(--surface) 80%, transparent)` fill, `1px solid var(--border)`. On hover: `color` and `borderColor` transition to `var(--accent-from)`.

### Section Padding
- `py-24 pb-40` on the section wrapper — luxurious whitespace before the footer.

### Section Header
- Headline: `"Core Capabilities."` — gradient applied to `"Capabilities"` only.
- Subtext: `"The methodologies and instruments I use to turn strategic ideas into functional reality."` in `var(--text-secondary)`.

### Block Data
```ts
const BLOCKS = [
  {
    icon: Network,
    title: 'Intelligent Orchestration',
    description: 'Designing and deploying deterministic, multi-agent architectures that automate intricate workflows and decision-making processes. By shifting away from chaotic, unpredictable prompts and moving toward structured state machines, I build reliable server-side AI systems capable of executing complex, multi-step operations with strict operational guardrails and absolute consistency.',
    highlights: ['multi-agent architectures', 'structured state machines'],
    tags: ['LangGraph', 'OpenRouter', 'Model Context Protocol (MCP)', 'LLM Integration'],
  },
  {
    icon: Server,
    title: 'Resilient Infrastructure',
    description: 'Engineering highly scalable server-side environments, high-precision retrieval pipelines, and optimized database queries that keep data moving flawlessly behind the scenes. I focus on system reliability, utilizing structural checkpointing and asynchronous testing to guarantee that client-server communication remains lightning-fast, secure, and entirely fault-tolerant under heavy production loads.',
    highlights: ['highly scalable server-side environments', 'entirely fault-tolerant'],
    tags: ['Backend Architecture', 'RESTful APIs', 'Database Management', 'System Reliability'],
  },
  {
    icon: Terminal,
    title: 'Modern Engineering & Strategy',
    description: 'Leveraging cutting-edge, AI-integrated development workflows to rapidly prototype, write precision code, and deploy intelligent features at scale. I blend this technical agility with a rigorous business analyst background, translating user feedback, process maps, and high-level strategy into actionable backend implementations that solve real-world problems.',
    highlights: ['AI-integrated development workflows', 'rigorous business analyst background'],
    tags: ['Cursor', 'Prompt Strategy', 'Workflow Automation', 'Technical Scoping'],
  },
]
```

---

## 9. Footer Spec

### Design
- Keep the current implementation design (brand left, social icons center, copyright right on desktop; stacked on mobile).
- `1px solid var(--border)` top border. `py-12` padding.

### Social Links
```ts
const SOCIAL = [
  { label: 'GitHub',   href: 'https://github.com/Samson0222' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/samson-lai-942a3b259' },
  { label: 'Email',    href: 'https://mail.google.com/mail/?view=cm&to=samsonlai020222@gmail.com' },
]
```

### Tooltips
- Each icon button must show a visible tooltip on hover displaying the link label (`"GitHub"`, `"LinkedIn"`, `"Email"`).
- Implementation: wrap each `<a>` in a `relative group` container. Add an absolutely positioned `<span>` that transitions from `opacity-0` to `opacity-100` on `group-hover`:
  ```tsx
  <div className="relative group">
    <a ...>{icon}</a>
    <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs rounded-md
                     opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap"
         style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}>
      {label}
    </span>
  </div>
  ```

### Copyright
- Text: `"© 2026 Samson Lai. All rights reserved."` (keep as dynamic `new Date().getFullYear()`).

---

## 10. Navigation Bar Spec

### Placement
- Mounted in `app/layout.tsx` so it persists across all pages (Home, About, Projects, Playground, Contact) without re-mounting on navigation.

### Desktop Layout (left → right)
`Avatar | separator | Home About Projects Playground Contact | separator | Mode Toggle`

* **Avatar:** Gradient pill, non-clickable on desktop. Links to `/` on mobile sheet.
* **Nav links:** Use Next.js `<Link href="/">` etc. for full page navigation (not anchor scrolling).
* **Active state:** Determined by `usePathname()` from `next/navigation`. Active link gets gradient pill background, `text-white`, and `[text-shadow:0_2px_4px_rgba(0,0,0,0.6)]`. Active item stays at `opacity-100` permanently.
* **Inactive state:** `opacity-60` by default. On hover: transition to `opacity-100`.
* **Spacing:** Generous gap between nav items (`gap-2` minimum between links, `gap-4` between zones).
* **Separators:** Visible vertical dividers (`1px`, `var(--border)`) between avatar/links and links/mode toggle.
* **Mode Toggle:** Light/Dark theme switcher.

### Mobile Layout
* Desktop nav links hidden. Hamburger menu triggers a sliding right-side sheet.
* Mobile pill container: `w-[90vw]` or `w-full max-w-md`, `justify-between`.
* Avatar stays on the absolute left. Theme Toggle + Hamburger stay on the absolute right.
* Sheet includes focus trap and close-on-click-outside logic.

### Breakpoint
* Desktop nav links visible at `md:` (≥768px). Below 768px, hamburger menu takes over.

---

## 11. Placeholder Pages Spec

All non-Home pages (`/about`, `/projects`, `/playground`, `/contact`) render a simple centered message:

```
[Page Name] Page Coming Soon
```

Styled to respect the active theme (light/dark background + correct text colors). No other content needed until those pages are built out.

---

## 12. Phased Implementation Strategy

### Phase 1: Environment & Foundation ✅
* Initialize Next.js, Tailwind, and `next-themes` (Default: `system`).
* Set up global CSS variables for Light/Dark palettes.
* Build the Navigation Bar component.
* **Sub-task:** Implement the mobile "sliding right-side sheet" nav (requires focus trap and close-on-click-outside logic).

### Phase 2: Static Layout Construction (Mobile-First) ✅
* Build the structural layout for all homepage components (Hero, Journey, Awards Bento, Capabilities Carousel, Footer).
* Ensure capabilities section uses `snap-x mandatory` for the mobile horizontal scroll.

### Phase 3: Framer Motion & Micro-Interactions ✅
* Wrap UI elements in `motion.div`.
* Add `scale(1.02)` hover states.
* Implement scroll-triggered fade-ups.
* **Sub-task:** Wrap all animations in a `useReducedMotion` hook check to disable them gracefully on low-power devices.

### Phase 3.5: Refinement & Corrections (Current)
Executing the full refinement pass defined in `context/refinement/02-refinement.md`. Changes in scope:
* **Global:** Update CSS color variables (`--text-primary`, `--accent-from`, `--accent-to`). Add global text-shadow rule for active gradient elements. Added `--card-active-glow` variable. ✅
* **Navbar:** Move to `layout.tsx`. Wire `usePathname()` for active state. Fix mobile width + `justify-between`. Add opacity hover/active states. ✅
* **Hero:** Restructure layout (status pill to top center). Restyle avatar to squircle + 3D tilt. Update headline typography, description copy + highlights. Fix CTA button responsive sizing. Add tablet vertical-stack centering. ✅
* **Timeline:** Reorder nodes to reverse-chronological. Update all dates and copy. ✅
* **Awards:** Full rebuild — infinite 3D carousel with theme-aware glassmorphism, CSS mask-image gradient icons/ornaments, thematic glow via `--card-active-glow`, mobile swipe via `drag="x"`, overflow-hidden wrapper, desktop glassmorphism nav buttons. ✅
* **Capabilities:** Update all block copy. Replace CSS carousel with Framer Motion drag carousel. Add ref-based mouse-tracking glare effect.

### Phase 4: WebGL Backgrounds & Complex Logic (React Three Fiber)
* Set up dynamic imports for the 3D Canvas.
* **Task A (Dark Mode):** Build the `THREE.Points` particle system and bind the WebGL raycaster cursor logic for particle repulsion.
* **Task B (Light Mode):** Write the GLSL vertex/fragment shaders for the water plane. Implement the separate DOM-based continuous ripple cursor logic, ensuring it is unmounted/hidden on mobile devices.

### Phase 5: Performance Optimization & Mobile Fallbacks
* Implement a `useMediaQuery` hook.
* **Mobile Fallback:** Unmount the heavy R3F `<Canvas>` entirely on screens `<768px`. Replace with lightweight CSS mesh gradients and static particles.
