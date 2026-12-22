import { defineConfig } from 'vite';

const stamp = new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 16).replace(/[-:T]/g, '').slice(2); // giờ Đài Loan YYMMDDhhmm
export default defineConfig({
  base: './',
  define: { __BUILD__: JSON.stringify(`w15-${stamp}`) },
  build: { target: 'es2020', chunkSizeWarningLimit: 1200, assetsInlineLimit: 0 },
  server: { host: true },
});
