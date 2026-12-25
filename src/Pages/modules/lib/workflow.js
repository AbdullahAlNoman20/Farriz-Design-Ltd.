// FILE: src/Pages/modules/lib/workflow.js
// The order workflow of the whole company in one place: the 16 steps of an order, who owns each step, what has to exist
// before it can start, and how the system knows it is finished. The order roadmap, the "Your work now" panel of every
// dashboard and the "Now at" column are all computed from this file, so changing the flow means changing it here only.
import { getEntity } from '../../../Components/constants/schema';
import { ROLE_LABELS } from '../../../Components/constants/roles';

export const WORKFLOW_KEYS = ['orders', 'buyers', 'inquiries', 'negotiations', 'costings', 'techpacks', 'boms', 'samples', 'compliance', 'factoryQuotations', 'salesContracts', 'btbLcs', 'purchaseOrders', 'materialRequisitions', 'ppMeetings', 'productionPlans', 'dailyProduction', 'inspections', 'shipments', 'commissionInvoices', 'debitCreditNotes', 'tna', 'cheques', 'leaves', 'salaries'];

export const PHASES = [['order', 'Order'], ['technical', 'Costing and technical'], ['approvals', 'Samples and approvals'], ['sourcing', 'Sourcing and contract'], ['production', 'Production'], ['shipment', 'Shipment and closing']];
const APPROVED = ['Approved', 'AWC'];

// parts: what must exist. mode: exists (any record) · some (one record with an accepted status) · every (all live records accepted)
// needs: steps that must be finished before this one can start (steps without a dependency between them run in parallel)
export const STEPS = [
  { key: 'order', phase: 'order', label: 'Order entered', owner: 'us_office', task: 'Enter the buyer’s PO as an order', needs: [], custom: 'order', focus: 'orders' },
  { key: 'confirmed', phase: 'order', label: 'Order confirmed', owner: 'us_office', task: 'Confirm the order (change its status from Draft)', needs: ['order'], custom: 'confirmed', focus: 'orders' },
  { key: 'costing', phase: 'technical', label: 'Costing approved', owner: 'bd_office', task: 'Prepare the costing and get it approved', needs: ['confirmed'], parts: [{ key: 'costings', label: 'Costing', mode: 'some', ok: ['Approved'] }] },
  { key: 'techpack', phase: 'technical', label: 'Tech pack and BOM issued', owner: 'bd_office', task: 'Issue the tech pack and the bill of materials', needs: ['costing'], parts: [{ key: 'techpacks', label: 'Tech pack', mode: 'some', ok: ['Issued', 'Approved', 'Revised'] }, { key: 'boms', label: 'BOM', mode: 'some', ok: ['Issued', 'Approved', 'Revised'] }] },
  { key: 'samples', phase: 'approvals', label: 'Samples approved by the buyer', owner: 'bd_office', task: 'Send the samples and get the buyer’s approval', needs: ['techpack'], parts: [{ key: 'samples', label: 'Samples', mode: 'every', ok: APPROVED }] },
  { key: 'compliance', phase: 'approvals', label: 'Trim and compliance approvals', owner: 'bd_office', task: 'Get the labels, trims and packaging approved', needs: ['techpack'], parts: [{ key: 'compliance', label: 'Approvals', mode: 'every', ok: APPROVED }] },
  { key: 'factory', phase: 'sourcing', label: 'Factory selected', owner: 'bd_office', task: 'Collect factory quotations and select the factory', needs: ['techpack'], parts: [{ key: 'factoryQuotations', label: 'Quotation', mode: 'some', ok: ['Selected'] }] },
  { key: 'contract', phase: 'sourcing', label: 'Sales contract signed', owner: 'bd_office', task: 'Issue the sales contract and get it signed', needs: ['factory', 'samples'], parts: [{ key: 'salesContracts', label: 'Contract', mode: 'some', ok: ['Signed'] }] },
  { key: 'btb', phase: 'sourcing', label: 'Back-to-back LC opened', owner: 'accounts', task: 'Open the back-to-back LC with the bank', needs: ['contract'], parts: [{ key: 'btbLcs', label: 'LC', mode: 'some', ok: ['Opened', 'Accepted', 'Paid', 'Closed'] }] },
  { key: 'materials', phase: 'sourcing', label: 'Yarn and trims ordered', owner: 'factory', task: 'Place the material orders for yarn and trims', needs: ['contract'], any: true, parts: [{ key: 'purchaseOrders', label: 'Purchase order', mode: 'exists' }, { key: 'materialRequisitions', label: 'Requisition', mode: 'exists' }] },
  { key: 'pp', phase: 'production', label: 'Pre-production meeting held', owner: 'bd_office', task: 'Hold the pre-production meeting and approve bulk start', needs: ['samples', 'compliance', 'materials'], parts: [{ key: 'ppMeetings', label: 'PP meeting', mode: 'exists' }] },
  { key: 'production', phase: 'production', label: 'Production started', owner: 'factory', task: 'Start production and record the daily output', needs: ['pp'], any: true, parts: [{ key: 'productionPlans', label: 'Production plan', mode: 'some', ok: ['Running', 'Completed'] }, { key: 'dailyProduction', label: 'Daily output', mode: 'exists' }] },
  { key: 'inspection', phase: 'shipment', label: 'Final inspection passed', owner: 'bd_office', task: 'Inspect the goods and record the result', needs: ['production'], parts: [{ key: 'inspections', label: 'Inspection', mode: 'some', field: 'result', ok: ['Pass'] }] },
  { key: 'shipped', phase: 'shipment', label: 'Shipment dispatched', owner: 'bd_office', task: 'Book and dispatch the shipment', needs: ['inspection'], parts: [{ key: 'shipments', label: 'Shipment', mode: 'some', ok: ['Shipped', 'In Transit', 'Delivered'] }] },
  { key: 'invoice', phase: 'shipment', label: 'Commission invoice raised', owner: 'accounts', task: 'Raise the commission invoice', needs: ['shipped'], parts: [{ key: 'commissionInvoices', label: 'Invoice', mode: 'exists' }] },
  { key: 'closed', phase: 'shipment', label: 'Payment collected, order closed', owner: 'accounts', task: 'Collect the payment and close the order', needs: ['invoice'], custom: 'closed', focus: 'orders' }
];

