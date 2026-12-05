import { cn } from '@/lib/utils'

/** Chizzgy Studio wordmark. */
export function ChizzgyLogo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2 font-display font-semibold', className)}>
      <span
        aria-hidden
        className="grid size-7 place-items-center rounded-md bg-brand text-sm font-bold text-brand-foreground"
      >
        C
      </span>
      <span className="tracking-tight">
        Chizzgy<span className="text-brand">.</span>
      </span>
    </span>
  )
}

/** Client logo from config, or initials if no logo file is set. */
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
    return <img src={logo} alt={name} className={cn('h-7 w-auto', className)} />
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
