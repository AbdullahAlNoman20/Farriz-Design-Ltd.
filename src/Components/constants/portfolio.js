// FILE: src/Components/constants/portfolio.js   all text of the public home page (edit the wording here, no code change needed)
// Photo keys refer to src/Components/constants/imageQueries.js.
export const PORTFOLIO = {
  hero: {
    eyebrow: "Buying house · United States and Bangladesh",
    title: "Knitwear sourcing from Bangladesh for US buyers",
    text: "Farriz Design Ltd. works between US buyers and Bangladeshi knitwear factories. We take a design brief through costing, sampling and approvals, place the order with a factory, follow production, and arrange the shipment.",
    cta1: "Contact us",
    cta2: "Staff sign in",
  },
  about: {
    title: "Who we are",
    paras: [
      "Farriz Design Ltd. is a buying house for sweaters and other knitwear. Our US office deals with the buyer: inquiries, price negotiation, purchase orders and feedback on samples.",
      "Our Bangladesh office does the technical and factory work: tech packs, bills of materials, measurement sheets, block patterns, sourcing, sample making and quality control.",
    ],
    points: [
      "Inquiries and price negotiation handled by the US office",
      "Tech pack, BOM and measurements prepared in Bangladesh",
      "Factory chosen by comparing written quotations",
      "Every sample and trim approval recorded with its date",
    ],
  },
  products: [
    ["product-tank", "Tank tops"],
    ["product-tube", "Tube tops"],
    ["product-pants", "Wide-leg pants"],
    ["product-skirt", "Skirts"],
    ["product-dress", "Maxi dresses"],
    ["product-bralette", "Crochet and knit crop tops"],
    ["product-pointelle", "Pointelle knits"],
    ["product-boucle", "Bouclé and textured knits"],
    ["product-stripes", "Stripes and jacquards"],
    ["product-rib", "Rib knits"],
    ["product-coord", "Co-ord sets"],
    ["product-sweater", "Sweaters and cardigans"],
  ],
  services: [
    {
      photo: "service-design",
      title: "Product development",
      text: "We turn sketches and reference garments into tech packs, knit-downs, yarn proposals and first samples.",
    },
    {
      photo: "service-quality",
      title: "Production follow-up and quality",
      text: "Pre-production meetings, inline and final inspections, and daily output follow-up at the factory.",
    },
    {
      photo: "service-cost",
      title: "Costing",
      text: "Yarn, knitting, trims and making cost worked out per piece, with factory quotations compared side by side.",
    },
    {
      photo: "service-compliance",
      title: "Approvals and compliance",
      text: "Care label, shipping mark, poly bag, price ticket and trim card approvals followed until the buyer signs them off.",
    },
    {
      photo: "service-samples",
      title: "Sample management",
      text: "Fit, lab dip, pre-production, top-of-production and salesman samples, each with its sending date and buyer comment.",
    },
    {
      photo: "service-logistics",
      title: "Shipment and documents",
      text: "Booking, commercial invoice, packing list and bill of lading prepared and followed until delivery.",
    },
  ],
  steps: [
    {
      title: "Inquiry and design brief",
      text: "The buyer sends a brief, reference or tech pack with a target price and quantity.",
    },
    {
      title: "Costing and negotiation",
      text: "We cost the style and agree the price with the buyer.",
    },
    {
      title: "Sampling and approval",
      text: "Fit, lab dip and pre-production samples go to the buyer until each is approved.",
    },
    {
      title: "Purchase order and factory contract",
      text: "The buyer’s PO is placed with the chosen factory under a sales contract.",
    },
    {
      title: "Production and inspection",
      text: "We follow yarn, knitting, linking and finishing, and inspect before shipment.",
    },
    {
      title: "Shipment and documents",
      text: "Goods are booked, shipped and the export documents are sent to the buyer.",
    },
  ],
  buyers: ["CITI TRENDS", "RAINBOW", "GABES"],
  markets: [
    "United States",
    "Canada",
    "United Kingdom",
    "Germany",
    "Colombia",
    "UAE",
  ],
  compliance: [
    "Coordination of social-compliance audits",
    "Follow-up of fibre content, wash and pilling tests",
    "Approval of trims, labels and packaging",
    "Needle-detection and AQL inspection reports",
  ],
  cta: {
    title: "Contact us",
    text: "Send us your tech pack or design brief with the quantity you have in mind. We will reply with a costing and a sampling plan.",
  },
};
