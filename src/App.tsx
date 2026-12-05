import { MotionConfig } from 'motion/react'
import { TooltipProvider } from '@/components/ui/tooltip'
import { Header } from '@/components/layout/Header'
import { Hero } from '@/components/sections/Hero'
import { Investment } from '@/components/sections/Investment'
import { NextSteps } from '@/components/sections/NextSteps'
import { PagePreviews } from '@/components/sections/PagePreviews'
import { Roadmap } from '@/components/sections/Roadmap'
import { Sitemap } from '@/components/sections/Sitemap'
import { PreviewProvider } from '@/previews/PreviewProvider'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <TooltipProvider delayDuration={150}>
        <PreviewProvider>
          <div className="bg-grain min-h-dvh">
            <Header />
            <main className="relative z-10">
              <Hero />
              <Roadmap />
              <Sitemap />
              <PagePreviews />
              <Investment />
              <NextSteps />
            </main>
          </div>
        </PreviewProvider>
      </TooltipProvider>
    </MotionConfig>
  )
}
