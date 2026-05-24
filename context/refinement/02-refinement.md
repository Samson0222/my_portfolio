There are several issues that might need you to help me to refine and fix. Let's do it one by one. 

# Global Color, Navbar, and Responsive Refinements

Please execute the following UI/UX refinements across the global color scheme, the Navigation Bar, and the responsive layout behavior.

## 1. Color Scheme & Typography Refinements
### Light Mode
* **Action:** Deepen the primary text color to a richer, more obvious green. 
    * Update the Light Mode primary text variable/class to `#15332D`.
* **Action:** Increase the contrast of the primary gradient.
    * Update the gradient sequence to: `from-[#E37A2C] to-[#FEB45E]`.

### Dark Mode
* **Action:** Increase the contrast of the primary gradient.
    * Update the gradient sequence to: `from-[#E59400] to-[#FFE270]`.

### Global Contrast (Shadows)
* **Action:** Improve text readability on top of active gradient elements in **BOTH** Light and Dark modes.
    * Add a dark text-shadow (e.g., `[text-shadow:0_2px_4px_rgba(0,0,0,0.6)]`) to any `text-white` element that sits inside the active gradient buttons (Hero CTA) or active navbar pills.

## 2. Navigation Bar Enhancements
* **Global Persistence & Routing:** * Move the Navbar into `app/layout.tsx` so it persists across all sub-pages.
    * Implement `usePathname()` from `next/navigation` to dynamically check the current route and correctly apply the "active" gradient pill state to the corresponding nav link.
* **Mobile Layout Width:** * Ensure the mobile navbar spans `w-[90vw]` or `w-full max-w-md`.
    * Use `justify-between` to strictly enforce that the Avatar stays on the absolute left, and the Theme Toggle & Hamburger Menu stay on the absolute right.
* **Desktop Hover & Active States:** * Default state for inactive navigation items: `opacity-60`. 
    * Hover state for inactive items: transition to `opacity-100`.
    * **CRITICAL:** The currently "active" item must remain at `opacity-100` permanently, overriding the default `opacity-60`. When an item is active, force the text color to `text-white` with the text-shadow mentioned above.

## 3. Tablet / Half-Screen Responsive Fix
* **Navbar Breakpoint:** Confirm that desktop text links only collapse into the hamburger menu at the `<768px` (`md:`) breakpoint. 
* **Hero Content Alignment:** * When the screen is too narrow for the 2-column layout but larger than a phone (tablet view), shift the layout to a vertical stack (`flex-col`).
    * **CRITICAL:** When stacked vertically, all elements below the Avatar (Status Pill, Headline, Description, Buttons) must automatically center. Use `text-center`, `items-center`, and `justify-center` for the flex row containing the buttons to ensure perfect symmetry until it returns to the desktop 2-column layout.

# Hero Section Refinements

Please execute the following UI/UX refinements on the Hero Section (`Component 2`). 

## 1. Top Status Bar (Layout & Content Shift)
* **Action:** Remove the "AI Developer & Strategist" pill from the right-hand text column.
* **New Layout:** Move this pill to the absolute top center of the entire Hero Section container (above the 2-column grid/flex layout). Ensure it centers properly when the layout stacks to `flex-col` on tablet/mobile.
* **Content:** Change the text to "Available for new opportunities" with the existing pulsing indicator dot.

## 2. Avatar Restyling & 3D Interaction
* **Action:** Remove all placeholder text. The container will remain an **empty placeholder** for now. Style the empty container with a subtle inner gradient or glassmorphism effect so it looks intentional.
* **Shape:** Change from `rounded-full` to a sleek rounded rectangle (`rounded-3xl` or `rounded-[32px]`) with a 1:1 or 4:5 aspect ratio.
* **Interaction (3D Tilt):** * Implement a 3D hover tilt effect using Framer Motion (`rotateX`, `rotateY`).
    * **CRITICAL:** The parent wrapper must have a CSS perspective applied (e.g., `style={{ perspective: 1000 }}`) for the 3D effect to render.
    * Wrap the animation logic in a `useReducedMotion` check. If true, disable the tilt effect.

## 3. Headline Typography & Spacing
* **Action:** Reduce the overall font size of the `h1` headline (e.g., `text-5xl` or `text-6xl` on desktop).
* **Line Breaks:** Wrap lines in `<span className="block">` to force this exact break:
    * Line 1: "Hi, I'm Samson."
    * Line 2: "Engineer by trade. Strategist by nature." (Keep the primary gradient on "Engineer" and "Strategist").

## 4. Description Update & Typography
* **Action:** Reduce description font size to match the secondary title size used in the Timeline (`text-sm` or `text-base`).
* **New Copy:** "I am a recent AI graduate with First Class Honours who thrives on building complex systems beneath the surface. My focus lies in orchestrating intelligent multi-agent workflows and engineering highly resilient backend architectures. By blending advanced server-side automation with a sharp business analyst mindset, I translate ambitious strategic goals into secure, deterministic digital solutions."
* **Highlights:** Apply BOTH the secondary accent color (`var(--accent-secondary)`) AND `font-medium` to these phrases:
    * "First Class Honours"
    * "intelligent multi-agent workflows"
    * "resilient backend architectures"
    * "secure, deterministic digital solutions"

