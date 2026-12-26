// FILE: src/Components/constants/portfolio.js — text of the public home page (edit the wording here, no code change needed)
// Products are in products.js. Photo keys refer to imageQueries.js. Icon names are the ones known to Components/Shared/Icon.jsx.
export const PORTFOLIO = {
  hero: {
    eyebrow: 'Buying house · United States and Bangladesh',
    title: 'Knitwear sourcing from Bangladesh for US buyers',
    text: 'Farriz Design Ltd. works between US buyers and Bangladeshi knitwear factories. We take a design brief through costing, sampling and approvals, place the order with a factory, follow production, and arrange the shipment.',
    cta1: 'Contact us', cta2: 'Staff sign in'
  },
  orbit: [
    { icon: 'GiTShirt', label: 'Tops and sweaters', text: 'Tank tops, tube tops, sweaters and cardigans.' },
    { icon: 'GiTrousers', label: 'Pants', text: 'Wide-leg knit pants and matching bottoms for co-ord sets.' },
    { icon: 'GiYarn', label: 'Yarn', text: 'Yarn quality, shade and lab-dip approval before knitting starts.' },
    { icon: 'GiSewingMachine', label: 'Knitting and making', text: 'Knitting, linking and finishing at the factory, followed daily.' },
    { icon: 'GiRolledCloth', label: 'Fabric', text: 'Rib, jersey, pointelle, bouclé and jacquard knits.' },
    { icon: 'GiSewingNeedle', label: 'Samples', text: 'Fit, pre-production and top-of-production samples with the buyer’s comment recorded.' },
    { icon: 'FiTriangle', label: 'Skirts', text: 'Mini, midi and maxi knit skirts.' },
    { icon: 'FiMoon', label: 'Dresses', text: 'Maxi dresses, sleeveless or with sleeves.' }
  ],
  highlights: [
    { icon: 'FiGlobe', title: 'Two offices', text: 'US buyer desk and Bangladesh merchandising' },
    { icon: 'FiLayers', title: 'Style to shipment', text: 'Tech pack, BOM, samples, TNA, shipping' },
    { icon: 'FiCheckSquare', title: 'Approval tracking', text: 'Fit, lab dip, PP, TOP and trims' },
    { icon: 'FiShield', title: 'Recorded changes', text: 'Old and new value saved for every correction' }
  ],
  about: {
    title: 'Who we are',
    paras: [
      'Farriz Design Ltd. is a buying house for sweaters and other knitwear. Our US office deals with the buyer: inquiries, price negotiation, purchase orders and feedback on samples.',
      'Our Bangladesh office does the technical and factory work: tech packs, bills of materials, measurement sheets, block patterns, sourcing, sample making and quality control.'
    ],
    points: [
      ['FiUsers', 'Buyer desk in the US', 'Inquiries and price negotiation are handled by the US office.'],
      ['FiFileText', 'Technical work in Bangladesh', 'Tech pack, BOM and measurements are prepared by the Bangladesh team.'],
      ['FiSearch', 'Factory by quotation', 'The factory is chosen by comparing written quotations.'],
      ['FiCheckCircle', 'Dated approvals', 'Every sample and trim approval is recorded with its date.']
    ]
  },
  services: [
    { icon: 'FiPenTool', photo: 'service-design', title: 'Product development', text: 'We turn sketches and reference garments into tech packs, knit-downs, yarn proposals and first samples.', points: ['Tech pack and BOM', 'Yarn and stitch proposals', 'First sample'] },
    { icon: 'FiCheckCircle', photo: 'service-quality', title: 'Production follow-up and quality', text: 'Pre-production meetings, inline and final inspections, and daily output follow-up at the factory.', points: ['Pre-production meeting', 'Inline and final inspection', 'Daily output follow-up'] },
    { icon: 'FiDollarSign', photo: 'service-cost', title: 'Costing', text: 'Yarn, knitting, trims and making cost worked out per piece, with factory quotations compared side by side.', points: ['Cost per piece', 'Quotation comparison', 'Price agreed before commitment'] },
    { icon: 'FiClipboard', photo: 'service-compliance', title: 'Approvals and compliance', text: 'Care label, shipping mark, poly bag, price ticket and trim card approvals followed until the buyer signs them off.', points: ['Label and trim approvals', 'Test and audit follow-up', 'Approval dates recorded'] },
    { icon: 'FiBox', photo: 'service-samples', title: 'Sample management', text: 'Fit, lab dip, pre-production, top-of-production and salesman samples, each with its sending date and buyer comment.', points: ['Fit and lab dip', 'Pre-production and TOP', 'Buyer comments recorded'] },
    { icon: 'FiTruck', photo: 'service-logistics', title: 'Shipment and documents', text: 'Booking, commercial invoice, packing list and bill of lading prepared and followed until delivery.', points: ['Booking and invoice', 'Packing list', 'Bill of lading follow-up'] }
  ],
  advantages: [
    { icon: 'FiLink2', title: 'One record per order', text: 'The order is entered once. Tech pack, BOM, samples and shipment sheets pick their details from it.', tone: 'brand' },
    { icon: 'FiSliders', title: 'Factory choice per style', text: 'Each style goes to the factory that fits it best, compared on price, lead time and capability.', tone: 'accent' },
    { icon: 'FiEye', title: 'Clear status', text: 'Approvals, dates and corrections are recorded on the order, so its status can be shared whenever the buyer asks.', tone: 'teal' },
    { icon: 'FiTrendingDown', title: 'Costing before commitment', text: 'Yarn, trims and making cost are worked out before the price is agreed.', tone: 'navy' }
  ],
  steps: [
    { icon: 'FiInbox', title: 'Inquiry and design brief', text: 'The buyer sends a brief, reference or tech pack with a target price and quantity.', photo: 'service-design' },
    { icon: 'FiDollarSign', title: 'Costing and negotiation', text: 'We cost the style and agree the price with the buyer.', photo: 'service-cost' },
    { icon: 'FiBox', title: 'Sampling and approval', text: 'Fit, lab dip and pre-production samples go to the buyer until each is approved.', photo: 'service-samples' },
    { icon: 'FiFileText', title: 'PO and factory contract', text: 'The buyer’s PO is placed with the chosen factory under a sales contract.', photo: 'service-compliance' },
    { icon: 'GiSewingMachine', title: 'Production and QC', text: 'We follow yarn, knitting, linking and finishing, and inspect before shipment.', photo: 'service-quality' },
    { icon: 'FiTruck', title: 'Shipment and documents', text: 'Goods are booked and shipped, and the export documents are sent to the buyer.', photo: 'service-logistics' }
  ],
  why: [
    { icon: 'FiSearch', title: 'Own quality control', text: 'QC follow-up from yarn in-house to final inspection.' },
    { icon: 'FiPackage', title: 'Supply chain support', text: 'Yarn, trims, labels and packing sourced and approved in time.' },
    { icon: 'FiBarChart2', title: 'Costs you can check', text: 'A cost breakdown for every style, so price talks rest on facts.' },
    { icon: 'FiUsers', title: 'One team, two offices', text: 'The US and Bangladesh teams work from the same order record.' }
  ],
  faq: [
    ['What should we send to get a quotation?', 'A tech pack or a design brief with a reference photo or sample, the quantity per colour, the target price and the delivery month. If you only have a reference garment, we can prepare the tech pack.'],
    ['Which samples do you handle?', 'Fit, lab dip, pre-production, top-of-production and salesman samples. Each one is recorded with the date it was sent, the date the buyer received it, and the buyer’s comment.'],
    ['How do you choose the factory?', 'We ask suitable factories for written quotations, compare price, lead time and capability for the style, and place the order with the one that fits best.'],
    ['How do we follow an order?', 'Every order has a tracker showing sample status, production milestones, compliance approvals and shipments. We can share its status whenever you ask.'],
    ['Where are you located?', 'We have an office in the United States for buyer communication and an office in Bangladesh for technical work and factory follow-up. Addresses are in the contact section.']
  ],
  buyers: ['CITI TRENDS', 'RAINBOW', 'GABES'],
  markets: ['United States', 'Canada', 'United Kingdom', 'Germany', 'Colombia', 'UAE'],
  compliance: ['Coordination of social-compliance audits', 'Follow-up of fibre content, wash and pilling tests', 'Approval of trims, labels and packaging', 'Needle-detection and AQL inspection reports'],
  cta: { title: 'Contact us', text: 'Send us your tech pack or design brief with the quantity you have in mind. We will reply with a costing and a sampling plan.' }
};