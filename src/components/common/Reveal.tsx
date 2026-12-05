import { motion, useReducedMotion, type HTMLMotionProps } from 'motion/react'

interface RevealProps extends HTMLMotionProps<'div'> {
  delay?: number
  /** Vertical offset in px to slide from. */
  y?: number
}

/**
 * Fades + slides children in once when they scroll into view.
 * With prefers-reduced-motion, content is shown immediately.
 */
export function Reveal({ delay = 0, y = 24, children, ...props }: RevealProps) {
  const reduce = useReducedMotion()
  if (reduce) return <motion.div {...props}>{children}</motion.div>
  // data-reveal: print CSS forces these visible (off-screen ones never animated in).
  return (
    <motion.div
      data-reveal
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    >
      {children}
    </motion.div>
  )
}
