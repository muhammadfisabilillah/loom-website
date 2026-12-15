// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
  site: 'https://loom-website-ten.vercel.app',
  integrations: [
    starlight({
      title: 'Loom',
      description: 'The context graph for coding agents.',
      logo: { src: './src/assets/logo.svg', replacesFavicon: false },
      favicon: '/favicon.svg',
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/muhammadfisabilillah/loom-memory' }],
      customCss: ['./src/styles/custom.css'],
      head: [
        {
          tag: 'meta',
          attrs: { property: 'og:image', content: 'https://loom-website-ten.vercel.app/og/docs.png' },
        },
        {
          tag: 'meta',
          attrs: { name: 'twitter:card', content: 'summary_large_image' },
        },
        {
          tag: 'meta',
          attrs: { name: 'twitter:image', content: 'https://loom-website-ten.vercel.app/og/docs.png' },
        },
        {
          tag: 'link',
          attrs: { rel: 'alternate', type: 'application/rss+xml', title: 'Loom Notes', href: '/rss.xml' },
        },
      ],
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
        {
          label: 'Project',
          items: [
            { label: 'Showcase', slug: 'showcase' },
            { label: 'Changelog', slug: 'changelog' },
            { label: 'Roadmap', slug: 'roadmap' },
          ],
        },
        {
          label: 'Notes',
          items: [
            { label: 'Loom 0.4.0 — hosted/team mode', slug: 'notes/loom-0-4-0-launch' },
            { label: 'Why captured memories start pending', slug: 'notes/capture-starts-pending' },
            { label: 'Measuring retrieval instead of claiming it', slug: 'notes/measuring-retrieval' },
          ],
        },
      ],
    }),
  ],
});

