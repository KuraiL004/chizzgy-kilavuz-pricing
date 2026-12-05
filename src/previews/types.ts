import type { SitemapPage } from '@/data/types'

export interface PreviewProps {
  /** The sitemap page being previewed. */
  page: SitemapPage
  /** Parent page in the sitemap, if this is a sub-page. */
  parent?: SitemapPage
  /** Navigate the mini-site to another sitemap page id (or preview id). */
  navigate: (pageId: string) => void
  /** Client brand name for logos/copy inside the mockup. */
  brand: string
  /** Client domain, e.g. "kilavuz.az". */
  domain: string
  /** False for static thumbnails: disables autoplay and other timers. */
  interactive: boolean
}
