// import aws from 'astro-sst/lambda';
import { unified } from '@astrojs/markdown-remark';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

import { SITE_METADATA } from './src/consts.ts';
import { remarkReadingTime } from './src/plugins/reading-time.mjs';

// https://astro.build/config
export default defineConfig({
  site: SITE_METADATA.siteUrl,
  markdown: { processor: unified({ remarkPlugins: [remarkReadingTime] }) },
  integrations: [mdx(), sitemap()],
  vite: { plugins: [tailwindcss()] },
});
