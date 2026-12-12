// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://jichangxxz.homes',
  trailingSlash: 'always',
  integrations: [mdx()],
  vite: {
    // @ts-expect-error Vite plugin type mismatch between @tailwindcss/vite and Astro's internal vite types
    plugins: [tailwindcss()],
  },
});
