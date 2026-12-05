import { cn } from '@/lib/utils'

/**
 * Chizzgy Studio logo: mark + wordmark, white SVGs taken unchanged from the
 * brand file (public/brand/). Size it with a height class (default h-7).
 */
export function ChizzgyLogo({ className, compact }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn('inline-flex h-7 items-center gap-[0.35em]', className)}>
      <img src="/brand/mark.svg" alt={compact ? 'Chizzgy' : ''} className="h-full w-auto" />
      {!compact && <img src="/brand/wordmark.svg" alt="Chizzgy" className="h-[44%] w-auto" />}
    </span>
  )
}

/**
 * Client logo from config, shown on a white tile so a full-colour logo reads
 * on the dark theme. Falls back to initials if no logo file is set.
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
    return (
      <span
        className={cn(
          'inline-flex h-14 items-center rounded-xl bg-white px-3 py-1.5 shadow-lg shadow-black/20',
          className,
        )}
      >
        <img src={logo} alt={name} className="h-full w-auto" />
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
