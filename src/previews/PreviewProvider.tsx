import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ImageIcon, MousePointerClick, X } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog'
import { ScrollArea } from '@/components/ui/scroll-area'
import { project } from '@/data/project'
import type { Screenshot } from '@/data/types'
import { locatePage } from '@/lib/sitemap'
import { cn } from '@/lib/utils'
import { BrowserFrame, type Viewport } from './BrowserFrame'
import { PreviewContext } from './preview-context'
import { LazySitePreview } from './LazySitePreview'

interface History {
  stack: string[]
  index: number
}

const pages = project.sitemap.pages

function InspirationGallery({
  screenshots,
  onZoom,
  className,
}: {
  screenshots: Screenshot[]
  onZoom: (s: Screenshot) => void
  className?: string
}) {
  return (
    <div className={className}>
      <p className="mb-3 flex items-center gap-2 text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
        <ImageIcon className="size-4 text-brand" aria-hidden /> İlham
      </p>
      <ul className="flex gap-3 lg:flex-col">
        {screenshots.map((s) => (
          <li key={s.src} className="w-40 shrink-0 lg:w-auto">
            <button
              type="button"
              onClick={() => onZoom(s)}
              className="group block w-full overflow-hidden rounded-lg border border-border text-left transition-colors hover:border-brand/50"
            >
              <img
                src={s.src}
                alt={s.alt}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {s.caption && (
                <span className="block px-2.5 py-2 text-xs text-muted-foreground">{s.caption}</span>
              )}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

/**
 * Holds the preview dialog. Any component can call `usePreview().openPreview(id)`
 * to open the client's mini-site on that sitemap page.
 */
export function PreviewProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const [history, setHistory] = useState<History>({ stack: [], index: 0 })
  const [reloadKey, setReloadKey] = useState(0)
  const [viewport, setViewport] = useState<Viewport>('desktop')
  const [showInspiration, setShowInspiration] = useState(true)
  const [zoomed, setZoomed] = useState<Screenshot | null>(null)

  const openPreview = useCallback((pageId: string) => {
    const located = locatePage(pages, pageId)
    if (!located) return
    setHistory({ stack: [located.page.id], index: 0 })
    setZoomed(null)
    setOpen(true)
  }, [])

  const navigate = useCallback((pageId: string) => {
    const located = locatePage(pages, pageId)
    if (!located) return
    setHistory((h) => {
      if (h.stack[h.index] === located.page.id) return h
      const stack = [...h.stack.slice(0, h.index + 1), located.page.id]
      return { stack, index: stack.length - 1 }
    })
  }, [])

  const currentId = history.stack[history.index]
  const located = currentId ? locatePage(pages, currentId) : undefined
  const page = located?.page
  const screenshots = page?.screenshots ?? []
  const url = `${project.client.domain}${page?.path === '/' ? '' : (page?.path ?? '')}`

  const ctx = useMemo(() => ({ openPreview }), [openPreview])

  return (
    <PreviewContext.Provider value={ctx}>
      {children}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          showCloseButton={false}
          onEscapeKeyDown={(e) => {
            if (zoomed) {
              e.preventDefault()
              setZoomed(null)
            }
            // An open menu inside the mini-site closes first (its header handles Esc).
            if (
              document.querySelector('[data-kv-preview] [data-nav-trigger][aria-expanded="true"]')
            ) {
              e.preventDefault()
            }
          }}
          className="flex h-dvh max-h-dvh w-full max-w-none flex-col gap-0 overflow-hidden rounded-none bg-background p-0 ring-border-strong sm:h-[min(920px,calc(100dvh-2rem))] sm:max-w-[min(1320px,calc(100vw-2rem))] sm:rounded-2xl"
        >
          {/* Header */}
          <div className="flex shrink-0 items-start justify-between gap-4 border-b border-border px-4 py-3 sm:px-5 sm:py-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <DialogTitle className="font-display text-lg font-semibold sm:text-xl">
                  {page?.title ?? 'Önizleme'}
                </DialogTitle>
                <Badge variant="outline" className="border-brand/30 bg-brand/10 text-brand">
                  <MousePointerClick aria-hidden /> Etkileşimli
                </Badge>
              </div>
              <DialogDescription className="mt-1 line-clamp-2 max-w-3xl text-sm text-muted-foreground">
                {page?.description}
              </DialogDescription>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              {screenshots.length > 0 && (
                <Button
                  variant="outline"
                  size="lg"
                  aria-pressed={showInspiration}
                  onClick={() => setShowInspiration((v) => !v)}
                  className={cn(
                    'hidden sm:inline-flex',
                    showInspiration && 'border-brand/40 text-brand',
                  )}
                >
                  <ImageIcon /> İlham
                  <span className="text-xs text-muted-foreground tabular-nums">
                    {screenshots.length}
                  </span>
                </Button>
              )}
              <DialogClose asChild>
                <Button variant="ghost" size="icon-lg" aria-label="Önizlemeyi kapat">
                  <X />
                </Button>
              </DialogClose>
            </div>
          </div>

          {/* Body */}
          <div className="relative flex min-h-0 flex-1 flex-col gap-3 p-2 sm:p-4 lg:flex-row lg:gap-4">
            <BrowserFrame
              url={url}
              className="min-h-0 flex-1"
              canGoBack={history.index > 0}
              canGoForward={history.index < history.stack.length - 1}
              onBack={() => setHistory((h) => ({ ...h, index: Math.max(0, h.index - 1) }))}
              onForward={() =>
                setHistory((h) => ({ ...h, index: Math.min(h.stack.length - 1, h.index + 1) }))
              }
              onReload={() => setReloadKey((k) => k + 1)}
              scrollKey={`${currentId}-${reloadKey}-${history.index}`}
              viewport={viewport}
              onViewportChange={setViewport}
            >
              {currentId && (
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={`${currentId}-${reloadKey}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="min-h-full"
                  >
                    <LazySitePreview pageId={currentId} navigate={navigate} instanceId="dialog" />
                  </motion.div>
                </AnimatePresence>
              )}
            </BrowserFrame>

            {screenshots.length > 0 && showInspiration && (
              <>
                <ScrollArea className="hidden w-64 shrink-0 lg:block">
                  <InspirationGallery
                    screenshots={screenshots}
                    onZoom={setZoomed}
                    className="pr-3"
                  />
                </ScrollArea>
                <div className="scrollbar-none shrink-0 overflow-x-auto px-1 lg:hidden">
                  <InspirationGallery screenshots={screenshots} onZoom={setZoomed} />
                </div>
              </>
            )}

            <AnimatePresence>
              {zoomed && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-background/90 p-6 backdrop-blur"
                  onClick={() => setZoomed(null)}
                >
                  <img
                    src={zoomed.src}
                    alt={zoomed.alt}
                    className="max-h-[80%] max-w-full rounded-xl border border-border-strong shadow-2xl"
                  />
                  {zoomed.caption && (
                    <p className="text-sm text-muted-foreground">{zoomed.caption}</p>
                  )}
                  <Button
                    variant="secondary"
                    size="icon-lg"
                    aria-label="Görseli kapat"
                    className="absolute top-4 right-4"
                    onClick={() => setZoomed(null)}
                  >
                    <X />
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </DialogContent>
      </Dialog>
    </PreviewContext.Provider>
  )
}
