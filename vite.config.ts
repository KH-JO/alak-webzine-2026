import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' ensures clean deployment on both Vercel (root domain) and GitHub Pages (subpath)
export default defineConfig({
  plugins: [react()],
  base: './',
});
