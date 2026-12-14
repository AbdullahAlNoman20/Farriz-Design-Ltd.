// FILE: src/Components/constants/schema/entities.core.js  — masters + US Office
import { T, A, N, M, P, D, S, R, I, F, B, E, PH, C, CM, sec, gcol, grid, entity, num, round, sumRows } from './helpers';
import { OF, orderSections, orderLink } from './orderFields';

const lineTotal = (r) => round(num(r.qty) * num(r.unitPrice));

/* ───────────────────────────── MASTERS ───────────────────────────── */
export const buyers = entity({
  key: 'buyers', slug: 'buyers', module: 'masters', label: 'Buyer', plural: 'Buyers', icon: 'FiUsers', quick: true,
  autoNo: { field: 'code', prefix: 'BYR-', pad: 3 }, display: (r) => r.name,
  statusField: 'status', searchFields: ['code', 'name', 'brand', 'contactPerson', 'country'],
  listColumns: ['code', 'name', 'brand', 'country', 'contactPerson', 'phone', 'paymentTerms', 'status'], filters: ['country', 'status'],
  sections: [
    sec('Buyer profile', [T('code', 'Buyer Code', { readOnly: true, placeholder: 'Auto' }), T('name', 'Buyer / Company Name', { required: true, span: 2 }), T('brand', 'Brands / Labels'), S('country', 'Country', 'countries'), T('city', 'City'), A('address', 'Address', { span: 3 }), I('logo', 'Logo')]),
    sec('Contact & commercial', [T('contactPerson', 'Contact Person'), E('email', 'Email'), PH('phone', 'Phone'), T('usOfficeRep', 'US Office Representative'), S('currency', 'Currency', 'currencies', { default: 'USD' }), S('paymentTerms', 'Payment Terms', 'paymentTerms'), N('creditDays', 'Credit Days'), S('openingBalanceType', 'Opening Balance Type', 'balanceTypes'), M('openingBalance', 'Opening Balance'), S('status', 'Status', 'activeStatus', { default: 'Active' }), A('remarks', 'Remarks')])
  ]
});

export const suppliers = entity({
  key: 'suppliers', slug: 'suppliers', module: 'masters', label: 'Supplier', plural: 'Suppliers', icon: 'FiTruck', quick: true,
  autoNo: { field: 'code', prefix: 'SUP-', pad: 3 }, display: (r) => r.name,
  statusField: 'status', searchFields: ['code', 'name', 'category', 'contactPerson'],
  listColumns: ['code', 'name', 'category', 'country', 'contactPerson', 'phone', 'status'], filters: ['category', 'status'],
  sections: [
    sec('Supplier profile', [T('code', 'Supplier Code', { readOnly: true, placeholder: 'Auto' }), T('name', 'Supplier Name', { required: true, span: 2 }), S('category', 'Category', 'supplierTypes'), S('country', 'Country', 'countries', { default: 'Bangladesh' }), A('address', 'Address', { span: 3 }), I('logo', 'Logo')]),
    sec('Contact & commercial', [T('contactPerson', 'Contact Person'), E('email', 'Email'), PH('phone', 'Phone'), S('paymentTerms', 'Payment Terms', 'paymentTerms'), S('openingBalanceType', 'Opening Balance Type', 'balanceTypes'), M('openingBalance', 'Opening Balance'), S('status', 'Status', 'activeStatus', { default: 'Active' }), A('remarks', 'Remarks')])
  ]
});

export const factories = entity({
  key: 'factories', slug: 'factories', module: 'masters', label: 'Factory', plural: 'Factories', icon: 'GiSewingMachine', quick: true,
  autoNo: { field: 'code', prefix: 'FAC-', pad: 3 }, display: (r) => r.name,
  statusField: 'status', searchFields: ['code', 'name', 'contactPerson', 'specialty'],
  listColumns: ['code', 'name', 'capacityPerMonth', 'machines', 'gauges', 'complianceStatus', 'rating', 'status'], filters: ['complianceStatus', 'status'],
  sections: [
    sec('Factory profile', [T('code', 'Factory Code', { readOnly: true, placeholder: 'Auto' }), T('name', 'Factory Name', { required: true, span: 2 }), A('address', 'Address', { span: 3 }), T('contactPerson', 'Contact Person'), E('email', 'Email'), PH('phone', 'Phone')]),
    sec('Capability', [N('capacityPerMonth', 'Capacity (pcs / month)'), N('machines', 'Flat-knit Machines'), T('gauges', 'Gauges Available', { placeholder: '7GG, 12GG, 14GG' }), N('workers', 'Workers'), N('leadTimeDays', 'Standard Lead Time (days)'), N('moq', 'MOQ (pcs / style)'), T('specialty', 'Specialty'), S('complianceStatus', 'Compliance Status', 'complianceStatus', { default: 'Not Audited' }), T('certifications', 'Certifications / Audits'), S('rating', 'Rating (1–5)', 'rating'), S('status', 'Status', 'activeStatus', { default: 'Active' }), A('bankDetails', 'Bank Details'), A('remarks', 'Remarks')])
  ]
});

