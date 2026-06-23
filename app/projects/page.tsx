import ContributionGraph from '@/components/projects/ContributionGraph'
import ProjectGrid from '@/components/projects/ProjectGrid'
import { Footer } from '@/components/Footer'

export interface ContributionDay {
  date: string
  count: number
  level: 0 | 1 | 2 | 3 | 4
}

const INITIAL_YEAR = new Date().getFullYear()

async function fetchContributions(): Promise<{ contributions: ContributionDay[]; total: number } | null> {
  try {
    const years = [INITIAL_YEAR - 1, INITIAL_YEAR]
    const responses = await Promise.all(
      years.map((year) =>
        fetch(`https://github-contributions-api.jogruber.de/v4/Samson0222?y=${year}`, {
          next: { revalidate: 3600 },
        })
      )
    )
    if (responses.some((res) => !res.ok)) return null

    const [previousData, currentData] = await Promise.all(
      responses.map((res) => res.json() as Promise<{ contributions: ContributionDay[]; total: Record<string, number> }>)
    )
    const total = currentData.contributions.reduce((sum, d) => sum + d.count, 0)
    return {
      contributions: [...previousData.contributions, ...currentData.contributions],
      total,
    }
  } catch {
    return null
  }
}

export default async function ProjectsPage() {
  const github = await fetchContributions()

  return (
    <div className="min-h-screen flex flex-col">
      <main className="relative flex-1 overflow-hidden">

        {/* Background accent orbs */}
        <div
          className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full blur-[140px] pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, color-mix(in srgb, var(--accent-from) 10%, transparent), transparent 70%)',
          }}
        />
        <div
          className="absolute -bottom-32 -left-32 w-[500px] h-[500px] rounded-full blur-[130px] pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, color-mix(in srgb, var(--accent-secondary) 8%, transparent), transparent 70%)',
          }}
        />
        <div
          className="absolute top-[40%] left-[25%] w-[400px] h-[400px] rounded-full blur-[120px] pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, color-mix(in srgb, var(--accent-to) 5%, transparent), transparent 70%)',
          }}
        />

        <div className="relative z-10 w-full max-w-5xl mx-auto px-4 md:px-8 pt-28 pb-16 space-y-8">

          {/* Page header */}
          <header className="text-center space-y-3">
            <div
              className="inline-flex items-center gap-2 mb-8 px-3 py-1.5 rounded-full font-mono text-[10px] tracking-widest uppercase font-bold"
              style={{
                background: 'color-mix(in srgb, var(--nav-bg) 80%, transparent)',
                border: '1px solid var(--border)',
                color: 'var(--text-secondary)',
                boxShadow: '0 0 15px color-mix(in srgb, var(--background) 75%, transparent)',
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#4ADE80' }} />
              Open Source Work
            </div>

            <h1
              className="text-4xl md:text-5xl font-extrabold tracking-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              Featured{' '}
              <span className="gradient-text text-glow">GitHub Projects</span>
            </h1>

            <p
              className="text-sm max-w-2xl mx-auto leading-relaxed text-justify"
              style={{ color: 'var(--text-secondary)' }}
            >
              A closer look at the AI agents, generative AI models, medical imaging workflows,
              and custom computer vision pipelines I have been crafting in public.
            </p>
          </header>

          {/* Contribution activity graph */}
          <ContributionGraph
            contributions={github?.contributions ?? null}
            total={github?.total ?? null}
            initialYear={INITIAL_YEAR}
          />

          {/* Project filter tabs + card grid */}
          <ProjectGrid />

        </div>
      </main>

      <Footer />
    </div>
  )
}
