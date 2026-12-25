// FILE: src/Components/constants/products.js — every product of the public site and the details shown on its own page.
// Ranges (yarns, gauge, styles) are typical for this kind of garment; the exact specification of every style is agreed in the
// tech pack and the quotation. Edit the wording here — no code change needed. Photo keys: imageQueries.js.
export const PRODUCTS = [
  {
    slug: 'tank-tops', name: 'Tank tops', icon: 'GiTShirt', photo: 'product-tank',
    summary: 'Sleeveless knit tops, from basic rib tanks to openwork and lace-trim styles.',
    overview: 'Tank tops are the lightest pieces we source. They are made in fine gauges so that the garment sits close to the body and layers easily. We work on plain rib and jersey tanks as well as styles with pointelle panels, crochet trims or contrast binding.',
    yarns: ['Cotton', 'Cotton–viscose blends', 'Viscose–nylon blends', 'Cotton with a little elastane for stretch'],
    constructions: ['1×1 and 2×2 rib', 'Single jersey', 'Fully fashioned (shaped on the machine) or cut-and-sew'],
    gauge: 'Fine gauge, usually 12 to 14 gauge',
    styles: ['Wide or thin straps', 'Scoop, square, V and racer necklines', 'Rib or turned hems', 'Pointelle, lace or crochet trim'],
    fit: ['Slim', 'Regular', 'Cropped length'],
    finishing: ['Soft wash', 'Enzyme wash', 'Garment dye'],
    checks: ['Fibre content', 'Shrinkage after wash', 'Colour fastness']
  },
  {
    slug: 'tube-tops', name: 'Tube tops', icon: 'FiLayers', photo: 'product-tube',
    summary: 'Strapless stretch tops with a smooth, secure top edge.',
    overview: 'Tube tops depend on the stretch and recovery of the fabric, so yarn and elastic choice matter more here than on any other top. We develop the top edge, the ruching and any inner lining together with the factory, and test fit on a live model before approval.',
    yarns: ['Cotton–elastane', 'Viscose–nylon', 'Acrylic–nylon blends'],
    constructions: ['Stretch rib', 'Stretch jersey', 'Shirred or ruched panels'],
    gauge: 'Fine gauge, usually 12 to 14 gauge',
    styles: ['Plain bandeau', 'Ruched centre or side', 'Silicone or elastic grip at the top edge', 'Lined or unlined'],
    fit: ['Close fit', 'Cropped length', 'Longline'],
    finishing: ['Soft wash', 'Heat set for stable shape'],
    checks: ['Stretch and recovery', 'Seam strength at the top edge', 'Fibre content']
  },
  {
    slug: 'wide-leg-pants', name: 'Wide-leg pants', icon: 'GiTrousers', photo: 'product-pants',
    summary: 'Relaxed knit trousers with an elastic or drawcord waist.',
    overview: 'Knit wide-leg pants combine the comfort of knitwear with the shape of a woven trouser. The weight of the fabric decides how the leg falls, so we approve a full-size sample and a hanging test before the bulk is cut.',
    yarns: ['Cotton', 'Viscose blends', 'Acrylic and polyester blends', 'Cotton–polyester'],
    constructions: ['Rib', 'Interlock', 'Single jersey', 'French terry'],
    gauge: 'Medium to fine gauge, depending on the fabric weight',
    styles: ['Elastic or drawcord waist', 'Side pockets', 'Side slits or pleats', 'Full length and cropped length'],
    fit: ['Relaxed', 'High waist', 'Straight to extra wide leg'],
    finishing: ['Soft wash', 'Brushed or peached surface', 'Garment dye'],
    checks: ['Shrinkage in length and width', 'Pilling', 'Colour fastness']
  },
  {
    slug: 'skirts', name: 'Skirts', icon: 'FiTriangle', photo: 'product-skirt',
    summary: 'Knit skirts in mini, midi and maxi lengths.',
    overview: 'Skirts are made in rib, jersey or textured knits with a comfortable waistband. Length, sweep and waistband stretch are the points we check most closely, because small changes show quickly when the skirt is worn.',
    yarns: ['Cotton', 'Viscose blends', 'Acrylic blends', 'Fine wool blends'],
    constructions: ['Rib', 'Jersey', 'Pointelle and textured stitches', 'Pleated knit'],
    gauge: 'Fine to medium gauge',
    styles: ['Mini, midi and maxi length', 'A-line, straight and pleated shapes', 'Elastic or wide knit waistband', 'Side slit'],
    fit: ['Fitted', 'Flowing', 'High waist'],
    finishing: ['Soft wash', 'Steam pressing for pleats'],
    checks: ['Waistband recovery', 'Shrinkage', 'Fibre content']
  },
  {
    slug: 'maxi-dresses', name: 'Maxi dresses', icon: 'FiMoon', photo: 'product-dress',
    summary: 'Long knit dresses, sleeveless or with sleeves.',
    overview: 'Maxi dresses need a fabric that hangs well over a long length without stretching out. We test the drop of the fabric after a wash and hang test, and check the length of the finished garment against the size chart on several sizes.',
    yarns: ['Cotton', 'Viscose blends', 'Cotton–nylon', 'Acrylic blends'],
    constructions: ['Rib', 'Jersey', 'Pointelle', 'Textured or jacquard knit'],
    gauge: 'Fine to medium gauge',
    styles: ['Sleeveless, short or long sleeve', 'Tiered or straight body', 'Front or side slit', 'Tie waist or fitted waist'],
    fit: ['Body-skimming', 'Relaxed', 'Empire waist'],
    finishing: ['Soft wash', 'Enzyme wash', 'Hang-dry stabilised'],
    checks: ['Length change after wash', 'Seam slippage', 'Fibre content']
  },
  {
    slug: 'crochet-and-knit-crop-tops', name: 'Crochet and knit crop tops', icon: 'FiHeart', photo: 'product-bralette',
    summary: 'Short tops in crochet, openwork and fine knit stitches.',
    overview: 'These small garments carry a lot of detail: stitch pattern, edge finish, ties or hooks and sometimes a lining. We approve the stitch pattern on a swatch before sampling, then check the edges and fastenings on the first sample.',
    yarns: ['Cotton', 'Cotton–acrylic', 'Viscose', 'Mercerised cotton for a smoother look'],
    constructions: ['Crochet-look knit', 'Openwork stitch', 'Fine rib'],
    gauge: 'Fine gauge; crochet styles by hand or by machine, depending on the design',
    styles: ['Tie back or tie front', 'Hook and eye or clasp closure', 'Scalloped edge', 'Lined or unlined'],
    fit: ['Cropped', 'Close fit', 'Adjustable straps'],
    finishing: ['Light wash', 'Steam finishing to set the stitch'],
    checks: ['Stitch stability after wash', 'Strength of ties and fastenings', 'Fibre content']
  },
  {
    slug: 'pointelle-knits', name: 'Pointelle knits', icon: 'FiGrid', photo: 'product-pointelle',
    summary: 'Openwork patterns of small holes knitted into the fabric.',
    overview: 'Pointelle is made by moving stitches during knitting to form a pattern of small holes. It looks light and decorative and works for tops, sweaters, cardigans and skirts. The pattern repeat has to line up across the body and sleeves, so we check placement carefully on the first sample.',
    yarns: ['Cotton', 'Viscose', 'Acrylic', 'Cotton–acrylic blends'],
    constructions: ['Flat-knit pointelle on jersey or rib ground', 'Ladder, eyelet, scallop and floral repeats'],
    gauge: 'Fine to medium gauge, usually 7 to 12 gauge',
    styles: ['All-over pattern', 'Pattern panels or borders', 'Pointelle with rib trims'],
    fit: ['Regular', 'Relaxed', 'Cropped'],
    finishing: ['Light wash', 'Steam relaxing to open the pattern'],
    checks: ['Pattern alignment', 'Stitch distortion after wash', 'Pilling']
  },
  {
    slug: 'boucle-and-textured-knits', name: 'Bouclé and textured knits', icon: 'GiYarn', photo: 'product-boucle',
    summary: 'Looped, fluffy and slub-yarn knits with a strong surface texture.',
    overview: 'Bouclé and other textured yarns give a soft, heavy hand and a distinct surface. They also pill and snag more easily than smooth yarns, so we test them early and agree the finish with the buyer before bulk production.',
    yarns: ['Polyester and acrylic bouclé', 'Wool-blend bouclé', 'Chenille', 'Cotton slub'],
    constructions: ['Plain jersey stitch in textured yarn', 'Rib', 'Jacquard in textured yarn'],
    gauge: 'Coarse to medium gauge, usually 3 to 7 gauge',
    styles: ['Pullovers and cardigans', 'Co-ord tops and skirts', 'Cropped and boxy shapes'],
    fit: ['Boxy', 'Relaxed', 'Regular'],
    finishing: ['Light brushing', 'Anti-pilling finish where the yarn needs it'],
    checks: ['Pilling and snagging', 'Fibre content', 'Shape retention after wash']
  },
  {
    slug: 'stripes-and-jacquards', name: 'Stripes and jacquards', icon: 'FiMenu', photo: 'product-stripes',
    summary: 'Yarn-dyed stripes and patterned jacquard knits.',
    overview: 'Stripes and jacquards are built from several yarn colours. Colour matching is the main work: each colour goes through lab-dip approval, and the stripe sequence and pattern placement are checked on the sample before production.',
    yarns: ['Cotton', 'Acrylic', 'Cotton–acrylic', 'Wool blends'],
    constructions: ['Yarn-dyed stripes', 'Engineered stripes', 'Machine jacquard', 'Intarsia blocks'],
    gauge: 'Medium gauge, usually 5 to 12 gauge',
    styles: ['Even and uneven stripes', 'All-over jacquard patterns', 'Border and yoke patterns', 'Contrast trims'],
    fit: ['Regular', 'Relaxed', 'Cropped'],
    finishing: ['Wash with colour-bleed control', 'Steam pressing'],
    checks: ['Colour fastness to wash and rubbing', 'Pattern placement', 'Colour matching to approved lab dips']
  },
  {
    slug: 'rib-knits', name: 'Rib knits', icon: 'FiColumns', photo: 'product-rib',
    summary: 'Stretchy ribbed fabric for tops, dresses and sets.',
    overview: 'Rib is a favourite for fitted garments because it stretches widely and recovers well. Fine rib gives a smooth, clean line; wide rib gives a thicker, more visible texture. We check stretch and recovery, because a rib that does not recover bags out quickly.',
    yarns: ['Cotton', 'Cotton–elastane', 'Viscose blends', 'Acrylic blends'],
    constructions: ['1×1 rib', '2×2 rib', 'Wide and mixed rib', 'Rib with pointelle or cable detail'],
    gauge: 'Fine to medium gauge',
    styles: ['Tops and tanks', 'Dresses and skirts', 'Cardigans', 'Co-ord sets'],
    fit: ['Slim', 'Regular', 'Cropped'],
    finishing: ['Soft wash', 'Heat setting for stable width'],
    checks: ['Stretch and recovery', 'Shrinkage', 'Fibre content']
  },
  {
    slug: 'co-ord-sets', name: 'Co-ord sets', icon: 'FiLink', photo: 'product-coord',
    summary: 'Matching tops and bottoms made and packed as one set.',
    overview: 'A set has to match in colour and texture between its pieces, so both pieces are made from the same yarn lot and dyed together. We also keep the size ratio and the packing of the set under one control, so the buyer receives complete sets.',
    yarns: ['Cotton', 'Viscose blends', 'Acrylic blends', 'Textured yarns'],
    constructions: ['Rib', 'Jersey', 'Pointelle', 'Textured knit'],
    gauge: 'Fine to medium gauge, the same for both pieces',
    styles: ['Top and skirt', 'Top and pants', 'Cardigan and tank', 'Sweater and shorts'],
    fit: ['Matching fit for both pieces', 'Relaxed or fitted sets'],
    finishing: ['Both pieces washed and finished together'],
    checks: ['Colour match between pieces', 'Size ratio of the set', 'Fibre content']
  },
  {
    slug: 'sweaters-and-cardigans', name: 'Sweaters and cardigans', icon: 'FiSun', photo: 'product-sweater',
    summary: 'Pullovers and cardigans, our core product.',
    overview: 'Sweaters and cardigans are the main product of the company. They cover everything from fine-gauge cotton tops to chunky cable knits. Each style goes through the full sample sequence: proto, fit, lab dip, pre-production and top-of-production samples, with the buyer’s comment recorded at every step.',
    yarns: ['Cotton', 'Acrylic', 'Wool blends', 'Viscose blends', 'Cotton–acrylic'],
    constructions: ['Plain, rib and purl stitches', 'Cable and aran patterns', 'Jacquard and intarsia', 'Pointelle and textured stitches'],
    gauge: 'From 3 gauge (chunky) to 12 gauge (fine)',
    styles: ['Crew, V and polo necks', 'Cardigans with buttons or open front', 'Cropped, boxy and longline shapes', 'Patch pockets and rib trims'],
    fit: ['Regular', 'Oversized', 'Cropped', 'Slim'],
    finishing: ['Soft wash', 'Steam pressing', 'Brushing where required'],
    checks: ['Pilling', 'Shrinkage and measurements after wash', 'Fibre content', 'Needle detection']
  }
];

export const PRODUCT_COMMON = {
  trims: ['Main label and size label', 'Care and fibre-content label', 'Hang tag and price ticket', 'Buttons, zippers or drawcords where the style needs them'],
  packing: ['Each piece folded and packed in its own polybag', 'Cartons packed by the size and colour ratio of the order', 'Shipping marks on every carton', 'Packing list matched to the cartons'],
  needed: ['A tech pack, or a reference photo or sample', 'Quantity per colour and size', 'Target price', 'Delivery month', 'Labelling and packing requirements'],
  flow: [['Costing', 'Yarn, knitting, trims and making cost for the style.'], ['Samples', 'Proto, fit, lab dip and pre-production samples, each approved in writing.'], ['Order', 'PO placed with the chosen factory under a sales contract.'], ['Production', 'Yarn, knitting, linking and finishing followed, then inspected.'], ['Shipment', 'Booking, invoice, packing list and bill of lading prepared.']],
  note: 'Minimum quantity and lead time depend on the style and are confirmed in the quotation.'
};
export const productBySlug = (s) => PRODUCTS.find((p) => p.slug === s);