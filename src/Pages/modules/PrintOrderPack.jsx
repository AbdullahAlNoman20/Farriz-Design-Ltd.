// FILE: src/Pages/modules/PrintOrderPack.jsx   /print-order/:id  every document of one order, one after another, ready to print
import { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FiArrowLeft, FiPrinter } from "react-icons/fi";
import {
  allFields,
  getEntity,
  ORDER_LINKED,
} from "../../Components/constants/schema";
import { can } from "../../Components/constants/permissions";
import { useAuth } from "../../Components/hooks/useAuth";
import { useCompany } from "../../Components/hooks/useCompany";
import { useCollections } from "../../Components/hooks/useCollection";
import { fmtDate, fmtDateTime } from "../../Components/utils/format";
import Letterhead, { LetterFooter } from "../../Components/Shared/Letterhead";
import {
  PrintBlocks,
  SignatureRow,
} from "../../Components/Shared/PrintDocument";
import { buildBlocks } from "../../Components/Shared/printBuilders";
import Loader from "../../Components/Shared/Loader";
import { STAGES } from "./OrderDocuments";

export default function PrintOrderPack() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const company = useCompany();
  const keys = useMemo(() => {
    const set = new Set(["orders", "buyers", "employees", "designations"]);
    [getEntity("orders"), ...ORDER_LINKED].forEach((e) => {
      set.add(e.key);
      allFields(e)
        .filter((f) => f.type === "ref")
        .forEach((f) =>
          (f.refDynamic ? ["buyers", "suppliers"] : [f.ref]).forEach((k) =>
            set.add(k),
          ),
        );
      (e.grids || []).forEach((g) =>
        g.columns
          .filter((c) => c.type === "ref")
          .forEach((c) => set.add(c.ref)),
      );
    });
    return Array.from(set);
  }, []);
  const { data, loading } = useCollections(keys);
  if (loading) return <Loader />;
  const order = (data.orders || []).find((o) => o.id === id);
  if (!order)
    return <p className="p-8 text-sm text-rose-600">Order not found.</p>;
  const lookup = (k) => data[k] || [];
  const ordered = [
    ...STAGES.flatMap((s) => s.keys),
    ...ORDER_LINKED.map((e) => e.key),
  ].filter((k, i, a) => a.indexOf(k) === i);
  const docs = [
    { e: getEntity("orders"), rec: order },
    ...ordered
      .map(getEntity)
      .filter((e) => e && can(user.role, e.key, "print"))
      .flatMap((e) =>
        (data[e.key] || [])
          .filter((r) => r.orderId === id)
          .map((rec) => ({ e, rec })),
      ),
  ].filter(({ e }) => can(user.role, e.key, "print"));
  const label = ({ e, rec }) =>
    (e.autoNo ? rec[e.autoNo.field] : "") ||
    (e.display ? e.display(rec) : rec.id);

  return (
    <div className="mx-auto max-w-[210mm] p-4 print:p-0">
      <div className="no-print mb-4 flex items-center gap-2">
        <button className="btn btn-outline" onClick={() => navigate(-1)}>
          <FiArrowLeft /> Back
        </button>
        <button
          className="btn btn-primary ml-auto"
          onClick={() => window.print()}
        >
          <FiPrinter /> Print / Save PDF ({docs.length} documents)
        </button>
      </div>
      <article
        className="print-doc border border-ink-200 bg-white p-8"
        style={{ breakAfter: "page" }}
      >
        <Letterhead />
        <div className="my-3 bg-navy-900 px-3 py-1.5 text-center font-display text-sm font-extrabold tracking-[0.16em] text-white">
          ORDER FILE {order.orderNo}
        </div>
        <table className="mb-4 w-full border-collapse text-[11px]">
          <tbody>
            {[
              ["Buyer PO", order.poNo],
              ["Style", order.styleNo],
              ["Ship date", fmtDate(order.shipmentDate)],
              ["Status", order.status],
            ].map(([k, v]) => (
              <tr key={k}>
                <td className="w-1/4 border border-ink-300 bg-ink-50 px-2 py-1 font-semibold">
                  {k}
                </td>
                <td className="border border-ink-300 px-2 py-1">
                  {v || "Not provided"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <h4 className="mb-1 border-b-2 border-brand-600 pb-0.5 text-[11px] font-extrabold uppercase tracking-wide text-brand-800">
          Contents
        </h4>
        <table className="w-full border-collapse text-[11px]">
          <thead>
            <tr>
              <th className="border border-ink-300 bg-brand-50 px-2 py-1 text-left">
                #
              </th>
              <th className="border border-ink-300 bg-brand-50 px-2 py-1 text-left">
                Document
              </th>
              <th className="border border-ink-300 bg-brand-50 px-2 py-1 text-left">
                Number
              </th>
            </tr>
          </thead>
          <tbody>
            {docs.map((d, i) => (
              <tr key={`${d.e.key}-${d.rec.id}`}>
                <td className="border border-ink-300 px-2 py-0.5">{i + 1}</td>
                <td className="border border-ink-300 px-2 py-0.5">
                  {d.e.label}
                </td>
                <td className="border border-ink-300 px-2 py-0.5">
                  {label(d)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <LetterFooter />
      </article>
      {docs.map(({ e, rec }, i) => {
        const blocks = buildBlocks(e, rec, { lookup, company }, "");
        const statusKey = e.statusField;
        return (
          <article
            key={`${e.key}-${rec.id}`}
            className="print-doc border border-ink-200 bg-white p-8"
            style={i < docs.length - 1 ? { breakAfter: "page" } : undefined}
          >
            <Letterhead />
            <div className="my-3 bg-navy-900 px-3 py-1.5 text-center font-display text-sm font-extrabold tracking-[0.16em] text-white">
              {(e.print?.title || e.plural).toUpperCase()}
            </div>
            <table className="mb-3 w-full border-collapse text-[11px]">
              <tbody>
                <tr>
                  <td className="w-1/3 border border-ink-300 px-2 py-1">
                    <span className="text-ink-500">Doc No.</span>
                    <br />
                    <b>{label({ e, rec })}</b>
                  </td>
                  <td className="w-1/3 border border-ink-300 px-2 py-1">
                    <span className="text-ink-500">Date</span>
                    <br />
                    <b>{fmtDate(rec[e.dateField] || rec.createdAt)}</b>
                  </td>
                  <td className="w-1/3 border border-ink-300 px-2 py-1">
                    <span className="text-ink-500">Status</span>
                    <br />
                    <b>
                      {(statusKey && rec[statusKey]) ||
                        "No status on this form"}
                    </b>
                  </td>
                </tr>
              </tbody>
            </table>
            <PrintBlocks blocks={blocks} />
            <SignatureRow
              labels={e.print?.signatures || ["Prepared By", "Approved By"]}
            />
            <LetterFooter />
            <p className="mt-1 text-[9px] text-ink-400">
              Printed {fmtDateTime(new Date().toISOString())} by {user?.name} ·
              order {order.orderNo}
            </p>
          </article>
        );
      })}
    </div>
  );
}
