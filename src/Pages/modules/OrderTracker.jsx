// FILE: src/Pages/modules/OrderTracker.jsx   the Excel "CORUS" tracker, live from system data
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from 'react-router-dom';
import { FiDownload, FiPrinter, FiPlus } from "react-icons/fi";
import { useCollections } from "../../Components/hooks/useCollection";
import { fmtDate, fmtMoney, fmtNum } from "../../Components/utils/format";
import { exportXlsx } from "../../Components/utils/exporters";
import PageHeader from "../../Components/Shared/PageHeader";
import SearchInput from "../../Components/Shared/SearchInput";
import Loader from "../../Components/Shared/Loader";
import TrackerPrintTable from './lib/TrackerPrintTable';
import {
  buildTrackerRows,
  SAMPLE_GROUPS,
  COMPLIANCE_COLS,
  stageClass,
} from "./lib/tracker";

const KEYS = [
  "orders",
  "buyers",
  "samples",
  "compliance",
  "productionPlans",
  "shipments",
];
const GROUP_TONE = [
  "bg-navy-900",
  "bg-brand-700",
  "bg-teal-700",
  "bg-accent-700",
  "bg-navy-700",
  "bg-brand-800",
  "bg-teal-800",
  "bg-accent-800",
  "bg-navy-800",
];

function usePrintLandscape() {
  useEffect(() => {
    const s = document.createElement("style");
    s.textContent =
      '@media print{@page{size:A4 landscape;margin:10mm 8mm 12mm}}';
    document.head.appendChild(s);
    return () => s.remove();
  }, []);
}
const Stage = ({ s }) => (
  <>
    <td className="border-b border-r border-ink-100 px-1.5 py-1 text-center text-[11px]">
      {s?.send ? fmtDate(s.send) : ""}
    </td>
    <td className="border-b border-r border-ink-100 px-1.5 py-1 text-center text-[11px]">
      {s?.rcv ? fmtDate(s.rcv) : ""}
    </td>
    <td
      className={`border-b border-r border-ink-100 px-1.5 py-1 text-center text-[11px] font-bold ${stageClass(s?.comment)}`}
    >
      {s?.comment || ""}
    </td>
  </>
);

