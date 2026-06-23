# Master Blueprint: The "About Me" Page

---

## 1. Directory & File Structure

```
app/
  about/
    page.tsx                      ← Server Component (no 'use client')

components/
  about/
    BentoGrid.tsx                 ← Server Component — grid shell, assembles Cards 1–4
    Card1Story.tsx                ← Server Component — static headline + body copy
    Card2Flip.tsx                 ← 'use client' — Framer Motion 3D flip card
    Card3Specialization.tsx       ← Server Component — specialization columns + tags
    Card4SmartStack.tsx           ← 'use client' — animated quotes carousel
    PhilosophySection.tsx         ← 'use client' — whileInView stagger animation wrapper
    EcosystemSection.tsx          ← 'use client' — filter state + AnimatePresence grid
    EtherealBlurBanner.tsx        ← Server Component — CSS-only coming-soon banner
```

**Rules:**
- `'use client'` only at the leaf nodes listed above. `page.tsx` and all Server Components import their interactive children directly — Next.js handles the boundary automatically.
- All sub-components live under `components/about/` to keep the root `components/` directory clean.
- `page.tsx` composes the four sections in order: `<BentoGrid>` → `<PhilosophySection>` → `<EcosystemSection>` → `<EtherealBlurBanner>`.

---

## 2. Component Interfaces

```ts
// Card2Flip.tsx
// No props — all content is static and defined inline.

// Card4SmartStack.tsx
// No props — quotes array and timer are internal.

// PhilosophySection.tsx
// No props — column data defined as a const array inside the file.

// EcosystemSection.tsx
// No props — TECH_STACK data defined as a const object inside the file.

// EtherealBlurBanner.tsx
// No props — purely presentational.
```

---

## 3. Shared Design Tokens (Reference)

These CSS variables are already defined in `app/globals.css`. Use them throughout — do **not** hardcode hex values.

| Token                  | Light Mode                    | Dark Mode                     |
|------------------------|-------------------------------|-------------------------------|
| `--surface`            | `rgba(255,255,255,0.62)`      | `rgba(26,43,76,0.74)`         |
| `--border`             | semi-transparent warm gray    | semi-transparent cool blue    |
| `--text-primary`       | `#15332D`                     | `#E7F1FF`                     |
| `--text-secondary`     | muted warm gray               | muted cool blue               |
| `--accent-from`        | `#FF9533`                     | `#E59400`                     |
| `--accent-to`          | `#FFCE54`                     | `#FFE270`                     |
| `--accent-secondary`   | `#C9AA81`                     | `#6C9EB3`                     |
| `--card-active-glow`   | warm amber tint               | amber glow                    |
| `--nav-bg`             | frosted pill background       | frosted pill background       |

**Global glassmorphism base** (reuse verbatim across all cards):
```css
background: var(--surface);
backdrop-filter: blur(16px);
border: 1px solid var(--border);
border-radius: 24px;   /* rounded-3xl */
```

No outer `box-shadow` on About Me cards. Use reduced-opacity surface so the animated starfield shows through clearly:
```css
background: color-mix(in srgb, var(--surface) 65%, transparent);
backdrop-filter: blur(16px);
border: 1px solid var(--border);
box-shadow: inset 0 1px 1px rgba(255,255,255,0.18); /* glass top-edge sheen */
```
EcosystemSection micro-cards keep a reduced-opacity surface so the animated background remains visible between cards.

**Gradient text + Ethereal Halo** (for all section headlines):
```tsx
<h2
  className="gradient-text"
  style={{ filter: 'drop-shadow(0 0 12px var(--accent-from)) drop-shadow(0 0 24px var(--accent-to))' }}
>
  Headline text
</h2>
```

---

## 4. Implementation Phases

### Phase A — Static Structure ✅ COMPLETE
### Phase B — Interactivity & Animations ✅ COMPLETE
### Phase C — Polish ✅ COMPLETE

All components built and shipped. Key implementation notes per component — see Section 5 specs below.

---

## 5. Section Specifications

