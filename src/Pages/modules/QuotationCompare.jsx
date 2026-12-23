// FILE: src/Pages/modules/QuotationCompare.jsx   compare factory quotes for one order; selecting a factory updates the order (and every linked sheet)
import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FiAward } from "react-icons/fi";
import { useCollections } from "../../Components/hooks/useCollection";
import { useAuth } from "../../Components/hooks/useAuth";
import { useToast } from "../../Components/hooks/useToast";
import { repo } from "../../Components/services/repo";
import { fmtDate, fmtMoney } from "../../Components/utils/format";
import PageHeader from "../../Components/Shared/PageHeader";
import Loader from "../../Components/Shared/Loader";
import Badge from "../../Components/Shared/Badge";
import EmptyState from "../../Components/Shared/EmptyState";

export default function QuotationCompare() {
  const { module } = useParams();
  const { user } = useAuth();
  const { push } = useToast();
  const { data, loading } = useCollections([
    "factoryQuotations",
    "orders",
    "factories",
  ]);
  const [orderId, setOrderId] = useState("");
  const quotes = useMemo(
    () =>
      (data.factoryQuotations || []).filter(
        (q) => !orderId || q.orderId === orderId,
      ),
    [data, orderId],
  );
  if (loading) return <Loader />;
  const num = (v) => Number(v) || 0;
  const priced = quotes.filter((q) => num(q.quotedPrice) > 0);
  const best = priced.reduce(
    (m, q) => (!m || num(q.quotedPrice) < num(m.quotedPrice) ? q : m),
    null,
  );
  const fastest = quotes
    .filter((q) => num(q.leadTimeDays) > 0)
    .reduce(
      (m, q) => (!m || num(q.leadTimeDays) < num(m.leadTimeDays) ? q : m),
      null,
    );
  const select = async (q) => {
    try {
      for (const x of quotes.filter((r) => r.orderId === q.orderId))
        await repo.update(
          "factoryQuotations",
          x.id,
          { status: x.id === q.id ? "Selected" : "Rejected" },
          user,
          { silent: x.id !== q.id },
        );
      await repo.update("orders", q.orderId, { factoryId: q.factoryId }, user);
      push(
        "Factory selected   the order and all linked sheets now show this factory.",
        "success",
      );
    } catch {
      push("Could not select the factory.", "error");
    }
  };
  return (
    <div className="page-enter">
      <PageHeader
        icon="FiColumns"
        title="Factory Quotation Comparison"
        subtitle="Lowest price and shortest lead time are highlighted. Selecting a factory writes it to the order."
        actions={
          <Link
            to={`/app/${module}/factory-quotations/new`}
            className="btn btn-primary"
          >
            New RFQ
          </Link>
        }
      />
      <div className="card mb-4 p-4">
        <label className="flex max-w-md flex-col gap-1">
          <span className="label !mb-0">Order</span>
          <select
            className="input"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
          >
            <option value="">All orders</option>
            {(data.orders || []).map((o) => (
              <option key={o.id} value={o.id}>
                {o.orderNo} · {o.styleNo}
              </option>
            ))}
          </select>
        </label>
      </div>
      {quotes.length === 0 ? (
        <div className="card">
          <EmptyState
            icon="FiColumns"
            title="No quotations yet"
            text="Create a Request for Quotation for each candidate factory."
          />
        </div>
      ) : (
        <div className="card table-scroll">
          <table className="w-full min-w-max border-collapse">
            <thead>
              <tr>
                {[
                  "Order",
                  "Factory",
                  "Yarn / pc",
                  "CM / pc",
                  "Other / pc",
                  "Quoted price / pc",
                  "Lead time",
                  "MOQ",
                  "Valid until",
                  "Status",
                  "",
                ].map((h) => (
                  <th key={h} className="th">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {quotes.map((q) => {
                const o = (data.orders || []).find((x) => x.id === q.orderId);
                const f = (data.factories || []).find(
                  (x) => x.id === q.factoryId,
                );
                return (
                  <tr key={q.id} className="row-hover animate-fade-in">
                    <td className="td font-semibold text-brand-700">
                      {o?.orderNo} · {q.styleNo}
                    </td>
                    <td className="td font-semibold">{f?.name}</td>
                    <td className="td">{fmtMoney(q.yarnCost)}</td>
                    <td className="td">{fmtMoney(q.cmCost)}</td>
                    <td className="td">{fmtMoney(q.otherCost)}</td>
                    <td
                      className={`td font-bold ${best?.id === q.id ? "bg-brand-50 text-brand-700" : ""}`}
                    >
                      {fmtMoney(q.quotedPrice)}{" "}
                      {best?.id === q.id && (
                        <span className="pill pill-success ml-1">
                          <FiAward /> lowest
                        </span>
                      )}
                    </td>
                    <td
                      className={`td ${fastest?.id === q.id ? "bg-accent-50 font-bold text-accent-700" : ""}`}
                    >
                      {q.leadTimeDays ? `${q.leadTimeDays} days` : " "}
                    </td>
                    <td className="td">{q.moq || " "}</td>
                    <td className="td">{fmtDate(q.validUntil)}</td>
                    <td className="td">
                      <Badge value={q.status} />
                    </td>
                    <td className="td text-right">
                      {q.status !== "Selected" && (
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => select(q)}
                        >
                          Select
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
