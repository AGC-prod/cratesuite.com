import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://cratesuite.com',
  vite: {
    plugins: [tailwindcss()],
  },
});
