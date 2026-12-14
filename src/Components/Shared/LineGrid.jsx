// FILE: src/Components/Shared/LineGrid.jsx — editable tabular grid (order lines, BOM lines, POM table, tasks …)
import { useMemo } from 'react';
import { FiPlus, FiTrash2, FiCopy } from 'react-icons/fi';
import { OPTIONS } from '../constants/options';
import { getEntity } from '../constants/schema';
import { useCollections } from '../hooks/useCollection';
import { emptyRow, resolveOptions } from '../utils/schemaUtils';
import { fmtNum } from '../utils/format';
import { refLabel } from './FieldInput';

export default function LineGrid({ grid, rows = [], values, onChange, disabled, error }) {
  const cols = grid.columns.filter((c) => !(c.hideIf && c.hideIf(values)));
  const refKeys = useMemo(() => Array.from(new Set(cols.filter((c) => c.type === 'ref').map((c) => c.ref))), [cols.length]); // eslint-disable-line
  const { data: lookups } = useCollections(refKeys);
  const setCell = (i, key, val) => onChange(rows.map((r, idx) => (idx === i ? { ...r, [key]: val } : r)));
  const add = () => onChange([...rows, emptyRow(grid)]);
  const del = (i) => onChange(rows.filter((_, idx) => idx !== i));
  const dup = (i) => { const c = { ...rows[i], _id: Math.random().toString(36).slice(2, 9) }; const n = [...rows]; n.splice(i + 1, 0, c); onChange(n); };
  const totals = (grid.totals || []).reduce((a, k) => ({ ...a, [k]: rows.reduce((s, r) => s + (parseFloat(r[k]) || 0), 0) }), {});
  const cell = (c, r, i) => {
    const v = r[c.key]; const ro = disabled || c.readOnly || c.compute;
    if (c.compute) return <span className="block px-2 py-1.5 text-right text-sm font-semibold text-ink-700">{['money', 'number', 'percent'].includes(c.type) && v !== '' && v !== undefined ? fmtNum(v, c.type === 'money' ? 2 : 0) : String(v ?? '')}</span>;
    if (c.type === 'select') return <select className="input min-w-28 px-2 py-1.5" value={v ?? ''} disabled={ro} onChange={(e) => setCell(i, c.key, e.target.value)}><option value="">—</option>{resolveOptions(c.options, OPTIONS).map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select>;
    if (c.type === 'ref') return <select className="input min-w-36 px-2 py-1.5" value={v ?? ''} disabled={ro} onChange={(e) => setCell(i, c.key, e.target.value)}><option value="">—</option>{(lookups[c.ref] || []).map((o) => <option key={o.id} value={o.id}>{refLabel(c.ref, o)}</option>)}</select>;
    const num = ['number', 'money', 'percent'].includes(c.type);
    return <input type={c.type === 'date' ? 'date' : num ? 'number' : 'text'} step="any" className={`input px-2 py-1.5 ${num ? 'min-w-20 text-right' : c.wide ? 'min-w-64' : 'min-w-28'}`} value={v ?? ''} disabled={ro} onChange={(e) => setCell(i, c.key, e.target.value)} />;
  };
  return (
    <div className={`overflow-hidden rounded-xl border ${error ? 'border-rose-300' : 'border-ink-100'}`}>
      <div className="flex items-center justify-between border-b border-ink-100 bg-ink-50 px-4 py-2.5">
        <h4 className="font-display text-sm font-bold text-ink-800">{grid.title}</h4>
        {!disabled && <button type="button" className="btn btn-primary btn-sm" onClick={add}><FiPlus /> Add row</button>}
      </div>
      <div className="table-scroll">
        <table className="w-full min-w-max border-collapse">
          <thead><tr><th className="th w-10">#</th>{cols.map((c) => <th key={c.key} className="th">{c.label}</th>)}{!disabled && <th className="th w-20" />}</tr></thead>
          <tbody>
            {rows.length === 0 && <tr><td colSpan={cols.length + 2} className="px-4 py-8 text-center text-sm text-ink-400">No rows yet — click “Add row”.</td></tr>}
            {rows.map((r, i) => (
              <tr key={r._id || i} className="row-hover animate-fade-in">
                <td className="td text-center text-xs text-ink-400">{i + 1}</td>
                {cols.map((c) => <td key={c.key} className="border-b border-ink-50 p-1">{cell(c, r, i)}</td>)}
                {!disabled && <td className="border-b border-ink-50 px-1 text-right"><button type="button" className="btn-icon" title="Duplicate" onClick={() => dup(i)}><FiCopy size={14} /></button><button type="button" className="btn-icon hover:text-rose-600" title="Remove" onClick={() => del(i)}><FiTrash2 size={14} /></button></td>}
              </tr>))}
          </tbody>
          {grid.totals?.length > 0 && rows.length > 0 && (
            <tfoot><tr className="bg-brand-50/60"><td className="px-3 py-2 text-xs font-bold text-brand-800" colSpan={1}>Total</td>
              {cols.map((c) => <td key={c.key} className="px-3 py-2 text-right text-sm font-bold text-brand-800">{totals[c.key] !== undefined ? fmtNum(totals[c.key], c.type === 'money' ? 2 : 0) : ''}</td>)}{!disabled && <td />}</tr></tfoot>)}
        </table>
      </div>
      {error && <p className="px-4 py-2 text-xs font-medium text-rose-600">{error}</p>}
    </div>
  );
}
