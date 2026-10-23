// vite.config.ts
import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    host: '0.0.0.0', // Essential for Docker port exposure
    port: 5173,
    watch: {
      usePolling: true, // Ensures file change detection across Docker volumes
    },
  },
});