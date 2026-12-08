import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** Building blocks for the client's mini-site mockups (light theme). */

type Variant = 'primary' | 'outline' | 'ghost'

const variants: Record<Variant, string> = {
  primary:
    'bg-kv-red text-white hover:bg-kv-red-dark hover:-translate-y-0.5 hover:shadow-[0_8px_24px_-8px_var(--kv-red)]',
  outline:
    'border border-kv-border bg-kv-bg text-kv-text hover:border-kv-blue-dark hover:-translate-y-0.5',
  ghost: 'text-kv-text hover:bg-kv-bg-alt',
}

export function MiniButton({
  variant = 'primary',
  className,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button
      type="button"
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-kv-red/60 disabled:pointer-events-none disabled:opacity-60 [&_svg]:size-4',
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}

export function MiniSection({
  className,
  children,
  id,
}: {
  className?: string
  children: ReactNode
  id?: string
}) {
  return (
    <section id={id} className={cn('px-5 py-12 @3xl:px-12 @3xl:py-16', className)}>
      <div className="mx-auto max-w-5xl">{children}</div>
    </section>
  )
}

export function MiniEyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        'mb-3 text-[11px] font-semibold tracking-[0.18em] text-kv-red-dark uppercase',
        className,
      )}
    >
      {children}
    </p>
  )
}

export function MiniHeading({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h2
      className={cn(
        'font-display text-2xl leading-tight font-semibold text-kv-navy @3xl:text-4xl',
        className,
      )}
    >
      {children}
    </h2>
  )
}

/** Small page header used by inner pages: breadcrumb + title + lead. */
export function MiniPageHeader({
  crumbs,
  title,
  lead,
  onCrumb,
  dark = false,
}: {
  crumbs: { label: string; pageId?: string }[]
  title: string
  lead: string
  onCrumb: (pageId: string) => void
  dark?: boolean
}) {
  /** The last word of a light header is the key word, shown in red. */
  const cut = title.lastIndexOf(' ')
  const titleHead = cut > 0 ? title.slice(0, cut + 1) : ''
  const titleKey = cut > 0 ? title.slice(cut + 1) : title
  return (
    <div
      className={cn(
        'px-5 pt-10 pb-12 @3xl:px-12 @3xl:pt-14 @3xl:pb-16',
        dark ? 'bg-kv-navy text-white' : 'bg-kv-bg-alt',
      )}
    >
      <div className="mx-auto max-w-5xl">
        <nav aria-label="Sayfa yolu" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs">
          {crumbs.map((c, i) => (
            <span key={c.label} className="flex items-center gap-1.5">
              {c.pageId ? (
                <button
                  type="button"
                  onClick={() => onCrumb(c.pageId!)}
                  className={cn(
                    'underline-offset-4 hover:underline',
                    dark
                      ? 'text-white/60 hover:text-white'
                      : 'text-kv-text-muted hover:text-kv-text',
                  )}
                >
                  {c.label}
                </button>
              ) : (
                <span className={dark ? 'text-white' : 'text-kv-text'}>{c.label}</span>
              )}
              {i < crumbs.length - 1 && (
                <span className={dark ? 'text-white/30' : 'text-kv-text-muted/50'}>/</span>
              )}
            </span>
          ))}
        </nav>
        <h1
          className={cn(
            'max-w-2xl font-display text-3xl leading-[1.05] font-semibold @3xl:text-5xl',
            dark ? 'text-white' : 'text-kv-navy',
          )}
        >
          {dark ? (
            title
          ) : (
            <>
              {titleHead}
              <span className="text-kv-red">{titleKey}</span>
            </>
          )}
        </h1>
        {dark && <span aria-hidden className="mt-5 block h-1 w-14 rounded-full bg-kv-red" />}
        <p
          className={cn(
            'mt-4 max-w-xl text-sm leading-relaxed @3xl:text-base',
            dark ? 'text-white/70' : 'text-kv-text-muted',
          )}
        >
          {lead}
        </p>
      </div>
    </div>
  )
}
