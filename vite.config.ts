// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import { BackgroundSyncPlugin } from 'workbox-background-sync';
import { ExpirationPlugin } from 'workbox-expiration';

// Create an instance of BackgroundSyncPlugin for POST requests
const bgSyncPlugin = new BackgroundSyncPlugin('outbox-queue', {
  maxRetentionTime: 48 * 60, // Keep requests in queue for 48 hours
});

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      // Strategy to inject our custom Service Worker file
      strategies: 'injectManifest',
      srcDir: 'src',       // Directory where our sw.js is located
      filename: 'sw.js',   // Our custom Service Worker file name

      // Assets to include in the PWA build and manifest
      includeAssets: ['favicon.ico', 'robots.txt', 'icons/*'],

      // Workbox configuration for runtime caching
      workbox: {
        // Patterns to glob for precaching (can also be handled by injectManifest for specific files)
        globPatterns: ['**/*.{js,css,html,ico,png,svg,webmanifest,mp3,mp4}'],

        // Runtime caching rules for API requests and content
        runtimeCaching: [
          // Rule for GET requests to learning content APIs
          {
            urlPattern: ({ url }) =>
              url.pathname.startsWith('/api/content/') || url.pathname.startsWith('/api/courses/'),
            handler: 'StaleWhileRevalidate', // Serve from cache first, then update from network
            options: {
              cacheName: 'content-cache', // Specific cache for learning content
              plugins: [
                new ExpirationPlugin({
                  maxEntries: 100, // Max 100 entries in this cache
                  maxAgeSeconds: 7 * 24 * 60 * 60, // Cache for 7 days
                }),
              ],
            },
          },
          // Rule for POST requests (sync data, AI calls)
          {
            urlPattern: ({ url, request }) =>
              (url.pathname.endsWith('/api/sync') || url.pathname.startsWith('/api/ai/')) &&
              request.method === 'POST',
            handler: 'NetworkOnly', // Always try network first
            options: {
              plugins: [bgSyncPlugin], // Use BackgroundSyncPlugin for retry logic
            },
          },
        ],
      },

      // PWA Manifest configuration
      manifest: {
        name: 'Dataseed Learning App',
        short_name: 'Dataseed',
        description: 'Your personalized learning companion.',
        start_url: '/',
        display: 'standalone', // Makes the app appear like a native app
        background_color: '#ffffff',
        theme_color: '#3367D6', // A blue shade, adjust as needed
        icons: [
          {
            src: '/icons/192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any maskable',
          },
          {
            src: '/icons/512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable',
          },
          {
            src: '/icons/maskable_icon_x512.png', // Example maskable icon
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
        // Optionally add screenshots for app store-like experience
        // screenshots: [
        //   {
        //     src: '/screenshots/screenshot1.png',
        //     sizes: '1280x800',
        //     type: 'image/png',
        //     form_factor: 'wide',
        //     label: 'Dataseed Dashboard',
        //   },
        //   {
        //     src: '/screenshots/screenshot2.png',
        //     sizes: '800x1280',
        //     type: 'image/png',
        //     form_factor: 'narrow',
        //     label: 'Lesson View',
        //   },
        // ],
      },
    }),
  ],
});