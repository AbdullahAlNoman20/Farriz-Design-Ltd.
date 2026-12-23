// FILE: src/Pages/modules/Reports.jsx   report centre (date-filtered, exportable, printable on letterhead)
import { useMemo, useState } from "react";
import { FiDownload, FiPrinter } from "react-icons/fi";
import { useCollections } from "../../Components/hooks/useCollection";
import { useAuth } from "../../Components/hooks/useAuth";
import { can } from "../../Components/constants/permissions";
import { exportCsv, exportXlsx } from "../../Components/utils/exporters";
import {
  fmtDate,
  fmtMoney,
  fmtNum,
  daysBetween,
  todayIso,
} from "../../Components/utils/format";
import { num } from "../../Components/constants/schema/helpers";
import PageHeader from "../../Components/Shared/PageHeader";
import Loader from "../../Components/Shared/Loader";
import EmptyState from "../../Components/Shared/EmptyState";
import Icon from "../../Components/Shared/Icon";
import { partyTotals } from "./lib/finance";

const KEYS = [
  "orders",
  "buyers",
  "suppliers",
  "users",
  "factories",
  "samples",
  "shipments",
  "costings",
  "tna",
  "dailyProduction",
  "creditVouchers",
  "debitVouchers",
  "purchaseOrders",
  "accessoriesOrders",
  "commissionInvoices",
  "inspections",
  "employees",
  "designations",
  "salaries",
  "attendance",
  "leaves",
  "compliance",
  "bankAccounts",
  "cashAdjustments",
  "bankTransactions",
];
const inRange = (d, { from, to }) =>
  (!from || String(d || "") >= from) && (!to || String(d || "") <= to);
const nm = (list, id, k = "name") => list?.find((x) => x.id === id)?.[k] || " ";

