// FILE: src/Pages/modules/AdminPages.jsx   Notifications · Activity log · Roles & Permissions · Settings
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiCheck,
  FiTrash2,
  FiDownload,
  FiUpload,
  FiRefreshCw,
  FiPlay,
  FiSave,
} from "react-icons/fi";
import { ENTITIES } from "../../Components/constants/schema";
import {
  ACTIONS,
  ACTION_LABELS,
  defaultPermissions,
} from "../../Components/constants/permissions";
import { ROLE_LABELS, ROLES } from "../../Components/constants/roles";
import { APP, COMPANY_SEED } from "../../Components/constants/appConfig";
import { useNotifications } from "../../Components/hooks/useNotifications";
import { useAuth } from "../../Components/hooks/useAuth";
import { useToast } from "../../Components/hooks/useToast";
import { useCollection } from "../../Components/hooks/useCollection";
import { useCompany } from "../../Components/hooks/useCompany";
import { dataStore, SEED_VERSION } from "../../Components/services/dataStore";
import { readLogs, logActivity } from "../../Components/services/activityLog";
import {
  loadRoles,
  saveRoles,
} from "../../Components/services/permissionsBoot";
import { repo } from "../../Components/services/repo";
import { bus } from "../../Components/services/bus";
import { pushNotification } from "../../Components/services/notify";
import { playNotificationSound } from "../../Components/utils/notificationSound";
import { getPrefs, setPrefs } from "../../Components/utils/notificationPrefs";
import { downloadBlob } from "../../Components/utils/exporters";
import { imageToDataUrl } from "../../Components/utils/files";
import { fmtDateTime } from "../../Components/utils/format";
import PageHeader from "../../Components/Shared/PageHeader";
import Tabs from "../../Components/Shared/Tabs";
import Badge from "../../Components/Shared/Badge";
import EmptyState from "../../Components/Shared/EmptyState";
import FormField from "../../Components/Shared/FormField";
import ConfirmDialog from "../../Components/Shared/ConfirmDialog";
import Loader from "../../Components/Shared/Loader";
import SearchInput from "../../Components/Shared/SearchInput";

