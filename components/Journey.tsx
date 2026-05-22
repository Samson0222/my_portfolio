'use client'

const NODES = [
  {
    year: '2022',
    title: 'Started in Software Engineering',
    org: 'University of Technology',
    description:
      'Began a Bachelor of Engineering (Software) — fell in love with systems thinking, distributed architecture, and the intersection of UX and code.',
    side: 'left',
  },
  {
    year: '2023',
    title: 'First AI Research Role',
    org: 'AI Lab Internship',
    description:
      'Worked on NLP pipelines and fine-tuning LLMs for enterprise knowledge retrieval. Published first technical writeup on retrieval-augmented generation.',
    side: 'right',
  },
  {
    year: '2024 – Now',
    title: 'AI Developer & Strategist',
    org: 'Freelance & Open Source',
    description:
      'Designing and shipping production AI systems — from generative UI prototypes to autonomous agent workflows — while advising startups on AI integration strategy.',
    side: 'left',
  },
]

function TimelineCard({
  node,
  index,
}: {
  node: (typeof NODES)[number]
  index: number
}) {
  return (
    /* Mobile: full-width left-spine. Desktop: alternating left/right */
    <div
      className={`relative flex flex-col md:flex-row items-start md:items-center gap-0 ${
        node.side === 'right' ? 'md:flex-row-reverse' : ''
      }`}
    >
      {/* Card */}
      <div
        className={`w-full md:w-[calc(50%-2rem)] rounded-3xl p-6 ${
          node.side === 'right' ? 'md:ml-auto' : 'md:mr-auto'
        }`}
        style={{
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
        }}
      >
        <span
          className="text-xs font-semibold tracking-widest uppercase mb-1 block"
          style={{ color: 'var(--accent-from)' }}
        >
          {node.year}
        </span>
        <h3
          className="text-lg font-bold mb-0.5 leading-snug"
          style={{ color: 'var(--text-primary)' }}
        >
          {node.title}
        </h3>
        <span
          className="text-xs font-medium mb-3 block"
          style={{ color: 'var(--text-secondary)' }}
        >
          {node.org}
        </span>
        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          {node.description}
        </p>
      </div>

      {/* Spine dot — desktop only centred, mobile left-rail */}
      <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 z-10 flex-col items-center">
        <div
          className="w-4 h-4 rounded-full border-2"
          style={{
            background: 'linear-gradient(to bottom right, var(--accent-from), var(--accent-to))',
            borderColor: 'var(--background)',
          }}
        />
      </div>
    </div>
  )
}

export function Journey() {
  return (
    <section id="projects" className="py-24 px-4 md:px-8 lg:px-16">
      <div className="w-full max-w-6xl mx-auto">

        {/* Section header */}
        <div className="mb-16 text-center">
          <span
            className="text-xs font-semibold tracking-widest uppercase mb-3 block"
            style={{ color: 'var(--accent-secondary)' }}
          >
            My Journey
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold"
            style={{ color: 'var(--text-primary)' }}
          >
            How I got here
          </h2>
        </div>

        {/* Mobile layout: simple vertical stack with left border spine */}
        <div className="flex flex-col gap-8 md:hidden relative">
          <div
            className="absolute left-0 top-0 bottom-0 w-px"
            style={{ background: 'var(--spine-color)' }}
          />
          {NODES.map((node, i) => (
            <div key={i} className="pl-6 relative">
              {/* Mobile dot */}
              <div
                className="absolute left-0 -translate-x-1/2 top-6 w-3 h-3 rounded-full"
                style={{
                  background: 'linear-gradient(to bottom right, var(--accent-from), var(--accent-to))',
                }}
              />
              <div
                className="rounded-3xl p-6"
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                }}
              >
                <span
                  className="text-xs font-semibold tracking-widest uppercase mb-1 block"
                  style={{ color: 'var(--accent-from)' }}
                >
                  {node.year}
                </span>
                <h3
                  className="text-lg font-bold mb-0.5 leading-snug"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {node.title}
                </h3>
                <span
                  className="text-xs font-medium mb-3 block"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {node.org}
                </span>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {node.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop layout: alternating cards with centre spine */}
        <div className="hidden md:flex flex-col gap-12 relative">
          {/* Centre spine line */}
          <div
            className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px"
            style={{ background: 'var(--spine-color)' }}
          />
          {NODES.map((node, i) => (
            <TimelineCard key={i} node={node} index={i} />
          ))}
        </div>

      </div>
    </section>
  )
}
