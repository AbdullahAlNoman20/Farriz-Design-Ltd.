// FILE: src/Components/utils/completeness.js
// Rule for every document: no column may stay empty. A field is either filled or explicitly marked N/A
// (stored in record._na / row._na, so the value itself stays empty and calculations are not affected).
import { allFieldsOf } from './schemaUtils';

export const isBlank = (v) => v === '' || v === null || v === undefined || (typeof v === 'string' && !v.trim());
export const isNa = (rec, key) => Array.isArray(rec?._na) && rec._na.includes(key);
// fields that cannot be "not applicable" because other logic depends on them
export const NO_NA = ['qty', 'unitPrice', 'amount', 'shipmentDate', 'factoryExDate', 'date'];

export const isFillable = (f, values) => !f.readOnly && !f.compute && f.type !== 'password' && (!f.showIf || f.showIf(values));
export const isFilled = (rec, f) => f.type === 'toggle' || !isBlank(rec?.[f.key]) || isNa(rec, f.key);
export const canNa = (f) => !f.required && f.type !== 'toggle' && !NO_NA.includes(f.key);

export const gridFillCols = (g, values) => g.columns.filter((c) => !c.compute && !c.readOnly && !(c.hideIf && c.hideIf(values)));
export const cellFilled = (row, c) => c.type === 'toggle' || !isBlank(row?.[c.key]) || isNa(row, c.key);
export const cellCanNa = (c) => !NO_NA.includes(c.key);
export const realRows = (rows) => (rows || []).filter((r) => Object.entries(r).some(([k, v]) => k !== '_id' && k !== '_na' && !isBlank(v)));

// labels of everything still empty in a saved record (used by the order documents page)
export function missingFields(entity, rec) {
  const out = [];
  allFieldsOf(entity).forEach((f) => { if (isFillable(f, rec) && !isFilled(rec, f)) out.push(f.label); });
  (entity.grids || []).forEach((g) => realRows(rec[g.key]).forEach((r, i) => gridFillCols(g, rec).forEach((c) => { if (!cellFilled(r, c)) out.push(`${g.title} row ${i + 1}: ${c.label}`); })));
  return out;
}