const REPORTS = [
  {
    key: "order",
    label: "Order Report",
    icon: "FiShoppingCart",
    entity: "orders",
    dated: true,
    cols: [
      "Date",
      "Order No.",
      "PO",
      "Party",
      "Merchandiser",
      "Style",
      "Dept",
      "GSM",
      "Shipment Mode",
      "Payment Mode",
      "Year",
      "Season",
      "Qty",
      "Value",
      "Status",
    ],
    rows: (d, f) =>
      d.orders
        .filter((o) => inRange(o.contractDate || o.createdAt?.slice(0, 10), f))
        .map((o) => [
          fmtDate(o.contractDate || o.createdAt),
          o.orderNo,
          o.poNo,
          nm(d.buyers, o.buyerId),
          nm(d.users, o.bdMerchandiserId),
          o.styleNo,
          o.dept,
          o.gsm,
          o.shipmentMode,
          o.paymentMode,
          o.year,
          o.season,
          fmtNum(o.totalQty),
          fmtMoney(o.totalValue),
          o.status,
        ]),
  },
  {
    key: "transaction",
    label: "Transaction Report",
    icon: "FiRepeat",
    entity: "creditVouchers",
    dated: true,
    cols: [
      "Date",
      "Voucher No.",
      "Party Name",
      "Party Type",
      "Voucher Type",
      "Payment Method",
      "Payment Type",
      "Amount",
      "Created By",
      "Remarks",
    ],
    rows: (d, f) =>
      [
        ...d.creditVouchers.map((v) => ({
          ...v,
          t: "Credit",
          date: v.billDate,
        })),
        ...d.debitVouchers.map((v) => ({ ...v, t: "Debit", date: v.billDate })),
      ]
        .filter((v) => inRange(v.date, f))
        .sort((a, b) => (a.date || "").localeCompare(b.date || ""))
        .map((v) => [
          fmtDate(v.date),
          v.billNo,
          nm(v.partyType === "Supplier" ? d.suppliers : d.buyers, v.partyId),
          v.partyType,
          `${v.t} Voucher`,
          v.paymentMethod,
          v.paymentType,
          `${v.t === "Credit" ? "+" : "−"}${fmtMoney(v.amount)}`,
          v.createdByName,
          v.remarks,
        ]),
  },
  {
    key: "production",
    label: "Production Report",
    icon: "FiActivity",
    entity: "dailyProduction",
    dated: true,
    cols: [
      "Date",
      "Order",
      "Style",
      "Line",
      "Stage",
      "Daily",
      "Total",
      "Balance",
      "Remarks",
    ],
    rows: (d, f) =>
      d.dailyProduction
        .filter((p) => inRange(p.date, f))
        .flatMap((p) =>
          (p.stages || []).map((s) => [
            fmtDate(p.date),
            nm(d.orders, p.orderId, "orderNo"),
            p.styleNo,
            p.line,
            s.stage,
            fmtNum(s.daily),
            fmtNum(s.total),
            fmtNum(Math.max(0, num(p.totalQty) - num(s.total))),
            s.remarks,
          ]),
        ),
  },
  {
    key: "sales",
    label: "Sales Invoice Report",
    icon: "FiFileText",
    entity: "shipments",
    dated: true,
    cols: [
      "Date",
      "Invoice No.",
      "Party",
      "Order",
      "Total Bill",
      "Total Paid",
      "Total Due",
      "Status",
    ],
    rows: (d, f) =>
      d.shipments
        .filter((s) => inRange(s.invoiceDate, f))
        .map((s) => {
          const paid = d.creditVouchers
            .filter(
              (v) =>
                v.orderId === s.orderId && v.paymentType !== "Advance Payment",
            )
            .reduce((a, v) => a + num(v.amount), 0);
          const bill = num(s.shippedValue);
          return [
            fmtDate(s.invoiceDate),
            s.invoiceNo,
            nm(d.buyers, s.buyerId),
            nm(d.orders, s.orderId, "orderNo"),
            fmtMoney(bill),
            fmtMoney(Math.min(paid, bill)),
            fmtMoney(Math.max(0, bill - paid)),
            bill - paid <= 0 ? "Paid" : paid > 0 ? "Partial" : "Unpaid",
          ];
        }),
  },
  {
    key: "purchase",
    label: "Purchase Invoice Report",
    icon: "FiShoppingBag",
    entity: "purchaseOrders",
    dated: true,
    cols: [
      "Date",
      "Invoice / PO",
      "Supplier",
      "Category",
      "Total Bill",
      "Status",
    ],
    rows: (d, f) =>
      [
        ...d.purchaseOrders.map((p) => [
          p.orderDate,
          p.poNo,
          nm(d.suppliers, p.supplierId),
          p.category,
          p.totalAmount,
          p.status,
        ]),
        ...d.accessoriesOrders.map((a) => [
          a.date,
          a.invoiceNo,
          nm(d.suppliers, a.supplierId),
          "Accessories",
          a.ttlAmount,
          "Ordered",
        ]),
      ]
        .filter((r) => inRange(r[0], f))
        .map((r) => [fmtDate(r[0]), r[1], r[2], r[3], fmtMoney(r[4]), r[5]]),
  },
  {
    key: "buyerDue",
    label: "Buyer Due List",
    icon: "FiAlertCircle",
    entity: "buyers",
    cols: [
      "Party Name",
      "Phone",
      "Country",
      "Total Bill",
      "Pay Amount",
      "Advance",
      "Due Amount",
    ],
    rows: (d) =>
      partyTotals(d).buyers.map((p) => [
        p.name,
        p.phone,
        p.country,
        fmtMoney(p.totalBill),
        fmtMoney(p.pay),
        fmtMoney(p.advance),
        fmtMoney(p.due),
      ]),
  },
  {
    key: "supplierDue",
    label: "Supplier Due List",
    icon: "FiAlertCircle",
    entity: "suppliers",
    cols: [
      "Party Name",
      "Phone",
      "Country",
      "Total Bill",
      "Pay Amount",
      "Advance",
      "Due Amount",
    ],
    rows: (d) =>
      partyTotals(d).suppliers.map((p) => [
        p.name,
        p.phone,
        p.country,
        fmtMoney(p.totalBill),
        fmtMoney(p.pay),
        fmtMoney(p.advance),
        fmtMoney(p.due),
      ]),
  },
  {
    key: "sample",
    label: "Sample Status Report",
    icon: "FiBox",
    entity: "samples",
    dated: true,
    cols: [
      "Sample No.",
      "Order",
      "Style",
      "Stage",
      "Sent",
      "Buyer RCV",
      "Days waiting",
      "Comment",
      "Status",
      "AWB",
    ],
    rows: (d, f) =>
      d.samples
        .filter((s) => inRange(s.sendDate || s.createdAt?.slice(0, 10), f))
        .map((s) => [
          s.sampleNo,
          nm(d.orders, s.orderId, "orderNo"),
          s.styleNo,
          s.stage,
          fmtDate(s.sendDate),
          fmtDate(s.buyerRcvDate),
          s.sendDate && !s.buyerRcvDate
            ? daysBetween(s.sendDate, todayIso())
            : "",
          s.comment,
          s.status,
          s.awbNo,
        ]),
  },
  {
    key: "shipment",
    label: "Shipment Report",
    icon: "FiTruck",
    entity: "shipments",
    dated: true,
    cols: [
      "Ship No.",
      "Invoice",
      "Order",
      "Buyer",
      "Shipped Qty",
      "Short",
      "Excess",
      "Cancel",
      "Value",
      "ETD",
      "ETA",
      "Docs",
      "Status",
    ],
    rows: (d, f) =>
      d.shipments
        .filter((s) => inRange(s.exFactoryDate || s.invoiceDate, f))
        .map((s) => [
          s.shipNo,
          s.invoiceNo,
          nm(d.orders, s.orderId, "orderNo"),
          nm(d.buyers, s.buyerId),
          fmtNum(s.shippedQty),
          fmtNum(s.shortQty),
          fmtNum(s.excessQty),
          fmtNum(s.cancelQty),
          fmtMoney(s.shippedValue),
          fmtDate(s.etd),
          fmtDate(s.eta),
          s.docsStatus,
          s.status,
        ]),
  },
  {
    key: "costing",
    label: "Costing Summary",
    icon: "FiDollarSign",
    entity: "costings",
    dated: true,
    cols: [
      "Costing No.",
      "Order",
      "Style",
      "Version",
      "Cost / pc",
      "FOB / pc",
      "FOB / dz",
      "Commission / pc",
      "Status",
    ],
    rows: (d, f) =>
      d.costings
        .filter((c) => inRange(c.date, f))
        .map((c) => [
          c.costNo,
          nm(d.orders, c.orderId, "orderNo"),
          c.styleNo,
          c.version,
          fmtMoney(c.subtotalPerPc),
          fmtMoney(c.fobPerPc),
          fmtMoney(c.fobPerDz),
          fmtMoney(c.commissionPerPc),
          c.status,
        ]),
  },
  {
    key: "tnaDelay",
    label: "TNA Delay Report",
    icon: "FiCalendar",
    entity: "tna",
    cols: ["Order", "Style", "Task", "Owner", "Planned", "Days late"],
    rows: (d) =>
      d.tna.flatMap((t) =>
        (t.tasks || [])
          .filter(
            (x) => !x.actualDate && x.plannedDate && x.plannedDate < todayIso(),
          )
          .map((x) => [
            nm(d.orders, t.orderId, "orderNo"),
            t.styleNo,
            x.task,
            x.owner,
            fmtDate(x.plannedDate),
            daysBetween(x.plannedDate, todayIso()),
          ]),
      ),
  },
  {
    key: "inspection",
    label: "Inspection Summary",
    icon: "FiSearch",
    entity: "inspections",
    dated: true,
    cols: ["Inspection", "Date", "Order", "Type", "Lot", "Defects", "Result"],
    rows: (d, f) =>
      d.inspections
        .filter((i) => inRange(i.date, f))
        .map((i) => [
          i.inspNo,
          fmtDate(i.date),
          nm(d.orders, i.orderId, "orderNo"),
          i.type,
          fmtNum(i.lotSize),
          fmtNum(i.totalDefects),
          i.result,
        ]),
  },
  {
    key: "employee",
    label: "Employee List",
    icon: "FiUsers",
    entity: "employees",
    cols: [
      "ID",
      "Name",
      "Designation",
      "Department",
      "Joining",
      "Phone",
      "Gross salary",
      "Status",
    ],
    rows: (d) =>
      d.employees.map((e) => [
        e.empCode,
        e.name,
        nm(d.designations, e.designationId),
        e.department,
        fmtDate(e.joiningDate),
        e.phone,
        fmtMoney(e.grossSalary, "BDT"),
        e.status,
      ]),
  },
  {
    key: "salary",
    label: "Salary Sheet",
    icon: "FiCreditCard",
    entity: "salaries",
    cols: [
      "Payslip",
      "Employee",
      "Month",
      "Year",
      "Gross",
      "Deductions",
      "Net",
      "Paid",
      "Due",
      "Status",
    ],
    rows: (d) =>
      d.salaries.map((s) => [
        s.payNo,
        nm(d.employees, s.employeeId),
        s.month,
        s.year,
        fmtMoney(s.grossEarn, "BDT"),
        fmtMoney(s.totalDeduct, "BDT"),
        fmtMoney(s.netSalary, "BDT"),
        fmtMoney(s.paidAmount, "BDT"),
        fmtMoney(s.dueSalary, "BDT"),
        s.status,
      ]),
  },
  {
    key: "attendance",
    label: "Attendance Summary",
    icon: "FiClock",
    entity: "attendance",
    dated: true,
    cols: ["Employee", "Present", "Late", "Absent", "Leave", "OT hours"],
    rows: (d, f) =>
      d.employees.map((e) => {
        const a = d.attendance.filter(
          (x) => x.employeeId === e.id && inRange(x.date, f),
        );
        const c = (s) => a.filter((x) => x.status === s).length;
        return [
          e.name,
          c("Present"),
          c("Late"),
          c("Absent"),
          c("Leave"),
          a.reduce((s, x) => s + num(x.otHours), 0),
        ];
      }),
  },
];

