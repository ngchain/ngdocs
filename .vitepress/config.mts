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

  head: [['meta', { name: 'theme-color', content: '#c6ff3a' }]],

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
