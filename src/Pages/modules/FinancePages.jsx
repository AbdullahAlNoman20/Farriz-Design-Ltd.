// FILE: src/Pages/modules/FinancePages.jsx   Monthly Transaction · Party Ledger · Daily Cash Book · Party Due · Loss/Profit
import { useMemo, useState } from "react";
import { FiDownload, FiPrinter } from "react-icons/fi";
import { useCollections } from "../../Components/hooks/useCollection";
import { exportXlsx } from "../../Components/utils/exporters";
import {
  fmtDate,
  fmtMoney,
  fmtNum,
  todayIso,
} from "../../Components/utils/format";
import { num } from "../../Components/constants/schema/helpers";
import { OPTIONS } from "../../Components/constants/options";
import PageHeader from "../../Components/Shared/PageHeader";
import Loader from "../../Components/Shared/Loader";
import Tabs from "../../Components/Shared/Tabs";
import StatCard from "../../Components/Shared/StatCard";
import EmptyState from "../../Components/Shared/EmptyState";
import Badge from "../../Components/Shared/Badge";
import { partyTotals, cashBalance, profitMatrix, MONTHS } from "./lib/finance";

const KEYS = [
  "buyers",
  "suppliers",
  "orders",
  "shipments",
  "commissionInvoices",
  "creditVouchers",
  "debitVouchers",
  "purchaseOrders",
  "accessoriesOrders",
  "cashAdjustments",
  "bankTransactions",
  "salaries",
  "incomeCategories",
  "expenseCategories",
];
const useFin = () => {
  const { data, loading } = useCollections(KEYS);
  return {
    d: Object.fromEntries(KEYS.map((k) => [k, data[k] || []])),
    loading,
  };
};
const Table = ({ head, rows, foot, right = [] }) => (
  <div className="table-scroll">
    <table className="w-full min-w-max border-collapse">
      <thead>
        <tr>
          {head.map((h) => (
            <th key={h} className="th">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.length === 0 && (
          <tr>
            <td
              colSpan={head.length}
              className="px-4 py-10 text-center text-sm text-ink-400"
            >
              No records.
            </td>
          </tr>
        )}
        {rows.map((r, i) => (
          <tr key={i} className="row-hover">
            {r.map((c, k) => (
              <td
                key={k}
                className={`td ${right.includes(k) ? "text-right tabular-nums" : ""}`}
              >
                {c ?? " "}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
      {foot && (
        <tfoot>
          <tr className="bg-brand-50/70">
            {foot.map((c, k) => (
              <td
                key={k}
                className={`px-3 py-2 text-sm font-bold text-brand-800 ${right.includes(k) ? "text-right" : ""}`}
              >
                {c === "" || c == null ? " " : c}
              </td>
            ))}
          </tr>
        </tfoot>
      )}
    </table>
  </div>
);

export function MonthlyTransactions() {
  const { d, loading } = useFin();
  const now = new Date();
  const [yr, setYr] = useState(String(now.getFullYear()));
  const [mo, setMo] = useState(OPTIONS.months[now.getMonth()].value);
  const [q, setQ] = useState("");
  const mi = OPTIONS.months.findIndex((m) => m.value === mo) + 1;
  const rows = useMemo(() => {
    const k = `${yr}-${String(mi).padStart(2, "0")}`;
    const days = {};
    [
      ...d.creditVouchers.map((v) => ({ ...v, t: "Credit" })),
      ...d.debitVouchers.map((v) => ({ ...v, t: "Debit" })),
    ]
      .filter((v) => String(v.billDate || "").startsWith(k))
      .forEach((v) => {
        const x = (days[v.billDate] = days[v.billDate] || {
          date: v.billDate,
          n: 0,
          cr: 0,
          dr: 0,
          rem: [],
        });
        x.n += 1;
        if (v.t === "Credit") x.cr += num(v.amount);
        else x.dr += num(v.amount);
        if (v.remarks) x.rem.push(v.remarks);
      });
    return Object.values(days)
      .sort((a, b) => a.date.localeCompare(b.date))
      .filter(
        (x) => !q || x.rem.join(" ").toLowerCase().includes(q.toLowerCase()),
      );
  }, [d, yr, mi, q]);
  if (loading) return <Loader />;
  const cr = rows.reduce((s, r) => s + r.cr, 0);
  const dr = rows.reduce((s, r) => s + r.dr, 0);
  return (
    <div className="page-enter">
      <PageHeader
        icon="FiCalendar"
        title="Monthly Transaction"
        subtitle={`Month of ${mo} ${yr}`}
        actions={
          <>
            <button
              className="btn btn-outline"
              onClick={() =>
                exportXlsx(
                  `monthly-${yr}-${mo}`,
                  ["Date", "Transactions", "Credit", "Debit", "Net"],
                  rows.map((r) => [r.date, r.n, r.cr, r.dr, r.cr - r.dr]),
                )
              }
            >
              <FiDownload /> Excel
            </button>
            <button className="btn btn-outline" onClick={() => window.print()}>
              <FiPrinter /> Print
            </button>
          </>
        }
      />
      <div className="mb-5 grid gap-4 sm:grid-cols-3 stagger">
        <StatCard
          label="Total amount"
          value={cr + dr}
          prefix="$"
          icon="FiLayers"
          tone="navy"
        />
        <StatCard
          label="Credit amount"
          value={cr}
          prefix="$"
          icon="FiArrowDownLeft"
          tone="brand"
        />
        <StatCard
          label="Debit amount"
          value={dr}
          prefix="$"
          icon="FiArrowUpRight"
          tone="rose"
        />
      </div>
      <div className="card">
        <div className="no-print flex flex-wrap items-end gap-3 border-b border-ink-100 p-4">
          <label className="flex flex-col gap-1">
            <span className="label !mb-0">Year</span>
            <input
              className="input w-28 py-1.5"
              value={yr}
              onChange={(e) => setYr(e.target.value)}
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="label !mb-0">Month</span>
            <select
              className="input w-40 py-1.5"
              value={mo}
              onChange={(e) => setMo(e.target.value)}
            >
              {OPTIONS.months.map((m) => (
                <option key={m.value}>{m.label}</option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1">
            <span className="label !mb-0">Search remarks</span>
            <input
              className="input w-56 py-1.5"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </label>
        </div>
        <Table
          head={[
            "Date",
            "Total Transaction",
            "Credit",
            "Debit",
            "Net",
            "Remarks",
          ]}
          right={[1, 2, 3, 4]}
          rows={rows.map((r) => [
            fmtDate(r.date),
            r.n,
            fmtMoney(r.cr),
            fmtMoney(r.dr),
            fmtMoney(r.cr - r.dr),
            r.rem.slice(0, 2).join("; "),
          ])}
          foot={[
            "Total",
            rows.reduce((s, r) => s + r.n, 0),
            fmtMoney(cr),
            fmtMoney(dr),
            fmtMoney(cr - dr),
            "",
          ]}
        />
      </div>
    </div>
  );
}

export function PartyLedger() {
  const { d, loading } = useFin();
  const [tab, setTab] = useState("buyers");
  const [q, setQ] = useState("");
  if (loading) return <Loader />;
  const p = partyTotals(d)[tab].filter(
    (x) => !q || x.name.toLowerCase().includes(q.toLowerCase()),
  );
  const t = p.reduce(
    (a, x) => ({
      bill: a.bill + x.totalBill,
      pay: a.pay + x.pay,
      adv: a.adv + x.advance,
      due: a.due + x.due,
    }),
    { bill: 0, pay: 0, adv: 0, due: 0 },
  );
  return (
    <div className="page-enter">
      <PageHeader
        icon="FiBook"
        title={
          tab === "buyers" ? "Buyer Ledger Details" : "Supplier Ledger Details"
        }
        subtitle="Bills, payments, advances and dues per party."
        actions={
          <button className="btn btn-outline" onClick={() => window.print()}>
            <FiPrinter /> Print
          </button>
        }
      />
      <div className="mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4 stagger">
        <StatCard
          label="Total bill"
          value={t.bill}
          prefix="$"
          icon="FiFileText"
          tone="navy"
        />
        <StatCard
          label="Total payment"
          value={t.pay}
          prefix="$"
          icon="FiCheckCircle"
          tone="brand"
        />
        <StatCard
          label="Advance amount"
          value={t.adv}
          prefix="$"
          icon="FiTrendingUp"
          tone="teal"
        />
        <StatCard
          label="Due amount"
          value={t.due}
          prefix="$"
          icon="FiAlertCircle"
          tone="rose"
        />
      </div>
      <div className="card">
        <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-ink-100 px-4 pt-2">
          <Tabs
            active={tab}
            onChange={setTab}
            tabs={[
              { key: "buyers", label: "Buyer" },
              { key: "suppliers", label: "Supplier" },
            ]}
          />
          <input
            className="input mb-2 w-56 py-1.5"
            placeholder="Search party…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <Table
          head={[
            "SL",
            "Party Name",
            "Party Type",
            "Total Bill",
            "Pay Amount",
            "Advance Amount",
            "Due Amount",
            "Balance",
          ]}
          right={[3, 4, 5, 6, 7]}
          rows={p.map((x, i) => [
            i + 1,
            <b key="n">{x.name}</b>,
            <Badge
              key="b"
              value={x.type}
              tone={x.type === "Buyer" ? "info" : "warning"}
            />,
            fmtMoney(x.totalBill),
            fmtMoney(x.pay),
            fmtMoney(x.advance),
            fmtMoney(x.due),
            fmtMoney(x.balance),
          ])}
          foot={[
            "",
            "Total",
            "",
            fmtMoney(t.bill),
            fmtMoney(t.pay),
            fmtMoney(t.adv),
            fmtMoney(t.due),
            "",
          ]}
        />
      </div>
    </div>
  );
}

export function DailyCashbook() {
  const { d, loading } = useFin();
  const [from, setFrom] = useState(todayIso().slice(0, 8) + "01");
  const [to, setTo] = useState(todayIso());
  const [cashOnly, setCashOnly] = useState(true);
  const rows = useMemo(
    () =>
      [
        ...d.creditVouchers.map((v) => ({ ...v, t: "C" })),
        ...d.debitVouchers.map((v) => ({ ...v, t: "D" })),
      ]
        .filter(
          (v) =>
            v.billDate >= from &&
            v.billDate <= to &&
            (!cashOnly || v.paymentMethod === "Cash"),
        )
        .sort((a, b) => a.billDate.localeCompare(b.billDate)),
    [d, from, to, cashOnly],
  );
  if (loading) return <Loader />;
  const prev = cashBalance(d, from).balance;
  const cr = rows
    .filter((r) => r.t === "C")
    .reduce((s, r) => s + num(r.amount), 0);
  const dr = rows
    .filter((r) => r.t === "D")
    .reduce((s, r) => s + num(r.amount), 0);
  return (
    <div className="page-enter">
      <PageHeader
        icon="FiBookOpen"
        title="Daily Cash Book"
        subtitle="Receipts and payments with opening and closing balance."
        actions={
          <>
            <button
              className="btn btn-outline"
              onClick={() =>
                exportXlsx(
                  "cashbook",
                  [
                    "Date",
                    "Purpose",
                    "Voucher",
                    "Type",
                    "Credit",
                    "Debit",
                    "Remarks",
                  ],
                  rows.map((r) => [
                    r.billDate,
                    r.expenseFor || r.paymentType,
                    r.voucherNo || r.billNo,
                    r.t === "C" ? "Credit" : "Debit",
                    r.t === "C" ? r.amount : "",
                    r.t === "D" ? r.amount : "",
                    r.remarks,
                  ]),
                )
              }
            >
              <FiDownload /> Excel
            </button>
            <button className="btn btn-outline" onClick={() => window.print()}>
              <FiPrinter /> Print
            </button>
          </>
        }
      />
      <div className="card">
        <div className="no-print flex flex-wrap items-end gap-3 border-b border-ink-100 p-4">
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
          <label className="flex items-center gap-2 pb-2 text-sm">
            <input
              type="checkbox"
              checked={cashOnly}
              onChange={(e) => setCashOnly(e.target.checked)}
            />{" "}
            Cash vouchers only
          </label>
        </div>
        <Table
          head={[
            "SL",
            "Date",
            "Receivable / Payment Purpose",
            "C.V. / D.V. No.",
            "Type",
            "Credit Amount",
            "Bill No",
            "Debit Amount",
            "Remarks",
          ]}
          right={[5, 7]}
          rows={rows.map((r, i) => [
            i + 1,
            fmtDate(r.billDate),
            r.expenseFor || r.paymentType,
            r.voucherNo,
            r.t === "C" ? "Credit" : "Debit",
            r.t === "C" ? fmtMoney(r.amount) : "",
            r.billNo,
            r.t === "D" ? fmtMoney(r.amount) : "",
            r.remarks,
          ])}
          foot={["", "", "", "", "Total", fmtMoney(cr), "", fmtMoney(dr), ""]}
        />
        <div className="ml-auto max-w-xs space-y-1 p-4 text-sm">
          {[
            ["Prev. Balance", prev],
            ["Credit Amount", cr],
            ["Sub Total", prev + cr],
            ["Total Expenses", dr],
          ].map(([k, v]) => (
            <p key={k} className="flex justify-between">
              <span className="text-ink-500">{k}</span>
              <b>{fmtMoney(v)}</b>
            </p>
          ))}
          <p className="flex justify-between border-t border-ink-200 pt-1 text-base font-extrabold text-brand-700">
            <span>Cash In Hand</span>
            <span>{fmtMoney(prev + cr - dr)}</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export function PartyDue() {
  const { d, loading } = useFin();
  const [tab, setTab] = useState("buyers");
  if (loading) return <Loader />;
  const p = partyTotals(d);
  const list = p[tab] || [];
  const vouchers = tab === "credit" ? d.creditVouchers : d.debitVouchers;
  const t = list.reduce(
    (a, x) => ({
      bill: a.bill + x.totalBill,
      pay: a.pay + x.pay,
      adv: a.adv + x.advance,
      due: a.due + x.due,
    }),
    { bill: 0, pay: 0, adv: 0, due: 0 },
  );
  return (
    <div className="page-enter">
      <PageHeader
        icon="FiAlertCircle"
        title={
          tab === "buyers"
            ? "All Buyer Due List"
            : tab === "suppliers"
              ? "All Supplier Due List"
              : tab === "credit"
                ? "Credit Vouchers"
                : "Debit Vouchers"
        }
        actions={
          <button className="btn btn-outline" onClick={() => window.print()}>
            <FiPrinter /> Print
          </button>
        }
      />
      {(tab === "buyers" || tab === "suppliers") && (
        <div className="mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4 stagger">
          <StatCard
            label="Total bill"
            value={t.bill}
            prefix="$"
            icon="FiFileText"
            tone="navy"
          />
          <StatCard
            label="Advance amount"
            value={t.adv}
            prefix="$"
            icon="FiTrendingUp"
            tone="teal"
          />
          <StatCard
            label="Pay amount"
            value={t.pay}
            prefix="$"
            icon="FiCheckCircle"
            tone="brand"
          />
          <StatCard
            label="Due amount"
            value={t.due}
            prefix="$"
            icon="FiAlertCircle"
            tone="rose"
          />
        </div>
      )}
      <div className="card">
        <div className="no-print px-4 pt-2">
          <Tabs
            active={tab}
            onChange={setTab}
            tabs={[
              { key: "buyers", label: "Buyer" },
              { key: "suppliers", label: "Supplier" },
              { key: "credit", label: "Credit Voucher" },
              { key: "debit", label: "Debit Voucher" },
            ]}
          />
        </div>
        {tab === "buyers" || tab === "suppliers" ? (
          <Table
            head={[
              "SL",
              "Party Name",
              "Phone",
              "Total Bill",
              "Advance Amount",
              "Pay Amount",
              "Due Amount",
            ]}
            right={[3, 4, 5, 6]}
            rows={list.map((x, i) => [
              i + 1,
              <b key="n">{x.name}</b>,
              x.phone,
              fmtMoney(x.totalBill),
              fmtMoney(x.advance),
              fmtMoney(x.pay),
              <b key="d" className={x.due > 0 ? "text-rose-600" : ""}>
                {fmtMoney(x.due)}
              </b>,
            ])}
            foot={[
              "",
              "Total",
              "",
              fmtMoney(t.bill),
              fmtMoney(t.adv),
              fmtMoney(t.pay),
              fmtMoney(t.due),
            ]}
          />
        ) : vouchers.length === 0 ? (
          <EmptyState title="No vouchers" />
        ) : (
          <Table
            head={[
              "SL",
              "Bill No",
              "Date",
              "Party",
              "Payment Type",
              "Method",
              "Amount",
            ]}
            right={[6]}
            rows={vouchers.map((v, i) => [
              i + 1,
              v.billNo,
              fmtDate(v.billDate),
              (v.partyType === "Supplier" ? d.suppliers : d.buyers).find(
                (x) => x.id === v.partyId,
              )?.name,
              v.paymentType,
              v.paymentMethod,
              fmtMoney(v.amount),
            ])}
          />
        )}
      </div>
    </div>
  );
}

export function LossProfit() {
  const { d, loading } = useFin();
  const [tab, setTab] = useState("lp");
  const [yr, setYr] = useState(String(new Date().getFullYear()));
  if (loading) return <Loader />;
  const m = profitMatrix(d, yr);
  const sum = (a) => a.reduce((s, v) => s + v, 0);
  const rowDefs = [
    ["Shipment Qty", m.shipQty, false],
    ["Shipment Value (Sale)", m.sale, true],
    ["Commission Income", m.comm, true],
    ["Other Income (Credit Vouchers)", m.otherIncome, true],
    ["Other Expenses (Debit Vouchers)", m.expense, true],
    ["Employees Salaries (Paid)", m.salary, true],
    ["Total Revenues (Income − Expense)", m.net, true],
  ];
  const exp = {};
  d.debitVouchers
    .filter((v) => String(v.billDate).startsWith(yr))
    .forEach((v) => {
      const k = v.expenseFor || "Other";
      exp[k] = exp[k] || Array(12).fill(0);
      exp[k][Number(String(v.billDate).slice(5, 7)) - 1] += num(v.amount);
    });
  const inc = {};
  d.creditVouchers
    .filter((v) => String(v.billDate).startsWith(yr))
    .forEach((v) => {
      const k = v.paymentType || "Other";
      inc[k] = inc[k] || Array(12).fill(0);
      inc[k][Number(String(v.billDate).slice(5, 7)) - 1] += num(v.amount);
    });
  const matrix = (rows, totalLabel) => (
    <div className="table-scroll">
      <table className="w-full min-w-max border-collapse">
        <thead>
          <tr>
            <th className="th">Category</th>
            {MONTHS.map((x) => (
              <th key={x} className="th text-right">
                {x}
              </th>
            ))}
            <th className="th text-right">Total</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([k, a]) => (
            <tr key={k} className="row-hover">
              <td className="td font-semibold">{k}</td>
              {a.map((v, i) => (
                <td key={i} className="td text-right tabular-nums">
                  {v ? fmtNum(v, 0) : " "}
                </td>
              ))}
              <td className="td text-right font-bold">{fmtNum(sum(a), 0)}</td>
            </tr>
          ))}
          <tr className="bg-accent-100">
            <td className="px-3 py-2 text-sm font-bold">{totalLabel}</td>
            {MONTHS.map((_, i) => (
              <td key={i} className="px-3 py-2 text-right text-sm font-bold">
                {fmtNum(
                  rows.reduce((s, [, a]) => s + a[i], 0),
                  0,
                )}
              </td>
            ))}
            <td className="px-3 py-2 text-right text-sm font-extrabold">
              {fmtNum(
                rows.reduce((s, [, a]) => s + sum(a), 0),
                0,
              )}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
  return (
    <div className="page-enter">
      <PageHeader
        icon="FiTrendingUp"
        title="Loss / Profit"
        subtitle={`Financial year ${yr}`}
        actions={
          <button className="btn btn-outline" onClick={() => window.print()}>
            <FiPrinter /> Print
          </button>
        }
      />
      <div className="mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4 stagger">
        <StatCard
          label="Total sale (shipped)"
          value={sum(m.sale)}
          prefix="$"
          icon="FiShoppingCart"
          tone="navy"
        />
        <StatCard
          label="Total expense"
          value={sum(m.totalExp)}
          prefix="$"
          icon="FiTrendingDown"
          tone="accent"
        />
        <StatCard
          label="Total profit"
          value={Math.max(0, sum(m.net))}
          prefix="$"
          icon="FiTrendingUp"
          tone="brand"
        />
        <StatCard
          label="Total loss"
          value={Math.max(0, -sum(m.net))}
          prefix="$"
          icon="FiAlertTriangle"
          tone="rose"
        />
      </div>
      <div className="card">
        <div className="no-print flex flex-wrap items-center justify-between gap-3 px-4 pt-2">
          <Tabs
            active={tab}
            onChange={setTab}
            tabs={[
              { key: "lp", label: "Loss / Profit" },
              { key: "exp", label: "Expense List" },
              { key: "inc", label: "Income List" },
            ]}
          />
          <label className="flex items-center gap-2 pb-2 text-sm">
            Year{" "}
            <input
              className="input w-24 py-1.5"
              value={yr}
              onChange={(e) => setYr(e.target.value)}
            />
          </label>
        </div>
        <div className="p-4">
          {tab === "lp"
            ? matrix(
                rowDefs.map(([k, a]) => [k, a]),
                "Net result",
              )
            : tab === "exp"
              ? matrix(Object.entries(exp), "Total Expenses")
              : matrix(Object.entries(inc), "Total Income")}
        </div>
      </div>
    </div>
  );
}
