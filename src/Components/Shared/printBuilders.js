// FILE: src/Components/Shared/printBuilders.js
// Turns (entity + record) into printable blocks. Default builder is schema-driven so EVERY form is printable;
// variants (Packing List, Commercial Invoice, Shipping Advice, Payslip) customise the layout.
import { formatValue } from "./valueRenderer";
import { amountInWords } from "../utils/words";
import { fmtMoney, fmtNum, fmtDate } from "../utils/format";
import { num } from "../constants/schema/helpers";

const sumKey = (rows, k) => (rows || []).reduce((s, r) => s + num(r[k]), 0);

export function buildBlocks(entity, rec, ctx, variant) {
  const { lookup, company } = ctx;
  const val = (f, r = rec) =>
    formatValue(f, r[f.key], r, lookup) ||
    ((r._na || []).includes(f.key) ? "N/A" : "Not provided");
  const order = (lookup("orders") || []).find((o) => o.id === rec.orderId);

  if (entity.key === "shipments" && variant)
    return shipmentVariant(variant, rec, ctx, order);
  if (entity.key === "salaries" && variant === "payslip")
    return payslip(rec, ctx);

  const blocks = [];
  entity.sections.forEach((s) => {
    const images = s.fields.filter((f) => f.type === "image" && rec[f.key]);
    const rows = s.fields
      .filter(
        (f) =>
          f.type !== "image" &&
          f.type !== "password" &&
          (!f.showIf || f.showIf(rec)),
      )
      .map((f) => [f.label, val(f)]);
    if (rows.length) blocks.push({ type: "kv", title: s.title, rows });
    if (images.length)
      blocks.push({
        type: "images",
        items: images.map((f) => ({ label: f.label, src: rec[f.key] })),
      });
  });
  (entity.grids || []).forEach((g) => {
    const cols = g.columns.filter((c) => !(c.hideIf && c.hideIf(rec)));
    const rowsData = (rec[g.key] || []).filter((r) =>
      Object.entries(r).some(([k, v]) => k !== "_id" && v !== "" && v != null),
    );
    if (!rowsData.length) return;
    const totals = g.totals || [];
    blocks.push({
      type: "table",
      title: g.title,
      columns: cols.map((c) => ({
        label:
          c.key === "vM2"
            ? rec.sizeM2
            : c.key === "vM1"
              ? rec.sizeM1
              : c.key === "vBase"
                ? rec.sizeBase || "Base"
                : c.key === "vP1"
                  ? rec.sizeP1
                  : c.key === "vP2"
                    ? rec.sizeP2
                    : c.label,
        align: ["number", "money", "percent"].includes(c.type)
          ? "right"
          : "left",
      })),
      rows: rowsData.map((r) =>
        cols.map(
          (c) =>
            formatValue(c, r[c.key], rec, lookup) ||
            ((r._na || []).includes(c.key) ? "N/A" : ""),
        ),
      ),
      totals: totals.length
        ? cols.map((c, i) =>
            i === 0
              ? "Total"
              : totals.includes(c.key)
                ? formatValue(
                    { type: c.type === "money" ? "money" : "number" },
                    sumKey(rowsData, c.key),
                    rec,
                  )
                : "",
          )
        : null,
    });
  });
  if (entity.print?.voucher && rec.amount)
    blocks.push({
      type: "text",
      title: "Amount in words",
      text: amountInWords(rec.amount, rec.currency || "USD"),
    });
  void company;
  return blocks;
}

