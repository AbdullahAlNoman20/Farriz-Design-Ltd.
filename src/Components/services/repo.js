// FILE: src/Components/services/repo.js
// THE central data layer. Every page reads/writes through `repo`. It owns:
//   auto numbering · computed fields · audit stamps · change diff ("was → now") · activity log · notifications
//   · order → linked-sheet propagation (services/sync.js)
// Backend hand-over: set VITE_DATA_MODE=remote and implement the REST routes listed in docs/BACKEND_INTEGRATION.md.
// Only the three `io*` functions below talk to storage/HTTP   nothing else in the app does.
import { APP } from "../constants/appConfig";
import { getEntity } from "../constants/schema";
import { dataStore } from "./dataStore";
import { remoteApi } from "./api";
import { bus } from "./bus";
import { logActivity } from "./activityLog";
import { pushNotification, notifyEntityAudience } from "./notify";
import { nextNumber, uid } from "../utils/idGenerator";
import { applyComputed } from "../utils/schemaUtils";
import { diffRecords } from "../utils/diff";
import { sanitizeDeep } from "../utils/sanitize";
import { propagateOrderChange } from "./sync";

const REMOTE = APP.dataMode === "remote";
const remoteCache = {};

/* ───────────── storage adapters (the ONLY place that knows local vs remote) ───────────── */
async function ioList(key) {
  if (!REMOTE) {
    await dataStore.load(key);
    return dataStore.getAll(key);
  }
  const slug = getEntity(key)?.slug || key;
  const { data } = await remoteApi.get(`/${slug}`);
  remoteCache[key] = data;
  return data;
}
async function ioSave(key, rec, isNew) {
  if (!REMOTE) return dataStore.insert(key, rec);
  const slug = getEntity(key)?.slug || key;
  const { data } = isNew
    ? await remoteApi.post(`/${slug}`, rec)
    : await remoteApi.put(`/${slug}/${rec.id}`, rec);
  return data;
}
async function ioRemove(key, id) {
  if (!REMOTE) return dataStore.remove(key, id);
  const slug = getEntity(key)?.slug || key;
  await remoteApi.delete(`/${slug}/${id}`);
  return true;
}

const peek = (key) => (REMOTE ? remoteCache[key] || [] : dataStore.getAll(key));
const label = (entity, rec) =>
  (entity?.display
    ? entity.display(rec)
    : rec?.name || rec?.[entity?.titleField] || rec?.id) || "";
const actor = (user) => ({
  id: user?.id || "system",
  name: user?.name || "System",
  role: user?.role || "",
});

export const repo = {
  peek,
  list: ioList,
  async get(key, id) {
    await ioList(key);
    return peek(key).find((r) => r.id === id) || null;
  },
  async count(key) {
    return (await ioList(key)).length;
  },

  /** low-level write (used by sync)   no notifications, no recursion */
  async rawUpdate(key, id, patch) {
    const cur = peek(key).find((r) => r.id === id);
    if (!cur) return null;
    const rec = { ...cur, ...patch, updatedAt: new Date().toISOString() };
    await ioSave(key, rec, false);
    bus.emit("data", { key });
    return rec;
  },

  async nextNo(key) {
    const e = getEntity(key);
    if (!e?.autoNo) return "";
    await ioList(key);
    return nextNumber(peek(key), e.autoNo.field, e.autoNo.prefix, e.autoNo.pad);
  },

  async create(key, values, user, opts = {}) {
    const e = getEntity(key);
    const now = new Date().toISOString();
    await ioList(key);
    let rec = sanitizeDeep({ ...values });
    if (e) rec = applyComputed(e, rec);
    if (e?.autoNo && !rec[e.autoNo.field])
      rec[e.autoNo.field] = nextNumber(
        peek(key),
        e.autoNo.field,
        e.autoNo.prefix,
        e.autoNo.pad,
      );
    rec.id = rec.id || uid(key.slice(0, 3));
    rec.createdAt = now;
    rec.updatedAt = now;
    rec.createdBy = actor(user).id;
    rec.createdByName = actor(user).name;
    const saved = await ioSave(key, rec, true);
    bus.emit("data", { key });
    if (e && !opts.silent) {
      logActivity({
        user,
        action: "created",
        entity: key,
        recordId: saved.id,
        recordLabel: label(e, saved),
      });
      pushNotification({
        type: "success",
        title: `${e.label} created`,
        message: `${label(e, saved)} was created by ${actor(user).name}.`,
        roles: notifyEntityAudience(key),
        link: `/go/${e.slug}/${saved.id}`,
        entity: key,
        recordId: saved.id,
        actorId: actor(user).id,
      });
    }
    return saved;
  },

  async update(key, id, values, user, opts = {}) {
    const e = getEntity(key);
    await ioList(key);
    const old = peek(key).find((r) => r.id === id);
    if (!old) throw new Error("Record not found.");
    let rec = sanitizeDeep({ ...old, ...values });
    if (e) rec = applyComputed(e, rec);
    rec.updatedAt = new Date().toISOString();
    rec.updatedBy = actor(user).id;
    rec.updatedByName = actor(user).name;
    const changes = e ? diffRecords(e, old, rec, peek) : [];
    const saved = await ioSave(key, rec, false);
    bus.emit("data", { key });
    if (e && !opts.silent && changes.length) {
      logActivity({
        user,
        action: "updated",
        entity: key,
        recordId: id,
        recordLabel: label(e, saved),
        changes,
      });
      const top = changes
        .slice(0, 3)
        .map((c) => `${c.label}: "${c.from}" → "${c.to}"`)
        .join(" · ");
      pushNotification({
        type: "change",
        title: `${e.label} corrected   ${label(e, saved)}`,
        message: `${actor(user).name} changed ${changes.length} field(s). ${top}${changes.length > 3 ? " …" : ""}`,
        roles: notifyEntityAudience(key),
        link: `/go/${e.slug}/${id}`,
        entity: key,
        recordId: id,
        changes,
        actorId: actor(user).id,
      });
      if (key === "orders")
        await propagateOrderChange(old, saved, changes, user);
    }
    return { record: saved, changes };
  },

  async remove(key, id, user) {
    const e = getEntity(key);
    await ioList(key);
    const old = peek(key).find((r) => r.id === id);
    await ioRemove(key, id);
    bus.emit("data", { key });
    if (e && old) {
      logActivity({
        user,
        action: "deleted",
        entity: key,
        recordId: id,
        recordLabel: label(e, old),
      });
      pushNotification({
        type: "warning",
        title: `${e.label} deleted`,
        message: `${label(e, old)} was deleted by ${actor(user).name}.`,
        roles: notifyEntityAudience(key),
        entity: key,
        recordId: id,
        actorId: actor(user).id,
      });
    }
    return true;
  },

  /** records linked to an order, grouped by entity */
  async linkedToOrder(orderId, entityKeys) {
    const out = {};
    for (const k of entityKeys) {
      const rows = (await ioList(k)).filter((r) => r.orderId === orderId);
      if (rows.length) out[k] = rows;
    }
    return out;
  },
};
export default repo;
