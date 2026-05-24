I think we are going to do some refinement and reclarify something. Currently, we have built until phase 3. However, there are lots of things that don't meet my requirement at all.

## 0. Project Structure Clarification

The portfolio is a **multi-page website**, not a single-page app. It will have 5 distinct pages:

| Page | Route | Status |
|------|-------|--------|
| Home | `/` | In progress (phases 1–3 done) |
| About | `/about` | Placeholder only |
| Projects | `/projects` | Placeholder only |
| Playground | `/playground` | Placeholder only |
| Contact | `/contact` | Placeholder only |

**Directory structure under `app/`:**
```
app/
  layout.tsx          ← global layout (Navbar + providers)
  page.tsx            ← Home page
  about/
    page.tsx          ← "About Page Coming Soon"
  projects/
    page.tsx          ← "Projects Page Coming Soon"
  playground/
    page.tsx          ← "Playground Page Coming Soon"
  contact/
    page.tsx          ← "Contact Page Coming Soon"
```

All placeholder pages should display a centered `"[Page Name] Page Coming Soon"` message styled consistently with the design system (respects light/dark mode).

---

## 1. Nav Bar Issues

### Layout & Structure
- **Required layout (left → right):** `Avatar | vertical separator | Home About Projects Playground Contact | vertical separator | Mode Toggle`
- **Current layout:** `Avatar | About Projects Playground Contact | Mode Toggle` — missing "Home" link and both separators.
- Separators should be a subtle vertical line (`1px`, semi-transparent, matching `var(--border)`), acting as visual dividers between the three zones.

### Routing
- All nav links currently use `href="#section"` anchor scrolling. They must be changed to Next.js `<Link href="/route">` for proper multi-page navigation.
- The `NAV_LINKS` array must be updated to:
  ```
  { label: 'Home',       href: '/' }
  { label: 'About',      href: '/about' }
  { label: 'Projects',   href: '/projects' }
  { label: 'Playground', href: '/playground' }
  { label: 'Contact',    href: '/contact' }
  ```

### Active State Logic
- The current active state uses an `IntersectionObserver` watching DOM section IDs. This is in-page only and will break on multi-page routing.
- Replace with Next.js `usePathname()` to detect the current route. A link is active when `pathname === href` (or `pathname.startsWith(href)` for nested routes).
- Remove the entire `IntersectionObserver` `useEffect` block and the `activeHref` state.

### Avatar
- The avatar `<a href="#">` should be changed to a non-interactive `<div>` or `<span>` — the avatar is a static image with no click behavior.

### Spacing
- Current gap between desktop nav links is `gap-0.5` (2px) — far too tight. Increase to `gap-1` or `gap-2` between individual links, and use a larger outer padding overall.
- The whole nav pill `gap-3` between avatar/links/toggle zones should also increase to `gap-4` or separated by the visual dividers.

### Mobile Sheet
- The mobile sheet's `NAV_LINKS` also needs to include "Home" and use `<Link>` components instead of `<a href>`.

---

## 2. Hero Section Issues

### Layout (Desktop) — Columns Are Reversed
- **Spec:** Left column = avatar/image. Right column = text content (status pill, headline, sub-headline, CTAs).
- **Current:** Left column = text content. Right column = avatar. **This is the opposite of what's specified.**
- Fix: swap the column order so avatar is `order-1` (left) and text content is `order-2` (right) on desktop. On mobile, avatar remains on top (this is already correct in current mobile ordering).

### Avatar Shape — Wrong
- **Spec:** Large **circular** avatar with a subtle, **multi-layered glowing border**.
- **Current:** `rounded-3xl` square card (not circular), single blur glow behind it, no layered border rings.
- Fix:
  - Change avatar container to `rounded-full` to make it a circle.
  - Replace the single blur glow with multiple layered rings — at minimum: an outer soft glow (blurred, low opacity), a mid ring (semi-transparent border), and an inner ring (stronger accent border). These simulate a "multi-layered glowing border."
  - Sizing: large on desktop (e.g. `w-80 h-80` → `w-96 h-96`), scaled to ~70% on mobile.

