import fs from 'node:fs';

import { defineConfig } from 'astro/config';

import { unified } from '@astrojs/markdown-remark';

import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import icon from 'astro-icon';
import slugify from 'limax';

import { readingTimeRemarkPlugin, responsiveTablesRehypePlugin } from './src/utils/frontmatter';
import { APP_BLOG, SITE } from './src/config';

// Tag-listing pages are marked noindex via APP_BLOG.tag.robots in src/config.ts —
// keep them out of the sitemap too, so search engines don't get mixed signals.
// Mirrors the TAG_BASE/definitivePermalink logic in src/utils/permalinks.ts, which
// can't be imported here since the `~` alias isn't available while the config loads.
const trimSlashes = (s: string) => s.replaceAll(/^\/+|\/+$/g, '');
const tagBase =
  trimSlashes(APP_BLOG.tag.pathname)
    .split('/')
    .map((s) => slugify(s))
    .join('/') || 'tag';
const tagBasePathname = `/${[trimSlashes(SITE.base ?? ''), tagBase].filter(Boolean).join('/')}`;

// An empty blog list is noindex too, so it stays out until the first post is published.
const postDir = new URL('src/data/post/', import.meta.url);
const hasPublishedPost = fs
  .readdirSync(postDir)
  .filter((file) => /\.mdx?$/.test(file))
  .some((file) => !/^draft:\s*true\s*$/m.test(fs.readFileSync(new URL(file, postDir), 'utf8').split('---')[1] ?? ''));
const blogPathname = [trimSlashes(SITE.base ?? ''), trimSlashes(APP_BLOG.list.pathname)].filter(Boolean).join('/');

export default defineConfig({
  output: 'static',

  site: SITE.site,
  base: SITE.base,
  trailingSlash: SITE.trailingSlash ? 'always' : 'never',

  integrations: [
    sitemap({
      filter: (page) => {
        const { pathname } = new URL(page);
        return (
          !pathname.startsWith(`${tagBasePathname}/`) && (hasPublishedPost || trimSlashes(pathname) !== blogPathname)
        );
      },
    }),
    // @astrojs/sitemap always writes an index plus numbered files: publish the only one as sitemap.xml
    {
      name: 'single-sitemap',
      hooks: {
        'astro:build:done': ({ dir }) => {
          fs.renameSync(new URL('sitemap-0.xml', dir), new URL('sitemap.xml', dir));
          fs.rmSync(new URL('sitemap-index.xml', dir));
        },
      },
    },
    mdx(),
    icon({
      include: {
        tabler: ['*'],
      },
    }),
  ],

  markdown: {
    processor: unified({
      remarkPlugins: [readingTimeRemarkPlugin],
      rehypePlugins: [responsiveTablesRehypePlugin],
    }),
  },

  vite: {
    plugins: [tailwindcss()],
  },
});
