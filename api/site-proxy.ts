/*
 * Site preview relay for the "Yaptığımız işler" window.
 *
 * Some of our portfolio sites tell browsers not to show them inside another
 * page (X-Frame-Options / CSP frame-ancestors). This function fetches those
 * sites on the visitor's behalf and passes them on without those headers, so
 * the window can show them live.
 *
 * It runs on the proposal site's own address, no extra domains:
 *   GET /api/site-proxy?site=<label>&u=<path and query on that site>
 * The window's iframe loads the site at its real path (/, /az, ...) on our
 * origin, and the service worker public/chizzgy-preview-sw.js turns every
 * request from that iframe into a call to this function.
 *   production  Vercel Function (this file)
 *   local dev   the same handler, mounted by vite.config.ts
 *
 * Only the sites listed below are relayed; anything else gets a 404, so this
 * is not an open proxy.
 */

export const previewSites = {
  oxus: 'https://oxusened.com',
  turizm: 'https://www.turizm.az',
  etoile: 'https://etoile.com',
}
export type PreviewSite = keyof typeof previewSites

/** Request headers that describe our hop, not the visitor's request. */
const DROP_REQUEST =
  /^(host|connection|content-length|accept-encoding|forwarded|cdn-loop|x-real-ip|x-relay|x-forwarded-.*|x-vercel-.*|sec-fetch-.*)$/i

/**
 * Response headers we remove: the ones that forbid framing or would act on
 * our whole origin, plus the ones that no longer match a rewritten body.
 */
const DROP_RESPONSE = new Set([
  'x-frame-options',
  'content-security-policy',
  'content-security-policy-report-only',
  'cross-origin-opener-policy',
  'cross-origin-embedder-policy',
  'clear-site-data',
  'service-worker-allowed',
  'strict-transport-security',
  'alt-svc',
  'report-to',
  'nel',
  'content-encoding',
  'content-length',
  'transfer-encoding',
  'connection',
  'set-cookie',
])

const NULL_BODY = new Set([101, 204, 205, 304])
const TEXT = /^(text\/|application\/(javascript|json|ld\+json|xml|manifest\+json)|image\/svg)/i

/**
 * Relays one request to `target`. `self` is the origin the visitor sees (ours),
 * `path` the path and query to fetch on the target.
 */
async function relay(request: Request, target: string, self: string, path: string) {
  const targetHost = new URL(target).host.replace(/^www\./, '')
  // https://site, //www.site, and the JSON-escaped https:\/\/site, but not site.com.au
  const siteUrl = new RegExp(
    `(?:https?:)?(\\\\?/\\\\?/)(?:www\\.)?${targetHost.replace(/\./g, '\\.')}(?![\\w-]|\\.[a-z])`,
    'gi',
  )
  const toSelf = (text: string) =>
    text.replace(siteUrl, (_m, slashes: string) =>
      slashes.includes('\\') ? self.replace(/\//g, '\\/') : self,
    )

  const headers = new Headers()
  request.headers.forEach((value, key) => {
    if (!DROP_REQUEST.test(key)) headers.set(key, value)
  })
  for (const key of ['origin', 'referer']) {
    const value = headers.get(key)
    if (value) headers.set(key, value.replace(self, target))
  }

  const method = request.method
  const upstream = await fetch(target + path, {
    method,
    headers,
    body: method === 'GET' || method === 'HEAD' ? undefined : await request.arrayBuffer(),
    redirect: 'manual',
  })

  const out = new Headers()
  upstream.headers.forEach((value, key) => {
    if (!DROP_RESPONSE.has(key)) out.set(key, value)
  })
  const location = out.get('location')
  if (location) out.set('location', toSelf(location))
  // Cookies belong to our origin now; on plain-http localhost they cannot be Secure.
  const secure = self.startsWith('https:')
  for (const cookie of upstream.headers.getSetCookie()) {
    let c = cookie.replace(/;\s*domain=[^;]*/i, '')
    if (!secure) c = c.replace(/;\s*secure/i, '').replace(/;\s*samesite=none/i, '; SameSite=Lax')
    out.append('set-cookie', c)
  }
  // These copies are for the preview window only: keep them out of search engines.
  out.set('x-robots-tag', 'noindex, nofollow')

  if (NULL_BODY.has(upstream.status) || method === 'HEAD') {
    return new Response(null, { status: upstream.status, headers: out })
  }
  const type = upstream.headers.get('content-type') ?? ''
  const body = TEXT.test(type) ? toSelf(await upstream.text()) : upstream.body
  return new Response(body, {
    status: upstream.status,
    statusText: upstream.statusText,
    headers: out,
  })
}

/** Handles /api/site-proxy?site=…&u=…; `self` is our own origin. */
export async function handleRelay(request: Request, self: string): Promise<Response> {
  const url = new URL(request.url)
  const site = url.searchParams.get('site') ?? ''
  const path = url.searchParams.get('u') ?? ''
  if (!Object.hasOwn(previewSites, site) || !path.startsWith('/') || path.startsWith('//')) {
    return new Response('Not found', { status: 404 })
  }
  try {
    const response = await relay(request, previewSites[site as PreviewSite], self, path)
    // The service worker's fetch() cannot read a redirect, so pass it on as a header.
    const location = response.headers.get('location')
    if (location && response.status >= 300 && response.status < 400) {
      const headers = new Headers(response.headers)
      headers.delete('location')
      headers.set('x-relay-location', location)
      return new Response(null, { status: 200, headers })
    }
    return response
  } catch {
    return new Response('Site could not be reached', { status: 502 })
  }
}

/* Vercel Function */
export default {
  fetch(request: Request) {
    const host = request.headers.get('x-forwarded-host') ?? new URL(request.url).host
    return handleRelay(request, `https://${host}`)
  },
}
