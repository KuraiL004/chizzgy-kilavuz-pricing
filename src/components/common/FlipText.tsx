import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

/*
 * Highlighted text whose letters turn like 3D cubes while hovered.
 *
 * Every letter is a cube with two identical faces: the letter itself in
 * front and a copy on the bottom. Hover turns the cubes up around the X
 * axis from 0° to 90°, left to right, 40 ms apart, so the copy comes up and
 * takes the letter's place; they stay at 90° while the pointer stays.
 * Leaving turns them back to 0° the same way, starting from the first
 * letter. Rules (per letter, state kept in JS, Web Animations API):
 *   - a running turn is never cut: it finishes, then the letter follows the
 *     new direction once its turn in the wave comes;
 *   - letters whose turn has not started yet do not start (timers cleared);
 *   - one animation per letter at a time.
 * At 0° the cube carries no 3D transform at all, so text renders crisp.
 * The visible letters are aria-hidden; screen readers get the text once,
 * whole, from a visually hidden copy. No animation with reduced motion.
 * Styles: `.flip-*` in globals.css.
 */

export type FlipSegment = { text: string; className?: string }

const STAGGER = 40
const DURATION = 300
const EASING = 'cubic-bezier(.65,0,.35,1)'
/** Half a line: the depth that keeps the visible face in the text plane. */
const pose = (deg: number) => `translateZ(-0.5lh) rotateX(${deg}deg)`

interface Letter {
  char: string
  className?: string
  index: number
}

interface CubeState {
  el: HTMLElement
  /** Angle the letter rests at between animations: 0 or 90. */
  angle: number
  /** Angle it should end up at. */
  target: number
  /** Its turn in the current wave has come, so it may move. */
  released: boolean
  anim: Animation | null
  timer: number | null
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

/** Start the letter's next turn if it is free, released and not at its target. */
function step(c: CubeState) {
  if (c.anim || !c.released || c.angle === c.target) return
  const from = c.angle
  const to = c.target
  c.el.classList.add('is-turning')
  const anim = c.el.animate([{ transform: pose(from) }, { transform: pose(to) }], {
    duration: DURATION,
    easing: EASING,
    fill: 'forwards',
  })
  c.anim = anim
  anim.onfinish = () => {
    c.angle = to
    c.anim = null
    // Keep the end pose in the style attribute, then drop the filling animation.
    if (to === 0) {
      c.el.style.transform = ''
      c.el.classList.remove('is-turning')
    } else {
      c.el.style.transform = pose(to)
    }
    anim.cancel()
    // The direction may have changed meanwhile: follow it.
    step(c)
  }
}

export function FlipText({
  text,
  className,
}: {
  /** Plain text, or segments with their own classes (e.g. one colour per letter). */
  text: string | FlipSegment[]
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)

  const segments = typeof text === 'string' ? [{ text }] : text
  const words = toWords(segments)
  const plain = segments.map((s) => s.text).join('')

  useEffect(() => {
    const root = ref.current
    if (!root) return
    const cubes: CubeState[] = [...root.querySelectorAll<HTMLElement>('.flip-cube')].map((el) => ({
      el,
      angle: 0,
      target: 0,
      released: false,
      anim: null,
      timer: null,
    }))

    const clearTimers = () =>
      cubes.forEach((c) => {
        if (c.timer !== null) window.clearTimeout(c.timer)
        c.timer = null
      })

    /** Send a wave toward `target`, first letter first. */
    const wave = (target: number) => {
      clearTimers()
      cubes.forEach((c, i) => {
        c.target = target
        c.released = false
        c.timer = window.setTimeout(() => {
          c.timer = null
          c.released = true
          step(c)
        }, i * STAGGER)
      })
    }

    const enter = () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      wave(90)
    }
    // Letters still waiting for their turn never start; the rest come back.
    const leave = () => {
      clearTimers()
      if (cubes.some((c) => c.angle !== 0 || c.anim)) wave(0)
    }

    root.addEventListener('mouseenter', enter)
    root.addEventListener('mouseleave', leave)
    return () => {
      root.removeEventListener('mouseenter', enter)
      root.removeEventListener('mouseleave', leave)
      clearTimers()
      cubes.forEach((c) => c.anim?.cancel())
    }
  }, [plain])

  return (
    <span ref={ref} className={cn('flip-text', className)}>
      <span className="sr-only">{plain}</span>
      <span aria-hidden className="select-none">
        {words.map((word, w) => (
          <span key={w}>
            {w > 0 && ' '}
            <span className="flip-word">
              {word.map((l) => (
                <span key={l.index} className={cn('flip-cube', l.className)}>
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
