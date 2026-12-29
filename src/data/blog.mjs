// English editorial guides. Add a new entry here to generate its article page.
// Keep the editorial AI concept illustrations in the top-level image/featured/related cover field.
// Add relevant, authorized real-media IDs only in sections[].photos for in-article photos.
// Do not present concept covers or generic workshop photographs as evidence of a particular product or order.
export const blogCategories = [
  {id:'buying',name:'Buying Guides'},
  {id:'rental',name:'Rental Business'},
  {id:'custom',name:'Customization'},
  {id:'materials',name:'Materials & Safety'},
  {id:'shipping',name:'Shipping & Delivery'},
  {id:'markets',name:'Market Guides'},
];

export const posts = [
  {
    slug:'commercial-bounce-house-cost',category:'buying',
    title:'How Much Does a Commercial Bounce House Cost?',
    description:'Understand commercial bounce house pricing, from size and materials to accessories, customization and delivery. Compare quotes on the same basis.',
    image:'/fenvi-assets/marketing/commercial.webp',alt:'Concept illustration of a commercial inflatable play structure',
    intro:'The price of a commercial bounce house depends on what is being built, what is included and where it needs to go. A small open-front bouncer and a large combination unit with a slide should not be compared by price alone. Make sure each quotation describes the same product and delivery scope before you decide which is better value.',
    sections:[
      {title:'What affects the factory price?',photos:['pvc-15'],paragraphs:['The overall dimensions, number of play elements, material specification, printing, seams and internal construction all affect how much fabric and production time a design requires. Extra features such as a slide, ball pit or enclosed roof can change the configuration as well as the packed dimensions.','Ask for a written specification rather than assuming that two similar pictures represent the same construction. A design intended for regular commercial operation should be assessed against its intended use and the documentation and inspection requirements in your market.']},
      {title:'What should be included in a quotation?',photos:['production-detail-01'],paragraphs:['Ask the supplier to identify the inflatable, compatible inflation equipment, accessories, repair kit, packing and any optional customization separately. Confirm which items are included and which have an additional charge.'],bullets:['Overall inflated dimensions and proposed material specification','Inflation equipment specifications suitable for the intended destination','Included accessories, repair materials and packaging','Artwork or branding scope, documentation and inspection arrangements','Production schedule, payment terms and after-sales arrangements']},
      {title:'Compare the complete delivered cost',paragraphs:['A factory price does not necessarily include freight, customs clearance, duties, taxes or delivery to your address. Obtain a quotation for a defined delivery term and named destination, and compare it with other offers quoted on the same basis. Ask whether unloading or local access restrictions will create additional service costs.','For a rental business, also budget for transportation, setup labor, storage, cleaning, inspection, insurance and maintenance. A lower purchase price does not automatically mean a lower cost of ownership.']},
      {title:'Get a quote for your event or rental business',paragraphs:['Send your preferred design or reference image, product size, quantity, intended use, delivery country and postal code. Include your target date and any color or logo requirements. FENVI can discuss the configuration and shipping options and prepare a project-specific quotation.']},
    ],
    links:[{label:'Explore bounce houses and combos',href:'/collections/bounce-houses/'},{label:'Discuss custom inflatable design',href:'/#custom'}],
    related:['pvc-vs-oxford-bounce-houses','ddp-shipping-inflatables','start-bounce-house-rental-business'],
  },
  {
    "slug": "custom-inflatable-logo-artwork-guide",
    "category": "custom",
    "title": "How to Prepare Logo Artwork for Custom Inflatables",
    "description": "Create a clear artwork brief for branded bounce houses, event inflatables and promotional structures. Learn how to specify logo files, colors, placement and design approval.",
    "image": "/fenvi-assets/marketing/design-studio.webp",
    "alt": "Concept illustration of inflatable product planning and design",
    "intro": "A custom inflatable can carry a brand identity across events, rentals and promotional spaces. The finished appearance depends on more than sending a logo to a manufacturer: artwork must be legible on a large three-dimensional surface, fit the available panels and follow an agreed design brief. This guide explains what to prepare before requesting a branded inflatable and how to review artwork before production.",
    "sections": [
      {
        "title": "1. Start with the audience and the viewing angle",
        "paragraphs": [
          "Decide how visitors will encounter the product. At a trade show, people might see a branded inflatable from across an exhibition hall. At a private celebration, the product may be photographed from the front. An event rental company may want recognizable branding that works across multiple venues. These situations call for different placements and levels of detail.",
          "Choose one visual priority for each main viewing direction. A large, simple logo and a short brand name are usually easier to recognize from farther away than a crowded arrangement of slogans, small icons and contact information. If the inflatable will be used as a photo backdrop, consider where a person standing beside it is likely to appear in photographs."
        ]
      },
      {
        "title": "2. Prepare usable artwork files",
        "paragraphs": [
          "Ask your designer for the original vector logo, such as an SVG, PDF or EPS file, when available. Vector artwork can be scaled without the pixelation that occurs when a low-resolution bitmap is enlarged. Double-check that the file actually contains vector paths; a PDF can also contain a small raster image. If only a raster logo exists, provide the highest-resolution original and explain its intended printed size.",
          "Share separate approved versions for light and dark backgrounds. Include a version without a tagline if the design has limited room. Do not rely on a screenshot copied from a social media profile, and do not assume a white rectangle behind a logo is part of the approved artwork. Confirm that you own or have permission to use every logo, graphic and typeface that you submit."
        ],
        "bullets": [
          "Original vector logo or high-resolution source image",
          "Approved light-background and dark-background variants",
          "Brand color references, brand guide and any clear-space rules",
          "Exact spelling, capitalization and approved wording",
          "Written notes identifying any artwork that must not be modified"
        ]
      },
      {
        "title": "3. Specify the colors as clearly as possible",
        "paragraphs": [
          "A brand color displayed on a phone is not a reliable physical color sample. Screen brightness, photographic lighting, inks, fabric coatings and printing methods can affect the apparent shade. Write down any available Pantone, CMYK or other brand reference values and provide the brand guide or physical color reference if color matching is especially important.",
          "Separate the desired base fabric colors from the printed artwork colors. Ask which colors and decoration methods are available for the proposed design. Discuss acceptable differences before approving production, especially when an inflatable will stand alongside existing signage or branded equipment. A digital rendering is useful for comparing the layout but is not a guarantee of an exact physical color match."
        ]
      },
      {
        "title": "4. Mark the logo position on the proposed shape",
        "photos": [
          "design-02",
          "design-05"
        ],
        "paragraphs": [
          "A flat logo can appear different when placed on an inflated structure. Curved surfaces, panel joins, seams, mesh and moving parts can change the visible proportions. Use a drawing of the proposed product to identify the intended location, viewing direction and approximate artwork dimensions. If the design has multiple sides, mark each side separately rather than writing only 'logo on the front'.",
          "For a bounce house, the front entrance or upper banner might be a possible visual area, depending on the configuration. For a promotional inflatable, the best position may be a broad panel visible from the primary approach. Ask the manufacturer to assess which areas are suitable without interfering with mesh, access points, labels or functional construction. The example drawings show how product shape and panel layout can be discussed; they are not specifications for a particular branded order."
        ]
      },
      {
        "title": "5. Agree on the method before approving the design",
        "photos": [
          "production-detail-03"
        ],
        "paragraphs": [
          "Different projects may use different ways to incorporate artwork, such as specifying colored panels, printed fabric or separate branding components. Ask what can be produced on the selected material, how artwork is applied, whether it is permanent or removable, and how the choice affects appearance, cleaning and repair arrangements.",
          "If a rental operator wants to serve customers under different event themes, discuss whether a separate removable branding solution is appropriate. Confirm its intended attachment method with the supplier; do not add unapproved modifications after delivery. The workshop detail below illustrates construction considerations, not a promise that any particular printing method is offered on every model."
        ]
      },
      {
        "title": "6. Review the artwork proof as a complete package",
        "paragraphs": [
          "Before authorizing production, review the agreed product design and artwork proof together. Confirm that the drawing represents the correct product shape, dimensions, color combinations, logo orientation and placement. Make sure you have reviewed every side that will carry branding, including any areas that are visible in photographs.",
          "Name the final approved files clearly and keep the approval record with your quotation. If you later request a new color or a different logo size, ask for a revised proof and confirmation of any changes to price or lead time. Where the appearance is important to an event deadline, discuss whether a material sample or additional proof is appropriate before production."
        ],
        "bullets": [
          "Correct logo version and wording on each side",
          "Agreed placement, orientation and artwork dimensions",
          "Desired base colors and approved artwork colors",
          "Branding method, included scope and any additional cost",
          "Final proof reference and written approval"
        ]
      },
      {
        "title": "7. Send a complete design brief with your quote request",
        "paragraphs": [
          "A useful brief includes the intended product, approximate inflated dimensions, quantity, use case, destination, target event or delivery date, and the artwork information above. Attach a reference image or share an accessible link to the original artwork. Explain which features are essential and which may be adjusted to suit the manufacturing process.",
          "For a FENVI custom inflatable, begin with the product collection closest to your idea or use the custom project enquiry. We can discuss the proposed design and artwork requirements with you before confirming the order specification. Sending a clear brief early helps avoid unnecessary revisions and gives you a better basis for comparing quotations."
        ]
      }
    ],
    "links": [
      {
        "label": "Explore event and custom inflatables",
        "href": "/collections/event-inflatables/"
      },
      {
        "label": "View design projects and workshop materials",
        "href": "/gallery/#design-inspiration"
      },
      {
        "label": "Start a custom inflatable project",
        "href": "/quote/?mode=custom"
      }
    ],
    "related": [
      "import-bounce-houses-from-china",
      "pvc-vs-oxford-bounce-houses",
      "commercial-bounce-house-cost"
    ]
  },
  {
    slug:'import-bounce-houses-from-china',category:'buying',
    title:'How to Import Bounce Houses from China: A Buyer’s Checklist',
    description:'Plan your first inflatable order with a practical checklist for supplier selection, design approval, product documents, inspection and international delivery.',
    image:'/fenvi-assets/marketing/design-studio.webp',alt:'Concept illustration of inflatable product planning and design',
    intro:'Importing bounce houses starts before you place an order. Agree on the intended use, technical specification, documents, production schedule and delivery responsibilities in writing. That gives you a clear basis for reviewing the finished equipment and planning its arrival.',
    sections:[
      {title:'1. Define what you need to buy',paragraphs:['Start with the product category, available venue space, intended users, expected frequency of use and your delivery destination. Share photographs or a design brief if you want custom colors, shapes or logos. Confirm all artwork rights before asking a supplier to reproduce a brand or character.'],bullets:['Product type, quantity and overall dimensions','Intended commercial or private use and venue conditions','Preferred material and design options','Destination country, postcode and required delivery window']},
      {title:'2. Check the supplier and product scope',photos:['factory-01'],paragraphs:['Confirm the business identity and ask who is responsible for design, manufacturing, inspection and the shipment. Request written information for the proposed model, not simply a generic certificate or attractive sample picture. Product requirements differ across markets and applications; verify the applicable rules with the relevant local authority or qualified professional before ordering.','Ask which documents, instructions, labels and supporting test records are available for the specific equipment and inflation system. Check their scope, model identifiers and validity rather than treating a document for another item as proof of conformity.']},
      {title:'3. Approve the order before production',paragraphs:['Review the proposed design, dimensions, material, branding, compatible equipment and included accessories. Document the approved specification and agree on production milestones, payment terms, remedy for nonconforming goods and inspection arrangements. Retain the final approval and any changes in writing.']},
      {title:'4. Review the finished product and packing',photos:['packing-07'],paragraphs:['Agree what evidence you need before dispatch. Depending on the equipment and order, ask for relevant inspection records, photographs, a video of the finished unit and a packing list. Check the model, agreed accessories, number of packages, gross weight and packed dimensions. These details help you compare freight options and prepare for receiving the goods.']},
      {title:'5. Confirm delivery and receipt',paragraphs:['Agree the named destination and delivery term, then ask the supplier or logistics provider what is included, what documents are required and which tracking updates will be available. Customs inspections, carrier schedules and last-mile delivery can affect arrival dates. Plan a buffer for any fixed event.','On receipt, check the packages and contents against the order documents. Follow the manufacturer’s instructions and arrange any applicable local inspection before putting the equipment into service. Report discrepancies promptly with photographs and order references.']},
    ],
    links:[{label:'Explore inflatable product collections',href:'/catalog/'},{label:'Learn about manufacturing and inspection',href:'/about/#manufacturing'}],
    related:['commercial-bounce-house-cost','ddp-shipping-inflatables','pvc-vs-oxford-bounce-houses'],
  },
  {
    slug:'pvc-vs-oxford-bounce-houses',category:'materials',
    title:'PVC vs Oxford Fabric: Which Bounce House Fits Your Use?',
    description:'Compare PVC-coated fabric and Oxford fabric inflatable configurations for expected use, weight, maintenance, construction and purchase decisions.',
    image:'/fenvi-assets/marketing/production-concept.webp',alt:'Concept illustration of inflatable fabric production',
    intro:'Material choice is part of the overall design, not a stand-alone quality label. PVC-coated fabric and Oxford fabric constructions can serve different purposes, and some inflatables combine materials in different areas. Choose a specification that is appropriate for the model, users, intended conditions and applicable requirements.',
    sections:[
      {title:'What is PVC-coated fabric?',photos:['production-detail-03'],paragraphs:['PVC-coated fabric usually combines a textile reinforcement with a PVC coating. Heavier coated constructions are commonly considered for inflatable equipment that will experience repeated handling and commercial wear. Actual performance depends on the underlying textile, coating, material weight, seam construction, design and verification for the intended use.','A thickness value or material weight by itself does not establish the durability, strength or suitability of a finished inflatable. Ask for the actual proposed material and the evidence relevant to that equipment.']},
      {title:'What is Oxford fabric?',paragraphs:['Oxford describes a fabric weave or construction and may be offered in different fiber, denier and coating configurations. Certain lighter fabric constructions can be attractive where portability and packed volume are important. Their suitability for bouncing surfaces or frequent commercial operation must be confirmed for the particular design.','Some products use a PVC-coated bouncing surface with fabric in other areas. Ask the supplier to describe exactly where each material is used rather than assuming a mixed-material product is entirely PVC.']},
      {title:'Compare your requirements, not just the name',photos:['production-detail-05'],bullets:['Intended users, frequency of operation and indoor or outdoor venue','Material location, coating, weight or thickness and reinforcement details','Seams, stress points, compatible inflation system and applicable documentation','Packed weight, storage space, handling requirements and maintenance','Price for the agreed specification and available repair support']},
      {title:'Which material should a rental business choose?',paragraphs:['For regular commercial use, discuss a configuration designed for that duty cycle and the applicable local rules. If portability is the main concern, compare packed weight and handling with the proposed design requirements rather than selecting the lightest material automatically.','FENVI can discuss PVC and fabric options for your requested model. Confirm the material breakdown, construction, accessories, instructions and any applicable documentation in the quotation before approving production.']},
    ],
    links:[{label:'Compare inflatable collections',href:'/catalog/'},{label:'Explore customization options',href:'/#custom'}],
    related:['commercial-bounce-house-cost','import-bounce-houses-from-china','start-bounce-house-rental-business'],
  },
  {
    slug:'start-bounce-house-rental-business',category:'rental',
    title:'How to Start a Bounce House Rental Business: Equipment Planning',
    description:'Plan a first inflatable rental fleet around local customers, venue needs, transport, service costs and safe operation rather than buying equipment by appearance alone.',
    image:'/fenvi-assets/marketing/wedding.webp',alt:'Concept illustration of a white inflatable castle at a wedding venue',
    intro:'Your first inflatable rental fleet should reflect the events you expect to serve and the work required to deliver each booking. Start by researching local customers and operating requirements, then choose equipment that fits your venues, transport, staff and budget.',
    sections:[
      {title:'Choose a customer segment',photos:['pvc-09', 'oxford-01'],paragraphs:['Birthday parties, weddings, festivals and commercial events have different venue sizes, presentation needs and service expectations. Speak to local venues and event organizers, review public rental listings and consider seasonal demand. A white wedding castle, a colorful bouncer and a water slide serve different booking opportunities.'],bullets:['Wedding and celebration customers: consider presentation and venue access.','Family party customers: consider available space and intended users.','Event organizers: discuss the activity, capacity specifications and event logistics.']},
      {title:'Plan equipment, transport and storage',paragraphs:['List the inflated footprint, packed dimensions, gross weight and included accessories for each proposed unit. Check whether your transport, storage and trained staff can handle each booking and allow sufficient time for setup, collection, cleaning and inspection.','Before buying, verify the legal, insurance, training, inspection and operating requirements that apply to rental equipment in your area. Request product-specific instructions and documents, and arrange appropriate qualified support when required.']},
      {title:'Estimate the full business costs',paragraphs:['Separate one-time costs such as equipment purchases and initial business setup from recurring costs such as insurance, storage, advertising and administrative expenses. Estimate variable costs for each booking, including travel, labor, cleaning and maintenance.','A simple planning calculation divides fixed costs for a period by the expected contribution per booking, where contribution equals booking revenue minus its variable costs. If contribution is not positive, increased booking volume alone will not resolve that cost structure. Use your own currency, local prices and realistic scenarios; do not treat any estimate as guaranteed income.']},
      {title:'Start with a manageable fleet',paragraphs:['Avoid purchasing several units before understanding how they will be transported, operated, maintained and booked. Select models for demonstrated demand, compare complete quotations, and keep a record of each design, included accessories and documentation. Once operations are established, use actual booking and cost data to guide future purchases.','Tell FENVI about your events, target venues, preferred designs, delivery country and budget. We can discuss available configurations and custom manufacturing options for your first order or future replacement equipment.']},
    ],
    sources:[{label:'U.S. Small Business Administration: business planning and break-even analysis',url:'https://www.sba.gov/counseling/plan-your-business/'}],
    links:[{label:'Explore wedding castles',href:'/collections/wedding-castles/'},{label:'Compare bounce houses and combos',href:'/collections/bounce-houses/'},{label:'Explore water slides',href:'/collections/water-slides/'}],
    related:['commercial-bounce-house-cost','pvc-vs-oxford-bounce-houses','import-bounce-houses-from-china'],
  },
  {
    slug:'ddp-shipping-inflatables',category:'shipping',
    title:'DDP Shipping for Inflatables: What Buyers Should Know',
    description:'Understand Delivered Duty Paid shipping, what a named destination means, what to confirm in an inflatable quote and how to plan delivery around an event.',
    image:'/fenvi-assets/marketing/global-delivery.webp',alt:'Concept illustration of international freight and logistics',
    intro:'A delivered quotation can simplify the comparison of inflatable orders, but the delivery term and exact destination matter. When a supplier offers Delivered Duty Paid (DDP), check which location, goods, documents and services the agreement covers before accepting it.',
    sections:[
      {title:'What does DDP mean?',paragraphs:['Under ICC Incoterms® 2020, DDP places responsibility for delivery to the agreed destination, including the necessary export, transit and import clearance and applicable import duties and taxes, on the seller. The goods are made available at the named place on the arriving transport before unloading. The buyer normally arranges unloading.','DDP describes delivery responsibilities and the transfer of risk; by itself it does not establish the payment schedule, ownership transfer, warranty, product compliance or every remedy for a delayed delivery. Those matters should be agreed separately in the sales contract.']},
      {title:'Which information does a freight quotation need?',photos:['packing-06'],bullets:['Destination country, city, postcode and full intended receiving address','Product model, quantity, number of packages and gross packed weight','Packed dimensions and any pallet or crate requirements','Delivery access constraints and whether special unloading assistance is needed','Required delivery date and any customs or documentary requirements']},
      {title:'Compare freight options and responsibilities',photos:['packing-02'],paragraphs:['Express, air, rail and sea freight use different networks, cost structures and schedules. Obtain options suited to your shipment rather than relying on a generic shipping estimate. For larger equipment, confirm packaging, pallet or crate requirements and the actual freight calculation with the logistics provider.','For a fair comparison, ask each supplier for the same named delivery place and a written breakdown of the goods, agreed delivery term and included or excluded services. Confirm that the seller and logistics provider can legally arrange import clearance under the proposed term in your market. DDP availability depends on the product, route and destination.']},
      {title:'Plan for tracking and delivery dates',paragraphs:['Production, handover to the carrier, transport, customs processing and local delivery are different stages. Ask for an estimated timeline and the tracking or shipment evidence available for each stage. Customs inspections and route changes may affect schedules, even after dispatch.','For a wedding or fixed event, communicate the deadline before ordering and allow additional time for delivery, inspection and setup. If local stock is an option, ask for the current inventory and dispatch estimate rather than assuming a product is available.']},
    ],
    sources:[{label:'ICC Academy: DAP and DDP under Incoterms® 2020',url:'https://academy.iccwbo.org/incoterms/article/incoterms-2020-dap-or-ddp/'}],
    links:[{label:'Review international delivery options',href:'/about/#delivery'},{label:'Explore FENVI products',href:'/catalog/'}],
    related:['import-bounce-houses-from-china','commercial-bounce-house-cost','start-bounce-house-rental-business'],
  },
];

export const blogURL = post => `/blog/${post.slug}/`;
export const blogCategory = id => blogCategories.find(category => category.id===id)?.name ?? id;
export const readingMinutes = post => Math.max(1,Math.ceil([post.intro,...post.sections.flatMap(section=>[section.title,...(section.paragraphs||[]),...(section.bullets||[])])].join(' ').split(/\s+/).length/210));
