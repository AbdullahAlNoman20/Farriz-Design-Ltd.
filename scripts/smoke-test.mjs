// FILE: scripts/smoke-test.mjs   renders every route in jsdom and fails on React / runtime errors.   npm run test:smoke
import fs from "node:fs";
import { JSDOM } from "jsdom";

const dom = new JSDOM(
  '<!doctype html><html><body><div id="root"></div></body></html>',
  { url: "http://localhost/", pretendToBeVisual: true },
);
const w = dom.window;
const defs = {
  window: w,
  document: w.document,
  localStorage: w.localStorage,
  navigator: w.navigator,
  HTMLElement: w.HTMLElement,
  Node: w.Node,
  CustomEvent: w.CustomEvent,
  EventTarget: w.EventTarget,
  Event: w.Event,
  MutationObserver: w.MutationObserver,
  getComputedStyle: w.getComputedStyle,
  FileReader: w.FileReader,
  Image: w.Image,
  requestAnimationFrame: (f) => setTimeout(() => f(Date.now()), 16),
  cancelAnimationFrame: clearTimeout,
};
Object.entries(defs).forEach(([k, v]) =>
  Object.defineProperty(globalThis, k, {
    value: v,
    configurable: true,
    writable: true,
  }),
);
w.requestAnimationFrame = globalThis.requestAnimationFrame;
w.scrollTo = () => {};
w.print = () => {};
globalThis.IS_REACT_ACT_ENVIRONMENT = false;
w.IntersectionObserver = globalThis.IntersectionObserver = class {
  constructor(cb) {
    this.cb = cb;
  }
  observe(el) {
    setTimeout(() => this.cb([{ isIntersecting: true, target: el }]), 0);
  }
  disconnect() {}
  unobserve() {}
};
w.matchMedia = () => ({
  matches: false,
  addListener() {},
  removeListener() {},
  addEventListener() {},
  removeEventListener() {},
});
w.URL.createObjectURL = () => "blob:x";

// preload the seed into localStorage so dataStore never needs fetch()
const SEED_VERSION = process.env.SEED_VERSION;
for (const f of fs
  .readdirSync("public/data")
  .filter((x) => x.endsWith(".json"))) {
  const c = f.replace(".json", "");
  w.localStorage.setItem(
    "farriz_store_" + c,
    fs.readFileSync("public/data/" + f, "utf8"),
  );
  w.localStorage.setItem("farriz_store_version_" + c, SEED_VERSION);
}
const users = JSON.parse(fs.readFileSync("public/data/users.json", "utf8"));
const login = (u) =>
  w.localStorage.setItem(
    "farriz_session",
    JSON.stringify({
      user: {
        id: u.id,
        name: u.name,
        email: u.email,
        role: u.role,
        avatarColor: u.avatarColor,
      },
      issuedAt: Date.now(),
    }),
  );