## 5. CTA Buttons Layout (Explicit Sizing)
* **Desktop:** Increase horizontal gap to `gap-6` or `gap-8`.
* **Mobile (Side-by-Side):** * Buttons MUST remain on the same horizontal line (`flex-row`) on mobile.
    * Use explicit responsive typography and padding to prevent overflow: `text-xs px-3 py-2` on mobile, scaling up to `sm:text-sm` and `md:text-base px-6 py-3` on desktop.

# Timeline Component (My Journey) Refinements

Please update the ordering and the dates for the "My Journey" timeline (`Component 3`) to follow standard reverse-chronological order based on the End Date. 

## 1. Reorder Nodes
Swap the positions of the nodes so the most recently completed milestone is at the top. The new order is:
* **Node 1:** Academic Foundation (APU)
* **Node 2:** Strategic Execution (Hilti)
* **Node 3:** Core Engineering (Foodport)

## 2. Update Content & Dates
Update the exact text for the reordered nodes to include the correct overlapping dates:

* **Node 1 (Top):** * Date: `Nov 2022 – Dec 2025`
    * Big Title: `BSc (Hons) Artificial Intelligence` | Label: `Academic Foundation`
    * Secondary Title: `Asia Pacific University (APU)`
    * Description: `Graduated with First Class Honours. Built a strong foundation in complex problem-solving, specializing in artificial intelligence and backend orchestration.` (Highlight: "First Class Honours").

* **Node 2 (Middle):** * Date: `Aug 2024 – Nov 2024`
    * Big Title: `Business Analyst` | Label: `Strategic Execution`
    * Secondary Title: `Hilti`
    * Description: `Configured technical enterprise platforms and automated core business operations. Translated user feedback and business needs into actionable development workflows, bridging the gap between strategy and technical execution.` (Highlight: "automated core business operations").

* **Node 3 (Bottom):** * Date: `Dec 2023 – Jun 2024`
    * Big Title: `Backend Developer` | Label: `Core Engineering`
    * Secondary Title: `Foodport`
    * Description: `Developed RESTful APIs to seamlessly connect user interfaces with backend infrastructure. Designed efficient data retrieval architectures to ensure system reliability and smooth client-server communication.` (Highlight: "RESTful APIs" and "efficient data retrieval").

# Awards Section (Infinite 3D Carousel) Refinement

Please completely rebuild the "My Awards" section (`Component 4`) as an infinite-looping centered carousel with premium certificate-style flip cards.

## 1. Layout — Infinite Centered Carousel
* **All viewports:** Single horizontal carousel. Active center card at `scale: 1`, `opacity: 1`. Adjacent cards at `scale: 0.85`, `opacity: 0.5`. Cards beyond offset ±1 invisible.
* **Card dimensions:** `w-[320px] h-[480px]`, `rounded-3xl`.
* **Navigation:** Prev/Next circular glassmorphism buttons. Dot indicator row below. Click side card → carousel snaps to it. Navigate away → auto-unflip active card.
* **Infinite loop:** `getOffset(i, active)` with modulo normalization. `setActiveIndex(prev => ((prev + dir) % N + N) % N)`.

## 2. 3D Flip Interaction
* **Trigger:** `onClick` on the active card only. Inactive cards navigate on click.
* **DOM structure:** perspective wrapper → `preserve-3d` motion.div → front/back faces with `backfaceVisibility: hidden`. Back face at `transform: rotateY(180deg)`.
* **Accessibility:** `useReducedMotion` → `transition={{ duration: 0 }}` on both carousel slide and flip.

## 3. Premium Card Aesthetics
* **Background:** Fixed `#f2f8f8` on both front and back (certificate aesthetic, not theme-aware).
* **Text:** Hardcoded for `#f2f8f8` readability — title `#15332D`, description `rgba(21,51,45,0.65)`, accents `#C9AA81`.
* **Watercolor blobs:** Two `blur-3xl` radial gradient divs at opposing corners — warm amber `rgba(255,200,120,0.12)` and cool teal `rgba(100,190,210,0.10)`.
* **Inset border frame:** `inset: 16px`, `1px solid rgba(201,170,129,0.35)`, `rounded-2xl`, `overflow-hidden`. Contains `.award-glare` sweep.
* **Glare sweep:** `.award-glare` in `globals.css` — diagonal `28%`-wide white gradient, `animation: award-glare-sweep 5s ease-in-out infinite`.
* **Corner ornaments:** `<CornerOrnament />` SVG component at top-left (0°) and bottom-right (180°). Fine botanical line art, `#C9AA81`, `opacity: 0.65`.

