// FILE: src/Components/utils/schemaUtils.js
export const allFieldsOf = (entity) => entity.sections.flatMap((s) => s.fields);
export const fieldByKey = (entity, key) => allFieldsOf(entity).find((f) => f.key === key);
export const resolveOptions = (opts, OPTIONS) => (Array.isArray(opts) ? opts : OPTIONS[opts] || []);
// run every computed field + grid column against the current values (iterates twice so computed-of-computed settle)
export function applyComputed(entity, values) {
  let v = { ...values };
  for (let pass = 0; pass < 2; pass++) {
    (entity.grids || []).forEach((g) => {
      const cols = g.columns.filter((c) => c.compute);
      if (!cols.length || !Array.isArray(v[g.key])) return;
      v[g.key] = v[g.key].map((row) => { const nr = { ...row }; cols.forEach((c) => { nr[c.key] = c.compute(nr, v); }); return nr; });
    });
    allFieldsOf(entity).forEach((f) => { if (f.compute) v[f.key] = f.compute(v); });
  }
  return v;
}
export function emptyRow(grid) {
  const r = {}; grid.columns.forEach((c) => { r[c.key] = c.default ?? ''; }); r._id = Math.random().toString(36).slice(2, 9); return r;
}
export function defaultsFor(entity) {
  const v = {};
  allFieldsOf(entity).forEach((f) => { v[f.key] = f.default !== undefined ? f.default : f.type === 'toggle' ? false : ''; });
  (entity.grids || []).forEach((g) => { v[g.key] = Array.from({ length: g.min || 0 }, () => emptyRow(g)); });
  return v;
}
