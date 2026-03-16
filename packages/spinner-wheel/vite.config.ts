import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import dts from 'vite-plugin-dts';
import { resolve } from 'path';

export default defineConfig({
  plugins: [
    react(),
    dts({
      insertTypesEntry: true,
      rollupTypes: true,
    }),
  ],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'SpinnerWheel',
      formats: ['es', 'cjs', 'umd'],
      fileName: (format) => `spinner-wheel.${format}.js`,
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'gsap', 'canvas-confetti', '@firstform/json-url/web-share'],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
          gsap: 'gsap',
          'canvas-confetti': 'confetti',
          '@firstform/json-url/web-share': 'JsonUrlWebShare',
        },
        assetFileNames: 'spinner-wheel.[ext]',
      },
    },
    sourcemap: true,
    minify: 'esbuild',
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
});
