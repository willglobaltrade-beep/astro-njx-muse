import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {locales,localPath} from './locale.mjs';
import {writeIndexNowManifest} from '../indexnow-manifest.mjs';
import {marketGuides,marketGuideURL,marketGuideCollections} from '../../src/data/market-guides.mjs';
import {createResponsiveImages} from '../responsive-images.mjs';

const origin='https://fenvi.fun';
const dictionaryFiles=['ui.txt','home.txt','about.txt','faq.txt','products.txt','product-detail.txt','collections.txt','quote.txt','gallery.txt'];
const decode=s=>s.replace(/&(?:amp|lt|gt|quot|apos|#39|#x27|nbsp|#\d+|#x[0-9a-f]+);/gi,m=>{
  const name=m.slice(1,-1).toLowerCase();
  if(name.startsWith('#')) return String.fromCodePoint(name.startsWith('#x')?parseInt(name.slice(2),16):Number(name.slice(1)));
  return ({amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' '})[name]??m;
});
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[m]);
const clean=s=>s.replace(/[\u200b\ufeff]/g,'');
const norm=s=>clean(decode(s)).trim().replace(/\s+/g,' ');
function localizeSize(value,dict){
 return value.replace(/\((listed size|height|diameter|size options)\)/g,(_,key)=>'('+ (dict.get(key)||key)+')')
   .replace(/\b(Castle|bubble):/g,(_,key)=>(dict.get(key)||key)+':');
}
export async function loadDictionaries(){
 const dicts=locales.map(()=>new Map());
 for(const filename of dictionaryFiles){
   const rows=(await fs.readFile(new URL(filename,import.meta.url),'utf8')).trim().split(/\r?\n/);
   for (const row of rows){
     if(!row.trim()||row.startsWith('#'))continue;
     const cols=row.split('|');
     if(cols.length!==locales.length || cols.some(x=>!x.trim())) throw new Error('Invalid translation row in '+filename+': '+cols[0]);
     cols.forEach((s,i)=>dicts[i].set(cols[0].trim(),s.trim()));
   }
 }
 return dicts;
}
const baseTypes=[
 'Inflatable Bounce House Combo','Inflatable Bounce House','Wedding Bounce House','Inflatable Water Slide','Inflatable Obstacle Course','Inflatable Bubble House'
];
function productName(source,dict){
 if(dict.has(source))return dict.get(source);
 const base=baseTypes.find(b=>source.includes(b));
 if(!base)return source;
 const [prefix,rest]=source.split(base);
 const theme=prefix.trim(), feature=rest.trim().replace(/^with /,'');
 if(theme&&!dict.has(theme))return source;
 const features=feature?feature.split(' and '):[];
 if(features.some(f=>!dict.has(f)))return source;
 return [dict.get(base),theme?dict.get(theme):'',...features.map(f=>dict.get(f))].filter(Boolean).join(' · ');
}
const countTemplates=['Explore {n} inflatable designs.','Entdecken Sie {n} aufblasbare Designs.','Découvrez {n} modèles gonflables.','Scopri {n} modelli gonfiabili.','Explora {n} diseños hinchables.','Explore {n} modelos insufláveis.','Ontdek {n} opblaasontwerpen.','Poznaj {n} dmuchanych projektów.','استكشف {n} تصميمًا قابلًا للنفخ.','探索 {n} 款充气产品。'];
const fallbackNote=['','Einige ergänzende Inhalte sind derzeit auf Englisch verfügbar.','Certains contenus complémentaires restent disponibles en anglais.','Alcuni contenuti aggiuntivi sono ancora disponibili in inglese.','Algunos contenidos adicionales todavía están disponibles en inglés.','Alguns conteúdos complementares ainda estão disponíveis em inglês.','Aanvullende inhoud is deels nog in het Engels beschikbaar.','Niektóre dodatkowe treści są nadal dostępne w języku angielskim.','بعض المحتويات الإضافية متاحة حاليًا باللغة الإنجليزية.','部分补充内容暂以英文显示。'];
const titleMap={
 'Inflatable Product Catalog':'Inflatable Product Catalog',
 'About FENVI Inflatables':'About FENVI Inflatables',
 'Privacy Notice':'Privacy Notice',
 'Sales Information':'Sales Information'
};
const sitemapPaths=new Set();
const englishBlogPaths=new Set();
const isEnglishBlogPage=p=>p==='/blog/'||/^\/blog\/[a-z0-9-]+\/$/.test(p);
const isPage=p=>p==='/'||['/about/','/gallery/','/catalog/','/privacy/','/terms/','/catalog-preview/','/quote/'].includes(p)||/^\/(?:products|collections)\/[^/]+\/$/.test(p);
function splitHref(href){
 const m=href.match(/^(\/[^?#]*)(.*)$/);if(!m)return null;
 const p=m[1].endsWith('/')?m[1]:m[1]+'/';return isPage(p)?[p,m[2]]:null;
}
function localizedHref(href,lang){const v=splitHref(href);return v?localPath(v[0],lang)+v[1]:href}
function translation(value,dict,i,names){
 const key=norm(value);if(!key)return value;
 if(dict.has(key))return dict.get(key);
 if(names.has(key))return names.get(key);
 const title=key.match(/^(.+?) \| (.+)$/);
 if(title){
   if(names.has(title[1]))return names.get(title[1])+' | '+title[2];
   if(titleMap[title[1]])return dict.get(titleMap[title[1]])+' | FENVI Inflatables';
   if(dict.has(title[1]))return dict.get(title[1])+' | '+title[2];
 }
 const number=key.match(/^Explore (\d+) inflatable designs\. (.+)$/);
 if(number)return countTemplates[i].replace('{n}',number[1])+' '+(dict.get(number[2])||number[2]);
 const design=key.match(/^(\d+) designs$/);if(design)return design[1]+' '+dict.get('designs');
 const model=key.match(/^Model (FENVI-[\w-]+)$/);if(model)return dict.get('Model')+' '+model[1];
 const d=key.match(/^(.+?) — (FENVI-[\w-]+)(.*)$/);if(d&&names.has(d[1])){
   const tail=d[3];
   const sized=tail.match(/^\. Listed size: (.+?)\. (.+)$/);
   if(sized&&dict.has(sized[2]))return names.get(d[1])+' — '+d[2]+'. '+dict.get('Listed size')+': '+localizeSize(sized[1],dict)+'. '+dict.get(sized[2]);
   if(tail.startsWith('. ')&&dict.has(tail.slice(2)))return names.get(d[1])+' — '+d[2]+'. '+dict.get(tail.slice(2));
   return names.get(d[1])+' — '+d[2]+tail;
 }
 if(/\((listed size|height|diameter|size options)\)|\b(Castle|bubble):/.test(key))return localizeSize(key,dict);
 if(key.startsWith('View ')&&names.has(key.slice(5)))return dict.get('View details')+' — '+names.get(key.slice(5));
 return value;
}
function attribute(tag,name,fn){
 const rx=new RegExp('(\\s'+name+'\\s*=\\s*)(["\'])(.*?)\\2','gi');
 return tag.replace(rx,(m,pre,q,value)=>pre+'"'+esc(fn(decode(value)))+'"');
}
function alternateLinks(page){
 return locales.map(([l])=>'<link rel="alternate" hreflang="'+l+'" href="'+origin+localPath(page,l)+'">').join('')+'<link rel="alternate" hreflang="x-default" href="'+origin+page+'">';
}
function localizedProduct(data,lang,dict,names){
 if(lang==="en")return data;
 const name=data.name, prefix=name+' — '+data.sku+'. ';
 const text=data.description.startsWith(prefix)?data.description.slice(prefix.length):data.description;
 data.name=names.get(name)||name;
 data.description=data.name+' — '+data.sku+'. '+(dict.get(text)||text);
 if(data.category)data.category=dict.get(data.category)||data.category;
 data.url=origin+localPath(new URL(data.url).pathname,lang);
 for(const property of data.additionalProperty||[]){
   const key=property.name;
   property.name=dict.get(key)||key;
   if(typeof property.value==='string')property.value=key==='Listed size'?localizeSize(property.value,dict):(dict.get(property.value)||property.value);
 }
 return data;
}
export function localizeHtml(html,page,i,dict,names,regional=false){
 const [lang,label,short]=locales[i];
 let missing=false;
 // Preserve scripts, CSS and comments; localize only text and selected attributes.
 const token=/(<!--[\s\S]*?-->|<script\b[^>]*>[\s\S]*?<\/script\s*>|<style\b[^>]*>[\s\S]*?<\/style\s*>|<(?:[^>"']|"[^"]*"|'[^']*')+>|[^<]+)/gi;
 html=html.replace(token,part=>{
   if(/^<script\b/i.test(part)&&/\btype=["']application\/ld\+json["']/i.test(part)){
     // Localize the Organization vocabulary without changing identity or contact facts.
     return part.replace(/^(<script\b[^>]*>)([\s\S]*?)(<\/script\s*>)$/i,(_,open,body,close)=>{
       const data=JSON.parse(body);
       if(data['@type']==='Product'){
         return open+JSON.stringify(localizedProduct(data,lang,dict,names)).replace(/</g,'\\u003c')+close;
       }
       if((page==='/'||page==='/about/') && ['WebPage','AboutPage'].includes(data['@type']) && data['@id']===origin+page+'#webpage'){
         data.url=origin+localPath(page,lang);
         data['@id']=data.url+'#webpage';
         data.inLanguage=lang;
         if(i!==0){
           data.name=translation(data.name,dict,i,names);
           data.description=translation(data.description,dict,i,names);
         }
         return open+JSON.stringify(data).replace(/</g,'\\u003c')+close;
       }
       if(data['@type']!=='Organization')return part;
       const localize=value=>dict.get(value)||value;
       for(const key of ['description','areaServed']) if(data[key])data[key]=localize(data[key]);
       const catalog=data.hasOfferCatalog;
       if(catalog){
         catalog.name=localize(catalog.name);
         for(const offer of catalog.itemListElement){
           const service=offer.itemOffered;
           for(const key of ['name','description','areaServed'])service[key]=localize(service[key]);
           if(service.url.startsWith(origin+'/')) service.url=origin+localizedHref(service.url.slice(origin.length),lang);
         }
       }
       return open+JSON.stringify(data).replace(/</g,'\\u003c')+close;
     });
   }
   if(/^<(?:script|style)\b|^<!--/i.test(part))return part;
   if(part.startsWith('<')){
     if(/^<html\b/i.test(part)) return '<html lang="'+lang+'"'+(lang==='ar'?' dir="rtl"':'')+'>';
     if(/^<a\b/i.test(part)&&/\bdata-language=/i.test(part)){
       const code=part.match(/\bdata-language="([^"]+)"/i)?.[1];
       if(code&&locales.some(l=>l[0]===code)){
         if(regional)return part;
         part=attribute(part,'href',()=>localPath(page,code));
         part=part.replace(/\saria-current="[^"]*"/gi,'');
         if(code===lang)part=part.replace(/>$/,' aria-current="true">');
       }
       return part;
     }
     if(/\bdata-language-active\b/i.test(part))return part;
     if(/^<link\b/i.test(part)&&/rel="canonical"/i.test(part))return attribute(part,'href',()=>origin+(regional?page:localPath(page,lang)));
     if(/^<meta\b/i.test(part)&&/property="og:url"/i.test(part))return attribute(part,'content',()=>origin+(regional?page:localPath(page,lang)));
     if(i!==0&&/^<meta\b/i.test(part)&&/(?:name="description"|property="og:(?:title|description)")/i.test(part))return attribute(part,'content',v=>translation(v,dict,i,names));
     if(/^<a\b/i.test(part))part=attribute(part,'href',v=>localizedHref(clean(v).trim(),lang));
     if(i!==0){
       for(const a of ['aria-label','alt','placeholder','title','data-count-template'])part=attribute(part,a,v=>translation(v,dict,i,names));
       if(/\bdata-query=/i.test(part))part=attribute(part,'data-query',v=>{
         const original=[...names].find(([name])=>v.startsWith(name.toLowerCase()+' '));
         if(!original)return v;
         const category=[...dict].find(([name])=>v.endsWith(' '+name.toLowerCase()));
         return v+' '+original[1].toLowerCase()+(category?' '+category[1].toLowerCase():'');
       });
     }
     return part;
   }
   if(i===0)return clean(part);
   const raw=norm(part), translated=translation(part,dict,i,names);
   if(translated===part){
     // Long English prose not yet included in the reviewed translation pack remains readable.
     if(/[A-Za-z]/.test(raw)&&raw.length>55&&!raw.startsWith('FENVI-'))missing=true;
     return clean(part);
   }
   return part.match(/^\s*/)[0]+esc(translated)+part.match(/\s*$/)[0];
 });
 // Language code is independent of the translated label and displayed as a compact control.
 html=html.replace(/(<span[^>]*\bdata-language-active(?:=""|="true")?[^>]*>)[\s\S]*?(<\/span>)/i,(_,a,b)=>a+esc(short)+b);
 if(!regional)html=html.replace(/<\/head>/i,alternateLinks(page)+'</head>');
 // Place the country guides only where they are useful. English home/about serves
 // international buyers; German/Spanish pages get only their own market guide.
 const marketLinks=marketGuides.filter(g=>
   (page==='/'||page==='/about/') ? (lang==='en'||g.locale===lang) :
   (g.locale===lang&&marketGuideCollections.some(slug=>page==='/collections/'+slug+'/'))
 );
 html=html.replace(/(<div\b[^>]*\bdata-market-guide-target(?:="")?[^>]*>)<\/div>/i,(_,open)=>
   marketLinks.length?open.replace(/\sdata-market-guide-target(?:="")?/i,'')+
     marketLinks.map(guide=>'<a class="text-link market-guide-link" lang="'+guide.locale+'" hreflang="'+guide.locale+'" href="'+marketGuideURL(guide)+'">'+esc(guide.collectionLabel)+'</a>').join('')+'</div>':'');
 if(!regional&&i!==0&&missing)html=html.replace(/(<main\b[^>]*>)/i,'$1<p class="locale-note" role="note">'+esc(fallbackNote[i])+'</p>');
 return html;
}

async function walk(dir){
 const out=[];
 for(const ent of await fs.readdir(dir,{withFileTypes:true})){
   if(ent.isDirectory()&&locales.slice(1).some(([l])=>l.toLowerCase()===ent.name))continue;
   const loc=path.join(dir,ent.name);
   if(ent.isDirectory())out.push(...await walk(loc));
   else if(ent.isFile()&&ent.name==='index.html')out.push(loc);
 }
 return out;
}
export async function buildLocales(dir){
 sitemapPaths.clear();
 englishBlogPaths.clear();
 const responsive=createResponsiveImages(dir);
 const dictionary=await loadDictionaries();
 const products=JSON.parse(await fs.readFile(new URL('../../src/data/fenvi-catalog-preview.json',import.meta.url),'utf8'));
 const allNames=[...new Set(products.map(p=>p.name))];
 const nameMaps=dictionary.map(dict=>new Map(allNames.map(n=>[n,productName(n,dict)])));
 for(let i=1;i<locales.length;i++){
   const untranslated=allNames.filter(n=>nameMaps[i].get(n)===n);
   if(untranslated.length)throw new Error('Product translation missing for '+locales[i][0]+': '+untranslated.join(', '));
 }
 for(const file of await walk(dir)){
   const relative=path.relative(dir,file).split(path.sep).join('/').replace(/index\.html$/,'');
   const page='/'+relative;
   // Editorial articles are currently English-only. Decorate images and index the actual URLs,
   // but do not create untranslated copies or advertise nonexistent hreflang alternates.
   if(isEnglishBlogPage(page)){
     await fs.writeFile(file,await responsive.decorate(await fs.readFile(file,'utf8')));
     englishBlogPaths.add(page);
     continue;
   }
   if(!isPage(page))continue;
   const content=await responsive.decorate(await fs.readFile(file,'utf8'));
   for(let i=0;i<locales.length;i++){
     const lang=locales[i][0];
     const output=path.join(dir,localPath(page,lang).slice(1),'index.html');
     await fs.mkdir(path.dirname(output),{recursive:true});
     await fs.writeFile(output,localizeHtml(content,page,i,dictionary[i],nameMaps[i]));
   }
   if(page!=='/catalog-preview/')sitemapPaths.add(page);
 }
 for(const guide of marketGuides){
   const page=marketGuideURL(guide);
   const i=locales.findIndex(([l])=>l===guide.locale);
   if(i<0)throw new Error('Unknown market guide locale: '+guide.locale);
   const file=path.join(dir,page.slice(1),'index.html');
   const content=await responsive.decorate(await fs.readFile(file,'utf8'));
   await fs.writeFile(file,localizeHtml(content,page,i,dictionary[i],nameMaps[i],true));
 }
 const sitemap='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'+[...sitemapPaths].flatMap(p=>locales.map(([l])=>'<url><loc>'+origin+localPath(p,l)+'</loc>'+locales.map(([a])=>'<xhtml:link rel="alternate" hreflang="'+a+'" href="'+origin+localPath(p,a)+'"/>').join('')+'<xhtml:link rel="alternate" hreflang="x-default" href="'+origin+p+'"/></url>')) .join('')+[...englishBlogPaths,...marketGuides.map(marketGuideURL)].map(p=>'<url><loc>'+origin+p+'</loc></url>').join('')+'</urlset>';
 await fs.writeFile(path.join(dir,'sitemap.xml'),sitemap);
 responsive.report();
 await writeIndexNowManifest(dir,sitemap);
 console.log('FENVI i18n: generated '+(sitemapPaths.size*locales.length)+' localized URLs across '+locales.length+' languages.');
}
export default function fenviLocales(){
 return {name:'fenvi-locales',hooks:{'astro:build:done':async({dir})=>buildLocales(fileURLToPath(dir))}};
}

