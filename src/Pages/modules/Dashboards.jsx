// FILE: src/Pages/modules/Dashboards.jsx   one dashboard per workspace (cards · charts · action lists)
import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { useCollections } from "../../Components/hooks/useCollection";
import { useAuth } from "../../Components/hooks/useAuth";
import { MODULES, MODULE_LIST } from "../../Components/constants/modules";
import {
  fmtDate,
  fmtMoney,
  daysBetween,
  todayIso,
} from "../../Components/utils/format";
import { num } from "../../Components/constants/schema/helpers";
import { readLogs } from "../../Components/services/activityLog";
import StatCard from "../../Components/Shared/StatCard";
import PageHeader from "../../Components/Shared/PageHeader";
import Loader from "../../Components/Shared/Loader";
import Badge from "../../Components/Shared/Badge";
import Icon from "../../Components/Shared/Icon";
import EmptyState from "../../Components/Shared/EmptyState";
import Photo from '../../Components/Shared/Photo';
import MyWork from './lib/MyWork';
import {
  BarChart,
  DonutChart,
  LineChart,
  ProgressBar,
} from "../../Components/Shared/Charts";
import {
  bankBalances,
  cashBalance,
  partyTotals,
  monthlySeries,
  MONTHS,
} from "./lib/finance";

const KEYS = [
  "orders",
  "buyers",
  "suppliers",
  "inquiries",
  "negotiations",
  "samples",
  "compliance",
  "tna",
  "costings",
  "factoryQuotations",
  "shipments",
  "productionPlans",
  "dailyProduction",
  "inspections",
  "materialRequisitions",
  "purchaseOrders",
  "accessoriesOrders",
  "creditVouchers",
  "debitVouchers",
  "bankAccounts",
  "cashAdjustments",
  "bankTransactions",
  "employees",
  "attendance",
  "leaves",
  "salaries",
  "commissionInvoices",
  "factories",
  "users",
  "salesContracts",
];
const countBy = (rows, f) => {
  const m = {};
  rows.forEach((r) => {
    const k = f(r) || " ";
    m[k] = (m[k] || 0) + 1;
  });
  return Object.entries(m).map(([label, value]) => ({ label, value }));
};
const sumBy = (rows, f, v) => {
  const m = {};
  rows.forEach((r) => {
    const k = f(r) || " ";
    m[k] = (m[k] || 0) + num(v(r));
  });
  return Object.entries(m).map(([label, value]) => ({
    label,
    value: Math.round(value),
  }));
};
const Panel = ({ title, children, action, className = "" }) => (
  <section className={`card p-4 ${className}`}>
    <div className="mb-3 flex items-center justify-between">
      <h3 className="font-display text-sm font-extrabold text-ink-900">
        {title}
      </h3>
      {action}
    </div>
    {children}
  </section>
);
const Rows = ({ rows, empty = "Nothing to show." }) =>
  rows.length === 0 ? (
    <p className="py-6 text-center text-sm text-ink-400">{empty}</p>
  ) : (
    <ul className="divide-y divide-ink-50">
      {rows.map((r, i) => (
        <li key={i} className="animate-fade-in">
          {r.to ? (
            <Link
              to={r.to}
              className="flex items-center justify-between gap-3 px-1 py-2 text-sm transition-colors hover:bg-brand-50/60"
            >
              <span className="min-w-0">
                <b className="block truncate">{r.title}</b>
                <span className="block truncate text-xs text-ink-500">
                  {r.sub}
                </span>
              </span>
              {r.badge && <Badge value={r.badge} tone={r.tone} />}
            </Link>
          ) : (
            <div className="flex items-center justify-between gap-3 px-1 py-2 text-sm">
              <span className="min-w-0">
                <b className="block truncate">{r.title}</b>
                <span className="block truncate text-xs text-ink-500">
                  {r.sub}
                </span>
              </span>
              {r.badge && <Badge value={r.badge} tone={r.tone} />}
            </div>
          )}
        </li>
      ))}
    </ul>
  );
const More = ({ to, label = "View all" }) => (
  <Link
    to={to}
    className="inline-flex items-center gap-1 text-xs font-semibold text-brand-700 hover:underline"
  >
    {label} <FiArrowRight size={12} />
  </Link>
);

