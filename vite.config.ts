import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' emits relative asset URLs. The site is served from a GitHub Pages
// subpath (/<repo>/), where root-absolute URLs resolve against the domain root
// and 404. Relative URLs work from any prefix.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
  },
});
