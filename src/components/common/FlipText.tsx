import { useEffect, useRef, type CSSProperties } from 'react'
import { cn } from '@/lib/utils'

/*
 * Highlighted text whose letters flip like 3D cubes on hover.
 *
 * Every letter is a cube with two identical faces: the letter itself in
 * front and a copy on the bottom. On mouseenter a class starts a CSS
 * @keyframes animation that turns each cube 90° up around its X axis
 * (left to right, 40 ms apart, 300 ms each), so the copy comes up from
 * below and takes the letter's place. The animation always runs to the
 * end, ignores hovers while it runs, and on the last letter's animationend
 * the class is removed: the cubes jump back unseen because both faces are
 * the same. Styles: `.flip-*` in globals.css.
 *
 * The visible letters are aria-hidden; screen readers get the text once,
 * whole, from a visually hidden copy. No animation with reduced motion.
 */

export type FlipSegment = { text: string; className?: string }

interface Letter {
  char: string
  className?: string
  index: number
}

/** Split the text into words of letters, numbering the letters left to right. */
function toWords(segments: FlipSegment[]): Letter[][] {
  const words: Letter[][] = [[]]
  let index = 0
  for (const { text, className } of segments) {
    for (const char of text) {
      if (/\s/.test(char)) {
        if (words[words.length - 1].length > 0) words.push([])
      } else {
        words[words.length - 1].push({ char, className, index: index++ })
      }
    }
  }
  return words.filter((w) => w.length > 0)
}

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function FlipText({
  text,
  className,
}: {
  /** Plain text, or segments with their own classes (e.g. one colour per letter). */
  text: string | FlipSegment[]
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const running = useRef(false)

  const segments = typeof text === 'string' ? [{ text }] : text
  const words = toWords(segments)
  const last = words.flat().length - 1
  const plain = segments.map((s) => s.text).join('')

  const start = () => {
    const el = ref.current
    if (!el || running.current || reducedMotion()) return
    running.current = true
    el.classList.add('is-flipping')
  }

  // Native listeners: React has no onAnimationCancel, and a cancelled
  // animation must also reset, or later hovers would stay ignored.
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const finish = (e: AnimationEvent) => {
      if (!(e.target instanceof HTMLElement) || e.target.dataset.flipLast === undefined) return
      el.classList.remove('is-flipping')
      running.current = false
    }
    el.addEventListener('animationend', finish)
    el.addEventListener('animationcancel', finish)
    return () => {
      el.removeEventListener('animationend', finish)
      el.removeEventListener('animationcancel', finish)
    }
  }, [])

  return (
    <span ref={ref} className={cn('flip-text', className)} onMouseEnter={start}>
      <span className="sr-only">{plain}</span>
      <span aria-hidden className="select-none">
        {words.map((word, w) => (
          <span key={w}>
            {w > 0 && ' '}
            <span className="flip-word">
              {word.map((l) => (
                <span
                  key={l.index}
                  className={cn('flip-cube', l.className)}
                  style={{ '--flip-i': l.index } as CSSProperties}
                  data-flip-last={l.index === last ? '' : undefined}
                >
                  <span className="flip-face">{l.char}</span>
                  <span className="flip-face flip-face-bottom">{l.char}</span>
                </span>
              ))}
            </span>
          </span>
        ))}
      </span>
    </span>
  )
}
