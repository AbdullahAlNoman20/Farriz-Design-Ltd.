// FILE: src/Pages/modules/OrderDocuments.jsx   one order, every document made for it, in one list
import { Fragment, useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  FiArrowLeft,
  FiEdit2,
  FiEye,
  FiPaperclip,
  FiPlus,
  FiPrinter,
} from "react-icons/fi";
import {
  allFields,
  getEntity,
  ORDER_LINKED,
} from "../../Components/constants/schema";
import { can } from "../../Components/constants/permissions";
import { useAuth } from "../../Components/hooks/useAuth";
import { useCollection } from "../../Components/hooks/useCollection";
import { repo } from "../../Components/services/repo";
import { bus } from "../../Components/services/bus";
import { missingFields } from "../../Components/utils/completeness";
import { fmtDate, fmtMoney, fmtNum } from "../../Components/utils/format";
import { refLabel } from "../../Components/Shared/FieldInput";
import { OrderThumb } from "../../Components/Shared/Photo";
import Badge from "../../Components/Shared/Badge";
import Icon from "../../Components/Shared/Icon";
import Loader from "../../Components/Shared/Loader";
import PageHeader from "../../Components/Shared/PageHeader";

export const STAGES = [
  { title: "Inquiry & costing", keys: ["costings", "budgets", "negotiations"] },
  {
    title: "Technical package",
    keys: ["techpacks", "boms", "measurements", "blockPatterns"],
  },
  {
    title: "Sampling & approvals",
    keys: ["samples", "tna", "compliance", "labTests"],
  },
  {
    title: "Sourcing & contract",
    keys: [
      "factoryQuotations",
      "salesContracts",
      "btbLcs",
      "purchaseOrders",
      "bookings",
    ],
  },
  {
    title: "Production",
    keys: [
      "ppMeetings",
      "productionPlans",
      "materialRequisitions",
      "dailyProduction",
      "stockLedger",
    ],
  },
  {
    title: "Quality & shipment",
    keys: [
      "inspections",
      "shipments",
      "commissionInvoices",
      "debitCreditNotes",
      "documents",
    ],
  },
];

const docNo = (e, r) =>
  (e.autoNo ? r[e.autoNo.field] : "") || (e.display ? e.display(r) : r.id);

