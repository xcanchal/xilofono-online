import { access, readFile } from 'node:fs/promises';

import { affiliateConfig } from '../affiliate-config.js';
import { localizedRoutePairs } from '../localized-routes.js';

function routeToFile(route) {
  return route === '/' ? 'index.html' : `${route.slice(1)}index.html`;
}

const pages = [...new Set([
  ...localizedRoutePairs.flatMap(({ es, en }) => [routeToFile(es), routeToFile(en)]),
  'mejores-xilofonos-para-ninos/index.html',
  'aviso-afiliados/index.html'
])];
const assets = [
  'CNAME',
  'robots.txt',
  'favicon.svg',
  'favicon.ico',
  'apple-touch-icon.png',
  'canciones-faciles-para-xilofono.pdf',
  'song-player.js',
  'sitemap.xml'
];

await Promise.all([...pages, ...assets].map((file) => access(`dist/${file}`)));

const [homepage, englishHomepage, guide, disclosure, sitemap] = await Promise.all([
  readFile('dist/index.html', 'utf8'),
  readFile('dist/en/index.html', 'utf8'),
  readFile('dist/mejores-xilofonos-para-ninos/index.html', 'utf8'),
  readFile('dist/aviso-afiliados/index.html', 'utf8'),
  readFile('dist/sitemap.xml', 'utf8')
]);

for (const [name, html] of [
  ['homepage', homepage],
  ['English homepage', englishHomepage],
  ['buying guide', guide],
  ['affiliate disclosure', disclosure]
]) {
  if ((html.match(/<html/g) || []).length !== 1 || (html.match(/<body/g) || []).length !== 1) {
    throw new Error(`Generated ${name} must contain exactly one HTML document`);
  }
}

for (const page of [
  {
    name: 'buying guide',
    html: guide,
    canonical: 'https://xilofono-online.com/mejores-xilofonos-para-ninos/'
  },
  {
    name: 'affiliate disclosure',
    html: disclosure,
    canonical: 'https://xilofono-online.com/aviso-afiliados/'
  }
]) {
  if (!page.html.includes(`<link rel="canonical" href="${page.canonical}">`)) {
    throw new Error(`Generated ${page.name} is missing its canonical URL`);
  }
  if (page.html.includes('hreflang=')) {
    throw new Error(`Spanish-only ${page.name} must not advertise a nonexistent translation`);
  }
}

if (!englishHomepage.includes('<h1>Play an <em>online xylophone</em>, free in your browser</h1>')) {
  throw new Error('English homepage must target “online xylophone” in its H1');
}

if (!sitemap.includes('<loc>https://xilofono-online.com/en/</loc>')) {
  throw new Error('Sitemap must include the English homepage');
}

for (const pair of localizedRoutePairs) {
  const [spanishHtml, englishHtml] = await Promise.all([
    readFile(`dist/${routeToFile(pair.es)}`, 'utf8'),
    readFile(`dist/${routeToFile(pair.en)}`, 'utf8')
  ]);

  for (const localizedPage of [
    { locale: 'es', route: pair.es, html: spanishHtml },
    { locale: 'en', route: pair.en, html: englishHtml }
  ]) {
    const canonical = `https://xilofono-online.com${localizedPage.route}`;
    const signals = [
      `<html lang="${localizedPage.locale}">`,
      `<link rel="canonical" href="${canonical}">`,
      `<link rel="alternate" hreflang="es" href="https://xilofono-online.com${pair.es}">`,
      `<link rel="alternate" hreflang="en" href="https://xilofono-online.com${pair.en}">`,
      `<link rel="alternate" hreflang="x-default" href="https://xilofono-online.com${pair.es}">`
    ];
    for (const signal of signals) {
      if (!localizedPage.html.includes(signal)) {
        throw new Error(`${localizedPage.route} is missing localized SEO signal: ${signal}`);
      }
    }

    const ids = [...localizedPage.html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
    const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);
    if (duplicateIds.length > 0) {
      throw new Error(`${localizedPage.route} contains duplicate element IDs: ${[...new Set(duplicateIds)].join(', ')}`);
    }

    if (!sitemap.includes(`<loc>${canonical}</loc>`)) {
      throw new Error(`Sitemap must include ${canonical}`);
    }
  }
}

const hasAffiliateEvents = /data-umami-event="affiliate_(guide_opened|link_clicked)"/.test(`${homepage}${guide}`);
const affiliatePagesInSitemap = /mejores-xilofonos-para-ninos|aviso-afiliados/.test(sitemap);

if (affiliateConfig.enabled) {
  if (!hasAffiliateEvents || !affiliatePagesInSitemap) {
    throw new Error('Enabled build must include affiliate HTML and sitemap routes');
  }
} else if (hasAffiliateEvents || affiliatePagesInSitemap) {
  throw new Error('Disabled build must not include affiliate HTML or sitemap routes');
}

console.log(`Astro build verification passed (${affiliateConfig.enabled ? 'affiliates enabled' : 'affiliates disabled'}).`);
