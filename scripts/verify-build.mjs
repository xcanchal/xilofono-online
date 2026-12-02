import { access, readFile } from 'node:fs/promises';

import { affiliateConfig } from '../affiliate-config.js';
import { affiliateRoutes, standardRoutes } from '../src/data/routes.js';
import { songs } from '../src/data/songs.js';

function distFile(route) {
  return route === '/' ? 'dist/index.html' : `dist${route}index.html`;
}

const pages = [...standardRoutes(), ...affiliateRoutes].map(distFile);
const assets = [
  'CNAME',
  'ads.txt',
  'robots.txt',
  'favicon.svg',
  'favicon.ico',
  'apple-touch-icon.png',
  'canciones-faciles-para-xilofono.pdf',
  'seo-pages.css',
  'xylophone.js',
  'sitemap.xml'
];

await Promise.all([...pages, ...assets].map((file) => access(file.startsWith('dist/') ? file : `dist/${file}`)));

const [homepage, guide, sitemap, songsIndex] = await Promise.all([
  readFile('dist/index.html', 'utf8'),
  readFile('dist/mejores-xilofonos-para-ninos/index.html', 'utf8'),
  readFile('dist/sitemap.xml', 'utf8'),
  readFile('dist/canciones-para-xilofono/index.html', 'utf8')
]);

for (const [name, html] of [['homepage', homepage], ['buying guide', guide], ['songs index', songsIndex]]) {
  if ((html.match(/<html/g) || []).length !== 1 || (html.match(/<body/g) || []).length !== 1) {
    throw new Error(`Generated ${name} must contain exactly one HTML document`);
  }
}

if (!homepage.includes('src="/xylophone.js"') || !homepage.includes('id="home-songs"') || !homepage.includes('id="bars"')) {
  throw new Error('Homepage must keep the shared xylophone');
}
if (!/Xilófono online/.test(homepage) || !/xilófono virtual/.test(homepage) || !/tocar/.test(homepage)) {
  throw new Error('Homepage title and copy must include the target phrases');
}
if (!homepage.includes('hreflang="es"') || !homepage.includes('hreflang="x-default"') || !homepage.includes('lang="es"')) {
  throw new Error('Homepage must declare Spanish and hreflang without country copies');
}

const faqHtml = homepage.match(/<section class="faq" id="faq">([\s\S]*?)<\/section>/)?.[1];
const faqPairs = [...faqHtml.matchAll(/<summary>(.*?)<\/summary>\s*<p>([\s\S]*?)<\/p>/g)].map((match) => ({
  question: match[1].trim(),
  answer: match[2].replace(/<[^>]+>/g, '').trim()
}));
const schema = JSON.parse(homepage.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
const faqSchema = schema['@graph'].find((node) => node['@type'] === 'FAQPage');
if (!faqSchema || faqSchema.mainEntity.length !== faqPairs.length) {
  throw new Error('FAQPage structured data must match the visible questions');
}
faqPairs.forEach((pair, index) => {
  const entity = faqSchema.mainEntity[index];
  if (entity.name !== pair.question || entity.acceptedAnswer.text !== pair.answer) {
    throw new Error(`FAQ structured data differs at “${pair.question}”`);
  }
});

for (const route of standardRoutes()) {
  const loc = `https://xilofono-online.com${route}`;
  if (!sitemap.includes(`<loc>${loc}</loc>`)) throw new Error(`Sitemap missing ${loc}`);
  const html = await readFile(distFile(route), 'utf8');
  if ((html.match(/<h1[\s>]/g) || []).length !== 1) throw new Error(`${route} must have exactly one H1`);
  if (!html.includes(`rel="canonical" href="${loc}"`)) throw new Error(`${route} canonical mismatch`);
  if (!html.includes(`hreflang="es" href="${loc}"`) || !html.includes(`hreflang="x-default" href="${loc}"`)) {
    throw new Error(`${route} hreflang mismatch`);
  }
  if (html.includes('noindex')) throw new Error(`${route} must stay indexable`);
}

for (const song of songs) {
  const html = await readFile(`dist/${song.slug}/index.html`, 'utf8');
  if (!html.includes('id="bars"') || !html.includes('id="playSong"') || !html.includes('src="/xylophone.js"')) {
    throw new Error(`${song.slug} must include the playable xylophone`);
  }
  const events = JSON.parse(html.match(/data-events="([^"]*)"/)[1].replaceAll('&quot;', '"').replaceAll('&#39;', "'"));
  if (!events.length || events.some((event) => event.n && !['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si', "Do'"].includes(event.n))) {
    throw new Error(`${song.slug} has an invalid embedded melody`);
  }
  const linkedGuide = (html.match(/href="\/mejores-xilofonos-para-ninos\/"/g) || []).length;
  if (linkedGuide < 1) throw new Error(`${song.slug} should link to the buying guide`);
  if (!html.includes('guía para elegir un xilófono o metalófono')) {
    throw new Error(`${song.slug} should explain the link to the buying guide`);
  }
  JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
}

JSON.parse(songsIndex.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
if ((songsIndex.match(/href="\/[a-z0-9-]+-xilofono\/"/g) || []).length < songs.length) {
  throw new Error('Songs index must link to every song page');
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
