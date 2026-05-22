# Personal Portfolio - Implementation Plan

## 1. Project Overview
A premium personal portfolio for an AI Developer & Strategist. Features a "Thematic Dual-Mode System" (Light/Dark) with interactive WebGL backgrounds, Apple-style UI components, and strict mobile responsiveness.

## 2. Tech Stack & Optimization
* **Framework:** Next.js (App Router, React)
* **Styling:** Tailwind CSS (Note: Stick to standard `border-radius: 24px` for structural stability over complex clip-path squircles).
* **Animations:** Framer Motion (Must respect `prefers-reduced-motion` for accessibility).
* **3D / WebGL:** Three.js + React Three Fiber. **CRITICAL:** All components containing R3F `<Canvas>` must be imported using `next/dynamic` with `ssr: false` to prevent hydration errors and optimize initial bundle size.
* **Theme Management:** `next-themes` (Default to `system`, enable `disableTransitionOnChange` to prevent load flashing).
* **Typography:** Use `next/font/google` configuring **Inter** as the primary global sans-serif font for maximum legibility and the premium Apple aesthetic.
* **Icons:** `lucide-react`

## 3. Thematic Design System

### ☀️ Light Mode: "Fresh Summer Water & Citrus"
* **Background:** `#EAF4F4`.
* **3D Canvas:** Custom GLSL ShaderMaterial on a plane geometry to simulate undulating water (requires vertex displacement).
* **Cursor:** DOM-based overlay. A continuous, subtle, low-opacity CSS ripple that trails the cursor, reinforcing the water metaphor. CRITICAL: Must be explicitly disabled on mobile/touch devices (e.g., using `@media (pointer: coarse)` or screen size `<768px`).
* **Surface/Cards:** `#FFFFFF` (40% opacity, glassmorphism blur).
* **Primary Text:** `#293D36`. Accents: Gradient `#EFA269` to `#FEA84B` / Solid `#C9AA81`.

### 🌙 Dark Mode: "Midnight Ocean & Fireflies"
* **Background:** `#081326`.
* **3D Canvas:** Particle system (`THREE.Points`). 
* **Cursor:** WebGL-integrated. Acts as a light source/raycaster that gently repels nearby particles.
* **Surface/Cards:** `#1A2B4C` (glassmorphism blur).
* **Primary Text:** `#E7F1FF`. Accents: Gradient `#FFC52D` to `#FFD66A` / Solid `#6C9EB3`.

## 4. Phased Implementation Strategy

### Phase 1: Environment & Foundation
* Initialize Next.js, Tailwind, and `next-themes` (Default: `system`).
* Set up global CSS variables for Light/Dark palettes.
* Build the `Component 1: Navigation Bar`.
* **Sub-task:** Implement the mobile "sliding right-side sheet" nav (requires focus trap and close-on-click-outside logic).

### Phase 2: Static Layout Construction (Mobile-First)
* Build the structural layout for all components (Hero, Journey, Awards Bento, Capabilities Carousel, Footer).
* **Awards (Comp 4) Bento Blueprint:** 3-column CSS Grid on desktop. Card 1: `col-span-2`. Card 2: `col-span-1`. Card 3: `col-span-1, row-span-2` (tall). Card 4: `col-span-2` (fills remaining space). On mobile, revert to a standard vertical `flex-col`.
* Ensure capabilities section uses `snap-x mandatory` for the mobile horizontal scroll.

### Phase 3: Framer Motion & Micro-Interactions
* Wrap UI elements in `motion.div`.
* Add `scale(1.02)` hover states.
* Implement scroll-triggered fade-ups.
* **Sub-task:** Wrap all animations in a `useReducedMotion` hook check to disable them gracefully on low-power devices.

### Phase 4: WebGL Backgrounds & Complex Logic (React Three Fiber)
* Set up dynamic imports for the 3D Canvas.
* **Task A (Dark Mode):** Build the `THREE.Points` particle system and bind the WebGL raycaster cursor logic for particle repulsion.
* **Task B (Light Mode):** Write the GLSL vertex/fragment shaders for the water plane. Implement the separate DOM-based continuous ripple cursor logic, ensuring it is unmounted/hidden on mobile devices.

### Phase 5: Performance Optimization & Mobile Fallbacks
* Implement a `useMediaQuery` hook.
* **Mobile Fallback:** Unmount the heavy R3F `<Canvas>` entirely on screens `<768px`. Replace with lightweight CSS mesh gradients and static particles.