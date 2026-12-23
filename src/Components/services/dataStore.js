// FILE: src/Components/services/dataStore.js
// LOCAL "database": public/data/<collection>.json is the seed, browser localStorage is the live store.
// Everything in the UI goes through services/repo.js   so swapping to a real backend = flip VITE_DATA_MODE=remote.
import seedApi from "./api";
import { safeJsonParse } from "../utils/sanitize";

const PREFIX = "farriz_store_";
const VERSION_PREFIX = "farriz_store_version_";
// Bump whenever public/data/*.json changes shape so stale localStorage reseeds cleanly.
export const SEED_VERSION = "2026-12-13.1";

const dedupe = (list) => {
  const m = new Map();
  list.forEach((i) => {
    if (i && i.id !== undefined) m.set(i.id, i);
  });
  return Array.from(m.values());
};
const read = (c) => dedupe(safeJsonParse(localStorage.getItem(PREFIX + c), []));
const write = (c, recs) => {
  try {
    localStorage.setItem(PREFIX + c, JSON.stringify(dedupe(recs)));
  } catch {
    const e = new Error(
      "Browser storage is full. Remove some uploaded images/files and try again.",
    );
    e.code = "STORAGE_FULL";
    throw e;
  }
};

async function seedIfMissing(collection, jsonFile) {
  const existing = localStorage.getItem(PREFIX + collection);
  if (
    existing !== null &&
    localStorage.getItem(VERSION_PREFIX + collection) === SEED_VERSION
  )
    return read(collection);
  let records;
  try {
    const { data } = await seedApi.get(`/${jsonFile}`);
    records = dedupe(Array.isArray(data) ? data : []);
  } catch (err) {
    console.warn(
      `[dataStore] /data/${jsonFile} not found   "${collection}" starts empty.`,
      err?.message,
    );
    return existing !== null ? read(collection) : [];
  }
  localStorage.setItem(PREFIX + collection, JSON.stringify(records));
  localStorage.setItem(VERSION_PREFIX + collection, SEED_VERSION);
  return records;
}

export const dataStore = {
  load: (collection, jsonFile = `${collection}.json`) =>
    seedIfMissing(collection, jsonFile),
  getAll: read,
  getById: (c, id) => read(c).find((r) => r.id === id) || null,
  insert(c, rec) {
    const all = read(c);
    const i = all.findIndex((r) => r.id === rec.id);
    if (i !== -1) all[i] = rec;
    else all.push(rec);
    write(c, all);
    return rec;
  },
  bulkInsert(c, recs) {
    const m = new Map(read(c).map((r) => [r.id, r]));
    recs.forEach((r) => m.set(r.id, r));
    write(c, Array.from(m.values()));
    return recs;
  },
  update(c, id, patch) {
    const all = read(c);
    const i = all.findIndex((r) => r.id === id);
    if (i === -1) return null;
    all[i] = { ...all[i], ...patch };
    write(c, all);
    return all[i];
  },
  remove(c, id) {
    write(
      c,
      read(c).filter((r) => r.id !== id),
    );
  },
  replaceAll(c, recs) {
    write(c, recs);
  },
  // tools
  exportAll() {
    const out = {};
    Object.keys(localStorage)
      .filter((k) => k.startsWith(PREFIX))
      .forEach((k) => {
        out[k.slice(PREFIX.length)] = safeJsonParse(
          localStorage.getItem(k),
          [],
        );
      });
    return out;
  },
  importAll(obj) {
    Object.entries(obj || {}).forEach(([c, recs]) => {
      if (Array.isArray(recs)) {
        localStorage.setItem(PREFIX + c, JSON.stringify(recs));
        localStorage.setItem(VERSION_PREFIX + c, SEED_VERSION);
      }
    });
  },
  resetAll() {
    Object.keys(localStorage)
      .filter((k) => k.startsWith(PREFIX) || k.startsWith(VERSION_PREFIX))
      .forEach((k) => localStorage.removeItem(k));
  },
  usageKb() {
    let n = 0;
    Object.keys(localStorage).forEach((k) => {
      if (k.startsWith(PREFIX)) n += (localStorage.getItem(k) || "").length;
    });
    return Math.round(n / 1024);
  },
};
