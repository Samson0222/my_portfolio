# Projects Page — Implementation Plan

## Status
**Phase: Built — Live data. Real GitHub repos populated. 4 live projects + 1 in-progress card (GhostAI).**

---

## Architecture

```
app/projects/page.tsx                   Server Component — page shell, orbs, header
components/projects/
  ContributionGraph.tsx                 'use client' — simulated contribution grid
  ProjectGrid.tsx                       'use client' — filter tabs + 3-col card grid
  ProjectCard.tsx                       Presentational — single project card
app/globals.css                         Added project card + contribution grid CSS
```

---

## Design Decisions (Finalized)

| Decision | Choice | Reason |
|---|---|---|
| Right-side tuner panel | Removed | Was a lab tool, not production UI |
| Card expand interaction | Removed | GitHub link is the CTA; expand caused 3-col layout jank |
| Card layout (lg) | 3-column grid | User preference |
| Data source | Fully hardcoded `PROJECT_DATA` | Curated descriptions > live API; zero dependency |
| `extendedInfo` field | Dropped | No expand = no use for it |
| Contribution graph | Real GitHub API + seeded fallback | Dynamic data via `fetchContributions()` SSR; seeded hash used when API fails |
| Filter tabs | Removed entirely | Replaced with two-section layout ("Currently Building" + "Live Projects") — cleaner hierarchy |
| In-progress project | `GhostAICard` special card | Amber dashed border + looping scan line distinguishes it from live projects |
| External link icon | Always shown, links to GitHub repo | Consistent CTA |
| Entrance animation | Framer Motion `whileInView` stagger | Consistent with rest of portfolio |
| Filter animation | Instant swap | Faster feel, avoids sluggish tab-click UX |
| Tags visible | Max 3 + dynamic `+N` badge | Prevents tag overflow in narrow 3-col cards |

---

## Visual System

### Light Mode
- Background orbs: `accent-from` (top-right), `accent-secondary` (bottom-left), `accent-to` (mid)
- Cards: `about-glass-card` + `project-colorful-card` (hole-punch gradient border)
- Gradient border: `#fb923c → #facc15 → #0ea5e9` (orange-yellow-cyan)
- Border default opacity: `0.10` sharp / `0.05` glow; hover: `0.24` sharp / `0.13` glow
- Contribution grid: empty=slate tint, low=`#cfeae7`, mid=`#f4dfd0`, high=`#fb923c`
- Filter active tab: `var(--accent-from)` fill, white text

### Dark Mode
- Gradient border wrappers: hidden (`display: none`)
- Cards: `var(--border)` outline; hover: `accent-from` tinted border + subtle outer glow
- Contribution grid: empty=`rgba(231,241,255,0.05)`, low=`rgba(108,158,179,0.22)`, mid=`rgba(229,148,0,0.32)`, high=`#E59400`
- All text/surface via existing CSS variables (`--text-primary`, `--surface`, etc.)

---

## Component Details

### `page.tsx`
- Server Component (no `'use client'`)
- Three radial gradient orbs (absolute positioned, pointer-events-none)
- Centered header: badge pill (pulsing dot + "Open Source Work") → gradient H1 → subtitle
- Composes `<ContributionGraph />` and `<ProjectGrid />`
- `<Footer />` at bottom

### `ContributionGraph.tsx`
- **Data source:** Real GitHub API via `fetchContributions()` in `page.tsx` (Server Component). Fetches previous + current year from `https://github-contributions-api.jogruber.de/v4/Samson0222` with `next: { revalidate: 3600 }`. Falls back to seeded deterministic data if API fails.
- **Responsive dual-grid:** Desktop = 45 cols (`DESKTOP_COLS`), Mobile = 16 cols (`MOBILE_COLS`). Both grids built server-side from `buildGrid(contributions, cols)`.
- **Seeded fallback:** `seededValue(col, row, salt)` via sine hash — used when API returns null. Future cells set to level 0.
- Cell `data-value` (0–3) drives CSS color via `globals.css` (4-level system, light + dark variants)
- Month labels computed per-column; min gap enforced (`minMonthLabelGap`) to prevent label crowding on mobile
- Hover tooltip: `contribution-tooltip` CSS class — `visibility + opacity + translateY` transition. Shows `"N commits - YYYY-MM-DD"`.
- Cell hover: `hover:scale-125 hover:z-50`
- Header: GitHub icon tile + "Commit Activity" title + current year | dynamic total `displayTotal.toLocaleString()` in accent-from + "View Profile →" `glass-accent-btn` link
- Legend: 4 cells with `data-value` 0–3, "Less / More" labels

