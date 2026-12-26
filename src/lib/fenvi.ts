import catalog from '../data/fenvi-catalog-preview.json';

export const products = catalog;
export type Product = (typeof products)[number];
export const logo = '/fenvi-assets/fenvi-logo.webp';
export const company = 'Guangzhou Liwei Air Model Co., Ltd.';
export const email = 'sales@fenvi.fun';
export const phone = '+86 13825495248';
export const whatsapp = 'https://wa.me/8613825495248';
export const origin = 'https://fenvi.fun';
export const categories = [
  {slug:'wedding-castles', name:'Wedding Castles', keys:['wedding-castles']},
  {slug:'bounce-houses', name:'Bounce Houses & Combos', keys:['bounce-houses','combo-inflatables']},
  {slug:'water-slides', name:'Water Slides', keys:['water-slides']},
  {slug:'bubble-houses', name:'Bubble Houses', keys:['bubble-houses']},
  {slug:'obstacle-courses', name:'Obstacle Courses', keys:['obstacle-courses']},
  {slug:'sports-inflatables', name:'Interactive Games', keys:['sports-inflatables']},
  {slug:'inflatable-parks', name:'Inflatable Parks', keys:['inflatable-parks']},
  {slug:'event-inflatables', name:'Event & Custom Inflatables', keys:['event-inflatables','other-inflatables']},
];
export const categoryOf = (key:string) => categories.find(c=>c.keys.includes(key));
export const categoryURL = (slug:string) => '/collections/'+slug+'/';
export const productURL = (p:Product) => '/products/'+p.sku.toLowerCase()+'/';
export const quoteURL = (p?:Product) => whatsapp+'?text='+encodeURIComponent(p
  ? 'Hello FENVI Inflatables, I would like a quote for '+p.name+' ('+p.sku+'). '+origin+productURL(p)+' Please confirm the specifications, price and shipping options.'
  : 'Hello FENVI Inflatables, I would like a quote for an inflatable. Please help me with product options and delivery.');
// Homepage merchandising exclusions do not remove products from the catalog or detail pages.
const homeProducts = products.filter(p=>p.sku.toUpperCase()!=='FENVI-WS-0047');
export const featured = categories.map(c => homeProducts.find(p=>c.keys.includes(p.category) && p.size) || homeProducts.find(p=>c.keys.includes(p.category))).filter((p):p is Product=>!!p);
export const categoryCover = (slug:string) => {
  const c=categories.find(c=>c.slug===slug);
  return products.find(p=>c?.keys.includes(p.category));
};
export const homeCategoryCover = (slug:string) => {
  const c=categories.find(c=>c.slug===slug);
  return homeProducts.find(p=>c?.keys.includes(p.category));
};
export const marketing = {
  wedding:'/fenvi-assets/marketing/wedding.webp',
  party:'/fenvi-assets/marketing/party.webp',
  commercial:'/fenvi-assets/marketing/commercial.webp',
  studio:'/fenvi-assets/marketing/design-studio.webp',
  production:'/fenvi-assets/marketing/production-concept.webp',
};
export const faq = [
  ['Do you offer custom inflatable designs?', 'Yes. Share your intended use, preferred size, colors, shape and branding. We will discuss the design and provide a quotation based on your requirements.'],
  ['What materials do you use?', 'Material options depend on the product and intended use. Ask us about PVC and fabric configurations, thickness and available specifications before ordering.'],
  ['How long does production take?', 'Lead time depends on the product, order quantity and customization. We will confirm the estimated production schedule in your quotation.'],
  ['Do you ship worldwide?', 'We arrange international shipping with options such as express, air, rail and sea, depending on the destination and product. Contact us to confirm availability and estimated delivery.'],
  ['Do you have overseas warehouses?', 'Ask about current stock and local delivery options in Europe or Australia. Availability varies by product and destination.'],
  ['Can you provide compliance documents?', 'Tell us the intended market, product type and usage. We will confirm which applicable test reports, declarations or supporting documents are available for the specified product.'],
  ['How can I get a quotation?', 'Send us the product model, quantity, shipping country and postal code, and any customization requirements via WhatsApp or email.'],
  ['What payment methods and after-sales support are available?', 'Payment terms, warranty and after-sales arrangements are confirmed with your quotation and order. Contact our team for help.'],
];
