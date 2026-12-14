// FILE: src/Components/constants/schema/orderFields.js
// The ORDER is the single source of truth. Every field defined here can be inherited by any other
// sheet (Tech Pack, BOM, Costing, Samples, Shipment …). Fill once → appears everywhere.
// If the order value is later corrected, services/sync.js updates every linked sheet and notifies
// users with "was X → now Y".
import { T, A, D, I, N, S, R, sec } from './helpers';

export const OF = {
  orderNo: T('orderNo', 'Order No.', { readOnly: true, placeholder: 'Auto generated' }),
  poNo: T('poNo', 'Buyer PO No.', { required: true }),
  orderTitle: T('orderTitle', 'Order Title'),
  status: S('status', 'Order Status', 'orderStatus', { default: 'Draft' }),
  buyerId: R('buyerId', 'Buyer / Customer', 'buyers', { required: true, quick: true }),
  brand: T('brand', 'Brand / Label'),
  dept: S('dept', 'Department', 'departments'),
  season: S('season', 'Season', 'seasons'),
  year: S('year', 'Year', 'years'),
  usMerchandiserId: R('usMerchandiserId', 'US Merchandiser', 'users', { refFilter: (u) => u.role === 'us_office' || u.role === 'admin' }),
  bdMerchandiserId: R('bdMerchandiserId', 'BD Merchandiser', 'users', { refFilter: (u) => u.role === 'bd_office' || u.role === 'admin' }),
  factoryId: R('factoryId', 'Factory', 'factories', { quick: true }),
  styleNo: T('styleNo', 'Style No.', { required: true }),
  itemDescription: T('itemDescription', 'Item Description / Fabrication', { span: 2 }),
  content: T('content', 'Content / Composition'),
  gauge: S('gauge', 'Gauge', 'gauges'),
  yarnCount: T('yarnCount', 'Yarn Count / Ends'),
  stitch: T('stitch', 'Stitch'),
  ogWeight: T('ogWeight', 'OG Weight', { placeholder: 'e.g. 10 lbs / dz' }),
  gsm: T('gsm', 'GSM'),
  fit: T('fit', 'Fit'),
  colorWay: T('colorWay', 'Colour(s)'),
  pantone: T('pantone', 'Pantone'),
  sizeRange: T('sizeRange', 'Size Range'),
  itemImage: I('itemImage', 'Item Image / Picture'),
  currency: S('currency', 'Currency', 'currencies', { default: 'USD' }),
  incoterm: S('incoterm', 'Incoterm', 'incoterms', { default: 'FOB' }),
  paymentMode: S('paymentMode', 'Payment Mode', 'paymentModes'),
  paymentTerms: S('paymentTerms', 'Payment Terms', 'paymentTerms'),
  bankAccountId: R('bankAccountId', 'Bank Account', 'bankAccounts', { quick: true }),
  contractDate: D('contractDate', 'Contract Date'),
  expiryDate: D('expiryDate', 'Expiry Date'),
  negotiationDays: N('negotiationDays', 'Negotiation Period (days)', { default: 15 }),
  consignee: T('consignee', 'Consignee'),
  notifyParty: T('notifyParty', 'Notify Party'),
  portLoading: T('portLoading', 'Port of Loading', { default: 'Chattogram, Bangladesh' }),
  portDischarge: T('portDischarge', 'Port of Discharge'),
  shipmentMode: S('shipmentMode', 'Shipment Mode', 'shipmentModes'),
  shipmentDate: D('shipmentDate', 'Buyer Shipment Date'),
  factoryExDate: D('factoryExDate', 'Factory Ex-factory Date'),
  inHandDate: D('inHandDate', 'In-hand Date (US)'),
  specialInstruction: A('specialInstruction', 'Special Instruction'),
  remarks: A('remarks', 'Remarks'),
  // computed on the order itself; dependents may inherit them
  totalQty: N('totalQty', 'Total Qty', { readOnly: true }),
  totalValue: N('totalValue', 'Total Value', { readOnly: true }),
  avgPrice: N('avgPrice', 'Average Unit Price', { readOnly: true })
};

// helper: pick order fields as *inheriting* fields for a dependent sheet
export const inh = (keys, overrides = {}) =>
  keys.map((k) => {
    const base = OF[k];
    if (!base) throw new Error(`Unknown order field: ${k}`);
    return { ...base, inherit: true, required: false, readOnly: false, ...(overrides[k] || {}) };
  });

// every dependent sheet starts with this selector → choosing an Order auto-fills all inheriting fields
export const orderLink = (o = {}) =>
  R('orderId', 'Order / PO', 'orders', { required: true, orderLink: true, span: 2, ...o });

export const ORDER_INHERIT_KEYS = Object.keys(OF);

export const orderSections = [
  sec('Order identity', [OF.orderNo, OF.poNo, OF.orderTitle, OF.status, OF.buyerId, OF.brand, OF.dept, OF.season, OF.year, OF.usMerchandiserId, OF.bdMerchandiserId, OF.factoryId]),
  sec('Product details', [OF.styleNo, OF.itemDescription, OF.content, OF.gauge, OF.yarnCount, OF.stitch, OF.ogWeight, OF.gsm, OF.fit, OF.colorWay, OF.pantone, OF.sizeRange, OF.itemImage]),
  sec('Commercial terms', [OF.currency, OF.incoterm, OF.paymentMode, OF.paymentTerms, OF.bankAccountId, OF.contractDate, OF.expiryDate, OF.negotiationDays, OF.consignee, OF.notifyParty, OF.portLoading, OF.portDischarge, OF.shipmentMode]),
  sec('Key dates', [OF.shipmentDate, OF.factoryExDate, OF.inHandDate]),
  sec('Notes', [OF.specialInstruction, OF.remarks])
];
