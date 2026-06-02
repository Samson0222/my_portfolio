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
EcosystemSection outer container + micro-cards use `55%` to compensate for double-layer nesting.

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

### Phase A — Static Structure (build first, no animations)
1. Create `app/about/page.tsx` — import and compose all section components.
2. Build `BentoGrid.tsx` — 12-column CSS grid shell.
3. Build `Card1Story.tsx` — headline + body copy, glassmorphism base.
4. Build `Card2Flip.tsx` — DOM structure with `perspective` wrapper, static front/back faces (flip logic in Phase B).
5. Build `Card3Specialization.tsx` — two-column layout, tags, internal divider.
6. Build `Card4SmartStack.tsx` — quote display, watermark, pagination dots (animation in Phase B).
7. Build `PhilosophySection.tsx` — 3-column grid with icon squircles and body copy (animation in Phase B).
8. Build `EcosystemSection.tsx` — filter bar + static grid (filter logic + animation in Phase B).
9. Build `EtherealBlurBanner.tsx` — blur blobs, headline, pulsing dots.

### Phase B — Interactivity & Animations (add after static pass is verified)
1. `Card2Flip.tsx` — wire `useState(isFlipped)`, add Framer Motion `rotateY` transition, `useReducedMotion` guard.
2. `Card4SmartStack.tsx` — wire `useState(index)` + `useEffect` 5 s interval, add `AnimatePresence` crossfade.
3. `PhilosophySection.tsx` — add `motion.div` with `staggerChildren` + `whileInView`, `useReducedMotion` guard.
4. `EcosystemSection.tsx` — wire filter `useState`, add `AnimatePresence` + `layout` prop on micro-cards.

### Phase C — Polish
- Verify responsiveness at 375 px, 768 px, 1280 px, 1440 px.
- Confirm `useReducedMotion` disables all animations cleanly.
- Run `tsc --noEmit` before committing.

---

## 5. Section Specifications

### Section 1: The Introduction Bento Grid (`BentoGrid.tsx`)

**Layout:** `grid grid-cols-1 md:grid-cols-12 gap-6`. Cards 1 & 3: `md:col-span-7`. Cards 2 & 4: `md:col-span-5`.

---

#### Card 1: The Story — `Card1Story.tsx` (Server Component)

- **Base:** Glassmorphism base. `p-8`.
- **Dark mode ambient glow:** `hidden dark:block absolute inset-0 pointer-events-none rounded-[24px]` — `radial-gradient(circle at 20% 20%, rgba(229,148,0,0.08), transparent 65%)`.
- **Headline:** `"Engineering intelligence. Orchestrating reliability."` — `gradient-text` class + Ethereal Halo filter. `text-2xl font-bold`.
- **Body 1 & 2:** `color: var(--text-secondary)`, `text-sm leading-relaxed`, `mt-4`.
  - Body 1: *"I am an AI engineer living at the intersection of complex logic and strategic execution. With a First Class Honours degree in Artificial Intelligence from Asia Pacific University, my work revolves around building robust, server-side automation that bridges the gap between cutting-edge models and real-world utility."*
  - Body 2: *"While I spend my days architecting multi-agent workflows and enterprise-grade support engines, my true focus is on system resilience. I believe that an intelligent algorithm is only as valuable as the underlying infrastructure that supports it. Through rigorous harness engineering, I create deterministic environments where AI can operate predictably. By translating complex business requirements into actionable technical logic, I ensure that the solutions I build are not just smart, but unconditionally reliable, scalable, and secure."*

---

#### Card 2: The Interactive Anchor — `Card2Flip.tsx` (`'use client'`)

- **State:** `const [isFlipped, setIsFlipped] = useState(false)`
- **Reduced motion:** `const shouldReduceMotion = useReducedMotion()`
- **Base:** Glassmorphism base. `p-6`. `h-full flex flex-col items-center justify-center cursor-pointer`. Toggle `isFlipped` on `onClick`.
- **DOM structure:**
  ```
  [div — style={{ perspective: '1200px' }} className="w-full h-full"]
    └─ [motion.div — style={{ transformStyle: 'preserve-3d' }}]
         animate={{ rotateY: isFlipped ? 180 : 0 }}
         transition={{ duration: shouldReduceMotion ? 0 : 0.55, ease: [0.25, 1, 0.5, 1] }}
         ├─ [Front face div — style={{ backfaceVisibility: 'hidden' }}]
         └─ [Back face div  — style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}]
  ```
