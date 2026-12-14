// FILE: src/Components/Shared/EntityForm.jsx — schema-driven create/edit form with order auto-fill + live computed fields
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate, useLocation, useParams } from 'react-router-dom';
import { FiSave, FiX, FiRefreshCw, FiLink } from 'react-icons/fi';
import { getEntity, TNA_TEMPLATE } from '../constants/schema';
import { repo } from '../services/repo';
import { applyOrderToValues, overridesFromOrder } from '../services/sync';
import { applyComputed, defaultsFor, emptyRow } from '../utils/schemaUtils';
import { validateEntity } from '../utils/validators';
import { addDays } from '../utils/format';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import { can } from '../constants/permissions';
import FieldInput, { refLabel } from './FieldInput';
import FormField from './FormField';
import LineGrid from './LineGrid';
import Loader from './Loader';
import PageHeader from './PageHeader';

const SPAN = { 1: '', 2: 'lg:col-span-2', 3: 'lg:col-span-3' };
const seedGridFromOrder = (entity, values, order) => {
  const out = { ...values };
  (entity.grids || []).forEach((g) => {
    if (!['lines', 'items', 'sizes'].includes(g.key) || (out[g.key] || []).some((r) => Object.values(r).some((x) => x))) return;
    if (!Array.isArray(order.lines) || !order.lines.length) return;
    out[g.key] = order.lines.map((l) => { const r = emptyRow(g); g.columns.forEach((c) => { const src = { description: l.item, item: l.item, garmentsQty: l.qty, shipDate: l.shipDate }[c.key]; const v = l[c.key] !== undefined && l[c.key] !== '' ? l[c.key] : src; if (v !== undefined && !c.compute) r[c.key] = v; }); return r; });
  });
  return out;
};
const buildTna = (order) => {
  const ship = order.factoryExDate || order.shipmentDate; if (!ship) return [];
  return TNA_TEMPLATE.map(([task, owner, offset]) => ({ ...emptyRow({ columns: [{ key: 'task' }, { key: 'owner' }, { key: 'plannedDate' }, { key: 'actualDate' }, { key: 'remarks' }] }), task, owner, plannedDate: addDays(ship, -offset) }));
};

