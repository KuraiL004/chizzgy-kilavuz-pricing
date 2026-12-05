import { cn } from '@/lib/utils'
import { Reveal } from './Reveal'

interface SectionHeadingProps {
  index: string
  eyebrow: string
  title: string
  /** Azerbaijani description. */
  description?: string
  className?: string
  align?: 'left' | 'center'
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  className,
  align = 'left',
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        'mb-12 flex max-w-3xl flex-col gap-4 md:mb-16',
        align === 'center' && 'mx-auto items-center text-center',
        className,
      )}
    >
      <p className="flex items-center gap-3 font-display text-xs font-medium tracking-[0.2em] text-brand uppercase">
        <span className="tabular-nums">{index}</span>
        <span className="h-px w-8 bg-brand/50" aria-hidden />
        {eyebrow}
      </p>
      <h2 className="text-4xl font-semibold md:text-5xl lg:text-6xl">{title}</h2>
      {description && (
        <p className="max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
          {description}
        </p>
      )}
    </Reveal>
  )
}
