import fs from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import sharp from 'sharp';

const formatVersion='webp-q82-e3-v1';
const escapeAttr=value=>String(value).replace(/&/g,'&amp;').replace(/"/g,'&quot;');
const sourceOf=tag=>tag.match(/\ssrc=["']([^"']+)["']/i)?.[1];
const has=(tag,name)=>new RegExp('\\s'+name+'(?:\\s*=|\\s|/?>)','i').test(tag);
const isPriority=tag=>/\sfetchpriority=["']high["']/i.test(tag);

function profile(src,tag){
  // Editorial covers use their own cache generation and layout-specific image sizes.
  // Original files are unchanged; an obsolete optimized asset can fall back to source.
  const blogCover=tag.match(/\sdata-blog-cover=["'](featured|card|article)["']/i)?.[1];
  if(blogCover){
    const sizes=blogCover==='article'?'(max-width: 760px) 100vw, (max-width: 1248px) 90vw, 1120px':blogCover==='featured'?'(max-width: 760px) 100vw, (max-width: 1440px) 51vw, 720px':'(max-width: 760px) 100vw, (max-width: 1000px) 50vw, (max-width: 1440px) 32vw, 440px';
    return {widths:[480,768,1280,1440],sizes,version:'webp-q82-e3-blog-v2'};
  }
  if(src.endsWith('/fenvi-logo.webp')) return {widths:[192,384],sizes:'(max-width: 760px) 112px, 155px',quality:90};
  if(src.includes('/products/')) return {widths:[320,480],sizes:isPriority(tag)?'(max-width: 760px) 100vw, 640px':'(max-width: 760px) 50vw, (max-width: 1400px) 25vw, 340px'};
  if(src.includes('/real/')){
    const hero=/\sfetchpriority=/i.test(tag);
    const review=src.includes('/reviews-');
    return {widths:review?[480,768,1024]:[320,480,768,1024],sizes:hero?'(max-width: 760px) 100vw, 60vw':review?'(max-width: 760px) 50vw, 50vw':'(max-width: 760px) 50vw, (max-width: 1400px) 34vw, 480px'};
  }
  if(src.includes('/marketing/')){
    const hero=/\sfetchpriority=/i.test(tag);
    return {widths:[480,768,1280,1440],sizes:hero?'(max-width: 760px) 1350px, (max-width: 1200px) 1350px, 100vw':'(max-width: 760px) 100vw, 50vw'};
  }
  // The source collage is positioned and scaled by CSS to show a cropped panel.
  // Leave it untouched; only standalone company photographs/illustrations use srcset.
  if(src.includes('/company/hd/')||src.includes('/company/enhanced/'))
    return {widths:[480,768,1024],sizes:'(max-width: 760px) 100vw, 50vw'};
  return null;
}

export function createResponsiveImages(dir){
  const pending=new Map();
  let generated=0, bytes=0, sources=0;
  async function prepare(src,p){
    const version=p.version||formatVersion;
    const key=src+'|'+p.widths.join(',')+'|'+(p.quality||82)+'|'+version;
    if(!pending.has(key))pending.set(key,(async()=>{
      const input=path.join(dir,src.slice(1));
      const original=await fs.readFile(input);
      const metadata=await sharp(original).metadata();
      const {width,height}=metadata;
      if(!width||!height)throw new Error('Invalid image dimensions: '+src);
      sources++;
      const hash=createHash('sha256').update(original).update(version+':'+(p.quality||82)).digest('hex').slice(0,16);
      const stem=path.basename(src,'.webp').replace(/[^a-zA-Z0-9_-]/g,'-');
      const candidates=[];
      for(const target of p.widths.filter(w=>w<width)){
        const buffer=await sharp(original).resize({width:target,withoutEnlargement:true}).webp({quality:p.quality||82,effort:3}).toBuffer();
        if(buffer.length>=original.length)continue;
        const url='/fenvi-assets/optimized/'+stem+'-'+hash+'-'+target+'w.webp';
        const output=path.join(dir,url.slice(1));
        await fs.mkdir(path.dirname(output),{recursive:true});
        await fs.writeFile(output,buffer);
        generated++;bytes+=buffer.length;
        candidates.push(url+' '+target+'w');
      }
      candidates.push(src+' '+width+'w');
      return {width,height,candidates};
    })());
    return pending.get(key);
  }
  async function decorate(html){
    const tags=[...html.matchAll(/<img\b[^>]*>/gi)];
    const patches=await Promise.all(tags.map(async match=>{
      const tag=match[0],src=sourceOf(tag);
      if(!src||!src.startsWith('/fenvi-assets/')||!src.endsWith('.webp')||has(tag,'srcset'))return tag;
      if(src.includes('/showcase/')&&!src.includes('/showcase/small/')){
        const thumb=src.replace('/showcase/','/showcase/small/');
        const original=await sharp(path.join(dir,src.slice(1))).metadata();
        const small=await sharp(path.join(dir,thumb.slice(1))).metadata();
        const prominent=/\sfetchpriority=/i.test(tag);
        const sizes=prominent?'(max-width: 760px) 100vw, 56vw':'(max-width: 760px) 50vw, (max-width: 1440px) 33vw, 480px';
        let attrs=' srcset="'+escapeAttr(thumb+' '+small.width+'w, '+src+' '+original.width+'w')+'" sizes="'+escapeAttr(sizes)+'"';
        if(!has(tag,'width'))attrs+=' width="'+original.width+'"';
        if(!has(tag,'height'))attrs+=' height="'+original.height+'"';
        if(!has(tag,'decoding'))attrs+=' decoding="async"';
        // A CDN miss must not leave a blank tile. Restore the original source,
        // stopping after one attempt if the original also fails.
        if(!has(tag,'onerror'))attrs+=" onerror=\"if(this.srcset){this.removeAttribute('srcset');this.removeAttribute('sizes')}\"";
        return tag.replace(/\s*\/?>$/,attrs+'/>');
      }
      const p=profile(src,tag);
      if(!p)return tag;
      const {width,height,candidates}=await prepare(src,p);
      let attrs='';
      if(candidates.length>1){attrs+=' srcset="'+escapeAttr(candidates.join(', '))+'" sizes="'+escapeAttr(p.sizes)+'"';if(!has(tag,'onerror'))attrs+=" onerror=\"if(this.srcset){this.removeAttribute('srcset');this.removeAttribute('sizes')}\"";}
      if(!has(tag,'width'))attrs+=' width="'+width+'"';
      if(!has(tag,'height'))attrs+=' height="'+height+'"';
      if(!has(tag,'decoding'))attrs+=' decoding="async"';
      return tag.replace(/\s*\/?>$/,attrs+'/>');
    }));
    let result='',cursor=0;
    for(let i=0;i<tags.length;i++){const match=tags[i];result+=html.slice(cursor,match.index)+patches[i];cursor=match.index+match[0].length;}
    return result+html.slice(cursor);
  }
  return {decorate,report:()=>console.log('FENVI responsive images: '+sources+' original assets, '+generated+' smaller variants, '+bytes+' generated bytes.')};
}
