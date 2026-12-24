// FILE: src/Pages/modules/lib/TrackerPrintTable.jsx — the printed Order Tracker: landscape, only the needed columns,
// header repeated on every page, no row split across two pages. Shown only when printing.
import { fmtDate, fmtMoney, fmtNum } from '../../../Components/utils/format';
import { COMPLIANCE_COLS, SAMPLE_GROUPS } from './tracker';

export const MILESTONES = [['yarnInhouseDate', 'Yarn in-house'], ['knittingStart', 'Knitting start'], ['linkingStart', 'Linking start'], ['finishingStart', 'Finishing start'], ['finalInspectionDate', 'Final inspection'], ['exFactoryDate', 'Ex-factory']];
const STAGES = SAMPLE_GROUPS.flatMap((g) => g.stages);
const show = (v) => (v === '' || v === null || v === undefined ? '—' : v);

export const latestSample = (r) => {
  const hit = [...STAGES].reverse().find(([k]) => r.stage[k]?.send || r.stage[k]?.rcv);
  if (!hit) return 'No sample sent yet';
  const s = r.stage[hit[0]];
  return `${hit[1]}: ${s.comment || (s.rcv ? 'Received by buyer' : 'Sent')}`;
};
export const latestMilestone = (r) => {
  const hit = [...MILESTONES].reverse().find(([k]) => r.plan?.[k]);
  return hit ? `${hit[1]} ${fmtDate(r.plan[hit[0]])}` : 'Not started';
};
export const approvedCount = (r) => COMPLIANCE_COLS.filter((c) => /apvd|approved/i.test(r.comp[c]?.status || '') && !/not/i.test(r.comp[c]?.status || '')).length;

export default function TrackerPrintTable({ rows, totals, filters }) {
  const th = 'border border-ink-400 bg-brand-50 px-1 py-1 text-left font-bold text-ink-800';
  const td = 'border border-ink-300 px-1 py-0.5 align-top';
  return (
    <div className="print-only">
      <p className="mb-2 text-[10px] text-ink-700">{filters}</p>
      <table className="w-full border-collapse text-[8.5px] leading-tight">
        <thead><tr>
          {['#', 'PO / Order', 'Style', 'Customer', 'Description', 'Colour', 'Qty', 'Value', 'Ship date', 'Ex-factory', 'Latest sample', 'Production', 'Shipped', 'Short', 'Compliance', 'Status'].map((h) => <th key={h} className={th}>{h}</th>)}
        </tr></thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.key} style={{ breakInside: 'avoid', pageBreakInside: 'avoid' }}>
              <td className={td}>{i + 1}</td>
              <td className={`${td} font-semibold`}>{show(r.order.poNo)}<br /><span className="font-normal text-ink-600">{show(r.order.orderNo)}</span></td>
              <td className={td}>{show(r.line.style)}</td><td className={td}>{show(r.buyerName)}</td>
              <td className={td}>{show(r.line.item || r.order.itemDescription)}</td><td className={td}>{show(r.line.color)}</td>
              <td className={`${td} text-right tabular-nums`}>{fmtNum(r.line.qty)}</td><td className={`${td} text-right tabular-nums`}>{fmtMoney(r.line.total)}</td>
              <td className={td}>{show(fmtDate(r.line.shipDate || r.order.shipmentDate))}</td><td className={td}>{show(fmtDate(r.order.factoryExDate))}</td>
              <td className={td}>{latestSample(r)}</td><td className={td}>{latestMilestone(r)}</td>
              <td className={`${td} text-right tabular-nums`}>{fmtNum(r.shippedQty)}</td><td className={`${td} text-right tabular-nums`}>{r.shippedQty ? fmtNum(r.shortQty) : '—'}</td>
              <td className={td}>{approvedCount(r)} of {COMPLIANCE_COLS.length} approved</td><td className={td}>{show(r.order.status)}</td>
            </tr>))}
          <tr style={{ breakInside: 'avoid' }}>
            <td colSpan={6} className="border border-ink-400 bg-ink-100 px-1 py-1 text-right font-bold">Total ({rows.length} lines)</td>
            <td className="border border-ink-400 bg-ink-100 px-1 py-1 text-right font-bold tabular-nums">{fmtNum(totals.qty)}</td><td className="border border-ink-400 bg-ink-100 px-1 py-1 text-right font-bold tabular-nums">{fmtMoney(totals.val)}</td>
            <td colSpan={4} className="border border-ink-400 bg-ink-100" /><td className="border border-ink-400 bg-ink-100 px-1 py-1 text-right font-bold tabular-nums">{fmtNum(totals.sh)}</td><td colSpan={3} className="border border-ink-400 bg-ink-100" />
          </tr>
        </tbody>
      </table>
    </div>
  );
}