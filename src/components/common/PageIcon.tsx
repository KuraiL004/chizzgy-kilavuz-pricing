import { createElement } from 'react'
import {
  Briefcase,
  FileText,
  Home,
  Images,
  Mail,
  Newspaper,
  Users,
  type LucideIcon,
  type LucideProps,
} from 'lucide-react'
import type { PreviewId, SitemapPage } from '@/data/types'

const ICONS: Record<PreviewId, LucideIcon> = {
  home: Home,
  about: Users,
  services: Briefcase,
  'service-detail': FileText,
  portfolio: Images,
  blog: Newspaper,
  contact: Mail,
}

/** Icon for a sitemap page, chosen by its previewId. */
export function PageIcon({ page, ...props }: { page: SitemapPage } & LucideProps) {
  return createElement((page.previewId && ICONS[page.previewId]) || FileText, {
    'aria-hidden': true,
    ...props,
  })
}
