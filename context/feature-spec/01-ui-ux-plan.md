System & Layout Role: Act as an expert UI/UX developer and designer specialized in the modern Apple aesthetic. Generate a premium, highly polished personal portfolio landing page with full responsiveness and a highly customized "Thematic" light/dark mode system. 

Global Theme & Interactive Backgrounds (Thematic Dual-Mode System):
Implement a thematic light/dark switch that changes the entire mood of the site. Use a premium sans-serif typography system with generous whitespace, high contrast hierarchy, and sleek tracking. 
* Desktop Interactive Background (three.js): Implement a lightweight canvas background. 
    * ☀️ Light Mode ("Fresh Summer"): #EAF4F4 background. A gentle, undulating sine-wave plane mimicking a sunlit pool. The custom CSS cursor leaves a faint, quick-fading trail of tiny white "bubbles". Primary Text: #293D36. Accents: #EFA269 to #FEA84B gradient.
    * 🌙 Dark Mode ("Midnight Ocean"): #081326 background. A particle system of slowly drifting, pulsing points colored in #E7F1FF and #FFC52D (fireflies). The cursor acts as a soft gold light that gently repels nearby particles. Primary Text: #E7F1FF. Accents: #FFC52D to #FFD66A gradient.
* Mobile Performance Fallback (<768px): Disable all cursor-tracking math. Light mode falls back to a slow CSS mesh gradient; Dark mode keeps simple floating CSS particles.

Component 1: Floating Responsive Navigation Bar (Sticky Top)
* Create a centered, floating pill-shaped header with a glassmorphism effect (backdrop-filter: blur(16px), subtle border).
* Left: Circular avatar slot (acts as 'Home').
* Center (Desktop Only): Text links: "About", "Projects", "Playground", "Contact". 
* Active State: Highlighted with a pill-shaped background using the theme's Primary Accent gradient and contrasting text.
* Right: Theme toggle switch (Moon/Sun icon).
* Mobile Behavior (<768px): Hide center links. Display a hamburger menu triggering a sliding right-side sheet.

Component 2: Section 1 — The Hero Intro
* Layout (Desktop): Full-height (vh-100), two-column asymmetrical layout. Left column holds a large circular avatar with a subtle, multi-layered glowing border. Right column vertically stacks content.
* Layout (Mobile): Vertical stack. Center avatar at the top (scaled to 70%), followed by left-aligned text and stacked buttons.
* Content: 
    * Status Pill (Top): "AI Developer & Strategist" with a pulsing dot.
    * Headline: "Hi, I'm Samson. Engineer by trade. Strategist by nature." Apply the primary gradient to "Engineer" and "Strategist". 
    * Sub-headline: "I am a recent AI graduate who loves building beneath the surface. From engineering resilient backend architectures to orchestrating multi-agent workflows, I turn complex technical challenges into intelligent, real-world solutions." (Highlight "backend architectures" and "multi-agent workflows" in secondary accent color: Light #C9AA81 | Dark #6C9EB3).
* CTAs (Button Hover Dynamics):
    * Primary ("View My Work"): Gradient background. On hover: scale(1.02), intensify gradient brightness, expand drop shadow glow. Transition: all 0.3s cubic-bezier(0.25, 1, 0.5, 1).
    * Secondary ("Read My Story →"): Glassy outline. On hover: scale(1.02), background fills with a soft, low-opacity wash of the primary accent color, text/border shift to full accent color.

Component 3: Section 2 — My Journey (Timeline)
* Layout (Desktop): Vertical, staggered timeline. Central semi-transparent spine (Light: watery blue; Dark: muted navy). Glassmorphism cards alternate Left/Right.
* Layout (Mobile): Shift spine to far-left edge. Stack all cards vertically on the right.
* Nodes & Animation: Nodes use the primary accent color with a glowing drop-shadow. Add scroll-triggered fade-up animations.
* Content: Headline "The Path So Far." (Gradient on "The Path"). Subtext: "A brief look at my professional and academic foundation."
    * Node 1: "Strategic Execution" | "Business Analyst | Hilti • Aug 2024 – Nov 2024". (Highlight "automated core business operations").
    * Node 2: "Core Engineering" | "Backend Developer | Foodport • Dec 2023 – Jun 2024". (Highlight "RESTful APIs" and "efficient data retrieval").
    * Node 3: "Academic Foundation" | "BSc (Hons) Artificial Intelligence | Asia Pacific University (APU)". (Highlight "First Class Honours").

Component 4: Section 3 — My Awards (Bento Grid)
* Layout (Desktop): CSS Grid Bento. Card 1 spans 2 columns wide. Cards 2, 3, 4 are mixed sizes fitting a cohesive rectangle. 24px squircle radiuses.
* Layout (Mobile): Disable CSS Grid. Stack all cards into a single vertical column (flex-col).
* Hover State: Glassmorphism base. On hover: smooth scale(1.02) and cast a soft thematic glow (Light: #EFA269 shadow; Dark: #FFC52D shadow).
* Content: Headline "My Awards & Recognition." (Gradient on "Awards & Recognition"). Subtext: "Milestones in innovation, academic excellence, and competitive problem-solving."
    * Card 1: "Finalist" | "Hilti ITC 2024 (Team VeraxAI)". (Highlight "AI-powered HR system").
    * Card 2: "3rd Prize" | "Medical Grand Challenge (Team CarciScan)". (Highlight "intersection of healthcare").
    * Card 3: "First Class Honours" | "BSc Artificial Intelligence". (Highlight "highest distinction").
    * Card 4: "RCCE Workshop". (Highlight "built into the foundation").

Component 5: Section 4 — Core Capabilities
* Layout (Desktop): Clean 3-Column Feature Grid. Equal height cards, 24px radiuses.
* Layout (Mobile): Horizontal swipeable carousel. Use flex-row, overflow-x-auto, scrollbar-width: none, and snap-x mandatory. Cards should be ~85vw wide and snap-center.
* Tags: Frosted-glass pill buttons at the bottom. On hover, text/border subtly glows with the primary accent color.
* Content: Headline "Core Capabilities." (Gradient on "Capabilities").
    * Block 1 (Intelligent Orchestration): Highlight "multi-agent workflows". Tags: LangGraph • OpenRouter • Model Context Protocol (MCP) • LLM Integration.
    * Block 2 (Resilient Infrastructure): Highlight "server-side architectures". Tags: Backend Architecture • RESTful APIs • Database Management • System Reliability.
    * Block 3 (Modern Engineering & Strategy): Highlight "AI-augmented development environments". Tags: Claude Code • Cursor • Harness Engineering • Workflow Automation • Technical Scoping.

Component 6: Section 5 — The Footer (CTA)
* Layout (Desktop): Minimalist full-width footer, faint 1px top border. Left-aligned copyright, Right-aligned nav links.
* Layout (Mobile): Vertical stack. Center contact links in a row, copyright centered underneath.
* Aesthetics: Solid, formal typography (14px). Hovering over links transitions text to the primary accent color.
* Content: Left: "© 2026 Samson. Crafted with precision." | Right: "Email", "LinkedIn", "GitHub".