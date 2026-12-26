// FILE: src/Pages/modules/OrderTrackerDetail.jsx — one order of the tracker, every detail, printable (same tab)
import { useMemo } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { FiEdit2, FiFolder, FiPrinter } from 'react-icons/fi';
import { useCollections } from '../../Components/hooks/useCollection';
import { fmtDate, fmtMoney, fmtNum } from '../../Components/utils/format';
import { OrderThumb } from '../../Components/Shared/Photo';
import Badge from '../../Components/Shared/Badge';
import Loader from '../../Components/Shared/Loader';
import PageHeader from '../../Components/Shared/PageHeader';
import TrackerPrintTable from './lib/TrackerPrintTable';
import { MILESTONES } from './lib/TrackerPrintTable';
import { buildTrackerRows, SAMPLE_GROUPS, COMPLIANCE_COLS, stageClass } from './lib/tracker';
import OrderRoadmap from './lib/OrderRoadmap';
import { WORKFLOW_KEYS } from './lib/workflow';

const KEYS = Array.from(new Set(['orders', 'buyers', 'samples', 'compliance', 'productionPlans', 'shipments', ...WORKFLOW_KEYS]));
const show = (v) => (v === '' || v === null || v === undefined ? '—' : v);
const th = 'border border-ink-300 bg-brand-50 px-2 py-1.5 text-left text-[11px] font-bold text-ink-800';
const td = 'border border-ink-200 px-2 py-1.5 text-[12px]';
const Section = ({ title, children }) => (<section className="card mb-5 break-inside-avoid p-4"><h3 className="mb-3 border-b-2 border-brand-600 pb-1 font-display text-sm font-extrabold uppercase tracking-wide text-brand-800">{title}</h3>{children}</section>);

