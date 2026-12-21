import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

// Vite build integration for the vanilla-JS birthday site.
// - Tailwind CSS v4 via the official @tailwindcss/vite plugin (no Play CDN).
// - `public/` is copied verbatim into dist (currently holds audio/ tracks so
//   the runtime paths `audio/track-*.wav` used in app.js keep working).
// - base:'./' keeps the built site openable from any path.
export default defineConfig({
  plugins: [tailwindcss()],
  base: './',
  publicDir: 'public',
  server: {
    host: true,
    port: 3000,
    strictPort: false,
    // Allow proxied/tunneled hosts to reach the dev server.
    allowedHosts: ['ws-c-d-d-ffaad-menogkdigd.cn-hongkong-vpc.fcapp.run'],
    // Dev server goes through a proxy, so skip origin/host checks for HMR.
    hmr: { clientPort: 443, protocol: 'wss' },
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0, // never inline the portrait — keep it as a real file
  },
});
