// FILE: src/Components/Shared/EntityList.jsx   schema-driven list: search · filters · sort · date range · export · print · actions
import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  FiPlus,
  FiEye,
  FiEdit2,
  FiTrash2,
  FiPrinter,
  FiDownload,
  FiChevronUp,
  FiChevronDown,
} from "react-icons/fi";
import { getEntity, allFields } from "../constants/schema";
import { OPTIONS } from "../constants/options";
import { useCollection, useCollections } from "../hooks/useCollection";
import { useAuth } from "../hooks/useAuth";
import { useToast } from "../hooks/useToast";
import { can } from "../constants/permissions";
import { repo } from "../services/repo";
import { exportCsv, exportXlsx } from "../utils/exporters";
import { resolveOptions } from "../utils/schemaUtils";
import { fmtDate } from "../utils/format";
import { refLabel } from "./FieldInput";
import { CellValue, formatValue } from "./valueRenderer";
import PageHeader from "./PageHeader";
import SearchInput from "./SearchInput";
import Pagination from "./Pagination";
import Loader from "./Loader";
import EmptyState from "./EmptyState";
import ConfirmDialog from "./ConfirmDialog";

export default function EntityList({
  entityKey,
  basePath,
  fixedFilter,
  embedded = false,
  title,
}) {
  const params = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { push } = useToast();
  const entity = getEntity(entityKey);
  const base = basePath || `/app/${params.module}/${entity.slug}`;
  const { records, loading } = useCollection(entityKey);
  const fields = useMemo(() => allFields(entity), [entity]);
  const cols = useMemo(
    () =>
      entity.listColumns.map(
        (k) =>
          fields.find((f) => f.key === k) || { key: k, label: k, type: "text" },
      ),
    [entity, fields],
  );
  const refKeys = useMemo(
    () =>
      Array.from(
        new Set([
          ...fields
            .filter(
              (f) =>
                f.type === "ref" &&
                (entity.listColumns.includes(f.key) ||
                  entity.filters.includes(f.key)),
            )
            .flatMap((f) => (f.refDynamic ? ["buyers", "suppliers"] : [f.ref])),
        ]),
      ),
    [fields, entity],
  );
  const { data: look } = useCollections(refKeys);
  const lookup = (k) => look[k] || [];

  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [per, setPer] = useState(10);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [filters, setFilters] = useState({});
  const [sort, setSort] = useState({ key: null, dir: "asc" });
  const [del, setDel] = useState(null);

  const text = (r) =>
    [
      ...entity.searchFields.map((k) => r[k]),
      ...cols.map((c) => formatValue(c, r[c.key], r, lookup)),
    ]
      .join(" ")
      .toLowerCase();
  const rows = useMemo(() => {
    let out = records.filter(
      (r) =>
        !fixedFilter ||
        Object.entries(fixedFilter).every(([k, v]) => r[k] === v),
    );
    if (q.trim())
      out = out.filter((r) => text(r).includes(q.trim().toLowerCase()));
    Object.entries(filters).forEach(([k, v]) => {
      if (v) out = out.filter((r) => String(r[k]) === v);
    });
    const df = entity.dateField;
    if (df && from) out = out.filter((r) => (r[df] || "") >= from);
    if (df && to) out = out.filter((r) => (r[df] || "") <= to);
    if (sort.key)
      out = [...out].sort((a, b) => {
        const A = formatValue(
          fields.find((f) => f.key === sort.key) || {},
          a[sort.key],
          a,
          lookup,
        );
        const B = formatValue(
          fields.find((f) => f.key === sort.key) || {},
          b[sort.key],
          b,
          lookup,
        );
        const n = Number(a[sort.key]) - Number(b[sort.key]);
        const c =
          Number.isFinite(n) && a[sort.key] !== ""
            ? n
            : String(A).localeCompare(String(B));
        return sort.dir === "asc" ? c : -c;
      });
    else
      out = [...out].sort((a, b) =>
        (b.createdAt || "").localeCompare(a.createdAt || ""),
      );
    return out;
  }, [records, q, filters, from, to, sort, look, fixedFilter]); // eslint-disable-line

  const pages = Math.max(1, Math.ceil(rows.length / per));
  const cur = Math.min(page, pages);
  const slice = rows.slice((cur - 1) * per, cur * per);
  const filterDefs = entity.filters
    .map((k) => fields.find((f) => f.key === k))
    .filter(Boolean);

  const exportRows = () => ({
    headers: cols.map((c) => c.label),
    rows: rows.map((r) => cols.map((c) => formatValue(c, r[c.key], r, lookup))),
  });
  const doDelete = async () => {
    try {
      await repo.remove(entityKey, del.id, user);
      push(`${entity.label} deleted.`, "success");
    } catch {
      push("Could not delete.", "error");
    }
    setDel(null);
  };
  const canC = can(user?.role, entityKey, "create");
  const canE = can(user?.role, entityKey, "edit");
  const canD = can(user?.role, entityKey, "delete");
  const canP = can(user?.role, entityKey, "print");

  if (!can(user?.role, entityKey, "view"))
    return (
      <p className="card p-6 text-sm text-rose-600">
        You do not have permission to view {entity.plural}.
      </p>
    );
  return (
    <div className={embedded ? "" : "page-enter"}>
      {!embedded && (
        <PageHeader
          icon={entity.icon}
          title={title || entity.plural}
          subtitle={`${rows.length} record(s)`}
          actions={
            <>
              <button
                className="btn btn-outline"
                onClick={() => {
                  const { headers, rows: rr } = exportRows();
                  exportCsv(entity.slug, headers, rr);
                }}
              >
                <FiDownload /> CSV
              </button>
              <button
                className="btn btn-outline"
                onClick={() => {
                  const { headers, rows: rr } = exportRows();
                  exportXlsx(entity.slug, headers, rr, entity.plural);
                }}
              >
                <FiDownload /> Excel
              </button>
              <button
                className="btn btn-outline"
                onClick={() => window.print()}
              >
                <FiPrinter /> Print list
              </button>
              {canC && (
                <Link to={`${base}/new`} className="btn btn-primary">
                  <FiPlus /> New {entity.label}
                </Link>
              )}
            </>
          }
        />
      )}

      <div className="card">
        <div className="no-print flex flex-wrap items-end gap-3 border-b border-ink-100 p-4">
          <SearchInput
            className="w-full sm:w-64"
            value={q}
            onChange={(v) => {
              setQ(v);
              setPage(1);
            }}
          />
          {filterDefs.map((f) => {
            const refKey =
              f.type === "ref" ? (f.refDynamic ? "buyers" : f.ref) : null;
            const opts =
              f.type === "select"
                ? resolveOptions(f.options, OPTIONS)
                : f.type === "ref"
                  ? lookup(refKey).map((r) => ({
                      value: r.id,
                      label: refLabel(refKey, r),
                    }))
                  : [];
            return (
              <label key={f.key} className="flex flex-col gap-1">
                <span className="label !mb-0">{f.label}</span>
                <select
                  className="input w-40 py-1.5"
                  value={filters[f.key] || ""}
                  onChange={(e) => {
                    setFilters((s) => ({ ...s, [f.key]: e.target.value }));
                    setPage(1);
                  }}
                >
                  <option value="">All</option>
                  {opts.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </label>
            );
          })}
          {entity.dateField && (
            <>
              <label className="flex flex-col gap-1">
                <span className="label !mb-0">From</span>
                <input
                  type="date"
                  className="input py-1.5"
                  value={from}
                  onChange={(e) => {
                    setFrom(e.target.value);
                    setPage(1);
                  }}
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="label !mb-0">To</span>
                <input
                  type="date"
                  className="input py-1.5"
                  value={to}
                  onChange={(e) => {
                    setTo(e.target.value);
                    setPage(1);
                  }}
                />
              </label>
            </>
          )}
          <label className="ml-auto flex flex-col gap-1">
            <span className="label !mb-0">Per page</span>
            <select
              className="input w-24 py-1.5"
              value={per}
              onChange={(e) => {
                setPer(Number(e.target.value));
                setPage(1);
              }}
            >
              {[10, 25, 50, 100].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
          {(q || from || to || Object.values(filters).some(Boolean)) && (
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => {
                setQ("");
                setFrom("");
                setTo("");
                setFilters({});
              }}
            >
              Clear
            </button>
          )}
        </div>
        {loading ? (
          <Loader />
        ) : rows.length === 0 ? (
          <EmptyState
            icon={entity.icon}
            title={`No ${entity.plural.toLowerCase()} found`}
            text="Adjust the filters, or create the first record."
            action={
              canC && (
                <Link to={`${base}/new`} className="btn btn-primary">
                  <FiPlus /> New {entity.label}
                </Link>
              )
            }
          />
        ) : (
          <div className="table-scroll">
            <table className="w-full min-w-max border-collapse">
              <thead>
                <tr>
                  <th className="th w-12">SL</th>
                  {cols.map((c) => (
                    <th
                      key={c.key}
                      className="th cursor-pointer select-none transition-colors hover:text-brand-700"
                      onClick={() =>
                        setSort((s) => ({
                          key: c.key,
                          dir:
                            s.key === c.key && s.dir === "asc" ? "desc" : "asc",
                        }))
                      }
                    >
                      <span className="inline-flex items-center gap-1">
                        {c.label}
                        {sort.key === c.key &&
                          (sort.dir === "asc" ? (
                            <FiChevronUp size={12} />
                          ) : (
                            <FiChevronDown size={12} />
                          ))}
                      </span>
                    </th>
                  ))}
                  <th className="th no-print w-28 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {slice.map((r, i) => (
                  <tr
                    key={r.id}
                    className="row-hover animate-fade-in cursor-pointer"
                    onClick={() => navigate(`${base}/${r.id}`)}
                  >
                    <td className="td text-xs text-ink-400">
                      {(cur - 1) * per + i + 1}
                    </td>
                    {cols.map((c, ci) => (
                      <td
                        key={c.key}
                        className={`td ${ci === 0 ? "font-semibold text-brand-700" : ""}`}
                      >
                        <CellValue
                          field={c}
                          value={r[c.key]}
                          rec={r}
                          lookup={lookup}
                          statusKey={entity.statusField}
                        />
                      </td>
                    ))}
                    <td
                      className="td no-print text-right"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Link
                        className="btn-icon"
                        to={`${base}/${r.id}`}
                        title="View"
                      >
                        <FiEye size={15} />
                      </Link>
                      {canE && (
                        <Link
                          className="btn-icon"
                          to={`${base}/${r.id}/edit`}
                          title="Edit"
                        >
                          <FiEdit2 size={15} />
                        </Link>
                      )}
                      {canP && (
                        <Link
                          className="btn-icon"
                          to={`/print/${entity.slug}/${r.id}`}
                          title="Print"
                          target="_blank"
                        >
                          <FiPrinter size={15} />
                        </Link>
                      )}
                      {canD && (
                        <button
                          className="btn-icon hover:text-rose-600"
                          title="Delete"
                          onClick={() => setDel(r)}
                        >
                          <FiTrash2 size={15} />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div className="px-4">
          <Pagination
            page={cur}
            pages={pages}
            total={rows.length}
            perPage={per}
            onPage={setPage}
          />
        </div>
      </div>
      <ConfirmDialog
        open={!!del}
        title={`Delete ${entity.label}?`}
        message={`“${del ? (entity.display ? entity.display(del) : del.id) : ""}” will be removed permanently. This is logged in the activity log.`}
        confirmLabel="Delete"
        onConfirm={doDelete}
        onCancel={() => setDel(null)}
      />
      <p className="print-only mt-3 text-[10px] text-ink-500">
        {entity.plural} · {rows.length} record(s) · filtered{" "}
        {fmtDate(new Date().toISOString())}
      </p>
    </div>
  );
}
