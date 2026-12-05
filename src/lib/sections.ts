/** Anchor ids for the single-page sections, in order. */
export const SECTIONS = [
  { id: 'roadmap', label: 'Roadmap' },
  { id: 'sitemap', label: 'Sitemap' },
  { id: 'previews', label: 'Previews' },
  { id: 'investment', label: 'Investment' },
  { id: 'next-steps', label: 'Next Steps' },
] as const

export type SectionId = (typeof SECTIONS)[number]['id']
