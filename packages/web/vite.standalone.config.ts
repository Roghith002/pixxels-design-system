import { defineConfig } from 'vite';

// One file with Lit inside, for pages that load it with a plain <script type="module"> tag.
export default defineConfig({
  build: {
    emptyOutDir: false,
    outDir: 'dist/standalone',
    minify: true,
    lib: { entry: 'src/index.ts', formats: ['es'], fileName: () => 'pixxels-web.js' },
  },
});
