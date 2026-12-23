// FILE: src/Pages/modules/TnaBoard.jsx   all open TNA tasks across orders, colour-coded (late / due soon / done)
import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FiCheck, FiDownload } from "react-icons/fi";
import { useCollections } from "../../Components/hooks/useCollection";
import { useAuth } from "../../Components/hooks/useAuth";
import { useToast } from "../../Components/hooks/useToast";
import { can } from "../../Components/constants/permissions";
import { repo } from "../../Components/services/repo";
import { pushNotification } from "../../Components/services/notify";
import { daysBetween, fmtDate, todayIso } from "../../Components/utils/format";
import { exportXlsx } from "../../Components/utils/exporters";
import PageHeader from "../../Components/Shared/PageHeader";
import Loader from "../../Components/Shared/Loader";
import EmptyState from "../../Components/Shared/EmptyState";
import StatCard from "../../Components/Shared/StatCard";
import { ProgressBar } from "../../Components/Shared/Charts";

const RAG = {
  done: "bg-brand-100 text-brand-800",
  late: "bg-rose-100 text-rose-800",
  soon: "bg-accent-100 text-accent-800",
  ok: "bg-ink-100 text-ink-700",
};
export function taskState(t) {
  if (t.actualDate) return "done";
  if (!t.plannedDate) return "ok";
  const d = daysBetween(todayIso(), t.plannedDate);
  return d < 0 ? "late" : d <= 5 ? "soon" : "ok";
}

