import type { Character } from '@/data/types'

export const CHARACTER_NAME: Record<Character, string> = {
  pink: 'Tasarım',
  purple: 'Siber güvenlik',
  blue: 'Web ve teknik',
  orange: 'Prodüksiyon',
  green: 'Pazarlama ve büyüme',
}

/** CSS colour of each character (tokens.css). */
export const characterColor = (c: Character) => `var(--char-${c})`

/**
 * Full-body figures keep their relative size from the brand sheet (pink is
 * the tallest), so a row of them looks like the presentation cover.
 */
export const FIGURE_SCALE: Record<Character, number> = {
  pink: 1,
  purple: 0.958,
  blue: 0.9,
  green: 0.879,
  orange: 0.75,
}