### `ProjectCard.tsx`
- Purely presentational (no state, no `'use client'`)
- Accepts `Project` interface (id, name, tags, text, category, lang, langColor, stars, forks, url)
- Hole-punch border: `project-colorful-card about-glass-card` + `.project-glow-punch-wrapper` + `.project-sharp-punch-wrapper`
- Card height: `h-[270px] md:h-[340px]` fixed; description area is `flex-1 overflow-y-auto no-scrollbar` (scrollable, not line-clamped)
- Hover: `hover:-translate-y-1` lift + CSS border glow via `.project-colorful-card:hover`, name color via `.project-card-name`
- Top bar: `// ID` monospace label (left) + single `<ExternalLink>` `project-icon-btn` (right) → `project.url`
- Tag overflow: `tags.slice(0, MAX_VISIBLE_TAGS=3)` shown + `+N` badge in accent-from tint
- Footer: language dot + language name | `<Star>` count | `<GitFork>` count

### `ProjectGrid.tsx`
- `'use client'` — **No filter tabs.** Layout is two labelled sections separated by `SectionDivider` components.
- **Section 1: "Currently Building"** — single `GhostAICard` with amber dashed border, looping `motion.div` scan line (top→bottom, 2.5s, `repeat: Infinity`), "In Progress" amber badge, TypeScript lang chip, "View Repo" `glass-accent-btn` link to `https://github.com/Samson0222/ghost-ai`.
- **Section 2: "Live Projects"** — `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5` of `PROJECT_DATA`. Each wrapped in `motion.div` with `whileInView` stagger (0.08 delay per card). Respects `useReducedMotion`.
- `SectionDivider` component: HUD pill (pulsing LED + label) + full-width `h-px` rule (amber LED for "Currently Building", green for "Live Projects")

---

## CSS Added to `globals.css`

```
.project-colorful-card          border-color: transparent (overridden in dark)
.project-static-layer           gradient: #fb923c → #facc15 → #0ea5e9
.project-glow-punch-wrapper     outer inset-[-50px] hole-punch mask layer
.project-glow-source            blurred gradient, opacity 0.05 → 0.13 on hover
.project-sharp-punch-wrapper    inset-0 hole-punch mask layer (1px padding)
.project-sharp-source           crisp gradient border, opacity 0.10 → 0.24 on hover
.project-card-name              color: var(--text-primary) → var(--accent-from) on card hover
.project-icon-btn               surface bg → accent tint on hover
.contribution-cell[data-value]  4-level color system, light + dark overrides
.contribution-tooltip           visibility + opacity + translateY transition on cell hover
```

---

## `PROJECT_DATA` — Current Live Entries

4 live projects + 1 in-progress (GhostAI, outside PROJECT_DATA):

```ts
const PROJECT_DATA: Project[] = [
  { id: '01', name: 'Autonomous Support Engine',
    tags: ['LANGGRAPH', 'LANGCHAIN', 'RAG', 'GEMINI', 'QWEN'],
    text: "A fully autonomous customer support agent using LangGraph and LangChain to classify tickets, investigate issues, and draft responses without human intervention.",
    category: 'AI / ML', lang: 'PYTHON', langColor: '#38bdf8', stars: 0, forks: 0,
    url: 'https://github.com/Samson0222/autonomous-support-engine' },
  { id: '02', name: 'Minus AI',
    tags: ['LANGGRAPH', 'FASTAPI', 'MCP', 'SSE-STREAMING', 'WEB-SPEECH-API', 'GEMINI-FLASH', 'QWEN-72B'],
    text: "A voice-activated multi-agent orchestrator implementing real-time SSE streaming and MCP integration for secure, hands-free Google Workspace automation.",
    category: 'AI / ML', lang: 'PYTHON', langColor: '#38bdf8', stars: 0, forks: 0,
    url: 'https://github.com/Samson0222/minus-ai' },
  { id: '03', name: 'Advanced RAG Package',
    tags: ['LANGGRAPH', 'QDRANT', 'LITELLM', 'RAG', 'CRAG'],
    text: "Async, production-grade Multimodal Agentic RAG engine with self-correcting CRAG verification loop, hybrid vector search, and unified pipeline controls.",
    category: 'AI / ML', lang: 'PYTHON', langColor: '#38bdf8', stars: 0, forks: 0,
    url: 'https://github.com/Samson0222/advanced-rag-package' },
  { id: '04', name: 'Memory SDK',
    tags: ['PYTHON', 'PGVECTOR', 'QDRANT'],
    text: "Decoupled, async Python SDK implementing a \"Two-Brain\" memory system (vector archive + mutable state) for autonomous AI agents.",
    category: 'AI / ML', lang: 'PYTHON', langColor: '#38bdf8', stars: 0, forks: 0,
    url: 'https://github.com/Samson0222/memory-sdk' },
]
```

**GhostAI (in-progress, separate card):**
- Tags: `['TYPESCRIPT', 'PRISMA', 'AI-AGENT', 'REAL-TIME', 'CANVAS']`
- URL: `https://github.com/Samson0222/ghost-ai`
- Description: Real-time collaborative workspace where users describe a system in plain English and an AI agent maps it onto a shared canvas live.

---

## Next Steps

1. **Update `stars` and `forks`** — sync counts from GitHub when repos get traction
2. **Add more projects** — add to `PROJECT_DATA` array as new repos ship
3. **Visual QA** — periodically review both light and dark mode at all breakpoints