export const units = entity({
  key: 'units', slug: 'units', module: 'masters', label: 'Unit', plural: 'Units', icon: 'FiHash', quick: true, display: (r) => r.name,
  statusField: 'status', searchFields: ['name'], listColumns: ['name', 'status'],
  sections: [sec('Unit', [T('name', 'Unit Name', { required: true }), S('status', 'Status', 'activeStatus', { default: 'Active' })])]
});

export const accessories = entity({
  key: 'accessories', slug: 'accessories', module: 'masters', label: 'Accessory', plural: 'Accessory List', icon: 'GiSewingNeedle', display: (r) => r.name,
  statusField: 'status', searchFields: ['name', 'category', 'description'], listColumns: ['name', 'category', 'unitId', 'price', 'description', 'status'], filters: ['category', 'status'],
  sections: [sec('Accessory', [T('name', 'Accessory Name', { required: true }), S('category', 'Category', 'accessoryTypes'), R('unitId', 'Unit', 'units', { quick: true }), M('price', 'Unit Price'), S('status', 'Status', 'activeStatus', { default: 'Active' }), A('description', 'Description')])]
});

export const yarns = entity({
  key: 'yarns', slug: 'yarn-library', module: 'masters', label: 'Yarn / Material', plural: 'Yarn & Material Library', icon: 'GiYarn',
  autoNo: { field: 'code', prefix: 'YRN-', pad: 3 }, display: (r) => `${r.code} · ${r.composition || r.name || ''}`,
  statusField: 'status', searchFields: ['code', 'name', 'composition', 'buyerRef', 'color'],
  listColumns: ['swatch', 'code', 'composition', 'yarnCount', 'gaugeRange', 'recycled', 'buyerRef', 'supplierId', 'pricePerKg', 'status'], filters: ['supplierId', 'status'],
  sections: [
    sec('Material', [T('code', 'Code', { readOnly: true, placeholder: 'Auto' }), T('name', 'Name / Description'), T('composition', 'Composition', { required: true, span: 2, placeholder: '48% Polyester (Recycled) / 32% Acrylic / 20% Nylon' }), B('recycled', 'Recycled content'), T('yarnCount', 'Yarn Count'), T('ply', 'Ply'), T('gaugeRange', 'Gauge Range'), T('color', 'Colour'), I('swatch', 'Swatch Photo')]),
    sec('Sourcing', [R('supplierId', 'Supplier', 'suppliers', { quick: true }), T('buyerRef', 'Buyer Reference', { placeholder: 'e.g. TJX Fall 2027' }), S('season', 'Season', 'seasons'), M('pricePerKg', 'Price / Kg'), N('moq', 'MOQ (kg)'), N('leadTimeDays', 'Lead Time (days)'), S('status', 'Status', 'activeStatus', { default: 'Active' }), A('remarks', 'Remarks')])
  ]
});

/* ───────────────────────────── US OFFICE ───────────────────────────── */
export const inquiries = entity({
  key: 'inquiries', slug: 'inquiries', module: 'us', label: 'Inquiry', plural: 'Inquiries / Design Briefs', icon: 'FiInbox',
  autoNo: { field: 'inquiryNo', prefix: 'INQ-', pad: 5 }, display: (r) => `${r.inquiryNo} · ${r.styleRef || ''}`,
  statusField: 'status', dateField: 'date', searchFields: ['inquiryNo', 'styleRef', 'description', 'brand'],
  listColumns: ['inquiryNo', 'date', 'buyerId', 'brand', 'styleRef', 'season', 'targetPrice', 'targetQty', 'assignedToId', 'status'], filters: ['buyerId', 'status', 'season'],
  sections: [
    sec('Inquiry', [T('inquiryNo', 'Inquiry No.', { readOnly: true, placeholder: 'Auto' }), D('date', 'Received Date', { required: true }), S('status', 'Status', 'inquiryStatus', { default: 'New' }), R('buyerId', 'Buyer', 'buyers', { required: true, quick: true }), T('brand', 'Brand / Label'), S('dept', 'Department', 'departments'), S('season', 'Season', 'seasons'), S('year', 'Year', 'years'), R('assignedToId', 'Assigned BD Merchandiser', 'users', { refFilter: (u) => u.role === 'bd_office' || u.role === 'admin' })]),
    sec('Requirement', [T('styleRef', 'Buyer Style Ref'), A('description', 'Description / Design Brief', { span: 3 }), M('targetPrice', 'Target Price (per pc)'), N('targetQty', 'Target Qty'), D('targetDelivery', 'Target Delivery'), F('techpackFile', 'Tech Pack / Design File'), A('notes', 'Notes')])
  ],
  print: { title: 'Buyer Inquiry / Design Brief', signatures: ['Received By (US Office)', 'Assigned To (BD Office)'] }
});