## 4. Front Face
* `flex flex-col items-center justify-center`, centered in card.
* Icon: lucide-react, `size={36}`, `strokeWidth={1.4}`, `color="#C9AA81"`. Inside radial glow circle.
* Category label: `text-xs font-semibold tracking-widest uppercase`, `#15332D`.
* "Click to read more" — italic, `#C9AA81`, `opacity: 0.75`, only on active card.

## 5. Back Face
* `flex flex-col justify-center flex-1 px-10 gap-4`.
* Title (`text-2xl font-bold`, `#15332D`) → Subtitle (`text-sm`, `#C9AA81`, conditional) → divider (`w-12 h-px`, `#C9AA81`) → Description (`text-sm leading-relaxed`, `rgba(21,51,45,0.65)`).

## 6. Exact Content Mapping
* **Card 1:** `<Lightbulb />` | `Innovation & Enterprise` / `Finalist` | `Hilti ITC 2024` | `Developed an AI-powered HR system...`
* **Card 2:** `<HeartPulse />` | `Health & Technology` / `3rd Prize` | `Medical Grand Challenge` | `Innovated at the intersection...`
* **Card 3:** `<GraduationCap />` | `Academic Excellence` / `First Class Honours` | `BSc Artificial Intelligence` | `Awarded Bachelor of Computer Science...`
* **Card 4:** `<ShieldCheck />` | `Security & Resilience` / `RCCE Workshop` | *(No Subtitle)* | `Completed the 'Attack, Protect and How to Hack'...`

# Core Capabilities Section Refinement

Please completely update the "Core Capabilities" section (`Component 5`) to incorporate expanded content, dynamic hover glare effects, and a high-performance Framer Motion mobile carousel.

## 1. Desktop Layout & High-Performance Glare Effect
* **Structure Alignment:** Ensure all three cards utilize `flex flex-col justify-between h-full` so the frosted-glass tags sit flush at the bottom regardless of text length.
* **The Glare/Border Glow Effect (React Bits Style):** * **Performance Mandate:** Bypass React state for mouse tracking. Use `useRef` to reference the overlay div and mutate `element.style.background` directly inside the `onMouseMove` handler to ensure zero jank.
    * **Theme Hydration:** Implement a `mounted` state check to safely read `useTheme()` before rendering the theme-aware spotlight colors.
    * **Glow Colors:** * Light Mode: Soft citrus spotlight (`rgba(239, 162, 105, 0.4)`).
        * Dark Mode: Glowing starlight gold spotlight (`rgba(255, 197, 45, 0.4)`).

## 2. Mobile Layout: Native-Feel Motion Carousel
* **Action:** Replace CSS scroll-snap with a Framer Motion `drag="x"` carousel.
* **Card Proportions:** Portrait orientation (e.g., `w-[75vw]` and `min-h-[55vh]`).
* **Motion & Physics:** * **Constraints:** Dynamically compute `dragConstraints` based on `window.innerWidth` inside a `useEffect` (updating on resize) so the boundaries are accurate.
    * **Snapping:** Implement `onDragEnd` to calculate velocity/offset and snap the carousel to the nearest card index.
    * **Continuous Interpolation (Premium UX):** Do not wait for the snap to update styles. Use `useMotionValue` linked to the drag `x` position, and drive the adjacent cards' scale (`0.9` -> `1`) and opacity (`0.6` -> `1`) continuously using `useTransform`.

## 3. Expanded Content & Typography Mapping
Apply the **primary accent gradient** (e.g., `gradient-text`) to the designated highlight phrases in this section.

* **Block 1: Intelligent Orchestration**
    * *Description:* "Designing and deploying deterministic, multi-agent architectures that automate intricate workflows and decision-making processes. By shifting away from chaotic, unpredictable prompts and moving toward structured state machines, I build reliable server-side AI systems capable of executing complex, multi-step operations with strict operational guardrails and absolute consistency." 
    * *(Highlight: "multi-agent architectures" and "structured state machines")*
    * *Toolkit Tags:* LangGraph • OpenRouter • Model Context Protocol (MCP) • LLM Integration

* **Block 2: Resilient Infrastructure**
    * *Description:* "Engineering highly scalable server-side environments, high-precision retrieval pipelines, and optimized database queries that keep data moving flawlessly behind the scenes. I focus on system reliability, utilizing structural checkpointing and asynchronous testing to guarantee that client-server communication remains lightning-fast, secure, and entirely fault-tolerant under heavy production loads."
    * *(Highlight: "highly scalable server-side environments" and "entirely fault-tolerant")*
    * *Toolkit Tags:* Backend Architecture • RESTful APIs • Database Management • System Reliability

* **Block 3: Modern Engineering & Strategy**
    * *Description:* "Leveraging cutting-edge, AI-integrated development workflows to rapidly prototype, write precision code, and deploy intelligent features at scale. I blend this technical agility with a rigorous business analyst background, translating user feedback, process maps, and high-level strategy into actionable backend implementations that solve real-world problems."
    * *(Highlight: "AI-integrated development workflows" and "rigorous business analyst background")*
    * *Toolkit Tags:* Cursor • Prompt Strategy • Workflow Automation • Technical Scoping
