import { useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import type { SitemapPage } from '@/data/types'
import { cn } from '@/lib/utils'
import { MiniButton } from './kit/ui'

interface MiniSiteProps {
  brand: string
  /** Top-level sitemap pages, used for the nav. */
  pages: SitemapPage[]
  /** Id of the top-level page that should appear active. */
  activeTopId: string
  navigate: (pageId: string) => void
  children: ReactNode
}

/**
 * Shell of the client's future website: a responsive nav and footer around
 * the current page preview. Navigation calls `navigate`, which the preview
 * dialog turns into browser-style history.
 */
export function MiniSite({ brand, pages, activeTopId, navigate, children }: MiniSiteProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const contact = pages.find((p) => p.previewId === 'contact')
  const navPages = pages.filter((p) => p !== contact)

  const go = (id: string) => {
    setMenuOpen(false)
    navigate(id)
  }

  return (
    <div className="flex min-h-full flex-col bg-preview-bg font-sans text-preview-fg">
      <header className="sticky top-0 z-30 border-b border-preview-border bg-preview-bg/90 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-5 @3xl:px-12 @5xl:max-w-none">
          <button
            type="button"
            onClick={() => go(pages[0]?.id ?? '')}
            className="flex items-center gap-2 font-display text-lg font-semibold"
          >
            <span className="grid size-7 place-items-center rounded-lg bg-preview-dark text-sm text-preview-accent">
              {brand[0]}
            </span>
            {brand}
          </button>

          <nav aria-label="Mini-site" className="hidden @3xl:block">
            <ul className="flex items-center gap-1">
              {navPages.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => go(p.id)}
                    aria-current={activeTopId === p.id ? 'page' : undefined}
                    className={cn(
                      'relative rounded-full px-3 py-1.5 text-sm transition-colors',
                      activeTopId === p.id
                        ? 'text-preview-fg'
                        : 'text-preview-fg-muted hover:text-preview-fg',
                    )}
                  >
                    {activeTopId === p.id && (
                      <motion.span
                        layoutId="mini-nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-preview-muted"
                        transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                      />
                    )}
                    {p.title}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            {contact && (
              <MiniButton
                variant="dark"
                className="hidden px-4 py-2 @lg:inline-flex"
                onClick={() => go(contact.id)}
              >
                {contact.title} <ArrowUpRight />
              </MiniButton>
            )}
            <button
              type="button"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              className="grid size-9 place-items-center rounded-full hover:bg-preview-muted @3xl:hidden"
            >
              {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.ul
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden border-t border-preview-border @3xl:hidden"
            >
              {pages.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => go(p.id)}
                    className={cn(
                      'flex w-full items-center justify-between px-5 py-3 text-left font-display text-base hover:bg-preview-muted',
                      activeTopId === p.id && 'font-semibold',
                    )}
                  >
                    {p.title}
                    {activeTopId === p.id && (
                      <span className="size-2 rounded-full bg-preview-accent" />
                    )}
                  </button>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-preview-dark px-5 py-10 text-white @3xl:px-12">
        <div className="mx-auto flex max-w-5xl flex-col gap-8 @3xl:flex-row @3xl:items-end @3xl:justify-between">
          <div>
            <p className="font-display text-2xl font-semibold">{brand}</p>
            <p className="mt-2 max-w-xs text-sm text-white/60">
              Biznesiniz üçün etibarlı bələdçi. Bakı, Azərbaycan.
            </p>
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/70">
            {pages.map((p) => (
              <li key={p.id}>
                <button
                  type="button"
                  onClick={() => go(p.id)}
                  className="hover:text-preview-accent"
                >
                  {p.title}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <p className="mx-auto mt-8 max-w-5xl border-t border-white/10 pt-6 text-xs text-white/40">
          © 2027 {brand}. All rights reserved.
        </p>
      </footer>
    </div>
  )
}