### Section 1: The Introduction Bento Grid (`BentoGrid.tsx`)

> **Design change (Refinement 9):** Column spans adjusted to 8/4 split. Row 2 swaps Card 3 and Card 4 positions. Mobile ordering: Avatar first, Story second, Specialization third, Quote last.
> **Design change (Refinement 13):** Bento Grid card wrapper narrowed to `max-w-5xl mx-auto` inside the normal page-width section so its visible card width aligns with the Engineering Philosophy reticle frame.

**Container:** `pt-28 pb-16 px-4 md:px-8 max-w-[1200px] mx-auto w-full`.
**Layout:** `grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-min max-w-5xl mx-auto`.
- Card 1 Story: `md:col-span-8 order-2 md:order-1`
- Card 2 Avatar: `md:col-span-4 order-1 md:order-2`
- Card 4 Quote: `md:col-span-4 order-4 md:order-3`
- Card 3 Specialization: `md:col-span-8 order-3 md:order-4`

---

#### Card 1: The Story — `Card1Story.tsx` (Server Component)

> **Design change (Refinement 9):** Added "System_Architect // Bio" HUD label, rotating triangular network SVG node, and border-left accent on body text. Body 2 shortened to 2 punchy sentences.
> **Design change (Refinement 10):** Replaced single ambient glow with theme-aware split — Deterministic Grid in light mode, amber glow in dark mode.

- **Base:** `about-glass-card` class. `p-6 md:p-8 h-full flex flex-col overflow-hidden group`.
- **Light-mode backgrounds (top-right, both `dark:hidden`):** (1) Soft orange radial glow — `radial-gradient(circle at 85% 15%, rgba(255,149,51,0.18), transparent 55%)`; (2) Deterministic Grid — `radial-gradient(#94A3B8 1px, transparent 1px)` at `12px 12px`, `opacity-50`, masked to top-right. Both rendered simultaneously in light mode for layered depth.
- **Dark-mode background (top-right):** Ambient glow — `radial-gradient(circle at 85% 15%, color-mix(var(--accent-from) 12%, transparent), transparent 50%)`. Hidden in light mode via `hidden dark:block`.
- **Colorful edge border:** Card uses `about-glass-card about-bento-edge-card` classes. `about-bento-edge-card` applies the same orange→yellow→cyan hole-punch gradient border as Projects cards (light mode only; hidden in dark mode via `dark .about-bento-edge-card::before/::after { display: none }`). In dark mode, card gets `border-color: color-mix(var(--accent-from) 40%, transparent)` + subtle glow shadow.
- **Dot grid:** `radial-gradient(var(--text-primary) 1px, transparent 1px)` at `16px 16px`, `opacity-[0.03]` — full-card subtle texture, both modes.
- **Rotating SVG node** (top-right, `opacity-20 md:opacity-60 group-hover:scale-105`): `animate-[spin_90s_linear_infinite]`, fixed amber + slate colors. Triangular geometry with center node, 3 vertices, 2 dashed orbital rings.
- **System label:** amber pulse dot + `"System_Architect // Bio"` in `font-mono text-[10px] tracking-widest uppercase`, `color: var(--accent-from)`.
- **Headline:** `gradient-text text-glow text-2xl md:text-3xl font-bold tracking-tight`.
- **Body:** `text-sm leading-relaxed`, `color: var(--text-secondary)`. Wrapped in left-border accent `2px solid color-mix(var(--accent-from) 20%)` with amber node dot. Bold key terms use `color: var(--text-primary)`.
- **Content width:** `w-full md:w-[85%]` to keep text clear of the SVG.

---

#### Card 2: The Telemetry HUD — `Card2Flip.tsx` (`'use client'`)

> **Design change (Refinement 9):** The 3D flip concept is replaced with a smooth opacity-dissolve reveal. The card is now a layered composite — a Telemetry HUD overlay on top of a KLCC skyline + `.env` IDE background.