- **Front face:**
  - Background ambient (dark): `hidden dark:block absolute inset-0 pointer-events-none rounded-[24px]` — `radial-gradient(circle at 50% 35%, rgba(229,148,0,0.14), rgba(100,155,179,0.08) 55%, transparent 75%)`.
  - Background ambient (light): same but `dark:hidden` — `radial-gradient(circle at 50% 35%, rgba(100,200,210,0.14), rgba(255,149,51,0.08) 55%, transparent 75%)`.
  - Avatar: `w-24 h-24 rounded-full mx-auto border-2 border-[var(--border)]`. Use `<Image>` when a photo asset exists; until then, center `<User size={48} color="var(--text-secondary)" />` inside a `bg-[var(--surface)] rounded-full` container.
  - Label: `"Samson Lai | AI Engineer"` — `color: var(--text-primary)`, `text-sm font-semibold`, `mt-4 text-center`.
  - Flip hint: `"Tap to reveal"` — `color: var(--accent-from)`, `text-xs italic opacity-70`, `mt-2`.
- **Back face:** macOS `.env` terminal window.
  - Outer: `background: #0d1117` (fixed dark — not theme-aware), `border-radius: inherit`, `overflow: hidden`.
  - Title bar: `flex items-center gap-2 px-4 py-3 border-b border-white/10`. Three dots: `w-3 h-3 rounded-full` in `#ff5f57` / `#ffbd2e` / `#28c840`. Title: `"~/.env"` — `text-xs font-mono text-white/40`.
  - Terminal body: `p-5 font-mono text-xs leading-7`. Syntax token colors:
    - Comments (`// SYS_ENV_CONFIG`): `#6e7681`
    - Keys: `var(--accent-from)`
    - `=` operator: `#e6edf3`
    - String values: `#a5d6ff`
    - Array brackets: `#ff7b72`
  - Lines:
    ```
    // SYS_ENV_CONFIG
    LOCATION="Kuala Lumpur, MY"
    EDUCATION="BSc (Hons) AI, APU"
    ACADEMIC_STANDING="First Class Honours"
    CORE_FOCUS="Backend Orchestration"
    LANGUAGES=["Python", "JavaScript", "SQL"]
    STATUS="Building for the future."
    ```

---

#### Card 3: Systems & Specialization — `Card3Specialization.tsx` (Server Component)

- **Base:** Glassmorphism base. `p-8`.
- **Header:** `"Engineering & Specialization"` — `text-xl font-bold`, `color: var(--text-primary)`, `mb-6`.
- **Inner layout:** `flex flex-col md:flex-row gap-6`.
- **Internal divider (desktop only):** `hidden md:block w-px self-stretch bg-[var(--border)] opacity-60`.
- **Column label style:** `text-xs font-semibold tracking-widest uppercase`, `color: var(--accent-from)`, `mb-2`.
- **Description style:** `text-sm leading-relaxed`, `color: var(--text-secondary)`.
- **Tag style:** `rounded-full px-3 py-1 text-xs font-medium`, `background: var(--nav-bg)`, `border: 1px solid var(--border)`, `color: var(--text-secondary)`, `backdrop-filter: blur(8px)`. Hover: `color: var(--accent-from)`, `border-color: var(--accent-from)`, `transition: all 0.2s`.
- **Column 1 — AI Orchestration:**
  - Label: `"AI Orchestration"`
  - Description: *"Developing deterministic state machines and dynamic tool-binding to ensure Large Language Models operate with strict operational guardrails."*
  - Tags: `LangGraph`, `Model Context Protocol (MCP)`, `Harness Engineering`
- **Column 2 — Backend Architecture:**
  - Label: `"Backend Architecture"`
  - Description: *"Engineering high-performance RESTful APIs, live Server-Sent Events (SSE) streaming, and scalable databases for seamless client-server communication."*
  - Tags: `Node.js`, `FastAPI`, `PostgreSQL`

---

#### Card 4: The Smart Stack Widget — `Card4SmartStack.tsx` (`'use client'`)

