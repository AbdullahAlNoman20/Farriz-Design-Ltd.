// FILE: src/Components/utils/idGenerator.js
export const uid = (prefix = 'ID') => `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`.toUpperCase();
// next business number: ORD-00012  (prefix + zero padded counter)
export function nextNumber(records, field, prefix, pad = 5) {
  const re = new RegExp(`^${prefix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(\\d+)$`);
  const max = (records || []).reduce((m, r) => { const mt = String(r?.[field] ?? '').match(re); return mt ? Math.max(m, parseInt(mt[1], 10)) : m; }, 0);
  return `${prefix}${String(max + 1).padStart(pad, '0')}`;
}
