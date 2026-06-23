import { ExternalLink, Star, GitFork } from 'lucide-react'

export interface Project {
  id: string
  name: string
  tags: string[]
  text: string
  category: string
  lang: string
  langColor: string
  stars: number
  forks: number
  url: string
}

const MAX_VISIBLE_TAGS = 3

export default function ProjectCard({ project }: { project: Project }) {
  const visibleTags = project.tags.slice(0, MAX_VISIBLE_TAGS)
  const hiddenCount = project.tags.length - MAX_VISIBLE_TAGS

  return (
    <div className="project-colorful-card about-glass-card relative rounded-2xl overflow-hidden flex flex-col h-[270px] md:h-[340px] transition-transform duration-300 hover:-translate-y-1">
      {/* Colorful glow border (light mode only) */}
      <div className="project-glow-punch-wrapper z-0">
        <div className="project-glow-source project-static-layer" />
      </div>
      <div className="project-sharp-punch-wrapper z-0">
        <div className="project-sharp-source project-static-layer" />
      </div>

      <div className="relative z-10 p-5 md:p-6 flex flex-col flex-1 min-h-0">

        {/* Top bar: ID + external link icon */}
        <div className="flex items-center justify-between mb-2 md:mb-3 shrink-0">
          <span className="font-mono text-[11px] font-bold" style={{ color: 'var(--accent-from)' }}>
            {'// '}
            {project.id}
          </span>
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            title="Open repository"
            className="project-icon-btn p-1.5 rounded-lg"
          >
            <ExternalLink className="w-3.5 h-3.5" style={{ color: 'var(--text-secondary)' }} />
          </a>
        </div>

        {/* Project name */}
        <h4 className="project-card-name text-lg font-bold tracking-tight mb-2 md:mb-3 shrink-0">
          {project.name}
        </h4>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-3 md:mb-4 shrink-0">
          {visibleTags.map((tag) => (
            <span
              key={tag}
              className="text-[9px] font-mono tracking-wider font-bold px-2 py-0.5 rounded"
              style={{
                background: 'color-mix(in srgb, var(--surface) 80%, transparent)',
                border: '1px solid var(--border)',
                color: 'var(--text-secondary)',
              }}
            >
              {tag}
            </span>
          ))}
          {hiddenCount > 0 && (
            <span
              className="text-[9px] font-mono tracking-wider font-bold px-2 py-0.5 rounded"
              style={{
                background: 'color-mix(in srgb, var(--accent-from) 8%, transparent)',
                border: '1px solid color-mix(in srgb, var(--accent-from) 22%, transparent)',
                color: 'var(--accent-from)',
              }}
            >
              +{hiddenCount}
            </span>
          )}
        </div>

        {/* Description — scrollable if content overflows */}
        <div className="flex-1 overflow-y-auto min-h-0 no-scrollbar">
          <p
            className="text-xs leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            {project.text}
          </p>
        </div>

        {/* Footer: language + stats */}
        <div
          className="flex items-center justify-between mt-3 pt-3 md:mt-4 md:pt-4 shrink-0"
          style={{ borderTop: '1px solid var(--border)' }}
        >
          <div className="flex items-center gap-2">
            <div
              className="w-2.5 h-2.5 rounded-full flex-shrink-0"
              style={{ backgroundColor: project.langColor }}
            />
            <span
              className="font-mono text-[10px] font-extrabold tracking-wide"
              style={{ color: 'var(--text-secondary)' }}
            >
              {project.lang}
            </span>
          </div>

          <div
            className="flex items-center gap-3 font-mono text-[11px] font-bold"
            style={{ color: 'var(--text-secondary)' }}
          >
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5" style={{ color: 'var(--accent-from)' }} />
              <span>{project.stars}</span>
            </div>
            <div className="flex items-center gap-1">
              <GitFork className="w-3 h-3" />
              <span>{project.forks}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