const errors = [];
const origErr = console.error;
console.error = (...a) => {
  const m = a.map((x) => (x && x.stack) || String(x)).join(" ");
  if (
    /act\(|not wrapped in act|Warning: Each child|validateDOMNesting|ReactDOM.render|defaultProps/.test(
      m,
    )
  )
    return;
  errors.push(m.slice(0, 400));
};
process.on("unhandledRejection", (e) =>
  errors.push("UNHANDLED " + (e?.stack || e)),
);

const React = (await import("react")).default;
const { createRoot } = await import("react-dom/client");
const { RouterProvider } = await import("react-router-dom");
const { default: Router } = await import("../src/Router.jsx");
const { ToastProvider } =
  await import("../src/Components/context/ToastContext.jsx");
const { AuthProvider } =
  await import("../src/Components/context/AuthContext.jsx");
const { NotificationProvider } =
  await import("../src/Components/context/NotificationContext.jsx");
const { ENTITIES } =
  await import("../src/Components/constants/schema/index.js");

const root = createRoot(document.getElementById("root"));
root.render(
  React.createElement(
    ToastProvider,
    null,
    React.createElement(
      AuthProvider,
      null,
      React.createElement(
        NotificationProvider,
        null,
        React.createElement(RouterProvider, { router: Router }),
      ),
    ),
  ),
);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let n = 0;
const fails = [];
async function visit(url, label, role = "admin") {
  const before = errors.length;
  await Router.navigate(url);
  await sleep(260);
  n++;
  const html = document.getElementById("root").innerHTML;
  const bad =
    /Something went wrong|Unknown form|Unknown document type|Record not found|Access restricted/.test(
      html,
    ) || html.length < 200;
  if (errors.length > before || bad)
    fails.push(
      `${label || url}: ${bad ? "BAD RENDER " : ""}${errors.slice(before).join(" | ") || html.slice(0, 120).replace(/<[^>]+>/g, " ")}`,
    );
}
const U = (role) => users.find((u) => u.role === role);
// public
await visit("/", "home");
for (const slug of ["tank-tops", "sweaters-and-cardigans", "no-such-product"])
  await visit(`/products/${slug}`, `product ${slug}`);
await visit("/login", "login");
// admin full sweep
login(U("admin"));
await Router.navigate("/app/admin/dashboard");
await sleep(900);
for (const m of [
  "admin",
  "us-office",
  "bd-office",
  "factory",
  "accounts",
  "hr",
])
  await visit(`/app/${m}/dashboard`, `dash ${m}`);
for (const p of [
  "order-tracker",
  "tna-board",
  "quotation-compare",
  "documents-center",
  "reports",
  "monthly-transactions",
  "party-ledger",
  "daily-cashbook",
  "party-due",
  "loss-profit",
  "notifications",
  "activity-log",
  "roles",
  "settings",
])
  await visit(`/app/admin/${p}`, p);
const data = (k) =>
  JSON.parse(fs.readFileSync(`public/data/${k}.json`, "utf8"));
for (const e of ENTITIES) {
  let rec = null;
  try {
    rec = data(e.key)[0];
  } catch {
    /* no seed */
  }
  await visit(`/app/admin/${e.slug}`, `${e.slug} list`);
  await visit(`/app/admin/${e.slug}/new`, `${e.slug} new`);
  if (rec) {
    await visit(`/app/admin/${e.slug}/${rec.id}`, `${e.slug} detail`);
    await visit(`/app/admin/${e.slug}/${rec.id}/edit`, `${e.slug} edit`);
    await visit(`/print/${e.slug}/${rec.id}`, `${e.slug} print`);
    for (const v of e.printVariants || [])
      await visit(
        `/print/${e.slug}/${rec.id}?variant=${v.key}`,
        `${e.slug} print ${v.key}`,
      );
  } else fails.push(`${e.slug}: NO SEED RECORD`);
}
const ord = data("orders")[0];
await visit(`/app/admin/orders/${ord.id}/hub`, "order hub");
await visit("/app/admin/order-centre", "order centre");
await visit(`/app/admin/order-centre/${ord.id}`, "order documents");
await visit(`/print-order/${ord.id}`, "order print pack");
// role sweep (each role opens its own dashboard + a restricted route)
for (const r of ["us_office", "bd_office", "factory", "accounts", "hr"]) {
  login(U(r));
  const mod = {
    us_office: "us-office",
    bd_office: "bd-office",
    factory: "factory",
    accounts: "accounts",
    hr: "hr",
  }[r];
  await Router.navigate("/login");
  await sleep(50);
  await visit(`/app/${mod}/dashboard`, `role ${r} dash`);
  await visit(`/app/${mod}/reports`, `role ${r} reports`);
  await visit(`/app/${mod}/documents-center`, `role ${r} docs`);
}
// ── business-logic check: fill once → everywhere, correction → was/now notification, override kept
{
  const { repo } = await import("../src/Components/services/repo.js");
  const admin = U("admin");
  const ord2 = (await repo.list("orders")).find((o) => o.poNo === "R8500");
  const tp = (await repo.list("techpacks"))[0];
  const bom = (await repo.list("boms"))[0];
  await repo.rawUpdate("techpacks", tp.id, { styleNo: "LOCAL-OVERRIDE" });
  const nBefore = (
    await import("../src/Components/services/dataStore.js")
  ).dataStore.getAll("notifications").length;
  await repo.update(
    "orders",
    ord2.id,
    { season: "Summer", styleNo: "NEW-STYLE" },
    admin,
  );
  const tp2 = await repo.get("techpacks", tp.id);
  const bom2 = await repo.get("boms", bom.id);
  const notes = (
    await import("../src/Components/services/dataStore.js")
  ).dataStore
    .getAll("notifications")
    .slice(nBefore);
  const ok =
    tp2.season === "Summer" &&
    bom2.season === "Summer" &&
    bom2.styleNo === "NEW-STYLE" &&
    tp2.styleNo === "LOCAL-OVERRIDE" &&
    notes.some(
      (n) =>
        n.type === "change" &&
        n.changes.some(
          (c) => c.key === "season" && c.from === "Spring" && c.to === "Summer",
        ),
    ) &&
    notes.some((n) => /Please review/.test(n.message));
  console.log(
    "autofill/propagation check:",
    ok ? "PASS" : "FAIL",
    JSON.stringify(
      {
        tpSeason: tp2.season,
        bomSeason: bom2.season,
        bomStyle: bom2.styleNo,
        tpStyle: tp2.styleNo,
        notifications: notes.map(
          (n) => n.type + ": " + n.message.slice(0, 150),
        ),
      },
      null,
      1,
    ),
  );
  if (!ok) fails.push("propagation logic");
}
console.error = origErr;
console.log(`routes rendered: ${n}`);
if (fails.length) {
  console.log("FAILURES:");
  fails.forEach((f) => console.log(" -", f));
  process.exit(1);
} else console.log("ALL OK");
process.exit(0);
