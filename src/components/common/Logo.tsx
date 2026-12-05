import { cn } from '@/lib/utils'

/** Chizzgy Studio: the mark (public/logos/chizzgy-mark.png, used as a mask) + wordmark. */
export function ChizzgyLogo({ className, compact }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn('inline-flex items-center gap-2 font-display font-semibold', className)}>
      <span
        aria-hidden
        className="grid size-7 shrink-0 place-items-center rounded-md bg-brand text-brand-foreground"
      >
        <span
          className="size-[70%] bg-current"
          style={{
            maskImage: 'url(/logos/chizzgy-mark.png)',
            maskSize: 'contain',
            maskRepeat: 'no-repeat',
            maskPosition: 'center',
          }}
        />
      </span>
      {compact ? (
        <span className="sr-only">Chizzgy</span>
      ) : (
        <span className="tracking-tight">
          Chizzgy<span className="text-brand">.</span>
        </span>
      )}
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
