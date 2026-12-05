import { MotionConfig } from 'motion/react'
import { TooltipProvider } from '@/components/ui/tooltip'
import { Header } from '@/components/layout/Header'
import { Hero } from '@/components/sections/Hero'
import { Roadmap } from '@/components/sections/Roadmap'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <TooltipProvider delayDuration={150}>
        <div className="bg-grain min-h-dvh">
          <Header />
          <main className="relative z-10">
            <Hero />
            <Roadmap />
          </main>
        </div>
      </TooltipProvider>
    </MotionConfig>
  )
}
