/*
 * Chizzgy site preview helper (service worker).
 *
 * The portfolio window shows some sites through our relay (api/site-proxy.ts).
 * Their iframe is loaded from our own origin at the site's real path, so the
 * site's own links and files (/assets/..., /api/...) land on our origin too.
 * This worker sends every request from that iframe to the relay, tagged with
 * the site it belongs to. Requests from the proposal page itself are left
 * alone; its own page loads never pass through here.
 *
 * The page tells us which site the window is showing (src/lib/sitePreview.ts).
 */

const RELAY = '/api/site-proxy'

/** Site the window is showing now. Lost when the browser stops this worker. */
let currentSite = null
/** clientId → site label, or null for clients that are not preview frames. */
const owners = new Map()

self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()))

self.addEventListener('message', (event) => {
  if (event.data?.type !== 'preview-site') return
  currentSite = event.data.site
  event.ports[0]?.postMessage('ok')
})

/** After a restart: ask the proposal page which site its window shows. */
async function siteFromPage() {
  if (currentSite) return currentSite
  const pages = await self.clients.matchAll({ type: 'window' })
  for (const page of pages) {
    if (page.frameType !== 'top-level') continue
    const site = await new Promise((resolve) => {
      const channel = new MessageChannel()
      channel.port1.onmessage = (e) => resolve(e.data)
      page.postMessage({ type: 'which-preview-site' }, [channel.port2])
      setTimeout(() => resolve(null), 500)
    })
    if (site) return (currentSite = site)
  }
  return null
}

async function forward(request, site) {
  const url = new URL(request.url)
  const relayUrl = `${RELAY}?site=${encodeURIComponent(site)}&u=${encodeURIComponent(url.pathname + url.search)}`
  const headers = new Headers(request.headers)
  headers.set('x-relay', '1')
  const hasBody = request.method !== 'GET' && request.method !== 'HEAD'
  const response = await fetch(relayUrl, {
    method: request.method,
    headers,
    body: hasBody ? await request.arrayBuffer() : undefined,
    credentials: 'same-origin',
    referrer: request.referrer || 'about:client',
    redirect: 'manual',
  })
  const to = response.headers.get('x-relay-location')
  if (to) return Response.redirect(new URL(to, self.location.origin).href, 302)
  // A fresh Response carries no URL of its own, so the browser keeps the
  // requested one: a script's relative imports then resolve next to it, not
  // next to /api/site-proxy.
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers,
  })
}

self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)
  if (url.origin !== self.location.origin || url.pathname === RELAY) return

  // Page loads: only those inside an iframe are preview pages.
  if (request.mode === 'navigate') {
    if (request.destination !== 'iframe') return
    event.respondWith(
      (async () => {
        const site = await siteFromPage()
        if (!site) return fetch(request)
        if (event.resultingClientId) owners.set(event.resultingClientId, site)
        return forward(request, site)
      })(),
    )
    return
  }

  // Files and data a page asks for: relay them only for preview frames.
  if (!event.clientId || owners.get(event.clientId) === null) return
  event.respondWith(
    (async () => {
      let site = owners.get(event.clientId)
      if (site === undefined) {
        const client = await self.clients.get(event.clientId)
        site = client?.frameType === 'nested' ? await siteFromPage() : null
        owners.set(event.clientId, site)
      }
      return site ? forward(request, site) : fetch(request)
    })(),
  )
})
