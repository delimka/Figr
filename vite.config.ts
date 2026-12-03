import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { imagetools } from 'vite-imagetools';

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss(), imagetools()],
  resolve: {
    alias: { '@': path.resolve(import.meta.dirname, 'src') },
  },
  build: {
    target: 'es2022',
    assetsInlineLimit: 2048,
    // Vendor code changes far less often than the site, so it gets its own long-cached chunks.
    rolldownOptions: isSsrBuild
      ? undefined
      : {
          output: {
            codeSplitting: {
              groups: [
                {
                  name: 'react',
                  test: /[\\/]node_modules[\\/](react|react-dom|scheduler|react-router|react-router-dom|cookie|set-cookie-parser)[\\/]/,
                  priority: 2,
                },
                { name: 'radix', test: /[\\/]node_modules[\\/](radix-ui|@radix-ui|@floating-ui)[\\/]/, priority: 1 },
              ],
            },
          },
        },
  },
}));
