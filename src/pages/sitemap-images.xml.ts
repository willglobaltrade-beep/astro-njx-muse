import {realMedia} from '../data/real-media';
import { products, productURL, origin, categories, categoryURL, categoryCover, marketing } from '../lib/fenvi';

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
    entry('/', [marketing.wedding, marketing.party, marketing.commercial]),
    entry('/about/', [realMedia['factory-01'].src, ...Object.values(realMedia).filter(m=>['factory','production-detail','warehouse','packing'].includes(m.group)).map(m=>m.src)]),
    entry('/gallery/', Object.values(realMedia).filter(m=>m.group!=='reviews').map(m=>m.src)),
    ...categories.flatMap(category => {
      const cover=categoryCover(category.slug);
      return cover ? [entry(categoryURL(category.slug), [cover.image])] : [];
    }),
    ...products.map(product => entry(productURL(product), [product.image])),
  ];
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...urls,
    '</urlset>',
  ].join('\n');
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
