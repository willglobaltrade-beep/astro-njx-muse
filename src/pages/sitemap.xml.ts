import {products,productURL,origin,categories,categoryURL} from '../lib/fenvi';
import {marketGuides,marketGuideURL} from '../data/market-guides.mjs';
import {posts,blogURL} from '../data/blog.mjs';
export function GET(){
  const urls=['/','/about/','/gallery/','/catalog/','/quote/','/privacy/','/terms/',...categories.map(c=>categoryURL(c.slug)),...products.map(productURL),'/blog/',...posts.map(blogURL),...marketGuides.map(marketGuideURL)];
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(url=>'<url><loc>'+origin+url+'</loc></url>').join('')+'</urlset>',{headers:{'Content-Type':'application/xml; charset=utf-8'}});
}
