import fs from 'node:fs';
import path from 'node:path';
import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

interface SiteBranding {
  title: string;
  tagline: string;
  navbarTitle: string;
  logoUrl: string;
  footerCopyright: string;
  primaryColor?: string;
  defaultColorMode?: 'light' | 'dark';
  announcementEnabled?: boolean;
  announcementText?: string;
  announcementBg?: string;
  announcementTextColor?: string;
}

const defaultBranding: SiteBranding = {
  title: 'Docs Hub',
  tagline: 'Self-hosted documentation portal powered by Docusaurus & SQLite CMS',
  navbarTitle: 'Docs Hub',
  logoUrl: 'img/logo.svg',
  footerCopyright: `Copyright © ${new Date().getFullYear()} Docs Hub. Built with Docusaurus CMS.`,
  defaultColorMode: 'light',
  announcementEnabled: false,
  announcementText: '',
  announcementBg: '#2e8555',
  announcementTextColor: '#ffffff',
};

let branding: SiteBranding = defaultBranding;
try {
  const brandingPath = path.join(__dirname, 'site-branding.json');
  if (fs.existsSync(brandingPath)) {
    const parsed = JSON.parse(fs.readFileSync(brandingPath, 'utf-8')) as Partial<SiteBranding>;
    branding = {
      title: parsed.title?.trim() || defaultBranding.title,
      tagline: parsed.tagline?.trim() || defaultBranding.tagline,
      navbarTitle: parsed.navbarTitle?.trim() || parsed.title?.trim() || defaultBranding.navbarTitle,
      logoUrl: parsed.logoUrl?.trim() || defaultBranding.logoUrl,
      footerCopyright: parsed.footerCopyright?.trim() || defaultBranding.footerCopyright,
      primaryColor: parsed.primaryColor?.trim(),
      defaultColorMode: parsed.defaultColorMode === 'dark' ? 'dark' : 'light',
      announcementEnabled: Boolean(parsed.announcementEnabled),
      announcementText: parsed.announcementText?.trim() || '',
      announcementBg: parsed.announcementBg?.trim() || '#2e8555',
      announcementTextColor: parsed.announcementTextColor?.trim() || '#ffffff',
    };
  }
} catch {
  branding = defaultBranding;
}

const config: Config = {
  title: branding.title,
  tagline: branding.tagline,
  favicon: 'img/favicon.ico',

  future: {
    v4: false,
    faster: false,
  },

  url: process.env.SITE_URL || 'https://docs.example.com',
  baseUrl: '/',

  organizationName: 'docs-hub',
  projectName: 'docusaurus-cms',

  onBrokenLinks: 'warn',

  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownImages: 'warn',
    },
  },

  themes: ['@docusaurus/theme-mermaid'],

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
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    ...(branding.announcementEnabled && branding.announcementText
      ? {
          announcementBar: {
            id: 'cms_announcement',
            content: branding.announcementText,
            backgroundColor: branding.announcementBg || '#2e8555',
            textColor: branding.announcementTextColor || '#ffffff',
            isCloseable: true,
          },
        }
      : {}),
    colorMode: {
      defaultMode: branding.defaultColorMode || 'light',
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: branding.navbarTitle,
      logo: {
        alt: `${branding.navbarTitle} Logo`,
        src: branding.logoUrl,
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Documentation',
        },
        {
          href: 'pathname:///admin/',
          label: 'CMS Admin',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Documentation',
          items: [
            {
              label: 'Welcome',
              to: '/docs/intro',
            },
            {
              label: 'Getting Started',
              to: '/docs/getting-started/quick-start',
            },
          ],
        },
        {
          title: 'Resources',
          items: [
            {
              label: 'CMS Admin',
              href: 'pathname:///admin/',
            },
            {
              label: 'RSS Feed',
              href: 'pathname:///rss.xml',
            },
            {
              label: 'JSON Feed',
              href: 'pathname:///api/public/feed.json',
            },
          ],
        },
      ],
      copyright: branding.footerCopyright,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
