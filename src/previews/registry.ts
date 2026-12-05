import { createElement, type ComponentType } from 'react'
import type { PreviewId, SitemapPage } from '@/data/types'
import { BlogPreview } from './pages/BlogPreview'
import { ContactPreview } from './pages/ContactPreview'
import { CorporatePreview } from './pages/CorporatePreview'
import { FaqPreview } from './pages/FaqPreview'
import { GenericPreview } from './pages/GenericPreview'
import { HomePreview } from './pages/HomePreview'
import { PortfolioCategoryPreview } from './pages/PortfolioCategoryPreview'
import { PortfolioPreview } from './pages/PortfolioPreview'
import { ProjectDetailPreview } from './pages/ProjectDetailPreview'
import { ReferencesPreview } from './pages/ReferencesPreview'
import type { PreviewProps } from './types'

/**
 * Maps a `previewId` (set per page in project.ts) to its mockup component.
 * To add a page type: create `pages/MyPreview.tsx`, add its id to `PreviewId`
 * in `src/data/types.ts`, then register it here.
 */
export const PREVIEWS: Record<PreviewId, ComponentType<PreviewProps>> = {
  home: HomePreview,
  corporate: CorporatePreview,
  portfolio: PortfolioPreview,
  'portfolio-category': PortfolioCategoryPreview,
  'project-detail': ProjectDetailPreview,
  references: ReferencesPreview,
  blog: BlogPreview,
  faq: FaqPreview,
  contact: ContactPreview,
}

export function getPreviewComponent(page: SitemapPage): ComponentType<PreviewProps> {
  return (page.previewId && PREVIEWS[page.previewId]) || GenericPreview
}

/** Render the mockup for `props.page` (component chosen by its previewId). */
export function renderPreview(props: PreviewProps) {
  return createElement(getPreviewComponent(props.page), props)
}
