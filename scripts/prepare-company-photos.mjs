// Website asset preparation: extract genuine photo panels from the original
// collages, resample for high-density screens and apply restrained sharpening.
// The source collages are kept unmodified; there is no generative reconstruction.
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { workshopPhotos, productionPhotos, qualityPhoto, packingPhoto } from '../src/data/company-media.ts';

const publicRoot = new URL('../public/', import.meta.url);
const outputDir = new URL('fenvi-assets/company/detail/', publicRoot);
await mkdir(outputDir, { recursive: true });

const photos = [...workshopPhotos.map(p => p.photo), ...productionPhotos.map(p => p.photo), qualityPhoto, packingPhoto];
for (const {src,x,y,w,h} of photos) {
  const name = src.split('/').at(-1).replace('.webp','');
  const output = new URL(`${name}-${x}-${y}.webp`, outputDir);
  const crop = await sharp(new URL(src.slice(1), publicRoot).pathname)
    .extract({left:x,top:y,width:w,height:h})
    .toBuffer();
  await sharp(crop)
    .resize(w*2,h*2,{kernel:'lanczos3'})
    .sharpen({sigma:0.65,m1:0.35,m2:0.8})
    .webp({quality:94,effort:5})
    .toFile(output.pathname);
}
console.log(`Prepared ${photos.length} original-photo derivatives.`);
