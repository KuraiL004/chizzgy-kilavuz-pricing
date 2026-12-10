import type { PreviewSite } from '../../api/site-proxy'

/*
 * Page side of the site preview helper (public/chizzgy-preview-sw.js).
 * Registered only when a relayed site's window opens, so the first page load
 * is untouched.
 */

const WORKER = '/chizzgy-preview-sw.js'

let current: PreviewSite | null = null
/** One registration per page load; later windows reuse it. */
let controlled: Promise<ServiceWorker | null> | null = null

/** Resolves with `fallback` if `promise` has not settled after `ms`. */
const within = <T>(promise: Promise<T>, ms: number, fallback: T) =>
  Promise.race([promise, new Promise<T>((resolve) => setTimeout(() => resolve(fallback), ms))])

/** Registers the worker and waits until it controls this page. */
async function takeControl(sw: ServiceWorkerContainer): Promise<ServiceWorker | null> {
  // The worker asks again after the browser has stopped and restarted it.
  sw.addEventListener('message', (e) => {
    if (e.data?.type === 'which-preview-site') e.ports[0]?.postMessage(current)
  })
  if (sw.controller?.scriptURL.endsWith(WORKER)) return sw.controller
  await sw.register(WORKER, { scope: '/' })
  await within(sw.ready, 5000, undefined)
  if (!sw.controller) {
    await within(
      new Promise((resolve) => sw.addEventListener('controllerchange', resolve, { once: true })),
      3000,
      undefined,
    )
  }
  return sw.controller
}

/**
 * Makes sure the preview worker controls this page and knows which site the
 * window shows. Resolves false when that is not possible (old browser,
 * private mode, …): the window then shows the screenshot.
 */
export async function startSitePreview(site: PreviewSite): Promise<boolean> {
  if (!('serviceWorker' in navigator)) return false
  current = site
  controlled ??= takeControl(navigator.serviceWorker).catch(() => null)
  const controller = await within(controlled, 8000, null)
  if (!controller) {
    controlled = null // try again on the next window
    return false
  }
  // Wait until the worker has the site, so the iframe's first request is tagged right.
  return within(
    new Promise<boolean>((resolve) => {
      const channel = new MessageChannel()
      channel.port1.onmessage = () => resolve(true)
      controller.postMessage({ type: 'preview-site', site }, [channel.port2])
    }),
    2000,
    false,
  )
}
