'use client'

import { useState } from 'react'
import { Navbar }        from '@/components/Navbar'
import { Hero }          from '@/components/Hero'
import { Journey }       from '@/components/Journey'
import { AwardsBento }   from '@/components/AwardsBento'
import { Capabilities }  from '@/components/Capabilities'
import { Footer }        from '@/components/Footer'
import { AtmospherePanel } from '@/components/AtmospherePanel'

export default function Home() {
  const [panelOpen, setPanelOpen] = useState(false)
  const openPanel = () => setPanelOpen(true)

  return (
    <div className="min-h-screen">
      <Navbar onOpenPanel={openPanel} />
      <main>
        <Hero />
        <Journey />
        <AwardsBento />
        <Capabilities />
      </main>
      <Footer onOpenPanel={() => setPanelOpen(true)} />
      <AtmospherePanel isOpen={panelOpen} onClose={() => setPanelOpen(false)} />
    </div>
  )
}
