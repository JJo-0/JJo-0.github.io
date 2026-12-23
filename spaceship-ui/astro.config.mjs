// @ts-check
import singlePageHeading from './src/lib/rehype/single-page-heading.mjs';
import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import partytown from '@astrojs/partytown';
import tailwindcss from '@tailwindcss/vite';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeExternalLinks from 'rehype-external-links';
import remarkEmoji from 'remark-emoji';
import robotLearningSlideHeadings from './src/lib/remark/robot-learning-slide-headings.mjs';
import modernAiPartOneReaderCleanup from './src/lib/remark/modern-ai-part1-reader-cleanup.mjs';
import modernAiPartTwoReaderCleanup from './src/lib/remark/modern-ai-part2-reader-cleanup.mjs';
import modernAiPartThreeReaderCleanup from './src/lib/remark/modern-ai-part3-reader-cleanup.mjs';
import modernAiPartFourReaderCleanup from './src/lib/remark/modern-ai-part4-reader-cleanup.mjs';
import modernAiPartFiveReaderCleanup from './src/lib/remark/modern-ai-part5-reader-cleanup.mjs';
import actsEmphasis from './src/lib/remark/acts-emphasis.mjs';
import englishCitations from './src/lib/remark/english-citations.mjs';
import termTooltips from './src/lib/rehype/term-tooltips.mjs';
import mediaPerformance from './src/lib/rehype/media-performance.mjs';
import lectureReaderSections from './src/lib/rehype/lecture-reader-sections.mjs';
import newsSourceDisclosure from './src/lib/rehype/news-source-disclosure.mjs';
import { isLegacyPathname } from './src/lib/legacy-posts.mjs';
import githubLightHighContrast from '@shikijs/themes/github-light-high-contrast';
import {
  transformerNotationDiff,
  transformerNotationHighlight,
  transformerNotationWordHighlight,
} from '@shikijs/transformers';

import { SITE } from './site/config';
import edition from './site/english-edition.json' with { type: 'json' };

// These tombstones answer old links with noindex and must stay out of the sitemap.
const removedPosts = new Set(['/posts/2025-05-23-deep-search-gemini/', '/posts/2025-05-23-deep-search-travel-prompt/']);
const englishArticles = new Set(edition.pairs.map(pair => pair.enSlug));

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const lightCodeTheme = {
  ...githubLightHighContrast,
  name: 'jjo-light-high-contrast',
  // The upstream comment color falls below AA on the warm paper behind
  // collapsed code blocks. Keep the syntax palette and darken that token.
  tokenColors: githubLightHighContrast.tokenColors?.map(rule => rule.settings.foreground === '#66707b'
    ? { ...rule, settings: { ...rule.settings, foreground: '#59636f' } }
    : rule),
};

/** @returns {import('vite').Plugin} */
function newsThumbnailImages() {
  const moduleId = 'virtual:news-thumbnail-images';
  const resolvedId = `\0${moduleId}`;
  return {
    name: 'jjo-news-thumbnail-images',
    resolveId(id) {
      if (id === moduleId) return resolvedId;
    },
    load(id) {
      if (id !== resolvedId) return;
      /** @param {string} name @returns {Record<string, { slug: string, src?: string }>} */
      const readMedia = name => {
        const file = path.join(__dirname, 'site', name);
        this.addWatchFile(file);
        return JSON.parse(readFileSync(file, 'utf8'));
      };
      const catalogue = readMedia('news-media.json');
      const overrides = ['news-media-en.json', 'news-media-en-20261001.json', 'news-thumbnails-en.json'].map(readMedia);
      const slugs = new Set();
      const sources = new Set();
      for (const [key, item] of Object.entries(catalogue)) {
        if (slugs.has(item.slug)) continue;
        slugs.add(item.slug);
        // The archive uses the first registered figure per article and may
        // replace its source for English. Article figures use the public URL.
        for (const source of [item.src, ...overrides.map(rows => rows[key]?.src)]) {
          if (source?.startsWith('/assets/posts/') && !source.split('/').includes('..') && /\.(?:jpe?g|png|webp|svg)$/i.test(source)) {
            sources.add(source);
          }
        }
      }
      const assets = path.join(__dirname, 'site', 'assets');
      const imports = [...sources].flatMap(source => {
        const file = path.join(assets, source);
        return existsSync(file) ? [`${JSON.stringify(source)}: () => import(${JSON.stringify(file)})`] : [];
      });
      return `export default { ${imports.join(',\n')} };`;
    },
  };
}

/** @param {string} page */
function includeInSitemap(page) {
  const pathname = new URL(page).pathname;

  const englishPost = /^\/en\/posts\/([^/]+)\/?$/.exec(pathname);
  if (englishPost && !englishArticles.has(englishPost[1])) return false;
  if (isLegacyPathname(pathname)) return false;
  if (/\/404\/?$/.test(pathname) || removedPosts.has(pathname)) return false;
  if (pathname === '/analytics/' || pathname.startsWith('/analytics/')) return false;
  if (!SITE.publicSections.projects && pathname.startsWith('/projects')) return false;
  if (!SITE.publicSections.appearances && pathname.startsWith('/appearances')) return false;

  return true;
}

export default defineConfig({
  site: SITE.website,
  publicDir: 'site/assets',
  integrations: [
    svelte(),
    mdx(),
    sitemap({ filter: includeInSitemap }),
    partytown({ config: { forward: ['dataLayer.push'] } }),
  ],
  // Keep small route-specific CSS inline, but let shared/large styles become
  // hashed assets so Astro ClientRouter transitions reuse the browser cache.
  build: { inlineStylesheets: 'auto' },
  // ClientRouter opts every link into prefetch by default. Limit speculation
  // to explicit navigation surfaces, not long article lists.
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  markdown: {
    shikiConfig: {
      themes: { light: lightCodeTheme, dark: 'catppuccin-frappe' },
      defaultColor: false,
      wrap: true,
      transformers: [
        transformerNotationHighlight(),
        transformerNotationWordHighlight(),
        transformerNotationDiff(),
      ],
    },
    processor: unified({
      remarkPlugins: [
        remarkEmoji,
        robotLearningSlideHeadings,
        modernAiPartOneReaderCleanup,
        modernAiPartTwoReaderCleanup,
        modernAiPartThreeReaderCleanup,
        modernAiPartFourReaderCleanup,
        modernAiPartFiveReaderCleanup,
        actsEmphasis,
        englishCitations,
      ],
      rehypePlugins: [
        singlePageHeading,
        termTooltips,
        mediaPerformance,
        newsSourceDisclosure,
        rehypeSlug,
        [
          rehypeAutolinkHeadings,
          {
            behavior: 'prepend',
            properties: { className: ['heading-link'], ariaLabel: 'Link to section' },
            content: { type: 'text', value: '#' },
          },
        ],
        [rehypeExternalLinks, { target: '_blank', rel: ['noopener', 'noreferrer'] }],
        lectureReaderSections,
      ],
    }),
  },
  image: { service: { entrypoint: './src/lib/news-image-service.mjs' } },
  vite: {
    // Three.js stays behind the viewport-lazy renderer boundary. The dedicated
    // renderer/performance contracts enforce compressed payload budgets.
    build: { chunkSizeWarningLimit: 650 },
    plugins: [tailwindcss(), newsThumbnailImages()],
    resolve: {
      alias: {
        '@/config': path.resolve(__dirname, './site/config.ts'),
        '@/site-assets': path.resolve(__dirname, './site/assets'),
        '@': path.resolve(__dirname, './src'),
      },
    },
  },
});
