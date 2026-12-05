import { project } from '@/data/project'
import type { SitemapPage } from '@/data/types'
import { locatePage, pageTrail } from '@/lib/sitemap'

/** Sitemap pages, so mockups can build menus and links from project.ts. */
export const sitePages = project.sitemap.pages

/** Page by id or previewId. */
export function findPage(idOrPreviewId: string): SitemapPage | undefined {
  return locatePage(sitePages, idOrPreviewId)?.page
}

/** Breadcrumbs for MiniPageHeader: Ana Sayfa / … / current page. */
export function crumbsFor(page: SitemapPage): { label: string; pageId?: string }[] {
  const home = sitePages[0]
  const trail = pageTrail(sitePages, page.id).filter((p) => p.id !== home?.id)
  return [
    ...(home ? [{ label: home.title, pageId: home.id }] : []),
    ...trail.map((p, i) => ({ label: p.title, pageId: i < trail.length - 1 ? p.id : undefined })),
  ]
}
