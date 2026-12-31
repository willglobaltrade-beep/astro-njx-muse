import {realMedia} from '../data/real-media';
import {showcaseMedia,collectionShowcase} from '../data/showcase-media';
import {heroSlides} from '../data/home-content';
import {marketGuides,marketGuideURL} from '../data/market-guides.mjs';
import {posts, blogURL} from '../data/blog.mjs';
import { products, productURL, origin, categories, categoryURL, categoryCover } from '../lib/fenvi';

const xmlEscape = (value: string) => value.replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;',
})[character]!);
const absolute = (value: string) => xmlEscape(new URL(value, origin).href);

export function GET() {
  // Retain original, high-resolution image URLs and English canonical landing pages.
  // Responsive derivatives are delivery assets, not separate image-indexing targets.
  const entry = (page: string, images: string[]) =>
    '  <url><loc>'+absolute(page)+'</loc>'+[...new Set(images)].map(image=>
      '<image:image><image:loc>'+absolute(image)+'</image:loc></image:image>'
    ).join('')+'</url>';
  const urls = [
    entry('/', [...heroSlides.map(s=>s.image), ...Object.values(collectionShowcase).map(m=>m.src), ...['shaded-garden-castle','sunset-balloon-party','tropical-blue-water-slide','white-double-slide-front','white-slide-modern-garden','garden-celebration','white-double-slide-mesh'].map(k=>showcaseMedia[k].src)]),
    entry('/about/', [realMedia['factory-01'].src, ...['white-combo-sunny-lawn','colorful-combo-garden','white-slide-modern-garden'].map(k=>showcaseMedia[k].src), ...Object.values(realMedia).filter(m=>['factory','production-detail','warehouse','packing'].includes(m.group)).map(m=>m.src)]),
    entry('/gallery/', [...Object.values(showcaseMedia).map(m=>m.src),...Object.values(realMedia).filter(m=>m.group!=='reviews').map(m=>m.src)]),
    ...categories.flatMap(category => {
      const cover=categoryCover(category.slug);
      return cover ? [entry(categoryURL(category.slug), [cover.image,...(collectionShowcase[category.slug]?[collectionShowcase[category.slug].src]:[])])] : [];
    }),
    ...products.map(product => entry(productURL(product), [product.image])),
    entry('/blog/', [...posts.map(post => post.image),...marketGuides.map(guide=>guide.image)]),
    ...marketGuides.map(guide=>entry(marketGuideURL(guide),[guide.image,...guide.sections.flatMap(section=>section.photo&&realMedia[section.photo.id]?[realMedia[section.photo.id].src]:[])])),
    ...posts.map(post => entry(blogURL(post), [
      post.image,
      ...post.sections.flatMap(section => (section.photos ?? []).flatMap(id => realMedia[id] ? [realMedia[id].src] : [])),
    ])),
  ];
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...urls,
    '</urlset>',
  ].join('\n');
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
