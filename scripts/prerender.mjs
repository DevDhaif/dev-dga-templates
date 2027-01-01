import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PAGES, render } from '../dist-ssr/entry-server.js';

const SITE_URL = 'https://dev-dga-templates.vercel.app';
const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DIST = join(ROOT, 'dist');

const escapeHtml = (text) =>
  text.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

function replaceOnce(html, search, value) {
  if (html.split(search).length !== 2) throw new Error(`Expected one ${search} in index.html`);
  return html.replace(search, () => value);
}

function head(page) {
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  const url = SITE_URL + page.path;
  const tags = [`<title>${title}</title>`, `<meta name="description" content="${description}" />`];
  if (page.noindex) return [...tags, '<meta name="robots" content="noindex" />'].join('\n    ');
  return [
    ...tags,
    `<link rel="canonical" href="${url}" />`,
    `<link rel="alternate" hreflang="ar" href="${SITE_URL}${page.alternates.ar}" />`,
    `<link rel="alternate" hreflang="en" href="${SITE_URL}${page.alternates.en}" />`,
    `<link rel="alternate" hreflang="x-default" href="${SITE_URL}${page.alternates.ar}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="dev-dga templates" />',
    `<meta property="og:locale" content="${page.locale}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:image" content="${SITE_URL}${page.image}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
  ].join('\n    ');
}

function document(template, page, body, path) {
  let html = replaceOnce(
    template,
    '<html lang="ar" dir="rtl">',
    `<html lang="${page.locale}" dir="${page.locale === 'ar' ? 'rtl' : 'ltr'}">`,
  );
  html = replaceOnce(html, '<title>dev-dga templates</title>', head(page));
  return replaceOnce(
    html,
    '<div id="root" class="min-h-dvh"></div>',
    `<div id="root" class="min-h-dvh"${path ? ` data-path="${path}"` : ''}>${body}</div>`,
  );
}

async function write(file, content) {
  const target = join(DIST, file);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, content);
}

const template = await readFile(join(DIST, 'index.html'), 'utf8');

for (const page of PAGES) {
  const body = await render(SITE_URL + page.path);
  await write(`${page.path.slice(1)}/index.html`, document(template, page, body, page.path));
  if (page.noindex && page.locale === 'ar') {
    await write('404.html', document(template, page, body));
  }
}

const urls = PAGES.filter((page) => !page.noindex).map(
  (page) => `  <url>
    <loc>${SITE_URL}${page.path}</loc>
    <xhtml:link rel="alternate" hreflang="ar" href="${SITE_URL}${page.alternates.ar}" />
    <xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}${page.alternates.en}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}${page.alternates.ar}" />
  </url>`,
);
await write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`,
);
await write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

await rm(join(ROOT, 'dist-ssr'), { recursive: true });
console.log(`Prerendered ${PAGES.length} pages, 404.html, robots.txt, and sitemap.xml`);