- **State:** `const [isMobileRevealed, setIsMobileRevealed] = useState(false)`
- **Theme-safe image handling:** Do **not** select the KLCC image using `resolvedTheme` during render, because it can cause a server/client hydration mismatch. Render both fixed image layers instead: `/KLCC_light.png` with `dark:hidden` and `/KLCC_dark.png` with `hidden dark:block`.
- **Base:** `about-glass-card` class. `h-[300px] md:h-full`. `p-0 overflow-hidden cursor-pointer group`. Toggle `isMobileRevealed` on `onClick`.
- **Bottom layer (z-0) — always visible:**
  - Two `<Image>` layers with `fill` and `object-cover`. Light layer: `/KLCC_light.png`, `dark:hidden`, full opacity, `card2-klcc-light` clarity filter, and responsive `sizes` tuned to the card width. Dark layer: `/KLCC_dark.png`, `hidden dark:block`.
  - Gradient vignette: bottom-only fade that reaches transparency by roughly 72% of the card height so the tower detail stays visible.
  - `.env` IDE overlay: monospace `.env` file with `LOCATION`, `EDUCATION`, `STANDING`, `LANGUAGE`, `CORE_FOCUS` using `var(--accent-from)` keys and `var(--text-primary)` values. (`LANGUAGE="[Chinese, English, Malay]"` added between STANDING and CORE_FOCUS.) Use localized `.card2-env-chip` text backing only on header/lines/footer so text remains readable without hiding the KLCC image. Green `// System loaded` footer dot.
- **Top layer (z-10) — HUD overlay (dissolves on hover desktop / tap mobile):**
  - Base: `color-mix(in srgb, var(--surface) 90%, transparent)` + `backdrop-filter: blur(8px)`.
  - Transition: `opacity-100 → opacity-0`. Desktop: `md:group-hover:opacity-0`. Mobile: controlled by `isMobileRevealed`.
  - **HUD corner brackets** (`absolute inset-5`, `z-20`): 4× `w-3 h-3` L-shaped borders using `color-mix(in srgb, var(--accent-from) 30%, transparent)`.
  - **HUD telemetry data** (`absolute inset-8`, `z-20`):
    - Top-right: amber pulsing dot + `SYS.ONLINE` monospace label.
    - Bottom-left: `COORD: 3.158, 101.711` / `STATE: DETERMINISTIC` in 8px mono.
  - **Centered content** (`absolute inset-0 flex flex-col center`, `z-30`):
    - Avatar: `w-36 h-36 rounded-full` with real `<Image src="/avatar.png" fill sizes="96px" className="object-cover object-top">`. Outer orbiting SVG rings (`animate-[spin_15s_linear_infinite]`). **No `<User>` placeholder.**
    - Name: `"Samson Lai"` — `text-lg font-semibold`.
    - Hint: spinning refresh icon + `"Hover to inspect"` (desktop) / `"Tap to inspect"` (mobile).

---

#### Card 3: The State Machine — `Card3Specialization.tsx` (`'use client'`)

> **Design change (Refinement 9):** Two-column static layout replaced with an interactive tabbed HUD — a state machine with 3 selectable modules.

- **State:** `const [active, setActive] = useState(0)` + `const [isTransitioning, setIsTransitioning] = useState(false)`.
- **Base:** `about-glass-card` class. `p-0 h-full flex flex-col overflow-hidden`.
- **Layout:** `flex flex-col md:flex-row h-full`.
- **Left/Top — State machine menu (35% desktop / full-width horizontal scroll mobile):**
  - Background: `color-mix(in srgb, var(--nav-bg) 60%, transparent)`. Bottom border on mobile, right border on desktop (both `var(--border)`).
  - Mobile: `overflow-x: auto`, hidden scrollbar (`no-scrollbar` class).
  - 3 state buttons: `SYS.STATE_01/02/03` label + `[ Architecture ] / Orchestration / Harnessing`.
  - Active: `opacity-1`, accent-from label color, bold state name. Active indicator: right `w-6 h-px` line on desktop / bottom `50% h-[2px]` underline on mobile — both `var(--accent-from)`.
  - Inactive: `opacity-0.4`, hover bumps to `0.7`.
  - State change triggers 150ms blur-out transition before swap.
