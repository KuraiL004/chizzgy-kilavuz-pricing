import { LayoutGroup } from 'motion/react'
import { project } from '@/data/project'
import { locatePage } from '@/lib/sitemap'
import { MiniSite } from './MiniSite'
import { renderPreview } from './registry'

interface SitePreviewProps {
  pageId: string
  navigate: (pageId: string) => void
  interactive?: boolean
  /** Unique id so shared-layout animations don't leak between instances. */
  instanceId: string
}

/** The client's mini-site rendered on a given page. */
export function SitePreview({
  pageId,
  navigate,
  interactive = true,
  instanceId,
}: SitePreviewProps) {
  const pages = project.sitemap.pages
  const located = locatePage(pages, pageId)
  if (!located) return null

  return (
    <LayoutGroup id={instanceId}>
      <MiniSite
        brand={project.client.brandName}
        logo={project.client.logo}
        domain={project.client.domain}
        pages={pages}
        activeTopId={located.top.id}
        navigate={navigate}
      >
        {renderPreview({
          page: located.page,
          parent: located.parent,
          navigate,
          brand: project.client.brandName,
          domain: project.client.domain,
          interactive,
        })}
      </MiniSite>
    </LayoutGroup>
  )
}
