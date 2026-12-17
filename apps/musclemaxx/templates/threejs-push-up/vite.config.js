import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        test: fileURLToPath(new URL('./index.html', import.meta.url)),
        full: fileURLToPath(new URL('./full.html', import.meta.url)),
      },
    },
  },
});
