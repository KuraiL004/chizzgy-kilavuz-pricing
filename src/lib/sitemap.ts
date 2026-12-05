import type { SitemapPage } from '@/data/types'

interface Located {
  page: SitemapPage
  parent?: SitemapPage
  top: SitemapPage
}

function walk(
  pages: SitemapPage[],
  match: (p: SitemapPage) => boolean,
  parent?: SitemapPage,
  top?: SitemapPage,
): Located | undefined {
  for (const page of pages) {
    const root = top ?? page
    if (match(page)) return { page, parent, top: root }
    const found = walk(page.children ?? [], match, page, root)
    if (found) return found
  }
  return undefined
}

/**
 * Find a page by its id, falling back to the first page with that previewId.
 * Previews link to pages like "contact" or "service-detail"; the fallback
 * keeps those links working if a client config uses different ids.
 */
export function locatePage(pages: SitemapPage[], idOrPreviewId: string): Located | undefined {
  return (
    walk(pages, (p) => p.id === idOrPreviewId) ?? walk(pages, (p) => p.previewId === idOrPreviewId)
  )
}

/** All ids of a page and its descendants. */
export function subtreeIds(page: SitemapPage): string[] {
  return [page.id, ...(page.children ?? []).flatMap(subtreeIds)]
}

/** Breadcrumb trail from the top level down to the page (inclusive). */
export function pageTrail(pages: SitemapPage[], id: string): SitemapPage[] {
  for (const page of pages) {
    if (page.id === id) return [page]
    const rest = pageTrail(page.children ?? [], id)
    if (rest.length) return [page, ...rest]
  }
  return []
}
