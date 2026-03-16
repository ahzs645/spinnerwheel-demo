import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  base: '/',
  plugins: [react()],
  resolve: {
    alias: {
      '@firstform/spinnerwheel': resolve(__dirname, '../spinner-wheel/src'),
    },
  },
  server: {
    port: 4175,
    open: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
});
