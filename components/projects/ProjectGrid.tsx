'use client'

import { useState, useMemo } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import ProjectCard, { type Project } from './ProjectCard'

const CATEGORIES = ['ALL', 'AI / ML', 'COMPUTER VISION', 'MOBILE'] as const
type Category = typeof CATEGORIES[number]

const PROJECT_DATA: Project[] = [
  {
    id: '01',
    name: 'Monaw',
    tags: ['AGENTIC-AI', 'AI-AGENT', 'DESKTOP-AUTOMATION', 'MCP', 'PYTHON'],
    text: "A local-first Windows desktop AI agent that works directly inside the user's machine with full controlled file management, terminal shell, browser interaction, integrated memory, and scheduled triggers.",
    category: 'AI / ML',
    lang: 'PYTHON',
    langColor: '#38bdf8',
    stars: 11,
    forks: 1,
    url: 'https://github.com/Samson0222',
  },
  {
    id: '02',
    name: 'ThinkStorm',
    tags: ['BRAINSTORMING', 'GENAI', 'GOOGLE-GENAI', 'VITE', 'JAVASCRIPT'],
    text: "An AI-powered brainstorming workspace that converts loose, unstructured thoughts and prompts into organized, interactive mind maps, flowcharts, and structured technical write-ups.",
    category: 'AI / ML',
    lang: 'JAVASCRIPT',
    langColor: '#eab308',
    stars: 0,
    forks: 0,
    url: 'https://github.com/Samson0222',
  },
  {
    id: '03',
    name: 'Budgie',
    tags: ['FLUTTER', 'DART', 'GOOGLE-GENERATIVE-AI', 'BUDGET-APP', 'MOBILE'],
    text: "A personal finance mobile application designed with Flutter for instant, camera and text-driven AI receipt categorization, smart expense breakdown, and adaptive financial goal tracking.",
    category: 'MOBILE',
    lang: 'DART',
    langColor: '#0ea5e9',
    stars: 4,
    forks: 0,
    url: 'https://github.com/Samson0222',
  },
  {
    id: '04',
    name: 'LPR-Yolo11-PaddleOCR',
    tags: ['YOLOV11', 'PADDLEOCR', 'OCR', 'COMPUTER-VISION', 'PYTHON'],
    text: "Real-time automated license plate recognition and text digitizing pipeline utilizing customized YOLOv11 detectors combined with highly localized PaddleOCR processing.",
    category: 'COMPUTER VISION',
    lang: 'PYTHON',
    langColor: '#38bdf8',
    stars: 2,
    forks: 0,
    url: 'https://github.com/Samson0222',
  },
  {
    id: '05',
    name: 'Lung-disease-cnn-classification',
    tags: ['CNN', 'DEEP-LEARNING', 'X-RAY', 'MEDICAL-IMAGING', 'JUPYTER'],
    text: "Convolutional Neural Network architecture designed to inspect chest X-ray scans and classify multi-class respiratory conditions with high precision matrices.",
    category: 'COMPUTER VISION',
    lang: 'JUPYTER NOTEBOOK',
    langColor: '#f97316',
    stars: 1,
    forks: 0,
    url: 'https://github.com/Samson0222',
  },
  {
    id: '06',
    name: 'Brain-Tumor-Detection-YOLOv11',
    tags: ['YOLOV11', 'MEDICAL-IMAGING', 'MRI-SCANS', 'OBJECT-DETECTION', 'PYTHON', 'JUPYTER'],
    text: "Fine-tuned YOLOv11 medical imaging tool configured to localize, classify, and track brain tumor regions in structural MRI datasets with dynamic segmentation overlays.",
    category: 'COMPUTER VISION',
    lang: 'JUPYTER NOTEBOOK',
    langColor: '#f97316',
    stars: 1,
    forks: 0,
    url: 'https://github.com/Samson0222',
  },
]

export default function ProjectGrid() {
  const shouldReduceMotion = useReducedMotion()
  const [selectedCategory, setSelectedCategory] = useState<Category>('ALL')

  const filteredProjects = useMemo(
    () =>
      selectedCategory === 'ALL'
        ? PROJECT_DATA
        : PROJECT_DATA.filter((p) => p.category === selectedCategory),
    [selectedCategory]
  )

  return (
    <section className="space-y-6">
      {/* Category filter tabs — underline style, centered, horizontal scroll on mobile */}
      <div
        className="flex flex-row justify-center gap-1 pb-1 no-scrollbar"
        style={{ overflowX: 'auto' }}
      >
        {CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat
          return (
            <button
              key={cat}
              aria-pressed={isActive}
              onClick={() => setSelectedCategory(cat)}
              className="relative px-3 py-2.5 text-xs md:text-sm font-semibold whitespace-nowrap transition-colors duration-200 shrink-0"
              style={{ color: isActive ? 'var(--accent-from)' : 'var(--text-secondary)' }}
            >
              {cat}
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full"
                  style={{
                    background: 'linear-gradient(to right, var(--accent-from), var(--accent-to))',
                    boxShadow: '0 0 12px var(--card-active-glow)',
                  }}
                />
              )}
            </button>
          )
        })}
      </div>

      {/* Project cards — each card owns its own whileInView so filter changes work correctly */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredProjects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: index * 0.08,
              ease: [0.25, 1, 0.5, 1] as const,
            }}
            className="flex flex-col"
          >
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
