import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { applyPageMetadata, pageForPath } from './src/lib/pages.ts'

export default defineConfig({
  appType: 'mpa',
  plugins: [
    react(),
    {
      name: 'portfolio-dev-entry',
      apply: 'serve',
      configureServer(server) {
        server.middlewares.use((request, _response, next) => {
          const url = new URL(request.url ?? '/', 'http://localhost')
          if (pageForPath(url.pathname)) {
            request.url = '/index.html' + url.search
          }
          next()
        })
      },
      transformIndexHtml: {
        order: 'pre',
        handler(html, context) {
          const pathname = (context.originalUrl ?? context.path).split('?')[0]
          const page = pageForPath(pathname) ?? 'home'
          return {
            html: applyPageMetadata(html, page),
            tags: [{
              tag: 'script',
              attrs: { type: 'module', src: '/src/main.tsx' },
              injectTo: 'body',
            }],
          }
        },
      },
    },
  ],
})
