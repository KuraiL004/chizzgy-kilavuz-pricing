import { useEffect, useState, type RefObject } from 'react'
import { ArrowUpRight, Loader2, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog'
import { Pill } from '@/components/common/Brand'
import { displayUrl, type PortfolioSite } from '@/data/portfolio'
import { startSitePreview } from '@/lib/sitePreview'
import { BrowserFrame, type Viewport } from '@/previews/BrowserFrame'
import { cn } from '@/lib/utils'

/** If a live site has not finished loading by then, show its screenshot instead. */
const LOAD_TIMEOUT_MS = 15000

/*
 * A browser window inside our page that shows one of our sites.
 * Every site loads live in an iframe (only while the window is open): directly
 * when it allows framing, otherwise through our relay, served from our own
 * origin at the site's real path (see src/lib/sitePreview.ts). A site that
 * cannot be relayed or fails to load in time shows a scrollable
 * full-page screenshot plus a small "Canlı siteyi aç ↗" link, so the window
 * is never blank. Radix Dialog gives focus trap, Esc, outside click and
 * scroll lock.
 */
export function SiteWindow({
  site,
  open,
  onOpenChange,
  returnFocusTo,
}: {
  site: PortfolioSite | null
  open: boolean
  onOpenChange: (open: boolean) => void
  /** The card that opened the window gets focus back when it closes. */
  returnFocusTo?: RefObject<HTMLElement | null>
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        onCloseAutoFocus={(e) => {
          const el = returnFocusTo?.current
          if (!el) return
          e.preventDefault()
          el.focus()
        }}
        className="flex h-dvh max-h-dvh w-full max-w-none flex-col gap-0 overflow-hidden rounded-none bg-background p-0 ring-border-strong sm:h-[min(920px,calc(100dvh-2rem))] sm:max-w-[min(1320px,calc(100vw-2rem))] sm:rounded-2xl"
      >
        {/* Keyed by site so every opening starts fresh (desktop view, loader). */}
        {site && <WindowBody key={site.slug} site={site} />}
      </DialogContent>
    </Dialog>
  )
}

function WindowBody({ site }: { site: PortfolioSite }) {
  // On phones the window opens in the phone view (the toggle is hidden there).
  const [viewport, setViewport] = useState<Viewport>(() =>
    window.matchMedia('(max-width: 767px)').matches ? 'mobile' : 'desktop',
  )
  const [reloadKey, setReloadKey] = useState(0)
  const relayed = site.embeddable ? undefined : site.preview
  /** The iframe's address; relayed sites get theirs once the preview helper is ready. */
  const [src, setSrc] = useState(site.embeddable ? site.url : undefined)
  /** live → iframe; screenshot → no live copy, or it did not load in time. */
  const [mode, setMode] = useState<'live' | 'screenshot'>(
    site.embeddable || relayed ? 'live' : 'screenshot',
  )
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (!relayed) return
    let active = true
    startSitePreview(relayed).then((ready) => {
      if (!active) return
      if (!ready) return setMode('screenshot')
      const { pathname, search } = new URL(site.url)
      setSrc(pathname + search)
    })
    return () => {
      active = false
    }
  }, [relayed, site.url])

  // Give up on a live site that never finishes loading.
  useEffect(() => {
    if (mode !== 'live' || loaded) return
    const t = window.setTimeout(() => setMode('screenshot'), LOAD_TIMEOUT_MS)
    return () => window.clearTimeout(t)
  }, [mode, loaded, reloadKey])

  const reload = () => {
    setLoaded(false)
    setReloadKey((k) => k + 1)
  }
  const shot =
    viewport === 'mobile'
      ? `/portfolio/${site.slug}-mobile.webp`
      : `/portfolio/${site.slug}-full.webp`

  return (
    <>
      {/* Header */}
      <div className="flex shrink-0 items-start justify-between gap-4 border-b border-border px-4 py-3 sm:px-5 sm:py-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <DialogTitle className="font-display text-lg font-semibold sm:text-xl">
              {site.name}
            </DialogTitle>
            {site.role && <Pill tone="lime">{site.role}</Pill>}
            <span className="text-sm text-muted-foreground">
              {site.sector} · {site.country}
            </span>
          </div>
          <DialogDescription className="mt-1 line-clamp-2 max-w-3xl text-sm text-muted-foreground">
            {site.description}
          </DialogDescription>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {mode === 'screenshot' && (
            <a
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full px-2 py-1.5 text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              Canlı siteyi aç <ArrowUpRight className="size-4" aria-hidden />
              <span className="sr-only">(yeni sekmede açılır)</span>
            </a>
          )}
          <DialogClose asChild>
            <Button variant="ghost" size="icon-lg" aria-label="Pencereyi kapat">
              <X />
            </Button>
          </DialogClose>
        </div>
      </div>

      {/* Body */}
      <div className="relative flex min-h-0 flex-1 flex-col p-2 sm:p-4">
        <BrowserFrame
          url={displayUrl(site.url)}
          className="min-h-0 flex-1"
          onReload={mode === 'live' ? reload : undefined}
          scrollKey={`${site.slug}-${viewport}-${mode}`}
          viewport={viewport}
          onViewportChange={setViewport}
        >
          {mode === 'live' ? (
            <div className="relative h-full bg-white">
              {src && (
                <iframe
                  key={reloadKey}
                  src={src}
                  title={`${site.name} canlı site`}
                  // No allow-top-navigation: a framed site cannot take over our page.
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
                  referrerPolicy="no-referrer-when-downgrade"
                  onLoad={() => setLoaded(true)}
                  className={cn(
                    'block size-full border-0 transition-opacity duration-300',
                    loaded ? 'opacity-100' : 'opacity-0',
                  )}
                />
              )}
              {!loaded && <Loading />}
            </div>
          ) : (
            <Screenshot key={shot} src={shot} alt={`${site.name} sayfasının tamamı`} />
          )}
        </BrowserFrame>
      </div>
    </>
  )
}

function Screenshot({ src, alt }: { src: string; alt: string }) {
  const [ready, setReady] = useState(false)
  return (
    <div className="relative min-h-full bg-white">
      <img
        src={src}
        alt={alt}
        decoding="async"
        onLoad={() => setReady(true)}
        className={cn(
          'block h-auto w-full transition-opacity duration-300',
          ready ? 'opacity-100' : 'opacity-0',
        )}
      />
      {!ready && <Loading />}
    </div>
  )
}

function Loading() {
  return (
    <div
      role="status"
      className="absolute inset-0 grid min-h-64 place-items-center bg-[var(--brand-ink-900)] text-sm text-muted-foreground"
    >
      <span className="flex flex-col items-center gap-3">
        <Loader2 className="size-7 animate-spin text-brand" aria-hidden />
        Site yükleniyor…
      </span>
    </div>
  )
}
