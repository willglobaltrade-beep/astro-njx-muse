import type {RealMedia} from './real-media';
// Selected from the approved Google Drive 素材 folder; design visuals are kept separate from photographs.
export const showcaseMedia:Record<string,RealMedia>={
  "garden-celebration": {
    "src": "/fenvi-assets/showcase/garden-celebration.webp",
    "width": 1440,
    "height": 1080,
    "alt": "White castle with decorative balloons",
    "group": "events"
  },
  "white-castle-lawn": {
    "src": "/fenvi-assets/showcase/white-castle-lawn.webp",
    "width": 1111,
    "height": 1200,
    "alt": "White castle with slide",
    "group": "events"
  },
  "sunset-balloon-party": {
    "src": "/fenvi-assets/showcase/sunset-balloon-party.webp",
    "width": 990,
    "height": 1025,
    "alt": "White castle with decorative balloons",
    "group": "events"
  },
  "shaded-garden-castle": {
    "src": "/fenvi-assets/showcase/shaded-garden-castle.webp",
    "width": 960,
    "height": 1200,
    "alt": "White bounce house",
    "group": "events"
  },
  "outdoor-adventure-park": {
    "src": "/fenvi-assets/showcase/outdoor-adventure-park.webp",
    "width": 1200,
    "height": 1200,
    "alt": "Colorful inflatable slides",
    "group": "events"
  },
  "outdoor-themed-playground": {
    "src": "/fenvi-assets/showcase/outdoor-themed-playground.webp",
    "width": 1200,
    "height": 1200,
    "alt": "Colorful inflatable park",
    "group": "events"
  },
  "pastel-flower-castle": {
    "src": "/fenvi-assets/showcase/pastel-flower-castle.webp",
    "width": 1200,
    "height": 1200,
    "alt": "Pastel inflatable park",
    "group": "events"
  },
  "pastel-train-playground": {
    "src": "/fenvi-assets/showcase/pastel-train-playground.webp",
    "width": 1278,
    "height": 1278,
    "alt": "Pastel inflatable park",
    "group": "events"
  },
  "pastel-space-playground": {
    "src": "/fenvi-assets/showcase/pastel-space-playground.webp",
    "width": 1200,
    "height": 1200,
    "alt": "Pastel inflatable park",
    "group": "events"
  },
  "pink-balloon-party": {
    "src": "/fenvi-assets/showcase/pink-balloon-party.webp",
    "width": 1144,
    "height": 1144,
    "alt": "White castle with decorative balloons",
    "group": "events"
  },
  "tropical-blue-water-slide": {
    "src": "/fenvi-assets/showcase/tropical-blue-water-slide.webp",
    "width": 1200,
    "height": 1200,
    "alt": "Inflatable water slide",
    "group": "events"
  },
  "white-double-slide-angle": {
    "src": "/fenvi-assets/showcase/white-double-slide-angle.webp",
    "width": 1200,
    "height": 675,
    "alt": "White castle with double slide",
    "group": "product-photography"
  },
  "white-double-slide-side": {
    "src": "/fenvi-assets/showcase/white-double-slide-side.webp",
    "width": 1200,
    "height": 675,
    "alt": "White castle with double slide",
    "group": "product-photography"
  },
  "white-double-slide-rear": {
    "src": "/fenvi-assets/showcase/white-double-slide-rear.webp",
    "width": 1200,
    "height": 675,
    "alt": "White castle side and mesh",
    "group": "product-photography"
  },
  "white-double-slide-front": {
    "src": "/fenvi-assets/showcase/white-double-slide-front.webp",
    "width": 1200,
    "height": 675,
    "alt": "White castle with double slide",
    "group": "product-photography"
  },
  "white-double-slide-mesh": {
    "src": "/fenvi-assets/showcase/white-double-slide-mesh.webp",
    "width": 1200,
    "height": 675,
    "alt": "Mesh and inflatable details",
    "group": "product-photography"
  },
  "white-double-slide-detail": {
    "src": "/fenvi-assets/showcase/white-double-slide-detail.webp",
    "width": 1200,
    "height": 675,
    "alt": "Double slide and landing area",
    "group": "product-photography"
  },
  "white-combo-garden": {
    "src": "/fenvi-assets/showcase/white-combo-garden.webp",
    "width": 1000,
    "height": 1000,
    "alt": "White castle with slide",
    "group": "design-inspiration"
  },
  "colorful-combo-garden": {
    "src": "/fenvi-assets/showcase/colorful-combo-garden.webp",
    "width": 1000,
    "height": 1000,
    "alt": "Colorful bounce house with slide",
    "group": "design-inspiration"
  },
  "white-combo-sunny-lawn": {
    "src": "/fenvi-assets/showcase/white-combo-sunny-lawn.webp",
    "width": 1151,
    "height": 1200,
    "alt": "White castle with slide",
    "group": "design-inspiration"
  },
  "white-castle-garden": {
    "src": "/fenvi-assets/showcase/white-castle-garden.webp",
    "width": 1000,
    "height": 1000,
    "alt": "White bounce house",
    "group": "design-inspiration"
  },
  "white-slide-modern-garden": {
    "src": "/fenvi-assets/showcase/white-slide-modern-garden.webp",
    "width": 800,
    "height": 800,
    "alt": "White castle with slide",
    "group": "design-inspiration"
  }
};
export const showcasePhotos=(...keys:string[])=>keys.map(key=>showcaseMedia[key]);
export const showcaseGroup=(group:string)=>Object.values(showcaseMedia).filter(photo=>photo.group===group);
export const collectionShowcase:Record<string,RealMedia>={
  'wedding-castles':showcaseMedia['white-castle-lawn'],
  'bounce-houses':showcaseMedia['colorful-combo-garden'],
  'water-slides':showcaseMedia['tropical-blue-water-slide'],
  'inflatable-parks':showcaseMedia['pastel-flower-castle'],
};
