import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import type { Character } from '@/data/types'
import { FlipText } from './FlipText'
import { CHARACTER_NAME, FIGURE_SCALE, characterColor } from '@/lib/brand'
import { cn } from '@/lib/utils'

/*
 * Chizzgy brand pieces. Artwork comes from the brand files (public/brand/,
 * extracted unchanged from "Chizzgy - edited for web.pdf"): never redraw,
 * recolour or stretch it.
 */

/**
 * Big two-line heading: line 1 white, line 2 in a brand colour (deck style
 * "BEFORE IT / MOVES."). `accent` picks a character colour; default is lime.
 */
export function BrandTitle({
  lines,
  as: Tag = 'h2',
  accent,
  lang,
  className,
}: {
  lines: [ReactNode, ReactNode]
  lang?: string
  as?: 'h1' | 'h2' | 'h3'
  accent?: Character
  className?: string
}) {
  return (
    <Tag
      lang={lang}
      className={cn(
        'font-display leading-[0.92] font-black tracking-[-0.02em] text-balance uppercase',
        className,
      )}
    >
      <span className="block">{lines[0]}</span>
      <span
        className={cn('block', !accent && 'text-brand')}
        style={accent ? { color: characterColor(accent) } : undefined}
      >
        {typeof lines[1] === 'string' ? <FlipText text={lines[1]} /> : lines[1]}
      </span>
    </Tag>
  )
}

/** Light character colours carry dark text, the deep ones white. */
const DARK_TEXT: Character[] = ['green', 'blue', 'pink']

/** Small rounded label (deck name-card style). */
export function Pill({
  children,
  color,
  tone = 'neutral',
  className,
}: {
  children: ReactNode
  /** A character colour; overrides `tone`. */
  color?: Character
  tone?: 'neutral' | 'light' | 'lime'
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex h-5 items-center rounded-full px-2.5 font-display text-[10px] font-extrabold tracking-[0.08em] whitespace-nowrap uppercase',
        !color && tone === 'neutral' && 'bg-secondary text-foreground',
        !color && tone === 'light' && 'bg-foreground text-background',
        !color && tone === 'lime' && 'bg-brand text-brand-foreground',
        color && (DARK_TEXT.includes(color) ? 'text-brand-foreground' : 'text-white'),
        className,
      )}
      style={color ? { backgroundColor: characterColor(color) } : undefined}
    >
      {children}
    </span>
  )
}

/**
 * A full-body character. `height` is the tallest figure's height in px; a
 * parent can override it responsively with the `--fig-base` CSS variable.
 */
export function Figure({
  character,
  height,
  className,
  delay = 0,
}: {
  character: Character
  height: number
  className?: string
  delay?: number
}) {
  return (
    <motion.img
      src={`/brand/char-${character}.webp`}
      alt=""
      aria-hidden
      draggable={false}
      style={{ height: `calc(var(--fig-base, ${height}px) * ${FIGURE_SCALE[character]})` }}
      className={cn('w-auto shrink-0 select-none', className)}
      whileInView={{ y: [0, -10, 0] }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      whileHover={{ rotate: [0, -4, 4, -2, 0], transition: { duration: 0.6 } }}
    />
  )
}

/** Small head sticker of a character, for lanes and labels. */
export function Avatar({ character, className }: { character: Character; className?: string }) {
  return (
    <motion.img
      src={`/brand/avatar-${character}.webp`}
      alt={CHARACTER_NAME[character]}
      title={CHARACTER_NAME[character]}
      draggable={false}
      className={cn('h-7 w-auto shrink-0 object-contain select-none', className)}
      whileHover={{ rotate: [0, -6, 6, 0], transition: { duration: 0.5 } }}
    />
  )
}
