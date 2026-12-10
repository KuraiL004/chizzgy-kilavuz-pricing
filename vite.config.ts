import path from 'node:path'
import { Readable } from 'node:stream'
import { pipeline } from 'node:stream/promises'
import type { ReadableStream as NodeReadableStream } from 'node:stream/web'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { handleRelay } from './api/site-proxy.ts'

/*
 * Local stand-in for the site preview relay (api/site-proxy.ts): while
 * `npm run dev` runs, /api/site-proxy is answered by the same handler that
 * runs as a Vercel Function in production.
 */
function sitePreviewRelay(): Plugin {
  return {
    name: 'site-preview-relay',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/api/site-proxy', async (req, res) => {
        const self = `http://${req.headers.host}`
        try {
          const headers = new Headers()
          for (const [key, value] of Object.entries(req.headers)) {
            if (value !== undefined)
              headers.set(key, Array.isArray(value) ? value.join(', ') : value)
          }
          const chunks: Buffer[] = []
          for await (const chunk of req) chunks.push(chunk as Buffer)
          const hasBody = req.method !== 'GET' && req.method !== 'HEAD'
          const request = new Request(self + req.originalUrl, {
            method: req.method,
            headers,
            body: hasBody ? Buffer.concat(chunks) : undefined,
          })
          const response = await handleRelay(request, self)
          const out: Record<string, string | string[]> = {}
          response.headers.forEach((value, key) => {
            if (key !== 'set-cookie') out[key] = value
          })
          const cookies = response.headers.getSetCookie()
          if (cookies.length) out['set-cookie'] = cookies
          res.writeHead(response.status, out)
          // pipeline: a site that drops the connection mid-file ends this response, not the dev server.
          if (response.body)
            pipeline(Readable.fromWeb(response.body as NodeReadableStream), res).catch(() =>
              res.destroy(),
            )
          else res.end()
        } catch {
          res.writeHead(502).end('Site could not be reached')
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), sitePreviewRelay()],
  build: {
    rolldownOptions: {
      output: {
        // Libraries change rarely: keep them in their own long-cached chunks,
        // apart from the proposal code (https://rolldown.rs/in-depth/manual-code-splitting).
        codeSplitting: {
          groups: [
            {
              name: 'react',
              test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/,
              priority: 20,
            },
            // motion is left out on purpose: it loads some of its features in
            // lazy chunks of its own, which a group would pull in up front.
            {
              name: 'vendor',
              test: /node_modules[\\/](?!(motion|motion-dom|motion-utils|framer-motion)[\\/])/,
              priority: 10,
            },
          ],
        },
      },
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
})
