There are several issues that might need you to help me to refine and fix. Let's do it one by one. 

# Global Color, Navbar, and Responsive Refinements

Please execute the following UI/UX refinements across the global color scheme, the Navigation Bar, and the responsive layout behavior.

## Color Scheme & Typography Refinements
### Light Mode
* **Action:** Deepen the primary text color to a richer, more obvious green. 
    * Update the Light Mode primary text variable/class from `#293D36` to `#15332D`.
* **Action:** Increase the contrast of the primary gradient to make the transition more obvious.
    * Update the gradient sequence. Instead of `#EFA269` to `#FEA84B`, use a wider range: `from-[#E37A2C] to-[#FEB45E]`.

### Dark Mode
* **Action:** Increase the contrast of the primary gradient to make the transition more obvious.
    * Update the gradient sequence. Instead of `#FFC52D` to `#FFD66A`, use a wider golden range: `from-[#E59400] to-[#FFE270]`.
* **Action:** Improve text readability on top of yellow/active elements.
    * Add a dark text-shadow (e.g., `drop-shadow-md` or `[text-shadow:0_2px_4px_rgba(0,0,0,0.6)]`) to any text that sits inside the active gradient buttons or active navbar pills to ensure high contrast.

## Navigation Bar (Component 1) Enhancements
* **Global Persistence:** Ensure the Navbar is implemented at the global layout level (e.g., `app/layout.tsx`) so it remains visible and functional across all current and future page routes.
* **Mobile Layout Width:** * Fix the cramped mobile navbar layout. It should span a wider portion of the screen (e.g., `w-[90vw]` or `w-full max-w-md`).
    * Use `justify-between` to strictly enforce that the Avatar stays on the absolute left, and the Theme Toggle & Hamburger Menu stay on the absolute right.
* **Desktop Hover State:** * Make inactive navigation items subtly fade to `opacity-60` or `opacity-70`. 
    * On hover, transition the specific hovered item to `opacity-100` to make it stand out dynamically.
* **Active State Text:** When a nav item is active (has the gradient pill background), force the text color to `text-white` and apply the dark text-shadow mentioned in the Dark Mode section to guarantee readability.

## 3. Tablet / Half-Screen Responsive Fix
* **Action:** Fix the layout disruption that occurs at intermediate/tablet widths (between mobile and full desktop).
* **Navbar Breakpoint:** Ensure the desktop text links do not collapse into the hamburger menu until the standard mobile breakpoint ( `<768px` or `md:` in Tailwind). Below `768px`, the mobile navbar rules take over.
* **Hero Content Alignment:** * When the screen is too narrow to hold the 2-column layout but larger than a phone (e.g., tablet view), the layout shifts to a vertical stack (`flex-col`).
    * **CRITICAL:** When stacked vertically, all elements below the Avatar (Status Pill, Headline, Description, Buttons) must automatically center. Use `text-center`, `items-center`, and `justify-center` for the flex row containing the buttons to ensure perfect symmetry until it returns to the desktop 2-column layout.

# Hero Section Refinements

Please execute the following UI/UX refinements on the Hero Section (`Component 2`). 

## 1. Top Status Bar (Layout & Content Shift)
* **Action:** Remove the "AI Developer & Strategist" pill from the right-hand text column.
* **New Layout:** Move this pill to the absolute top center of the entire Hero Section container (above the 2-column grid/flex layout). 
* **Content:** Change the text to act as a working status indicator (e.g., "Available for new opportunities" or "Open to work"). Include a small, pulsing green or primary-accent indicator dot next to the text.

## 2. Avatar Restyling & 3D Interaction
* **Action:** Remove all placeholder text currently inside the avatar container.
* **Shape Restyling:** Change the avatar container from a perfect circle (`rounded-full`) to a sleek rounded rectangle (`rounded-3xl` or `rounded-[32px]` for a squircle effect). Maintain a 1:1 or 4:5 aspect ratio.
* **Interaction (3D Tilt):** Implement a 3D hover tilt effect using Framer Motion. 
    * Track `onMouseMove` over the avatar container.
    * Use `useMotionValue`, `useTransform`, and `useSpring` to map the mouse coordinates to slight `rotateX` and `rotateY` values (e.g., capping at ±10 degrees). 
    * Ensure the rotation resets smoothly to 0 on `onMouseLeave`.

## 3. Headline Typography & Spacing
* **Action:** Reduce the overall font size of the `h1` headline to feel more refined (e.g., step down from `text-6xl`/`7xl` to `text-5xl`/`6xl` on desktop).
* **Line Breaks:** Force the headline to break exactly into two blocks:
    * Line 1: "Hi, I'm Samson."
    * Line 2: "Engineer by trade. Strategist by nature." (Keep the existing primary gradient on the keywords "Engineer" and "Strategist").

## 4. Description Update & Typography
* **Action:** Reduce the description font size to match the secondary title size used in the "My Journey" section (e.g., `text-sm` or `text-base` with generous line-height).
* **New Copy:** "I am a recent AI graduate with First Class Honours who thrives on building complex systems beneath the surface. My focus lies in orchestrating intelligent multi-agent workflows and engineering highly resilient backend architectures. By blending advanced server-side automation with a sharp business analyst mindset, I translate ambitious strategic goals into secure, deterministic digital solutions."
* **Highlights:** Apply the secondary accent color (or a subtle semi-bold weight) to the following keywords:
    * "First Class Honours"
    * "intelligent multi-agent workflows"
    * "resilient backend architectures"
    * "secure, deterministic digital solutions"

