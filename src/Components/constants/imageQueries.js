// FILE: src/Components/constants/imageQueries.js
// Search phrase for every photo used in the app. `npm run images` reads this list, asks Unsplash for the best match
// and saves the result in public/data/images.json. To change a photo: edit its phrase (or add `pick: 2` to take the
// third result instead of the first) and run `npm run images -- --only=<key>`.
export const IMAGE_QUERIES = {
  hero: { q: 'knitted fabric macro texture', orientation: 'landscape' },
  about: { q: 'flat knitting machine close up', orientation: 'landscape' },
  compliance: { q: 'fabric inspection quality control textile', orientation: 'landscape' },
  login: { q: 'wool knit fabric texture close up', orientation: 'landscape' },
  'fabric-yarn': { q: 'yarn cones textile spools', orientation: 'landscape' },

  'product-tank': { q: 'knit tank top', orientation: 'squarish' },
  'product-tube': { q: 'knitted tube top', orientation: 'squarish' },
  'product-pants': { q: 'wide leg knit trousers', orientation: 'squarish' },
  'product-skirt': { q: 'knitted midi skirt', orientation: 'squarish' },
  'product-dress': { q: 'knit maxi dress', orientation: 'squarish' },
  'product-bralette': { q: 'crochet knit crop top', orientation: 'squarish' },
  'product-pointelle': { q: 'pointelle knit sweater', orientation: 'squarish' },
  'product-boucle': { q: 'boucle knit sweater', orientation: 'squarish' },
  'product-stripes': { q: 'striped knit sweater', orientation: 'squarish' },
  'product-rib': { q: 'ribbed knit top', orientation: 'squarish' },
  'product-coord': { q: 'knit co-ord set', orientation: 'squarish' },
  'product-sweater': { q: 'cardigan sweater knitwear', orientation: 'squarish' },

  'service-design': { q: 'fashion designer sketching garment', orientation: 'landscape' },
  'service-quality': { q: 'clothing quality control inspector', orientation: 'landscape' },
  'service-cost': { q: 'costing calculator desk papers', orientation: 'landscape' },
  'service-compliance': { q: 'checklist clipboard audit documents', orientation: 'landscape' },
  'service-samples': { q: 'fabric swatches color samples', orientation: 'landscape' },
  'service-logistics': { q: 'container port cargo shipping', orientation: 'landscape' },

  'dash-admin': { q: 'office meeting table team', orientation: 'landscape' },
  'dash-us-office': { q: 'new york city office buildings', orientation: 'landscape' },
  'dash-bd-office': { q: 'dhaka bangladesh city', orientation: 'landscape' },
  'dash-factory': { q: 'sewing factory workers garment', orientation: 'landscape' },
  'dash-accounts': { q: 'accountant desk ledger calculator', orientation: 'landscape' },
  'dash-hr': { q: 'human resources interview office', orientation: 'landscape' }
};

// A picture for an order that has no uploaded item image: pick a reference photo from the item text.
const RULES = [[/cardigan|sweater|pullover|jumper|knit top/i, 'product-sweater'], [/dress/i, 'product-dress'], [/skirt/i, 'product-skirt'], [/pant|trouser/i, 'product-pants'], [/tank|cami/i, 'product-tank'], [/tube/i, 'product-tube'], [/stripe/i, 'product-stripes'], [/rib/i, 'product-rib'], [/co-?ord|set/i, 'product-coord']];
export const referencePhotoKey = (order = {}) => {
  const text = `${order.itemDescription || ''} ${order.orderTitle || ''} ${order.dept || ''}`;
  const hit = RULES.find(([re]) => re.test(text));
  return hit ? hit[1] : 'product-sweater';
};