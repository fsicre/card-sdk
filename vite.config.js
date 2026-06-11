import { defineConfig } from 'vite';

// Configuration pour le serveur de développement et le build des démos (multi-page)
export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        index:      'index.html',
        animals:    'demos/animals.html',
        poker:      'demos/poker.html',
        presidents: 'demos/presidents.html',
      },
    },
  },
});
