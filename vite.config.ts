import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@shared': path.resolve(__dirname, 'shared')
    }
  },
  server: {
    host: true,
    port: 5173,
    proxy: {
      '/api': 'http://127.0.0.1:3000'
    }
  },
  optimizeDeps: {
    include: ['leaflet', 'react-leaflet']
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true
  }
});
