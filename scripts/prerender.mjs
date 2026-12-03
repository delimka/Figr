// Writes a static HTML file for every localised page, plus sitemap.xml, robots.txt and 404.html.
// Runs after `vite build` (client) and `vite build --ssr` (server bundle in dist-server/).
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const serverEntry = path.join(root, 'dist-server', 'entry-server.js');

const { ready, render, prerenderUrls, getPageMeta } = await import(pathToFileURL(serverEntry).href);
await ready();
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

if (!template.includes('<!--app-head-->') || !template.includes('<!--app-html-->')) {
  throw new Error('dist/index.html is missing the <!--app-head--> / <!--app-html--> placeholders.');
}

function page({ head, html = '', lang = 'et' }) {
  return template
    .replace('<html lang="et">', `<html lang="${lang}">`)
    .replace('<!--app-head-->', head)
    .replace('<!--app-html-->', html);
}

// Firebase Hosting serves /et/products from et/products.html when cleanUrls is enabled.
const written = [];
for (const url of prerenderUrls()) {
  const { html, head, htmlLang } = render(url);
  const file = path.join(dist, `${url.replace(/^\//, '')}.html`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, page({ head, html, lang: htmlLang }));
  written.push(url);
}

// The bare shell: "/" redirects to the visitor's language, 404.html renders the localised error page.
const homeMeta = getPageMeta('/et');
const shellHead = (noindex) =>
  [
    `<title>${homeMeta.title}</title>`,
    `<meta name="description" content="${homeMeta.description.replace(/"/g, '&quot;')}" />`,
    noindex ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${homeMeta.canonical}" />`,
    ...(noindex
      ? []
      : homeMeta.alternates.map((alt) => `<link rel="alternate" hreflang="${alt.hreflang}" href="${alt.href}" />`)),
  ].join('\n    ');
fs.writeFileSync(path.join(dist, 'index.html'), page({ head: shellHead(false) }));
fs.writeFileSync(path.join(dist, '404.html'), page({ head: shellHead(true) }));

// Sitemap with hreflang alternates for every page.
const origin = homeMeta.canonical.replace(/\/et$/, '');
const today = new Date().toISOString().slice(0, 10);
const entries = written.map((url) => {
  const meta = getPageMeta(url);
  const alternates = meta.alternates
    .map((alt) => `    <xhtml:link rel="alternate" hreflang="${alt.hreflang}" href="${alt.href}"/>`)
    .join('\n');
  return `  <url>\n    <loc>${meta.canonical}</loc>\n    <lastmod>${today}</lastmod>\n${alternates}\n  </url>`;
});
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`,
);
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);

fs.rmSync(path.join(root, 'dist-server'), { recursive: true, force: true });
console.log(`Prerendered ${written.length} pages, sitemap.xml, robots.txt and 404.html.`);
