// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://ouo11y.com',
  trailingSlash: 'always',
  // Announcements that moved: the old URL keeps working.
  redirects: {
    '/announcements/2026-10-24-sdks-on-npm/': '/announcements/2026-10-23-sdks-on-npm/',
  },
  integrations: [
    starlight({
      title: 'ouo11y',
      description: 'Docs for ouo11y, Open Unified Observability: open-source observability for web and mobile apps, with or without our SDK.',
      logo: { light: './src/assets/wordmark-charcoal.svg', dark: './src/assets/wordmark-chalk.svg', replacesTitle: true },
      favicon: '/logo.svg',
      customCss: ['./src/styles/starlight.css'],
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/ouo11y' },
        { icon: 'rss', label: 'Blog RSS', href: 'https://ouo11y.com/blog/rss.xml' },
      ],
      editLink: { baseUrl: 'https://github.com/ouo11y/ouo11y.github.io/edit/main/' },
      lastUpdated: true,
      components: { SocialIcons: './src/components/DocsNav.astro' },
      sidebar: [
        { label: 'Overview', link: '/docs/' },
        { label: 'Start here', items: [{ autogenerate: { directory: 'docs/start' } }] },
        {
          label: 'Quickstarts',
          items: [
            { label: 'Overview', link: '/docs/quickstarts/' },
          ],
        },
        { label: 'Instrument', items: [{ autogenerate: { directory: 'docs/instrument' } }] },
        { label: 'Concepts', items: [{ autogenerate: { directory: 'docs/concepts' } }] },
        { label: 'Operate', items: [{ autogenerate: { directory: 'docs/operate' } }] },
      ],
    }),
    sitemap(),
  ],
});