export default function EntityForm({ entityKey: keyProp, id: idProp, embedded = false, onSaved, onCancel, basePath }) {
  const params = useParams(); const navigate = useNavigate(); const location = useLocation();
  const { user } = useAuth(); const { push } = useToast();
  const entity = getEntity(keyProp);
  const id = idProp || params.id;
  const [values, setValues] = useState(null);
  const [errors, setErrors] = useState({});
  const [order, setOrder] = useState(null);
  const [saving, setSaving] = useState(false);
  const orderField = useMemo(() => entity?.sections.flatMap((s) => s.fields).find((f) => f.orderLink), [entity]);

  // initial load
  useEffect(() => {
    let alive = true;
    (async () => {
      if (!entity) return;
      let base;
      if (id) { const rec = await repo.get(entity.key, id); base = rec ? applyComputed(entity, rec) : null; if (!base) { push('Record not found.', 'error'); return; } }
      else {
        base = defaultsFor(entity);
        if (entity.autoNo) base[entity.autoNo.field] = await repo.nextNo(entity.key);
        const q = new URLSearchParams(location.search); q.forEach((v, k) => { if (v) base[k] = v; });
      }
      let ord = null;
      if (orderField && base[orderField.key]) { ord = await repo.get('orders', base[orderField.key]); if (ord && !id) { const r = applyOrderToValues(entity, base, ord); base = seedGridFromOrder(entity, r.values, ord); if (entity.key === 'tna' && !(base.tasks || []).length) base.tasks = buildTna(ord); } }
      if (alive) { setOrder(ord); setValues(applyComputed(entity, base)); }
    })();
    return () => { alive = false; };
  }, [entity?.key, id]); // eslint-disable-line

  const setField = useCallback(async (f, val) => {
    let next = { ...values, [f.key]: val };
    if (f.orderLink) {
      const ord = val ? await repo.get('orders', val) : null;
      if (ord) {
        const r = applyOrderToValues(entity, next, ord, order); next = seedGridFromOrder(entity, r.values, ord);
        if (entity.key === 'tna' && !(next.tasks || []).length) next.tasks = buildTna(ord);
        push(`Auto-filled ${r.filled.length} field(s) from ${ord.orderNo}.`, 'info');
      }
      setOrder(ord);
    }
    setValues(applyComputed(entity, next)); setErrors((e) => ({ ...e, [f.key]: undefined }));
  }, [values, entity, order, push]);

  const setGrid = (g, rows) => { setValues((v) => applyComputed(entity, { ...v, [g.key]: rows })); setErrors((e) => ({ ...e, [g.key]: undefined })); };
  const reapply = () => { if (!order) return; const r = applyOrderToValues(entity, Object.fromEntries(Object.keys(values).map((k) => [k, entity.sections.flatMap((s) => s.fields).find((f) => f.key === k && f.inherit) ? '' : values[k]])), order); setValues(applyComputed(entity, seedGridFromOrder(entity, r.values, order))); push('Re-applied the order values.', 'success'); };

  const overrides = useMemo(() => (order && values ? overridesFromOrder(entity, values, order) : []), [order, values, entity]);

  async function submit(e) {
    e?.preventDefault();
    const { valid, errors: errs } = validateEntity(entity, values);
    setErrors(errs);
    if (!valid) { push('Please fix the highlighted fields.', 'warning'); document.querySelector('[data-error="true"]')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    setSaving(true);
    try {
      const clean = { ...values }; (entity.grids || []).forEach((g) => { clean[g.key] = (clean[g.key] || []).filter((r) => Object.entries(r).some(([k, x]) => k !== '_id' && x !== '' && x != null)); });
      let saved;
      if (id) { const res = await repo.update(entity.key, id, clean, user); saved = res.record; push(res.changes.length ? `${entity.label} updated — ${res.changes.length} change(s) logged.` : 'No changes to save.', res.changes.length ? 'success' : 'info'); }
      else { saved = await repo.create(entity.key, clean, user); push(`${entity.label} created.`, 'success'); }
      if (onSaved) onSaved(saved); else navigate(`${basePath || location.pathname.replace(/\/(new|[^/]+\/edit)$/, '')}/${saved.id}`);
    } catch (err) { push(err.code === 'STORAGE_FULL' ? err.message : 'Could not save. Please try again.', 'error'); }
    finally { setSaving(false); }
  }

  if (!entity) return <p className="p-6 text-sm text-rose-600">Unknown form.</p>;
  if (!values) return <Loader />;
  if (!embedded && !can(user?.role, entity.key, id ? 'edit' : 'create')) return <p className="card p-6 text-sm text-rose-600">You do not have permission to {id ? 'edit' : 'create'} {entity.plural}.</p>;

  return (
    <form onSubmit={submit} noValidate className={embedded ? '' : 'page-enter'}>
      {!embedded && <PageHeader icon={entity.icon} title={`${id ? 'Edit' : 'New'} ${entity.label}`} subtitle={orderField ? 'Pick the Order first — all matching fields fill automatically.' : entity.plural}
        actions={<><button type="button" className="btn btn-outline" onClick={() => (onCancel ? onCancel() : navigate(-1))}><FiX /> Cancel</button><button type="submit" className="btn btn-primary" disabled={saving}><FiSave /> {saving ? 'Saving…' : 'Save'}</button></>} />}

      {order && (
        <div className="mb-4 flex animate-fade-in flex-wrap items-center gap-3 rounded-xl border border-teal-200 bg-teal-50 px-4 py-2.5 text-sm text-teal-800">
          <FiLink /> <span>Linked to <b>{refLabel('orders', order)}</b>. Fields marked <span className="pill pill-info">from order</span> follow the order; if you correct one here it is flagged and every change is logged with “was → now”.</span>
          {overrides.length > 0 && <button type="button" className="btn btn-outline btn-sm ml-auto" onClick={reapply}><FiRefreshCw /> Re-apply order values ({overrides.length} differ)</button>}
        </div>)}

      <div className="space-y-5 stagger">
        {entity.sections.map((s) => (
          <section key={s.title} className="card overflow-hidden">
            <h3 className="border-b border-ink-100 bg-ink-50 px-4 py-2.5 font-display text-sm font-bold text-ink-800">{s.title}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {s.fields.filter((f) => !f.showIf || f.showIf(values)).map((f) => {
                const differs = overrides.includes(f.key); const inherited = f.inherit && order && !differs && values[f.key] !== '' && values[f.key] != null;
                return (
                  <div key={f.key} data-error={!!errors[f.key]} className={`border-b border-r border-ink-100 p-3 transition-colors duration-150 focus-within:bg-brand-50/40 ${SPAN[f.span] || ''}`}>
                    <FormField label={f.label} required={f.required && !f.readOnly} htmlFor={`f-${f.key}`} error={errors[f.key]}>
                      <FieldInput field={{ ...f, auto: inherited }} value={values[f.key]} values={values} error={errors[f.key]} disabled={!!f.readOnly && !f.compute && !!id && f.key === entity.autoNo?.field} onChange={(v) => setField(f, v)} />
                    </FormField>
                    {inherited && <span className="pill pill-info mt-1.5">from order</span>}
                    {differs && <span className="pill pill-warning mt-1.5" title={`Order value: ${order[typeof f.inherit === 'string' ? f.inherit : f.key]}`}>differs from order</span>}
                  </div>);
              })}
            </div>
          </section>))}
        {entity.grids.map((g) => <LineGrid key={g.key} grid={g} rows={values[g.key] || []} values={values} onChange={(rows) => setGrid(g, rows)} error={errors[g.key]} />)}
      </div>

      <div className="sticky bottom-0 z-10 mt-5 flex justify-end gap-2 border-t border-ink-100 bg-white/95 px-1 py-3">
        <button type="button" className="btn btn-outline" onClick={() => (onCancel ? onCancel() : navigate(-1))}><FiX /> Cancel</button>
        <button type="submit" className="btn btn-primary" disabled={saving}><FiSave /> {saving ? 'Saving…' : id ? 'Save changes' : `Create ${entity.label}`}</button>
      </div>
    </form>
  );
}