export const negotiations = entity({
  key: 'negotiations', slug: 'negotiations', module: 'us', label: 'Price Negotiation', plural: 'Price Negotiation Log', icon: 'FiRepeat',
  autoNo: { field: 'negNo', prefix: 'NEG-', pad: 5 }, display: (r) => `${r.negNo} · ${r.styleNo || ''}`,
  statusField: 'status', dateField: 'date', searchFields: ['negNo', 'styleNo'],
  listColumns: ['negNo', 'date', 'buyerId', 'styleNo', 'qty', 'ourPrice', 'buyerCounter', 'agreedPrice', 'status'], filters: ['buyerId', 'status'],
  sections: [
    sec('Negotiation', [T('negNo', 'Negotiation No.', { readOnly: true, placeholder: 'Auto' }), D('date', 'Date', { required: true }), R('inquiryId', 'Inquiry', 'inquiries'), R('orderId', 'Order / PO (optional)', 'orders', { orderLink: true }), R('buyerId', 'Buyer', 'buyers', { required: true }), T('styleNo', 'Style No.'), N('qty', 'Qty'), M('ourPrice', 'Our Latest Price'), M('buyerCounter', 'Buyer Counter'), M('agreedPrice', 'Agreed Price'), S('status', 'Status', 'negotiationStatus', { default: 'Open' }), A('notes', 'Notes')])
  ],
  grids: [grid('rounds', 'Negotiation Rounds', [gcol.date('date', 'Date'), gcol.num('round', 'Round'), gcol.money('ourPrice', 'Our Price'), gcol.money('buyerCounter', 'Buyer Counter'), gcol.calcMoney('gap', 'Gap', (r) => round(num(r.ourPrice) - num(r.buyerCounter))), gcol.text('by', 'By'), gcol.text('notes', 'Notes')])],
  print: { title: 'Price Negotiation Record', signatures: ['Prepared By', 'Reviewed By (BD Office)', 'Approved By'] }
});

export const orders = entity({
  key: 'orders', slug: 'orders', module: 'us', label: 'Order (Buyer PO)', plural: 'Orders / Buyer PO', icon: 'FiShoppingCart', hub: true,
  autoNo: { field: 'orderNo', prefix: 'ORD-', pad: 5 }, display: (r) => `${r.orderNo} · ${r.styleNo || ''}`,
  statusField: 'status', dateField: 'contractDate', searchFields: ['orderNo', 'poNo', 'styleNo', 'itemDescription', 'brand'],
  listColumns: ['itemImage', 'orderNo', 'poNo', 'buyerId', 'styleNo', 'season', 'totalQty', 'totalValue', 'shipmentDate', 'factoryId', 'status'],
  filters: ['buyerId', 'status', 'season', 'factoryId'],
  sections: [
    ...orderSections,
    sec('Order totals (auto)', [C('totalQty', 'Total Qty', (v) => sumRows(v.lines, 'qty')), CM('totalValue', 'Total Value', (v) => round(sumRows(v.lines, 'total'))), CM('avgPrice', 'Average Unit Price', (v) => { const q = sumRows(v.lines, 'qty'); return q ? round(sumRows(v.lines, 'total') / q, 3) : 0; })])
  ],
  grids: [
    grid('lines', 'Style / Colour Lines', [
      gcol.text('style', 'Style'), gcol.text('color', 'Colour'), gcol.text('item', 'Item Description'), gcol.date('shipDate', 'Shipment Date'),
      gcol.num('qty', 'Qty'), gcol.money('unitPrice', 'Unit Price'), gcol.calcMoney('total', 'Total Price', lineTotal)
    ], { totals: ['qty', 'total'], min: 1 }),
    grid('sizes', 'Size Breakdown (optional)', [
      gcol.text('style', 'Style'), gcol.text('color', 'Colour'),
      ...['XS', 'S', 'M', 'L', 'XL', 'XXL', '1X', '2X', '3X'].map((s) => gcol.num('s' + s, s)),
      gcol.calc('rowTotal', 'Total', (r) => ['XS', 'S', 'M', 'L', 'XL', 'XXL', '1X', '2X', '3X'].reduce((a, s) => a + num(r['s' + s]), 0))
    ], { totals: ['rowTotal'] })
  ],
  print: { title: 'Buyer Purchase Order / Order Sheet', signatures: ['US Merchandiser', 'BD Merchandiser', 'Approved By'] }
});