export default function OrderTrackerDetail() {
  const { id, module } = useParams(); const { data, loading } = useCollections(KEYS);
  const rows = useMemo(() => (loading ? [] : buildTrackerRows(data).filter((r) => r.order.id === id)), [data, loading, id]);
  if (loading) return <Loader />;
  if (!rows.length) return <p className="card p-8 text-center text-sm text-ink-500">This order is not in the tracker (it may have been deleted).</p>;
  const first = rows[0]; const o = first.order;
  const ships = (data.shipments || []).filter((s) => s.orderId === id);
  const qty = rows.reduce((s, r) => s + (Number(r.line.qty) || 0), 0); const val = rows.reduce((s, r) => s + (Number(r.line.total) || 0), 0); const shipped = rows.reduce((s, r) => s + r.shippedQty, 0);
  const facts = [['Order No.', o.orderNo], ['Buyer PO', o.poNo], ['Customer', first.buyerName], ['Style', o.styleNo], ['Season', `${o.season || ''} ${o.year || ''}`.trim()], ['Item', o.itemDescription], ['Weight', o.ogWeight], ['Shipment date', fmtDate(o.shipmentDate)], ['Ex-factory date', fmtDate(o.factoryExDate)], ['Total quantity', fmtNum(qty)], ['Total value', fmtMoney(val, o.currency)], ['Shipped so far', fmtNum(shipped)]];

  return (
    <div className="page-enter">
      <PageHeader icon="FiGrid" title={`Order ${o.orderNo} — tracker details`} subtitle={`${first.buyerName} · PO ${show(o.poNo)}`}
        actions={<>
          <Link to={`/app/${module}/order-centre/${id}`} className="btn btn-outline"><FiFolder /> All documents</Link>
          <Link to={`/app/${module}/orders/${id}`} className="btn btn-outline"><FiEdit2 /> Order sheet</Link>
          <button className="btn btn-navy" onClick={() => window.print()}><FiPrinter /> Print this order</button>
        </>} />
      <div className="print-only mb-2 text-[11px]"><b>Order {o.orderNo}</b> · {first.buyerName} · PO {show(o.poNo)}</div>

      <Section title="Order summary">
        <div className="flex flex-wrap items-start gap-5">
          <OrderThumb order={o} className="h-32 w-32 rounded-xl" />
          <dl className="grid flex-1 grid-cols-2 gap-x-6 gap-y-2 text-sm md:grid-cols-4">
            {facts.map(([k, v]) => <div key={k}><dt className="label !mb-0">{k}</dt><dd className="font-semibold text-ink-900">{show(v)}</dd></div>)}
            <div><dt className="label !mb-0">Status</dt><dd><Badge value={o.status} /></dd></div>
          </dl>
        </div>
        <p className="mt-3 text-sm"><b>Special instruction: </b>{show(o.specialInstruction)}</p>
      </Section>

      <OrderRoadmap order={o} data={data} base={`/app/${module}`} />

      <Section title="Order lines">
        <div className="table-scroll"><table className="w-full border-collapse"><thead><tr>{['Style', 'Colour', 'Item', 'Qty', 'Unit price', 'Value', 'Ship date', 'Shipped', 'Short', 'Excess'].map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead>
          <tbody>{rows.map((r) => <tr key={r.key} style={{ breakInside: 'avoid' }}><td className={td}>{show(r.line.style)}</td><td className={td}>{show(r.line.color)}</td><td className={td}>{show(r.line.item || o.itemDescription)}</td><td className={`${td} text-right`}>{fmtNum(r.line.qty)}</td><td className={`${td} text-right`}>{fmtMoney(r.line.unitPrice)}</td><td className={`${td} text-right`}>{fmtMoney(r.line.total)}</td><td className={td}>{show(fmtDate(r.line.shipDate || o.shipmentDate))}</td><td className={`${td} text-right`}>{fmtNum(r.shippedQty)}</td><td className={`${td} text-right`}>{r.shippedQty ? fmtNum(r.shortQty) : '—'}</td><td className={`${td} text-right`}>{r.shippedQty ? fmtNum(r.excessQty) : '—'}</td></tr>)}
            <tr><td colSpan={3} className={`${td} bg-ink-100 text-right font-bold`}>Total</td><td className={`${td} bg-ink-100 text-right font-bold`}>{fmtNum(qty)}</td><td className={`${td} bg-ink-100`} /><td className={`${td} bg-ink-100 text-right font-bold`}>{fmtMoney(val)}</td><td className={`${td} bg-ink-100`} /><td className={`${td} bg-ink-100 text-right font-bold`}>{fmtNum(shipped)}</td><td colSpan={2} className={`${td} bg-ink-100`} /></tr></tbody></table></div>
      </Section>

      <Section title="Samples and approvals">
        <div className="table-scroll"><table className="w-full border-collapse"><thead><tr>{['Group', 'Stage', 'Sent', 'Received by buyer', 'Comment / status'].map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead>
          <tbody>{SAMPLE_GROUPS.flatMap((g) => g.stages.map(([k, label]) => { const s = first.stage[k]; return (
            <tr key={k} style={{ breakInside: 'avoid' }}><td className={td}>{g.title}</td><td className={`${td} font-semibold`}>{label}</td><td className={td}>{s?.send ? fmtDate(s.send) : 'Not sent'}</td><td className={td}>{s?.rcv ? fmtDate(s.rcv) : 'Not received'}</td><td className={`${td} font-semibold ${stageClass(s?.comment)}`}>{s?.comment || 'No record'}</td></tr>); }))}</tbody></table></div>
      </Section>

      <div className="grid gap-5 lg:grid-cols-2">
        <Section title="Production milestones">
          <table className="w-full border-collapse"><tbody>{MILESTONES.map(([k, label]) => <tr key={k} style={{ breakInside: 'avoid' }}><td className={`${td} w-1/2 bg-ink-50 font-semibold`}>{label}</td><td className={td}>{first.plan[k] ? fmtDate(first.plan[k]) : 'Not planned'}</td></tr>)}</tbody></table>
        </Section>
        <Section title="Compliance approvals">
          <table className="w-full border-collapse"><tbody>
            {COMPLIANCE_COLS.map((c) => <tr key={c} style={{ breakInside: 'avoid' }}><td className={`${td} w-1/2 bg-ink-50 font-semibold`}>{c}</td><td className={`${td} font-semibold ${stageClass(first.comp[c]?.status)}`}>{first.comp[c] ? `${first.comp[c].status}${first.comp[c].date ? ` · ${fmtDate(first.comp[c].date)}` : ''}` : 'No record'}</td></tr>)}
            <tr><td className={`${td} bg-ink-50 font-semibold`}>Price ticket</td><td className={td}>{first.priceTicket ? `Sent ${first.priceTicket.sent ? fmtDate(first.priceTicket.sent) : '—'} · Received ${first.priceTicket.rcv ? fmtDate(first.priceTicket.rcv) : '—'}` : 'No record'}</td></tr>
          </tbody></table>
        </Section>
      </div>

      <Section title="Shipments">
        {ships.length === 0 ? <p className="text-sm text-ink-500">No shipment has been recorded for this order yet.</p> : (
          <div className="table-scroll"><table className="w-full border-collapse"><thead><tr>{['Shipment', 'Invoice', 'Ex-factory', 'ETD', 'ETA', 'Shipped qty', 'Status'].map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead>
            <tbody>{ships.map((s) => <tr key={s.id} style={{ breakInside: 'avoid' }}><td className={td}>{show(s.shipNo)}</td><td className={td}>{show(s.invoiceNo)}</td><td className={td}>{show(fmtDate(s.exFactoryDate))}</td><td className={td}>{show(fmtDate(s.etd))}</td><td className={td}>{show(fmtDate(s.eta))}</td><td className={`${td} text-right`}>{fmtNum(s.shippedQty)}</td><td className={td}>{show(s.status)}</td></tr>)}</tbody></table></div>)}
      </Section>
    </div>
  );
}