# FENVI marketing campaign tracking

Starting January 2027, use the following approved UTM vocabulary for external marketing links, not internal website links. Keep the canonical and sitemap URLs clean. Analytics requires opt-in consent; never embed a person's name, email, phone, address, arbitrary search query, order number or recipient identifier in a tracking URL.

| Channel | utm_source | utm_medium | Example utm_content |
| --- | --- | --- | --- |
| FENVI sales email | fenvi_sales | email | batch_001 |
| Facebook | facebook | social | post or profile |
| WhatsApp | whatsapp | messaging | message |
| Instagram | instagram | social | post or bio |
| LinkedIn | linkedin | social | post |
| YouTube | youtube | social | profile |
| TikTok | tiktok | social | bio |

Use utm_campaign = MARKET_PURPOSE_YYYYMM in lowercase (e.g. de_outreach_202701). Supported markets: de, mx, global, us, uk, au, eu, fr, it, es, pt, nl, pl, ca, sa, ae, kr. Supported purposes: outreach, stock, brand, catalog, guide. Use the same campaign across channels for comparison. Increment the email batch number per send batch, not per recipient. Valid optional content: batch_000 through batch_9999 (three or four digits), profile, post, message, signature, story, bio, guide, catalog. Unknown or incomplete campaign combinations are intentionally ignored; unknown optional content is dropped. Other URL query parameters and external referrer query strings are excluded from analytics payloads.

## January 2027 starter links

- Germany: native German buyer guide.
  - Email: https://fenvi.fun/de/ratgeber/huepfburgen-kaufen-deutschland/?utm_source=fenvi_sales&utm_medium=email&utm_campaign=de_outreach_202701&utm_content=batch_001
  - Facebook: https://fenvi.fun/de/ratgeber/huepfburgen-kaufen-deutschland/?utm_source=facebook&utm_medium=social&utm_campaign=de_outreach_202701&utm_content=post
  - WhatsApp: https://fenvi.fun/de/ratgeber/huepfburgen-kaufen-deutschland/?utm_source=whatsapp&utm_medium=messaging&utm_campaign=de_outreach_202701&utm_content=message
- Mexico: native Spanish buyer guide.
  - Email: https://fenvi.fun/es/guias/comprar-inflables-mexico/?utm_source=fenvi_sales&utm_medium=email&utm_campaign=mx_outreach_202701&utm_content=batch_001
  - Facebook: https://fenvi.fun/es/guias/comprar-inflables-mexico/?utm_source=facebook&utm_medium=social&utm_campaign=mx_outreach_202701&utm_content=post
  - WhatsApp: https://fenvi.fun/es/guias/comprar-inflables-mexico/?utm_source=whatsapp&utm_medium=messaging&utm_campaign=mx_outreach_202701&utm_content=message

## Report in GA4

Reports > Acquisition > Traffic acquisition: Session source / medium, Session campaign, sessions, engaged sessions and key events. In Explorations, use Session manual ad content to compare email batches (when populated). Use session source / medium to identify WhatsApp even if its messaging medium appears in the default Unassigned channel group. quote_handoff counts validated handoffs to draft a message, not actual sent messages or sales; whatsapp_click and email_click are direct contact intentions. Confirm received enquiries in your inbox/CRM before counting actual leads. Never add attributed key events together as unique customers.

UTM parameters are passed to native Google Analytics campaign dimensions only after consent on the tagged page; normal GA session attribution handles further pages. No extra marketing storage or personal identifier is created. If the visitor rejects analytics or navigates away before opting in on the tagged landing page, attribution may be unavailable. New report rows require real visits and processing; no synthetic leads are generated.

Before updating the existing production script, run node scripts/test-analytics.cjs.
