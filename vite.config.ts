import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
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
