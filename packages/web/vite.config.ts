import { defineConfig } from 'vitest/config';
import dts from 'vite-plugin-dts';

export default defineConfig({
  plugins: [dts({ include: ['src'], entryRoot: 'src' })],
  build: {
    cssCodeSplit: false,
    lib: {
      entry: { index: 'src/index.ts', vue: 'src/vue.ts', styles: 'src/styles.ts' },
      formats: ['es'],
    },
    rollupOptions: {
      external: [/^lit(\/.*)?$/],
      output: {
        assetFileNames: (a) =>
          a.names?.some((n) => n.endsWith('.css')) ? 'styles.css' : 'assets/[name][extname]',
      },
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./tests/setup.ts'],
  },
});