export default function ModuleDashboard() {
  const { module } = useParams();
  const { user } = useAuth();
  const { data, loading } = useCollections(KEYS);
  const d = useMemo(
    () => Object.fromEntries(KEYS.map((k) => [k, data[k] || []])),
    [data],
  );
  if (loading) return <Loader />;
  const base = `/app/${module}`;
  const mod = MODULES[module];
  const today = todayIso();
  const yr = today.slice(0, 4);
  const openOrders = d.orders.filter(
    (o) => !["Closed", "Cancelled", "Shipped"].includes(o.status),
  );
  const lateTasks = d.tna.flatMap((t) =>
    (t.tasks || [])
      .filter((x) => !x.actualDate && x.plannedDate && x.plannedDate < today)
      .map((x) => ({ t, x })),
  );
  const waiting = d.samples.filter(
    (s) => s.sendDate && !s.buyerRcvDate && s.status === "Sent",
  );
  const upcoming = d.orders
    .filter(
      (o) =>
        o.shipmentDate &&
        o.shipmentDate >= today &&
        !["Shipped", "Closed", "Cancelled"].includes(o.status),
    )
    .sort((a, b) => a.shipmentDate.localeCompare(b.shipmentDate));
  const buyerName = (id) => d.buyers.find((b) => b.id === id)?.name || " ";
  const orderRow = (o) => ({
    title: `${o.orderNo} · ${o.styleNo}`,
    sub: `${buyerName(o.buyerId)} · ship ${fmtDate(o.shipmentDate)}`,
    badge: o.status,
    to: `${base}/orders/${o.id}`,
  });
  const banner = (
    <Photo name={`dash-${module}`} blur="left" className="mb-5 h-36 rounded-2xl">
      <div className="absolute inset-0 bg-navy-950/60" />
      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
        <h1 className="font-display text-xl font-extrabold">{`${mod.label}   ${module === "admin" ? "Executive overview" : "Dashboard"}`}</h1>
        <p className="text-sm text-white/85">{`Signed in as ${user.name}. ${mod.sub}.`}</p></div></Photo>);
  const header = (<>{banner}<MyWork module={module} /></>);

  if (module === "us-office")
    return (
      <div className="page-enter">
        {header}
        <div className="mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4 stagger">
          <StatCard
            label="Active orders"
            value={openOrders.length}
            icon="FiShoppingCart"
            tone="navy"
          />
          <StatCard
            label="Order value (open)"
            value={openOrders.reduce((s, o) => s + num(o.totalValue), 0)}
            prefix="$"
            icon="FiDollarSign"
            tone="brand"
          />
          <StatCard
            label="Open inquiries"
            value={
              d.inquiries.filter(
                (i) => !["Won", "Lost", "Cancelled"].includes(i.status),
              ).length
            }
            icon="FiInbox"
            tone="accent"
          />
          <StatCard
            label="Samples awaiting buyer"
            value={waiting.length}
            icon="FiClock"
            tone="teal"
          />
        </div>
        <div className="grid gap-4 xl:grid-cols-3">
          <Panel title="Orders by status">
            <DonutChart data={countBy(d.orders, (o) => o.status)} />
          </Panel>
          <Panel title="Order value by buyer ($)">
            <BarChart
              data={sumBy(
                d.orders,
                (o) => buyerName(o.buyerId),
                (o) => o.totalValue,
              )}
            />
          </Panel>
          <Panel
            title="Upcoming ship dates"
            action={<More to={`${base}/order-tracker`} label="Tracker" />}
          >
            <Rows rows={upcoming.slice(0, 6).map(orderRow)} />
          </Panel>
          <Panel
            title="Inquiry pipeline"
            action={<More to={`${base}/inquiries`} />}
          >
            <Rows
              rows={d.inquiries
                .slice(0, 6)
                .map((i) => ({
                  title: `${i.inquiryNo} · ${i.styleRef || ""}`,
                  sub: `${buyerName(i.buyerId)} · target ${fmtMoney(i.targetPrice)}`,
                  badge: i.status,
                  to: `${base}/inquiries/${i.id}`,
                }))}
            />
          </Panel>
          <Panel
            title="Samples waiting for buyer comment"
            action={<More to={`${base}/samples`} />}
          >
            <Rows
              empty="No sample is waiting."
              rows={waiting
                .slice(0, 6)
                .map((s) => ({
                  title: `${s.styleNo} · ${s.stage}`,
                  sub: `Sent ${fmtDate(s.sendDate)} · ${daysBetween(s.sendDate, today)} day(s) ago`,
                  badge: s.status,
                  to: `${base}/samples/${s.id}`,
                }))}
            />
          </Panel>
          <Panel
            title="Open negotiations"
            action={<More to={`${base}/negotiations`} />}
          >
            <Rows
              rows={d.negotiations
                .filter((n) => n.status === "Open")
                .slice(0, 6)
                .map((n) => ({
                  title: `${n.negNo} · ${n.styleNo}`,
                  sub: `Ours ${fmtMoney(n.ourPrice)} · Buyer ${fmtMoney(n.buyerCounter)}`,
                  badge: n.status,
                  to: `${base}/negotiations/${n.id}`,
                }))}
            />
          </Panel>
        </div>
      </div>
    );

  if (module === "bd-office")
    return (
      <div className="page-enter">
        {header}
        <div className="mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4 stagger">
          <StatCard
            label="Orders in progress"
            value={openOrders.length}
            icon="FiShoppingCart"
            tone="navy"
          />
          <StatCard
            label="Delayed TNA tasks"
            value={lateTasks.length}
            icon="FiAlertTriangle"
            tone="rose"
          />
          <StatCard
            label="Samples awaiting buyer"
            value={waiting.length}
            icon="FiClock"
            tone="accent"
          />
          <StatCard
            label="Costings pending"
            value={
              d.costings.filter((c) =>
                ["Draft", "Submitted", "Negotiating"].includes(c.status),
              ).length
            }
            icon="FiDollarSign"
            tone="teal"
          />
        </div>
        <div className="grid gap-4 xl:grid-cols-3">
          <Panel title="Sample approvals (buyer comment)">
            <DonutChart data={countBy(d.samples, (s) => s.comment)} />
          </Panel>
          <Panel title="Samples by stage">
            <BarChart
              data={countBy(d.samples, (s) =>
                (s.stage || "").replace(" Sample", ""),
              )}
            />
          </Panel>
          <Panel title="Compliance approvals">
            <DonutChart data={countBy(d.compliance, (c) => c.status)} />
          </Panel>
          <Panel
            title="Delayed TNA tasks"
            action={<More to={`${base}/tna-board`} label="TNA Board" />}
          >
            <Rows
              empty="No delayed task."
              rows={lateTasks
                .slice(0, 7)
                .map(({ t, x }) => ({
                  title: x.task,
                  sub: `${t.styleNo} · planned ${fmtDate(x.plannedDate)} · ${daysBetween(x.plannedDate, today)}d late`,
                  badge: x.owner,
                  tone: "danger",
                  to: `${base}/tna/${t.id}`,
                }))}
            />
          </Panel>
          <Panel
            title="RFQs awaiting decision"
            action={<More to={`${base}/quotation-compare`} label="Compare" />}
          >
            <Rows
              rows={d.factoryQuotations
                .filter((q) =>
                  ["Requested", "Received", "Shortlisted"].includes(q.status),
                )
                .slice(0, 6)
                .map((q) => ({
                  title: `${q.rfqNo} · ${q.styleNo}`,
                  sub: `${d.factories.find((f) => f.id === q.factoryId)?.name || ""} · ${fmtMoney(q.quotedPrice)}`,
                  badge: q.status,
                  to: `${base}/factory-quotations/${q.id}`,
                }))}
            />
          </Panel>
          <Panel
            title="Approvals pending"
            action={<More to={`${base}/approvals`} />}
          >
            <Rows
              rows={d.compliance
                .filter((c) =>
                  ["Pending", "Sent", "Resubmit", "AWC"].includes(c.status),
                )
                .slice(0, 6)
                .map((c) => ({
                  title: `${c.type} · ${c.styleNo}`,
                  sub: `Sent ${fmtDate(c.sentDate)}`,
                  badge: c.status,
                  to: `${base}/approvals/${c.id}`,
                }))}
            />
          </Panel>
        </div>
      </div>
    );

  if (module === "factory") {
    const stageTotals = {};
    d.dailyProduction.forEach((p) =>
      (p.stages || []).forEach((s) => {
        stageTotals[s.stage] = (stageTotals[s.stage] || 0) + num(s.daily);
      }),
    );
    const todayOut = d.dailyProduction
      .filter((p) => p.date === today)
      .reduce((s, p) => s + num(p.totalToday), 0);
    return (
      <div className="page-enter">
        {header}
        <div className="mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4 stagger">
          <StatCard
            label="Orders running"
            value={
              d.productionPlans.filter((p) => p.status === "Running").length
            }
            icon="GiSewingMachine"
            tone="accent"
          />
          <StatCard
            label="Today’s output (pcs)"
            value={todayOut}
            icon="FiActivity"
            tone="brand"
          />
          <StatCard
            label="Open requisitions"
            value={
              d.materialRequisitions.filter((r) => r.status !== "Received")
                .length
            }
            icon="FiClipboard"
            tone="teal"
          />
          <StatCard
            label="Inspections failed / hold"
            value={
              d.inspections.filter((i) => ["Fail", "Hold"].includes(i.result))
                .length
            }
            icon="FiAlertTriangle"
            tone="rose"
          />
        </div>
        <div className="grid gap-4 xl:grid-cols-3">
          <Panel title="Output by stage (cumulative daily)">
            <BarChart
              data={Object.entries(stageTotals).map(([label, value]) => ({
                label: label.split(" ")[0],
                value,
              }))}
            />
          </Panel>
          <Panel title="Inspection results">
            <DonutChart data={countBy(d.inspections, (i) => i.result)} />
          </Panel>
          <Panel title="Plan progress">
            {d.productionPlans.slice(0, 5).map((p) => {
              const o = d.orders.find((x) => x.id === p.orderId);
              const out = d.dailyProduction
                .filter((x) => x.orderId === p.orderId)
                .flatMap((x) => x.stages || [])
                .filter((s) => s.stage === "Finishing")
                .reduce((a, s) => a + num(s.daily), 0);
              return (
                <div key={p.id} className="mb-3">
                  <ProgressBar
                    value={num(o?.totalQty) ? (out / num(o.totalQty)) * 100 : 0}
                    label={`${o?.orderNo || ""} · ${p.styleNo} (finishing)`}
                    tone="accent"
                  />
                </div>
              );
            })}
            {d.productionPlans.length === 0 && (
              <p className="py-6 text-center text-sm text-ink-400">
                No plans yet.
              </p>
            )}
          </Panel>
          <Panel title="Upcoming ex-factory" className="xl:col-span-2">
            <Rows
              rows={d.orders
                .filter(
                  (o) =>
                    o.factoryExDate &&
                    o.factoryExDate >= today &&
                    !["Shipped", "Closed", "Cancelled"].includes(o.status),
                )
                .sort((a, b) => a.factoryExDate.localeCompare(b.factoryExDate))
                .slice(0, 6)
                .map((o) => ({
                  title: `${o.orderNo} · ${o.styleNo}`,
                  sub: `Ex-factory ${fmtDate(o.factoryExDate)} · ${daysBetween(today, o.factoryExDate)} day(s) left`,
                  badge: o.status,
                  to: `${base}/orders/${o.id}`,
                }))}
            />
          </Panel>
          <Panel
            title="Material requisitions"
            action={<More to={`${base}/material-requisitions`} />}
          >
            <Rows
              rows={d.materialRequisitions
                .slice(0, 5)
                .map((r) => ({
                  title: r.reqNo,
                  sub: `${fmtDate(r.date)} · ${r.requestedBy || ""}`,
                  badge: r.status,
                  to: `${base}/material-requisitions/${r.id}`,
                }))}
            />
          </Panel>
        </div>
      </div>
    );
  }

  if (module === "accounts") {
    const banks = bankBalances(d);
    const cash = cashBalance(d);
    const party = partyTotals(d);
    const inc = monthlySeries(
      d.creditVouchers,
      "billDate",
      (v) => v.amount,
      yr,
    );
    const exp = monthlySeries(d.debitVouchers, "billDate", (v) => v.amount, yr);
    return (
      <div className="page-enter">
        {header}
        <div className="mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4 stagger">
          <StatCard
            label="Cash in hand"
            value={cash.balance}
            prefix="$"
            icon="FiDollarSign"
            tone="brand"
          />
          <StatCard
            label="Bank balance"
            value={banks.reduce((s, b) => s + b.balance, 0)}
            prefix="$"
            icon="FiCreditCard"
            tone="navy"
          />
          <StatCard
            label="Buyer receivable"
            value={party.buyers.reduce((s, p) => s + p.due, 0)}
            prefix="$"
            icon="FiTrendingUp"
            tone="teal"
          />
          <StatCard
            label="Supplier payable"
            value={party.suppliers.reduce((s, p) => s + p.due, 0)}
            prefix="$"
            icon="FiTrendingDown"
            tone="rose"
          />
        </div>
        <div className="grid gap-4 xl:grid-cols-3">
          <Panel title={`Income vs Expense ${yr}`} className="xl:col-span-2">
            <LineChart
              labels={MONTHS}
              series={[
                { name: "Income", values: inc, color: "#0f8a3c" },
                { name: "Expense", values: exp, color: "#e08f17" },
              ]}
            />
          </Panel>
          <Panel
            title="Bank accounts"
            action={<More to={`${base}/bank-accounts`} />}
          >
            <Rows
              rows={banks.map((b) => ({
                title: b.bankName,
                sub: b.accountNumber,
                badge: fmtMoney(b.balance),
                tone: b.balance >= 0 ? "success" : "danger",
                to: `${base}/bank-accounts/${b.id}`,
              }))}
            />
          </Panel>
          <Panel
            title="Recent credit vouchers"
            action={<More to={`${base}/credit-vouchers`} />}
          >
            <Rows
              rows={d.creditVouchers
                .slice(-5)
                .reverse()
                .map((v) => ({
                  title: `${v.billNo} · ${fmtMoney(v.amount)}`,
                  sub: `${fmtDate(v.billDate)} · ${v.paymentType}`,
                  badge: v.paymentMethod,
                  to: `${base}/credit-vouchers/${v.id}`,
                }))}
            />
          </Panel>
          <Panel
            title="Recent debit vouchers"
            action={<More to={`${base}/debit-vouchers`} />}
          >
            <Rows
              rows={d.debitVouchers
                .slice(-5)
                .reverse()
                .map((v) => ({
                  title: `${v.billNo} · ${fmtMoney(v.amount)}`,
                  sub: `${fmtDate(v.billDate)} · ${v.expenseFor || ""}`,
                  badge: v.paymentMethod,
                  to: `${base}/debit-vouchers/${v.id}`,
                }))}
            />
          </Panel>
          <Panel
            title="Highest buyer dues"
            action={<More to={`${base}/party-due`} />}
          >
            <Rows
              rows={party.buyers
                .sort((a, b) => b.due - a.due)
                .slice(0, 5)
                .map((p) => ({
                  title: p.name,
                  sub: `Bill ${fmtMoney(p.totalBill)} · paid ${fmtMoney(p.pay)}`,
                  badge: fmtMoney(p.due),
                  tone: "danger",
                }))}
            />
          </Panel>
        </div>
      </div>
    );
  }

  if (module === "hr") {
    const active = d.employees.filter((e) => e.status === "Active");
    const month = new Date().toLocaleString("en-US", { month: "long" });
    const payroll = d.salaries.filter(
      (s) => s.month === month && String(s.year) === yr,
    );
    return (
      <div className="page-enter">
        {header}
        <div className="mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4 stagger">
          <StatCard
            label="Active employees"
            value={active.length}
            icon="FiUsers"
            tone="navy"
          />
          <StatCard
            label="Present today"
            value={
              d.attendance.filter(
                (a) =>
                  a.date === today && ["Present", "Late"].includes(a.status),
              ).length
            }
            icon="FiCheckCircle"
            tone="brand"
          />
          <StatCard
            label="Leave requests pending"
            value={d.leaves.filter((l) => l.status === "Pending").length}
            icon="FiSun"
            tone="accent"
          />
          <StatCard
            label={`Payroll due (${month})`}
            value={payroll.reduce((s, p) => s + num(p.dueSalary), 0)}
            prefix="৳"
            icon="FiCreditCard"
            tone="rose"
          />
        </div>
        <div className="grid gap-4 xl:grid-cols-3">
          <Panel title="Headcount by department">
            <DonutChart data={countBy(active, (e) => e.department)} />
          </Panel>
          <Panel title="Employment type">
            <BarChart data={countBy(active, (e) => e.employmentType)} />
          </Panel>
          <Panel
            title="Pending leave"
            action={<More to={`${base}/leave-requests`} />}
          >
            <Rows
              empty="No pending requests."
              rows={d.leaves
                .filter((l) => l.status === "Pending")
                .slice(0, 6)
                .map((l) => ({
                  title: `${l.leaveNo} · ${d.employees.find((e) => e.id === l.employeeId)?.name || ""}`,
                  sub: `${l.type} · ${fmtDate(l.fromDate)} → ${fmtDate(l.toDate)}`,
                  badge: l.status,
                  to: `${base}/leave-requests/${l.id}`,
                }))}
            />
          </Panel>
        </div>
      </div>
    );
  }

  // admin / executive
  const logs = readLogs().slice(0, 7);
  const party = partyTotals(d);
  const shipped = d.shipments.reduce((s, x) => s + num(x.shippedValue), 0);
  return (
    <div className="page-enter">
      {header}
      <div className="mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4 stagger">
        <StatCard
          label="Orders (all)"
          value={d.orders.length}
          icon="FiShoppingCart"
          tone="navy"
        />
        <StatCard
          label="Order value"
          value={d.orders.reduce((s, o) => s + num(o.totalValue), 0)}
          prefix="$"
          icon="FiDollarSign"
          tone="brand"
        />
        <StatCard
          label="Shipped value"
          value={shipped}
          prefix="$"
          icon="FiTruck"
          tone="teal"
        />
        <StatCard
          label="Buyer receivable"
          value={party.buyers.reduce((s, p) => s + p.due, 0)}
          prefix="$"
          icon="FiAlertCircle"
          tone="rose"
        />
      </div>
      <div className="mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4 stagger">
        <StatCard
          label="Delayed TNA tasks"
          value={lateTasks.length}
          icon="FiAlertTriangle"
          tone="rose"
        />
        <StatCard
          label="Approvals pending"
          value={
            d.compliance.filter((c) => ["Pending", "Sent"].includes(c.status))
              .length
          }
          icon="FiCheckSquare"
          tone="accent"
        />
        <StatCard
          label="Factories"
          value={d.factories.length}
          icon="GiSewingMachine"
          tone="navy"
        />
        <StatCard
          label="Employees"
          value={d.employees.length}
          icon="FiUsers"
          tone="brand"
        />
      </div>
      <div className="grid gap-4 xl:grid-cols-3">
        <Panel title="Orders by status">
          <DonutChart data={countBy(d.orders, (o) => o.status)} />
        </Panel>
        <Panel title="Order value by season ($)">
          <BarChart
            data={sumBy(
              d.orders,
              (o) => `${o.season || ""} ${o.year || ""}`.trim(),
              (o) => o.totalValue,
            )}
          />
        </Panel>
        <Panel
          title="Recent activity"
          action={<More to={`${base}/activity-log`} />}
        >
          <Rows
            empty="No activity yet."
            rows={logs.map((l) => ({
              title: `${l.userName} ${l.action}`,
              sub: `${l.entity} · ${l.recordLabel || ""}`,
              badge: l.changes?.length
                ? `${l.changes.length} change(s)`
                : undefined,
              tone: "info",
            }))}
          />
        </Panel>
        <Panel title="Workspaces" className="xl:col-span-3">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {MODULE_LIST.filter((m) => m.slug !== "admin").map((m) => (
              <Link
                key={m.slug}
                to={`/app/${m.slug}/dashboard`}
                className="card card-hover flex items-center gap-3 p-4"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                  <Icon name={m.icon} size={20} />
                </span>
                <span>
                  <b className="block font-display text-sm">{m.label}</b>
                  <span className="text-xs text-ink-500">{m.sub}</span>
                </span>
                <FiArrowRight className="ml-auto text-ink-300" />
              </Link>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}
export { EmptyState };
