import { defineConfig } from 'vite';

// Build bibliothèque : produit dist/card-sdk.js (ES module)
// Lit est déclaré externe : le projet consommateur fournit sa propre version.
export default defineConfig({
  build: {
    lib: {
      entry:   'src/index.js',
      formats: ['es'],
      fileName: () => 'card-sdk.js',
    },
    rollupOptions: {
      external: ['lit', /^lit\/.*/],
    },
    outDir:     'dist',
    emptyOutDir: true,
  },
});
