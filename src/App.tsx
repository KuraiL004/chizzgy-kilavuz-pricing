import { useEffect } from 'react'
import { MotionConfig } from 'motion/react'
import { TooltipProvider } from '@/components/ui/tooltip'
import { Header } from '@/components/layout/Header'
import { Hero } from '@/components/sections/Hero'
import { Investment } from '@/components/sections/Investment'
import { NextSteps } from '@/components/sections/NextSteps'
import { PagePreviews } from '@/components/sections/PagePreviews'
import { Portfolio } from '@/components/sections/Portfolio'
import { Roadmap } from '@/components/sections/Roadmap'
import { Sitemap } from '@/components/sections/Sitemap'
import { PreviewProvider } from '@/previews/PreviewProvider'

type CubeRollWindow = Window & { CubeRoll?: { init: (scope?: ParentNode) => void } }

export default function App() {
  // public/cube-roll.js animates every [data-cube-roll] element; the page is
  // rendered by React after the script has run, so start it once mounted.
  useEffect(() => {
    ;(window as CubeRollWindow).CubeRoll?.init()
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <TooltipProvider delayDuration={150}>
        <PreviewProvider>
          <div className="bg-grain min-h-dvh">
            <Header />
            <main className="relative z-10">
              <Hero />
              <PagePreviews />
              <Sitemap />
              <Roadmap />
              <Portfolio />
              <Investment />
              <NextSteps />
            </main>
          </div>
        </PreviewProvider>
      </TooltipProvider>
    </MotionConfig>
  )
}