export default function OrderTracker() {
  usePrintLandscape();
  const { module } = useParams(); const navigate = useNavigate(); const { data, loading } = useCollections(KEYS);
  const [q, setQ] = useState("");
  const [buyer, setBuyer] = useState("");
  const [season, setSeason] = useState("");
  const [status, setStatus] = useState("");
  const rows = useMemo(
    () => (loading ? [] : buildTrackerRows(data)),
    [data, loading],
  );
  const view = rows.filter(
    (r) =>
      (!buyer || r.order.buyerId === buyer) &&
      (!season || r.order.season === season) &&
      (!status || r.order.status === status) &&
      (!q ||
        `${r.order.orderNo} ${r.order.poNo} ${r.line.style} ${r.line.color} ${r.buyerName}`
          .toLowerCase()
          .includes(q.toLowerCase())),
  );
  if (loading) return <Loader />;
  const seasons = Array.from(
    new Set((data.orders || []).map((o) => o.season).filter(Boolean)),
  );
  const totals = view.reduce(
    (a, r) => ({
      qty: a.qty + (Number(r.line.qty) || 0),
      val: a.val + (Number(r.line.total) || 0),
      sh: a.sh + r.shippedQty,
    }),
    { qty: 0, val: 0, sh: 0 },
  );

  const exportXls = () => {
    const stageCols = SAMPLE_GROUPS.flatMap((g) =>
      g.stages.flatMap(([, s]) => [`${s} Send`, `${s} RCV`, `${s} Comment`]),
    );
    const headers = [
      "S/L",
      "Style No.",
      "PO",
      "Customer",
      "Description",
      "Weight",
      "Color",
      "Quantity",
      "Unit price",
      "Value",
      "Shipment Date",
      "Factory Ex",
      ...stageCols,
      "Bulk Yarn Inhoused",
      "Knitting Start",
      "Linking Start",
      "Finishing Start",
      "Final Inspection",
      "Ex-factory",
      "Invoice No",
      "Shipment qty",
      "Short qty",
      "Excess qty",
      "Cancel qty",
      "Special Instruction",
      "Price ticket sent",
      "Price ticket rcvd",
      ...COMPLIANCE_COLS,
    ];
    const out = view.map((r, i) => [
      i + 1,
      r.line.style,
      r.order.poNo,
      r.buyerName,
      r.line.item || r.order.itemDescription,
      r.order.ogWeight,
      r.line.color,
      r.line.qty,
      r.line.unitPrice,
      r.line.total,
      r.line.shipDate || r.order.shipmentDate,
      r.order.factoryExDate,
      ...SAMPLE_GROUPS.flatMap((g) =>
        g.stages.flatMap(([st]) => [
          r.stage[st]?.send || "",
          r.stage[st]?.rcv || "",
          r.stage[st]?.comment || "",
        ]),
      ),
      r.plan.yarnInhouseDate,
      r.plan.knittingStart,
      r.plan.linkingStart,
      r.plan.finishingStart,
      r.plan.finalInspectionDate,
      r.plan.exFactoryDate,
      r.invoiceNo,
      r.shippedQty,
      r.shortQty,
      r.excessQty,
      r.cancelQty,
      r.order.specialInstruction,
      r.priceTicket?.sent,
      r.priceTicket?.rcv,
      ...COMPLIANCE_COLS.map((c) =>
        r.comp[c] ? `${r.comp[c].status} ${r.comp[c].date || ""}` : "",
      ),
    ]);
    exportXlsx("order-tracker", headers, out, "Tracker");
  };

  const th =
    "border-b border-r border-navy-700 px-1.5 py-1 text-center text-[10px] font-bold uppercase tracking-wide text-white";
  const cell = "border-b border-r border-ink-100 px-1.5 py-1 text-[11px]";
  return (
    <div className="page-enter">
      <PageHeader
        icon="FiGrid"
        title="Order Tracker"
        subtitle="One row per order line. Dates and approvals come from the sample, approval, production and shipment records."
        actions={
          <>
            <button className="btn btn-outline" onClick={exportXls}>
              <FiDownload /> Excel
            </button>
            <button className="btn btn-outline" onClick={() => window.print()}>
              <FiPrinter /> Print
            </button>
            <Link to={`/app/${module}/orders/new`} className="btn btn-primary">
              <FiPlus /> New order
            </Link>
          </>
        }
      />
      <div className="card mb-4 flex flex-wrap items-end gap-3 p-4 no-print">
        <SearchInput
          className="w-64"
          value={q}
          onChange={setQ}
          placeholder="Search PO, style, colour, buyer…"
        />
        <label className="flex flex-col gap-1">
          <span className="label !mb-0">Buyer</span>
          <select
            className="input w-44 py-1.5"
            value={buyer}
            onChange={(e) => setBuyer(e.target.value)}
          >
            <option value="">All</option>
            {(data.buyers || []).map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1">
          <span className="label !mb-0">Season</span>
          <select
            className="input w-36 py-1.5"
            value={season}
            onChange={(e) => setSeason(e.target.value)}
          >
            <option value="">All</option>
            {seasons.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1">
          <span className="label !mb-0">Order status</span>
          <select
            className="input w-40 py-1.5"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="">All</option>
            {[
              "Draft",
              "Confirmed",
              "In Sampling",
              "In Production",
              "Shipped",
              "Closed",
              "Cancelled",
            ].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <div className="ml-auto flex gap-5 text-sm">
          <span>
            Lines <b>{view.length}</b>
          </span>
          <span>
            Qty <b>{fmtNum(totals.qty)}</b>
          </span>
          <span>
            Value <b>{fmtMoney(totals.val)}</b>
          </span>
          <span>
            Shipped <b>{fmtNum(totals.sh)}</b>
          </span>
        </div>
      </div>
      <TrackerPrintTable
        rows={view}
        totals={totals}
        filters={`Printed ${fmtDate(new Date().toISOString())} · ${view.length} order line(s)${buyer ? ` · Buyer: ${(data.buyers || []).find((b) => b.id === buyer)?.name || ""}` : ""}${season ? ` · Season: ${season}` : ""}${status ? ` · Status: ${status}` : ""}${q ? ` · Search: “${q}”` : ""}`}
      />
            <TrackerPrintTable rows={view} totals={totals} filters={`Printed ${fmtDate(new Date().toISOString())} · ${view.length} order line(s)${buyer ? ` · Buyer: ${(data.buyers || []).find((b) => b.id === buyer)?.name || ''}` : ''}${season ? ` · Season: ${season}` : ''}${status ? ` · Status: ${status}` : ''}${q ? ` · Search: “${q}”` : ''}`} />
      <div className="card no-print overflow-hidden">
        <div className="table-scroll max-h-[70vh]">
          <table className="w-max min-w-full border-separate border-spacing-0">
            <thead className="sticky top-0 z-10">
              <tr>
                <th
                  colSpan={4}
                  className={`${th} sticky left-0 z-20 bg-navy-900`}
                >
                  Order
                </th>
                <th colSpan={9} className={`${th} bg-navy-900`}>
                  Order details
                </th>
                {SAMPLE_GROUPS.map((g, gi) => (
                  <th
                    key={g.title}
                    colSpan={g.stages.length * 3}
                    className={`${th} ${GROUP_TONE[(gi + 1) % GROUP_TONE.length]}`}
                  >
                    {g.title}
                  </th>
                ))}
                <th colSpan={7} className={`${th} bg-brand-800`}>
                  Production milestones
                </th>
                <th colSpan={5} className={`${th} bg-teal-800`}>
                  Shipment
                </th>
                <th colSpan={3} className={`${th} bg-accent-800`}>
                  Price ticket / Special
                </th>
                <th
                  colSpan={COMPLIANCE_COLS.length}
                  className={`${th} bg-navy-800`}
                >
                  Compliance approvals
                </th>
              </tr>
              <tr className="bg-navy-800">
                {["S/L", "PO", "Style No.", "Customer"].map((h, i) => (
                  <th
                    key={h}
                    className={`${th} sticky z-20 bg-navy-800`}
                    style={{ left: [0, 42, 130, 218][i] }}
                  >
                    {h}
                  </th>
                ))}
                {[
                  "Picture",
                  "Description",
                  "Weight",
                  "Color",
                  "Qty",
                  "Unit price",
                  "Value",
                  "Shipment Date",
                  "Factory Ex",
                ].map((h) => (
                  <th key={h} className={`${th} bg-navy-800`}>
                    {h}
                  </th>
                ))}
                {SAMPLE_GROUPS.flatMap((g) =>
                  g.stages.map(([, s]) => (
                    <th key={s} colSpan={3} className={`${th} bg-navy-700`}>
                      {s}
                    </th>
                  )),
                )}
                {[
                  "Yarn Inhoused",
                  "Knitting Start",
                  "Linking Start",
                  "Finishing Start",
                  "Final Insp.",
                  "Ex-factory",
                  "Invoice No",
                ].map((h) => (
                  <th key={h} className={`${th} bg-navy-800`}>
                    {h}
                  </th>
                ))}
                {["Shipped Qty", "Value", "Short", "Excess", "Cancel"].map(
                  (h) => (
                    <th key={h} className={`${th} bg-navy-800`}>
                      {h}
                    </th>
                  ),
                )}
                {[
                  "Price ticket sent",
                  "Price ticket rcvd",
                  "Special Instruction",
                ].map((h) => (
                  <th key={h} className={`${th} bg-navy-800`}>
                    {h}
                  </th>
                ))}
                {COMPLIANCE_COLS.map((h) => (
                  <th key={h} className={`${th} bg-navy-800`}>
                    {h}
                  </th>
                ))}
              </tr>
              <tr className="bg-navy-700">
                <th colSpan={13} className={th} />
                {SAMPLE_GROUPS.flatMap((g) =>
                  g.stages.flatMap(([st]) =>
                    ["Sent", "RCV", "Comment"].map((x) => (
                      <th
                        key={st + x}
                        className={`${th} bg-navy-700 font-semibold normal-case`}
                      >
                        {x}
                      </th>
                    )),
                  ),
                )}
                <th
                  colSpan={7 + 5 + 3 + COMPLIANCE_COLS.length}
                  className={th}
                />
              </tr>
            </thead>
            <tbody>
              {view.length === 0 && (
                <tr>
                  <td
                    colSpan={40}
                    className="px-4 py-12 text-center text-sm text-ink-400"
                  >
                    No orders match.
                  </td>
                </tr>
              )}
              {view.map((r, i) => (
                <tr
                  key={r.key}
                  className="row-hover animate-fade-in cursor-pointer"
                  title="Open this order"
                  onClick={() =>
                    navigate(`/app/${module}/order-tracker/${r.order.id}`)
                  }
                >
                  <td
                    className={`${cell} sticky left-0 z-[5] w-[42px] bg-white text-center`}
                  >
                    {i + 1}
                  </td>
                  <td
                    className={`${cell} sticky z-[5] w-[88px] bg-white font-semibold`}
                    style={{ left: 42 }}
                  >
                    <span className="text-brand-700 hover:underline">
                      {r.order.poNo || r.order.orderNo}
                    </span>
                  </td>
                  <td
                    className={`${cell} sticky z-[5] w-[88px] bg-white font-semibold`}
                    style={{ left: 130 }}
                  >
                    {r.line.style}
                  </td>
                  <td
                    className={`${cell} sticky z-[5] w-[110px] bg-white`}
                    style={{ left: 218 }}
                  >
                    {r.buyerName}
                  </td>
                  <td className={`${cell} text-center`}>
                    {r.order.itemImage ? (
                      <img
                        src={r.order.itemImage}
                        alt=""
                        className="mx-auto h-10 w-10 rounded object-cover"
                      />
                    ) : (
                      ""
                    )}
                  </td>
                  <td className={`${cell} min-w-48`}>
                    {r.line.item || r.order.itemDescription}
                  </td>
                  <td className={cell}>{r.order.ogWeight}</td>
                  <td className={`${cell} font-semibold`}>{r.line.color}</td>
                  <td
                    className={`${cell} text-right font-semibold tabular-nums`}
                  >
                    {fmtNum(r.line.qty)}
                  </td>
                  <td className={`${cell} text-right tabular-nums`}>
                    {fmtMoney(r.line.unitPrice)}
                  </td>
                  <td className={`${cell} text-right tabular-nums`}>
                    {fmtMoney(r.line.total)}
                  </td>
                  <td className={cell}>
                    {fmtDate(r.line.shipDate || r.order.shipmentDate)}
                  </td>
                  <td className={cell}>{fmtDate(r.order.factoryExDate)}</td>
                  {SAMPLE_GROUPS.flatMap((g) =>
                    g.stages.map(([st]) => <Stage key={st} s={r.stage[st]} />),
                  )}
                  {[
                    "yarnInhouseDate",
                    "knittingStart",
                    "linkingStart",
                    "finishingStart",
                    "finalInspectionDate",
                    "exFactoryDate",
                  ].map((k) => (
                    <td key={k} className={`${cell} text-center`}>
                      {r.plan[k] ? fmtDate(r.plan[k]) : ""}
                    </td>
                  ))}
                  <td className={cell}>{r.invoiceNo}</td>
                  <td className={`${cell} text-right tabular-nums`}>
                    {r.shippedQty || ""}
                  </td>
                  <td className={`${cell} text-right tabular-nums`}>
                    {r.shippedQty ? fmtMoney(r.shippedValue) : ""}
                  </td>
                  <td
                    className={`${cell} text-right tabular-nums ${r.shortQty && r.shippedQty ? "font-bold text-rose-700" : ""}`}
                  >
                    {r.shippedQty ? r.shortQty : ""}
                  </td>
                  <td
                    className={`${cell} text-right tabular-nums ${r.excessQty ? "font-bold text-accent-700" : ""}`}
                  >
                    {r.excessQty || ""}
                  </td>
                  <td className={`${cell} text-right tabular-nums`}>
                    {r.cancelQty || ""}
                  </td>
                  <td className={`${cell} text-center`}>
                    {r.priceTicket?.sent ? fmtDate(r.priceTicket.sent) : ""}
                  </td>
                  <td className={`${cell} text-center`}>
                    {r.priceTicket?.rcv ? fmtDate(r.priceTicket.rcv) : ""}
                  </td>
                  <td className={`${cell} min-w-40`}>
                    {r.first ? r.order.specialInstruction : ""}
                  </td>
                  {COMPLIANCE_COLS.map((c) => (
                    <td
                      key={c}
                      className={`${cell} text-center font-semibold ${stageClass(r.comp[c]?.status)}`}
                    >
                      {r.comp[c]
                        ? r.comp[c].date
                          ? fmtDate(r.comp[c].date)
                          : r.comp[c].status
                        : ""}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <p className="no-print mt-3 flex flex-wrap items-center gap-3 text-xs text-ink-500"><b>Click any row to open that order.</b><span className="pill bg-brand-100 text-brand-800">Apvd</span>
        <span className="pill bg-accent-100 text-accent-800">
          AWC / Resubmit
        </span>
        <span className="pill bg-rose-100 text-rose-800">Not Apvd</span>
        <span className="pill bg-teal-50 text-teal-800">Sent / Pending</span>
      </p>
    </div>
  );
}
