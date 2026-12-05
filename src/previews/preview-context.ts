import { createContext, useContext } from 'react'

export interface PreviewContextValue {
  /** Open the preview dialog on a sitemap page id. */
  openPreview: (pageId: string) => void
}

export const PreviewContext = createContext<PreviewContextValue | null>(null)

export function usePreview(): PreviewContextValue {
  const ctx = useContext(PreviewContext)
  if (!ctx) throw new Error('usePreview must be used inside <PreviewProvider>')
  return ctx
}
