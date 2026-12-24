# FENVI official website — V1.5

Public website: https://fenvi.fun
Operator: Guangzhou Liwei Air Model Co., Ltd.

## Build
```
npm ci
npm run build
```
The static Astro output is in `dist/`, suitable for the existing Cloudflare Pages project.

## Content
- `src/data/fenvi-catalog-preview.json`: existing product catalog (model, image, size, reference shipping weight). Do not publish prices or specifications that have not been confirmed.
- `src/lib/fenvi.ts`: category groups, contact details, FAQ and quote URLs.
- `src/data/home-content.ts`: hero, benefits, customization workflow, compliance topics and customer reviews.
- `public/fenvi-assets/marketing/`: original AI-generated marketing illustrations, labeled as such on the website. Replace with authorized real photos when available.
- Reviews are hidden unless approved genuine customer content is added to the reviews array. Compliance cards describe document request topics, not claimed certificates.
- Product details are statically generated with unique model URLs and shareable enquiry links; no cart or payment processing.

The original Astro theme license is retained in LICENSE.
