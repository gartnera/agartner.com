import mdx from '@astrojs/mdx';
import preact from '@astrojs/preact';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://agartner.com',
  integrations: [mdx(), preact()],
  markdown: {
    shikiConfig: { theme: 'github-dark-default' },
  },
});