/* ---------- small helpers ---------- */
const norm = (s) => String(s ?? '').trim().toLowerCase();
const byAt = (a, b) => (a.at || '').localeCompare(b.at || '');
const DEAD = ['Cancelled'];
export const roleLabel = (r) => ROLE_LABELS[r] || r;
export function fmtSpan(ms) {
  if (ms === null || ms === undefined || Number.isNaN(ms)) return '';
  const m = Math.max(0, Math.round(ms / 60000));
  if (m < 1) return 'under a minute';
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} h ${m % 60} min`.replace(' 0 min', '');
  const d = Math.floor(h / 24);
  return `${d} day${d > 1 ? 's' : ''}${h % 24 ? ` ${h % 24} h` : ''}`;
}

// index activity-log entries by record so "when did this record reach status X" can be answered
export function indexLogs(logs = []) {
  const idx = {};
  logs.forEach((l) => { if (l.recordId) (idx[`${l.entity}:${l.recordId}`] ||= []).push(l); });
  return idx;
}
function reached(c, key, rec, field, accepted) {
  const hit = (c.logs[`${key}:${rec.id}`] || []).filter((l) => l.action === 'updated' && (l.changes || []).some((ch) => ch.key === field && accepted.some((a) => norm(a) === norm(ch.to)))).sort(byAt)[0];
  if (hit) return { at: hit.at, by: hit.userName };
  return { at: rec.updatedAt || rec.createdAt || null, by: rec.updatedByName || rec.createdByName || null };
}

function checkPart(c, p) {
  const field = p.field || 'status'; const all = c.recs(p.key); const live = all.filter((r) => !DEAD.includes(r[field]));
  if (p.mode === 'exists') {
    if (!live.length) return { done: false, note: `${p.label}: nothing created yet` };
    const f = [...live].sort((a, b) => (a.createdAt || '').localeCompare(b.createdAt || ''))[0];
    return { done: true, at: f.createdAt || null, by: f.createdByName || null, note: `${p.label}: ${live.length} record${live.length > 1 ? 's' : ''}` };
  }
  if (p.mode === 'some') {
    const hits = live.filter((r) => p.ok.includes(r[field])).map((r) => reached(c, p.key, r, field, p.ok)).sort(byAt);
    if (hits.length) return { done: true, ...hits[0], note: `${p.label}: ${p.ok.join(' / ')}` };
    return { done: false, note: live.length ? `${p.label}: ${live.length} created, none ${p.ok.join(' / ')} yet` : `${p.label}: nothing created yet` };
  }
  if (!live.length) return { done: false, note: `${p.label}: nothing created yet` };
  const okRecs = live.filter((r) => p.ok.includes(r[field]));
  if (okRecs.length === live.length) { const last = live.map((r) => reached(c, p.key, r, field, p.ok)).sort(byAt).pop(); return { done: true, ...last, note: `${p.label}: all ${live.length} approved` }; }
  return { done: false, note: `${p.label}: ${okRecs.length} of ${live.length} approved` };
}

function checkStep(c, s) {
  const o = c.order;
  if (s.custom === 'order') return { done: true, at: o.createdAt || null, by: o.createdByName || null, note: `Order ${o.orderNo}` };
  if (s.custom === 'confirmed') {
    if (o.status === 'Draft') return { done: false, note: 'Status is still Draft' };
    const hit = (c.logs[`orders:${o.id}`] || []).filter((l) => l.action === 'updated' && (l.changes || []).some((ch) => ch.key === 'status' && norm(ch.to) !== 'draft')).sort(byAt)[0];
    return { done: true, at: hit ? hit.at : o.createdAt || null, by: hit ? hit.userName : o.createdByName || null, note: `Status: ${o.status}` };
  }
  if (s.custom === 'closed') {
    const inv = c.recs('commissionInvoices').filter((r) => r.status !== 'Cancelled'); const paid = inv.filter((r) => r.status === 'Paid').length;
    const note = inv.length ? `Invoices paid: ${paid} of ${inv.length}` : 'No commission invoice yet';
    if (o.status !== 'Closed') return { done: false, note };
    const hit = (c.logs[`orders:${o.id}`] || []).filter((l) => l.action === 'updated' && (l.changes || []).some((ch) => ch.key === 'status' && norm(ch.to) === 'closed')).sort(byAt)[0];
    return { done: true, at: hit ? hit.at : o.updatedAt || null, by: hit ? hit.userName : o.updatedByName || null, note };
  }
  const res = s.parts.map((p) => checkPart(c, p));
  const done = s.any ? res.some((r) => r.done) : res.every((r) => r.done);
  const doneRes = res.filter((r) => r.done).sort(byAt);
  const pick = s.any ? doneRes[0] : doneRes[doneRes.length - 1];
  return { done, at: done ? pick?.at || null : null, by: done ? pick?.by || null : null, note: res.map((r) => r.note).join(' · ') };
}

// where the person should go to do the step: create the missing record, or open the one that is not finished yet
function actionFor(c, s) {
  if (s.custom) return { entity: 'orders', mode: 'edit', id: c.order.id };
  for (const p of s.parts) {
    const field = p.field || 'status'; const live = c.recs(p.key).filter((r) => !DEAD.includes(r[field]));
    if (p.mode === 'exists' || !live.length) { if (!live.length) return { entity: p.key, mode: 'create' }; continue; }
    const open = live.find((r) => !p.ok.includes(r[field]));
    if (open) return { entity: p.key, mode: 'edit', id: open.id };
  }
  const p0 = s.parts[0]; const first = c.recs(p0.key)[0];
  return first ? { entity: p0.key, mode: 'view', id: first.id } : { entity: p0.key, mode: 'create' };
}
export function actionPath(a, base, orderId) {
  const e = getEntity(a.entity); if (!e) return base;
  if (a.mode === 'create') return `${base}/${e.slug}/new?orderId=${orderId}`;
  if (a.mode === 'edit') return `${base}/${e.slug}/${a.id}/edit`;
  return `${base}/${e.slug}/${a.id}`;
}

/* ---------- one order ---------- */
export function evaluateOrder(order, data, logs, now = Date.now()) {
  const c = { order, logs, recs: (k) => (data[k] || []).filter((r) => r.orderId === order.id) };
  const res = {}; STEPS.forEach((s) => { res[s.key] = checkStep(c, s); });
  // a step that is not finished although a later step that depends on it is: it was never recorded in the system
  const dependsOn = (s, key, seen = new Set()) => s.needs.some((k) => k === key || (!seen.has(k) && dependsOn(STEPS.find((x) => x.key === k), key, seen.add(k))));
  const skipped = new Set(STEPS.filter((s) => !res[s.key].done && STEPS.some((t) => res[t.key].done && dependsOn(t, s.key))).map((s) => s.key));
  const byKey = {};
  STEPS.forEach((s) => {
    const r = res[s.key]; const needsOk = s.needs.every((k) => res[k].done || skipped.has(k)); const needsDone = s.needs.every((k) => res[k].done);
    const needAts = s.needs.map((k) => byKey[k]?.at).filter(Boolean).sort();
    const since = needAts.length ? needAts[needAts.length - 1] : order.createdAt || null;
    const state = r.done ? 'done' : skipped.has(s.key) ? 'skipped' : needsOk ? 'ready' : 'blocked';
    const tookMs = r.done && r.at && since && s.needs.length && needsDone ? Math.max(0, new Date(r.at) - new Date(since)) : null;
    const waitMs = state === 'ready' && since ? Math.max(0, now - new Date(since)) : null;
    byKey[s.key] = { ...s, ...r, state, since, tookMs, waitMs, blockedBy: s.needs.filter((k) => !res[k].done && !skipped.has(k)).map((k) => STEPS.find((x) => x.key === k).label), action: state === 'ready' ? actionFor(c, s) : null };
  });
  const steps = STEPS.map((s) => byKey[s.key]);
  const done = steps.filter((s) => s.state === 'done').length; const cancelled = order.status === 'Cancelled';
  const finished = steps[steps.length - 1].state === 'done'; const endAt = finished ? steps[steps.length - 1].at : null;
  return { steps, done, total: steps.length, cancelled, finished, ready: cancelled ? [] : steps.filter((s) => s.state === 'ready'), startedAt: order.createdAt || null, startedBy: order.createdByName || null,
    elapsedMs: order.createdAt ? Math.max(0, (endAt ? new Date(endAt) : now) - new Date(order.createdAt)) : null };
}

/* ---------- "your work now": every open step of every order, plus the loose ends of each role ---------- */
const MODULE_OF_ROLE = { us_office: 'us-office', bd_office: 'bd-office', factory: 'factory', accounts: 'accounts', hr: 'hr' };
export const ROLES_WITH_WORK = ['us_office', 'bd_office', 'factory', 'accounts', 'hr'];
export const moduleOfRole = (r) => MODULE_OF_ROLE[r];
const lab = (key, rec) => { const e = getEntity(key); try { return e?.display ? e.display(rec) : rec.id; } catch { return rec.id; } };
const since = (r) => r.updatedAt || r.createdAt || null;

function extraTasks(data, today) {
  const out = []; const buyer = (id) => (data.buyers || []).find((b) => b.id === id)?.name || '';
  const add = (role, key, rec, title, sub) => out.push({ id: `${key}-${rec.id}-${title}`, kind: 'other', roleId: role, entityKey: key, rec, title, sub, since: since(rec), to: { entity: key, mode: 'view', id: rec.id } });
  (data.inquiries || []).filter((r) => ['New', 'Costing', 'Quoted', 'Negotiating'].includes(r.status)).forEach((r) => add('us_office', 'inquiries', r, `Follow up inquiry ${lab('inquiries', r)}`, `${buyer(r.buyerId)} · ${r.status}`));
  (data.samples || []).filter((r) => r.status === 'Sent' && r.sendDate && !r.buyerRcvDate).forEach((r) => add('us_office', 'samples', r, `Get the buyer’s comment on sample ${lab('samples', r)}`, `Sent ${r.sendDate}`));
  (data.negotiations || []).filter((r) => r.status === 'Open').forEach((r) => add('us_office', 'negotiations', r, `Close the price negotiation ${lab('negotiations', r)}`, 'Open'));
  (data.tna || []).forEach((r) => { const late = (r.tasks || []).filter((x) => !x.actualDate && x.plannedDate && x.plannedDate < today).length; if (late) add('bd_office', 'tna', r, `${late} overdue task${late > 1 ? 's' : ''} in ${lab('tna', r)}`, 'Time and action calendar'); });
  (data.factoryQuotations || []).filter((r) => r.status === 'Requested').forEach((r) => add('bd_office', 'factoryQuotations', r, `Chase the factory quotation ${lab('factoryQuotations', r)}`, 'Requested, not received'));
  (data.samples || []).filter((r) => ['Not Approved', 'Resubmit'].includes(r.status)).forEach((r) => add('bd_office', 'samples', r, `Correct and resubmit sample ${lab('samples', r)}`, r.status));
  (data.compliance || []).filter((r) => ['Not Approved', 'Resubmit'].includes(r.status)).forEach((r) => add('bd_office', 'compliance', r, `Correct and resubmit approval ${lab('compliance', r)}`, r.status));
  (data.materialRequisitions || []).filter((r) => ['Ordered', 'Partially Received'].includes(r.status)).forEach((r) => add('factory', 'materialRequisitions', r, `Receive the materials ${lab('materialRequisitions', r)}`, r.status));
  (data.productionPlans || []).filter((r) => ['Planned', 'On Hold'].includes(r.status)).forEach((r) => add('factory', 'productionPlans', r, r.status === 'Planned' ? `Start the production plan ${lab('productionPlans', r)}` : `Production plan ${lab('productionPlans', r)} is on hold`, r.status));
  (data.inspections || []).filter((r) => r.result === 'Pending').forEach((r) => add('factory', 'inspections', r, `Complete the inspection ${lab('inspections', r)}`, 'Result pending'));
  (data.commissionInvoices || []).filter((r) => ['Unpaid', 'Partial'].includes(r.status)).forEach((r) => add('accounts', 'commissionInvoices', r, `Collect payment for ${lab('commissionInvoices', r)}`, r.status));
  (data.debitCreditNotes || []).filter((r) => ['Unpaid', 'Partial'].includes(r.status)).forEach((r) => add('accounts', 'debitCreditNotes', r, `Settle the note ${lab('debitCreditNotes', r)}`, r.status));
  (data.btbLcs || []).filter((r) => r.status === 'Applied').forEach((r) => add('accounts', 'btbLcs', r, `Follow up the bank for LC ${lab('btbLcs', r)}`, 'Applied, not opened'));
  (data.cheques || []).filter((r) => r.status === 'Issued').forEach((r) => add('accounts', 'cheques', r, `Confirm that cheque ${lab('cheques', r)} has passed`, 'Issued'));
  (data.leaves || []).filter((r) => r.status === 'Pending').forEach((r) => add('hr', 'leaves', r, `Decide on leave request ${lab('leaves', r)}`, 'Pending'));
  (data.salaries || []).filter((r) => ['Due', 'Partial'].includes(r.status)).forEach((r) => add('hr', 'salaries', r, `Pay the salary ${lab('salaries', r)}`, r.status));
  return out;
}

export function buildTasks(data, logs, now = Date.now()) {
  const idx = indexLogs(logs); const buyers = Object.fromEntries((data.buyers || []).map((b) => [b.id, b.name]));
  const today = new Date(now).toISOString().slice(0, 10); const tasks = [];
  (data.orders || []).filter((o) => !['Closed', 'Cancelled'].includes(o.status)).forEach((o) => {
    const ev = evaluateOrder(o, data, idx, now);
    ev.ready.forEach((s) => tasks.push({ id: `${o.id}-${s.key}`, kind: 'order', roleId: s.owner, entityKey: s.action.entity, order: o, step: s, title: s.task, sub: `${o.orderNo} · ${o.styleNo || ''} · ${buyers[o.buyerId] || ''}`, since: s.since, waitMs: s.waitMs, to: s.action, orderId: o.id, progress: `${ev.done} of ${ev.total} steps done` }));
  });
  extraTasks(data, today).forEach((t) => tasks.push({ ...t, waitMs: t.since ? Math.max(0, now - new Date(t.since)) : null }));
  return tasks.sort((a, b) => (b.waitMs ?? -1) - (a.waitMs ?? -1));
}