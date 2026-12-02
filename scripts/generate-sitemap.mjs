import { writeFile } from 'node:fs/promises';
import { affiliateRoutes, standardRoutes } from '../src/data/routes.js';

const site = 'https://xilofono-online.com';
const routes = process.env.PUBLIC_ENABLE_AFFILIATES === 'true'
  ? [...standardRoutes(), ...affiliateRoutes]
  : standardRoutes();
const urls = routes.map((route) => `  <url><loc>${site}${route}</loc></url>`).join('\n');
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

await writeFile('dist/sitemap.xml', sitemap);