- **Right/Bottom — Content panel (65% desktop):**
  - Faint grid texture overlay (`opacity-[0.02]`).
  - Animated label: `▶ EXECUTING_MODULE...` pulsing in accent-from.
  - Headline: `text-lg md:text-xl font-mono font-semibold` in `var(--text-primary)`.
  - Description: `text-xs md:text-sm font-mono leading-relaxed`, left border `color-mix(var(--accent-from) 30%)`, `var(--text-secondary)`.
  - Tags: `font-mono text-[10px] uppercase`, `background: color-mix(var(--accent-from) 10%)`, `color: var(--accent-from)`, `border: 1px solid color-mix(var(--accent-from) 20%)`.
- **States data:**
  - `01 / Architecture` → "Foundational Backend Routing" / Tags: Node.js, FastAPI, PostgreSQL, SSE
  - `02 / Orchestration` → "Multi-Agent Workflows" / Tags: LangGraph, MCP, State Machines, LLM Routing
  - `03 / Harnessing` → "Deterministic Environments" / Tags: Harness Engineering, System Resilience, Logic Translation

---

#### Card 4: System Insights — `Card4SmartStack.tsx` (`'use client'`)

> **Design change (Refinement 9):** Replaced AnimatePresence/Framer Motion crossfade with a CSS `animate-in` slide-in-from-right approach. Added role field, amber left-bar quote accent, progress-bar pagination with animated "shiny dot", and hover-pause.

- **State:** `const [index, setIndex] = useState(0)` + `const [isHovered, setIsHovered] = useState(false)`.
- **Timer:** `useEffect` interval of `6000ms`, paused while `isHovered`. Click card → advance index.
- **Base:** `about-glass-card about-bento-edge-card` classes. `h-[260px] md:h-[350px] p-0 rounded-3xl overflow-hidden shrink-0 cursor-pointer group`. `onMouseEnter/Leave` toggle `isHovered`.
- **Decorative:**
  - Corner accent marks: `top-right` and `bottom-left` `w-4 h-4` L-shaped border lines, animate on group-hover.
  - Watermark `"` in `12rem serif`, bottom-right, `opacity: 0.02`, lifts + rotates on hover.
- **Header:** `"System_Insights"` pill label with amber pulse dot, `color: var(--text-secondary)`, `background: color-mix(var(--surface) 80%)`.
- **Quote container:** `height: 180px` fixed inner wrapper prevents layout shift. Only the active `i === index` entry renders (no exit animation — slide-in-from-right via `animate-in` Tailwind class).
  - Left bar: `w-1 h-full rounded-full` gradient `var(--accent-from) → transparent 10%` + glow shadow.
  - Quote text: `text-base md:text-xl italic font-serif`, `color: var(--text-primary)`.
  - Author: `text-xs font-mono uppercase`, `color: var(--accent-from)`.
  - Role: `text-[10px] uppercase`, `color: var(--text-secondary)`.
- **Progress bar (bottom-right, `absolute bottom-6 right-6`):**
  - Inactive pills: `w-3 h-1.5 rounded-full`, `background: var(--border)`.
  - Active track: `w-16 h-1.5 rounded-full`, `background: color-mix(var(--accent-from) 20%)`.
  - Animated fill: `key={progress-${index}}` div, `animation: progressTravel 6000ms linear forwards`, `animationPlayState: isHovered ? 'paused' : 'running'`. Contains trailing gradient + leading glare dot with `boxShadow: color-mix(var(--accent-from) 80%)`.
- **Quotes data (with role field):**
  ```ts
  const QUOTES = [
    { text: 'The most profound technologies are those that disappear.', author: 'Mark Weiser',      role: 'Chief Scientist'  },
    { text: 'First, solve the problem. Then, write the code.',           author: 'John Johnson',     role: 'Software Engineer' },
    { text: 'Simplicity is the ultimate sophistication.',                author: 'Leonardo da Vinci', role: 'Polymath'          },
  ]
  ```

---

