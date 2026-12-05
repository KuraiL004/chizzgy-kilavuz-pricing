import { createElement, type ComponentType } from 'react'
import type { PreviewId, SitemapPage } from '@/data/types'
import { AboutPreview } from './pages/AboutPreview'
import { BlogPreview } from './pages/BlogPreview'
import { ContactPreview } from './pages/ContactPreview'
import { GenericPreview } from './pages/GenericPreview'
import { HomePreview } from './pages/HomePreview'
import { PortfolioPreview } from './pages/PortfolioPreview'
import { ServiceDetailPreview } from './pages/ServiceDetailPreview'
import { ServicesPreview } from './pages/ServicesPreview'
import type { PreviewProps } from './types'

/**
 * Maps a `previewId` (set per page in project.ts) to its mockup component.
 * To add a page type: create `pages/MyPreview.tsx`, add its id to `PreviewId`
 * in `src/data/types.ts`, then register it here.
 */
export const PREVIEWS: Record<PreviewId, ComponentType<PreviewProps>> = {
  home: HomePreview,
  about: AboutPreview,
  services: ServicesPreview,
  'service-detail': ServiceDetailPreview,
  portfolio: PortfolioPreview,
  blog: BlogPreview,
  contact: ContactPreview,
}

export function getPreviewComponent(page: SitemapPage): ComponentType<PreviewProps> {
  return (page.previewId && PREVIEWS[page.previewId]) || GenericPreview
}

/** Render the mockup for `props.page` (component chosen by its previewId). */
export function renderPreview(props: PreviewProps) {
  return createElement(getPreviewComponent(props.page), props)
}
