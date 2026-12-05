/** Anchor ids for the single-page sections, in order. */
export const SECTIONS = [
  { id: 'roadmap', label: 'Yol Haritası' },
  { id: 'sitemap', label: 'Site Haritası' },
  { id: 'previews', label: 'Önizlemeler' },
  { id: 'investment', label: 'Yatırım' },
  { id: 'next-steps', label: 'Sonraki Adımlar' },
] as const

export type SectionId = (typeof SECTIONS)[number]['id']
