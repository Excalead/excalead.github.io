import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'Excalead',
  tagline: 'Continuous Solana audits with formal verification and AI.',
  favicon: 'img/excalead/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://excalead.github.io',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/website/',
  trailingSlash: false,

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'excalead', // Usually your GitHub org/user name.
  projectName: 'website', // Usually your repo name.

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',
  // Navbar links use cross-page anchors (e.g. "/#process") that resolve at runtime
  // but Docusaurus's static checker doesn't see them — keep the build clean.
  onBrokenAnchors: 'ignore',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/excalead/website/tree/main/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  stylesheets: [
    '/css/custom.css',
    '/css/fonts.css',
  ],

  themeConfig: {
    // Social card shown when the URL is shared on X, Telegram, etc.
    image: 'img/excalead/full_square_rounded.png',
    metadata: [
      {
        name: 'description',
        content:
          'Excalead delivers continuous security audits for Solana smart contracts, combining Rocq (Coq) formal verification with AI automation.',
      },
      {name: 'keywords', content: 'Solana, audit, Anchor, formal verification, Rocq, Coq, smart contract security'},
      {property: 'og:type', content: 'website'},
    ],
    navbar: {
      title: 'Excalead',
      logo: {
        alt: 'Excalead logo',
        src: 'img/excalead/full_square_rounded.png',
      },
      items: [
        {
          to: '/#process',
          label: 'How it works',
          position: 'left',
        },
        {
          to: '/#trusted-by',
          label: 'Clients',
          position: 'left',
        },
        {
          href: 'https://x.com/excalead',
          label: 'Contact',
          position: 'right',
        },
        {
          href: 'https://github.com/excalead',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        // {
        //   title: 'Docs',
        //   items: [
        //     {
        //       label: 'Tutorial',
        //       to: '/docs/intro',
        //     },
        //   ],
        // },
        {
          title: 'Community',
          items: [
            // {
            //   label: 'Stack Overflow',
            //   href: 'https://stackoverflow.com/questions/tagged/docusaurus',
            // },
            // {
            //   label: 'Discord',
            //   href: 'https://discordapp.com/invite/docusaurus',
            // },
            {
              label: 'X',
              href: 'https://x.com/excalead',
            },
          ],
        },
        {
          title: 'More',
          items: [
            // {
            //   label: 'Blog',
            //   to: '/blog',
            // },
            {
              label: 'GitHub',
              href: 'https://github.com/excalead',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Excalead`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
