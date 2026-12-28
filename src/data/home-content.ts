import {showcaseMedia} from './showcase-media';
import {photos} from './real-media';
export const heroSlides=[
  {image:showcaseMedia['garden-celebration'].src,alt:showcaseMedia['garden-celebration'].alt,title:'Custom Inflatables by FENVI',subtitle:'Wedding bounce houses, water slides and custom designs for events and rental businesses.',pos:'50% 50%'},
  {image:showcaseMedia['pink-balloon-party'].src,alt:showcaseMedia['pink-balloon-party'].alt,title:'Make every moment pop.',subtitle:'Playful designs for parties, celebrations and unforgettable events.',pos:'50% 50%'},
  {image:showcaseMedia['pastel-train-playground'].src,alt:showcaseMedia['pastel-train-playground'].alt,title:'Built to bring people together.',subtitle:'Explore inflatables for rental businesses and commercial entertainment.',pos:'50% 60%'},
];
export const advantages=[
  {icon:'factory',name:'Direct Manufacturing',desc:'Flexible production solutions and competitive factory-direct pricing.'},
  {icon:'design',name:'Custom Design',desc:'Personalize your product with sizes, colors, shapes and branding.'},
  {icon:'shield',name:'Quality & Safety',desc:'Careful material selection, workmanship and product inspections.'},
  {icon:'warehouse',name:'Overseas Warehousing',desc:'Ask about available local stock and regional delivery options.'},
  {icon:'globe',name:'Global Delivery',desc:'Explore express, air, rail and sea freight solutions.'},
  {icon:'headset',name:'One-Stop Service',desc:'Support from consultation and design to delivery and after-sales.'},
];
export const stepImages=photos('design-01','design-05','design-07','production-detail-05','production-detail-03','packing-06');
export const steps=[
  ['Consultation','Share your idea, intended use, size and budget.'],
  ['Custom Design','Discuss the shape, colors, materials and branding.'],
  ['Design Approval','Review the proposed design and agree on specifications.'],
  ['Manufacturing','Your confirmed design moves into production.'],
  ['Quality Inspection','Review the finished product and applicable checks.'],
  ['Global Delivery','Confirm packing, shipping and delivery arrangements.'],
];
export const certifications=[
  ['EN 14960','Inflatable play equipment safety documentation'],
  ['EU conformity','Applicable product declarations and documents'],
  ['Blower compliance','Relevant electrical safety and EMC documents'],
  ['Material testing','Applicable material and fire-resistance reports'],
];
export const reviews: {image:string;country:string;product:string;quote:string;approved:boolean}[] = [];
