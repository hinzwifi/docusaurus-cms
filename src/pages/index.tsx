import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import siteBranding from '@site/site-branding.json';

import styles from './index.module.css';

interface FeatureCard {
  title: string;
  description: string;
}

const brandingData = siteBranding as {
  heroPrimaryBtnLabel?: string;
  heroPrimaryBtnTo?: string;
  heroSecondaryBtnLabel?: string;
  heroSecondaryBtnTo?: string;
  featureCards?: FeatureCard[];
};

const DEFAULT_CARDS: FeatureCard[] = [
  {
    title: '1. Visual Tiptap Editor',
    description:
      'Write guides with slash commands, tables, callouts, Mermaid diagrams, drag-and-drop WebP image uploads, and revision history.',
  },
  {
    title: '2. Role-Based Governance',
    description:
      'Argon2id auth with optional 2FA, Admin/Moderator/Contributor approval workflows, scheduled publishing, and full audit logging.',
  },
  {
    title: '3. Self-Hosted & Docker-Ready',
    description:
      'Single SQLite database with FTS5 instant search, threaded reader comments, Apprise alerts, S3/R2/local storage, and one-click backups.',
  },
];

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  const primaryLabel = brandingData.heroPrimaryBtnLabel || 'Read the Docs';
  const primaryTo = brandingData.heroPrimaryBtnTo || '/docs/intro';
  const secondaryLabel = brandingData.heroSecondaryBtnLabel || 'Open CMS Admin';
  const secondaryTo = brandingData.heroSecondaryBtnTo || 'pathname:///admin/';

  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons} style={{gap: '1rem'}}>
          <Link className="button button--secondary button--lg" to={primaryTo}>
            {primaryLabel}
          </Link>
          <Link
            className="button button--outline button--secondary button--lg"
            to={secondaryTo}>
            {secondaryLabel}
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  const cards =
    Array.isArray(brandingData.featureCards) && brandingData.featureCards.length > 0
      ? brandingData.featureCards
      : DEFAULT_CARDS;

  return (
    <Layout title={siteConfig.title} description={siteConfig.tagline}>
      <HomepageHeader />
      <main className="container margin-vert--xl">
        <div className="row">
          {cards.map((card, idx) => (
            <div key={idx} className="col col--4">
              <Heading as="h3">{card.title}</Heading>
              <p>{card.description}</p>
            </div>
          ))}
        </div>
      </main>
    </Layout>
  );
}
