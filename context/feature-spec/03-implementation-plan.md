# Master Blueprint: The "Contact" Page

---

## 1. Directory & File Structure

```
app/
  contact/
    page.tsx                    ← Server Component — full-page shell + background decor

components/
  contact/
    SocialLinks.tsx             ← 'use client' — Framer Motion stagger + hover on cards
```

**Rules:**
- `page.tsx` handles all static markup: heading, subtitle, HUD label, and background decorations. It imports `<SocialLinks>` as its only interactive child.
- `SocialLinks.tsx` is the only `'use client'` boundary — it owns all animation state.
- No new libraries. Icons use `lucide-react` (already installed): `Github`, `Linkedin`, `Mail`, `ArrowUpRight`.

---

## 2. Component Interfaces

```ts
// page.tsx
// No props — self-contained page.

// SocialLinks.tsx
// No props — contact data is defined as a static const array inside the file.
```

---

## 3. Shared Design Tokens (Reference)

All values come from `app/globals.css`. Do **not** hardcode hex values.

| Token                  | Light Mode                     | Dark Mode                      |
|------------------------|--------------------------------|--------------------------------|
| `--background`         | `#EAF4F4`                      | `#081326`                      |
| `--surface`            | `rgba(255,255,255,0.62)`       | `rgba(26,43,76,0.74)`          |
| `--surface-solid`      | `#FFFFFF`                      | `#1A2B4C`                      |
| `--text-primary`       | `#1C453C`                      | `#E7F1FF`                      |
| `--text-secondary`     | muted warm gray                | muted cool blue                |
| `--accent-from`        | `#FF9533`                      | `#E59400`                      |
| `--accent-to`          | `#FFCE54`                      | `#FFE270`                      |
| `--accent-secondary`   | `#C9AA81`                      | `#6C9EB3`                      |
| `--border`             | semi-transparent warm gray     | semi-transparent cool blue     |
| `--card-active-glow`   | warm amber tint                | amber glow                     |

**Glassmorphism base** (apply verbatim to secondary social cards):
```css
background: var(--surface);
backdrop-filter: blur(16px);
-webkit-backdrop-filter: blur(16px);
border: 1px solid var(--border);
border-radius: 24px; /* rounded-3xl */
box-shadow: inset 0 1px 1px rgba(255,255,255,0.18);
```

**All social cards** (uniform glass style — no primary distinction):
```css
background: var(--surface);
backdrop-filter: blur(16px);
-webkit-backdrop-filter: blur(16px);
border: 1px solid var(--border);          /* → accent-from tint on hover */
border-radius: 24px;
box-shadow: inset 0 1px 1px rgba(255,255,255,0.18);   /* → + accent glow on hover */
```

**Gradient text** (for the page headline — matches Hero `Engineer`/`Strategist` exactly: classes only, no inline filter):
```tsx
<h1 className="gradient-text text-glow text-4xl md:text-5xl font-bold tracking-tight">
  Get in Touch
</h1>
```
The `text-glow` class applies `drop-shadow(0 0 15px rgba(255,255,255,0.9))` in light mode and `rgba(0,0,0,0.8)` in dark mode — the same subtle white/dark bloom used on "Engineer" and "Strategist".

---

## 4. Implementation Phases

### Phase A — Static Structure (build first, no animations)
1. Create `app/contact/page.tsx` — full-page shell with background decorations, HUD status label, heading, subtitle, and `<SocialLinks />`.
2. Build `SocialLinks.tsx` — static markup for all three social cards with correct glass/primary styling.

### Phase B — Interactivity & Animations
1. `SocialLinks.tsx` — add Framer Motion `staggerChildren` container + `whileInView` reveal, `useReducedMotion` guard.
2. `SocialLinks.tsx` — add `whileHover` lift + glow transition on each card.
3. `page.tsx` — confirm `animate-pulse` on HUD status dot and particle decorations render correctly.

### Phase C — Polish
- Verify responsiveness at 375 px, 768 px, 1280 px.
- Confirm `useReducedMotion` disables all animations cleanly.
- Confirm all links open correctly (GitHub in new tab, LinkedIn in new tab, Email via `mailto:`).
- Run `tsc --noEmit` before committing.

---

## 5. Page Specification

### `app/contact/page.tsx` (Server Component)

**Layout shell:**
```tsx
<main className="relative min-h-[calc(100vh-80px)] flex flex-col items-center justify-center overflow-hidden px-4 md:px-8">
```
- Centers content vertically within the viewport below the Navbar.
- `overflow-hidden` keeps decorative orbs clipped.

