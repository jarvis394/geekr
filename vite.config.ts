import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      VitePWA({
        srcDir: 'src',
        filename: 'service-worker.ts',
        injectRegister: false,
        manifest: false,
        workbox: {
          // New SW must take over immediately, otherwise users stay on
          // the stale precached bundle until every tab is closed
          skipWaiting: true,
          clientsClaim: true,
          maximumFileSizeToCacheInBytes: 1024 * 1024 * 3,
          runtimeCaching: [
            {
              urlPattern: /\/fonts\/.*/,
              handler: 'CacheFirst',
              options: {
                cacheName: 'geekr-fonts',
                expiration: {
                  maxEntries: 50,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /\/images\/.*/,
              handler: 'CacheFirst',
              options: {
                cacheName: 'geekr-images',
                expiration: {
                  maxEntries: 100,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
          ],
        },
      }),
    ],
    build: {
      sourcemap: false,
    },
    resolve: {
      alias: {
        src: fileURLToPath(new URL('./src', import.meta.url)),
        public: fileURLToPath(new URL('./public', import.meta.url)),
      },
    },
  }
})
