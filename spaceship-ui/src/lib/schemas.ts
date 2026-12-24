import { SITE } from '@/config';

const LOGO_URL = new URL(SITE.ogImage, SITE.website).toString();
/** One id for the author, so every page's Person and author nodes describe the same person. */
const AUTHOR = {
  '@type': 'Person',
  '@id': `${SITE.website}/#person`,
  name: SITE.author,
  url: `${SITE.website}/about/`,
};

/** Google reads the site name from this node, so every page describes the same site root. */
export function getWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.author,
    alternateName: [SITE.seoTitle, SITE.title],
    description: SITE.desc,
    url: `${SITE.website}/`,
    author: AUTHOR,
    inLanguage: ['ko', 'en'],
  };
}

export function getBlogPostingSchema(data: {
  title: string;
  description: string;
  pubDate: Date;
  updatedDate?: Date;
  url: string;
  lang?: string;
  image?: string;
  tags?: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: data.title,
    description: data.description,
    datePublished: data.pubDate.toISOString(),
    dateModified: (data.updatedDate ?? data.pubDate).toISOString(),
    author: AUTHOR,
    publisher: {
      '@type': 'Organization',
      name: SITE.author,
      logo: {
        '@type': 'ImageObject',
        url: LOGO_URL,
      },
    },
    url: data.url,
    mainEntityOfPage: data.url,
    image: data.image,
    keywords: data.tags?.join(', '),
    inLanguage: data.lang || SITE.lang,
  };
}

export function getPersonSchema() {
  return {
    '@context': 'https://schema.org',
    ...AUTHOR,
    sameAs: Object.values(SITE.social),
  };
}

export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.author,
    alternateName: SITE.title,
    url: SITE.website,
    logo: {
      '@type': 'ImageObject',
      url: LOGO_URL,
    },
    sameAs: Object.values(SITE.social),
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: SITE.organization.contactType,
      url: SITE.organization.contactUrl,
      availableLanguage: ['ko', 'en'],
    },
    address: {
      '@type': 'PostalAddress',
      addressCountry: SITE.organization.addressCountry,
    },
  };
}