### Status Pill — Wrong Text
- **Spec text:** `"AI Developer & Strategist"` with a pulsing dot.
- **Current text:** `"Available for new projects"` with pulsing dot + Sparkles icon.
- Fix: Change text to `"AI Developer & Strategist"`. Remove the `<Sparkles>` icon.

### Headline — Wrong Text & Gradient Words
- **Spec text:** `"Hi, I'm Samson. Engineer by trade. Strategist by nature."`
  - Gradient applied to: `"Engineer"` and `"Strategist"`
- **Current text:** `"Building AI that thinks with you, not for you."` — completely different copy.
- Fix: Replace entire headline with spec text. Apply `gradient-text` class specifically to the words `"Engineer"` and `"Strategist"` inline within the sentence.

### Sub-headline — Wrong Text & Missing Highlights
- **Spec text:** `"I am a recent AI graduate who loves building beneath the surface. From engineering resilient backend architectures to orchestrating multi-agent workflows, I turn complex technical challenges into intelligent, real-world solutions."`
  - `"backend architectures"` → highlighted in secondary accent (Light: `#C9AA81`, Dark: `#6C9EB3`)
  - `"multi-agent workflows"` → highlighted in secondary accent (Light: `#C9AA81`, Dark: `#6C9EB3`)
- **Current text:** Entirely different copy with no highlighted words.
- Fix: Replace sub-headline text with exact spec copy. Wrap `"backend architectures"` and `"multi-agent workflows"` in `<span style={{ color: 'var(--accent-secondary)' }}>` tags. Ensure `--accent-secondary` CSS variable is defined as `#C9AA81` in light mode and `#6C9EB3` in dark mode in the global CSS.

### CTA Buttons — Wrong Labels & Missing Hover Dynamics

**Secondary Button:**
- **Spec label:** `"Read My Story →"`
- **Current label:** `"Get in touch"` — wrong.
- Fix: Change label text. The `→` arrow should be part of the text string, not a Lucide icon.

**Primary Button hover (spec):**
- `scale(1.02)` on hover
- Intensify gradient brightness
- Expand drop-shadow glow
- Transition: `all 0.3s cubic-bezier(0.25, 1, 0.5, 1)`
- **Current:** Only `hover:opacity-90` — no scale, no shadow, wrong easing.

**Secondary Button hover (spec):**
- `scale(1.02)` on hover
- Background fills with a soft, low-opacity wash of the primary accent color
- Text and border shift to full accent color
- **Current:** Basic `transition-colors` only — no scale, no accent fill, no color shift.

Fix for both: add Framer Motion `whileHover` props with the correct scale and transition, or use Tailwind `hover:` utilities plus inline style transitions with the specified cubic-bezier easing. Since Framer Motion is already in the stack, use `motion.a` with `whileHover={{ scale: 1.02 }}` and `transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}`.

---

## 3. Journey Section Issues

### Section Header — Wrong Copy
- **Spec:** Headline `"The Path So Far."` with gradient applied to `"The Path"`. Subtext: `"A brief look at my professional and academic foundation."`
- **Current:** Small-caps label `"My Journey"` above headline `"How I got here"` — entirely wrong copy, no gradient words, wrong subtext.
- Fix: Replace with exact spec copy. Apply `gradient-text` to `"The Path"` inline. Add the subtext paragraph beneath.

### Node Data — All Placeholder / Fabricated
- **Current `NODES` array:** Three completely made-up entries (University of Technology, AI Lab Internship, Freelance & Open Source) with wrong years, titles, and descriptions. None of this is real data.
- **Spec nodes (exact):**

  | # | Date | Big Title | Label | Org |
  |---|------|-----------|-------|-----|
  | 1 | Aug 2024 – Nov 2024 | Business Analyst | Strategic Execution | Hilti |
  | 2 | Dec 2023 – Jun 2024 | Backend Developer | Core Engineering | Foodport |
  | 3 | [Insert Date] | BSc (Hons) Artificial Intelligence | Academic Foundation | Asia Pacific University (APU) |