function shipmentVariant(v, rec, ctx, order) {
  const { lookup, company } = ctx;
  const buyer = (lookup("buyers") || []).find((b) => b.id === rec.buyerId);
  const lines = (rec.lines || []).filter((r) => r.qty || r.style);
  const cur = rec.currency || "USD";
  const common = [
    ["Invoice No.", rec.invoiceNo || " "],
    ["Invoice Date", fmtDate(rec.invoiceDate)],
    ["Buyer PO", order?.poNo || " "],
    ["Order No.", order?.orderNo || " "],
    ["Buyer", buyer?.name || " "],
    ["Consignee", rec.consignee || buyer?.name || " "],
    ["Notify Party", rec.notifyParty || " "],
    ["Port of Loading", rec.portLoading || " "],
    ["Port of Discharge", rec.portDischarge || " "],
    ["Vessel / Flight", rec.vesselName || " "],
    ["B/L / AWB No.", rec.blNo || " "],
    [
      "Container / Seal",
      [rec.containerNo, rec.sealNo].filter(Boolean).join(" / ") || " ",
    ],
  ];
  if (v === "packing-list")
    return [
      { type: "kv", title: "Packing List details", rows: common },
      {
        type: "table",
        title: "Packing details",
        columns: [
          { label: "Style" },
          { label: "Colour" },
          { label: "Description" },
          { label: "Cartons", align: "right" },
          { label: "Qty (pcs)", align: "right" },
        ],
        rows: lines.map((l) => [
          l.style,
          l.color,
          l.description,
          fmtNum(l.cartons),
          fmtNum(l.qty),
        ]),
        totals: [
          "Total",
          "",
          "",
          fmtNum(sumKey(lines, "cartons")),
          fmtNum(sumKey(lines, "qty")),
        ],
      },
      {
        type: "kv",
        title: "Weights & measures",
        rows: [
          ["Total Cartons", fmtNum(rec.cartons)],
          ["Gross Weight (kg)", fmtNum(rec.grossWeight, 2)],
          ["Net Weight (kg)", fmtNum(rec.netWeight, 2)],
          ["CBM", fmtNum(rec.cbm, 2)],
        ],
      },
    ];
  if (v === "commercial-invoice") {
    const total = sumKey(lines, "amount");
    return [
      {
        type: "kv",
        title: "Commercial Invoice",
        rows: [
          ["Exporter", `${company.name}`],
          ...common,
          ["Incoterm", rec.incoterm || " "],
          ["Payment Terms", rec.paymentTerms || " "],
          ["Currency", cur],
        ],
      },
      {
        type: "table",
        title: "Goods description",
        columns: [
          { label: "Style" },
          { label: "Colour" },
          { label: "Description" },
          { label: "Qty (pcs)", align: "right" },
          { label: "Unit Price", align: "right" },
          { label: "Amount", align: "right" },
        ],
        rows: lines.map((l) => [
          l.style,
          l.color,
          l.description,
          fmtNum(l.qty),
          fmtMoney(l.unitPrice, cur),
          fmtMoney(l.amount, cur),
        ]),
        totals: [
          "Total",
          "",
          "",
          fmtNum(sumKey(lines, "qty")),
          "",
          fmtMoney(total, cur),
        ],
      },
      {
        type: "text",
        title: "Amount in words",
        text: amountInWords(total, cur),
      },
    ];
  }
  return [
    {
      type: "kv",
      title: "Shipping Advice",
      rows: [
        ...common,
        ["Booking No.", rec.bookingNo || " "],
        ["Forwarder / CNF", rec.forwarder || " "],
        ["ETD", fmtDate(rec.etd)],
        ["ETA", fmtDate(rec.eta)],
        ["Ex-factory", fmtDate(rec.exFactoryDate)],
        ["Cartons / CBM", `${fmtNum(rec.cartons)} / ${fmtNum(rec.cbm, 2)}`],
        ["Shipped Qty", fmtNum(rec.shippedQty)],
        ["Shipped Value", fmtMoney(rec.shippedValue, cur)],
        ["Docs Status", rec.docsStatus || " "],
      ],
    },
    {
      type: "text",
      title: "Enclosed documents",
      text: "Commercial Invoice · Packing List · Bill of Lading / AWB · Certificate of Origin · Export Form · Inspection Certificate (as applicable).",
    },
  ];
}

function payslip(rec, ctx) {
  const emp = (ctx.lookup("employees") || []).find(
    (e) => e.id === rec.employeeId,
  );
  const desig = (ctx.lookup("designations") || []).find(
    (d) => d.id === emp?.designationId,
  );
  const earn = [
    ["Basic", rec.basic],
    ["House Rent", rec.houseRent],
    ["Medical", rec.medical],
    ["Conveyance", rec.conveyance],
    ["Mobile", rec.mobile],
    ["Overtime", rec.overtime],
    ["Bonus / Festival", rec.bonus],
  ];
  const ded = [
    ["Income Tax (AIT)", rec.taxDeduct],
    ["Provident Fund", rec.pfDeduct],
    ["Advance Recovery", rec.advanceDeduct],
    ["Absent Deduction", rec.absentDeduct],
  ];
  const n = Math.max(earn.length, ded.length);
  return [
    {
      type: "kv",
      title: "Employee",
      rows: [
        ["Employee", emp?.name || " "],
        ["Employee ID", emp?.empCode || " "],
        ["Designation", desig?.name || " "],
        ["Department", emp?.department || " "],
        ["Pay Period", `${rec.month} ${rec.year}`],
        ["Payment Method", rec.paymentMethod || " "],
        ["Pay Date", fmtDate(rec.payDate)],
        ["Status", rec.status || " "],
      ],
    },
    {
      type: "table",
      title: "Earnings & deductions",
      columns: [
        { label: "Earnings" },
        { label: "Amount", align: "right" },
        { label: "Deductions" },
        { label: "Amount", align: "right" },
      ],
      rows: Array.from({ length: n }, (_, i) => [
        earn[i]?.[0] || "",
        earn[i] ? fmtMoney(earn[i][1] || 0, "BDT") : "",
        ded[i]?.[0] || "",
        ded[i] ? fmtMoney(ded[i][1] || 0, "BDT") : "",
      ]),
      totals: [
        "Gross Earnings",
        fmtMoney(rec.grossEarn, "BDT"),
        "Total Deductions",
        fmtMoney(rec.totalDeduct, "BDT"),
      ],
    },
    {
      type: "kv",
      title: "Net pay",
      rows: [
        ["Net Salary", fmtMoney(rec.netSalary, "BDT")],
        ["Paid Amount", fmtMoney(rec.paidAmount, "BDT")],
        ["Due Salary", fmtMoney(rec.dueSalary, "BDT")],
      ],
    },
    {
      type: "text",
      title: "Net salary in words",
      text: amountInWords(rec.netSalary, "BDT"),
    },
  ];
}
