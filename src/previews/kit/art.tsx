import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * Placeholder "imagery" for mockups: token-driven gradients so the previews
 * need no external images and re-skin with the client palette.
 */
// Mostly red (the brand signature), a few navy ones for variety.
// Navy: 0, 5, 6 (the home hero slides use these). Red: 1–4.
const GRADIENTS = [
  'linear-gradient(135deg, var(--kv-navy) 0%, var(--kv-blue-dark) 140%)',
  'linear-gradient(135deg, var(--kv-red) 0%, var(--kv-red-dark) 100%)',
  'linear-gradient(200deg, var(--kv-red) -10%, var(--kv-red-dark) 90%)',
  'linear-gradient(160deg, var(--kv-red-dark) 0%, var(--kv-red) 120%)',
  'linear-gradient(120deg, var(--kv-red) 20%, var(--kv-red-dark) 140%)',
  'linear-gradient(150deg, var(--kv-text) 0%, var(--kv-navy) 50%, var(--kv-blue-dark) 120%)',
  'linear-gradient(120deg, var(--kv-navy) 0%, var(--kv-blue-dark) 60%, var(--kv-blue) 120%)',
] as const

function artBackground(index: number) {
  return GRADIENTS[((index % GRADIENTS.length) + GRADIENTS.length) % GRADIENTS.length]
}

interface ArtProps {
  index: number
  icon?: LucideIcon
  className?: string
  label?: string
  /** A real photo; the gradient stays behind it while it loads. */
  src?: string
}

/** Gradient block standing in for a photo, with optional icon + label. */
export function Art({ index, icon: Icon, className, label, src }: ArtProps) {
  return (
    <div
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn('relative overflow-hidden', className)}
      style={{ background: artBackground(index) }}
    >
      {src ? (
        <img
          src={src}
          alt=""
          loading="lazy"
          decoding="async"
          draggable={false}
          className="absolute inset-0 size-full object-cover"
        />
      ) : (
        <>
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
        </>
      )}
    </div>
  )
}
