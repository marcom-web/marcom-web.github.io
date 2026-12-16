import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The code is written in React. For the production bundle we swap the runtime for
// preact/compat (same API, ~4 KB instead of ~60 KB), which cuts JS download and hydration time.
// Set REACT_RUNTIME=react to build with the full React runtime instead.
const usePreact = process.env.REACT_RUNTIME !== 'react';

export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: '/',
  resolve: {
    alias: usePreact && command === 'build'
      ? [
          { find: /^react-dom\/client$/, replacement: 'preact/compat/client' },
          { find: /^react-dom\/server$/, replacement: 'preact-render-to-string' },
          { find: /^react-dom$/, replacement: 'preact/compat' },
          { find: /^react\/jsx-runtime$/, replacement: 'preact/jsx-runtime' },
          { find: /^react\/jsx-dev-runtime$/, replacement: 'preact/jsx-runtime' },
          { find: /^react$/, replacement: 'preact/compat' },
        ]
      : [],
  },
  ssr: { noExternal: usePreact && command === 'build' ? ['preact', 'preact-render-to-string'] : [] },
  build: {
    target: 'es2020',
    modulePreload: { polyfill: false },
    reportCompressedSize: false,
    // three.js (the globe) is one lazy chunk of ~500 KB (~125 KB gzipped), loaded after first paint.
    chunkSizeWarningLimit: 560,
  },
}));
