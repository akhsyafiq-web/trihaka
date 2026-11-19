// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

/** Halaman pratinjau komponen hanya tersedia saat `npm run dev`. */
const devOnlyRoutes = {
  name: 'trihaka-dev-routes',
  hooks: {
    /** @param {{ command: string, injectRoute: Function }} opts */
    'astro:config:setup': ({ command, injectRoute }) => {
      if (command === 'dev') {
        injectRoute({ pattern: '/dev/komponen', entrypoint: './src/dev/komponen.astro' });
      }
    },
  },
};

export default defineConfig({
  site: 'https://trihaka.id',
  integrations: [sitemap(), devOnlyRoutes],
  vite: { plugins: [tailwindcss()] },
});
