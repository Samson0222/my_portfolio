import { Navbar } from '@/components/Navbar'

export default function Home() {
  return (
    <div className="min-h-screen" style={{ background: 'var(--background)' }}>
      <Navbar />

      {/* ── Placeholder sections — Phase 2 will fill these ─────────────── */}
      <main>
        <section id="about"      className="min-h-screen flex items-center justify-center">
          <p style={{ color: 'var(--text-secondary)' }}>Hero — Phase 2</p>
        </section>
        <section id="projects"   className="min-h-screen flex items-center justify-center">
          <p style={{ color: 'var(--text-secondary)' }}>Journey — Phase 2</p>
        </section>
        <section id="playground" className="min-h-screen flex items-center justify-center">
          <p style={{ color: 'var(--text-secondary)' }}>Awards — Phase 2</p>
        </section>
        <section id="contact"    className="min-h-screen flex items-center justify-center">
          <p style={{ color: 'var(--text-secondary)' }}>Capabilities — Phase 2</p>
        </section>
      </main>
    </div>
  )
}
