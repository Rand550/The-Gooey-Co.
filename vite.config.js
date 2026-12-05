import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      // On Windows, Vite sometimes picks up a file while it is still being saved and keeps
      // serving an old or empty copy. Checking the files on a timer avoids that.
      usePolling: true,
      interval: 300,
    },
  },
});
