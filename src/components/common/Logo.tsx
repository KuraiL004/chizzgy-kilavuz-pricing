import { cn } from '@/lib/utils'

/**
 * Chizzgy Studio wordmark: lowercase "chizzgy" in KK Topo.
 */
export function ChizzgyWordmark({ className }: { className?: string }) {
  return (
    <span
      style={{ fontFamily: "'KK Topo', sans-serif", letterSpacing: '0.02em' }}
      className={cn('text-[22px] leading-none font-normal text-foreground select-none', className)}
    >
      chizzgy
    </span>
  )
}

/**
 * Chizzgy Studio logo: mark + wordmark. Size it with a height class (default h-7).
 */
export function ChizzgyLogo({ className, compact }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn('inline-flex h-7 items-center gap-2', className)}>
      <img src="/brand/mark.svg" alt={compact ? 'Chizzgy' : ''} className="h-full w-auto" />
      {!compact && <ChizzgyWordmark className="-translate-y-[0.06em] text-[28px]" />}
    </span>
  )
}

/**
 * Client logo from config, rendered directly on the dark theme without a white
 * background tile. Falls back to initials if no logo file is set.
 */
export function ClientLogo({
  name,
  logo,
  className,
}: {
  name: string
  logo?: string
  className?: string
}) {
  if (logo) {
    const darkThemeSrc = logo === '/logos/kilavuz.png' ? '/logos/kilavuz-white.png' : logo
    return (
      <span className={cn('inline-flex h-11 items-center', className)}>
        <img src={darkThemeSrc} alt={name} className="h-full w-auto" />
      </span>
    )
  }
  const initials = name
    .split(/\s+/)
    .filter((w) => w.length > 0 && w !== w.toUpperCase())
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
  return (
    <span className={cn('inline-flex items-center gap-2 font-display font-semibold', className)}>
      <span
        aria-hidden
        className="grid size-7 place-items-center rounded-md border border-border-strong bg-surface-raised text-sm"
      >
        {initials || name[0]}
      </span>
      <span className="tracking-tight">{name}</span>
    </span>
  )
}