- Fix: Replace the entire `NODES` array with the correct data using the exact fields: `date`, `bigTitle`, `label`, `org`, `description`, `highlights[]`.

### Node Data — Missing Typed Fields
- The current node shape (`year`, `title`, `org`, `description`, `side`) doesn't support the spec's required content hierarchy. The `side` field is also obsolete since the new layout is no longer alternating.
- New node shape needed:
  ```ts
  {
    date: string           // shown in left column on desktop, inside card on mobile
    bigTitle: string       // large, bold, high-contrast role/degree name
    label: string          // pill-shaped tag (e.g. "Strategic Execution")
    org: string            // secondary title, colored with --accent-secondary
    description: string    // paragraph text
    highlights: string[]   // substrings to wrap in accent-colored <span>
  }
  ```

### Node Descriptions & Highlights — Wrong / Missing
- **Node 1 description (spec):** `"Configured technical enterprise platforms and automated core business operations. Translated user feedback and business needs into actionable development workflows, bridging the gap between strategy and technical execution."`
  - Highlight: `"automated core business operations"`
- **Node 2 description (spec):** `"Developed RESTful APIs to seamlessly connect user interfaces with backend infrastructure. Designed efficient data retrieval architectures to ensure system reliability and smooth client-server communication."`
  - Highlights: `"RESTful APIs"`, `"efficient data retrieval"`
- **Node 3 description (spec):** `"Graduated with First Class Honours. Built a strong foundation in complex problem-solving, specializing in artificial intelligence and backend orchestration."`
  - Highlight: `"First Class Honours"`
- All highlighted words should be wrapped in `<span style={{ color: 'var(--accent-secondary)' }}>`.

### Typography Hierarchy — Missing Node Label Pill & Wrong Title Structure
- **Spec:** Each card has a two-level title row:
  - `Big Title` (role/degree): large, bold, high-contrast — e.g. `"Business Analyst"`
  - `Node Label`: a pill-shaped container (`rounded-full`, subtle border + background) displayed **inline to the right** of the Big Title on desktop, and **below** the Big Title on mobile.
- **Current:** One flat `<h3>` for the title, a small `<span>` for the org — no pill label at all.
- Fix: Restructure the card header into a flex row (`flex-wrap items-center gap-2`) containing the Big Title `<h3>` and a `<span className="rounded-full px-2.5 py-0.5 text-xs ...">` pill for the label. The `flex-wrap` naturally causes the pill to drop below on narrow mobile widths.

### Organization Name — Not Styled as Secondary Accent
- **Spec:** Organization name (e.g. "Hilti", "Foodport") should be colored using the secondary accent / theme link color (`var(--accent-secondary)`).
- **Current:** Rendered in `var(--text-secondary)` — wrong color.
- Fix: Change the `org` span's color to `var(--accent-secondary)`.

### Desktop Layout — Spine Position & Date Column Are Wrong
- **Spec (Desktop):** Asymmetric layout. Spine sits at ~20–25% of the container width (off-center left). Dates are in a narrow left column, right-aligned toward the spine. Content cards occupy the remaining right side.
- **Current (Desktop):** Center spine at 50%, cards alternate left and right of the spine (symmetric layout) — this is the opposite of the spec.
- Fix: Remove the alternating `side: 'left' | 'right'` logic entirely. Replace with a two-column CSS Grid:
  - Column 1 (narrow, ~20–25%): date text, right-aligned (`text-right`)
  - The spine line sits at the boundary between the two columns (or as an absolutely positioned element near the 20–25% mark)
  - Column 2 (wide, ~75–80%): glassmorphism content cards, stacked vertically

