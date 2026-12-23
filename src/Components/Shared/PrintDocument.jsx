// FILE: src/Components/Shared/PrintDocument.jsx   /print/:slug/:id  (A4, company letterhead, tabular, signature block)
import { useMemo } from "react";
import {
  Link,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import { FiPrinter, FiArrowLeft } from "react-icons/fi";
import { getEntityBySlug, allFields } from "../constants/schema";
import { useCollection, useCollections } from "../hooks/useCollection";
import { useCompany } from "../hooks/useCompany";
import { useAuth } from "../hooks/useAuth";
import { can } from "../constants/permissions";
import { fmtDate, fmtDateTime } from "../utils/format";
import Letterhead, { LetterFooter } from "./Letterhead";
import Loader from "./Loader";
import Badge from "./Badge";
import { buildBlocks } from "./printBuilders";

export function PrintBlocks({ blocks }) {
  return (
    <div className="space-y-4">
      {blocks.map((b, i) => {
        if (b.type === "kv")
          return (
            <section key={i} className="break-inside-avoid">
              <h4 className="mb-1 border-b-2 border-brand-600 pb-0.5 text-[11px] font-extrabold uppercase tracking-wide text-brand-800">
                {b.title}
              </h4>
              <table className="w-full border-collapse text-[11px]">
                <tbody>
                  {Array.from(
                    { length: Math.ceil(b.rows.length / 2) },
                    (_, r) => (
                      <tr key={r}>
                        {[b.rows[r * 2], b.rows[r * 2 + 1]]
                          .filter(Boolean)
                          .map((p, k, arr) => [
                            <td
                              key={`l${k}`}
                              className="w-[17%] border border-ink-300 bg-ink-50 px-2 py-1 font-semibold text-ink-700"
                            >
                              {p[0]}
                            </td>,
                            <td
                              key={`v${k}`}
                              colSpan={arr.length === 1 ? 3 : 1}
                              className="w-[33%] border border-ink-300 px-2 py-1 text-ink-900"
                            >
                              {p[1]}
                            </td>,
                          ])}
                      </tr>
                    ),
                  )}
                </tbody>
              </table>
            </section>
          );
        if (b.type === "table")
          return (
            <section key={i}>
              <h4 className="mb-1 border-b-2 border-accent-500 pb-0.5 text-[11px] font-extrabold uppercase tracking-wide text-accent-800">
                {b.title}
              </h4>
              <table className="w-full border-collapse text-[10.5px]">
                <thead>
                  <tr>
                    {b.columns.map((c, k) => (
                      <th
                        key={k}
                        className={`border border-ink-400 bg-brand-50 px-1.5 py-1 font-bold text-ink-800 ${c.align === "right" ? "text-right" : "text-left"}`}
                      >
                        {c.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {b.rows.map((r, ri) => (
                    <tr key={ri}>
                      {r.map((c, k) => (
                        <td
                          key={k}
                          className={`border border-ink-300 px-1.5 py-0.5 ${b.columns[k]?.align === "right" ? "text-right tabular-nums" : ""}`}
                        >
                          {c === "" || c == null ? " " : c}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
                {b.totals && (
                  <tfoot>
                    <tr>
                      {b.totals.map((c, k) => (
                        <td
                          key={k}
                          className={`border border-ink-400 bg-ink-100 px-1.5 py-1 font-bold ${b.columns[k]?.align === "right" ? "text-right" : ""}`}
                        >
                          {c === "" || c == null ? " " : c}
                        </td>
                      ))}
                    </tr>
                  </tfoot>
                )}
              </table>
            </section>
          );
        if (b.type === "images")
          return (
            <section
              key={i}
              className="flex flex-wrap gap-4 break-inside-avoid"
            >
              {b.items.map((im) => (
                <figure key={im.label} className="text-center">
                  <img
                    src={im.src}
                    alt={im.label}
                    className="h-44 max-w-[16rem] border border-ink-300 object-contain"
                  />
                  <figcaption className="mt-1 text-[10px] font-semibold text-ink-600">
                    {im.label}
                  </figcaption>
                </figure>
              ))}
            </section>
          );
        return (
          <section key={i} className="break-inside-avoid">
            <h4 className="mb-1 text-[11px] font-extrabold uppercase text-brand-800">
              {b.title}
            </h4>
            <p className="border border-ink-300 px-2 py-1.5 text-[11px] font-semibold">
              {b.text}
            </p>
          </section>
        );
      })}
    </div>
  );
}

export function SignatureRow({ labels }) {
  return (
    <div
      className="mt-14 grid break-inside-avoid gap-6"
      style={{
        gridTemplateColumns: `repeat(${labels.length}, minmax(0, 1fr))`,
      }}
    >
      {labels.map((l) => (
        <div
          key={l}
          className="border-t border-ink-700 pt-1 text-center text-[10px] font-semibold text-ink-700"
        >
          {l}
        </div>
      ))}
    </div>
  );
}

export default function PrintDocument() {
  const { slug, id } = useParams();
  const [sp, setSp] = useSearchParams();
  const navigate = useNavigate();
  const entity = getEntityBySlug(slug);
  const variant = sp.get("variant") || "";
  const { user } = useAuth();
  const company = useCompany();
  const { byId, loading } = useCollection(entity?.key);
  const refKeys = useMemo(
    () =>
      Array.from(
        new Set([
          ...(entity
            ? allFields(entity)
                .filter((f) => f.type === "ref")
                .flatMap((f) =>
                  f.refDynamic ? ["buyers", "suppliers"] : [f.ref],
                )
            : []),
          ...(entity?.grids || []).flatMap((g) =>
            g.columns.filter((c) => c.type === "ref").map((c) => c.ref),
          ),
          "orders",
          "buyers",
          "employees",
          "designations",
        ]),
      ),
    [entity],
  );
  const { data: look, loading: l2 } = useCollections(refKeys);
  if (!entity)
    return <p className="p-8 text-sm text-rose-600">Unknown document type.</p>;
  if (loading || l2) return <Loader />;
  const rec = byId[id];
  if (!rec)
    return <p className="p-8 text-sm text-rose-600">Record not found.</p>;
  if (!can(user?.role, entity.key, "print"))
    return (
      <p className="p-8 text-sm text-rose-600">
        You do not have permission to print this document.
      </p>
    );

  const lookup = (k) => look[k] || [];
  const blocks = buildBlocks(entity, rec, { lookup, company }, variant);
  const variantLabel = entity.printVariants?.find(
    (v) => v.key === variant,
  )?.label;
  const title = variantLabel
    ? variantLabel.toUpperCase()
    : entity.print?.title || entity.plural.toUpperCase();
  const docNo = rec[entity.autoNo?.field] || rec.id;
  const date = rec[entity.dateField] || rec.createdAt;
  const statusKey = entity.statusField;
  const order = (look.orders || []).find((o) => o.id === rec.orderId);

  return (
    <div className="mx-auto max-w-[210mm] p-4 print:p-0">
      <div className="no-print mb-4 flex flex-wrap items-center gap-2">
        <button className="btn btn-outline" onClick={() => navigate(-1)}>
          <FiArrowLeft /> Back
        </button>
        {entity.printVariants && (
          <select
            className="input w-auto"
            value={variant}
            onChange={(e) =>
              setSp(e.target.value ? { variant: e.target.value } : {})
            }
          >
            <option value="">{entity.label} (standard)</option>
            {entity.printVariants.map((v) => (
              <option key={v.key} value={v.key}>
                {v.label}
              </option>
            ))}
          </select>
        )}
        <button
          className="btn btn-primary ml-auto"
          onClick={() => window.print()}
        >
          <FiPrinter /> Print / Save PDF
        </button>
      </div>
      <article className="print-doc animate-fade-up border border-ink-200 bg-white p-8">
        <Letterhead />
        <div className="my-3 bg-navy-900 px-3 py-1.5 text-center font-display text-sm font-extrabold tracking-[0.16em] text-white">
          {title}
        </div>
        <table className="mb-3 w-full border-collapse text-[11px]">
          <tbody>
            <tr>
              <td className="w-1/4 border border-ink-300 px-2 py-1">
                <span className="text-ink-500">Doc No.</span>
                <br />
                <b>{docNo}</b>
              </td>
              <td className="w-1/4 border border-ink-300 px-2 py-1">
                <span className="text-ink-500">Date</span>
                <br />
                <b>{fmtDate(date)}</b>
              </td>
              <td className="w-1/4 border border-ink-300 px-2 py-1">
                <span className="text-ink-500">
                  {order ? "Order / PO" : "Status"}
                </span>
                <br />
                <b>
                  {order
                    ? `${order.orderNo} / ${order.poNo || " "}`
                    : statusKey && rec[statusKey]
                      ? rec[statusKey]
                      : " "}
                </b>
              </td>
              <td className="w-1/4 border border-ink-300 px-2 py-1">
                <span className="text-ink-500">Status</span>
                <br />
                {statusKey && rec[statusKey] ? (
                  <Badge value={rec[statusKey]} />
                ) : (
                  <b> </b>
                )}
              </td>
            </tr>
          </tbody>
        </table>
        <PrintBlocks blocks={blocks} />
        <SignatureRow
          labels={entity.print?.signatures || ["Prepared By", "Approved By"]}
        />
        <LetterFooter />
        <p className="mt-1 text-[9px] text-ink-400">
          Printed {fmtDateTime(new Date().toISOString())} by {user?.name} ·{" "}
          {docNo}
        </p>
      </article>
    </div>
  );
}
export { Link };
