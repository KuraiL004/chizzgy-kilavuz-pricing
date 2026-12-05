import { createContext, useContext } from 'react'

/**
 * Element covering the BrowserFrame viewport. Previews portal lightboxes and
 * toasts into it so they stay pinned to the frame while the page scrolls.
 */
export const FrameOverlayContext = createContext<HTMLElement | null>(null)

export function useFrameOverlay() {
  return useContext(FrameOverlayContext)
}
