export type CompanyPhoto = {src:string;sw:number;sh:number;x:number;y:number;w:number;h:number;alt:string};
const base='/fenvi-assets/company/';
const crop=(file:string,sw:number,sh:number,x:number,y:number,w:number,h:number,alt:string):CompanyPhoto=>({src:base+file+'.webp',sw,sh,x,y,w,h,alt});
const workshop=(x:number,y:number,w:number,h:number,alt:string)=>crop('workshop',1094,1178,x,y,w,h,alt);
const process=(x:number,y:number,w:number,h:number,alt:string)=>crop('process',1316,698,x,y,w,h,alt);
const exhibition=(x:number,y:number,w:number,h:number,alt:string)=>crop('exhibitions',1920,1186,x,y,w,h,alt);
const customers=(x:number,y:number,w:number,h:number,alt:string)=>crop('customers',1920,649,x,y,w,h,alt);
export const workshopPhotos=[
 {title:'Production Workshop',photo:workshop(36,27,474,285,'Inflatable production workshop')},
 {title:'Sewing & Assembly',photo:workshop(545,27,474,285,'Sewing production line')},
 {title:'Material Customization',photo:workshop(36,446,474,285,'Custom material processing')},
 {title:'Skilled Craftsmanship',photo:workshop(544,446,474,285,'Technician working with material on production equipment')},
];
export const productionPhotos=[
 {title:'Design Team',photo:process(58,48,274,207,'Design Team')},
 {title:'Printing',photo:process(375,49,275,205,'Printing')},
 {title:'Sewing',photo:process(689,49,274,205,'Sewing')},
 {title:'Pneumatic Test',photo:process(1003,48,274,206,'Pneumatic Test')},
 {title:'Needle Inspection',photo:process(58,387,274,207,'Needle Inspection')},
 {title:'Inflation Test',photo:process(375,387,275,207,'Inflation Test')},
 {title:'Warehouse',photo:process(689,387,274,207,'Warehouse')},
 {title:'Container Loading',photo:process(1003,387,274,207,'Container Loading')},
];
export const exhibitionPhotos=[
 {title:'Canton Fair · Spring',photo:exhibition(117,35,303,403,'Canton Fair · Spring')},
 {title:'Shenzhen Toys Fair',photo:exhibition(440,35,539,403,'Shenzhen Toys Fair')},
 {title:'Hong Kong Toys & Games Fair',photo:exhibition(999,35,815,403,'Hong Kong Toys & Games Fair')},
 {title:'Canton Fair · Autumn',photo:exhibition(120,566,539,401,'Canton Fair · Autumn')},
 {title:'International Baby Products & Toys Expo',photo:exhibition(679,566,453,402,'International Baby Products & Toys Expo')},
 {title:'Mir Detstva 2023',photo:exhibition(1151,566,278,402,'Mir Detstva 2023')},
 {title:'Spielwarenmesse 2025',photo:exhibition(1452,566,362,402,'Spielwarenmesse 2025')},
];
export const clientPhotos=[
 customers(18,26,611,222,'Customer visit with inflatable obstacle course'),
 customers(654,26,612,222,'Customer visit with inflatable mechanical game'),
 customers(1290,26,612,222,'Customer visit with inflatable soccer game'),
 customers(18,414,611,218,'Customers with a large inflatable castle'),
 customers(654,414,612,218,'Customer visit with a castle-themed inflatable'),
 customers(1290,414,612,218,'Customer visit with a colorful inflatable'),
];
export const qualityPhoto=workshop(539,911,231,137,'Quality inspection');
export const packingPhoto=workshop(790,911,230,137,'Packing & Shipping');
export const marketPhoto=crop('markets',1920,1196,75,315,1765,855,'Global sales markets');
export const documentPhoto=crop('documents',1920,1748,136,1008,1645,391,'Manufacturing documentation references');
