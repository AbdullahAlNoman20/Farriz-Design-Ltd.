// FILE: src/Components/Shared/EntityDetail.jsx   record view (document view · linked order · change log) with status quick-change
import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  FiEdit2,
  FiPrinter,
  FiTrash2,
  FiCopy,
  FiArrowLeft,
  FiGitBranch,
  FiLink,
  FiChevronDown,
} from "react-icons/fi";
import { getEntity, allFields } from "../constants/schema";
import { OPTIONS } from "../constants/options";
import { useCollection, useCollections } from "../hooks/useCollection";
import { useCompany } from "../hooks/useCompany";
import { useAuth } from "../hooks/useAuth";
import { useToast } from "../hooks/useToast";
import { can } from "../constants/permissions";
import { repo } from "../services/repo";
import { resolveOptions } from "../utils/schemaUtils";
import { fmtDateTime } from "../utils/format";
import { overridesFromOrder } from "../services/sync";
import { buildBlocks } from "./printBuilders";
import { PrintBlocks } from "./PrintDocument";
import { refLabel } from "./FieldInput";
import ChangeLog from "./ChangeLog";
import ConfirmDialog from "./ConfirmDialog";
import Badge from "./Badge";
import Loader from "./Loader";
import Tabs from "./Tabs";
import PageHeader from "./PageHeader";