## 5. CTA Buttons Layout
* **Desktop:** Increase the horizontal gap between the "View My Work" and "Read My Story" buttons (e.g., from `gap-4` to `gap-6` or `gap-8`).
* **Mobile:** Ensure the buttons remain on the same horizontal line (`flex-row`) rather than stacking vertically. You may need to slightly reduce the button padding or text size on mobile breakpoints (`<768px`) to prevent them from overflowing the viewport.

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

# Awards Section (Flip Cards) Refinement

Please completely overhaul the "My Awards" section (`Component 4`). Discard the asymmetrical Bento Grid and implement an interactive Flip Card layout using Framer Motion.

## 1. Layout Structure
* **Desktop Layout:** A clean, uniform `2x2` grid (`grid-cols-2`). All cards must be perfectly identical in size, taking on a sleek rectangular shape with `24px` squircle radiuses.
* **Mobile Layout:** A horizontal swipeable carousel. Use `flex-row`, `overflow-x-auto`, `scrollbar-width: none`, and `snap-x mandatory`. Cards should be `~85vw` wide and `snap-center`.

## 2. Interaction (Click-to-Flip)
* **Action:** Implement a 3D flip effect using Framer Motion (`rotateY`). 
* **Trigger:** The flip must trigger `onClick` (or `onTap`), NOT on hover, to ensure flawless touch compatibility on mobile.
* **Visual Cue:** Add a subtle, pulsing "Click to reveal" icon or a small `↺` icon in the bottom right corner of the front face so users know it is interactive.

## 3. Content Mapping (Front vs. Back)
* **Front Face (Minimal & Bold):** Glassmorphism background. Focus on the achievement.
    * Top: Small Category Label (e.g., "Innovation & Enterprise") in the secondary accent color.
    * Center: Massive, high-contrast Award Title (e.g., "National Finalist").
* **Back Face (Details):** Glassmorphism background, but perhaps slightly darker or tinted with the primary accent color to distinguish it from the front. 
    * Top: Subtitle/Organization (e.g., "Hilti ITC 2024").
    * Body: The full description paragraph.

## 4. Exact Text Insertion
* **Card 1:**
    * *Front:* Label: `Innovation & Enterprise` | Title: `National Finalist`
    * *Back:* Subtitle: `Hilti ITC 2024 (Team VeraxAI)` | Desc: `Developed an AI-powered HR system designed to strengthen enterprise talent acquisition capabilities.`
* **Card 2:**
    * *Front:* Label: `Health & Technology` | Title: `3rd Prize`
    * *Back:* Subtitle: `Medical Grand Challenge (Team CarciScan)` | Desc: `Innovated at the intersection of healthcare and cutting-edge technology to tackle real-world medical challenges.`
* **Card 3:**
    * *Front:* Label: `Academic Excellence` | Title: `First Class Honours`
    * *Back:* Subtitle: `BSc Artificial Intelligence` | Desc: `Awarded Bachelor of Computer Science, graduating with highest distinction and a deep, formalized understanding of intelligent systems.`
* **Card 4:**
    * *Front:* Label: `Security & Resilience` | Title: `RCCE Workshop`
    * *Back:* Desc: `Completed the 'Attack, Protect and How to Hack' cybersecurity workshop, ensuring security is built into the foundation of my development.`

# Core Capabilities Section Refinement (Content, Glare, & Carousel)

Please completely update the "Core Capabilities" section (`Component 5`) to incorporate expanded content, dynamic hover glare effects (inspired by React Bits), and a Framer Motion-powered mobile carousel (inspired by Animate UI).

## 1. Desktop Layout & Border Glow Effect (React Bits Style)
* **Structure Alignment:** Ensure all three cards utilize `flex flex-col justify-between h-full`. This guarantees that despite varying text lengths, the cards match in height, and the frosted-glass toolkit tags sit perfectly flush at the bottom.
* **The Glare/Border Glow Effect:** * Implement a mouse-tracking glare effect on hover. 
    * Wrap each card in a container that listens to `onMouseMove` to track mouse `x` and `y` coordinates.
    * Use these coordinates to drive a `radial-gradient` spotlight that shines on the card's border and subtle inner background.
    * **Thematic Glow Colors:** * *Light Mode:* A soft, vibrant citrus spotlight (`rgba(239, 162, 105, 0.4)`).
        * *Dark Mode:* A glowing starlight gold spotlight (`rgba(255, 197, 45, 0.4)`).

## 2. Mobile Layout: Motion Carousel (Animate UI Style)
* **Action:** Replace the basic CSS scroll-snap with a Framer Motion carousel.
* **Card Proportions:** The cards must be portrait-oriented (height greater than width, e.g., `w-[75vw]` and `min-h-[55vh]`).
* **Motion Behavior:** * The active/centered card should be at `scale: 1` and `opacity: 1`.
    * The adjacent cards (peeking in from the left/right) should be subtly scaled down (`scale: 0.9`) and dimmed (`opacity: 0.6`).
    * Implement swipe gestures using Framer Motion's `drag="x"` and `dragElastic`.

## 3. Expanded Content & Typography Mapping
Update the text for all three blocks. Keep the high-contrast titles and the frosted-glass tag design. Apply the primary accent color to the designated highlight phrases.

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