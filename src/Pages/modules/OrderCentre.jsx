// FILE: src/Pages/modules/OrderCentre.jsx   every order in one table; each row opens that order's document centre
import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FiFolder, FiPlus } from "react-icons/fi";
import { ENTITIES, ORDER_LINKED } from "../../Components/constants/schema";
import { can } from "../../Components/constants/permissions";
import { useAuth } from "../../Components/hooks/useAuth";
import { missingFields } from "../../Components/utils/completeness";
import { fmtDate, fmtMoney, fmtNum } from "../../Components/utils/format";
import { OrderThumb } from "../../Components/Shared/Photo";
import Badge from "../../Components/Shared/Badge";
import Loader from "../../Components/Shared/Loader";
import PageHeader from "../../Components/Shared/PageHeader";
import SearchInput from "../../Components/Shared/SearchInput";
import EmptyState from "../../Components/Shared/EmptyState";
import { useCollections } from '../../Components/hooks/useCollection';
import { readLogs } from '../../Components/services/activityLog';
import { evaluateOrder, fmtSpan, indexLogs, WORKFLOW_KEYS } from './lib/workflow';

const ORDER_ENTITY = ENTITIES.find((e) => e.key === "orders");

export default function OrderCentre() {
  const { module } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const keys = useMemo(() => Array.from(new Set(['orders', 'buyers', ...WORKFLOW_KEYS, ...ORDER_LINKED.filter((e) => can(user.role, e.key, 'view')).map((e) => e.key)])), [user.role]);
  const { data, loading } = useCollections(keys);
  const [q, setQ] = useState("");
  const [buyer, setBuyer] = useState("");
  const [status, setStatus] = useState("");
  const [season, setSeason] = useState("");

  const rows = useMemo(() => {
    if (loading) return [];
        const buyers = Object.fromEntries((data.buyers || []).map((b) => [b.id, b])); const idx = indexLogs(readLogs());
    return (data.orders || [])
      .map((o) => {
        let docs = 0;
        let gaps = missingFields(ORDER_ENTITY, o).length;
        ORDER_LINKED.forEach((e) =>
          (data[e.key] || []).forEach((r) => {
            if (r.orderId === o.id) {
              docs++;
              gaps += missingFields(e, r).length;
            }
          }),
        );
        return { o, buyerName: buyers[o.buyerId]?.name || '', docs, gaps, now: evaluateOrder(o, data, idx) };
      })
      .sort((a, b) => (b.o.createdAt || "").localeCompare(a.o.createdAt || ""));
  }, [data, loading]);

  if (!can(user.role, "orders", "view"))
    return (
      <p className="card p-6 text-sm text-rose-600">
        You do not have permission to view orders.
      </p>
    );
  if (loading) return <Loader />;
  const seasons = Array.from(
    new Set(rows.map((r) => r.o.season).filter(Boolean)),
  );
  const view = rows.filter(
    (r) =>
      (!buyer || r.o.buyerId === buyer) &&
      (!status || r.o.status === status) &&
      (!season || r.o.season === season) &&
      (!q ||
        `${r.o.orderNo} ${r.o.poNo} ${r.o.styleNo} ${r.buyerName}`
          .toLowerCase()
          .includes(q.toLowerCase())),
  );
  const th = "th whitespace-nowrap";

  return (
    <div className="page-enter">
      <PageHeader
        icon="FiFolder"
        title="All Orders & Documents"
        subtitle={`${rows.length} order(s). Open an order to see every document made for it in one place.`}
        actions={
          can(user.role, "orders", "create") && (
            <Link to={`/app/${module}/orders/new`} className="btn btn-primary">
              <FiPlus /> New order
            </Link>
          )
        }
      />
      <div className="card mb-4 flex flex-wrap items-end gap-3 p-4">
        <SearchInput
          className="w-64"
          value={q}
          onChange={setQ}
          placeholder="Order no., PO, style or buyer"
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
          <span className="label !mb-0">Status</span>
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
            Orders <b>{view.length}</b>
          </span>
          <span>
            Qty{" "}
            <b>
              {fmtNum(
                view.reduce((s, r) => s + (Number(r.o.totalQty) || 0), 0),
              )}
            </b>
          </span>
          <span>
            Value{" "}
            <b>
              {fmtMoney(
                view.reduce((s, r) => s + (Number(r.o.totalValue) || 0), 0),
              )}
            </b>
          </span>
        </div>
      </div>
      <div className="card overflow-hidden">
        {view.length === 0 ? (
          <EmptyState
            icon="FiFolder"
            title="No order matches"
            text="Change the filters or create a new order."
          />
        ) : (
          <div className="table-scroll">
            <table className="w-full min-w-max border-collapse">
              <thead>
                <tr>
                  <th className={th}>Item</th>
                  <th className={th}>Order No.</th>
                  <th className={th}>Buyer PO</th>
                  <th className={th}>Buyer</th>
                  <th className={th}>Style</th>
                  <th className={`${th} text-right`}>Qty</th>
                  <th className={`${th} text-right`}>Value</th>
                  <th className={th}>Ship date</th>
                  <th className={th}>Status</th>
                  <th className={th}>Now at</th><th className={`${th} text-right`}>Documents</th>
                  <th className={`${th} text-right`}>Empty fields</th>
                  <th className={th} />
                </tr>
              </thead>
              <tbody>
                {view.map(({ o, buyerName, docs, gaps, now }) => (
                  <tr
                    key={o.id}
                    className="row-hover cursor-pointer"
                    onClick={() =>
                      navigate(`/app/${module}/order-centre/${o.id}`)
                    }
                  >
                    <td className="td">
                      <OrderThumb order={o} />
                    </td>
                    <td className="td font-semibold text-brand-700">
                      {o.orderNo}
                    </td>
                    <td className="td">{o.poNo}</td>
                    <td className="td">{buyerName}</td>
                    <td className="td">{o.styleNo}</td>
                    <td className="td text-right tabular-nums">
                      {fmtNum(o.totalQty)}
                    </td>
                    <td className="td text-right tabular-nums">
                      {fmtMoney(o.totalValue, o.currency)}
                    </td>
                    <td className="td">{fmtDate(o.shipmentDate)}</td>
                    <td className="td">
                      <Badge value={o.status} />
                    </td>
                    <td className="td"><span className="block max-w-[16rem] text-xs font-semibold text-navy-900">{now.cancelled ? 'Cancelled' : now.finished ? 'All steps finished' : now.ready.map((s) => s.label).join(' · ')}</span><span className="mt-0.5 block text-[11px] text-ink-500">{now.done} of {now.total} steps{!now.finished && !now.cancelled && now.ready[0]?.waitMs != null ? ` · waiting ${fmtSpan(now.ready[0].waitMs)}` : ''}</span><span className="mt-1 block h-1 w-28 overflow-hidden rounded-full bg-ink-100"><span className="block h-full rounded-full bg-brand-600" style={{ width: `${(now.done / now.total) * 100}%` }} /></span></td>
                    <td className="td text-right font-semibold">{docs}</td>
                    <td className="td text-right">
                      {gaps ? (
                        <span className="pill pill-warning">{gaps}</span>
                      ) : (
                        <span className="pill pill-success">None</span>
                      )}
                    </td>
                    <td className="td text-right">
                      <span className="btn btn-outline btn-sm">
                        <FiFolder /> Documents
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
