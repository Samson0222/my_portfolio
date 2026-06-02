# Master Blueprint: The "About Me" Page

Please build the "About Me" page consisting of 4 main sections. Enforce our global glassmorphism theme (`bg-[#1A2B4C]/40` for dark, `bg-white/40` for light, `backdrop-blur-xl`, subtle 1px border) and ensure strict responsiveness.

## Section 1: The Introduction Bento Grid
Layout: A 12-column CSS Grid (`grid-cols-1 md:grid-cols-12 gap-6`). Wide cards (1 & 3) span 7 columns. Narrow cards (2 & 4) span 5 columns.

*   **Card 1: The Story (col-span-7)**
    *   **Headline:** "Engineering intelligence. Orchestrating reliability." Apply the primary gradient clip AND the global `drop-shadow` "Ethereal Halo" effect.
    *   **Body 1:** "I am an AI engineer living at the intersection of complex logic and strategic execution. With a First Class Honours degree in Artificial Intelligence from Asia Pacific University, my work revolves around building robust, server-side automation that bridges the gap between cutting-edge models and real-world utility."
    *   **Body 2:** "While I spend my days architecting multi-agent workflows and enterprise-grade support engines, my true focus is on system resilience. I believe that an intelligent algorithm is only as valuable as the underlying infrastructure that supports it. Through rigorous harness engineering, I create deterministic environments where AI can operate predictably. By translating complex business requirements into actionable technical logic, I ensure that the solutions I build are not just smart, but unconditionally reliable, scalable, and secure."
*   **Card 2: The Interactive Anchor (col-span-5)**
    *   **Logic:** Use Framer Motion for a buttery-smooth 3D flip (`rotateY(180deg)`) on click/tap.
    *   **Front:** Circular profile avatar centered. Background has an ambient radial glow (Midnight Ocean blue/purple for dark; Watery Summer teal/orange for light). Text below: "Samson Lai | AI Engineer".
    *   **Back:** Styled as a macOS `.env` terminal window (SF Mono/monospace).
        *   `// SYS_ENV_CONFIG`
        *   `LOCATION="Kuala Lumpur, MY"`
        *   `EDUCATION="BSc (Hons) AI, APU"`
        *   `ACADEMIC_STANDING="First Class Honours"`
        *   `CORE_FOCUS="Backend Orchestration"`
        *   `LANGUAGES=["Python", "JavaScript", "SQL"]`
        *   `STATUS="Building for the future."`
*   **Card 3: Systems & Specialization (col-span-7)**
    *   **Layout:** 2 equal flex columns with a subtle internal divider on desktop.
    *   **Header:** "Engineering & Specialization"
    *   **Col 1 (AI Orchestration):** Description: "Developing deterministic state machines and dynamic tool-binding to ensure Large Language Models operate with strict operational guardrails." Tags (pill buttons): `LangGraph`, `Model Context Protocol (MCP)`, `Harness Engineering`.
    *   **Col 2 (Backend Architecture):** Description: "Engineering high-performance RESTful APIs, live Server-Sent Events (SSE) streaming, and scalable databases for seamless client-server communication." Tags (pill buttons): `Node.js`, `FastAPI`, `PostgreSQL`.