### Section 2: Engineering Philosophy (`PhilosophySection.tsx` - `'use client'`)

> **Design change (Refinement 11):** Replaced 3-column static card grid with a single-column **Active Protocol Accordion**. Each principle is a clickable row that expands to reveal the body copy. First item open by default.
> **Design change (Refinement 12):** Section title structure matches EcosystemSection (`<h2 text-glow><span gradient-text text-glow>` nesting).
> **Design change (Refinement 13):** Reworked the accordion to match the HUD Reticle demo: centered header, `max-w-5xl` reticle frame, gradient/glowing frame corners, comfortable `p-6` node cards, single-line desktop node headers, and terminal-style active body label.

- **Section padding:** `py-24`.
- **Colorful edge border on accordion items:** Each accordion node uses `philosophy-colorful-card` CSS class (light-mode orange→yellow→cyan border via `philosophy-glow-punch-wrapper` + `philosophy-sharp-punch-wrapper`; hidden in dark mode). In dark mode, inactive nodes get `border-color: var(--border)`, active nodes get `border-color: color-mix(var(--accent-from) 40%, transparent)` + glow shadow — controlled by `data-active` attribute. CSS classes defined in `globals.css`. The `philosophyRestLine` keyframe also added to `globals.css`.
- **Section header:** Centered `max-w-3xl mx-auto`; "Core Principles" pill label (green `#4ADE80` pulse dot, `font-mono`, `var(--nav-bg)` background) + Headline `"Engineering Philosophy"` — `gradient-text text-glow text-3xl md:text-4xl font-bold` + subtext (extended: `"Bridging the gap between conceptual models and deterministic utility through rigorous server-side automation. Select a node to view logs."`).
- **State:** `const [activeIndex, setActiveIndex] = useState(0)` - index of the currently expanded item.
- **Frame:** Outer HUD reticle wrapper `relative w-full max-w-5xl mx-auto p-6 md:p-10 group/philosophy-frame`.
  - Center label: `"LOG_CONTAINER // SEC_01"` in a tiny `font-mono` bordered chip over the frame top edge.
  - Four frame corners are made from horizontal/vertical gradient bars (`var(--accent-from)` to `var(--accent-to)` to transparent) with amber glow.
  - Small glowing square markers sit at top-left and bottom-right.
- **Layout:** Inside the frame, node cards use `relative z-10 flex w-full flex-col gap-4`.

#### Accordion Item Styling
- **Base:** `backdrop-blur-xl border transition-all duration-500 rounded-xl overflow-hidden cursor-pointer`. No Framer Motion - pure CSS transitions.
- **Content padding:** Node content uses a single `p-6` wrapper for the comfortable demo rhythm.
- **Inactive background:** `color-mix(in srgb, var(--surface) 40%, transparent)`, `border: 1px solid var(--border)`.
- **Active background:** `color-mix(in srgb, var(--surface) 58%, transparent)`, `border: 1px solid color-mix(in srgb, var(--accent-from) 40%, transparent)`, `box-shadow: 0 0 20px color-mix(in srgb, var(--accent-from) 7%, transparent)`.
- **Giant watermark icon:** `absolute -right-8 -bottom-8 w-64 h-64 z-0`. Active: `color: var(--accent-from), opacity: 0.04, scale-100, -rotate-12`. Inactive: `color: var(--text-primary), opacity: 0.01, scale-95`.
- **Scanning line (`absolute left-0 w-full h-[2px] z-20`):**
  - Active: conditional-rendered div with `animate-[scanAndRest_1.5s_ease-in-out_forwards]` - amber gradient + glow shadow. Remounted on each activation so animation always replays.
  - Inactive: separate div with `opacity-0 -translate-y-full group-hover:opacity-100 group-hover:translate-y-[100px] transition-all duration-1000 ease-linear` - hover scan preview.
  - Keyframe `scanAndRest` defined in `globals.css`: sweeps `top` from 0% to 100%, then settles at 80%.