### Mobile Layout — Dates Should Move Inside Card
- **Spec (Mobile):** Spine stays on the far-left edge. Dates move inside the content card, stacking cleanly above or below the titles.
- **Current (Mobile):** Dates are already inside the card (as `node.year`), so the date placement is partially correct. However, the date is rendered in a small all-caps accent label style — it should be a more readable date string (e.g. `"Aug 2024 – Nov 2024"`, not a year-only field).
- Fix: Ensure the mobile card renders the full `date` field (not just a year) at the top of the card content.

### Spine Node Dots — Missing Glow
- **Spec:** Nodes use the primary accent color with a **glowing drop-shadow**.
- **Current:** Nodes have the gradient background but no `filter: drop-shadow(...)` or `box-shadow` glow applied.
- Fix: Add `boxShadow: '0 0 10px var(--accent-from), 0 0 20px var(--accent-from)'` (or equivalent) to each node dot.

### Framer Motion — Scroll-Triggered Fade-Up Missing
- **Spec:** Add scroll-triggered fade-up animations on each timeline card.
- **Current:** No Framer Motion usage in the Journey component at all.
- Fix: Wrap each card in a `<motion.div>` with `initial={{ opacity: 0, y: 24 }}` and `whileInView={{ opacity: 1, y: 0 }}` with a `viewport={{ once: true }}` prop. Stagger with `transition={{ delay: index * 0.1 }}`. Wrap in `useReducedMotion` guard.

---

## 4. Awards Bento Section Issues

### Section Header — Wrong Copy & Missing Gradient/Subtext
- **Spec:** Headline `"My Awards & Recognition."` with gradient applied to `"Awards & Recognition"`. Subtext: `"Milestones in innovation, academic excellence, and competitive problem-solving."`
- **Current:** Small-caps label `"Accolades"` above headline `"Awards & Recognition"` (missing `"My"` prefix, no gradient, no subtext paragraph).
- Fix: Replace header entirely. Apply `gradient-text` to `"Awards & Recognition"` inline. Add the subtext below the headline.

