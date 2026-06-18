'use client'

import { useState, useMemo } from 'react'

// Custom high-quality SVG inline icons to remove external package dependencies
const StarIcon = ({ className = "w-4 h-4", ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} {...props}>
    <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clipRule="evenodd" />
  </svg>
)

const GitForkIcon = ({ className = "w-4 h-4", ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
    <line x1="6" y1="3" x2="6" y2="15" />
    <circle cx="18" cy="6" r="3" />
    <circle cx="6" cy="18" r="3" />
    <path d="M18 9a9 9 0 0 1-9 9" />
  </svg>
)

const GitHubIcon = ({ className = "w-5 h-5", ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} {...props}>
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
)

const ExternalLinkIcon = ({ className = "w-4 h-4", ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </svg>
)

const ChevronDownIcon = ({ className = "w-4 h-4", ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
    <polyline points="6 9 12 15 18 9" />
  </svg>
)

const TerminalIcon = ({ className = "w-4 h-4", ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
    <polyline points="4 17 10 11 4 5" />
    <line x1="12" y1="19" x2="20" y2="19" />
  </svg>
)

const PROJECT_DATA = [
  {
    id: '01',
    name: 'Monaw',
    tags: ['AGENTIC-AI', 'AI-AGENT', 'DESKTOP-AUTOMATION', 'MCP', '+1'],
    text: "A local-first Windows desktop AI agent that works directly inside the user's machine with full controlled file management, terminal shell, browser interaction, integrated memory, and scheduled triggers.",
    category: 'AI / ML',
    lang: 'PYTHON',
    langColor: '#38bdf8', // light blue
    stars: 11,
    forks: 1,
    url: '#',
    extendedInfo: 'Leverages system-level automation wrappers and fine-tuned agent frameworks to drive seamless GUI and background execution safely without cloud data dependency.'
  },
  {
    id: '02',
    name: 'ThinkStorm',
    tags: ['BRAINSTORMING', 'GENAI', 'GOOGLE-GENAI', 'VITE', '+1'],
    text: "An AI-powered brainstorming workspace that converts loose, unstructured thoughts and prompts into organized, interactive mind maps, flowcharts, and structured technical write-ups.",
    category: 'AI / ML',
    lang: 'JAVASCRIPT',
    langColor: '#eab308', // yellow
    stars: 0,
    forks: 0,
    url: '#',
    extendedInfo: 'Engineered using Google Gen AI SDK streaming responses. Connects node-based graphs visually with absolute real-time updates.'
  },
  {
    id: '03',
    name: 'Budgie',
    tags: ['FLUTTER', 'DART', 'GOOGLE-GENERATIVE-AI', 'BUDGET-APP', '+1'],
    text: "A personal finance mobile application designed with Flutter for instant, camera/text-driven AI receipt categorization, smart expense breakdown, and adaptive financial goal tracking.",
    category: 'MOBILE',
    lang: 'DART',
    langColor: '#0ea5e9', // cyan
    stars: 4,
    forks: 0,
    url: '#',
    extendedInfo: 'Integrates local SQLite caching, fast offline synchronization, and dynamic translation of conversational queries into granular ledger records.'
  },
  {
    id: '04',
    name: 'LPR-Yolo11-PaddleOCR',
    tags: ['YOLOV11', 'PADDLEOCR', 'OCR', 'COMPUTER-VISION', '+1'],
    text: "Real-time automated license plate recognition and text digitizing pipeline utilizing customized YOLOv11 detectors combined with highly localized PaddleOCR processing.",
    category: 'COMPUTER VISION',
    lang: 'PYTHON',
    langColor: '#38bdf8',
    stars: 2,
    forks: 0,
    url: '#',
    extendedInfo: 'Optimized for embedded low-latency GPU deployment. Features perspective correction filters to recognize distorted plates up to 45 degrees.'
  },
  {
    id: '05',
    name: 'Lung-disease-cnn-classification',
    tags: ['CNN', 'DEEP-LEARNING', 'X-RAY', 'MEDICAL-IMAGING', '+1'],
    text: "Convolutional Neural Network (CNN) architecture designed to inspect chest X-ray scans and classify multi-class respiratory conditions with high precision matrices.",
    category: 'COMPUTER VISION',
    lang: 'JUPYTER NOTEBOOK',
    langColor: '#f97316', // orange
    stars: 1,
    forks: 0,
    url: '#',
    extendedInfo: 'Achieves high recall scores utilizing transfer learning (EfficientNet) combined with advanced data augmentation to prevent scan model bias.'
  },
  {
    id: '06',
    name: 'Brain-Tumor-Detection-YOLOv11',
    tags: ['YOLOV11', 'MEDICAL-IMAGING', 'MRI-SCANS', 'OBJECT-DETECTION', '+2'],
    text: "Fine-tuned YOLOv11 medical imaging tool configured to localize, classify, and track brain tumor regions in structural MRI datasets with dynamic segmentation overlays.",
    category: 'COMPUTER VISION',
    lang: 'JUPYTER NOTEBOOK',
    langColor: '#f97316',
    stars: 1,
    forks: 0,
    url: '#',
    extendedInfo: 'Utilizes high-resolution MRI slices for rapid segmentation. Generates detailed area estimation reports to assist imaging radiologists.'
  }
]

function FrameCorner({ position }) {
  const isTop = position.startsWith('top')
  const isLeft = position.endsWith('left')

  return (
    <div className={`absolute h-16 w-16 pointer-events-none ${isTop ? 'top-0' : 'bottom-0'} ${isLeft ? 'left-0' : 'right-0'}`}>
      <div
        className={`absolute h-[1.5px] w-full ${isTop ? 'top-0' : 'bottom-0'} ${isLeft ? 'left-0' : 'right-0'}`}
        style={{
          background: isLeft
            ? 'linear-gradient(to right, #fb923c, transparent)'
            : 'linear-gradient(to left, #fb923c, transparent)',
        }}
      />
      <div
        className={`absolute h-full w-[1.5px] ${isTop ? 'top-0' : 'bottom-0'} ${isLeft ? 'left-0' : 'right-0'}`}
        style={{
          background: isTop
            ? 'linear-gradient(to bottom, #fb923c, transparent)'
            : 'linear-gradient(to top, #fb923c, transparent)',
        }}
      />
    </div>
  )
}

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState('ALL')
  const [activeProjectIdx, setActiveProjectIdx] = useState(0)
  const [hoveredProjectIdx, setHoveredProjectIdx] = useState(null)
  
  // Realtime tuner state matching your static colorful edge variables
  const [saturation, setSaturation] = useState(200) // %
  const [opacity, setOpacity] = useState(40) // %
  const [glow, setGlow] = useState(8) // px
  const [border, setBorder] = useState(1.5) // px
  const [edgeBlur, setEdgeBlur] = useState(0) // px

  // Interactive Mock Contribution Grid System
  // Generates columns (weeks) x rows (days) with contribution values
  const [contributions, setContributions] = useState(() => {
    const grid = []
    // 40 columns for aesthetic size, 7 rows
    for (let c = 0; c < 45; c++) {
      const col = []
      for (let r = 0; r < 7; r++) {
        // Higher weight to low contributions, scattered high spots
        const rand = Math.random()
        let value = 0
        if (rand > 0.88) value = 3 // High contribution (Orange)
        else if (rand > 0.7) value = 2 // Medium contribution (Peach)
        else if (rand > 0.45) value = 1 // Low contribution (Pale Sage/Teal)
        col.push({ value, commits: value * Math.floor(Math.random() * 4 + 1) })
      }
      grid.push(col)
    }
    return grid
  })

  const [simulatedCommits, setSimulatedCommits] = useState(604)

  const handleSimulateCommit = () => {
    // Pick 3 random cells and paint them bright orange (value 3)
    const newGrid = [...contributions]
    for (let i = 0; i < 3; i++) {
      const randomCol = Math.floor(Math.random() * newGrid.length)
      const randomRow = Math.floor(Math.random() * 7)
      const currentCell = newGrid[randomCol][randomRow]
      newGrid[randomCol][randomRow] = {
        value: 3,
        commits: currentCell.commits + Math.floor(Math.random() * 3 + 1)
      }
    }
    setContributions(newGrid)
    setSimulatedCommits(prev => prev + Math.floor(Math.random() * 6 + 3))
  }

  // Filter project array
  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'ALL') return PROJECT_DATA
    return PROJECT_DATA.filter(p => p.category === selectedCategory)
  }, [selectedCategory])

  // Presets
  const presets = {
    default: { saturation: 200, opacity: 40, glow: 8, border: 1.5, edgeBlur: 0 },
    subtle: { saturation: 110, opacity: 25, glow: 3, border: 0.8, edgeBlur: 0 },
    neon: { saturation: 200, opacity: 75, glow: 15, border: 2.5, edgeBlur: 1 },
    softSunset: { saturation: 160, opacity: 50, glow: 10, border: 1.2, edgeBlur: 2 }
  }

  const applyPreset = (presetName) => {
    const config = presets[presetName]
    setSaturation(config.saturation)
    setOpacity(config.opacity)
    setGlow(config.glow)
    setBorder(config.border)
    setEdgeBlur(config.edgeBlur)
  }

  // Tuner Design Tokens variables
  const btnSaturate = `${saturation}%`
  const btnOpacity = opacity / 100
  const btnBorder = `${border}px`
  const btnEdgeBlur = `${edgeBlur}px`
  const btnGlow = `${glow}px`
  const btnGlowOpacity = glow > 0 ? (opacity / 100) * 0.7 : 0

  return (
    <div 
      className="min-h-screen w-full flex flex-col items-center p-4 md:p-8 relative overflow-hidden text-[#1e3e3b]"
      style={{
        background: '#f6f5f3'
      }}
    >
      {/* Peach Icy Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-[#f4dfd0] opacity-55 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-[#cfeae7] opacity-70 blur-[130px] pointer-events-none" />
      <div className="absolute top-[40%] right-[20%] w-[40%] h-[40%] rounded-full bg-[#faedd6] opacity-40 blur-[120px] pointer-events-none" />

      {/* Embedded Style Tag containing the Mask Hole-Punch logic & animations */}
      <style>{`
        :root {
          --nav-bg: rgba(255, 255, 255, 0.45);
          --border: rgba(226, 232, 240, 0.7);
          --background: #f6f5f3;
          --text-primary: #1e3e3b;
          --text-secondary: #5a7175;
          --phil-label-bg: #fffbf7;
          --phil-item-bg: rgba(255, 255, 255, 0.35);
          --phil-item-bg-active: rgba(255, 255, 255, 0.75);
        }

        .static-layer {
          background: linear-gradient(to right, #fb923c, #facc15, #0ea5e9);
        }

        /* 1. GLOW HOLE PUNCH WRAPPER */
        .glow-punch-wrapper {
          position: absolute;
          inset: -50px;
          padding: calc(50px + var(--btn-border));
          border-radius: calc(16px + 50px);
          -webkit-mask: 
            linear-gradient(#fff 0 0) content-box, 
            linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          pointer-events: none;
        }

        .glow-source {
          position: absolute;
          inset: 50px;
          border-radius: 16px;
          filter: blur(var(--btn-glow)) saturate(var(--btn-saturate));
          opacity: var(--btn-glow-opacity);
          transition: filter 0.2s ease, opacity 0.2s ease;
        }

        /* 2. SHARP BORDER HOLE PUNCH WRAPPER */
        .sharp-punch-wrapper {
          position: absolute;
          inset: 0;
          padding: var(--btn-border);
          border-radius: 16px;
          -webkit-mask: 
            linear-gradient(#fff 0 0) content-box, 
            linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          pointer-events: none;
        }

        .sharp-source {
          position: absolute;
          inset: 0;
          border-radius: 16px;
          opacity: var(--btn-opacity);
          filter: saturate(var(--btn-saturate)) blur(var(--btn-edge-blur));
          transition: filter 0.2s ease, opacity 0.2s ease;
        }

        .gradient-text {
          background: linear-gradient(135deg, #f97316 0%, #f59e0b 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .text-glow {
          text-shadow: 0 0 45px rgba(249, 115, 22, 0.3);
        }

        /* Scan Animation Triggered exactly once on Mount/Click */
        @keyframes sweepOnce {
          0% {
            top: 0%;
            opacity: 0;
          }
          15% {
            opacity: 1;
          }
          85% {
            opacity: 1;
          }
          100% {
            top: 100%;
            opacity: 0;
          }
        }

        .one-time-scan {
          position: absolute;
          left: 0;
          width: 100%;
          height: 2px;
          pointer-events: none;
          z-index: 20;
          background: linear-gradient(to right, transparent, #fb923c, #facc15, #0ea5e9, transparent);
          box-shadow: 0 0 14px rgba(251, 146, 60, 0.7);
          animation: sweepOnce 1.6s ease-in-out forwards;
        }

        /* Smooth tooltip hover styles */
        .tooltip-box {
          visibility: hidden;
          opacity: 0;
          transition: opacity 0.15s ease-in-out, transform 0.15s ease-in-out;
        }
        .contribution-cell:hover .tooltip-box {
          visibility: visible;
          opacity: 1;
          transform: translateY(-4px);
        }

        /* Custom range sliders */
        input[type=range] {
          -webkit-appearance: none;
          background: transparent;
        }
        input[type=range]::-webkit-slider-thumb {
          -webkit-appearance: none;
          height: 14px;
          width: 14px;
          border-radius: 50%;
          background: #fb923c;
          cursor: pointer;
          margin-top: -5px;
          box-shadow: 0 2px 5px rgba(249, 115, 22, 0.2);
          transition: transform 0.1s ease;
        }
        input[type=range]::-webkit-slider-thumb:hover {
          transform: scale(1.2);
        }
        input[type=range]::-webkit-slider-runnable-track {
          width: 100%;
          height: 4px;
          cursor: pointer;
          background: rgba(226, 232, 240, 0.8);
          border-radius: 2px;
        }
        input[type=range]:focus {
          outline: none;
        }
      `}</style>

      <div className="relative z-10 w-full max-w-[1300px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-6 pb-20">
        
        {/* LEFT WORKSPACE: Projects Page, Tabs, & Commit Chart */}
        <main className="lg:col-span-8 w-full space-y-12">
          
          {/* HEADER SECTION */}
          <header className="text-center md:text-left space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full font-mono text-[10px] tracking-widest uppercase mb-1 bg-white/75 border border-slate-200/80 text-[#5a7175]">
              <div className="w-1.5 h-1.5 rounded-full bg-[#f97316] animate-pulse" />
              Open Source Work
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#1e3e3b]">
              Featured <span className="gradient-text text-glow">GitHub Projects</span>
            </h1>
            <p className="text-sm max-w-2xl text-[#5a7175] leading-relaxed">
              A closer look at the AI agents, generative AI models, medical imaging workflows, and custom computer vision pipelines I have been crafting in public.
            </p>
          </header>

          {/* 1. GITHUB CONTRIBUTIONS COMPONENT (Styled as the original Image 1) */}
          <div 
            className="w-full relative p-6 md:p-8 bg-white/40 backdrop-blur-xl border border-slate-200/60 rounded-3xl shadow-sm overflow-hidden"
            style={{
              '--btn-saturate': btnSaturate,
              '--btn-opacity': '0.15',
              '--btn-border': '1px',
              '--btn-edge-blur': '0px',
              '--btn-glow': '4px',
              '--btn-glow-opacity': '0.05',
            }}
          >
            {/* Soft border layers */}
            <div className="glow-punch-wrapper z-0"><div className="glow-source static-layer" /></div>
            <div className="sharp-punch-wrapper z-0"><div className="sharp-source static-layer" /></div>

            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-200/40">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-50 rounded-xl border border-orange-100">
                  <TerminalIcon className="text-[#f97316]" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#1e3e3b]">Commit Activity</h3>
                  <p className="text-xs text-[#5a7175]">Recent year contribution index simulation</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <span className="text-2xl font-black text-[#f97316]">~{simulatedCommits}</span>
                  <span className="block text-[10px] font-mono tracking-wider uppercase text-[#5a7175]">Est. Commits</span>
                </div>
                <button 
                  onClick={handleSimulateCommit}
                  className="px-3.5 py-1.5 rounded-lg bg-[#fb923c] text-white text-xs font-bold shadow-sm hover:shadow hover:bg-orange-600 transition"
                >
                  Trigger Commit
                </button>
              </div>
            </div>

            {/* CONTRIBUTION GRID GRAPH (Responsive container) */}
            <div className="relative z-10 overflow-x-auto pb-2 scrollbar-none">
              <div className="min-w-[650px] flex gap-[3.5px]">
                
                {/* Day of Week Indicators */}
                <div className="flex flex-col justify-between text-[9px] font-mono font-bold text-[#5a7175]/60 pr-2 pt-1 h-[95px]">
                  <span>Mon</span>
                  <span>Wed</span>
                  <span>Fri</span>
                </div>

                {/* Grid cells */}
                <div className="flex flex-1 gap-[3.5px]">
                  {contributions.map((col, cIdx) => (
                    <div key={cIdx} className="flex flex-col gap-[3.5px]">
                      {col.map((cell, rIdx) => {
                        let cellBg = 'rgba(90, 113, 117, 0.08)' // Empty state
                        let borderStyle = 'rgba(226, 232, 240, 0.4)'
                        if (cell.value === 1) {
                          cellBg = '#cfeae7' // Pale Teal
                          borderStyle = 'rgba(135, 218, 224, 0.5)'
                        } else if (cell.value === 2) {
                          cellBg = '#f4dfd0' // Soft Peach
                          borderStyle = 'rgba(244, 223, 208, 0.8)'
                        } else if (cell.value === 3) {
                          cellBg = '#fb923c' // Vibrant Orange
                          borderStyle = '#f97316'
                        }

                        return (
                          <div 
                            key={rIdx} 
                            className="contribution-cell w-[11.5px] h-[11.5px] rounded-[2.5px] relative transition-all duration-300 hover:scale-125 cursor-pointer"
                            style={{
                              backgroundColor: cellBg,
                              border: `0.5px solid ${borderStyle}`
                            }}
                          >
                            {/* Hover Tooltip Box */}
                            <div className="tooltip-box absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-2 bg-[#1e3e3b] text-white text-[9px] font-mono font-medium py-1 px-2 rounded shadow-lg whitespace-nowrap pointer-events-none">
                              {cell.commits} commits on Week {cIdx + 1}, Day {rIdx + 1}
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  ))}
                </div>

              </div>
            </div>

            {/* CONTRIBUTION GRAPH LEGEND */}
            <div className="relative z-10 flex items-center justify-end gap-1.5 mt-3 text-[10px] font-mono text-[#5a7175]">
              <span>Less</span>
              <div className="w-2.5 h-2.5 rounded-[2px] bg-[rgba(90,113,117,0.08)] border border-slate-200" />
              <div className="w-2.5 h-2.5 rounded-[2px] bg-[#cfeae7] border border-[#cfeae7]" />
              <div className="w-2.5 h-2.5 rounded-[2px] bg-[#f4dfd0] border border-[#f4dfd0]" />
              <div className="w-2.5 h-2.5 rounded-[2px] bg-[#fb923c] border border-[#fb923c]" />
              <span>More</span>
            </div>

          </div>

          {/* 2. CATEGORY FILTERS TABS (Ref Image 2) */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 border-b border-slate-200/40 pb-4">
            {['ALL', 'AI / ML', 'COMPUTER VISION', 'MOBILE'].map((category) => {
              const isSelected = selectedCategory === category
              return (
                <button
                  key={category}
                  onClick={() => {
                    setSelectedCategory(category)
                    setActiveProjectIdx(0) // Reset expanded index
                  }}
                  className={`px-4 py-2 rounded-full font-mono text-xs tracking-wider uppercase transition-all duration-300 ${
                    isSelected
                      ? 'bg-[#fb923c] text-white shadow-md shadow-orange-500/10 border border-[#fb923c]'
                      : 'bg-white/50 text-[#5a7175] border border-slate-200/60 hover:bg-white hover:text-[#1e3e3b]'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>

          {/* 3. DYNAMIC PROJECT GRID WITH SOLID COLOR MASK OVERLAY */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((project, index) => {
              const isActive = activeProjectIdx === index
              const isHovered = hoveredProjectIdx === index

              // Dynamic CSS variables specifically calculated for each project node card
              const edgeVars = {
                '--btn-saturate': btnSaturate,
                '--btn-opacity': isActive ? btnOpacity : isHovered ? '0.15' : '0.08',
                '--btn-border': isActive ? btnBorder : '1px',
                '--btn-edge-blur': isActive ? btnEdgeBlur : '0px',
                '--btn-glow': isActive ? btnGlow : '0px',
                '--btn-glow-opacity': isActive ? btnGlowOpacity : '0',
              }

              return (
                <div
                  key={project.id}
                  className="relative group bg-white/40 backdrop-blur-md rounded-2xl cursor-pointer transition-all duration-500 hover:-translate-y-1 overflow-hidden flex flex-col justify-between"
                  style={{
                    ...edgeVars,
                    boxShadow: isActive
                      ? '0 12px 28px rgba(249, 115, 22, 0.04)'
                      : '0 4px 12px rgba(0,0,0,0.01)'
                  }}
                  onMouseEnter={() => setHoveredProjectIdx(index)}
                  onMouseLeave={() => setHoveredProjectIdx(null)}
                  onClick={() => setActiveProjectIdx(index)}
                >
                  {/* Single sweeping laser beam when active */}
                  {isActive && (
                    <div key={`scan-once-${index}-${project.id}`} className="one-time-scan" />
                  )}

                  {/* Hole punch border wraps */}
                  <div className="glow-punch-wrapper z-0"><div className="glow-source static-layer" /></div>
                  <div className="sharp-punch-wrapper z-0"><div className="sharp-source static-layer" /></div>

                  {/* Frame Corners for active element */}
                  {isActive && <FrameCorner position="top-left" />}
                  {isActive && <FrameCorner position="bottom-right" />}

                  <div className="relative z-10 p-6 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Top Bar inside Card */}
                      <div className="flex items-center justify-between mb-3 gap-2">
                        <span className="font-mono text-[11px] font-bold text-[#f97316]">
                          // {project.id}
                        </span>
                        <div className="flex items-center gap-2">
                          <a 
                            href={project.url}
                            className="p-1.5 rounded-lg bg-white/70 hover:bg-[#fb923c] hover:text-white transition"
                            title="GitHub Repository"
                          >
                            <GitHubIcon className="w-3.5 h-3.5" />
                          </a>
                          <div className="p-1.5 rounded-lg bg-white/70 hover:bg-[#fb923c] hover:text-white transition">
                            <ExternalLinkIcon className="w-3.5 h-3.5" />
                          </div>
                        </div>
                      </div>

                      {/* Project Name */}
                      <h4 className="text-xl font-bold tracking-tight text-[#1e3e3b] mb-4 group-hover:text-[#f97316] transition-colors">
                        {project.name}
                      </h4>

                      {/* Tag list */}
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {project.tags.map((tag, tIdx) => (
                          <span 
                            key={tIdx} 
                            className="text-[9px] font-mono tracking-wider font-bold px-1.8 py-0.5 rounded border bg-white/60 text-[#5a7175]"
                            style={{ borderColor: 'rgba(226, 232, 240, 0.7)' }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Short Description */}
                      <p className="text-xs text-[#5a7175] leading-relaxed mb-6">
                        {project.text}
                      </p>
                    </div>

                    {/* Expandable Extended Workspace Logic */}
                    <div className={`grid transition-all duration-500 ease-in-out overflow-hidden ${isActive ? 'grid-rows-[1fr] opacity-100 my-4' : 'grid-rows-[0fr] opacity-0'}`}>
                      <div className="overflow-hidden">
                        <div className="p-3 rounded-xl bg-orange-50/50 border border-orange-100/60 font-mono text-[11px] text-[#1e3e3b] space-y-2 leading-relaxed">
                          <div className="text-[10px] text-[#f97316] font-bold">&gt;_ DEPLOYMENT UTILITY DETAILS:</div>
                          <div>{project.extendedInfo}</div>
                        </div>
                      </div>
                    </div>

                    {/* Footer Info inside Card */}
                    <div className="border-t border-slate-200/40 pt-4 flex items-center justify-between mt-auto">
                      {/* Programming Language indicator */}
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-2.5 h-2.5 rounded-full" 
                          style={{ backgroundColor: project.langColor }} 
                        />
                        <span className="font-mono text-[10px] font-extrabold tracking-wide text-[#5a7175]">
                          {project.lang}
                        </span>
                      </div>

                      {/* Stars and Forks indices */}
                      <div className="flex items-center gap-3 text-xs font-mono font-bold text-[#5a7175]">
                        <div className="flex items-center gap-1">
                          <StarIcon className="w-3.5 h-3.5 text-[#fb923c]" />
                          <span>{project.stars}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <GitForkIcon className="w-3 h-3 text-[#5a7175]" />
                          <span>{project.forks}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Toggle view indicator */}
                  <div 
                    className="w-full py-2 bg-slate-100/40 hover:bg-slate-100/80 border-t border-slate-200/20 text-center flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span className="text-[10px] font-mono tracking-wider font-extrabold uppercase text-[#5a7175]">
                      {isActive ? 'Fold details' : 'Explore Project'}
                    </span>
                    <ChevronDownIcon className={`w-3 h-3 text-[#5a7175] transition-transform duration-300 ${isActive ? 'rotate-180 text-[#f97316]' : ''}`} />
                  </div>
                </div>
              )
            })}
          </div>

        </main>

        {/* RIGHT DOCK: REAL-TIME OVERLAY GLOW TUNER */}
        <aside className="lg:col-span-4 w-full bg-white/70 backdrop-blur-xl border border-white/80 rounded-3xl p-6 shadow-xl relative mt-12 lg:mt-[165px]">
          <div className="space-y-6">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md font-mono text-[9px] tracking-wider uppercase text-[#f97316] bg-orange-50 border border-orange-100 mb-2">
                ACTIVE LABS
              </div>
              <h3 className="text-xl font-bold text-[#1e3e3b]">Edge Glow Tuner</h3>
              <p className="text-xs text-[#5a7175]">Configure the static color-punch overlay on active node cards.</p>
            </div>

            {/* PRESET CHIPS */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-[#1e3e3b]/80">Presets</span>
              <div className="grid grid-cols-2 gap-2">
                <button 
                  onClick={() => applyPreset('default')} 
                  className="px-2.5 py-1.5 text-xs font-bold rounded-lg bg-slate-100/80 hover:bg-slate-200 text-slate-700 transition"
                >
                  Balanced Glow
                </button>
                <button 
                  onClick={() => applyPreset('subtle')} 
                  className="px-2.5 py-1.5 text-xs font-bold rounded-lg bg-slate-100/80 hover:bg-slate-200 text-slate-700 transition"
                >
                  Minimalist
                </button>
                <button 
                  onClick={() => applyPreset('neon')} 
                  className="px-2.5 py-1.5 text-xs font-bold rounded-lg bg-slate-100/80 hover:bg-slate-200 text-slate-700 transition"
                >
                  Vibrant Hologram
                </button>
                <button 
                  onClick={() => applyPreset('softSunset')} 
                  className="px-2.5 py-1.5 text-xs font-bold rounded-lg bg-slate-100/80 hover:bg-slate-200 text-slate-700 transition"
                >
                  Dreamy Aura
                </button>
              </div>
            </div>

            <hr className="border-slate-100" />

            {/* SATURATION SLIDER */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center text-xs font-bold text-slate-700">
                <label>Color Saturation</label>
                <span className="text-[11px] font-mono text-orange-500 bg-orange-50 px-2 py-0.5 rounded">{saturation}%</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="200" 
                value={saturation} 
                onChange={(e) => setSaturation(parseInt(e.target.value))} 
                className="w-full"
              />
            </div>

            {/* OPACITY SLIDER */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center text-xs font-bold text-slate-700">
                <label>Glare Opacity</label>
                <span className="text-[11px] font-mono text-orange-500 bg-orange-50 px-2 py-0.5 rounded">{opacity}%</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={opacity} 
                onChange={(e) => setOpacity(parseInt(e.target.value))} 
                className="w-full"
              />
            </div>

            {/* GLOW BLUR SLIDER */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center text-xs font-bold text-slate-700">
                <label>Aura Radius (Glow)</label>
                <span className="text-[11px] font-mono text-orange-500 bg-orange-50 px-2 py-0.5 rounded">{glow}px</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="30" 
                value={glow} 
                onChange={(e) => setGlow(parseInt(e.target.value))} 
                className="w-full"
              />
            </div>

            {/* THICKNESS SLIDER */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center text-xs font-bold text-slate-700">
                <label>Rim Thickness</label>
                <span className="text-[11px] font-mono text-orange-500 bg-orange-50 px-2 py-0.5 rounded">{border}px</span>
              </div>
              <input 
                type="range" 
                min="0.5" 
                max="5" 
                step="0.5" 
                value={border} 
                onChange={(e) => setBorder(parseFloat(e.target.value))} 
                className="w-full"
              />
            </div>

            {/* EDGE BLUR SLIDER */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center text-xs font-bold text-slate-700">
                <label>Rim Softness (Blur)</label>
                <span className="text-[11px] font-mono text-orange-500 bg-orange-50 px-2 py-0.5 rounded">{edgeBlur}px</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="10" 
                step="0.5" 
                value={edgeBlur} 
                onChange={(e) => setEdgeBlur(parseFloat(e.target.value))} 
                className="w-full"
              />
            </div>

            <hr className="border-slate-100 my-2" />

            <button 
              onClick={() => applyPreset('default')} 
              className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold transition-colors"
            >
              Reset to Balanced
            </button>
          </div>
        </aside>

      </div>
    </div>
  )
}