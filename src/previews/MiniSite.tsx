import { useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, ChevronDown, Mail, Menu, MessageCircle, Phone, X } from 'lucide-react'
import type { SitemapPage } from '@/data/types'
import { cn } from '@/lib/utils'
import { WHATSAPP_NUMBER } from './kit/content'
import { MiniButton } from './kit/ui'

interface MiniSiteProps {
  brand: string
  /** Client logo (from project.ts); falls back to the brand name. */
  logo?: string
  domain: string
  /** Top-level sitemap pages, used for the nav. */
  pages: SitemapPage[]
  /** Id of the top-level page that should appear active. */
  activeTopId: string
  navigate: (pageId: string) => void
  children: ReactNode
}

const label = (p: SitemapPage) => p.navLabel ?? p.title
const visibleChildren = (p: SitemapPage) => (p.children ?? []).filter((c) => !c.template)

function BrandMark({ brand, logo }: { brand: string; logo?: string }) {
  if (logo) {
    return <img src={logo} alt={brand} className="h-12 w-auto mix-blend-multiply" />
  }
  return <span className="font-display text-lg font-semibold">{brand}</span>
}

/** Floating WhatsApp button, fixed to the bottom of the frame on every page. */
function WhatsAppButton() {
  return (
    <div className="pointer-events-none sticky bottom-0 z-40 h-0">
      <div className="absolute right-4 bottom-4 @3xl:right-6 @3xl:bottom-6">
        <motion.a
          href="#"
          onClick={(e) => e.preventDefault()}
          aria-label="WhatsApp ile yazın"
          title={`WhatsApp: ${WHATSAPP_NUMBER}`}
          whileHover={{ scale: 1.08 }}
          className="group pointer-events-auto relative isolate flex items-center gap-2 rounded-full bg-[#25d366] p-3.5 text-white shadow-lg shadow-black/20"
        >
          <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25d366] opacity-30" />
          <MessageCircle className="size-6 fill-white/20" />
        </motion.a>
      </div>
    </div>
  )
}

/**
 * Shell of the client's future website: a top bar, a nav with dropdowns
 * (a mega menu for pages with sub-categories), and a footer around the
 * current page. Navigation calls `navigate`, which the preview dialog turns
 * into browser-style history.
 */
