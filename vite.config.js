import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Compatible with both local development and GitHub Pages repository subpaths.
// GitHub Actions automatically sets VITE_BASE_PATH="/<repo-name>/".
// Locally (or if deployed to a custom domain), defaults to "./".
const base = process.env.VITE_BASE_PATH || './';

export default defineConfig({
  base,
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks: {
          'three-vendor': ['three', '@react-three/fiber'],
          'motion-vendor': ['framer-motion', 'gsap', 'lenis'],
          'react-vendor': ['react', 'react-dom'],
        },
      },
    },
  },
});