export default function TnaBoard() {
  const { module } = useParams();
  const { user } = useAuth();
  const { push } = useToast();
  const { data, loading } = useCollections(["tna", "orders", "buyers"]);
  const [owner, setOwner] = useState("");
  const [show, setShow] = useState("open");
  const rows = useMemo(
    () =>
      (data.tna || []).flatMap((t) =>
        (t.tasks || []).map((task, idx) => ({
          t,
          task,
          idx,
          order: (data.orders || []).find((o) => o.id === t.orderId),
          state: taskState(task),
        })),
      ),
    [data],
  );
  if (loading) return <Loader />;
  const view = rows
    .filter(
      (r) =>
        (!owner || r.task.owner === owner) &&
        (show === "all" ||
          (show === "late" ? r.state === "late" : r.state !== "done")),
    )
    .sort((a, b) =>
      (a.task.plannedDate || "").localeCompare(b.task.plannedDate || ""),
    );
  const late = rows.filter((r) => r.state === "late").length;
  const soon = rows.filter((r) => r.state === "soon").length;
  const done = rows.filter((r) => r.state === "done").length;
  const complete = async (r) => {
    const tasks = r.t.tasks.map((x, i) =>
      i === r.idx ? { ...x, actualDate: todayIso() } : x,
    );
    try {
      await repo.update("tna", r.t.id, { tasks }, user);
      push(`“${r.task.task}” marked done.`, "success");
      pushNotification({
        type: "success",
        title: "TNA task completed",
        message: `${r.task.task}   ${r.order?.orderNo || ""} (${r.order?.styleNo || ""})`,
        roles: ["admin", "us_office", "bd_office"],
        actorId: user.id,
      });
    } catch {
      push("Could not update the task.", "error");
    }
  };
  const exp = () =>
    exportXlsx(
      "tna-open-tasks",
      ["Order", "Style", "Task", "Owner", "Planned", "Actual", "State"],
      view.map((r) => [
        r.order?.orderNo,
        r.order?.styleNo,
        r.task.task,
        r.task.owner,
        r.task.plannedDate,
        r.task.actualDate,
        r.state,
      ]),
      "TNA",
    );
  return (
    <div className="page-enter">
      <PageHeader
        icon="FiCalendar"
        title="TNA Board"
        subtitle="Time & Action   what is late, what is due this week, what is done."
        actions={
          <>
            <button className="btn btn-outline" onClick={exp}>
              <FiDownload /> Excel
            </button>
            <Link className="btn btn-primary" to={`/app/${module}/tna/new`}>
              New TNA
            </Link>
          </>
        }
      />
      <div className="mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4 stagger">
        <StatCard
          label="TNA calendars"
          value={(data.tna || []).length}
          icon="FiCalendar"
          tone="navy"
        />
        <StatCard
          label="Delayed tasks"
          value={late}
          icon="FiAlertTriangle"
          tone="rose"
        />
        <StatCard
          label="Due within 5 days"
          value={soon}
          icon="FiClock"
          tone="accent"
        />
        <StatCard
          label="Completed"
          value={done}
          icon="FiCheckCircle"
          tone="brand"
        />
      </div>
      <div className="mb-5 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {(data.tna || []).map((t) => {
          const o = (data.orders || []).find((x) => x.id === t.orderId);
          return (
            <Link
              key={t.id}
              to={`/app/${module}/tna/${t.id}`}
              className="card card-hover p-4"
            >
              <p className="text-xs font-semibold text-accent-700">{t.tnaNo}</p>
              <p className="font-display font-bold">
                {o?.orderNo} · {t.styleNo}
              </p>
              <div className="mt-2">
                <ProgressBar
                  value={Number(t.progress) || 0}
                  label="Completed"
                  tone={Number(t.delayed) ? "rose" : "brand"}
                />
              </div>
              {Number(t.delayed) > 0 && (
                <p className="mt-1.5 text-xs font-semibold text-rose-600">
                  {t.delayed} delayed
                </p>
              )}
            </Link>
          );
        })}
      </div>
      <div className="card">
        <div className="no-print flex flex-wrap items-center gap-3 border-b border-ink-100 p-4">
          <label className="flex items-center gap-2 text-sm">
            Show{" "}
            <select
              className="input w-36 py-1.5"
              value={show}
              onChange={(e) => setShow(e.target.value)}
            >
              <option value="open">Open tasks</option>
              <option value="late">Delayed only</option>
              <option value="all">All tasks</option>
            </select>
          </label>
          <label className="flex items-center gap-2 text-sm">
            Owner{" "}
            <select
              className="input w-36 py-1.5"
              value={owner}
              onChange={(e) => setOwner(e.target.value)}
            >
              <option value="">All</option>
              {[
                "US Office",
                "BD Office",
                "Factory",
                "Sourcing",
                "QC",
                "Accounts",
                "Buyer",
              ].map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
        </div>
        {view.length === 0 ? (
          <EmptyState
            icon="FiCheckCircle"
            title="Nothing pending"
            text="All tasks in this view are complete."
          />
        ) : (
          <div className="table-scroll">
            <table className="w-full min-w-max border-collapse">
              <thead>
                <tr>
                  {[
                    "Order",
                    "Style",
                    "Task",
                    "Owner",
                    "Planned",
                    "Days",
                    "Actual",
                    "State",
                    "",
                  ].map((h) => (
                    <th key={h} className="th">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {view.map((r) => {
                  const dd = r.task.plannedDate
                    ? daysBetween(todayIso(), r.task.plannedDate)
                    : null;
                  return (
                    <tr
                      key={`${r.t.id}-${r.idx}`}
                      className="row-hover animate-fade-in"
                    >
                      <td className="td font-semibold text-brand-700">
                        <Link to={`/app/${module}/tna/${r.t.id}`}>
                          {r.order?.orderNo}
                        </Link>
                      </td>
                      <td className="td">{r.order?.styleNo}</td>
                      <td className="td min-w-64">{r.task.task}</td>
                      <td className="td">{r.task.owner}</td>
                      <td className="td">{fmtDate(r.task.plannedDate)}</td>
                      <td
                        className={`td font-semibold ${dd !== null && dd < 0 && !r.task.actualDate ? "text-rose-600" : ""}`}
                      >
                        {r.task.actualDate
                          ? ""
                          : dd === null
                            ? ""
                            : dd < 0
                              ? `${-dd}d late`
                              : `${dd}d left`}
                      </td>
                      <td className="td">{fmtDate(r.task.actualDate)}</td>
                      <td className="td">
                        <span className={`pill ${RAG[r.state]}`}>
                          {
                            {
                              done: "Done",
                              late: "Delayed",
                              soon: "Due soon",
                              ok: "On track",
                            }[r.state]
                          }
                        </span>
                      </td>
                      <td className="td text-right">
                        {!r.task.actualDate &&
                          can(user.role, "tna", "edit") && (
                            <button
                              className="btn btn-outline btn-sm"
                              onClick={() => complete(r)}
                            >
                              <FiCheck /> Done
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
    </div>
  );
}