*   **Card 4: The Smart Stack Widget (col-span-5)**
    *   **Logic:** Mimic an iOS Smart Stack. Auto-play on a 5-second timer, but allow manual click-to-skip.
    *   **Animation:** Use Framer Motion `<AnimatePresence>`. Crossfade the active text wrapper using `filter: blur(8px)` to `blur(0px)` and opacity `0` to `1`.
    *   **Visuals:** Large, 10% opacity quotation mark (") watermark in the background. Subtle pagination dots at the bottom.
    *   **Quotes Array:**
        1. "The most profound technologies are those that disappear. They weave themselves into the fabric of everyday life." — Mark Weiser
        2. "First, solve the problem. Then, write the code." — John Johnson
        3. "Simplicity is the ultimate sophistication." — Leonardo da Vinci

---

## Section 2: Engineering Philosophy
*   **Header:** "Engineering Philosophy" (Apply the Ethereal Halo drop-shadow).
*   **Animation:** Wrap the grid in Framer Motion's `<motion.div whileInView>` for a smooth "Fade-In Up" effect, using `staggerChildren` to cascade the columns.
*   **Layout:** 3-column grid (`grid-cols-1 md:grid-cols-3 gap-8`).
*   **Card Styling:** Wrap each column in a subtle glassmorphism card (`p-8`, border radius).
*   **Icon Containers:** Place `lucide-react` icons inside premium iOS-style "squircle" containers (rounded-[18px], subtle radial gradient background).
*   **Column 1:** Icon: `Shield`. Header: "Architecting for Reality". Body: "Systems inevitably break, hardware faults occur, and unexpected edge cases arise in production. My approach to backend architecture is inherently defensive. Whether troubleshooting deep application deployment failures or ensuring the security of digital transactions, I engineer infrastructure that anticipates the unpredictable. By implementing strict deterministic state machines and robust recovery protocols, I build AI workflows that handle reality, ensuring absolute reliability when things don't go according to the 'happy path'."
*   **Column 2:** Icon: `Globe`. Header: "Macro-Strategy to Micro-Execution". Body: "Code cannot exist in a vacuum. Building impactful technology requires an understanding of broader global developments and cross-disciplinary needs. From tackling medical tech challenges to engineering enterprise IT solutions, I design architectures that directly serve higher-level strategic and economic realities. I do not just deploy models; I translate complex, real-world constraints into actionable, scalable server-side logic."
*   **Column 3:** Icon: `Network` / `Workflow`. Header: "The Symphony of Precision Tooling". Body: "Building multi-agent AI architectures requires the same precise harmony found in an immersive symphony. It is about bringing the exact right instruments together. I leverage advanced AI-integrated development environments, specialized deep learning SDKs, and precision tool routing to orchestrate workflows where every component plays a distinct, synchronized role. I focus on harnessing these technologies to create elegant, unified ecosystems rather than chaotic collections of scripts."

---

## Section 3: The Technical Ecosystem
*   **Container:** Massive, 100% width (max-width 1200px) frosted glass wrapper. Generous padding (`p-6 md:p-12`).
*   **Filter Bar (Segmented Control):** iOS-style tab bar.
    *   *Mobile Fix:* Must be horizontal and swipeable on mobile (`overflow-x-auto snap-x scrollbar-width-none`).
    *   Tabs: `[View All]`, `[Web Development]`, `[AI & Orchestration]`, `[Data & Storage]`, `[Infrastructure]`, `[Tools]`
*   **Dynamic Grid:** Responsive CSS grid (`grid-cols-[repeat(auto-fill,minmax(220px,1fr))]`).
    *   *Animation:* Wrap in `<AnimatePresence>`. Give each micro-card the Framer Motion `layout` prop so they physically glide into place when filtering.
*   **Micro-Cards:** Sleek rounded rectangles (`bg-white/10` or theme equivalent for contrast), `p-3`, flex row. Hover effect: `translateY(-2px)` with subtle theme glow. Left side: 32x32px logo (use `devicons-react` or `simple-icons`). Right side: Bold Title, Muted Subtitle.
*   **Content Arrays (Exact):**
    *   **Web Development:** Python (Core Architectural Logic), TypeScript (Type-Safe Development), Java (Enterprise Architecture), RESTful APIs (Architectural Standards), Node.js (Server-Side Execution), FastAPI (High-Performance Python), Next.js (React Framework).
    *   **AI & Orchestration:** LangGraph (State Machine Framework), LangChain (LLM Integration), RAG Pipelines (Knowledge Retrieval), Model Context Protocol (Dynamic Tool Binding), Skills (Agent Capabilities), Agentic Workflows (Autonomous Execution), Harness Engineering (Operational Guardrails).
    *   **Data & Storage:** PostgreSQL (Relational Database), MongoDB (NoSQL Database), Supabase (Managed Infrastructure).
    *   **Infrastructure:** Docker (Containerization), Git & GitHub (Version Control), GCP (Cloud Infrastructure).
    *   **Tools:** VS Code (Primary IDE), PyCharm (Python Environment), IntelliJ IDEA (Java Environment), Claude Code (AI-Augmented Logic), Codex (Syntax Generation), Antigravity (Effortless Execution), Postman (API Verification).

---

## Section 4: The Ethereal Blur (Coming Soon Footer)
*   **Layout:** A massive, wide glassmorphism card (`backdrop-blur-3xl`) spanning the bottom of the page.
*   **Visuals:** Behind the frosted glass, render abstract, glowing UI elements/nodes that are completely out of focus.
*   **Typography:** Dead center, overlaid on the crisp glass, apply a single line of text utilizing the Ethereal Halo effect: "The next chapter is compiling."
*   **Detail:** Add a subtle, pulsing loading dot indicator next to or directly below the text to solidify the suspense.