- **Header row:** `flex items-center justify-between gap-4`.
  - Left: pulsing dot (amber active / muted inactive) + `<Icon size={20}>` + truncated `<h3>` title (`text-lg font-bold` active / `text-base` inactive).
  - Right: `[ TAG ]` chip (`font-mono text-[10px] tracking-widest uppercase`) hidden below `sm`, plus `// id` label.
- **Expandable body (`grid-rows-[1fr] / grid-rows-[0fr]` transition trick):** `transition-all duration-500 ease-in-out`.
  - Active body uses `mt-4`, `ml-1 border-l pb-2 pl-11 pr-4`.
  - Terminal label: `> Executing philosophy query...` in tiny uppercase monospace accent text.
  - Paragraph uses `text-sm leading-relaxed`, `color: var(--text-primary)`.

#### Data (3 items)
- `01 / FAULT_TOLERANCE` - **Architecting for Reality** - `<Shield />`
- `02 / SYS_TRANSLATION` - **Macro-Strategy to Micro-Execution** - `<Globe />`
- `03 / ORCHESTRATION` - **The Symphony of Precision Tooling** - `<Network />`

---
### Section 3: The Technical Ecosystem (`EcosystemSection.tsx` — `'use client'`)

- **Section padding:** `py-24`.
- **Section header:** Headline `"Technical Ecosystem"` — `gradient-text` + Ethereal Halo. Subtext `color: var(--text-secondary)`, `text-sm mt-2`.
- **State:** `const [activeTab, setActiveTab] = useState<keyof typeof TECH_STACK>('View All')`
- **Derived list:** `const visibleItems = activeTab === 'View All' ? Object.values(TECH_STACK).flat() : TECH_STACK[activeTab]`
- **Container:** `max-w-[1200px] w-full mx-auto`. Keep the section open; do not wrap the navigation and grid in a large glass card.

#### Filter Bar
- **Layout:** `flex flex-row md:justify-center gap-1 pb-1 [scrollbar-width:none] [-ms-overflow-style:none]` with inline `style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}`. The navigation is centered on desktop and remains horizontally scrollable on mobile. No `snap-x` (caused mobile swipe resistance).
- **Active tab:** Text-only control with `color: var(--accent-from)` plus a slim gradient underline and subtle `var(--card-active-glow)` halo.
- **Inactive tab:** Text-only control with `color: var(--text-secondary)`. No pill background or border.
- **Tabs:** `View All` · `Web Development` · `AI & Orchestration` · `Data & Storage` · `Infrastructure` · `Tools`

#### Dynamic Grid
- **Layout:** `grid grid-cols-2 md:grid-cols-4 gap-3 mt-8` — exactly 2 columns on mobile, 4 on desktop. Micro-cards float directly on the page without a large parent card.
- **Animation:** Wrap grid in `<AnimatePresence>`. Each micro-card: `<motion.div layout key={item.title} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}>`.

#### Micro-Cards
- **Base:** `p-3 rounded-2xl flex flex-row items-center gap-3`, `background: var(--surface)`, `border: 1px solid var(--border)`, `backdrop-filter: blur(8px)`. No hover effect — static display element.
- **Logo area (left):** `w-9 h-9 rounded-xl flex items-center justify-center shrink-0`, SVG 20×20. Uses full-color React components from `@dev.icons/react`. Tile background is white in light mode and deep navy in dark mode. Black-heavy catalog marks receive a dark-mode contrast inversion.
- **Text (right):** Title `text-sm font-semibold`, `color: var(--text-primary)`. Subtitle `text-xs`, `color: var(--text-secondary)`.
- **Devicons mapped (20):** Python, TypeScript, Java, Node.js, FastAPI, Next.js, LangGraph, LangChain, Model Context Protocol, PostgreSQL, MongoDB, Supabase, Docker, Git & GitHub, GCP, VS Code, PyCharm, IntelliJ IDEA, Postman, Claude Code.
- **Custom code-native SVGs (4):** Skills, Agentic Workflows, Harness Engineering, RAG Pipelines.
- **Local SVG assets:** RESTful APIs uses `public/icons/rest-api-icon.svg`; Codex uses `public/icons/codex-color.svg`. Both render inside the shared theme-aware icon tile.