export default function EntityDetail({ entityKey, basePath }) {
  const params = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { push } = useToast();
  const company = useCompany();
  const entity = getEntity(entityKey);
  const id = params.id;
  const base = basePath || `/app/${params.module}/${entity.slug}`;
  const { byId, loading } = useCollection(entityKey);
  const refKeys = useMemo(
    () =>
      Array.from(
        new Set([
          ...allFields(entity)
            .filter((f) => f.type === "ref")
            .flatMap((f) => (f.refDynamic ? ["buyers", "suppliers"] : [f.ref])),
          ...(entity.grids || []).flatMap((g) =>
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
  const { data: look } = useCollections(refKeys);
  const [tab, setTab] = useState("doc");
  const [del, setDel] = useState(false);
  const [menu, setMenu] = useState(false);
  const rec = byId[id];
  if (loading) return <Loader />;
  if (!rec)
    return (
      <div className="card p-8 text-center text-sm text-ink-500">
        This record no longer exists.{" "}
        <button
          className="btn btn-outline btn-sm ml-2"
          onClick={() => navigate(base)}
        >
          Back to list
        </button>
      </div>
    );
  if (!can(user?.role, entityKey, "view"))
    return (
      <p className="card p-6 text-sm text-rose-600">
        You do not have permission to view this record.
      </p>
    );

  const lookup = (k) => look[k] || [];
  const blocks = buildBlocks(entity, rec, { lookup, company }, "");
  const order = lookup("orders").find((o) => o.id === rec.orderId);
  const overrides = order ? overridesFromOrder(entity, rec, order) : [];
  const statusField =
    entity.statusField &&
    allFields(entity).find((f) => f.key === entity.statusField);
  const statusOpts =
    statusField?.type === "select"
      ? resolveOptions(statusField.options, OPTIONS)
      : [];
  const title = entity.display ? entity.display(rec) : rec.name || rec.id;
  const canE = can(user?.role, entityKey, "edit");
  const canD = can(user?.role, entityKey, "delete");
  const canP = can(user?.role, entityKey, "print");
  const canC = can(user?.role, entityKey, "create");

  const setStatus = async (v) => {
    try {
      const r = await repo.update(
        entityKey,
        id,
        { [entity.statusField]: v },
        user,
      );
      push(
        r.changes.length ? `${statusField.label} set to “${v}”.` : "No change.",
        "success",
      );
    } catch {
      push("Could not update status.", "error");
    }
  };
  const duplicate = async () => {
    const copy = { ...rec };
    [
      "id",
      "createdAt",
      "updatedAt",
      "createdBy",
      "createdByName",
      "updatedBy",
      "updatedByName",
    ].forEach((k) => delete copy[k]);
    if (entity.autoNo) copy[entity.autoNo.field] = "";
    if (entity.statusField && statusOpts[0])
      copy[entity.statusField] = statusOpts[0].value;
    const saved = await repo.create(entityKey, copy, user);
    push(`${entity.label} duplicated.`, "success");
    navigate(`${base}/${saved.id}`);
  };
  const remove = async () => {
    await repo.remove(entityKey, id, user);
    push(`${entity.label} deleted.`, "success");
    navigate(base);
  };

  return (
    <div className="page-enter">
      <PageHeader
        icon={entity.icon}
        title={title}
        subtitle={`${entity.label} · created ${fmtDateTime(rec.createdAt)}${rec.createdByName ? " by " + rec.createdByName : ""}${rec.updatedByName ? ` · last edited by ${rec.updatedByName}` : ""}`}
        actions={
          <>
            <button className="btn btn-outline" onClick={() => navigate(base)}>
              <FiArrowLeft /> List
            </button>
            {entity.hub && (
              <Link
                to={`/app/${params.module}/order-centre/${id}`}
                className="btn btn-accent"
              >
                <FiGitBranch /> All documents
              </Link>
            )}
            {canE && (
              <Link to={`${base}/${id}/edit`} className="btn btn-primary">
                <FiEdit2 /> Edit
              </Link>
            )}
            {canP &&
              (entity.printVariants ? (
                <div className="relative">
                  <button
                    className="btn btn-navy"
                    onClick={() => setMenu((m) => !m)}
                  >
                    <FiPrinter /> Print <FiChevronDown />
                  </button>
                  {menu && (
                    <div
                      className="absolute right-0 z-20 mt-1 w-52 animate-scale-in rounded-xl border border-ink-100 bg-white p-1"
                      onMouseLeave={() => setMenu(false)}
                    >
                      <Link
                        to={`/print/${entity.slug}/${id}`}
                        target="_blank"
                        className="block rounded-lg px-3 py-2 text-sm hover:bg-ink-50"
                      >
                        {entity.label} (standard)
                      </Link>
                      {entity.printVariants.map((v) => (
                        <Link
                          key={v.key}
                          to={`/print/${entity.slug}/${id}?variant=${v.key}`}
                          target="_blank"
                          className="block rounded-lg px-3 py-2 text-sm hover:bg-ink-50"
                        >
                          {v.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  to={`/print/${entity.slug}/${id}`}
                  target="_blank"
                  className="btn btn-navy"
                >
                  <FiPrinter /> Print
                </Link>
              ))}
            {canC && (
              <button className="btn btn-outline" onClick={duplicate}>
                <FiCopy /> Duplicate
              </button>
            )}
            {canD && (
              <button
                className="btn btn-outline text-rose-600 hover:border-rose-400"
                onClick={() => setDel(true)}
              >
                <FiTrash2 /> Delete
              </button>
            )}
          </>
        }
      />

      <div className="mb-4 flex flex-wrap items-center gap-3">
        {statusField && (
          <div className="flex items-center gap-2 rounded-xl border border-ink-100 bg-white px-3 py-2">
            <span className="label !mb-0">{statusField.label}</span>
            <Badge value={rec[entity.statusField]} />
            {canE && statusOpts.length > 0 && (
              <select
                className="input w-40 py-1"
                value={rec[entity.statusField] || ""}
                onChange={(e) => setStatus(e.target.value)}
              >
                {statusOpts.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            )}
          </div>
        )}
        {order && (
          <Link
            to={`/go/orders/${order.id}`}
            className="flex items-center gap-2 rounded-xl border border-teal-200 bg-teal-50 px-3 py-2 text-sm font-semibold text-teal-800 transition-colors hover:bg-teal-100"
          >
            <FiLink /> {refLabel("orders", order)}
          </Link>
        )}
        {overrides.length > 0 && (
          <span className="pill pill-warning">
            {overrides.length} field(s) differ from the order
          </span>
        )}
      </div>

      <Tabs
        active={tab}
        onChange={setTab}
        tabs={[
          { key: "doc", label: "Document view" },
          { key: "log", label: "Change log" },
        ]}
      />
      <div className="card mt-4 p-5">
        {tab === "doc" ? (
          <div className="animate-fade-in">
            <PrintBlocks blocks={blocks} />
          </div>
        ) : (
          <ChangeLog entityKey={entityKey} recordId={id} />
        )}
      </div>
      <ConfirmDialog
        open={del}
        title={`Delete ${entity.label}?`}
        message="This record will be removed permanently and the deletion is logged."
        confirmLabel="Delete"
        onConfirm={remove}
        onCancel={() => setDel(false)}
      />
    </div>
  );
}
