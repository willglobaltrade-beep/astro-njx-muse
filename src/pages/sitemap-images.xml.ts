import { products, productURL, origin } from '../lib/fenvi';

const xmlEscape = (value: string) => value.replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;',
})[character]!);

export function GET() {
  // The ten localized product pages share the same image URL. List each image
  // once, alongside its English product landing page, independently of sitemap.xml.
  const urls = products.map(product => {
    const page = xmlEscape(new URL(productURL(product), origin).href);
    const image = xmlEscape(new URL(product.image, origin).href);
    return `  <url><loc>${page}</loc><image:image><image:loc>${image}</image:loc></image:image></url>`;
  });
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...urls,
    '</urlset>',
  ].join('\n');
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
