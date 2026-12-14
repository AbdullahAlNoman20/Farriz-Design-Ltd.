// FILE: src/Pages/modules/OrderHub.jsx — one order, the whole story: lifecycle stages + every linked sheet + "create linked sheet" shortcuts
import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FiArrowLeft, FiPlus, FiCheckCircle, FiCircle, FiPrinter } from 'react-icons/fi';
import { getEntity, ORDER_LINKED } from '../../Components/constants/schema';
import { can } from '../../Components/constants/permissions';
import { useAuth } from '../../Components/hooks/useAuth';
import { useCollection } from '../../Components/hooks/useCollection';
import { repo } from '../../Components/services/repo';
import { bus } from '../../Components/services/bus';
import { fmtDate, fmtMoney, fmtNum } from '../../Components/utils/format';
import { refLabel } from '../../Components/Shared/FieldInput';
import Icon from '../../Components/Shared/Icon';
import Badge from '../../Components/Shared/Badge';
import Loader from '../../Components/Shared/Loader';
import PageHeader from '../../Components/Shared/PageHeader';
import { ProgressBar } from '../../Components/Shared/Charts';

const STAGES = [
  { title: 'Inquiry & costing', keys: ['costings', 'budgets', 'negotiations'] },
  { title: 'Technical package', keys: ['techpacks', 'boms', 'measurements', 'blockPatterns'] },
  { title: 'Sampling & approvals', keys: ['samples', 'tna', 'compliance', 'labTests'] },
  { title: 'Sourcing & contract', keys: ['factoryQuotations', 'salesContracts', 'btbLcs', 'purchaseOrders', 'bookings'] },
  { title: 'Pre-production & production', keys: ['ppMeetings', 'productionPlans', 'materialRequisitions', 'dailyProduction', 'stockLedger'] },
  { title: 'Quality & shipment', keys: ['inspections', 'shipments', 'commissionInvoices', 'debitCreditNotes', 'documents'] }
];

export default function OrderHub() {
  const { id, module } = useParams(); const { user } = useAuth();
  const { byId, loading } = useCollection('orders'); const { byId: buyers } = useCollection('buyers');
  const [linked, setLinked] = useState({});
  useEffect(() => { let alive = true; const load = async () => { const r = await repo.linkedToOrder(id, ORDER_LINKED.map((e) => e.key)); if (alive) setLinked(r); }; load(); const off = bus.on('data', load); return () => { alive = false; off(); }; }, [id]);
  const order = byId[id];
  const done = useMemo(() => STAGES.filter((s) => s.keys.some((k) => (linked[k] || []).length)).length, [linked]);
  if (loading) return <Loader />;
  if (!order) return <p className="card p-8 text-center text-sm text-ink-500">Order not found.</p>;
  return (
    <div className="page-enter">
      <PageHeader icon="FiGitBranch" title={`Order Hub — ${order.orderNo}`} subtitle={`${refLabel('orders', order)} · ${buyers[order.buyerId]?.name || ''}`}
        actions={<><Link to={`/app/${module}/orders/${id}`} className="btn btn-outline"><FiArrowLeft /> Order</Link><Link to={`/print/orders/${id}`} target="_blank" className="btn btn-navy"><FiPrinter /> Print order sheet</Link></>} />
      <div className="mb-5 grid gap-4 lg:grid-cols-4">
        <div className="card p-4 lg:col-span-3">
          <div className="flex flex-wrap items-start gap-4">
            {order.itemImage ? <img src={order.itemImage} alt="" className="h-24 w-24 rounded-xl border border-ink-100 object-cover" /> : <div className="flex h-24 w-24 items-center justify-center rounded-xl bg-brand-50 text-brand-600"><Icon name="GiTShirt" size={36} /></div>}
            <dl className="grid flex-1 grid-cols-2 gap-x-6 gap-y-2 text-sm sm:grid-cols-4">
              {[['PO No.', order.poNo], ['Style', order.styleNo], ['Season', `${order.season || ''} ${order.year || ''}`], ['Status', <Badge key="s" value={order.status} />], ['Quantity', fmtNum(order.totalQty)], ['Value', fmtMoney(order.totalValue, order.currency)], ['Ship date', fmtDate(order.shipmentDate)], ['Ex-factory', fmtDate(order.factoryExDate)]].map(([k, v]) => <div key={k}><dt className="label !mb-0">{k}</dt><dd className="font-semibold text-ink-900">{v || '—'}</dd></div>)}
            </dl>
          </div>
        </div>
        <div className="card flex flex-col justify-center gap-3 p-4"><p className="font-display text-sm font-bold">Order readiness</p><ProgressBar value={(done / STAGES.length) * 100} label={`${done} of ${STAGES.length} stages have documents`} /><p className="text-[11px] text-ink-500">Fill the order once. Every sheet below opens pre-filled from it; corrections flow back to all linked sheets with a “was → now” notification.</p></div>
      </div>
      <div className="space-y-4 stagger">
        {STAGES.map((s, si) => (
          <section key={s.title} className="card overflow-hidden">
            <header className="flex items-center gap-3 border-b border-ink-100 bg-ink-50 px-4 py-2.5">
              {s.keys.some((k) => (linked[k] || []).length) ? <FiCheckCircle className="text-brand-600" /> : <FiCircle className="text-ink-300" />}
              <h3 className="font-display text-sm font-bold text-ink-800">{si + 1}. {s.title}</h3>
            </header>
            <div className="grid gap-3 p-4 sm:grid-cols-2 xl:grid-cols-3">
              {s.keys.map((k) => { const e = getEntity(k); const rows = linked[k] || []; if (!e || !can(user.role, k, 'view')) return null;
                return (
                  <div key={k} className="rounded-xl border border-ink-100 p-3 transition-colors duration-200 hover:border-brand-300">
                    <div className="flex items-center gap-2"><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand-700"><Icon name={e.icon} size={16} /></span><b className="flex-1 truncate text-sm">{e.plural}</b><span className="pill pill-neutral">{rows.length}</span>
                      {can(user.role, k, 'create') && <Link to={`/app/${module}/${e.slug}/new?orderId=${id}`} className="btn-icon h-7 w-7 bg-brand-600 text-white hover:bg-brand-700 hover:text-white" title={`New ${e.label}`}><FiPlus size={14} /></Link>}</div>
                    <ul className="mt-2 space-y-1">{rows.slice(0, 4).map((r) => <li key={r.id}><Link to={`/app/${module}/${e.slug}/${r.id}`} className="flex items-center justify-between gap-2 rounded-lg px-2 py-1 text-xs text-ink-700 transition-colors hover:bg-brand-50"><span className="truncate">{e.display ? e.display(r) : r.id}</span>{e.statusField && <Badge value={r[e.statusField]} />}</Link></li>)}{rows.length > 4 && <li className="px-2 text-[11px] text-ink-400">+{rows.length - 4} more</li>}{rows.length === 0 && <li className="px-2 text-[11px] text-ink-300">Nothing yet</li>}</ul>
                  </div>); })}
            </div>
          </section>))}
      </div>
    </div>
  );
}
