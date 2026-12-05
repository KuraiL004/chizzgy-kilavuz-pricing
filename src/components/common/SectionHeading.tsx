import { cn } from '@/lib/utils'
import { BrandTitle, Pill } from './Brand'
import { Reveal } from './Reveal'

interface SectionHeadingProps {
  index: string
  eyebrow: string
  /** Two lines: line 1 white, line 2 lime and ending with a period. */
  title: [string, string]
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
        'mb-12 flex max-w-4xl flex-col gap-5 md:mb-16',
        align === 'center' && 'mx-auto items-center text-center',
        className,
      )}
    >
      <p className="flex items-center gap-2">
        <Pill tone="light">{index}</Pill>
        <Pill>{eyebrow}</Pill>
      </p>
      <BrandTitle lines={title} className="text-5xl md:text-6xl lg:text-7xl" />
      {description && (
        <p className="max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
          {description}
        </p>
      )}
    </Reveal>
  )
}
