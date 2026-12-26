// Prepare individual responsive imagery from the user-approved AI-restored
// company photo contact sheets. Original photo derivatives are kept intact.
// Run with: node scripts/prepare-ai-company-photos.mjs PROCESS.png WORKSHOP.png
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { workshopPhotos, productionPhotos, qualityPhoto, packingPhoto } from '../src/data/company-media.ts';

const [processSheet,workshopSheet] = process.argv.slice(2);
if(!processSheet||!workshopSheet)throw new Error('Provide both approved AI-restored contact sheets.');
const outputDir = new URL('../public/fenvi-assets/company/enhanced/', import.meta.url);
await mkdir(outputDir,{recursive:true});
const processCrops = [
 [75,65,361,265],[488,65,361,265],[899,65,361,265],[1311,65,360,265],
 [75,512,361,266],[488,512,361,266],[899,512,361,266],[1311,512,360,266],
];
const workshopCrops = [
 [40,31,522,312],[603,31,522,312],
 [40,494,522,310],[603,494,520,310],
 [598,1007,249,148],[875,1007,249,148],
];
const groups=[
 [processSheet,processCrops,productionPhotos.map(p=>p.photo)],
 [workshopSheet,workshopCrops,[...workshopPhotos.map(p=>p.photo),qualityPhoto,packingPhoto]],
];
for(const [sheet,crops,photos] of groups){
 for(let i=0;i<photos.length;i++){
   const {src,x,y,w,h}=photos[i];
   const [left,top,width,height]=crops[i];
   const name=src.split('/').at(-1).replace('.webp','');
   const output=new URL(`${name}-${x}-${y}.webp`,outputDir);
   const crop=await sharp(sheet).extract({left,top,width,height}).toBuffer();
   await sharp(crop)
    .resize(1024,Math.round(1024*h/w),{fit:'cover',position:'centre',kernel:'lanczos3'})
    .webp({quality:92,effort:5})
    .toFile(output.pathname);
 }
}
console.log('Created 14 enhanced 1024px-wide web images.');