**Background decorations (all `absolute pointer-events-none`, placed before content `z-0`):**

1. **Dot grid** (full-page subtle texture, both modes):
   ```tsx
   <div
     className="absolute inset-0 opacity-[0.03]"
     style={{
       backgroundImage: 'radial-gradient(var(--text-primary) 1px, transparent 1px)',
       backgroundSize: '16px 16px',
     }}
   />
   ```

2. **Top-right accent orb** (both modes, CSS-variable-aware):
   ```tsx
   <div
     className="absolute -top-24 -right-24 w-[500px] h-[500px] rounded-full blur-3xl"
     style={{ background: 'radial-gradient(circle, color-mix(in srgb, var(--accent-from) 12%, transparent), transparent 70%)' }}
   />
   ```

3. **Bottom-left secondary orb**:
   ```tsx
   <div
     className="absolute -bottom-24 -left-24 w-[400px] h-[400px] rounded-full blur-3xl"
     style={{ background: 'radial-gradient(circle, color-mix(in srgb, var(--accent-secondary) 8%, transparent), transparent 70%)' }}
   />
   ```

4. **Dust particles** — 3 tiny accent dots at fixed positions, `animate-pulse` with staggered delays:
   ```tsx
   <div className="absolute top-[20%] right-[18%] w-1.5 h-1.5 rounded-full animate-pulse"
     style={{ background: 'var(--accent-from)', opacity: 0.5, animationDelay: '0s' }} />
   <div className="absolute top-[70%] left-[14%] w-1 h-1 rounded-full animate-pulse"
     style={{ background: 'var(--accent-secondary)', opacity: 0.4, animationDelay: '1.2s' }} />
   <div className="absolute top-[35%] left-[8%] w-1 h-1 rounded-full animate-pulse"
     style={{ background: 'var(--accent-from)', opacity: 0.3, animationDelay: '0.6s' }} />
   ```

**Content wrapper** (`relative z-10`):
```tsx
<div className="relative z-10 flex flex-col items-center w-full max-w-2xl mx-auto">
  {/* HUD Status Label */}
  {/* Heading + Subtitle */}
  {/* SocialLinks */}
</div>
```

**HUD Status Label** (above heading, same pattern as Card1/Card4 system labels):
```tsx
<div className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full border"
  style={{ background: 'color-mix(in srgb, var(--surface) 80%, transparent)', borderColor: 'var(--border)' }}>
  <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: 'var(--accent-from)' }} />
  <span className="font-mono text-[10px] tracking-widest uppercase" style={{ color: 'var(--accent-from)' }}>
    Secure_Channel // Active
  </span>
</div>
```

**Heading block** (`text-center space-y-3 mb-12`):
- `<h1>`: `"Get in Touch"` — `gradient-text text-glow text-4xl md:text-5xl font-bold tracking-tight`. No inline halo filter — matches Hero `Engineer`/`Strategist` pattern exactly.
- `<p>`: `"Feel free to connect with me via social media or email."` — `text-sm whitespace-nowrap`, `color: var(--text-secondary)`. Single line on all desktop breakpoints; `text-sm` matches About page subtitles.

---

### `components/contact/SocialLinks.tsx` (`'use client'`)

**State:**
```ts
const shouldReduceMotion = useReducedMotion();
```
No local `useState` needed — purely presentational with animation.

**Contact data:**
```ts
const CONTACTS = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/Samson0222',
    Icon: GithubIcon,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/samson-lai-942a3b259',
    Icon: LinkedinIcon,
  },
  {
    id: 'email',
    label: 'Email',
    href: 'https://mail.google.com/mail/?view=cm&to=samsonlai020222@gmail.com',
    Icon: Mail,
  },
] as const
```
Note: `Github` and `Linkedin` do not exist in this project's lucide-react version — use inline SVGs (paths copied from `Footer.tsx`). `Mail` and `ArrowUpRight` from lucide-react are fine.

**Container** — Framer Motion stagger wrapper:
```tsx
<motion.div
  className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full"
  variants={{ visible: { transition: { staggerChildren: shouldReduceMotion ? 0 : 0.1 } } }}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, margin: '-60px' }}
>
```

**Item variants:**
```ts
const itemVariants = {
  hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 1, 0.5, 1] } },
};
```