#### Content Data
```ts
const TECH_STACK = {
  'Web Development': [
    { title: 'Python',       subtitle: 'Core Architectural Logic'  },
    { title: 'TypeScript',   subtitle: 'Type-Safe Development'     },
    { title: 'Java',         subtitle: 'Enterprise Architecture'   },
    { title: 'RESTful APIs', subtitle: 'Architectural Standards'   },
    { title: 'Node.js',      subtitle: 'Server-Side Execution'     },
    { title: 'FastAPI',      subtitle: 'High-Performance Python'   },
    { title: 'Next.js',      subtitle: 'React Framework'           },
  ],
  'AI & Orchestration': [
    { title: 'LangGraph',              subtitle: 'State Machine Framework'   },
    { title: 'LangChain',              subtitle: 'LLM Integration'           },
    { title: 'RAG Pipelines',          subtitle: 'Knowledge Retrieval'       },
    { title: 'Model Context Protocol', subtitle: 'Dynamic Tool Binding'      },
    { title: 'Skills',                 subtitle: 'Agent Capabilities'        },
    { title: 'Agentic Workflows',      subtitle: 'Autonomous Execution'      },
    { title: 'Harness Engineering',    subtitle: 'Operational Guardrails'    },
  ],
  'Data & Storage': [
    { title: 'PostgreSQL', subtitle: 'Relational Database'    },
    { title: 'MongoDB',    subtitle: 'NoSQL Database'         },
    { title: 'Supabase',   subtitle: 'Managed Infrastructure' },
  ],
  'Infrastructure': [
    { title: 'Docker',       subtitle: 'Containerization'    },
    { title: 'Git & GitHub', subtitle: 'Version Control'     },
    { title: 'GCP',          subtitle: 'Cloud Infrastructure' },
  ],
  'Tools': [
    { title: 'VS Code',       subtitle: 'Primary IDE'          },
    { title: 'PyCharm',       subtitle: 'Python Environment'   },
    { title: 'IntelliJ IDEA', subtitle: 'Java Environment'     },
    { title: 'Claude Code',   subtitle: 'AI-Augmented Logic'   },
    { title: 'Codex',         subtitle: 'Syntax Generation'    },
    { title: 'Postman',       subtitle: 'API Verification'     },
  ],
} as const
```

---

### Section 4: The Ethereal Blur (Coming Soon Banner) — `EtherealBlurBanner.tsx` (Server Component)

- **Section padding:** `py-32`.
- **Container:** `max-w-[1200px] w-full mx-auto relative overflow-hidden rounded-3xl p-16 md:p-24`. Glassmorphism base with amplified blur: `backdrop-filter: blur(48px)`. Dark box-shadow: `0 0 80px rgba(229,148,0,0.10), 0 30px 60px rgba(0,0,0,0.3)`. Light box-shadow: `0 0 80px rgba(255,149,51,0.08), 0 30px 60px rgba(0,0,0,0.06)`.
- **Background blur blobs (all `absolute pointer-events-none`):**
  - Blob 1: `-top-16 -left-16 w-64 h-64 rounded-full blur-3xl` — `background: radial-gradient(circle, rgba(229,148,0,0.12), transparent)`
  - Blob 2: `-bottom-16 -right-16 w-80 h-80 rounded-full blur-3xl` — `background: radial-gradient(circle, rgba(100,155,179,0.10), transparent)`
  - Blob 3: `top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-48 rounded-full blur-3xl` — `background: radial-gradient(circle, rgba(255,206,84,0.06), transparent)`
- **Typography:** `"The next chapter is compiling."` — `gradient-text` + Ethereal Halo filter. `text-2xl md:text-3xl font-bold text-center`.
- **Pulsing dots:** `flex justify-center gap-2 mt-6`. Three dots: `w-2 h-2 rounded-full`, `background: var(--accent-from)`, `animate-pulse`. Stagger via `style={{ animationDelay: '0s' }}`, `'0.3s'`, `'0.6s'`.
