import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // TODO: At domain cutover, change this to 'https://hiwasseecampground.com'
  // and update public/sitemap.xml + public/robots.txt to match.
  site: 'https://hiwassee-campground-site.vercel.app',
  vite: {
    plugins: [tailwindcss()],
  },
});
