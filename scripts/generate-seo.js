import { mkdir, writeFile } from 'node:fs/promises';

const baseUrl = 'https://hukang.catzz.work';
const publicDir = new URL('../public/', import.meta.url);

await mkdir(publicDir, { recursive: true });
await Promise.all([
  writeFile(new URL('robots.txt', publicDir), `User-agent: *\nAllow: /\n\nSitemap: ${baseUrl}/sitemap.xml\n`),
  writeFile(new URL('sitemap.xml', publicDir), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${baseUrl}/</loc>\n    <changefreq>monthly</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>\n`),
]);

console.log(`SEO files generated for ${baseUrl}`);