export default function OrderDocuments() {
  const { id, module } = useParams();
  const { user } = useAuth();
  const { byId, loading } = useCollection("orders");
  const { byId: buyers } = useCollection("buyers");
  const [linked, setLinked] = useState({});
  useEffect(() => {
    let alive = true;
    const load = async () => {
      const r = await repo.linkedToOrder(
        id,
        ORDER_LINKED.map((e) => e.key),
      );
      if (alive) setLinked(r);
    };
    load();
    const off = bus.on("data", load);
    return () => {
      alive = false;
      off();
    };
  }, [id]);
  const order = byId[id];
  const orderEntity = getEntity("orders");

  const groups = useMemo(() => {
    const used = new Set(STAGES.flatMap((s) => s.keys));
    const rest = ORDER_LINKED.map((e) => e.key).filter((k) => !used.has(k));
    return [
      ...STAGES,
      ...(rest.length ? [{ title: "Other documents", keys: rest }] : []),
    ].map((s) => ({
      title: s.title,
      docs: s.keys
        .filter((k) => can(user.role, k, "view"))
        .flatMap((k) =>
          (linked[k] || []).map((rec) => ({ e: getEntity(k), rec })),
        ),
      missing: s.keys
        .map(getEntity)
        .filter(
          (e) =>
            e && can(user.role, e.key, "view") && !(linked[e.key] || []).length,
        ),
    }));
  }, [linked, user.role]);

  const all = groups.flatMap((g) => g.docs);
  const attachments = useMemo(
    () =>
      all.flatMap(({ e, rec }) =>
        allFields(e)
          .filter(
            (f) => (f.type === "file" || f.type === "image") && rec[f.key],
          )
          .map((f) => ({ e, rec, f, v: rec[f.key] })),
      ),
    [all],
  ); // eslint-disable-line
  if (loading) return <Loader />;
  if (!order)
    return (
      <p className="card p-8 text-center text-sm text-ink-500">
        This order no longer exists.
      </p>
    );
  const orderGaps = missingFields(orderEntity, order);
  const gapCount =
    orderGaps.length +
    all.reduce((n, { e, rec }) => n + missingFields(e, rec).length, 0);
  const th = "th whitespace-nowrap";

  return (
    <div className="page-enter">
      <PageHeader
        icon="FiFolder"
        title={`Order ${order.orderNo}   documents`}
        subtitle={`${refLabel("orders", order)} · ${buyers[order.buyerId]?.name || ""}`}
        actions={
          <>
            <Link
              to={`/app/${module}/order-centre`}
              className="btn btn-outline"
            >
              <FiArrowLeft /> All orders
            </Link>
            <Link
              to={`/app/${module}/orders/${id}`}
              className="btn btn-outline"
            >
              <FiEye /> Order sheet
            </Link>
            {can(user.role, "orders", "print") && (
              <Link
                to={`/print-order/${id}`}
                target="_blank"
                className="btn btn-navy"
              >
                <FiPrinter /> Print all documents
              </Link>
            )}
          </>
        }
      />

      <div className="card mb-5 flex flex-wrap items-start gap-5 p-4">
        <OrderThumb order={order} className="h-28 w-28 rounded-xl" />
        <dl className="grid flex-1 grid-cols-2 gap-x-6 gap-y-2 text-sm sm:grid-cols-4">
          {[
            ["Buyer PO", order.poNo],
            ["Style", order.styleNo],
            ["Season", `${order.season || ""} ${order.year || ""}`.trim()],
            ["Status", <Badge key="s" value={order.status} />],
            ["Quantity", fmtNum(order.totalQty)],
            ["Value", fmtMoney(order.totalValue, order.currency)],
            ["Ship date", fmtDate(order.shipmentDate)],
            ["Ex-factory", fmtDate(order.factoryExDate)],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="label !mb-0">{k}</dt>
              <dd className="font-semibold text-ink-900">
                {v || "Not provided"}
              </dd>
            </div>
          ))}
        </dl>
        <div className="grid grid-cols-3 gap-3 text-center">
          {[
            ["Documents", all.length + 1],
            ["Attachments", attachments.length],
            ["Empty fields", gapCount],
          ].map(([k, v]) => (
            <div key={k} className="rounded-xl bg-ink-50 px-4 py-3">
              <p className="font-display text-2xl font-extrabold text-ink-900">
                {v}
              </p>
              <p className="text-[11px] text-ink-500">{k}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="card mb-5 overflow-hidden">
        <div className="table-scroll">
          <table className="w-full min-w-max border-collapse">
            <thead>
              <tr>
                <th className={th}>Document</th>
                <th className={th}>Number</th>
                <th className={th}>Date</th>
                <th className={th}>Status</th>
                <th className={th}>Completeness</th>
                <th className={`${th} text-right`}>Action</th>
              </tr>
            </thead>
            <tbody>
              {[
                {
                  title: "Order",
                  docs: [{ e: orderEntity, rec: order }],
                  missing: [],
                },
                ...groups,
              ].map((g) =>
                g.docs.length === 0 ? null : (
                  <Fragment key={g.title}>
                    <tr>
                      <td
                        colSpan={6}
                        className="bg-accent-50 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-accent-800"
                      >
                        {g.title}
                      </td>
                    </tr>
                    {g.docs.map(({ e, rec }) => {
                      const gaps = missingFields(e, rec);
                      return (
                        <tr key={`${e.key}-${rec.id}`} className="row-hover">
                          <td className="td">
                            <span className="flex items-center gap-2 font-semibold">
                              <Icon
                                name={e.icon}
                                size={15}
                                className="text-brand-700"
                              />
                              {e.label}
                            </span>
                          </td>
                          <td className="td">{docNo(e, rec)}</td>
                          <td className="td">
                            {fmtDate(rec[e.dateField] || rec.createdAt)}
                          </td>
                          <td className="td">
                            {e.statusField ? (
                              <Badge value={rec[e.statusField]} />
                            ) : (
                              <span className="text-ink-400">
                                No status on this form
                              </span>
                            )}
                          </td>
                          <td className="td">
                            {gaps.length ? (
                              <span
                                className="pill pill-warning"
                                title={gaps.join("\n")}
                              >
                                {gaps.length} empty fill in
                              </span>
                            ) : (
                              <span className="pill pill-success">
                                Complete
                              </span>
                            )}
                          </td>
                          <td className="td whitespace-nowrap text-right">
                            <Link
                              className="btn-icon"
                              to={`/app/${module}/${e.slug}/${rec.id}`}
                              title="View"
                            >
                              <FiEye size={15} />
                            </Link>
                            {can(user.role, e.key, "edit") && (
                              <Link
                                className="btn-icon"
                                to={`/app/${module}/${e.slug}/${rec.id}/edit`}
                                title="Edit"
                              >
                                <FiEdit2 size={15} />
                              </Link>
                            )}
                            {can(user.role, e.key, "print") && (
                              <Link
                                className="btn-icon"
                                to={`/print/${e.slug}/${rec.id}`}
                                target="_blank"
                                title="Print"
                              >
                                <FiPrinter size={15} />
                              </Link>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </Fragment>
                ),
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="card p-4">
          <h3 className="mb-3 font-display text-sm font-extrabold text-ink-900">
            Documents not made yet for this order
          </h3>
          {groups.every((g) => g.missing.length === 0) ? (
            <p className="text-sm text-ink-500">
              Every document type has at least one record.
            </p>
          ) : (
            groups.map(
              (g) =>
                g.missing.length > 0 && (
                  <div key={g.title} className="mb-3">
                    <p className="mb-1 text-[11px] font-bold uppercase tracking-wide text-ink-500">
                      {g.title}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {g.missing.map((e) =>
                        can(user.role, e.key, "create") ? (
                          <Link
                            key={e.key}
                            to={`/app/${module}/${e.slug}/new?orderId=${id}`}
                            className="btn btn-outline btn-sm"
                          >
                            <FiPlus /> {e.label}
                          </Link>
                        ) : (
                          <span key={e.key} className="pill pill-neutral">
                            {e.label}
                          </span>
                        ),
                      )}
                    </div>
                  </div>
                ),
            )
          )}
        </section>
        <section className="card p-4">
          <h3 className="mb-3 font-display text-sm font-extrabold text-ink-900">
            Attached files and pictures
          </h3>
          {attachments.length === 0 ? (
            <p className="text-sm text-ink-500">
              No file or picture is attached to any document of this order.
            </p>
          ) : (
            <ul className="divide-y divide-ink-50">
              {attachments.map(({ e, rec, f, v }) => (
                <li
                  key={`${rec.id}-${f.key}`}
                  className="flex items-center gap-3 py-2 text-sm"
                >
                  {f.type === "image" ? (
                    <img
                      src={v}
                      alt=""
                      className="h-10 w-10 rounded border border-ink-100 object-cover"
                    />
                  ) : (
                    <FiPaperclip className="text-teal-700" />
                  )}
                  <span className="min-w-0 flex-1">
                    <b className="block truncate">
                      {f.type === "image" ? f.label : v.name || f.label}
                    </b>
                    <span className="block truncate text-xs text-ink-500">
                      {e.label} {docNo(e, rec)} · {f.label}
                    </span>
                  </span>
                  {f.type === "file" && v.data && (
                    <a
                      href={v.data}
                      download={v.name}
                      className="btn btn-outline btn-sm"
                    >
                      Download
                    </a>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
