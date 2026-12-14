// FILE: src/Components/constants/schema/helpers.js
// Tiny DSL for the entity schema. The SAME schema drives: list pages, forms, detail pages, print documents,
// auto-fill from the Order, change tracking, and the generated database design (docs/DATABASE.md).

export const T = (key, label, o = {}) => ({ key, label, type: 'text', ...o });
export const A = (key, label, o = {}) => ({ key, label, type: 'textarea', span: 3, ...o });
export const N = (key, label, o = {}) => ({ key, label, type: 'number', ...o });
export const M = (key, label, o = {}) => ({ key, label, type: 'money', ...o });
export const P = (key, label, o = {}) => ({ key, label, type: 'percent', ...o });
export const D = (key, label, o = {}) => ({ key, label, type: 'date', ...o });
export const S = (key, label, options, o = {}) => ({ key, label, type: 'select', options, ...o });
export const R = (key, label, ref, o = {}) => ({ key, label, type: 'ref', ref, ...o });
export const I = (key, label, o = {}) => ({ key, label, type: 'image', ...o });
export const F = (key, label, o = {}) => ({ key, label, type: 'file', ...o });
export const B = (key, label, o = {}) => ({ key, label, type: 'toggle', ...o });
export const E = (key, label, o = {}) => ({ key, label, type: 'email', ...o });
export const PH = (key, label, o = {}) => ({ key, label, type: 'tel', ...o });
export const PW = (key, label, o = {}) => ({ key, label, type: 'password', ...o });
export const C = (key, label, compute, o = {}) => ({ key, label, type: 'number', compute, readOnly: true, ...o });
export const CM = (key, label, compute, o = {}) => ({ key, label, type: 'money', compute, readOnly: true, ...o });

export const sec = (title, fields, o = {}) => ({ title, fields, ...o });

// grid column
export const col = (key, label, type = 'text', o = {}) => ({ key, label, type, ...o });
export const gcol = {
  text: (k, l, o) => col(k, l, 'text', o),
  num: (k, l, o) => col(k, l, 'number', o),
  money: (k, l, o) => col(k, l, 'money', o),
  pct: (k, l, o) => col(k, l, 'percent', o),
  date: (k, l, o) => col(k, l, 'date', o),
  sel: (k, l, options, o) => col(k, l, 'select', { options, ...o }),
  ref: (k, l, ref, o) => col(k, l, 'ref', { ref, ...o }),
  calc: (k, l, compute, o) => col(k, l, 'number', { compute, readOnly: true, ...o }),
  calcMoney: (k, l, compute, o) => col(k, l, 'money', { compute, readOnly: true, ...o })
};

export const grid = (key, title, columns, o = {}) => ({ key, title, columns, ...o });

export const num = (v) => {
  const n = parseFloat(v);
  return Number.isFinite(n) ? n : 0;
};
export const round = (v, d = 2) => Math.round((num(v) + Number.EPSILON) * 10 ** d) / 10 ** d;
export const sumRows = (rows, key) => (rows || []).reduce((s, r) => s + num(r?.[key]), 0);

export function entity(def) {
  return {
    module: 'misc',
    icon: 'FiFile',
    sections: [],
    grids: [],
    listColumns: [],
    filters: [],
    searchFields: [],
    print: { signatures: ['Prepared By', 'Checked By', 'Approved By'] },
    permissions: ['view', 'create', 'edit', 'delete', 'print', 'approve'],
    ...def,
    titleField: def.titleField || def.autoNo?.field || 'name'
  };
}
