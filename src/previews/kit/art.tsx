import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * Placeholder "imagery" for mockups: token-driven gradients so the previews
 * need no external images and re-skin with the client palette.
 */
const GRADIENTS = [
  'linear-gradient(135deg, var(--preview-dark) 0%, #1f2b4a 55%, var(--preview-accent) 140%)',
  'linear-gradient(160deg, #e9ecdf 0%, #cfd6bd 50%, var(--preview-accent) 130%)',
  'linear-gradient(120deg, #1f2b4a 0%, #3c4a70 60%, #8b96ab 120%)',
  'linear-gradient(200deg, var(--preview-accent) -20%, #9fc22a 40%, #2f3d14 130%)',
  'linear-gradient(140deg, #f4efe6 0%, #e4d6bd 60%, #b79a6b 140%)',
  'linear-gradient(150deg, #10172a 0%, #0b1120 50%, #2b3a5c 120%)',
] as const

function artBackground(index: number) {
  return GRADIENTS[((index % GRADIENTS.length) + GRADIENTS.length) % GRADIENTS.length]
}

interface ArtProps {
  index: number
  icon?: LucideIcon
  className?: string
  label?: string
}

/** Gradient block standing in for a photo, with optional icon + label. */
export function Art({ index, icon: Icon, className, label }: ArtProps) {
  return (
    <div
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn('relative overflow-hidden', className)}
      style={{ background: artBackground(index) }}
    >
      <div
        className="absolute inset-0 opacity-30 mix-blend-overlay"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, white 0, transparent 40%), radial-gradient(circle at 80% 70%, white 0, transparent 35%)',
        }}
      />
      {Icon && (
        <Icon
          className="absolute right-[8%] bottom-[10%] size-[22%] max-h-20 max-w-20 text-white/50"
          strokeWidth={1.25}
        />
      )}
    </div>
  )
}