export default function Reports() {
  const { user } = useAuth();
  const { data, loading } = useCollections(KEYS);
  const avail = REPORTS.filter((r) => can(user.role, r.entity, "view"));
  const [sel, setSel] = useState(avail[0]?.key);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const rep = avail.find((r) => r.key === sel) || avail[0];
  const rows = useMemo(
    () =>
      rep && !loading
        ? rep.rows(Object.fromEntries(KEYS.map((k) => [k, data[k] || []])), {
            from,
            to,
          })
        : [],
    [rep, data, loading, from, to],
  );
  if (loading) return <Loader />;
  if (!rep)
    return (
      <p className="card p-6 text-sm text-ink-500">
        No reports available for your role.
      </p>
    );
  return (
    <div className="page-enter">
      <PageHeader
        icon="FiBarChart2"
        title="Reports"
        subtitle={`${avail.length} reports available to you`}
      />
      <div className="grid gap-4 lg:grid-cols-[16rem_1fr]">
        <nav className="no-print card h-fit p-2">
          {avail.map((r) => (
            <button
              key={r.key}
              onClick={() => setSel(r.key)}
              className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm font-medium transition-all duration-200 ${rep.key === r.key ? "bg-brand-600 text-white" : "text-ink-700 hover:translate-x-0.5 hover:bg-brand-50"}`}
            >
              <Icon name={r.icon} size={16} />
              {r.label}
            </button>
          ))}
        </nav>
        <div className="card min-w-0">
          <div className="no-print flex flex-wrap items-end gap-3 border-b border-ink-100 p-4">
            <h2 className="mr-auto font-display text-base font-extrabold">
              {rep.label}{" "}
              <span className="text-sm font-medium text-ink-400">
                · {rows.length} row(s)
              </span>
            </h2>
            {rep.dated && (
              <>
                <label className="flex flex-col gap-1">
                  <span className="label !mb-0">From</span>
                  <input
                    type="date"
                    className="input py-1.5"
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="label !mb-0">To</span>
                  <input
                    type="date"
                    className="input py-1.5"
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                  />
                </label>
              </>
            )}
            <button
              className="btn btn-outline"
              onClick={() => exportCsv(rep.key, rep.cols, rows)}
            >
              <FiDownload /> CSV
            </button>
            <button
              className="btn btn-outline"
              onClick={() => exportXlsx(rep.key, rep.cols, rows, rep.label)}
            >
              <FiDownload /> Excel
            </button>
            <button className="btn btn-navy" onClick={() => window.print()}>
              <FiPrinter /> Print
            </button>
          </div>
          <p className="print-only px-1 pb-2 text-xs font-bold">
            {rep.label}
            {from || to
              ? ` · ${from ? fmtDate(from) : "…"} to ${to ? fmtDate(to) : "…"}`
              : ""}
          </p>
          {rows.length === 0 ? (
            <EmptyState
              icon="FiBarChart2"
              title="No data for this report"
              text="Change the date range or add records."
            />
          ) : (
            <div className="table-scroll">
              <table className="w-full min-w-max border-collapse">
                <thead>
                  <tr>
                    <th className="th">SL</th>
                    {rep.cols.map((c) => (
                      <th key={c} className="th">
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r, i) => (
                    <tr key={i} className="row-hover">
                      <td className="td text-xs text-ink-400">{i + 1}</td>
                      {r.map((c, k) => (
                        <td key={k} className="td">
                          {c === undefined || c === null || c === "" ? (
                            <span className="text-ink-300"> </span>
                          ) : (
                            String(c)
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