/* ───────── Notifications ───────── */
export function NotificationsPage() {
  const { items, markRead, markAllRead, clearAll, unread } = useNotifications();
  const { user } = useAuth();
  const [type, setType] = useState("");
  const [only, setOnly] = useState(false);
  const [open, setOpen] = useState(null);
  const [confirm, setConfirm] = useState(false);
  const view = items.filter(
    (n) =>
      (!type || n.type === type) &&
      (!only || !(n.readBy || []).includes(user.id)),
  );
  return (
    <div className="page-enter">
      <PageHeader
        icon="FiBell"
        title="Notifications"
        subtitle={`${unread} unread · ${items.length} total`}
        actions={
          <>
            <button className="btn btn-outline" onClick={markAllRead}>
              <FiCheck /> Mark all read
            </button>
            <button
              className="btn btn-outline text-rose-600"
              onClick={() => setConfirm(true)}
            >
              <FiTrash2 /> Clear all
            </button>
          </>
        }
      />
      <div className="card">
        <div className="flex flex-wrap items-center gap-3 border-b border-ink-100 p-4">
          <select
            className="input w-44 py-1.5"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="">All types</option>
            {["info", "success", "warning", "change", "error"].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={only}
              onChange={(e) => setOnly(e.target.checked)}
            />{" "}
            Unread only
          </label>
        </div>
        {view.length === 0 ? (
          <EmptyState icon="FiBell" title="No notifications" />
        ) : (
          <ul className="divide-y divide-ink-50">
            {view.map((n) => {
              const isNew = !(n.readBy || []).includes(user.id);
              return (
                <li key={n.id} className="animate-fade-in">
                  <div
                    className={`flex items-start gap-3 px-4 py-3 ${isNew ? "bg-brand-50/40" : ""}`}
                  >
                    <Badge
                      value={n.type}
                      tone={
                        {
                          success: "success",
                          warning: "warning",
                          error: "danger",
                          change: "info",
                          info: "neutral",
                        }[n.type]
                      }
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-ink-900">
                        {n.title}
                      </p>
                      <p className="text-sm text-ink-600">{n.message}</p>
                      {n.changes?.length > 0 && (
                        <button
                          className="mt-1 text-xs font-semibold text-brand-700 hover:underline"
                          onClick={() => setOpen(open === n.id ? null : n.id)}
                        >
                          {open === n.id ? "Hide" : "Show"} {n.changes.length}{" "}
                          change(s) was → now
                        </button>
                      )}
                      {open === n.id && (
                        <table className="mt-2 w-full max-w-xl animate-fade-in border-collapse text-xs">
                          <thead>
                            <tr>
                              <th className="th">Field</th>
                              <th className="th">Was</th>
                              <th className="th">Now</th>
                            </tr>
                          </thead>
                          <tbody>
                            {n.changes.map((c, i) => (
                              <tr key={i}>
                                <td className="td font-semibold">{c.label}</td>
                                <td className="td text-rose-700 line-through">
                                  {c.from}
                                </td>
                                <td className="td font-semibold text-brand-700">
                                  {c.to}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      )}
                      <p className="mt-1 text-[11px] text-ink-400">
                        {fmtDateTime(n.createdAt)}
                      </p>
                    </div>
                    <div className="flex shrink-0 gap-1">
                      {n.link && (
                        <Link
                          to={n.link}
                          className="btn btn-outline btn-sm"
                          onClick={() => markRead(n.id)}
                        >
                          Open
                        </Link>
                      )}
                      {isNew && (
                        <button
                          className="btn btn-ghost btn-sm"
                          onClick={() => markRead(n.id)}
                        >
                          Read
                        </button>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
      <ConfirmDialog
        open={confirm}
        title="Clear all notifications?"
        message="This removes the notifications from your list."
        confirmLabel="Clear"
        onConfirm={() => {
          clearAll();
          setConfirm(false);
        }}
        onCancel={() => setConfirm(false)}
      />
    </div>
  );
}

/* ───────── Activity log ───────── */
export function ActivityLogPage() {
  const [logs, setLogs] = useState([]);
  const [q, setQ] = useState("");
  const [ent, setEnt] = useState("");
  const [act, setAct] = useState("");
  const [open, setOpen] = useState(null);
  useEffect(() => {
    const load = async () => {
      await dataStore.load("activityLogs", "activityLogs.json");
      setLogs(readLogs());
    };
    load();
    return bus.on("data", load);
  }, []);
  const view = logs.filter(
    (l) =>
      (!ent || l.entity === ent) &&
      (!act || l.action === act) &&
      (!q ||
        `${l.userName} ${l.recordLabel} ${l.entity}`
          .toLowerCase()
          .includes(q.toLowerCase())),
  );
  return (
    <div className="page-enter">
      <PageHeader
        icon="FiActivity"
        title="Activity & Change Log"
        subtitle="Who created, changed or deleted each record, with the old and new value of every changed field."
      />
      <div className="card">
        <div className="flex flex-wrap gap-3 border-b border-ink-100 p-4">
          <SearchInput
            className="w-64"
            value={q}
            onChange={setQ}
            placeholder="Search user, record…"
          />
          <select
            className="input w-48 py-1.5"
            value={ent}
            onChange={(e) => setEnt(e.target.value)}
          >
            <option value="">All forms</option>
            {ENTITIES.map((e) => (
              <option key={e.key} value={e.key}>
                {e.plural}
              </option>
            ))}
          </select>
          <select
            className="input w-40 py-1.5"
            value={act}
            onChange={(e) => setAct(e.target.value)}
          >
            <option value="">All actions</option>
            {["created", "updated", "deleted", "synchronised"].map((a) => (
              <option key={a}>{a}</option>
            ))}
          </select>
        </div>
        {view.length === 0 ? (
          <EmptyState icon="FiActivity" title="No activity" />
        ) : (
          <div className="table-scroll">
            <table className="w-full min-w-max border-collapse">
              <thead>
                <tr>
                  {["When", "User", "Action", "Form", "Record", "Changes"].map(
                    (h) => (
                      <th key={h} className="th">
                        {h}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {view.slice(0, 300).map((l) => (
                  <>
                    <tr key={l.id} className="row-hover">
                      <td className="td">{fmtDateTime(l.at)}</td>
                      <td className="td font-semibold">{l.userName}</td>
                      <td className="td">
                        <Badge
                          value={l.action}
                          tone={
                            {
                              created: "success",
                              updated: "info",
                              deleted: "danger",
                              synchronised: "warning",
                            }[l.action]
                          }
                        />
                      </td>
                      <td className="td">
                        {ENTITIES.find((e) => e.key === l.entity)?.label ||
                          l.entity}
                      </td>
                      <td className="td">{l.recordLabel}</td>
                      <td className="td">
                        {l.changes?.length ? (
                          <button
                            className="text-xs font-semibold text-brand-700 hover:underline"
                            onClick={() => setOpen(open === l.id ? null : l.id)}
                          >
                            {l.changes.length} field(s)
                          </button>
                        ) : (
                          <span className="text-ink-300"> </span>
                        )}
                      </td>
                    </tr>
                    {open === l.id && (
                      <tr key={l.id + "d"}>
                        <td colSpan={6} className="bg-ink-50 px-6 py-3">
                          <table className="w-full max-w-2xl border-collapse text-xs">
                            <thead>
                              <tr>
                                <th className="th">Field</th>
                                <th className="th">Was</th>
                                <th className="th">Now</th>
                              </tr>
                            </thead>
                            <tbody>
                              {l.changes.map((c, i) => (
                                <tr key={i}>
                                  <td className="td font-semibold">
                                    {c.label}
                                  </td>
                                  <td className="td text-rose-700 line-through">
                                    {c.from}
                                  </td>
                                  <td className="td font-semibold text-brand-700">
                                    {c.to}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </td>
                      </tr>
                    )}
                  </>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

/* ───────── Roles & permissions ───────── */
export function RolesPage() {
  const { user } = useAuth();
  const { push } = useToast();
  const { records: users } = useCollection("users");
  const [roles, setRoles] = useState(null);
  const [role, setRole] = useState(ROLES.US_OFFICE);
  const [assign, setAssign] = useState({ userId: "", role: "" });
  useEffect(() => {
    loadRoles().then(setRoles);
  }, []);
  if (!roles) return <Loader />;
  const cur = roles.find((r) => r.id === role);
  const perms = cur?.permissions || defaultPermissions(role);
  const locked = role === ROLES.ADMIN;
  const toggle = (ek, a) =>
    setRoles((rs) =>
      rs.map((r) => {
        if (r.id !== role) return r;
        const p = { ...r.permissions };
        const s = new Set(p[ek] || []);
        s.has(a) ? s.delete(a) : s.add(a);
        if (a !== "view" && s.has(a)) s.add("view");
        if (a === "view" && !s.has("view")) s.clear();
        p[ek] = Array.from(s);
        return { ...r, permissions: p };
      }),
    );
  const save = () => {
    saveRoles(roles);
    logActivity({
      user,
      action: "updated",
      entity: "roles",
      recordId: role,
      recordLabel: ROLE_LABELS[role],
      note: "Permission matrix changed",
    });
    pushNotification({
      type: "warning",
      title: "Permissions updated",
      message: `${ROLE_LABELS[role]} permissions were changed by ${user.name}.`,
      roles: ["admin", role],
      actorId: user.id,
    });
    push("Permissions saved.", "success");
  };
  const reset = () => {
    setRoles((rs) =>
      rs.map((r) =>
        r.id === role ? { ...r, permissions: defaultPermissions(role) } : r,
      ),
    );
    push("Defaults restored   press Save to keep them.", "info");
  };
  const doAssign = async () => {
    if (!assign.userId || !assign.role)
      return push("Select a user and a role.", "warning");
    await repo.update("users", assign.userId, { role: assign.role }, user);
    push("Role assigned.", "success");
    setAssign({ userId: "", role: "" });
  };
  const groups = [
    ["us", "US Office"],
    ["bd", "BD Office"],
    ["factory", "Factory"],
    ["accounts", "Accounts"],
    ["hr", "HR"],
    ["masters", "Masters"],
    ["admin", "Admin"],
  ];
  return (
    <div className="page-enter">
      <PageHeader
        icon="FiLock"
        title="Roles & Permissions"
        subtitle="Decide who can view, create, edit, delete, print and approve every form."
        actions={
          !locked && (
            <>
              <button className="btn btn-outline" onClick={reset}>
                <FiRefreshCw /> Defaults
              </button>
              <button className="btn btn-primary" onClick={save}>
                <FiSave /> Save
              </button>
            </>
          )
        }
      />
      <div className="mb-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3 stagger">
        {Object.values(ROLES).map((r) => (
          <button
            key={r}
            onClick={() => setRole(r)}
            className={`card card-hover p-4 text-left ${role === r ? "!border-brand-500 bg-brand-50/50" : ""}`}
          >
            <p className="font-display text-sm font-extrabold">
              {ROLE_LABELS[r]}
            </p>
            <p className="text-xs text-ink-500">
              {users.filter((u) => u.role === r).length} user(s)
            </p>
          </button>
        ))}
      </div>
      <div className="card mb-5 p-4">
        <h3 className="mb-3 font-display text-sm font-extrabold">
          Assign role to user
        </h3>
        <div className="flex flex-wrap items-end gap-3">
          <FormField label="User">
            <select
              className="input w-64"
              value={assign.userId}
              onChange={(e) =>
                setAssign((a) => ({ ...a, userId: e.target.value }))
              }
            >
              <option value="">-Select User-</option>
              {users.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name} ({ROLE_LABELS[u.role]})
                </option>
              ))}
            </select>
          </FormField>
          <FormField label="Role">
            <select
              className="input w-64"
              value={assign.role}
              onChange={(e) =>
                setAssign((a) => ({ ...a, role: e.target.value }))
              }
            >
              <option value="">-Select Role-</option>
              {Object.values(ROLES).map((r) => (
                <option key={r} value={r}>
                  {ROLE_LABELS[r]}
                </option>
              ))}
            </select>
          </FormField>
          <button className="btn btn-primary" onClick={doAssign}>
            Assign
          </button>
        </div>
      </div>
      <div className="card">
        <div className="border-b border-ink-100 px-4 py-3">
          <h3 className="font-display text-sm font-extrabold">
            {ROLE_LABELS[role]} permission matrix{" "}
            {locked && (
              <span className="pill pill-warning ml-2">
                locked: full access
              </span>
            )}
          </h3>
        </div>
        <div className="table-scroll max-h-[60vh]">
          <table className="w-full min-w-max border-collapse">
            <thead className="sticky top-0 z-10">
              <tr>
                <th className="th">Form</th>
                {ACTIONS.map((a) => (
                  <th key={a} className="th text-center">
                    {ACTION_LABELS[a]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {groups.map(([mk, title]) => {
                const list = ENTITIES.filter((e) => e.module === mk);
                return [
                  <tr key={mk}>
                    <td
                      colSpan={ACTIONS.length + 1}
                      className="bg-accent-50 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-accent-800"
                    >
                      {title}
                    </td>
                  </tr>,
                  ...list.map((e) => (
                    <tr key={e.key} className="row-hover">
                      <td className="td font-medium">{e.plural}</td>
                      {ACTIONS.map((a) => (
                        <td key={a} className="td text-center">
                          <input
                            type="checkbox"
                            className="h-4 w-4 cursor-pointer accent-brand-600"
                            disabled={locked}
                            checked={locked || (perms[e.key] || []).includes(a)}
                            onChange={() => toggle(e.key, a)}
                          />
                        </td>
                      ))}
                    </tr>
                  )),
                ];
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ───────── Settings ───────── */
export function SettingsPage() {
  const { user } = useAuth();
  const { push } = useToast();
  const company = useCompany();
  const [tab, setTab] = useState("company");
  const [form, setForm] = useState(company);
  const [prefs, setP] = useState(getPrefs());
  const [confirm, setConfirm] = useState(false);
  useEffect(() => setForm(company), [company]);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const REQUIRED_COMPANY = [
    ["name", "Company Name"],
    ["shortName", "Short Name"],
    ["tagline", "Tagline"],
    ["email", "Company Email"],
    ["phone", "Phone (BD)"],
    ["usPhone", "Phone (US)"],
    ["website", "Website"],
    ["usOffice", "US Office address"],
    ["bdOffice", "Bangladesh Office address"],
    ["letterheadNote", "Footer note"],
  ];
  const saveCompany = async () => {
    const empty = REQUIRED_COMPANY.filter(
      ([k]) => !String(form[k] || "").trim(),
    ).map(([, l]) => l);
    if (empty.length) return push(`Fill in: ${empty.join(", ")}.`, "warning");
    dataStore.insert("company", { ...form, id: "company" });
    bus.emit("data", { key: "company" });
    logActivity({
      user,
      action: "updated",
      entity: "company",
      recordId: "company",
      recordLabel: form.name,
    });
    push(
      "Company profile saved   the letterhead of every document is updated.",
      "success",
    );
  };
  const updPref = (patch) => setP(setPrefs(patch));
  const exportAll = () =>
    downloadBlob(
      new Blob([JSON.stringify(dataStore.exportAll(), null, 2)], {
        type: "application/json",
      }),
      `farriz-erp-backup-${new Date().toISOString().slice(0, 10)}.json`,
    );
  const importAll = (file) => {
    const r = new FileReader();
    r.onload = () => {
      try {
        dataStore.importAll(JSON.parse(r.result));
        push("Backup imported   reloading…", "success");
        setTimeout(() => window.location.reload(), 700);
      } catch {
        push("Invalid backup file.", "error");
      }
    };
    r.readAsText(file);
  };
  const field = (k, label, o = {}) => (
    <FormField label={label} htmlFor={`c-${k}`}>
      {o.area ? (
        <textarea
          id={`c-${k}`}
          rows={2}
          className="input"
          value={form[k] || ""}
          onChange={(e) => set(k, e.target.value)}
        />
      ) : (
        <input
          id={`c-${k}`}
          className="input"
          value={form[k] || ""}
          onChange={(e) => set(k, e.target.value)}
        />
      )}
    </FormField>
  );
  return (
    <div className="page-enter">
      <PageHeader
        icon="FiSettings"
        title="Settings"
        subtitle="Company letterhead, notifications, data tools and system information."
      />
      <Tabs
        active={tab}
        onChange={setTab}
        tabs={[
          { key: "company", label: "Company Settings" },
          { key: "notify", label: "Notifications & Sound" },
          { key: "data", label: "Data & Backup" },
          { key: "system", label: "System" },
        ]}
      />
      <div className="card mt-4 p-5">
        {tab === "company" && (
          <div className="animate-fade-in">
            <div className="grid gap-4 md:grid-cols-2">
              {field("name", "Company Name")}
              {field("shortName", "Short Name")}
              {field("tagline", "Tagline")}
              {field("email", "Company Email")}
              {field("phone", "Phone (BD)")}
              {field("usPhone", "Phone (US)")}
              {field("website", "Website")}
              {field("bin", "BIN / Registration")}
              {field("tin", "TIN")}
              {field("usOffice", "US Office address", { area: true })}
              {field("bdOffice", "Bangladesh Office address", { area: true })}
              {field("letterheadNote", "Footer note on every printout", {
                area: true,
              })}
            </div>
            <div className="mt-4 flex items-center gap-4">
              <img
                src={form.logo || COMPANY_SEED.logo}
                alt=""
                className="h-16 w-auto rounded border border-ink-100 bg-white p-1"
              />
              <label className="btn btn-outline cursor-pointer">
                <FiUpload /> Change logo
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={async (e) => {
                    const f = e.target.files?.[0];
                    if (f) set("logo", await imageToDataUrl(f, 500));
                  }}
                />
              </label>
              <button className="btn btn-primary ml-auto" onClick={saveCompany}>
                <FiSave /> Save
              </button>
            </div>
          </div>
        )}
        {tab === "notify" && (
          <div className="animate-fade-in max-w-xl space-y-4">
            {[
              ["sound", "Play a sound for new notifications"],
              ["toast", "Show pop-up messages"],
              [
                "changeAlerts",
                "Alert me when an order or a sheet is corrected (with the old and the new value)",
              ],
            ].map(([k, l]) => (
              <label
                key={k}
                className="flex items-center justify-between rounded-xl border border-ink-100 p-3 text-sm"
              >
                <span>{l}</span>
                <input
                  type="checkbox"
                  className="h-5 w-5 accent-brand-600"
                  checked={!!prefs[k]}
                  onChange={(e) => updPref({ [k]: e.target.checked })}
                />
              </label>
            ))}
            <FormField
              label={`Volume   ${Math.round((prefs.volume * 100) / 0.4)}%`}
            >
              <input
                type="range"
                min="0.04"
                max="0.4"
                step="0.02"
                value={prefs.volume}
                onChange={(e) => updPref({ volume: Number(e.target.value) })}
                className="w-full accent-brand-600"
              />
            </FormField>
            <div className="flex flex-wrap gap-2">
              {["info", "success", "warning", "change", "error"].map((t) => (
                <button
                  key={t}
                  className="btn btn-outline btn-sm"
                  onClick={() => playNotificationSound(t, prefs.volume)}
                >
                  <FiPlay /> {t}
                </button>
              ))}
            </div>
          </div>
        )}
        {tab === "data" && (
          <div className="animate-fade-in max-w-2xl space-y-4">
            <p className="text-sm text-ink-600">
              The demo build keeps all data in this browser (localStorage). Use
              backup / restore to move it, or reset to the original demo data.
            </p>
            <div className="flex flex-wrap gap-2">
              <button className="btn btn-outline" onClick={exportAll}>
                <FiDownload /> Export backup (JSON)
              </button>
              <label className="btn btn-outline cursor-pointer">
                <FiUpload /> Import backup
                <input
                  type="file"
                  accept="application/json"
                  className="hidden"
                  onChange={(e) =>
                    e.target.files?.[0] && importAll(e.target.files[0])
                  }
                />
              </label>
              <button
                className="btn btn-danger"
                onClick={() => setConfirm(true)}
              >
                <FiRefreshCw /> Reset demo data
              </button>
            </div>
            <p className="text-xs text-ink-400">
              Storage used: {dataStore.usageKb()} KB of ~5,000 KB.
            </p>
          </div>
        )}
        {tab === "system" && (
          <dl className="animate-fade-in grid max-w-2xl grid-cols-2 gap-x-6 gap-y-3 text-sm">
            {[
              ["Application", APP.fullName],
              ["Version", APP.version],
              [
                "Data mode",
                APP.dataMode === "remote"
                  ? "Remote REST API"
                  : "Local (JSON seed + localStorage)",
              ],
              ["Seed version", SEED_VERSION],
              ["Forms (entities)", ENTITIES.length],
              ["Technical partner", " "],
              ["Signed in as", `${user.name} (${ROLE_LABELS[user.role]})`],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="label !mb-0">{k}</dt>
                <dd className="font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
      <ConfirmDialog
        open={confirm}
        title="Reset all demo data?"
        message="Everything you entered in this browser is replaced by the original demo data and you will be signed out."
        confirmLabel="Reset"
        onConfirm={() => {
          dataStore.resetAll();
          localStorage.removeItem("farriz_session");
          window.location.href = "/login";
        }}
        onCancel={() => setConfirm(false)}
      />
    </div>
  );
}
