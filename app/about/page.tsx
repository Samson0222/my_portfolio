import BentoGrid from '@/components/about/BentoGrid'
import PhilosophySection from '@/components/about/PhilosophySection'
import EcosystemSection from '@/components/about/EcosystemSection'
import EtherealBlurBanner from '@/components/about/EtherealBlurBanner'
import { Footer } from '@/components/Footer'

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        <BentoGrid />
        <PhilosophySection />
        <EcosystemSection />
        <EtherealBlurBanner />
      </main>
      <Footer />
    </div>
  )
}
