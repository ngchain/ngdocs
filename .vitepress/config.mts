import { defineConfig } from 'vitepress'

// ngchain Docs — the practical documentation site (docs.ngchain.org).
// Guides and the JSON-RPC reference live here; the protocol SPECIFICATION
// lives at paper.ngchain.org. Same "onchain terminal" theme as the paper.
export default defineConfig({
  lang: 'en-US',
  title: 'ngchain Docs',
  description:
    'Practical documentation for ngchain: getting started, wallet and contract workflows, and the JSON-RPC reference.',
  base: '/',
  cleanUrls: true,
  lastUpdated: true,
  appearance: 'dark',
  srcExclude: ['README.md'],

  // --- SEO ---
  sitemap: { hostname: 'https://docs.ngchain.org' },

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['link', { rel: 'icon', type: 'image/png', href: '/favicon.png' }],
    ['meta', { name: 'theme-color', content: '#c6ff3a' }],
    ['meta', { name: 'author', content: 'ngchain' }],
    ['meta', { property: 'og:site_name', content: 'ngchain Docs' }],
    ['meta', { property: 'og:locale', content: 'en_US' }],
    ['meta', { property: 'og:image', content: 'https://docs.ngchain.org/og.png' }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: 'https://docs.ngchain.org/og.png' }],
    [
      'script',
      { type: 'application/ld+json' },
      JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'ngchain Docs',
        url: 'https://docs.ngchain.org',
        description:
          'Practical documentation for ngchain: getting started, wallet and contract workflows, and the JSON-RPC reference.',
        publisher: { '@type': 'Organization', name: 'ngchain', url: 'https://ngchain.org' },
      }),
    ],
  ],

  // per-page SEO: canonical URL + matching Open Graph tags
  transformPageData(pageData) {
    const site = 'https://docs.ngchain.org'
    const path = pageData.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
    const canonical = `${site}/${path}`
    const title = (pageData.frontmatter.title as string | undefined) ?? 'ngchain Docs'
    const description =
      (pageData.frontmatter.description as string | undefined) ??
      'Practical documentation for the ngchain stack.'

    pageData.frontmatter.head ??= []
    pageData.frontmatter.head.push(
      ['link', { rel: 'canonical', href: canonical }],
      ['meta', { property: 'og:url', content: canonical }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { property: 'og:type', content: 'website' }],
    )
  },

  themeConfig: {
    outline: { level: [2, 3], label: 'On this page' },

    nav: [
      { text: 'Guide', link: '/guide/' },
      { text: 'RPC', link: '/rpc/' },
      { text: 'Paper', link: 'https://paper.ngchain.org' },
      { text: 'ngcore', link: 'https://github.com/ngchain/ngcore' },
    ],

    sidebar: {
      '/guide/': [
        {
          text: 'Guide',
          items: [
            { text: 'Getting started', link: '/guide/#getting-started' },
            { text: 'Wallet & private txs', link: '/guide/#wallet' },
            { text: 'Contracts', link: '/guide/#contracts' },
            { text: 'Fork & debug', link: '/guide/#fork' },
          ],
        },
      ],
      '/rpc/': [
        {
          text: 'JSON-RPC Reference',
          items: [
            { text: 'Subscriptions', link: '/rpc/#subscriptions-websocket' },
            { text: 'Encoding conventions', link: '/rpc/#encoding-conventions' },
            { text: 'Node methods', link: '/rpc/#node-methods' },
            { text: 'Fork-tool methods', link: '/rpc/#fork-tool-methods-ngcore-fork' },
          ],
        },
      ],
    },

    socialLinks: [{ icon: 'github', link: 'https://github.com/ngchain/ngcore' }],

    search: { provider: 'local' },

    footer: {
      message:
        'Practical docs; the protocol specification is at <a href="https://paper.ngchain.org">paper.ngchain.org</a>.',
      copyright: 'ngchain · released into the public domain',
    },

    docFooter: { prev: false, next: false },
  },
})
