import { useEffect } from 'react';
import { SITE_NAME, SITE_URL, SITE_LOCALE } from '../seo/landingContent';

const DEFAULT_IMAGE = `${SITE_URL}/images/og-smartmeal.jpg`;

function upsertMeta(attribute, key, content) {
  if (!content) return;
  const selector = `meta[${attribute}="${key}"]`;
  const nodes = document.head.querySelectorAll(selector);
  nodes.forEach((node, index) => {
    if (index > 0) node.remove();
  });
  let node = nodes[0];
  if (!node) {
    node = document.createElement('meta');
    node.setAttribute(attribute, key);
    document.head.appendChild(node);
  }
  node.setAttribute('content', content);
}

function upsertLink(rel, href) {
  const nodes = document.head.querySelectorAll(`link[rel="${rel}"]`);
  nodes.forEach((node, index) => {
    if (index > 0) node.remove();
  });
  let node = nodes[0];
  if (!node) {
    node = document.createElement('link');
    node.setAttribute('rel', rel);
    document.head.appendChild(node);
  }
  node.setAttribute('href', href);
}

function upsertJsonLd(jsonLd) {
  if (!jsonLd) return;
  let node = document.getElementById('seo-jsonld');
  if (!node) {
    node = document.createElement('script');
    node.type = 'application/ld+json';
    node.id = 'seo-jsonld';
    document.head.appendChild(node);
  }
  node.textContent = JSON.stringify(jsonLd);
}

/**
 * Keeps the document metadata in sync with the current public route.
 * The same tags exist in index.html and in the generated per-route HTML,
 * so crawlers see correct values before any JavaScript runs.
 */
export default function useSEO({
  title,
  description,
  path = '/',
  image = DEFAULT_IMAGE,
  robots = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  type = 'website',
  jsonLd,
}) {
  const jsonLdKey = jsonLd ? JSON.stringify(jsonLd) : '';

  useEffect(() => {
    const canonical = `${SITE_URL}${path === '/' ? '/' : path}`;

    if (title) document.title = title;
    if (description) {
      upsertMeta('name', 'description', description);
      upsertMeta('property', 'og:description', description);
      upsertMeta('name', 'twitter:description', description);
    }

    upsertMeta('name', 'robots', robots);
    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:site_name', SITE_NAME);
    upsertMeta('property', 'og:locale', SITE_LOCALE);
    upsertMeta('property', 'og:url', canonical);
    upsertMeta('property', 'og:image', image);
    upsertMeta('property', 'og:image:alt', title || SITE_NAME);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:image', image);

    if (title) {
      upsertMeta('property', 'og:title', title);
      upsertMeta('name', 'twitter:title', title);
    }

    upsertLink('canonical', canonical);
    upsertJsonLd(
      jsonLdKey
        ? JSON.parse(jsonLdKey)
        : {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: title || SITE_NAME,
            description,
            url: canonical,
            inLanguage: 'vi-VN',
            isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: SITE_URL },
          }
    );
  }, [title, description, path, image, robots, type, jsonLdKey]);
}