### Card Data — All Fabricated / Wrong
- **Current `CARDS` array:** All four cards contain invented content (Hackathon Winner, Dean's Award, Top Contributor, Research Paper) — none of this is real.
- **Spec cards (exact):**

  | # | Label | Title | Subtitle | Description |
  |---|-------|-------|----------|-------------|
  | 1 | Innovation & Enterprise | National Finalist | Hilti ITC 2024 | "Developed an AI-powered HR system designed to strengthen enterprise talent acquisition capabilities." |
  | 2 | Health & Technology | Competitor | Medical Grand Challenge (Team CarciScan) | "Innovated at the intersection of healthcare and cutting-edge technology to tackle real-world medical challenges." |
  | 3 | Academic Excellence | First Class Honours | BSc Artificial Intelligence | "Awarded Bachelor of Computer Science, graduating with highest distinction and a deep, formalized understanding of intelligent systems." |
  | 4 | Security & Resilience | RCCE Workshop | *(none)* | "Completed the 'Attack, Protect and How to Hack' cybersecurity workshop, ensuring security is built into the foundation of my development." |

- Fix: Replace the entire `CARDS` array with the correct data.

### Card Data Shape — Missing Subtitle, Unnecessary Fields
- Current card shape has `icon`, `accent`, `body` — none of these match the spec's inner layout model.
- New shape needed:
  ```ts
  {
    label: string       // small top label, styled in var(--accent-secondary)
    title: string       // Big Title, bold, var(--text-primary)
    subtitle?: string   // optional secondary line (e.g. "Hilti ITC 2024")
    description: string // body paragraph
    colSpan: string     // Tailwind col-span class
  }
  ```
- Remove `icon`, `accent`, `rowSpan`, `body` fields entirely.

### Card Icons — Not in Spec, Should Be Removed
- **Current:** Every card has a Lucide icon (Trophy, Star, Zap, Award) inside a colored rounded box at the top.
- **Spec:** No icons. Card inner layout is strictly: label → title → subtitle → description.
- Fix: Remove all icon imports (`Trophy`, `Star`, `Zap`, `Award`) and the icon container `<div>` from the card template.

### Card 1 Accent Background — Not in Spec
- **Current:** Card 1 has `accent: true` which renders it with a solid gradient background instead of glassmorphism.
- **Spec:** All cards use the same glassmorphism base (`semi-transparent background, backdrop-filter: blur(16px), 1px border`). No card has a special gradient fill.
- Fix: Remove the `accent` boolean and the conditional gradient background logic. All four cards should render identically styled glassmorphism.

### Card Typography — Wrong Hierarchy, Missing Subtitle
- **Spec inner layout (top to bottom):** Small label (secondary accent color) → Big Title (primary text, bold) → Subtitle if present (secondary accent or muted) → Description (secondary text).
- **Current:** Icon+label row → title → body. No subtitle level exists.
- Fix: Add a `subtitle` line between the title and description, rendered in `var(--accent-secondary)` or `var(--text-secondary)`.

### Desktop Grid — Wrong `row-span` & Gap Size
- **Spec:** `grid-cols-3 gap-6`. Cards: `col-span-2`, `col-span-1`, `col-span-1`, `col-span-2`. No `row-span` on any card — all rows are equal height.
- **Current:** Card 3 incorrectly has `md:row-span-2`, making it a tall card. Spec shows a symmetric 2-row rectangle (2+1 top, 1+2 bottom). Gap is `gap-4` instead of spec's `gap-6`.
- Fix: Remove `rowSpan` from Card 3. Change `gap-4` → `gap-6`. Remove `auto-rows-[minmax(180px,auto)]` or adjust so all cards share equal row heights.

### Hover State — Completely Missing
- **Spec:** On hover: `scale(1.02)` + soft thematic glow shadow (Light: `#EFA269`; Dark: `#FFC52D`).
- **Current:** No hover effects on any card.
- Fix: Wrap each card in a `<motion.div>` with `whileHover={{ scale: 1.02 }}` and `transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}`. Add a CSS `box-shadow` on hover using a state or Framer Motion's `style` prop — in light mode: `0 0 20px rgba(239, 162, 105, 0.5)`, in dark mode: `0 0 20px rgba(255, 197, 45, 0.4)`. Use `useTheme()` to select the correct shadow color.

---

## 5. Core Capabilities Section Issues

### Section Header — Wrong Copy, Missing Gradient & Subtext
- **Spec:** Headline `"Core Capabilities."` with gradient applied to `"Capabilities"`. Subtext: `"The methodologies and instruments I use to turn strategic ideas into functional reality."` in secondary text color.
- **Current:** Small-caps label `"What I do"` above headline `"Capabilities"` — missing `"Core"` prefix, no gradient, no subtext paragraph.
- Fix: Replace header. Apply `gradient-text` to `"Capabilities"` inline. Add the subtext `<p>` beneath.

### Block Data — All Wrong (6 blocks → 3 blocks)
- **Current `SKILLS` array:** 6 completely fabricated blocks (AI & LLM Systems, Full-Stack Development, AI Strategy, Generative UI, API & Integration, MLOps & Deployment). None of these match the spec.
- **Spec:** Exactly **3 blocks**:

  | # | Title | Highlight | Tags |
  |---|-------|-----------|------|
  | 1 | Intelligent Orchestration | "multi-agent workflows" | LangGraph • OpenRouter • Model Context Protocol (MCP) • LLM Integration |
  | 2 | Resilient Infrastructure | "server-side architectures" | Backend Architecture • RESTful APIs • Database Management • System Reliability |
  | 3 | Modern Engineering & Strategy | "AI-augmented development environments" | Cursor • Prompt Strategy • Workflow Automation • Technical Scoping |

- Fix: Replace the entire `SKILLS` array with 3 blocks renamed as `BLOCKS`. Remove 6-item structure entirely.

### Block Data Shape — Missing Highlight Field, Wrong Field Names
- New block shape needed:
  ```ts
  {
    title: string        // block heading, bold, var(--text-primary)
    description: string  // paragraph with a highlighted keyword
    highlight: string    // substring to wrap in primary accent <span>
    tags: string[]       // frosted-glass pill tags at bottom
  }
  ```
- Remove the `icon` field entirely (no icons in spec).

### Block Descriptions — Wrong Copy
- **Block 1 description (spec):** `"Designing deterministic, multi-agent workflows that automate complex tasks and decision-making without sacrificing reliability."` — highlight `"multi-agent workflows"` in **primary accent** (`var(--accent-from)` or gradient text).
- **Block 2 description (spec):** `"Engineering robust server-side architectures, seamless APIs, and data pipelines that keep systems running smoothly behind the scenes."` — highlight `"server-side architectures"` in primary accent.
- **Block 3 description (spec):** `"Leveraging AI-augmented development environments for precision coding, rapid prototyping, and translating business requirements into technical execution."` — highlight `"AI-augmented development environments"` in primary accent.
- Note: Highlights in this section use **primary accent** (`var(--accent-from)`), not secondary accent. This is different from the Journey and Awards sections.

### Block Icons — Not in Spec, Should Be Removed
- **Current:** Every block has a Lucide icon (Brain, Code2, BarChart3, Layers, Globe, Cpu) in a gradient box.
- **Spec:** No icons. Card inner layout is: title → description (with highlight) → frosted-glass tags at bottom.
- Fix: Remove all icon imports and icon container `<div>`.

### Desktop Grid — 6-col layout vs 3-col single row
- Current grid has 6 items in `md:grid-cols-3`, creating a 2-row grid.
- Spec: 3 cards in a single row (`grid-cols-3`, 1 row). Remove extra blocks, not the grid.

### Mobile Carousel — Card Width Wrong
- **Spec:** Cards should be `~85vw` wide on mobile.
- **Current:** Fixed `w-[280px]` — too narrow on most phones.
- Fix: Change to `w-[85vw]` with `snap-center` (or `snap-start`). Also add `scroll-pl-4` to the container for left padding on scroll.

### Toolkit Tags — Wrong Styling & Missing Hover Glow
- **Spec:** Tags are "interactive, frosted-glass pill buttons (high blur, low opacity). On hover, text/border subtly glows with the primary accent color."
- **Current:** Tags use `var(--background)` fill with a border — not frosted-glass. No hover effect.
- Fix:
  - Add `backdropFilter: 'blur(12px)'` and a lower-opacity surface background to each tag.
  - On hover, transition `color` and `borderColor` to `var(--accent-from)`.
  - Can be done with CSS `transition-colors` and a hover state via `onMouseEnter`/`onMouseLeave` or a Tailwind group approach.

---

## 6. Footer Issues

### LinkedIn URL — Wrong
- **Current:** `href="https://linkedin.com/in/samsonlai"` — incorrect profile.
- **Correct:** `href="https://www.linkedin.com/in/samson-lai-942a3b259"`
- Fix: Update the `href` in the `SOCIAL` array.

### Email Address & Link Behavior — Change to Gmail Web
- **Current:** `href="mailto:samsonlai020222@gmail.com"` — opens native email client, which fails for users without one configured.
- **Fix:** Change href to `https://mail.google.com/mail/?view=cm&to=samsonlai020222@gmail.com` so clicking opens a Gmail compose window in the browser. Keep `target="_blank" rel="noopener noreferrer"`.

### Social Link Tooltips — Missing
- **Requirement:** Add tooltips to the GitHub, LinkedIn, and Email icon buttons so hovering reveals the label name.
- **Current:** Only `aria-label` is set — no visible tooltip.
- Fix: Add a simple CSS tooltip to each icon button. Recommended approach: wrap each `<a>` in a `relative` container and add an absolutely positioned `<span>` that appears on `group-hover`. Example structure:
  ```tsx
  <div className="relative group">
    <a ...>{icon}</a>
    <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
         style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text-primary)', whiteSpace: 'nowrap' }}>
      {label}
    </span>
  </div>
  ```
- The overall footer layout and brand/copyright design should remain as-is — the current design is intentional and approved.

---

## 7. 
