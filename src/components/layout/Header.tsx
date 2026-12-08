import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Menu, MonitorSmartphone, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ChizzgyLogo } from '@/components/common/Logo'
import { useActiveSection } from '@/hooks/useActiveSection'
import { project } from '@/data/project'
import { SECTIONS } from '@/lib/sections'
import { usePreview } from '@/previews/preview-context'
import { cn } from '@/lib/utils'

const SECTION_IDS = SECTIONS.map((s) => s.id)
/** The mock site opens on its home page; from there the client browses freely. */
const HOME_ID = project.sitemap.pages[0]?.id ?? ''
const BRAND = project.client.brandName

export function Header() {
  const active = useActiveSection(SECTION_IDS)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { openPreview } = usePreview()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-colors duration-300 print:hidden',
        scrolled || open
          ? 'border-b border-border bg-background/80 backdrop-blur-xl'
          : 'border-b border-transparent',
      )}
    >
      <div className="container-page flex h-header items-center justify-between gap-6">
        <a href="#top" aria-label="Başa dön" className="shrink-0">
          <ChizzgyLogo />
        </a>

        <nav aria-label="Bölümler" className="hidden xl:block">
          <ul className="flex items-center gap-1 rounded-full border border-border bg-surface/60 p-1">
            {SECTIONS.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  aria-current={active === section.id ? 'true' : undefined}
                  className={cn(
                    'relative block rounded-full px-3.5 py-1.5 text-sm font-bold whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground',
                    active === section.id && 'text-foreground',
                  )}
                >
                  {active === section.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-secondary"
                      transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                    />
                  )}
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="lg"
            className="rounded-full px-3 xl:px-4"
            aria-label={`Siteyi gezin: ${BRAND} için hazırlanan web sitesini açar`}
            title={`${BRAND} web sitesinde gezinin`}
            onClick={() => {
              setOpen(false)
              openPreview(HOME_ID)
            }}
          >
            <MonitorSmartphone />
            <span className="hidden xl:inline">Siteyi gezin</span>
          </Button>
          <Button asChild size="lg" className="hidden rounded-full px-4 sm:inline-flex">
            <a href="#next-steps">
              Onayla &amp; Başla <ArrowRight />
            </a>
          </Button>
          <Button
            variant="ghost"
            size="icon-lg"
            className="xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Bölümler"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden xl:hidden"
          >
            <ul className="container-page flex flex-col gap-1 pb-5">
              {SECTIONS.map((section, i) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between rounded-lg px-3 py-3 font-display text-lg hover:bg-secondary"
                  >
                    {section.label}
                    <span className="text-xs text-subtle-foreground tabular-nums">0{i + 2}</span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
