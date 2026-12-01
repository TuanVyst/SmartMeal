import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  AUTH_FALLBACK_HTML,
  AUTH_PAGE_META,
  LANDING_DESCRIPTION,
  LANDING_HTML,
  LANDING_JSON_LD,
  LANDING_TITLE,
  OG_IMAGE,
  SITE_NAME,
  SITE_URL,
} from '../src/seo/landingContent.js';

const rootDir = join(dirname(fileURLToPath(import.meta.url)), '..');
const distDir = join(rootDir, 'dist');
const indexPath = join(distDir, 'index.html');

const escapeHtml = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');

const escapeAttr = (value) =>
  escapeHtml(value).replaceAll('"', '&quot;');

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function setMeta(html, attribute, key, content) {
  const regex = new RegExp(
    `<meta\\s+${attribute}="${escapeRegExp(key)}"[^>]*>`,
    'i'
  );
  const tag = `<meta ${attribute}="${key}" content="${escapeAttr(content)}" />`;
  if (regex.test(html)) return html.replace(regex, tag);
  return html.replace('</head>', `  ${tag}\n  </head>`);
}

function setLink(html, rel, href) {
  const regex = new RegExp(`<link\\s+rel="${escapeRegExp(rel)}"[^>]*>`, 'i');
  const tag = `<link rel="${rel}" href="${escapeAttr(href)}" />`;
  if (regex.test(html)) return html.replace(regex, tag);
  return html.replace('</head>', `  ${tag}\n  </head>`);
}

function setJsonLd(html, data) {
  const json = JSON.stringify(data);
  const regex =
    /<script\s+type="application\/ld\+json"\s+id="seo-jsonld">[\s\S]*?<\/script>/i;
  if (!regex.test(html)) {
    return html.replace(
      '</head>',
      `  <script type="application/ld+json" id="seo-jsonld">${json}</script>\n  </head>`
    );
  }
  return html.replace(
    regex,
    `<script type="application/ld+json" id="seo-jsonld">${json}</script>`
  );
}

function setRootContent(html, content) {
  const regex = /<div id="root">\s*<\/div>/;
  if (!regex.test(html)) {
    throw new Error('Could not find <div id="root"></div> in dist/index.html');
  }
  return html.replace(regex, `<div id="root">${content}</div>`);
}

function withPageMeta(html, meta) {
  const canonical = `${SITE_URL}${meta.path === '/' ? '/' : meta.path}`;
  let out = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(meta.title)}</title>`
  );

  out = setMeta(out, 'name', 'description', meta.description);
  out = setMeta(out, 'name', 'robots', meta.robots);
  out = setLink(out, 'canonical', canonical);
  out = setMeta(out, 'property', 'og:type', 'website');
  out = setMeta(out, 'property', 'og:site_name', SITE_NAME);
  out = setMeta(out, 'property', 'og:locale', 'vi_VN');
  out = setMeta(out, 'property', 'og:title', meta.title);
  out = setMeta(out, 'property', 'og:description', meta.description);
  out = setMeta(out, 'property', 'og:url', canonical);
  out = setMeta(out, 'property', 'og:image', OG_IMAGE);
  out = setMeta(out, 'property', 'og:image:alt', meta.title);
  out = setMeta(out, 'name', 'twitter:card', 'summary_large_image');
  out = setMeta(out, 'name', 'twitter:title', meta.title);
  out = setMeta(out, 'name', 'twitter:description', meta.description);
  out = setMeta(out, 'name', 'twitter:image', OG_IMAGE);
  out = setJsonLd(out, meta.jsonLd);
  return { html: out, canonical };
}

function writeRoute(routePath, html) {
  const normalized = routePath === '/' ? '' : routePath;
  const dir = join(distDir, normalized);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), html);
}

const baseHtml = readFileSync(indexPath, 'utf8');

// 1. Home page: real content in the initial HTML response.
const home = withPageMeta(baseHtml, {
  path: '/',
  title: LANDING_TITLE,
  description: LANDING_DESCRIPTION,
  robots:
    'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  jsonLd: LANDING_JSON_LD,
});
writeFileSync(indexPath, setRootContent(home.html, LANDING_HTML));

// 2. Public auth routes: unique metadata + a readable static shell.
const authRoutes = [
  ['login', AUTH_PAGE_META.login],
  ['register', AUTH_PAGE_META.register],
  ['forgot', AUTH_PAGE_META.forgot],
];

for (const [key, meta] of authRoutes) {
  const fallback = AUTH_FALLBACK_HTML[key];
  if (!fallback) {
    throw new Error(`Missing AUTH_FALLBACK_HTML entry for "${key}"`);
  }
  const page = withPageMeta(baseHtml, {
    ...meta,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: meta.title,
      description: meta.description,
      url: `${SITE_URL}${meta.path}`,
      inLanguage: 'vi-VN',
      isPartOf: {
        '@type': 'WebSite',
        name: SITE_NAME,
        url: SITE_URL,
      },
    },
  });
  writeRoute(meta.path, setRootContent(page.html, fallback));
}

const generated = ['/', ...authRoutes.map(([, meta]) => meta.path)];
console.log(`[seo] Generated static SEO shells for: ${generated.join(', ')}`);