**Each card** (`<motion.a>` with `href`, `target="_blank" rel="noopener noreferrer"` for GitHub + LinkedIn, no `target` for `mailto:`):
```tsx
<motion.a
  variants={itemVariants}
  whileHover={shouldReduceMotion ? {} : { y: -4, scale: 1.02 }}
  transition={{ duration: 0.25, ease: [0.25, 1, 0.5, 1] }}
  className="group flex items-center gap-4 w-full sm:w-[220px] p-5 rounded-3xl transition-all duration-300 cursor-pointer"
  style={
    item.primary
      ? {
          background: 'linear-gradient(135deg, var(--accent-from), var(--accent-to))',
          boxShadow: '0 0 32px color-mix(in srgb, var(--accent-from) 25%, transparent), 0 8px 24px rgba(0,0,0,0.10)',
          border: 'none',
        }
      : {
          background: 'var(--surface)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid var(--border)',
          boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.18)',
        }
  }
>
```

**Card internals:**
```
[Icon 20px]  [Label]  [ArrowUpRight — appears on hover]
```

- **Icon tile**: `ecosystem-icon-tile w-9 h-9 rounded-xl flex items-center justify-center shrink-0` — matches About page ecosystem card icon tiles exactly (white bg light / dark navy bg dark mode).
  - **GitHub**: `<GithubIcon className="ecosystem-devicon ecosystem-devicon-invert-dark" size={20} />` from `@dev.icons/react` — black in light mode, white-inverted in dark.
  - **LinkedIn**: Inline SVG `fill="#0077B5"` — LinkedIn original blue, visible on both tile backgrounds.
  - **Email**: `<GoogleGmail size={20} />` from `@dev.icons/react` — full-color Gmail icon.
  - Note: `Linkedin`/`Github` do **not** exist in this project's lucide-react version. Use `@dev.icons/react` (already imported by EcosystemSection) instead.
- **Label**: `text-sm font-semibold`, `color: var(--text-primary)`. No sub-label/handle.
- **Arrow** (`<ArrowUpRight size={14} />` from lucide-react): `color: var(--accent-from)`. Slides in diagonally on hover via `opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 -translate-y-1 group-hover:translate-y-0 transition-all duration-200`.

**Hover state** — managed via `hoveredId` state (`useState<string | null>(null)`) with `onMouseEnter`/`onMouseLeave`:
- Border: `1px solid color-mix(in srgb, var(--accent-from) 25%, transparent)`
- Box shadow: `inset 0 1px 1px rgba(255,255,255,0.18), 0 0 20px color-mix(in srgb, var(--accent-from) 10%, transparent)`

---

## 6. Responsive Behavior

| Breakpoint | Button layout        | Button width   |
|------------|----------------------|----------------|
| `< 640px`  | `flex-col` stacked   | `w-full`       |
| `≥ 640px`  | `flex-row` side by side | `w-[220px]` each |

On mobile, full-width buttons read cleanly as a stacked list. On desktop they form a centered horizontal trio.

---

## 7. Copy & Links

| Field     | Value                                           |
|-----------|-------------------------------------------------|
| Heading   | `Get in Touch`                                  |
| Subtitle  | `Feel free to connect with me via social media or email.` |
| HUD label | `Secure_Channel // Active`                      |
| GitHub    | `https://github.com/Samson0222`                 |
| LinkedIn  | *(replace with real LinkedIn URL)*              |
| Email     | `mailto:samsonlai020222@gmail.com`              |
| Email handle | `samsonlai020222@gmail.com`                  |

---

## 8. What the Demo Does vs. What This Plan Changes

| Demo                                  | This Plan                                                         |
|---------------------------------------|-------------------------------------------------------------------|
| Hardcoded `#111111` dark background   | `--background` CSS variable — adapts to both light and dark modes |
| LinkedIn-blue `#0077B5` primary btn   | Accent gradient (`--accent-from → --accent-to`) — on-brand        |
| No glass morphism on secondary btns   | Full `backdrop-blur(16px)` + `--surface` glass card on GitHub/Email |
| No sub-labels on buttons              | Monospace handle/email below each label — richer information density |
| No hover state beyond CSS             | Framer Motion `whileHover` lift + conditional glow shadow          |
| No stagger entrance animation         | `staggerChildren` `whileInView` reveal                             |
| No HUD system label                   | Pulsing `Secure_Channel // Active` chip above heading              |
| Static inline SVG icons               | `lucide-react` icons (already installed)                           |
| No `ArrowUpRight` affordance          | Appears on hover — signals clickability                            |
