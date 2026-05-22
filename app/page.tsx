import { Navbar }      from '@/components/Navbar'
import { Hero }        from '@/components/Hero'
import { Journey }     from '@/components/Journey'
import { AwardsBento } from '@/components/AwardsBento'
import { Capabilities } from '@/components/Capabilities'
import { Footer }      from '@/components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen" style={{ background: 'var(--background)' }}>
      <Navbar />
      <main>
        <Hero />
        <Journey />
        <AwardsBento />
        <Capabilities />
      </main>
      <Footer />
    </div>
  )
}
