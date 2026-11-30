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
  customCss?: string;
  analyticsScriptUrl?: string;
  analyticsDomain?: string;
  locales?: string[];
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
  locales: ['en'],
};

let branding: SiteBranding = defaultBranding;
try {
  const brandingPath = path.join(__dirname, 'site-branding.json');
  if (fs.existsSync(brandingPath)) {
    const parsed = JSON.parse(fs.readFileSync(brandingPath, 'utf-8')) as Partial<SiteBranding>;
    const parsedLocales = Array.isArray(parsed.locales)
      ? parsed.locales.map((l) => String(l).trim()).filter(Boolean)
      : ['en'];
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
      analyticsScriptUrl: parsed.analyticsScriptUrl?.trim() || '',
      analyticsDomain: parsed.analyticsDomain?.trim() || '',
      locales: parsedLocales.includes('en') ? parsedLocales : ['en', ...parsedLocales],
    };
  }
} catch {
  branding = defaultBranding;
}

function buildAnalyticsScripts(
  rawScript?: string,
  rawDomainOrId?: string,
): Array<string | Record<string, string | boolean>> {
  const input = (rawScript || '').trim();
  if (!input) return [];

  // Support pasting a full <script ...></script> snippet (Umami, Plausible, etc.)
  if (input.startsWith('<script')) {
    const srcMatch = input.match(/\bsrc\s*=\s*["']([^"']+)["']/i);
    if (!srcMatch?.[1]) return [];
    const attrs: Record<string, string | boolean> = {
      src: srcMatch[1].trim(),
      defer: /\bdefer\b/i.test(input) || !/\basync\b/i.test(input),
    };
    if (/\basync\b/i.test(input)) attrs.async = true;
    const dataRe = /\b(data-[a-z0-9-]+)\s*=\s*["']([^"']+)["']/gi;
    let m: RegExpExecArray | null;
    while ((m = dataRe.exec(input)) !== null) {
      attrs[m[1].toLowerCase()] = m[2];
    }
    return [attrs];
  }

  // Otherwise treat as a plain script URL + optional Umami UUID or Plausible domain
  const attrs: Record<string, string | boolean> = {
    src: input,
    defer: true,
  };
  const extra = (rawDomainOrId || '').trim();
  if (extra) {
    const isUuid =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(extra);
    if (isUuid) {
      attrs['data-website-id'] = extra;
    } else {
      attrs['data-domain'] = extra;
    }
  }
  return [attrs];
}

const analyticsScripts = buildAnalyticsScripts(
  branding.analyticsScriptUrl,
  branding.analyticsDomain,
);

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

  ...(analyticsScripts.length > 0 ? {scripts: analyticsScripts} : {}),

  i18n: {
    defaultLocale: 'en',
    locales: branding.locales && branding.locales.length > 0 ? branding.locales : ['en'],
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
        ...(branding.locales && branding.locales.length > 1
          ? [
              {
                type: 'localeDropdown' as const,
                position: 'right' as const,
              },
            ]
          : []),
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
