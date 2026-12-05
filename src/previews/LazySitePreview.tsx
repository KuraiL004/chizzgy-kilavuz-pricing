import { lazy, Suspense, type ComponentProps } from 'react'

/*
 * The mini-site previews (all page templates and their sample content) are
 * the largest part of the bundle, so they load in their own chunk, after the
 * proposal itself has rendered.
 */
const SitePreview = lazy(() => import('./SitePreview').then((m) => ({ default: m.SitePreview })))

export function LazySitePreview(props: ComponentProps<typeof SitePreview>) {
  return (
    <Suspense
      fallback={<div aria-hidden className="size-full min-h-40 animate-pulse bg-preview-muted" />}
    >
      <SitePreview {...props} />
    </Suspense>
  )
}
