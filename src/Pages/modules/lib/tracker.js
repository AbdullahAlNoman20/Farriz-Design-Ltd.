// FILE: src/Pages/modules/lib/tracker.js   builds the "Order Tracker" (the CORUS Excel sheet) from live system data
import { num } from "../../../Components/constants/schema/helpers";

export const SAMPLE_GROUPS = [
  {
    title: "Accessories",
    stages: [["Accessories / Main Label", "Main Label"]],
  },
  {
    title: "Fit Samples",
    stages: [
      ["1st Fit Sample", "1st Fit"],
      ["2nd Fit Sample", "2nd Fit"],
      ["3rd Fit Sample", "3rd Fit"],
      ["4th Fit Sample", "4th Fit"],
    ],
  },
  {
    title: "Lab Dip",
    stages: [
      ["1st Lab Dip", "1st L/D"],
      ["2nd Lab Dip", "2nd L/D"],
    ],
  },
  {
    title: "Pre-Production",
    stages: [
      ["PP Sample", "PP"],
      ["2nd PP Sample", "2nd PP"],
      ["3rd PP Sample", "3rd PP"],
      ["1st Knit Down", "Knit Down"],
      ["2nd Knit Down", "2nd Knit Down"],
      ["TOP Sample", "TOP"],
    ],
  },
  { title: "Salesman", stages: [["Salesman / Showroom Sample", "Salesman"]] },
];
export const COMPLIANCE_COLS = [
  "Care Label",
  "Shipping Mark",
  "Poly Bag",
  "DC Sticker",
  "Placement Approval",
  "Trim Card",
];

const latest = (rows) =>
  rows
    .slice()
    .sort((a, b) =>
      (b.sendDate || b.createdAt || "").localeCompare(
        a.sendDate || a.createdAt || "",
      ),
    )[0];

export function buildTrackerRows(d) {
  const buyers = Object.fromEntries((d.buyers || []).map((b) => [b.id, b]));
  const rows = [];
  (d.orders || []).forEach((o) => {
    const smp = (d.samples || []).filter((s) => s.orderId === o.id);
    const cmp = (d.compliance || []).filter((c) => c.orderId === o.id);
    const plan =
      (d.productionPlans || []).find((p) => p.orderId === o.id) || {};
    const ships = (d.shipments || []).filter((s) => s.orderId === o.id);
    const lines =
      o.lines && o.lines.length
        ? o.lines
        : [
            {
              style: o.styleNo,
              color: o.colorWay,
              item: o.itemDescription,
              qty: o.totalQty,
              unitPrice: o.avgPrice,
              total: o.totalValue,
              shipDate: o.shipmentDate,
            },
          ];
    lines.forEach((l, i) => {
      const shippedLine = ships.reduce(
        (s, sh) =>
          s +
          (sh.lines || [])
            .filter(
              (x) =>
                String(x.style || "").toLowerCase() ===
                  String(l.style || "").toLowerCase() &&
                String(x.color || "").toLowerCase() ===
                  String(l.color || "").toLowerCase(),
            )
            .reduce((a, x) => a + num(x.qty), 0),
        0,
      );
      const stage = {};
      SAMPLE_GROUPS.forEach((g) =>
        g.stages.forEach(([st]) => {
          const r = latest(smp.filter((s) => s.stage === st));
          stage[st] = r
            ? {
                send: r.sendDate,
                rcv: r.buyerRcvDate,
                comment:
                  r.comment && r.comment !== "Pending" ? r.comment : r.status,
              }
            : null;
        }),
      );
      const comp = {};
      COMPLIANCE_COLS.forEach((c) => {
        const r = latest(cmp.filter((x) => x.type === c));
        comp[c] = r
          ? { date: r.approvedOn || r.rcvDate || r.sentDate, status: r.status }
          : null;
      });
      const pt = latest(cmp.filter((x) => x.type === "Price Ticket"));
      rows.push({
        key: `${o.id}-${i}`,
        order: o,
        line: l,
        first: i === 0,
        buyerName: buyers[o.buyerId]?.name || " ",
        stage,
        comp,
        priceTicket: pt
          ? { sent: pt.sentDate, rcv: pt.rcvDate, status: pt.status }
          : null,
        plan,
        invoiceNo: ships
          .map((s) => s.invoiceNo)
          .filter(Boolean)
          .join(", "),
        shippedQty: shippedLine,
        shippedValue: shippedLine * num(l.unitPrice),
        shortQty: Math.max(0, num(l.qty) - shippedLine),
        excessQty: Math.max(0, shippedLine - num(l.qty)),
        cancelQty:
          i === 0 ? ships.reduce((s, x) => s + num(x.cancelQty), 0) : 0,
      });
    });
  });
  return rows;
}
export const stageClass = (v) => {
  const s = String(v || "").toLowerCase();
  if (!s) return "";
  if (/not apvd|not approved|reject/.test(s))
    return "bg-rose-100 text-rose-800";
  if (/awc|resubmit/.test(s)) return "bg-accent-100 text-accent-800";
  if (/apvd|approved/.test(s)) return "bg-brand-100 text-brand-800";
  if (/sent|pending|planned/.test(s)) return "bg-teal-50 text-teal-800";
  return "bg-ink-100 text-ink-700";
};