- **State:** `const [index, setIndex] = useState(0)`
- **Reduced motion:** `const shouldReduceMotion = useReducedMotion()`
- **Timer:** `useEffect(() => { const t = setInterval(() => setIndex(i => (i + 1) % QUOTES.length), 5000); return () => clearInterval(t); }, [])`. Click card → `setIndex(i => (i + 1) % QUOTES.length)`.
- **Base:** Glassmorphism base. `p-8 relative overflow-hidden cursor-pointer`. `h-full flex flex-col justify-between`.
- **Watermark:** `position: absolute, top: '50%', left: '50%'`, `transform: translate(-50%, -50%)`, `fontSize: '10rem'`, `color: var(--text-primary)`, `opacity: 0.08`, `pointerEvents: none`, `userSelect: none`, `fontFamily: serif`. Content: `"`.
- **AnimatePresence:** `<AnimatePresence mode="wait">`. Each `<motion.div key={index}>`:
  - `initial={{ opacity: 0, filter: 'blur(8px)' }}`
  - `animate={{ opacity: 1, filter: 'blur(0px)' }}`
  - `exit={{ opacity: 0, filter: 'blur(8px)' }}`
  - `transition={{ duration: shouldReduceMotion ? 0 : 0.4, ease: [0.25, 1, 0.5, 1] }}`
- **Quote text:** `text-sm leading-relaxed italic`, `color: var(--text-secondary)`.
- **Attribution:** `"— Author"` — `text-xs font-medium mt-2`, `color: var(--accent-from)`.
- **Pagination dots:** `flex justify-center gap-2 mt-4`. Active: `w-4 h-2 rounded-full`, `background: linear-gradient(to right, var(--accent-from), var(--accent-to))`. Inactive: `w-2 h-2 rounded-full`, `background: var(--border)`. Transition: `all 0.3s`.
- **Quotes data:**
  ```ts
  const QUOTES = [
    { text: 'The most profound technologies are those that disappear. They weave themselves into the fabric of everyday life.', author: 'Mark Weiser' },
    { text: 'First, solve the problem. Then, write the code.',                                                                  author: 'John Johnson' },
    { text: 'Simplicity is the ultimate sophistication.',                                                                       author: 'Leonardo da Vinci' },
  ]
  ```

---

### Section 2: Engineering Philosophy (`PhilosophySection.tsx` — `'use client'`)

- **Section padding:** `py-24`.
- **Section header:** Headline `"Engineering Philosophy"` — `gradient-text` + Ethereal Halo. `text-3xl font-bold`. Subtext `color: var(--text-secondary)`, `text-sm mt-2`.
- **Animation setup:**
  ```ts
  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  }
  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 1, 0.5, 1] } },
  }
  const shouldReduceMotion = useReducedMotion()
  ```
  Wrap 3-column grid in `<motion.div variants={containerVariants} whileInView="visible" initial={shouldReduceMotion ? 'visible' : 'hidden'} viewport={{ once: true }}>`. Each column card: `<motion.div variants={itemVariants}>`.
- **Layout:** `grid grid-cols-1 md:grid-cols-3 gap-8 mt-12`.

#### Card Styling (all 3 columns)
- **Base:** Glassmorphism base. `p-8`.
- **Icon squircle:** `w-12 h-12 rounded-[18px] flex items-center justify-center mb-6`. Background: `radial-gradient(circle at 30% 30%, rgba(229,148,0,0.15), transparent 70%)` in dark — `radial-gradient(circle at 30% 30%, rgba(255,149,51,0.12), transparent 70%)` in light. Apply via `dark:` Tailwind class or `resolvedTheme` from `next-themes`.
- **Icon:** `lucide-react`, `size={22}`, `strokeWidth={1.5}`, `color: var(--accent-from)`.
- **Card headline:** `text-lg font-bold`, `color: var(--text-primary)`, `mb-3`.
- **Body:** `text-sm leading-relaxed`, `color: var(--text-secondary)`.

#### Column 1 — Architecting for Reality
- Icon: `<Shield />`
- Body: *"Systems inevitably break, hardware faults occur, and unexpected edge cases arise in production. My approach to backend architecture is inherently defensive. Whether troubleshooting deep application deployment failures or ensuring the security of digital transactions, I engineer infrastructure that anticipates the unpredictable. By implementing strict deterministic state machines and robust recovery protocols, I build AI workflows that handle reality, ensuring absolute reliability when things don't go according to the 'happy path'."*

