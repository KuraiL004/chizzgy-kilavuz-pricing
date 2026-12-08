import { useElementWidth } from '@/hooks/useElementWidth'
import { cn } from '@/lib/utils'
import { LazySitePreview } from './LazySitePreview'

const BASE_WIDTH = 1280
const BASE_HEIGHT = 800
const noop = () => {}

/** A live, scaled-down, non-interactive render of a preview page. */
export function PreviewThumbnail({ pageId, className }: { pageId: string; className?: string }) {
  const [ref, width] = useElementWidth<HTMLDivElement>()
  const scale = width / BASE_WIDTH

  return (
    <div
      ref={ref}
      data-kv-preview
      className={cn('relative aspect-[16/10] overflow-hidden bg-kv-bg', className)}
      aria-hidden
    >
      {width > 0 && (
        <div
          inert
          className="@container pointer-events-none absolute top-0 left-0 origin-top-left overflow-hidden select-none"
          style={{ width: BASE_WIDTH, height: BASE_HEIGHT, transform: `scale(${scale})` }}
        >
          <LazySitePreview
            pageId={pageId}
            navigate={noop}
            interactive={false}
            instanceId={`thumb-${pageId}`}
          />
        </div>
      )}
    </div>
  )
}
