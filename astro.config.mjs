// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
  site: 'https://muhammadfisabilillah.github.io',
  base: '/loom-website',
  integrations: [
    starlight({
      title: 'Loom',
      description: 'The context graph for coding agents.',
      logo: { src: './src/assets/logo.svg', replacesFavicon: false },
      favicon: '/favicon.svg',
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/muhammadfisabilillah/loom-memory' }],
      customCss: ['./src/styles/custom.css'],
      sidebar: [
        {
          label: 'Start here',
          items: [
            { label: 'Introduction', slug: 'introduction' },
            { label: 'Quickstart', slug: 'quickstart' },
          ],
        },
        {
          label: 'Guides',
          items: [
            { label: 'Web UI', slug: 'guides/web-ui' },
            { label: 'MCP integration', slug: 'guides/mcp' },
            { label: 'Concepts', slug: 'guides/concepts' },
          ],
        },
        {
          label: 'Reference',
          items: [
            { label: 'CLI reference', slug: 'reference/cli' },
            { label: 'Troubleshooting', slug: 'reference/troubleshooting' },
            { label: 'FAQ', slug: 'faq' },
          ],
        },
      ],
    }),
  ],
});

