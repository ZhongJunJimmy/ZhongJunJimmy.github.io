import { defineConfig } from 'astro/config';
import tailwind from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://zhongjunjimmy.github.io',
  output: 'static',
  vite: {
    plugins: [tailwind()],
  },
});
