// Convert individual, full-resolution illustrations into efficient WebP
// website assets without upscaling or cutting contact sheets.
// Usage: node scripts/prepare-hd-company-illustrations.mjs /path/to/manifest.json
// The manifest maps existing photo keys to local source PNG file paths.
import sharp from 'sharp';
import { mkdir,readFile,writeFile } from 'node:fs/promises';
const entries=JSON.parse(await readFile(process.argv[2],'utf8'));
const outputDir=new URL('../public/fenvi-assets/company/hd/',import.meta.url);
await mkdir(outputDir,{recursive:true});
const metadata={};
for(const [key,source] of Object.entries(entries)){
 if(!/^(workshop|process)-\d+-\d+$/.test(key))throw new Error('Invalid photo key: '+key);
 const out=new URL(key+'.webp',outputDir);
 const img=sharp(source);
 const m=await img.metadata();
 const {width,height}=await img.webp({quality:91,effort:5}).toFile(out.pathname);
 if(width!==m.width||height!==m.height||width<1200)throw new Error('Source not high resolution: '+key);
 metadata[key]={width,height};
}
await writeFile(new URL('../src/data/company-illustrations.ts',import.meta.url),
 '// Native-resolution standalone concept imagery. Original company photographs remain available.\nexport const companyIllustrations: Record<string,{width:number;height:number}> = '+JSON.stringify(metadata,null,2)+';\n');
console.log('Prepared '+Object.keys(metadata).length+' native-resolution illustrations.');
