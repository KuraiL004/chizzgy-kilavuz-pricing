import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion } from 'motion/react'
import { ArrowLeft, ArrowRight, Lock, Monitor, RotateCw, Smartphone } from 'lucide-react'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'
import { FrameOverlayContext } from './frame-overlay'

export type Viewport = 'desktop' | 'mobile'

interface BrowserFrameProps {
  /** Full URL shown in the address bar, e.g. "kilavuz.az/services". */
  url: string
  children: ReactNode
  className?: string
  canGoBack?: boolean
  canGoForward?: boolean
  onBack?: () => void
  onForward?: () => void
  onReload?: () => void
  /** Changing this value scrolls the page area back to the top (e.g. on navigation). */
  scrollKey?: string | number
  viewport?: Viewport
  onViewportChange?: (viewport: Viewport) => void
}

function ChromeButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string
  disabled?: boolean
  onClick?: () => void
  children: ReactNode
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          aria-label={label}
          disabled={disabled}
          onClick={onClick}
          className="grid size-7 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-white/8 hover:text-foreground disabled:pointer-events-none disabled:opacity-30 [&_svg]:size-4"
        >
          {children}
        </button>
      </TooltipTrigger>
      <TooltipContent side="bottom">{label}</TooltipContent>
    </Tooltip>
  )
}

/**
 * A fake browser window: traffic lights, navigation buttons, address bar and
 * an optional desktop/mobile viewport toggle. Children render inside a
 * scrollable `@container`, so mockups respond to the frame width (use
 * container-query variants like `@3xl:` inside previews, not `md:`).
 */
export function BrowserFrame({
  url,
  children,
  className,
  canGoBack = false,
  canGoForward = false,
  onBack,
  onForward,
  onReload,
  scrollKey,
  viewport = 'desktop',
  onViewportChange,
}: BrowserFrameProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [overlay, setOverlay] = useState<HTMLDivElement | null>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 })
  }, [scrollKey])

  return (
    <div
      className={cn(
        'flex min-h-0 flex-col overflow-hidden rounded-xl border border-border-strong bg-[#151d31] shadow-2xl shadow-black/50',
        className,
      )}
    >
      {/* Chrome */}
      <div className="flex shrink-0 items-center gap-2 border-b border-black/30 bg-[var(--brand-ink-700)] px-3 py-2 sm:gap-3 sm:px-4">
        <div className="hidden items-center gap-1.5 sm:flex" aria-hidden>
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
        </div>
        <div className="flex items-center gap-0.5 sm:ml-2">
          <ChromeButton label="Geri" disabled={!canGoBack} onClick={onBack}>
            <ArrowLeft />
          </ChromeButton>
          <ChromeButton label="İleri" disabled={!canGoForward} onClick={onForward}>
            <ArrowRight />
          </ChromeButton>
          <ChromeButton label="Yenile" disabled={!onReload} onClick={onReload}>
            <RotateCw />
          </ChromeButton>
        </div>
        <div className="flex h-8 min-w-0 flex-1 items-center gap-2 rounded-lg bg-black/30 px-3 text-sm text-muted-foreground">
          <Lock className="size-3.5 shrink-0 text-brand/80" aria-hidden />
          <span className="truncate">
            <span className="text-foreground/90">{url.split('/')[0]}</span>
            {url.includes('/') && url.slice(url.indexOf('/'))}
          </span>
        </div>
        {onViewportChange && (
          <div
            role="group"
            aria-label="Görünüm"
            className="hidden items-center gap-0.5 rounded-lg bg-black/30 p-0.5 md:flex"
          >
            {(
              [
                ['desktop', Monitor, 'Masaüstü görünümü'],
                ['mobile', Smartphone, 'Mobil görünüm'],
              ] as const
            ).map(([value, Icon, label]) => (
              <Tooltip key={value}>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    aria-label={label}
                    aria-pressed={viewport === value}
                    onClick={() => onViewportChange(value)}
                    className={cn(
                      'grid size-7 place-items-center rounded-md transition-colors [&_svg]:size-4',
                      viewport === value
                        ? 'bg-brand text-brand-foreground'
                        : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    <Icon />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="bottom">{label}</TooltipContent>
              </Tooltip>
            ))}
          </div>
        )}
      </div>

      {/* Page area */}
      <div className="relative min-h-0 flex-1 bg-[#0d1424]">
        <motion.div
          data-kv-preview
          layout
          transition={{ type: 'spring', stiffness: 260, damping: 32 }}
          className={cn(
            'relative mx-auto h-full overflow-hidden bg-kv-bg',
            viewport === 'mobile' && 'my-0 max-w-[390px] border-x border-border-strong',
          )}
        >
          <div
            ref={scrollRef}
            className="@container relative h-full overflow-x-hidden overflow-y-auto overscroll-contain"
          >
            <FrameOverlayContext.Provider value={overlay}>{children}</FrameOverlayContext.Provider>
          </div>
          <div
            ref={setOverlay}
            className="@container pointer-events-none absolute inset-0 z-50 overflow-hidden *:pointer-events-auto"
          />
        </motion.div>
      </div>
    </div>
  )
}