#### Column 2 — Macro-Strategy to Micro-Execution
- Icon: `<Globe />`
- Body: *"Code cannot exist in a vacuum. Building impactful technology requires an understanding of broader global developments and cross-disciplinary needs. From tackling medical tech challenges to engineering enterprise IT solutions, I design architectures that directly serve higher-level strategic and economic realities. I do not just deploy models; I translate complex, real-world constraints into actionable, scalable server-side logic."*

#### Column 3 — The Symphony of Precision Tooling
- Icon: `<Workflow />` — if not available in the installed lucide-react version, fall back to `<Network />`. Check with `import { Workflow } from 'lucide-react'` before using.
- Body: *"Building multi-agent AI architectures requires the same precise harmony found in an immersive symphony. It is about bringing the exact right instruments together. I leverage advanced AI-integrated development environments, specialized deep learning SDKs, and precision tool routing to orchestrate workflows where every component plays a distinct, synchronized role. I focus on harnessing these technologies to create elegant, unified ecosystems rather than chaotic collections of scripts."*

---

### Section 3: The Technical Ecosystem (`EcosystemSection.tsx` — `'use client'`)

- **Section padding:** `py-24`.
- **Section header:** Headline `"Technical Ecosystem"` — `gradient-text` + Ethereal Halo. Subtext `color: var(--text-secondary)`, `text-sm mt-2`.
- **State:** `const [activeTab, setActiveTab] = useState<keyof typeof TECH_STACK>('View All')`
- **Derived list:** `const visibleItems = activeTab === 'View All' ? Object.values(TECH_STACK).flat() : TECH_STACK[activeTab]`
- **Container:** `max-w-[1200px] w-full mx-auto mt-12 p-6 md:p-12` — glassmorphism base.

#### Filter Bar
- **Layout:** `flex flex-row gap-2 pb-1 mb-4 [scrollbar-width:none] [-ms-overflow-style:none]` with inline `style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}`. No `snap-x` (caused mobile swipe resistance).
- **Active tab:** `rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap`, `background: linear-gradient(to right, var(--accent-from), var(--accent-to))`, `color: white`, `[text-shadow:0_2px_4px_rgba(0,0,0,0.6)]`. Use Framer Motion `layoutId="activeTabPill"` on a background `<motion.span>` inside the button for a shared-layout slide animation.
- **Inactive tab:** `background: var(--nav-bg)`, `border: 1px solid var(--border)`, `color: var(--text-secondary)`. Hover: `color: var(--text-primary)`, `border-color: var(--accent-from)`.
- **Tabs:** `View All` · `Web Development` · `AI & Orchestration` · `Data & Storage` · `Infrastructure` · `Tools`

#### Dynamic Grid
- **Layout:** `grid grid-cols-2 md:grid-cols-4 gap-3` — exactly 2 columns on mobile, 4 on desktop.
- **Animation:** Wrap grid in `<AnimatePresence>`. Each micro-card: `<motion.div layout key={item.title} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}>`.

#### Micro-Cards
- **Base:** `p-3 rounded-2xl flex flex-row items-center gap-3`, `background: var(--surface)`, `border: 1px solid var(--border)`, `backdrop-filter: blur(8px)`. No hover effect — static display element.
- **Logo area (left):** `w-9 h-9 rounded-xl flex items-center justify-center shrink-0`, SVG 20×20. Uses full-color React components from `@dev.icons/react`. Tile background is white in light mode and deep navy in dark mode. Black-heavy catalog marks receive a dark-mode contrast inversion.
- **Text (right):** Title `text-sm font-semibold`, `color: var(--text-primary)`. Subtitle `text-xs`, `color: var(--text-secondary)`.
- **Devicons mapped (20):** Python, TypeScript, Java, Node.js, FastAPI, Next.js, LangGraph, LangChain, Model Context Protocol, PostgreSQL, MongoDB, Supabase, Docker, Git & GitHub, GCP, VS Code, PyCharm, IntelliJ IDEA, Postman, Claude Code.
- **Custom code-native SVGs (6):** RESTful APIs, Skills, Agentic Workflows, Harness Engineering, RAG Pipelines, Codex.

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