export function MiniSite({
  brand,
  logo,
  domain,
  pages,
  activeTopId,
  navigate,
  children,
}: MiniSiteProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [dropdown, setDropdown] = useState<string | null>(null)
  const [expanded, setExpanded] = useState<string | null>(null)
  const home = pages[0]
  const contact = pages.find((p) => p.previewId === 'contact')
  const navPages = pages.filter((p) => p !== home)

  const go = (id: string) => {
    setMenuOpen(false)
    setDropdown(null)
    navigate(id)
  }

  return (
    <div className="flex min-h-full flex-col bg-preview-bg font-sans text-preview-fg">
      {/* Top bar */}
      <div className="hidden bg-preview-dark px-5 text-xs text-white/70 @3xl:block @3xl:px-12">
        <div className="mx-auto flex h-9 max-w-6xl items-center justify-between">
          <span>Görsel çözümler · Dijital baskı hizmetleri</span>
          <span className="flex items-center gap-5">
            <span className="flex items-center gap-1.5">
              <Phone className="size-3.5" /> {WHATSAPP_NUMBER}
            </span>
            <span className="flex items-center gap-1.5">
              <Mail className="size-3.5" /> info@{domain}
            </span>
          </span>
        </div>
      </div>

      <header
        className="sticky top-0 z-30 border-b border-preview-border bg-preview-bg/95 backdrop-blur"
        onMouseLeave={() => setDropdown(null)}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 @3xl:px-12 @6xl:px-0">
          <button
            type="button"
            onClick={() => go(home?.id ?? '')}
            aria-label={`${brand} — ${home?.title ?? ''}`}
          >
            <BrandMark brand={brand} logo={logo} />
          </button>

          <nav aria-label="Site menüsü" className="hidden @4xl:block">
            <ul className="flex items-center gap-0.5">
              {navPages.map((p) => {
                const kids = visibleChildren(p)
                const isActive = activeTopId === p.id
                const mega = kids.some((k) => k.children?.length)
                return (
                  <li
                    key={p.id}
                    className={cn(!mega && 'relative')}
                    onMouseEnter={() => setDropdown(kids.length ? p.id : null)}
                  >
                    <button
                      type="button"
                      onClick={() => go(p.id)}
                      onFocus={() => setDropdown(kids.length ? p.id : null)}
                      aria-current={isActive ? 'page' : undefined}
                      aria-expanded={kids.length ? dropdown === p.id : undefined}
                      className={cn(
                        'relative flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors',
                        isActive
                          ? 'text-preview-fg'
                          : 'text-preview-fg-muted hover:text-preview-fg',
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="mini-nav-pill"
                          className="absolute inset-0 -z-10 rounded-full bg-preview-muted"
                          transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                        />
                      )}
                      {label(p)}
                      {kids.length > 0 && (
                        <ChevronDown
                          className={cn(
                            'size-3.5 transition-transform',
                            dropdown === p.id && 'rotate-180',
                          )}
                        />
                      )}
                    </button>

                    <AnimatePresence>
                      {dropdown === p.id && kids.length > 0 && (
                        <motion.div
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.15 }}
                          className={cn(
                            'absolute top-full z-40 pt-2',
                            mega ? 'inset-x-0 px-5 @3xl:px-12' : 'left-0 w-60',
                          )}
                        >
                          {mega ? (
                            <div className="mx-auto grid max-w-6xl grid-cols-4 gap-x-6 gap-y-5 rounded-2xl border border-preview-border bg-preview-surface p-6 shadow-2xl shadow-preview-fg/10">
                              {kids.map((k) => (
                                <div key={k.id}>
                                  <button
                                    type="button"
                                    onClick={() => go(k.id)}
                                    className="text-left font-display text-sm font-semibold hover:underline hover:underline-offset-4"
                                  >
                                    {k.title}
                                  </button>
                                  {k.children?.length ? (
                                    <ul className="mt-2 flex flex-col gap-1">
                                      {k.children.slice(0, 6).map((g) => (
                                        <li key={g.id}>
                                          <button
                                            type="button"
                                            onClick={() => go(g.id)}
                                            className="text-left text-xs text-preview-fg-muted hover:text-preview-fg"
                                          >
                                            {g.title}
                                          </button>
                                        </li>
                                      ))}
                                      {k.children.length > 6 && (
                                        <li>
                                          <button
                                            type="button"
                                            onClick={() => go(k.id)}
                                            className="text-xs font-medium hover:underline"
                                          >
                                            +{k.children.length - 6} daha
                                          </button>
                                        </li>
                                      )}
                                    </ul>
                                  ) : null}
                                </div>
                              ))}
                            </div>
                          ) : (
                            <ul className="rounded-2xl border border-preview-border bg-preview-surface p-2 shadow-2xl shadow-preview-fg/10">
                              {kids.map((k) => (
                                <li key={k.id}>
                                  <button
                                    type="button"
                                    onClick={() => go(k.id)}
                                    className="w-full rounded-xl px-3 py-2 text-left text-sm hover:bg-preview-muted"
                                  >
                                    {k.title}
                                  </button>
                                </li>
                              ))}
                            </ul>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            {contact && (
              <MiniButton
                className="px-3.5 py-2 text-xs @lg:px-4 @lg:text-sm"
                onClick={() => go(contact.id)}
              >
                Teklif Al <ArrowUpRight />
              </MiniButton>
            )}
            <button
              type="button"
              aria-label={menuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              className="grid size-9 place-items-center rounded-full hover:bg-preview-muted @4xl:hidden"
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
              className="overflow-hidden border-t border-preview-border @4xl:hidden"
            >
              {navPages.map((p) => {
                const kids = visibleChildren(p)
                const isOpen = expanded === p.id
                return (
                  <li key={p.id} className="border-b border-preview-border/60 last:border-0">
                    <div className="flex items-center">
                      <button
                        type="button"
                        onClick={() => go(p.id)}
                        className={cn(
                          'flex flex-1 items-center gap-2 px-5 py-3 text-left font-display text-base',
                          activeTopId === p.id && 'font-semibold',
                        )}
                      >
                        {activeTopId === p.id && (
                          <span className="size-2 rounded-full bg-preview-accent" />
                        )}
                        {p.title}
                      </button>
                      {kids.length > 0 && (
                        <button
                          type="button"
                          aria-label={`${p.title} alt sayfaları`}
                          aria-expanded={isOpen}
                          onClick={() => setExpanded(isOpen ? null : p.id)}
                          className="grid size-12 place-items-center"
                        >
                          <ChevronDown
                            className={cn('size-4 transition-transform', isOpen && 'rotate-180')}
                          />
                        </button>
                      )}
                    </div>
                    {isOpen && (
                      <ul className="bg-preview-muted/60 pb-2">
                        {kids.map((k) => (
                          <li key={k.id}>
                            <button
                              type="button"
                              onClick={() => go(k.id)}
                              className="w-full px-8 py-2 text-left text-sm text-preview-fg-muted hover:text-preview-fg"
                            >
                              {k.title}
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                )
              })}
              {contact && (
                <li className="p-4">
                  <MiniButton className="w-full" onClick={() => go(contact.id)}>
                    Teklif Al <ArrowUpRight />
                  </MiniButton>
                </li>
              )}
            </motion.ul>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-preview-dark px-5 py-12 text-white @3xl:px-12">
        <div className="mx-auto grid max-w-6xl gap-10 @3xl:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-2xl font-semibold">{brand}</p>
            <p className="mt-2 max-w-xs text-sm text-white/60">
              Bayrak, dijital baskı ve taraftar ürünlerinde tasarımdan montaja tek adres.
            </p>
            <p className="mt-5 flex items-center gap-2 text-sm text-white/80">
              <Phone className="size-4 text-preview-accent" /> {WHATSAPP_NUMBER}
            </p>
          </div>
          {navPages
            .filter((p) => visibleChildren(p).length)
            .slice(0, 2)
            .map((p) => (
              <div key={p.id}>
                <button
                  type="button"
                  onClick={() => go(p.id)}
                  className="text-xs font-semibold tracking-[0.18em] text-white/40 uppercase hover:text-white"
                >
                  {p.title}
                </button>
                <ul className="mt-3 flex flex-col gap-2 text-sm text-white/70">
                  {visibleChildren(p)
                    .slice(0, 6)
                    .map((k) => (
                      <li key={k.id}>
                        <button
                          type="button"
                          onClick={() => go(k.id)}
                          className="text-left hover:text-preview-accent"
                        >
                          {k.title}
                        </button>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
        </div>
        <div className="mx-auto mt-10 flex max-w-6xl flex-wrap justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/40">
          <p>© 2027 {brand}. Tüm hakları saklıdır.</p>
          <ul className="flex flex-wrap gap-x-4 gap-y-1">
            {navPages
              .filter((p) => !visibleChildren(p).length)
              .map((p) => (
                <li key={p.id}>
                  <button type="button" onClick={() => go(p.id)} className="hover:text-white">
                    {p.title}
                  </button>
                </li>
              ))}
          </ul>
        </div>
      </footer>

      <WhatsAppButton />
    </div>
  )
}
