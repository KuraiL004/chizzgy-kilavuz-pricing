import { createElement } from 'react'
import {
  Building2,
  FileText,
  Flag,
  FolderOpen,
  Home,
  Images,
  Mail,
  MessageCircleQuestion,
  Newspaper,
  Star,
  type LucideIcon,
  type LucideProps,
} from 'lucide-react'
import type { PreviewId, SitemapPage } from '@/data/types'

const ICONS: Record<PreviewId, LucideIcon> = {
  home: Home,
  corporate: Building2,
  portfolio: Images,
  'portfolio-category': Flag,
  'project-detail': FolderOpen,
  references: Star,
  blog: Newspaper,
  faq: MessageCircleQuestion,
  contact: Mail,
}

/** Icon for a sitemap page, chosen by its previewId. */
export function PageIcon({ page, ...props }: { page: SitemapPage } & LucideProps) {
  return createElement((page.previewId && ICONS[page.previewId]) || FileText, {
    'aria-hidden': true,
    ...props,
  })
}
