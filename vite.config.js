import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './', // Ensures relative paths for GitHub Pages (https://jivanasuper.github.io/nutritrack/)
  server: {
    port: 3000,
    open: false,
  }
});
