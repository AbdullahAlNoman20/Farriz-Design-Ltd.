import { createRequire } from "module";
const require = createRequire(import.meta.url);
var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res) =>
  function __init() {
    return (fn && (res = (0, fn[__getOwnPropNames(fn)[0]])((fn = 0))), res);
  };
var __export = (target2, all) => {
  for (var name in all)
    __defProp(target2, name, { get: all[name], enumerable: true });
};

// <define:import.meta.env>
var define_import_meta_env_default;
var init_define_import_meta_env = __esm({
  "<define:import.meta.env>"() {
    define_import_meta_env_default = {};
  },
});

// src/Components/ScrollToTop.jsx
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0 });
  }, [pathname, hash]);
  return null;
}
var init_ScrollToTop = __esm({
  "src/Components/ScrollToTop.jsx"() {
    init_define_import_meta_env();
  },
});

// src/Root.jsx
import { Outlet } from "react-router-dom";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
function Root() {
  return /* @__PURE__ */ jsxs(Fragment, {
    children: [
      /* @__PURE__ */ jsx(ScrollToTop, {}),
      /* @__PURE__ */ jsx(Outlet, {}),
    ],
  });
}
var init_Root = __esm({
  "src/Root.jsx"() {
    init_define_import_meta_env();
    init_ScrollToTop();
  },
});

// src/Components/constants/portfolio.js
var PORTFOLIO;
var init_portfolio = __esm({
  "src/Components/constants/portfolio.js"() {
    init_define_import_meta_env();
    PORTFOLIO = {
      hero: {
        eyebrow: "Buying house \xB7 United States and Bangladesh",
        title: "Knitwear sourcing from Bangladesh for US buyers",
        text: "Farriz Design Ltd. works between US buyers and Bangladeshi knitwear factories. We take a design brief through costing, sampling and approvals, place the order with a factory, follow production, and arrange the shipment.",
        cta1: "Contact us",
        cta2: "Staff sign in",
      },
      highlights: [
        {
          icon: "FiGlobe",
          title: "Two offices",
          text: "US buyer desk and Bangladesh merchandising",
        },
        {
          icon: "FiLayers",
          title: "Style to shipment",
          text: "Tech pack, BOM, samples, TNA, shipping",
        },
        {
          icon: "FiCheckSquare",
          title: "Approval tracking",
          text: "Fit, lab dip, PP, TOP and trims",
        },
        {
          icon: "FiShield",
          title: "Recorded changes",
          text: "Old and new value saved for every correction",
        },
      ],
      about: {
        title: "Who we are",
        paras: [
          "Farriz Design Ltd. is a buying house for sweaters and other knitwear. Our US office deals with the buyer: inquiries, price negotiation, purchase orders and feedback on samples.",
          "Our Bangladesh office does the technical and factory work: tech packs, bills of materials, measurement sheets, block patterns, sourcing, sample making and quality control.",
        ],
        points: [
          "Inquiries and price negotiation handled by the US office",
          "Tech pack, BOM and measurements prepared in Bangladesh",
          "Factory chosen by comparing written quotations",
          "Every sample and trim approval recorded with its date",
        ],
      },
      products: [
        ["GiTShirt", "Tank tops", "product-tank"],
        ["FiLayers", "Tube tops", "product-tube"],
        ["GiTrousers", "Wide-leg pants", "product-pants"],
        ["FiTriangle", "Skirts", "product-skirt"],
        ["FiMoon", "Maxi dresses", "product-dress"],
        ["FiHeart", "Crochet and knit crop tops", "product-bralette"],
        ["FiGrid", "Pointelle knits", "product-pointelle"],
        ["GiYarn", "Boucl\xE9 and textured knits", "product-boucle"],
        ["FiMenu", "Stripes and jacquards", "product-stripes"],
        ["FiColumns", "Rib knits", "product-rib"],
        ["FiLink", "Co-ord sets", "product-coord"],
        ["FiSun", "Sweaters and cardigans", "product-sweater"],
      ],
      services: [
        {
          icon: "FiPenTool",
          photo: "service-design",
          title: "Product development",
          text: "We turn sketches and reference garments into tech packs, knit-downs, yarn proposals and first samples.",
        },
        {
          icon: "FiCheckCircle",
          photo: "service-quality",
          title: "Production follow-up and quality",
          text: "Pre-production meetings, inline and final inspections, and daily output follow-up at the factory.",
        },
        {
          icon: "FiDollarSign",
          photo: "service-cost",
          title: "Costing",
          text: "Yarn, knitting, trims and making cost worked out per piece, with factory quotations compared side by side.",
        },
        {
          icon: "FiClipboard",
          photo: "service-compliance",
          title: "Approvals and compliance",
          text: "Care label, shipping mark, poly bag, price ticket and trim card approvals followed until the buyer signs them off.",
        },
        {
          icon: "FiBox",
          photo: "service-samples",
          title: "Sample management",
          text: "Fit, lab dip, pre-production, top-of-production and salesman samples, each with its sending date and buyer comment.",
        },
        {
          icon: "FiTruck",
          photo: "service-logistics",
          title: "Shipment and documents",
          text: "Booking, commercial invoice, packing list and bill of lading prepared and followed until delivery.",
        },
      ],
      advantages: [
        {
          icon: "FiLink2",
          title: "One record per order",
          text: "The order is entered once. Tech pack, BOM, samples and shipment sheets pick their details from it.",
          tone: "brand",
        },
        {
          icon: "FiSliders",
          title: "Factory choice per style",
          text: "Each style goes to the factory that fits it best, compared on price, lead time and capability.",
          tone: "accent",
        },
        {
          icon: "FiEye",
          title: "Clear status",
          text: "Approvals, dates and corrections are recorded on the order, so its status can be shared whenever the buyer asks.",
          tone: "teal",
        },
        {
          icon: "FiTrendingDown",
          title: "Costing before commitment",
          text: "Yarn, trims and making cost are worked out before the price is agreed.",
          tone: "navy",
        },
      ],
      steps: [
        {
          icon: "FiInbox",
          title: "Inquiry and design brief",
          text: "The buyer sends a brief, reference or tech pack with a target price and quantity.",
          photo: "service-design",
        },
        {
          icon: "FiDollarSign",
          title: "Costing and negotiation",
          text: "We cost the style and agree the price with the buyer.",
          photo: "service-cost",
        },
        {
          icon: "FiBox",
          title: "Sampling and approval",
          text: "Fit, lab dip and pre-production samples go to the buyer until each is approved.",
          photo: "service-samples",
        },
        {
          icon: "FiFileText",
          title: "PO and factory contract",
          text: "The buyer\u2019s PO is placed with the chosen factory under a sales contract.",
          photo: "service-compliance",
        },
        {
          icon: "GiSewingMachine",
          title: "Production and QC",
          text: "We follow yarn, knitting, linking and finishing, and inspect before shipment.",
          photo: "service-quality",
        },
        {
          icon: "FiTruck",
          title: "Shipment and documents",
          text: "Goods are booked and shipped, and the export documents are sent to the buyer.",
          photo: "service-logistics",
        },
      ],
      why: [
        {
          icon: "FiSearch",
          title: "Own quality control",
          text: "QC follow-up from yarn in-house to final inspection.",
        },
        {
          icon: "FiPackage",
          title: "Supply chain support",
          text: "Yarn, trims, labels and packing sourced and approved in time.",
        },
        {
          icon: "FiBarChart2",
          title: "Costs you can check",
          text: "A cost breakdown for every style, so price talks rest on facts.",
        },
        {
          icon: "FiUsers",
          title: "One team, two offices",
          text: "The US and Bangladesh teams work from the same order record.",
        },
      ],
      faq: [
        [
          "What should we send to get a quotation?",
          "A tech pack or a design brief with a reference photo or sample, the quantity per colour, the target price and the delivery month. If you only have a reference garment, we can prepare the tech pack.",
        ],
        [
          "Which samples do you handle?",
          "Fit, lab dip, pre-production, top-of-production and salesman samples. Each one is recorded with the date it was sent, the date the buyer received it, and the buyer\u2019s comment.",
        ],
        [
          "How do you choose the factory?",
          "We ask suitable factories for written quotations, compare price, lead time and capability for the style, and place the order with the one that fits best.",
        ],
        [
          "How do we follow an order?",
          "Every order has a tracker showing sample status, production milestones, compliance approvals and shipments. We can share its status whenever you ask.",
        ],
        [
          "Where are you located?",
          "We have an office in the United States for buyer communication and an office in Bangladesh for technical work and factory follow-up. Addresses are in the contact section.",
        ],
      ],
      buyers: ["CITI TRENDS", "RAINBOW", "GABES"],
      markets: [
        "United States",
        "Canada",
        "United Kingdom",
        "Germany",
        "Colombia",
        "UAE",
      ],
      compliance: [
        "Coordination of social-compliance audits",
        "Follow-up of fibre content, wash and pilling tests",
        "Approval of trims, labels and packaging",
        "Needle-detection and AQL inspection reports",
      ],
      cta: {
        title: "Contact us",
        text: "Send us your tech pack or design brief with the quantity you have in mind. We will reply with a costing and a sampling plan.",
      },
    };
  },
});

// src/Components/constants/appConfig.js
var APP, COMPANY_SEED, TECH_PARTNER, SINGLETONS;
var init_appConfig = __esm({
  "src/Components/constants/appConfig.js"() {
    init_define_import_meta_env();
    APP = Object.freeze({
      name: "Farriz ERP",
      fullName: "Farriz Design Ltd. \xB7 Buying House ERP",
      version: "1.0.0",
      dataMode: define_import_meta_env_default.VITE_DATA_MODE || "local",
      // 'local' | 'remote'
      apiBaseUrl: define_import_meta_env_default.VITE_API_BASE_URL || "/api",
      sessionTimeoutMin:
        Number(define_import_meta_env_default.VITE_SESSION_TIMEOUT_MIN) || 120,
      demoPassword: "Demo@123",
    });
    COMPANY_SEED = Object.freeze({
      id: "company",
      name: "Farriz Design Ltd.",
      shortName: "Farriz",
      tagline: "Design \xB7 Sourcing \xB7 Buying House",
      usOffice:
        "US Office   [Street, City, State, ZIP] (update in Company Settings)",
      bdOffice:
        "Bangladesh Office   [House/Road, Area], Dhaka, Bangladesh (update in Company Settings)",
      phone: "+880 0000 000000",
      usPhone: "+1 000 000 0000",
      email: "info@your-domain.com",
      website: "www.your-domain.com",
      bin: "",
      tin: "",
      currencyDefault: "USD",
      letterheadNote:
        "Computer generated document   valid with authorised signature.",
      logo: "/brand/farriz-logo.png",
    });
    TECH_PARTNER = Object.freeze({
      name: " ",
      line: "Technical Partner",
      logo: "/brand/techof-logo.png",
    });
    SINGLETONS = Object.freeze({
      company: "company",
      settings: "settings",
    });
  },
});

// src/Components/services/api.js
import axios from "axios";
var seedApi, remoteApi, api_default;
var init_api = __esm({
  "src/Components/services/api.js"() {
    init_define_import_meta_env();
    init_appConfig();
    seedApi = axios.create({
      baseURL: define_import_meta_env_default.VITE_DATA_BASE_URL || "/data",
      timeout: 1e4,
      headers: { Accept: "application/json" },
    });
    seedApi.interceptors.response.use((r) =>
      r.data === void 0 || r.data === null
        ? Promise.reject(new Error("Empty response from data source."))
        : r,
    );
    remoteApi = axios.create({
      baseURL: APP.apiBaseUrl,
      timeout: 15e3,
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    });
    remoteApi.interceptors.request.use((cfg) => {
      const token = localStorage.getItem("farriz_token");
      if (token) cfg.headers.Authorization = `Bearer ${token}`;
      return cfg;
    });
    api_default = seedApi;
  },
});

// src/Components/utils/sanitize.js
function sanitizeText(value, maxLength = 500) {
  if (value === null || value === void 0) return "";
  return String(value)
    .replace(/<[^>]*>/g, "")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, maxLength);
}
function sanitizeEmail(value) {
  const str = sanitizeText(value, 254).toLowerCase();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(str) ? str : "";
}
function safeJsonParse(raw, fallback) {
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}
function sanitizeDeep(value, depth = 0) {
  if (depth > 6) return value;
  if (typeof value === "string")
    return value.startsWith("data:")
      ? value
      : value.replace(/<[^>]*>/g, "").replace(/[<>]/g, "");
  if (Array.isArray(value)) return value.map((v) => sanitizeDeep(v, depth + 1));
  if (value && typeof value === "object")
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, sanitizeDeep(v, depth + 1)]),
    );
  return value;
}
var init_sanitize = __esm({
  "src/Components/utils/sanitize.js"() {
    init_define_import_meta_env();
  },
});

// src/Components/services/dataStore.js
var dataStore_exports = {};
__export(dataStore_exports, {
  SEED_VERSION: () => SEED_VERSION,
  dataStore: () => dataStore,
});
async function seedIfMissing(collection, jsonFile) {
  const existing = localStorage.getItem(PREFIX + collection);
  if (
    existing !== null &&
    localStorage.getItem(VERSION_PREFIX + collection) === SEED_VERSION
  )
    return read(collection);
  let records;
  try {
    const { data: data2 } = await api_default.get(`/${jsonFile}`);
    records = dedupe(Array.isArray(data2) ? data2 : []);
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
var PREFIX, VERSION_PREFIX, SEED_VERSION, dedupe, read, write, dataStore;
var init_dataStore = __esm({
  "src/Components/services/dataStore.js"() {
    init_define_import_meta_env();
    init_api();
    init_sanitize();
    PREFIX = "farriz_store_";
    VERSION_PREFIX = "farriz_store_version_";
    SEED_VERSION = "2026-12-13.1";
    dedupe = (list) => {
      const m = /* @__PURE__ */ new Map();
      list.forEach((i) => {
        if (i && i.id !== void 0) m.set(i.id, i);
      });
      return Array.from(m.values());
    };
    read = (c) => dedupe(safeJsonParse(localStorage.getItem(PREFIX + c), []));
    write = (c, recs) => {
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
    dataStore = {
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
        let n2 = 0;
        Object.keys(localStorage).forEach((k) => {
          if (k.startsWith(PREFIX))
            n2 += (localStorage.getItem(k) || "").length;
        });
        return Math.round(n2 / 1024);
      },
    };
  },
});

// src/Components/services/bus.js
var target, bus;
var init_bus = __esm({
  "src/Components/services/bus.js"() {
    init_define_import_meta_env();
    target = new EventTarget();
    bus = {
      emit(name, detail) {
        target.dispatchEvent(new CustomEvent(name, { detail }));
      },
      on(name, fn) {
        const h = (e) => fn(e.detail);
        target.addEventListener(name, h);
        return () => target.removeEventListener(name, h);
      },
    };
  },
});

// src/Components/hooks/useCompany.js
import { useEffect as useEffect2, useState } from "react";
function useCompany() {
  const [company, setCompany] = useState(clean(COMPANY_SEED));
  useEffect2(() => {
    let alive = true;
    const load2 = async () => {
      await dataStore.load("company", "company.json");
      const rec = dataStore.getById("company", "company");
      if (alive) setCompany(clean({ ...COMPANY_SEED, ...(rec || {}) }));
    };
    load2();
    const off = bus.on("data", (d) => {
      if (!d || d.key === "company") load2();
    });
    return () => {
      alive = false;
      off();
    };
  }, []);
  return company;
}
var PLACEHOLDER, clean;
var init_useCompany = __esm({
  "src/Components/hooks/useCompany.js"() {
    init_define_import_meta_env();
    init_dataStore();
    init_bus();
    init_appConfig();
    PLACEHOLDER = /\[|0000|your-domain|update in Company Settings/i;
    clean = (c) =>
      Object.fromEntries(
        Object.entries(c).map(([k, v]) => [
          k,
          typeof v === "string" && PLACEHOLDER.test(v) ? "" : v,
        ]),
      );
  },
});

// src/Components/constants/icons.js
import * as Fi from "react-icons/fi";
import {
  GiSewingMachine,
  GiYarn,
  GiRolledCloth,
  GiSewingNeedle,
  GiTShirt,
  GiTrousers,
} from "react-icons/gi";
var ICONS, resolveIcon;
var init_icons = __esm({
  "src/Components/constants/icons.js"() {
    init_define_import_meta_env();
    ICONS = {
      ...Fi,
      GiSewingMachine,
      GiYarn,
      GiRolledCloth,
      GiSewingNeedle,
      GiTShirt,
      GiTrousers,
    };
    resolveIcon = (name) => ICONS[name] || Fi.FiCircle;
  },
});

// src/Components/Shared/Icon.jsx
import { jsx as jsx2 } from "react/jsx-runtime";
function Icon({ name, size = 18, className = "" }) {
  const C2 = resolveIcon(name);
  return /* @__PURE__ */ jsx2(C2, { size, className, "aria-hidden": "true" });
}
var init_Icon = __esm({
  "src/Components/Shared/Icon.jsx"() {
    init_define_import_meta_env();
    init_icons();
  },
});

// src/Components/hooks/useImages.js
import { useEffect as useEffect3, useState as useState2 } from "react";
function useImage(key) {
  const [items, setItems] = useState2(cache || {});
  useEffect3(() => {
    let alive = true;
    load().then((i) => alive && setItems(i));
    return () => {
      alive = false;
    };
  }, []);
  return items[key] || null;
}
var cache, pending, load, sizedUrl;
var init_useImages = __esm({
  "src/Components/hooks/useImages.js"() {
    init_define_import_meta_env();
    cache = null;
    pending = null;
    load = () => {
      if (cache) return Promise.resolve(cache);
      if (!pending)
        pending = fetch(
          `${define_import_meta_env_default.VITE_DATA_BASE_URL || "/data"}/images.json`,
        )
          .then((r) => (r.ok ? r.json() : { items: {} }))
          .catch(() => ({ items: {} }))
          .then((j) => {
            cache = j.items || {};
            return cache;
          });
      return pending;
    };
    sizedUrl = (url, w2 = 1200) =>
      `${url}${url.includes("?") ? "&" : "?"}w=${w2}&q=75&fit=crop&auto=format`;
  },
});

// src/Components/constants/imageQueries.js
var RULES, referencePhotoKey;
var init_imageQueries = __esm({
  "src/Components/constants/imageQueries.js"() {
    init_define_import_meta_env();
    RULES = [
      [/cardigan|sweater|pullover|jumper|knit top/i, "product-sweater"],
      [/dress/i, "product-dress"],
      [/skirt/i, "product-skirt"],
      [/pant|trouser/i, "product-pants"],
      [/tank|cami/i, "product-tank"],
      [/tube/i, "product-tube"],
      [/stripe/i, "product-stripes"],
      [/rib/i, "product-rib"],
      [/co-?ord|set/i, "product-coord"],
    ];
    referencePhotoKey = (order = {}) => {
      const text = `${order.itemDescription || ""} ${order.orderTitle || ""} ${order.dept || ""}`;
      const hit = RULES.find(([re]) => re.test(text));
      return hit ? hit[1] : "product-sweater";
    };
  },
});

// src/Components/Shared/Photo.jsx
import { jsx as jsx3, jsxs as jsxs2 } from "react/jsx-runtime";
function Photo({ name, className = "", w: w2 = 1200, alt, children }) {
  const img = useImage(name);
  if (!img)
    return /* @__PURE__ */ jsx3("div", {
      className: `relative flex items-center justify-center bg-ink-100 text-xs text-ink-400 ${className}`,
      children: children
        ? /* @__PURE__ */ jsx3("div", {
            className: "absolute inset-0",
            children,
          })
        : "Photo not loaded yet",
    });
  return /* @__PURE__ */ jsxs2("figure", {
    className: `relative m-0 overflow-hidden bg-ink-100 ${className}`,
    children: [
      /* @__PURE__ */ jsx3("img", {
        src: sizedUrl(img.url, w2),
        alt: alt || img.alt || "",
        loading: "lazy",
        className: "h-full w-full object-cover",
      }),
      children &&
        /* @__PURE__ */ jsx3("div", {
          className: "absolute inset-0",
          children,
        }),
    ],
  });
}
function OrderThumb({ order, className = "h-12 w-12 rounded-lg" }) {
  if (order?.itemImage)
    return /* @__PURE__ */ jsx3("img", {
      src: order.itemImage,
      alt: order.styleNo || "",
      className: `${className} border border-ink-100 object-cover`,
    });
  return /* @__PURE__ */ jsx3(Photo, {
    name: referencePhotoKey(order),
    w: 200,
    alt: "Reference photo \u2014 no item image uploaded for this order",
    className,
  });
}
var init_Photo = __esm({
  "src/Components/Shared/Photo.jsx"() {
    init_define_import_meta_env();
    init_useImages();
    init_imageQueries();
  },
});

// src/Pages/Home/Home.jsx
import { useEffect as useEffect4, useRef, useState as useState3 } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiArrowUp,
  FiMail,
  FiPhone,
  FiMapPin,
  FiGlobe,
  FiMenu,
  FiX,
  FiChevronLeft,
  FiChevronRight,
  FiChevronDown,
  FiCheck,
  FiLogIn,
  FiSend,
} from "react-icons/fi";
import { jsx as jsx4, jsxs as jsxs3 } from "react/jsx-runtime";
function useReveal() {
  const ref = useRef(null);
  const [on, setOn] = useState3(false);
  useEffect4(() => {
    const el = ref.current;
    if (!el) return void 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, on];
}
function Reveal({ children, delay = 0, className = "", from = "up" }) {
  const [ref, on] = useReveal();
  const t = {
    up: "translate-y-8",
    left: "-translate-x-8",
    right: "translate-x-8",
    zoom: "scale-95",
  }[from];
  return /* @__PURE__ */ jsx4("div", {
    ref,
    style: { transitionDelay: `${delay}ms` },
    className: `transition-all duration-700 ease-out ${on ? "translate-x-0 translate-y-0 scale-100 opacity-100" : `${t} opacity-0`} ${className}`,
    children,
  });
}
function CountUp({ to, suffix = "" }) {
  const [ref, on] = useReveal();
  const [n2, setN] = useState3(0);
  useEffect4(() => {
    if (!on) return void 0;
    let raf;
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / 1400);
      setN(Math.round(to * (1 - (1 - p) ** 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [on, to]);
  return /* @__PURE__ */ jsxs3("span", { ref, children: [n2, suffix] });
}
function KnitPattern({ id = "knit", stroke = "#ffffff", opacity = 0.07 }) {
  return /* @__PURE__ */ jsxs3("svg", {
    className: "absolute inset-0 h-full w-full",
    "aria-hidden": "true",
    children: [
      /* @__PURE__ */ jsx4("defs", {
        children: /* @__PURE__ */ jsxs3("pattern", {
          id,
          width: "22",
          height: "26",
          patternUnits: "userSpaceOnUse",
          children: [
            /* @__PURE__ */ jsx4("path", {
              d: "M3 2 L11 14 L19 2",
              fill: "none",
              stroke,
              strokeWidth: "2",
              strokeLinecap: "round",
              strokeLinejoin: "round",
            }),
            /* @__PURE__ */ jsx4("path", {
              d: "M3 15 L11 27 L19 15",
              fill: "none",
              stroke,
              strokeWidth: "2",
              strokeLinecap: "round",
              strokeLinejoin: "round",
            }),
          ],
        }),
      }),
      /* @__PURE__ */ jsx4("rect", {
        width: "100%",
        height: "100%",
        fill: `url(#${id})`,
        opacity,
      }),
    ],
  });
}
function SweaterArt() {
  return /* @__PURE__ */ jsxs3("svg", {
    viewBox: "0 0 320 300",
    className: "mx-auto h-auto w-full animate-float",
    role: "img",
    "aria-label": "Knitted sweater illustration",
    children: [
      /* @__PURE__ */ jsx4("path", {
        d: "M95 40 L70 55 L18 120 L55 150 L82 118 L82 262 Q82 276 96 276 L224 276 Q238 276 238 262 L238 118 L265 150 L302 120 L250 55 L225 40 Q160 78 95 40Z",
        fill: "#0f8a3c",
        stroke: "#062915",
        strokeWidth: "3",
        strokeLinejoin: "round",
      }),
      /* @__PURE__ */ jsx4("path", {
        d: "M95 40 Q160 78 225 40 Q160 100 95 40Z",
        fill: "#fff8eb",
        stroke: "#062915",
        strokeWidth: "3",
      }),
      /* @__PURE__ */ jsx4("rect", {
        x: "82",
        y: "248",
        width: "156",
        height: "28",
        rx: "4",
        fill: "#e08f17",
        stroke: "#062915",
        strokeWidth: "3",
      }),
      [0, 1, 2, 3].map((i) =>
        /* @__PURE__ */ jsx4(
          "path",
          {
            d: `M${82 + 4} ${150 + i * 24} H${238 - 4}`,
            stroke: "#fcc062",
            strokeWidth: "6",
            strokeLinecap: "round",
            opacity: "0.9",
          },
          i,
        ),
      ),
      Array.from({ length: 14 }, (_, i) =>
        /* @__PURE__ */ jsx4(
          "path",
          {
            d: `M${90 + i * 10.5} 252 v20`,
            stroke: "#824413",
            strokeWidth: "1.6",
            opacity: "0.7",
          },
          i,
        ),
      ),
      /* @__PURE__ */ jsx4("path", {
        d: "M160 100 V240",
        stroke: "#fff8eb",
        strokeWidth: "2.5",
        strokeDasharray: "6 6",
        className: "stitch-line",
        fill: "none",
      }),
      /* @__PURE__ */ jsx4("path", {
        d: "M30 120 L55 150 M290 120 L265 150",
        stroke: "#fff8eb",
        strokeWidth: "2.5",
        strokeDasharray: "6 6",
        className: "stitch-line",
        fill: "none",
      }),
    ],
  });
}
function Home() {
  const c = useCompany();
  const [nav, setNav] = useState3(false);
  const [scrolled, setScrolled] = useState3(false);
  const [progress, setProgress] = useState3(0);
  const [active, setActive] = useState3("");
  const [svc, setSvc] = useState3(0);
  const [hoverSvc, setHoverSvc] = useState3(false);
  const [perView, setPerView] = useState3(3);
  const [wheel, setWheel] = useState3(0);
  const [faq, setFaq] = useState3(0);
  const [msg, setMsg] = useState3({
    name: "",
    company: "",
    email: "",
    text: "",
  });
  const [msgErr, setMsgErr] = useState3({});
  const heroPhoto = useRef(null);
  useEffect4(() => {
    const f = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? (y / h) * 100 : 0);
      if (heroPhoto.current && y < 900)
        heroPhoto.current.style.transform = `translateY(${y * 0.07}px)`;
    };
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect4(() => {
    const r = () =>
      setPerView(
        window.innerWidth < 768 ? 1 : window.innerWidth < 1100 ? 2 : 3,
      );
    r();
    window.addEventListener("resize", r);
    return () => window.removeEventListener("resize", r);
  }, []);
  useEffect4(() => {
    const t = setInterval(
      () => setWheel((w2) => (w2 + 1) % PORTFOLIO.steps.length),
      3200,
    );
    return () => clearInterval(t);
  }, []);
  const maxSvc = Math.max(0, PORTFOLIO.services.length - perView);
  useEffect4(() => {
    if (hoverSvc) return void 0;
    const t = setInterval(() => setSvc((s) => (s >= maxSvc ? 0 : s + 1)), 4500);
    return () => clearInterval(t);
  }, [hoverSvc, maxSvc]);
  useEffect4(() => {
    setSvc((s) => Math.min(s, maxSvc));
  }, [maxSvc]);
  useEffect4(() => {
    const ids = [
      "about",
      "products",
      "services",
      "process",
      "why",
      "faq",
      "contact",
    ];
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        }),
      { rootMargin: "-40% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  const links = [
    ["About", "about"],
    ["Products", "products"],
    ["Services", "services"],
    ["How we work", "process"],
    ["Why us", "why"],
    ["FAQ", "faq"],
    ["Contact", "contact"],
  ];
  const contacts = [
    [FiMapPin, "US office", c.usOffice, c.usPhone],
    [FiMapPin, "Bangladesh office", c.bdOffice, c.phone],
    [FiGlobe, "Online", c.website, c.email],
  ].filter(([, , a, p]) => a || p);
  const stats = [
    [2, "Offices", "United States and Bangladesh"],
    [
      PORTFOLIO.products.length,
      "Product ranges",
      "Tops, bottoms, dresses, knitwear",
    ],
    [PORTFOLIO.services.length, "Services", "Design to shipment documents"],
    [PORTFOLIO.steps.length, "Steps", "From brief to shipment"],
  ];
  const sendMessage = (e) => {
    e.preventDefault();
    const err = {};
    if (!msg.name.trim()) err.name = "Enter your name.";
    if (!msg.company.trim()) err.company = "Enter your company.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(msg.email.trim()))
      err.email = "Enter a valid email address.";
    if (!msg.text.trim()) err.text = "Write a short message.";
    setMsgErr(err);
    if (Object.keys(err).length) return;
    const body = `Name: ${msg.name}
Company: ${msg.company}
Email: ${msg.email}

${msg.text}`;
    window.location.href = `mailto:${c.email}?subject=${encodeURIComponent(`Inquiry from ${msg.company}`)}&body=${encodeURIComponent(body)}`;
  };
  const input =
    "w-full rounded-xl border border-navy-700 bg-navy-900 px-4 py-3 text-sm text-white placeholder:text-ink-400 outline-none transition focus:border-accent-400";
  return /* @__PURE__ */ jsxs3("div", {
    className: "min-h-screen bg-white text-ink-800",
    children: [
      /* @__PURE__ */ jsx4("div", {
        className: "fixed inset-x-0 top-0 z-[60] h-1",
        children: /* @__PURE__ */ jsx4("div", {
          className: "h-full bg-accent-400 transition-[width] duration-100",
          style: { width: `${progress}%` },
        }),
      }),
      /* @__PURE__ */ jsxs3("header", {
        className: `fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "border-b border-ink-100 bg-white shadow-sm" : "bg-transparent"}`,
        children: [
          /* @__PURE__ */ jsxs3("div", {
            className:
              "mx-auto flex max-w-7xl items-center justify-between px-5 py-3",
            children: [
              /* @__PURE__ */ jsxs3("a", {
                href: "#top",
                className: "flex items-center gap-3",
                children: [
                  /* @__PURE__ */ jsx4("span", {
                    className:
                      "flex h-12 items-center rounded-xl bg-white px-2",
                    children: /* @__PURE__ */ jsx4("img", {
                      src: c.logo || "/brand/farriz-logo.png",
                      alt: c.name,
                      className: "h-10 w-auto",
                    }),
                  }),
                  /* @__PURE__ */ jsx4("span", {
                    className: `hidden font-display text-lg font-extrabold sm:block ${scrolled ? "text-brand-800" : "text-white"}`,
                    children: c.name,
                  }),
                ],
              }),
              /* @__PURE__ */ jsx4("nav", {
                className: "hidden items-center gap-1 lg:flex",
                children: links.map(([l, id]) =>
                  /* @__PURE__ */ jsx4(
                    "a",
                    {
                      href: `#${id}`,
                      className: `rounded-lg px-3 py-2 text-sm font-semibold transition-colors duration-200 ${active === id ? (scrolled ? "bg-brand-50 text-brand-700" : "bg-white/20 text-white") : scrolled ? "text-ink-700 hover:bg-brand-50 hover:text-brand-700" : "text-white/90 hover:bg-white/10"}`,
                      children: l,
                    },
                    l,
                  ),
                ),
              }),
              /* @__PURE__ */ jsxs3("div", {
                className: "flex items-center gap-2",
                children: [
                  /* @__PURE__ */ jsxs3(Link, {
                    to: "/login",
                    className: "btn btn-accent",
                    children: [/* @__PURE__ */ jsx4(FiLogIn, {}), " Sign in"],
                  }),
                  /* @__PURE__ */ jsx4("button", {
                    className: `btn-icon lg:hidden ${scrolled ? "" : "text-white hover:bg-white/10"}`,
                    onClick: () => setNav((n2) => !n2),
                    "aria-label": "Menu",
                    children: nav
                      ? /* @__PURE__ */ jsx4(FiX, { size: 22 })
                      : /* @__PURE__ */ jsx4(FiMenu, { size: 22 }),
                  }),
                ],
              }),
            ],
          }),
          nav &&
            /* @__PURE__ */ jsx4("nav", {
              className:
                "animate-fade-in border-t border-ink-100 bg-white px-5 py-3 lg:hidden",
              children: links.map(([l, id]) =>
                /* @__PURE__ */ jsx4(
                  "a",
                  {
                    href: `#${id}`,
                    onClick: () => setNav(false),
                    className:
                      "block rounded-lg px-3 py-2.5 text-sm font-semibold text-ink-700 hover:bg-brand-50",
                    children: l,
                  },
                  l,
                ),
              ),
            }),
        ],
      }),
      /* @__PURE__ */ jsxs3("section", {
        id: "top",
        className:
          "relative overflow-hidden bg-brand-900 pb-24 pt-32 text-white",
        children: [
          /* @__PURE__ */ jsx4(KnitPattern, { id: "hero-knit" }),
          /* @__PURE__ */ jsx4("div", {
            className:
              "absolute -right-24 -top-24 h-96 w-96 animate-spin-slow rounded-full border-[28px] border-accent-500/20",
          }),
          /* @__PURE__ */ jsx4("div", {
            className:
              "absolute -bottom-32 -left-20 h-80 w-80 rounded-full border-[24px] border-brand-500/30",
          }),
          /* @__PURE__ */ jsxs3("div", {
            className:
              "relative mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2",
            children: [
              /* @__PURE__ */ jsxs3("div", {
                className: "animate-fade-up",
                children: [
                  /* @__PURE__ */ jsx4(Eyebrow, {
                    light: true,
                    children: PORTFOLIO.hero.eyebrow,
                  }),
                  /* @__PURE__ */ jsx4("h1", {
                    className:
                      "font-display text-4xl font-extrabold leading-[1.1] sm:text-5xl lg:text-6xl",
                    children: PORTFOLIO.hero.title,
                  }),
                  /* @__PURE__ */ jsx4("p", {
                    className:
                      "mt-5 max-w-xl text-base leading-relaxed text-brand-100 sm:text-lg",
                    children: PORTFOLIO.hero.text,
                  }),
                  /* @__PURE__ */ jsxs3("div", {
                    className: "mt-8 flex flex-wrap gap-3",
                    children: [
                      /* @__PURE__ */ jsxs3("a", {
                        href: "#contact",
                        className: "btn btn-accent px-6 py-3 text-base",
                        children: [
                          PORTFOLIO.hero.cta1,
                          " ",
                          /* @__PURE__ */ jsx4(FiArrowRight, {}),
                        ],
                      }),
                      /* @__PURE__ */ jsxs3(Link, {
                        to: "/login",
                        className:
                          "btn border border-white/40 px-6 py-3 text-base text-white hover:bg-white hover:text-brand-800",
                        children: [
                          /* @__PURE__ */ jsx4(FiLogIn, {}),
                          " ",
                          PORTFOLIO.hero.cta2,
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              /* @__PURE__ */ jsx4("div", {
                className: "animate-scale-in",
                children: /* @__PURE__ */ jsxs3("div", {
                  ref: heroPhoto,
                  className: "relative will-change-transform",
                  children: [
                    /* @__PURE__ */ jsx4(Photo, {
                      name: "hero",
                      w: 1100,
                      className:
                        "h-80 rounded-3xl border-4 border-white/25 shadow-2xl sm:h-[27rem]",
                    }),
                    /* @__PURE__ */ jsx4("div", {
                      className:
                        "absolute -bottom-8 -left-4 w-36 rounded-2xl bg-white p-3 shadow-xl sm:-left-8 sm:w-44",
                      children: /* @__PURE__ */ jsx4(SweaterArt, {}),
                    }),
                    /* @__PURE__ */ jsxs3("div", {
                      className:
                        "absolute -right-2 top-6 animate-float rounded-xl bg-white px-4 py-2.5 text-navy-900 shadow-lg sm:-right-5",
                      children: [
                        /* @__PURE__ */ jsx4("b", {
                          className: "block font-display text-sm",
                          children: "Style to shipment",
                        }),
                        /* @__PURE__ */ jsx4("span", {
                          className: "text-[11px] text-ink-500",
                          children: "in one connected record",
                        }),
                      ],
                    }),
                  ],
                }),
              }),
            ],
          }),
        ],
      }),
      /* @__PURE__ */ jsx4("section", {
        className: "relative z-10 mx-auto -mt-10 max-w-7xl px-5",
        children: /* @__PURE__ */ jsx4("div", {
          className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
          children: PORTFOLIO.highlights.map((h, i) =>
            /* @__PURE__ */ jsx4(
              Reveal,
              {
                delay: i * 90,
                children: /* @__PURE__ */ jsxs3("div", {
                  className:
                    "card card-hover flex items-center gap-3 border-brand-100 p-4",
                  children: [
                    /* @__PURE__ */ jsx4("span", {
                      className:
                        "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white",
                      children: /* @__PURE__ */ jsx4(Icon, {
                        name: h.icon,
                        size: 22,
                      }),
                    }),
                    /* @__PURE__ */ jsxs3("span", {
                      children: [
                        /* @__PURE__ */ jsx4("b", {
                          className: "block font-display text-sm text-navy-900",
                          children: h.title,
                        }),
                        /* @__PURE__ */ jsx4("span", {
                          className: "text-xs text-ink-500",
                          children: h.text,
                        }),
                      ],
                    }),
                  ],
                }),
              },
              h.title,
            ),
          ),
        }),
      }),
      /* @__PURE__ */ jsxs3("section", {
        id: "about",
        className:
          "mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 lg:grid-cols-2",
        children: [
          /* @__PURE__ */ jsx4(Reveal, {
            from: "left",
            children: /* @__PURE__ */ jsxs3("div", {
              className: "relative",
              children: [
                /* @__PURE__ */ jsx4(Photo, {
                  name: "about",
                  w: 1e3,
                  className: "h-80 rounded-3xl sm:h-[28rem]",
                }),
                /* @__PURE__ */ jsxs3("div", {
                  className:
                    "absolute -bottom-10 -right-2 flex h-40 w-40 items-center justify-center sm:-right-6 sm:h-48 sm:w-48",
                  children: [
                    /* @__PURE__ */ jsx4("div", {
                      className: "absolute inset-0 animate-spin-slow",
                      children: [
                        "GiTShirt",
                        "GiTrousers",
                        "GiYarn",
                        "GiSewingMachine",
                        "GiRolledCloth",
                        "GiSewingNeedle",
                        "FiTriangle",
                        "FiMoon",
                      ].map((n2, i, a) => {
                        const ang = (i / a.length) * 2 * Math.PI;
                        return /* @__PURE__ */ jsx4(
                          "span",
                          {
                            className:
                              "absolute flex h-9 w-9 items-center justify-center rounded-full border border-accent-200 bg-accent-50 text-accent-700 shadow",
                            style: {
                              left: `calc(50% + ${Math.cos(ang) * 44}% - 1.125rem)`,
                              top: `calc(50% + ${Math.sin(ang) * 44}% - 1.125rem)`,
                            },
                            children: /* @__PURE__ */ jsx4("span", {
                              className: "animate-spin-slow",
                              style: { animationDirection: "reverse" },
                              children: /* @__PURE__ */ jsx4(Icon, {
                                name: n2,
                                size: 17,
                              }),
                            }),
                          },
                          n2,
                        );
                      }),
                    }),
                    /* @__PURE__ */ jsx4("div", {
                      className:
                        "flex h-24 w-24 items-center justify-center rounded-full bg-white shadow-xl sm:h-28 sm:w-28",
                      children: /* @__PURE__ */ jsx4("img", {
                        src: c.logo || "/brand/farriz-logo.png",
                        alt: "",
                        className: "h-14 w-auto sm:h-16",
                      }),
                    }),
                  ],
                }),
              ],
            }),
          }),
          /* @__PURE__ */ jsxs3(Reveal, {
            from: "right",
            children: [
              /* @__PURE__ */ jsx4(Eyebrow, { children: "About us" }),
              /* @__PURE__ */ jsx4(Title, { children: PORTFOLIO.about.title }),
              PORTFOLIO.about.paras.map((t) =>
                /* @__PURE__ */ jsx4(
                  "p",
                  {
                    className: "mt-4 text-[15px] leading-relaxed text-ink-600",
                    children: t,
                  },
                  t,
                ),
              ),
              /* @__PURE__ */ jsx4("ul", {
                className: "mt-5 grid gap-2 sm:grid-cols-2",
                children: PORTFOLIO.about.points.map((x) =>
                  /* @__PURE__ */ jsxs3(
                    "li",
                    {
                      className:
                        "flex items-start gap-2 text-sm font-medium text-ink-700",
                      children: [
                        /* @__PURE__ */ jsx4("span", {
                          className:
                            "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white",
                          children: /* @__PURE__ */ jsx4(FiCheck, { size: 12 }),
                        }),
                        x,
                      ],
                    },
                    x,
                  ),
                ),
              }),
            ],
          }),
        ],
      }),
      /* @__PURE__ */ jsxs3("section", {
        className: "relative overflow-hidden bg-navy-950 py-14 text-white",
        children: [
          /* @__PURE__ */ jsx4(KnitPattern, { id: "stats", opacity: 0.04 }),
          /* @__PURE__ */ jsx4("div", {
            className:
              "relative mx-auto grid max-w-7xl gap-6 px-5 sm:grid-cols-2 lg:grid-cols-4",
            children: stats.map(([n2, t, s], i) =>
              /* @__PURE__ */ jsx4(
                Reveal,
                {
                  delay: i * 100,
                  from: "zoom",
                  children: /* @__PURE__ */ jsxs3("div", {
                    className:
                      "rounded-2xl border border-navy-700 bg-navy-900 p-6 text-center",
                    children: [
                      /* @__PURE__ */ jsx4("p", {
                        className:
                          "font-display text-5xl font-extrabold text-accent-300",
                        children: /* @__PURE__ */ jsx4(CountUp, { to: n2 }),
                      }),
                      /* @__PURE__ */ jsx4("p", {
                        className: "mt-1 font-display text-sm font-bold",
                        children: t,
                      }),
                      /* @__PURE__ */ jsx4("p", {
                        className: "mt-0.5 text-xs text-ink-300",
                        children: s,
                      }),
                    ],
                  }),
                },
                t,
              ),
            ),
          }),
        ],
      }),
      /* @__PURE__ */ jsx4("section", {
        id: "products",
        className: "bg-brand-50 py-24",
        children: /* @__PURE__ */ jsxs3("div", {
          className: "mx-auto max-w-7xl px-5",
          children: [
            /* @__PURE__ */ jsxs3(Reveal, {
              children: [
                /* @__PURE__ */ jsx4(Eyebrow, { children: "What we make" }),
                /* @__PURE__ */ jsx4(Title, {
                  center: true,
                  children: "Our products",
                }),
              ],
            }),
            /* @__PURE__ */ jsx4("div", {
              className:
                "mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4",
              children: PORTFOLIO.products.map(([ic, name, ph], i) =>
                /* @__PURE__ */ jsx4(
                  Reveal,
                  {
                    delay: (i % 4) * 80,
                    children: /* @__PURE__ */ jsxs3("div", {
                      className:
                        "group relative cursor-default overflow-hidden rounded-2xl border border-brand-100 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-500 hover:shadow-xl",
                      children: [
                        /* @__PURE__ */ jsxs3("div", {
                          className: "relative aspect-square overflow-hidden",
                          children: [
                            /* @__PURE__ */ jsx4("div", {
                              className:
                                "h-full w-full transition-transform duration-700 group-hover:scale-110",
                              children: /* @__PURE__ */ jsx4(Photo, {
                                name: ph,
                                w: 600,
                                className: "h-full w-full",
                              }),
                            }),
                            /* @__PURE__ */ jsx4("div", {
                              className:
                                "absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100",
                            }),
                            /* @__PURE__ */ jsx4("span", {
                              className:
                                "absolute left-3 top-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-brand-700 shadow transition-all duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-accent-400 group-hover:text-navy-950",
                              children: /* @__PURE__ */ jsx4(Icon, {
                                name: ic,
                                size: 20,
                              }),
                            }),
                          ],
                        }),
                        /* @__PURE__ */ jsx4("p", {
                          className:
                            "px-3 py-3 font-display text-sm font-bold text-navy-900 transition-colors group-hover:text-brand-700",
                          children: name,
                        }),
                      ],
                    }),
                  },
                  name,
                ),
              ),
            }),
          ],
        }),
      }),
      /* @__PURE__ */ jsxs3("section", {
        id: "services",
        className: "mx-auto max-w-7xl px-5 py-24",
        onMouseEnter: () => setHoverSvc(true),
        onMouseLeave: () => setHoverSvc(false),
        children: [
          /* @__PURE__ */ jsxs3("div", {
            className: "mb-10 flex flex-wrap items-end justify-between gap-4",
            children: [
              /* @__PURE__ */ jsxs3(Reveal, {
                children: [
                  /* @__PURE__ */ jsx4(Eyebrow, { children: "What we do" }),
                  /* @__PURE__ */ jsx4(Title, { children: "Our services" }),
                ],
              }),
              /* @__PURE__ */ jsxs3("div", {
                className: "flex gap-2",
                children: [
                  /* @__PURE__ */ jsx4("button", {
                    className: "btn btn-outline h-11 w-11 rounded-full p-0",
                    onClick: () => setSvc((s) => (s <= 0 ? maxSvc : s - 1)),
                    "aria-label": "Previous",
                    children: /* @__PURE__ */ jsx4(FiChevronLeft, {}),
                  }),
                  /* @__PURE__ */ jsx4("button", {
                    className: "btn btn-primary h-11 w-11 rounded-full p-0",
                    onClick: () => setSvc((s) => (s >= maxSvc ? 0 : s + 1)),
                    "aria-label": "Next",
                    children: /* @__PURE__ */ jsx4(FiChevronRight, {}),
                  }),
                ],
              }),
            ],
          }),
          /* @__PURE__ */ jsx4("div", {
            className: "overflow-hidden",
            children: /* @__PURE__ */ jsx4("div", {
              className: "flex transition-transform duration-500 ease-out",
              style: { transform: `translateX(-${svc * (100 / perView)}%)` },
              children: PORTFOLIO.services.map((s, i) =>
                /* @__PURE__ */ jsx4(
                  "div",
                  {
                    className: "shrink-0 px-2",
                    style: { width: `${100 / perView}%` },
                    children: /* @__PURE__ */ jsxs3("div", {
                      className: "card card-hover group h-full overflow-hidden",
                      children: [
                        /* @__PURE__ */ jsxs3("div", {
                          className: "relative h-44 overflow-hidden",
                          children: [
                            /* @__PURE__ */ jsx4("div", {
                              className:
                                "h-full w-full transition-transform duration-700 group-hover:scale-110",
                              children: /* @__PURE__ */ jsx4(Photo, {
                                name: s.photo,
                                w: 800,
                                className: "h-full w-full",
                              }),
                            }),
                            /* @__PURE__ */ jsx4("span", {
                              className: `absolute -bottom-6 left-5 flex h-14 w-14 items-center justify-center rounded-2xl border-4 border-white ${["bg-brand-600", "bg-accent-500", "bg-teal-600", "bg-navy-800"][i % 4]} text-white`,
                              children: /* @__PURE__ */ jsx4(Icon, {
                                name: s.icon,
                                size: 24,
                              }),
                            }),
                          ],
                        }),
                        /* @__PURE__ */ jsxs3("div", {
                          className: "p-6 pt-9",
                          children: [
                            /* @__PURE__ */ jsx4("h3", {
                              className:
                                "font-display text-lg font-bold text-navy-900",
                              children: s.title,
                            }),
                            /* @__PURE__ */ jsx4("p", {
                              className:
                                "mt-2 text-sm leading-relaxed text-ink-600",
                              children: s.text,
                            }),
                          ],
                        }),
                      ],
                    }),
                  },
                  s.title,
                ),
              ),
            }),
          }),
          /* @__PURE__ */ jsx4("div", {
            className: "mt-6 flex justify-center gap-2",
            children: Array.from({ length: maxSvc + 1 }, (_, i) =>
              /* @__PURE__ */ jsx4(
                "button",
                {
                  onClick: () => setSvc(i),
                  "aria-label": `Show services from ${i + 1}`,
                  className: `h-2 rounded-full transition-all duration-300 ${svc === i ? "w-8 bg-brand-600" : "w-2 bg-ink-200"}`,
                },
                i,
              ),
            ),
          }),
        ],
      }),
      /* @__PURE__ */ jsx4("section", {
        className: "bg-navy-950 py-24 text-white",
        children: /* @__PURE__ */ jsxs3("div", {
          className: "relative mx-auto max-w-7xl px-5",
          children: [
            /* @__PURE__ */ jsxs3(Reveal, {
              children: [
                /* @__PURE__ */ jsx4(Eyebrow, {
                  light: true,
                  children: "How we work with buyers",
                }),
                /* @__PURE__ */ jsx4(Title, {
                  light: true,
                  children: "What makes the difference",
                }),
              ],
            }),
            /* @__PURE__ */ jsx4("div", {
              className: "mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
              children: PORTFOLIO.advantages.map((a, i) =>
                /* @__PURE__ */ jsx4(
                  Reveal,
                  {
                    delay: i * 100,
                    children: /* @__PURE__ */ jsxs3("div", {
                      className: `h-full rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1.5 ${TONE[a.tone]}`,
                      children: [
                        /* @__PURE__ */ jsx4("span", {
                          className:
                            "mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white",
                          children: /* @__PURE__ */ jsx4(Icon, {
                            name: a.icon,
                            size: 24,
                          }),
                        }),
                        /* @__PURE__ */ jsx4("h3", {
                          className:
                            "font-display text-base font-extrabold text-navy-900",
                          children: a.title,
                        }),
                        /* @__PURE__ */ jsx4("p", {
                          className: "mt-1.5 text-sm text-ink-700",
                          children: a.text,
                        }),
                      ],
                    }),
                  },
                  a.title,
                ),
              ),
            }),
          ],
        }),
      }),
      /* @__PURE__ */ jsxs3("section", {
        id: "process",
        className:
          "mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 lg:grid-cols-2",
        children: [
          /* @__PURE__ */ jsx4(Reveal, {
            from: "left",
            children: /* @__PURE__ */ jsxs3("svg", {
              viewBox: "0 0 300 300",
              className: "mx-auto w-full max-w-sm",
              role: "img",
              "aria-label": "Our process wheel",
              children: [
                PORTFOLIO.steps.map((s, i) => {
                  const a0 =
                    (i / PORTFOLIO.steps.length) * 2 * Math.PI - Math.PI / 2;
                  const a1 =
                    ((i + 1) / PORTFOLIO.steps.length) * 2 * Math.PI -
                    Math.PI / 2;
                  const R2 = 140;
                  const r = 62;
                  const p = (R22, a) =>
                    `${150 + R22 * Math.cos(a)},${150 + R22 * Math.sin(a)}`;
                  const mid = (a0 + a1) / 2;
                  const on = i === wheel;
                  return /* @__PURE__ */ jsxs3(
                    "g",
                    {
                      onMouseEnter: () => setWheel(i),
                      className: "cursor-pointer",
                      children: [
                        /* @__PURE__ */ jsx4("path", {
                          d: `M${p(R2, a0)} A${R2} ${R2} 0 0 1 ${p(R2, a1)} L${p(r, a1)} A${r} ${r} 0 0 0 ${p(r, a0)}Z`,
                          fill: on
                            ? "#e08f17"
                            : [
                                "#0f8a3c",
                                "#0d6f33",
                                "#0c849c",
                                "#1f4179",
                                "#163060",
                                "#0e5a2c",
                              ][i],
                          stroke: "#fff",
                          strokeWidth: "3",
                          style: {
                            transition: "fill .4s, transform .4s",
                            transformOrigin: "150px 150px",
                            transform: on ? "scale(1.04)" : "scale(1)",
                          },
                        }),
                        /* @__PURE__ */ jsx4("text", {
                          x: 150 + 101 * Math.cos(mid),
                          y: 150 + 101 * Math.sin(mid) + 5,
                          textAnchor: "middle",
                          fontSize: "15",
                          fontWeight: "800",
                          fill: "#fff",
                          fontFamily: "Plus Jakarta Sans",
                          children: i + 1,
                        }),
                      ],
                    },
                    s.title,
                  );
                }),
                /* @__PURE__ */ jsx4("circle", {
                  cx: "150",
                  cy: "150",
                  r: "52",
                  fill: "#fff",
                  stroke: "#eceef2",
                  strokeWidth: "2",
                }),
                /* @__PURE__ */ jsx4("foreignObject", {
                  x: "104",
                  y: "104",
                  width: "92",
                  height: "92",
                  children: /* @__PURE__ */ jsxs3("div", {
                    className:
                      "flex h-full w-full flex-col items-center justify-center text-center",
                    children: [
                      /* @__PURE__ */ jsx4("span", {
                        className: "text-brand-700",
                        children: /* @__PURE__ */ jsx4(Icon, {
                          name: PORTFOLIO.steps[wheel].icon,
                          size: 28,
                        }),
                      }),
                      /* @__PURE__ */ jsx4("span", {
                        className:
                          "mt-1 px-1 text-[9px] font-extrabold uppercase leading-tight text-navy-900",
                        children: PORTFOLIO.steps[wheel].title,
                      }),
                    ],
                  }),
                }),
              ],
            }),
          }),
          /* @__PURE__ */ jsxs3(Reveal, {
            from: "right",
            children: [
              /* @__PURE__ */ jsx4(Eyebrow, { children: "How we work" }),
              /* @__PURE__ */ jsx4(Title, {
                children: "From brief to shipment, one connected flow",
              }),
              /* @__PURE__ */ jsx4("ol", {
                className: "mt-6 space-y-2.5",
                children: PORTFOLIO.steps.map((s, i) =>
                  /* @__PURE__ */ jsxs3(
                    "li",
                    {
                      onMouseEnter: () => setWheel(i),
                      className: `flex cursor-default items-center gap-3 rounded-xl border px-4 py-3 transition-all duration-300 ${wheel === i ? "translate-x-2 border-accent-400 bg-accent-50" : "border-ink-100 bg-white"}`,
                      children: [
                        /* @__PURE__ */ jsx4("span", {
                          className: `flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-sm font-extrabold text-white ${wheel === i ? "bg-accent-500" : "bg-brand-600"}`,
                          children: i + 1,
                        }),
                        /* @__PURE__ */ jsx4("b", {
                          className: "font-display text-sm text-navy-900",
                          children: s.title,
                        }),
                      ],
                    },
                    s.title,
                  ),
                ),
              }),
              /* @__PURE__ */ jsx4("div", {
                className:
                  "relative mt-5 h-44 overflow-hidden rounded-2xl border border-ink-100",
                children: PORTFOLIO.steps.map((s, i) =>
                  /* @__PURE__ */ jsx4(
                    "div",
                    {
                      className: `absolute inset-0 transition-opacity duration-700 ${wheel === i ? "opacity-100" : "opacity-0"}`,
                      children: /* @__PURE__ */ jsxs3(Photo, {
                        name: s.photo,
                        w: 900,
                        className: "h-full w-full",
                        children: [
                          /* @__PURE__ */ jsx4("div", {
                            className:
                              "absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/20 to-transparent",
                          }),
                          /* @__PURE__ */ jsxs3("p", {
                            className:
                              "absolute inset-x-0 bottom-0 p-4 text-sm text-white",
                            children: [
                              /* @__PURE__ */ jsxs3("b", {
                                className: "mb-0.5 block font-display",
                                children: ["Step ", i + 1, ": ", s.title],
                              }),
                              s.text,
                            ],
                          }),
                        ],
                      }),
                    },
                    s.title,
                  ),
                ),
              }),
            ],
          }),
        ],
      }),
      /* @__PURE__ */ jsx4("section", {
        id: "why",
        className: "bg-ink-50 py-24",
        children: /* @__PURE__ */ jsxs3("div", {
          className: "mx-auto max-w-7xl px-5",
          children: [
            /* @__PURE__ */ jsxs3(Reveal, {
              children: [
                /* @__PURE__ */ jsx4(Eyebrow, { children: "Our approach" }),
                /* @__PURE__ */ jsx4(Title, {
                  center: true,
                  children: "Why choose us",
                }),
              ],
            }),
            /* @__PURE__ */ jsx4("div", {
              className: "mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
              children: PORTFOLIO.why.map((w2, i) =>
                /* @__PURE__ */ jsx4(
                  Reveal,
                  {
                    delay: i * 90,
                    children: /* @__PURE__ */ jsxs3("div", {
                      className: "card card-hover h-full p-6 text-center",
                      children: [
                        /* @__PURE__ */ jsx4("span", {
                          className:
                            "mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-accent-100 text-accent-700",
                          children: /* @__PURE__ */ jsx4(Icon, {
                            name: w2.icon,
                            size: 26,
                          }),
                        }),
                        /* @__PURE__ */ jsx4("h3", {
                          className:
                            "font-display text-base font-bold text-navy-900",
                          children: w2.title,
                        }),
                        /* @__PURE__ */ jsx4("p", {
                          className: "mt-2 text-sm text-ink-600",
                          children: w2.text,
                        }),
                      ],
                    }),
                  },
                  w2.title,
                ),
              ),
            }),
          ],
        }),
      }),
      /* @__PURE__ */ jsxs3("section", {
        className: "mx-auto max-w-7xl px-5 py-20",
        children: [
          /* @__PURE__ */ jsx4(Reveal, {
            children: /* @__PURE__ */ jsx4(Title, {
              center: true,
              children: "Buyers we serve",
            }),
          }),
          /* @__PURE__ */ jsx4("div", {
            className: "mt-8 flex flex-wrap items-center justify-center gap-4",
            children: PORTFOLIO.buyers.map((b) =>
              /* @__PURE__ */ jsx4(
                "span",
                {
                  className:
                    "rounded-xl border border-ink-100 px-8 py-4 font-display text-lg font-extrabold tracking-wide text-ink-500 transition-colors duration-300 hover:border-brand-500 hover:text-brand-700",
                  children: b,
                },
                b,
              ),
            ),
          }),
          /* @__PURE__ */ jsx4("div", {
            className: "relative mt-10 overflow-hidden",
            children: /* @__PURE__ */ jsx4("div", {
              className: "flex w-max animate-marquee gap-3",
              children: [
                ...PORTFOLIO.markets,
                ...PORTFOLIO.markets,
                ...PORTFOLIO.markets,
                ...PORTFOLIO.markets,
              ].map((m, i) =>
                /* @__PURE__ */ jsxs3(
                  "span",
                  {
                    className: "pill pill-info px-4 py-2 text-xs",
                    children: [/* @__PURE__ */ jsx4(FiGlobe, {}), " ", m],
                  },
                  i,
                ),
              ),
            }),
          }),
        ],
      }),
      /* @__PURE__ */ jsxs3("section", {
        className: "relative overflow-hidden bg-brand-800 py-20 text-white",
        children: [
          /* @__PURE__ */ jsx4(Photo, {
            name: "compliance",
            w: 1600,
            className: "!absolute inset-0 h-full w-full",
            children: /* @__PURE__ */ jsx4("div", {
              className: "absolute inset-0 bg-brand-900/85",
            }),
          }),
          /* @__PURE__ */ jsx4(KnitPattern, { id: "cmp", opacity: 0.05 }),
          /* @__PURE__ */ jsxs3("div", {
            className:
              "relative mx-auto grid max-w-7xl items-center gap-8 px-5 lg:grid-cols-2",
            children: [
              /* @__PURE__ */ jsxs3(Reveal, {
                children: [
                  /* @__PURE__ */ jsx4(Eyebrow, {
                    light: true,
                    children: "Compliance-ready sourcing",
                  }),
                  /* @__PURE__ */ jsx4(Title, {
                    light: true,
                    children: "Quality and compliance, documented",
                  }),
                ],
              }),
              /* @__PURE__ */ jsx4(Reveal, {
                delay: 120,
                children: /* @__PURE__ */ jsx4("ul", {
                  className: "space-y-3",
                  children: PORTFOLIO.compliance.map((x) =>
                    /* @__PURE__ */ jsxs3(
                      "li",
                      {
                        className:
                          "flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3 text-sm font-medium backdrop-blur transition-transform duration-300 hover:translate-x-1",
                        children: [
                          /* @__PURE__ */ jsx4("span", {
                            className:
                              "flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-400 text-navy-950",
                            children: /* @__PURE__ */ jsx4(FiCheck, {}),
                          }),
                          x,
                        ],
                      },
                      x,
                    ),
                  ),
                }),
              }),
            ],
          }),
        ],
      }),
      /* @__PURE__ */ jsxs3("section", {
        id: "faq",
        className: "mx-auto max-w-4xl px-5 py-24",
        children: [
          /* @__PURE__ */ jsxs3(Reveal, {
            children: [
              /* @__PURE__ */ jsx4(Eyebrow, { children: "Questions" }),
              /* @__PURE__ */ jsx4(Title, {
                center: true,
                children: "Before you contact us",
              }),
            ],
          }),
          /* @__PURE__ */ jsx4("div", {
            className: "mt-10 space-y-3",
            children: PORTFOLIO.faq.map(([q, a], i) =>
              /* @__PURE__ */ jsx4(
                Reveal,
                {
                  delay: i * 60,
                  children: /* @__PURE__ */ jsxs3("div", {
                    className: `overflow-hidden rounded-2xl border transition-colors duration-300 ${faq === i ? "border-brand-400 bg-brand-50/50" : "border-ink-100 bg-white"}`,
                    children: [
                      /* @__PURE__ */ jsxs3("button", {
                        type: "button",
                        onClick: () => setFaq(faq === i ? -1 : i),
                        className:
                          "flex w-full items-center justify-between gap-4 px-5 py-4 text-left",
                        "aria-expanded": faq === i,
                        children: [
                          /* @__PURE__ */ jsx4("span", {
                            className:
                              "font-display text-sm font-bold text-navy-900 sm:text-base",
                            children: q,
                          }),
                          /* @__PURE__ */ jsx4(FiChevronDown, {
                            className: `shrink-0 text-brand-700 transition-transform duration-300 ${faq === i ? "rotate-180" : ""}`,
                          }),
                        ],
                      }),
                      /* @__PURE__ */ jsx4("div", {
                        className: `grid transition-all duration-300 ${faq === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`,
                        children: /* @__PURE__ */ jsx4("div", {
                          className: "overflow-hidden",
                          children: /* @__PURE__ */ jsx4("p", {
                            className:
                              "px-5 pb-5 text-sm leading-relaxed text-ink-600",
                            children: a,
                          }),
                        }),
                      }),
                    ],
                  }),
                },
                q,
              ),
            ),
          }),
        ],
      }),
      /* @__PURE__ */ jsxs3("section", {
        id: "contact",
        className: "relative overflow-hidden bg-navy-950 py-24 text-white",
        children: [
          /* @__PURE__ */ jsx4(KnitPattern, { id: "ct", opacity: 0.04 }),
          /* @__PURE__ */ jsxs3("div", {
            className: "relative mx-auto max-w-7xl px-5",
            children: [
              /* @__PURE__ */ jsx4(Reveal, {
                children: /* @__PURE__ */ jsxs3("div", {
                  className: "mx-auto max-w-2xl text-center",
                  children: [
                    /* @__PURE__ */ jsx4(Title, {
                      light: true,
                      center: true,
                      children: PORTFOLIO.cta.title,
                    }),
                    /* @__PURE__ */ jsx4("p", {
                      className: "mt-4 text-brand-100",
                      children: PORTFOLIO.cta.text,
                    }),
                  ],
                }),
              }),
              /* @__PURE__ */ jsxs3("div", {
                className: "mt-12 grid gap-8 lg:grid-cols-2",
                children: [
                  /* @__PURE__ */ jsxs3("div", {
                    className: "grid content-start gap-5",
                    children: [
                      contacts.map(([I2, t, a, p], i) =>
                        /* @__PURE__ */ jsx4(
                          Reveal,
                          {
                            delay: i * 90,
                            from: "left",
                            children: /* @__PURE__ */ jsx4("div", {
                              className:
                                "rounded-2xl border border-navy-700 bg-navy-900 p-5 transition-colors duration-300 hover:border-accent-400",
                              children: /* @__PURE__ */ jsxs3("div", {
                                className: "flex items-start gap-4",
                                children: [
                                  /* @__PURE__ */ jsx4("span", {
                                    className:
                                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-400 text-navy-950",
                                    children: /* @__PURE__ */ jsx4(I2, {
                                      size: 18,
                                    }),
                                  }),
                                  /* @__PURE__ */ jsxs3("div", {
                                    className: "min-w-0",
                                    children: [
                                      /* @__PURE__ */ jsx4("h3", {
                                        className: "font-display font-bold",
                                        children: t,
                                      }),
                                      a &&
                                        /* @__PURE__ */ jsx4("p", {
                                          className:
                                            "mt-1 text-sm text-ink-300",
                                          children: a,
                                        }),
                                      p &&
                                        /* @__PURE__ */ jsxs3("p", {
                                          className:
                                            "mt-2 flex items-center gap-2 text-sm font-semibold text-accent-300",
                                          children: [
                                            /* @__PURE__ */ jsx4(FiPhone, {
                                              size: 14,
                                            }),
                                            " ",
                                            p,
                                          ],
                                        }),
                                    ],
                                  }),
                                ],
                              }),
                            }),
                          },
                          t,
                        ),
                      ),
                      contacts.length === 0 &&
                        /* @__PURE__ */ jsx4("p", {
                          className:
                            "rounded-2xl border border-navy-700 bg-navy-900 p-5 text-sm text-ink-300",
                          children:
                            "Contact details will appear here once they are entered in the company settings.",
                        }),
                    ],
                  }),
                  c.email &&
                    /* @__PURE__ */ jsx4(Reveal, {
                      from: "right",
                      children: /* @__PURE__ */ jsxs3("form", {
                        onSubmit: sendMessage,
                        noValidate: true,
                        className:
                          "space-y-4 rounded-2xl border border-navy-700 bg-navy-900 p-6",
                        children: [
                          /* @__PURE__ */ jsx4("h3", {
                            className: "font-display text-lg font-bold",
                            children: "Send an inquiry",
                          }),
                          /* @__PURE__ */ jsxs3("div", {
                            className: "grid gap-4 sm:grid-cols-2",
                            children: [
                              /* @__PURE__ */ jsxs3("div", {
                                children: [
                                  /* @__PURE__ */ jsx4("input", {
                                    className: input,
                                    placeholder: "Your name",
                                    value: msg.name,
                                    onChange: (e) =>
                                      setMsg({ ...msg, name: e.target.value }),
                                  }),
                                  msgErr.name &&
                                    /* @__PURE__ */ jsx4("p", {
                                      className: "mt-1 text-xs text-rose-300",
                                      children: msgErr.name,
                                    }),
                                ],
                              }),
                              /* @__PURE__ */ jsxs3("div", {
                                children: [
                                  /* @__PURE__ */ jsx4("input", {
                                    className: input,
                                    placeholder: "Company",
                                    value: msg.company,
                                    onChange: (e) =>
                                      setMsg({
                                        ...msg,
                                        company: e.target.value,
                                      }),
                                  }),
                                  msgErr.company &&
                                    /* @__PURE__ */ jsx4("p", {
                                      className: "mt-1 text-xs text-rose-300",
                                      children: msgErr.company,
                                    }),
                                ],
                              }),
                            ],
                          }),
                          /* @__PURE__ */ jsxs3("div", {
                            children: [
                              /* @__PURE__ */ jsx4("input", {
                                type: "email",
                                className: input,
                                placeholder: "Email address",
                                value: msg.email,
                                onChange: (e) =>
                                  setMsg({ ...msg, email: e.target.value }),
                              }),
                              msgErr.email &&
                                /* @__PURE__ */ jsx4("p", {
                                  className: "mt-1 text-xs text-rose-300",
                                  children: msgErr.email,
                                }),
                            ],
                          }),
                          /* @__PURE__ */ jsxs3("div", {
                            children: [
                              /* @__PURE__ */ jsx4("textarea", {
                                rows: 5,
                                className: input,
                                placeholder:
                                  "Style, quantity, target price, delivery month\u2026",
                                value: msg.text,
                                onChange: (e) =>
                                  setMsg({ ...msg, text: e.target.value }),
                              }),
                              msgErr.text &&
                                /* @__PURE__ */ jsx4("p", {
                                  className: "mt-1 text-xs text-rose-300",
                                  children: msgErr.text,
                                }),
                            ],
                          }),
                          /* @__PURE__ */ jsxs3("button", {
                            type: "submit",
                            className:
                              "btn btn-accent w-full justify-center py-3 text-base",
                            children: [
                              /* @__PURE__ */ jsx4(FiSend, {}),
                              " Send by email",
                            ],
                          }),
                          /* @__PURE__ */ jsxs3("p", {
                            className: "text-center text-[11px] text-ink-400",
                            children: [
                              "This opens your email program with the message filled in, addressed to ",
                              c.email,
                              ".",
                            ],
                          }),
                        ],
                      }),
                    }),
                ],
              }),
            ],
          }),
        ],
      }),
      /* @__PURE__ */ jsx4("footer", {
        className: "border-t border-navy-800 bg-navy-950 py-8 text-ink-300",
        children: /* @__PURE__ */ jsxs3("div", {
          className:
            "mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5",
          children: [
            /* @__PURE__ */ jsxs3("div", {
              className: "flex items-center gap-3",
              children: [
                /* @__PURE__ */ jsx4("span", {
                  className: "flex h-11 items-center rounded-xl bg-white px-2",
                  children: /* @__PURE__ */ jsx4("img", {
                    src: c.logo || "/brand/farriz-logo.png",
                    alt: "",
                    className: "h-9 w-auto",
                  }),
                }),
                /* @__PURE__ */ jsxs3("div", {
                  children: [
                    /* @__PURE__ */ jsx4("p", {
                      className: "font-display text-sm font-bold text-white",
                      children: c.name,
                    }),
                    /* @__PURE__ */ jsxs3("p", {
                      className: "text-xs",
                      children: [
                        "\xA9 ",
                        /* @__PURE__ */ new Date().getFullYear(),
                        " All rights reserved.",
                      ],
                    }),
                  ],
                }),
              ],
            }),
            /* @__PURE__ */ jsxs3("div", {
              className: "flex items-center gap-3",
              children: [
                /* @__PURE__ */ jsx4("span", {
                  className: "text-[10px] uppercase tracking-widest",
                  children: TECH_PARTNER.line,
                }),
                /* @__PURE__ */ jsxs3("span", {
                  className:
                    "flex h-11 items-center gap-2 rounded-xl bg-white px-3",
                  children: [
                    /* @__PURE__ */ jsx4("img", {
                      src: TECH_PARTNER.logo,
                      alt: "",
                      className: "h-8 w-auto",
                    }),
                    /* @__PURE__ */ jsx4("b", {
                      className: "font-display text-sm text-navy-800",
                      children: TECH_PARTNER.name,
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      }),
      /* @__PURE__ */ jsx4("a", {
        href: "#top",
        "aria-label": "Back to top",
        className: `fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-accent-500 text-white shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-accent-600 ${scrolled ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`,
        children: /* @__PURE__ */ jsx4(FiArrowUp, { size: 20 }),
      }),
    ],
  });
}
var Eyebrow, Title, TONE;
var init_Home = __esm({
  "src/Pages/Home/Home.jsx"() {
    init_define_import_meta_env();
    init_portfolio();
    init_appConfig();
    init_useCompany();
    init_Icon();
    init_Photo();
    Eyebrow = ({ children, light }) =>
      /* @__PURE__ */ jsx4("p", {
        className: `mb-2 text-xs font-bold uppercase tracking-[0.22em] ${light ? "text-accent-300" : "text-accent-600"}`,
        children,
      });
    Title = ({ children, light, center }) =>
      /* @__PURE__ */ jsx4("h2", {
        className: `font-display text-3xl font-extrabold leading-tight sm:text-4xl ${light ? "text-white" : "text-navy-900"} ${center ? "text-center" : ""}`,
        children,
      });
    TONE = {
      brand: "bg-brand-50 text-brand-700 border-brand-200",
      accent: "bg-accent-50 text-accent-700 border-accent-200",
      teal: "bg-teal-50 text-teal-700 border-teal-200",
      navy: "bg-navy-50 text-navy-700 border-navy-200",
    };
  },
});

// src/Components/constants/schema/helpers.js
function entity(def) {
  return {
    module: "misc",
    icon: "FiFile",
    sections: [],
    grids: [],
    listColumns: [],
    filters: [],
    searchFields: [],
    print: { signatures: ["Prepared By", "Checked By", "Approved By"] },
    permissions: ["view", "create", "edit", "delete", "print", "approve"],
    ...def,
    titleField: def.titleField || def.autoNo?.field || "name",
  };
}
var T,
  A,
  N,
  M,
  P,
  D,
  S,
  R,
  I,
  F,
  B,
  E,
  PH,
  PW,
  C,
  CM,
  sec,
  col,
  gcol,
  grid,
  num,
  round,
  sumRows;
var init_helpers = __esm({
  "src/Components/constants/schema/helpers.js"() {
    init_define_import_meta_env();
    T = (key, label2, o = {}) => ({ key, label: label2, type: "text", ...o });
    A = (key, label2, o = {}) => ({
      key,
      label: label2,
      type: "textarea",
      span: 3,
      ...o,
    });
    N = (key, label2, o = {}) => ({ key, label: label2, type: "number", ...o });
    M = (key, label2, o = {}) => ({ key, label: label2, type: "money", ...o });
    P = (key, label2, o = {}) => ({
      key,
      label: label2,
      type: "percent",
      ...o,
    });
    D = (key, label2, o = {}) => ({ key, label: label2, type: "date", ...o });
    S = (key, label2, options, o = {}) => ({
      key,
      label: label2,
      type: "select",
      options,
      ...o,
    });
    R = (key, label2, ref, o = {}) => ({
      key,
      label: label2,
      type: "ref",
      ref,
      ...o,
    });
    I = (key, label2, o = {}) => ({ key, label: label2, type: "image", ...o });
    F = (key, label2, o = {}) => ({ key, label: label2, type: "file", ...o });
    B = (key, label2, o = {}) => ({ key, label: label2, type: "toggle", ...o });
    E = (key, label2, o = {}) => ({ key, label: label2, type: "email", ...o });
    PH = (key, label2, o = {}) => ({ key, label: label2, type: "tel", ...o });
    PW = (key, label2, o = {}) => ({
      key,
      label: label2,
      type: "password",
      ...o,
    });
    C = (key, label2, compute, o = {}) => ({
      key,
      label: label2,
      type: "number",
      compute,
      readOnly: true,
      ...o,
    });
    CM = (key, label2, compute, o = {}) => ({
      key,
      label: label2,
      type: "money",
      compute,
      readOnly: true,
      ...o,
    });
    sec = (title, fields, o = {}) => ({ title, fields, ...o });
    col = (key, label2, type = "text", o = {}) => ({
      key,
      label: label2,
      type,
      ...o,
    });
    gcol = {
      text: (k, l, o) => col(k, l, "text", o),
      num: (k, l, o) => col(k, l, "number", o),
      money: (k, l, o) => col(k, l, "money", o),
      pct: (k, l, o) => col(k, l, "percent", o),
      date: (k, l, o) => col(k, l, "date", o),
      sel: (k, l, options, o) => col(k, l, "select", { options, ...o }),
      ref: (k, l, ref, o) => col(k, l, "ref", { ref, ...o }),
      calc: (k, l, compute, o) =>
        col(k, l, "number", { compute, readOnly: true, ...o }),
      calcMoney: (k, l, compute, o) =>
        col(k, l, "money", { compute, readOnly: true, ...o }),
    };
    grid = (key, title, columns, o = {}) => ({ key, title, columns, ...o });
    num = (v) => {
      const n2 = parseFloat(v);
      return Number.isFinite(n2) ? n2 : 0;
    };
    round = (v, d = 2) =>
      Math.round((num(v) + Number.EPSILON) * 10 ** d) / 10 ** d;
    sumRows = (rows, key) =>
      (rows || []).reduce((s, r) => s + num(r?.[key]), 0);
  },
});

// src/Components/constants/schema/orderFields.js
var OF, inh, orderLink, ORDER_INHERIT_KEYS, orderSections;
var init_orderFields = __esm({
  "src/Components/constants/schema/orderFields.js"() {
    init_define_import_meta_env();
    init_helpers();
    OF = {
      orderNo: T("orderNo", "Order No.", {
        readOnly: true,
        placeholder: "Auto generated",
      }),
      poNo: T("poNo", "Buyer PO No.", { required: true }),
      orderTitle: T("orderTitle", "Order Title"),
      status: S("status", "Order Status", "orderStatus", { default: "Draft" }),
      buyerId: R("buyerId", "Buyer / Customer", "buyers", {
        required: true,
        quick: true,
      }),
      brand: T("brand", "Brand / Label"),
      dept: S("dept", "Department", "departments"),
      season: S("season", "Season", "seasons"),
      year: S("year", "Year", "years"),
      usMerchandiserId: R("usMerchandiserId", "US Merchandiser", "users", {
        refFilter: (u) => u.role === "us_office" || u.role === "admin",
      }),
      bdMerchandiserId: R("bdMerchandiserId", "BD Merchandiser", "users", {
        refFilter: (u) => u.role === "bd_office" || u.role === "admin",
      }),
      factoryId: R("factoryId", "Factory", "factories", { quick: true }),
      styleNo: T("styleNo", "Style No.", { required: true }),
      itemDescription: T("itemDescription", "Item Description / Fabrication", {
        span: 2,
      }),
      content: T("content", "Content / Composition"),
      gauge: S("gauge", "Gauge", "gauges"),
      yarnCount: T("yarnCount", "Yarn Count / Ends"),
      stitch: T("stitch", "Stitch"),
      ogWeight: T("ogWeight", "OG Weight", { placeholder: "e.g. 10 lbs / dz" }),
      gsm: T("gsm", "GSM"),
      fit: T("fit", "Fit"),
      colorWay: T("colorWay", "Colour(s)"),
      pantone: T("pantone", "Pantone"),
      sizeRange: T("sizeRange", "Size Range"),
      itemImage: I("itemImage", "Item Image / Picture"),
      currency: S("currency", "Currency", "currencies", { default: "USD" }),
      incoterm: S("incoterm", "Incoterm", "incoterms", { default: "FOB" }),
      paymentMode: S("paymentMode", "Payment Mode", "paymentModes"),
      paymentTerms: S("paymentTerms", "Payment Terms", "paymentTerms"),
      bankAccountId: R("bankAccountId", "Bank Account", "bankAccounts", {
        quick: true,
      }),
      contractDate: D("contractDate", "Contract Date"),
      expiryDate: D("expiryDate", "Expiry Date"),
      negotiationDays: N("negotiationDays", "Negotiation Period (days)", {
        default: 15,
      }),
      consignee: T("consignee", "Consignee"),
      notifyParty: T("notifyParty", "Notify Party"),
      portLoading: T("portLoading", "Port of Loading", {
        default: "Chattogram, Bangladesh",
      }),
      portDischarge: T("portDischarge", "Port of Discharge"),
      shipmentMode: S("shipmentMode", "Shipment Mode", "shipmentModes"),
      shipmentDate: D("shipmentDate", "Buyer Shipment Date"),
      factoryExDate: D("factoryExDate", "Factory Ex-factory Date"),
      inHandDate: D("inHandDate", "In-hand Date (US)"),
      specialInstruction: A("specialInstruction", "Special Instruction"),
      remarks: A("remarks", "Remarks"),
      // computed on the order itself; dependents may inherit them
      totalQty: N("totalQty", "Total Qty", { readOnly: true }),
      totalValue: N("totalValue", "Total Value", { readOnly: true }),
      avgPrice: N("avgPrice", "Average Unit Price", { readOnly: true }),
    };
    inh = (keys, overrides = {}) =>
      keys.map((k) => {
        const base = OF[k];
        if (!base) throw new Error(`Unknown order field: ${k}`);
        return {
          ...base,
          inherit: true,
          required: false,
          readOnly: false,
          ...(overrides[k] || {}),
        };
      });
    orderLink = (o = {}) =>
      R("orderId", "Order / PO", "orders", {
        required: true,
        orderLink: true,
        span: 2,
        ...o,
      });
    ORDER_INHERIT_KEYS = Object.keys(OF);
    orderSections = [
      sec("Order identity", [
        OF.orderNo,
        OF.poNo,
        OF.orderTitle,
        OF.status,
        OF.buyerId,
        OF.brand,
        OF.dept,
        OF.season,
        OF.year,
        OF.usMerchandiserId,
        OF.bdMerchandiserId,
        OF.factoryId,
      ]),
      sec("Product details", [
        OF.styleNo,
        OF.itemDescription,
        OF.content,
        OF.gauge,
        OF.yarnCount,
        OF.stitch,
        OF.ogWeight,
        OF.gsm,
        OF.fit,
        OF.colorWay,
        OF.pantone,
        OF.sizeRange,
        OF.itemImage,
      ]),
      sec("Commercial terms", [
        OF.currency,
        OF.incoterm,
        OF.paymentMode,
        OF.paymentTerms,
        OF.bankAccountId,
        OF.contractDate,
        OF.expiryDate,
        OF.negotiationDays,
        OF.consignee,
        OF.notifyParty,
        OF.portLoading,
        OF.portDischarge,
        OF.shipmentMode,
      ]),
      sec("Key dates", [OF.shipmentDate, OF.factoryExDate, OF.inHandDate]),
      sec("Notes", [OF.specialInstruction, OF.remarks]),
    ];
  },
});

// src/Components/constants/schema/entities.core.js
var entities_core_exports = {};
__export(entities_core_exports, {
  accessories: () => accessories,
  buyers: () => buyers,
  factories: () => factories,
  inquiries: () => inquiries,
  negotiations: () => negotiations,
  orders: () => orders,
  suppliers: () => suppliers,
  units: () => units,
  yarns: () => yarns,
});
var lineTotal,
  buyers,
  suppliers,
  factories,
  units,
  accessories,
  yarns,
  inquiries,
  negotiations,
  orders;
var init_entities_core = __esm({
  "src/Components/constants/schema/entities.core.js"() {
    init_define_import_meta_env();
    init_helpers();
    init_orderFields();
    lineTotal = (r) => round(num(r.qty) * num(r.unitPrice));
    buyers = entity({
      key: "buyers",
      slug: "buyers",
      module: "masters",
      label: "Buyer",
      plural: "Buyers",
      icon: "FiUsers",
      quick: true,
      autoNo: { field: "code", prefix: "BYR-", pad: 3 },
      display: (r) => r.name,
      statusField: "status",
      searchFields: ["code", "name", "brand", "contactPerson", "country"],
      listColumns: [
        "code",
        "name",
        "brand",
        "country",
        "contactPerson",
        "phone",
        "paymentTerms",
        "status",
      ],
      filters: ["country", "status"],
      sections: [
        sec("Buyer profile", [
          T("code", "Buyer Code", { readOnly: true, placeholder: "Auto" }),
          T("name", "Buyer / Company Name", { required: true, span: 2 }),
          T("brand", "Brands / Labels"),
          S("country", "Country", "countries"),
          T("city", "City"),
          A("address", "Address", { span: 3 }),
          I("logo", "Logo"),
        ]),
        sec("Contact & commercial", [
          T("contactPerson", "Contact Person"),
          E("email", "Email"),
          PH("phone", "Phone"),
          T("usOfficeRep", "US Office Representative"),
          S("currency", "Currency", "currencies", { default: "USD" }),
          S("paymentTerms", "Payment Terms", "paymentTerms"),
          N("creditDays", "Credit Days"),
          S("openingBalanceType", "Opening Balance Type", "balanceTypes"),
          M("openingBalance", "Opening Balance"),
          S("status", "Status", "activeStatus", { default: "Active" }),
          A("remarks", "Remarks"),
        ]),
      ],
    });
    suppliers = entity({
      key: "suppliers",
      slug: "suppliers",
      module: "masters",
      label: "Supplier",
      plural: "Suppliers",
      icon: "FiTruck",
      quick: true,
      autoNo: { field: "code", prefix: "SUP-", pad: 3 },
      display: (r) => r.name,
      statusField: "status",
      searchFields: ["code", "name", "category", "contactPerson"],
      listColumns: [
        "code",
        "name",
        "category",
        "country",
        "contactPerson",
        "phone",
        "status",
      ],
      filters: ["category", "status"],
      sections: [
        sec("Supplier profile", [
          T("code", "Supplier Code", { readOnly: true, placeholder: "Auto" }),
          T("name", "Supplier Name", { required: true, span: 2 }),
          S("category", "Category", "supplierTypes"),
          S("country", "Country", "countries", { default: "Bangladesh" }),
          A("address", "Address", { span: 3 }),
          I("logo", "Logo"),
        ]),
        sec("Contact & commercial", [
          T("contactPerson", "Contact Person"),
          E("email", "Email"),
          PH("phone", "Phone"),
          S("paymentTerms", "Payment Terms", "paymentTerms"),
          S("openingBalanceType", "Opening Balance Type", "balanceTypes"),
          M("openingBalance", "Opening Balance"),
          S("status", "Status", "activeStatus", { default: "Active" }),
          A("remarks", "Remarks"),
        ]),
      ],
    });
    factories = entity({
      key: "factories",
      slug: "factories",
      module: "masters",
      label: "Factory",
      plural: "Factories",
      icon: "GiSewingMachine",
      quick: true,
      autoNo: { field: "code", prefix: "FAC-", pad: 3 },
      display: (r) => r.name,
      statusField: "status",
      searchFields: ["code", "name", "contactPerson", "specialty"],
      listColumns: [
        "code",
        "name",
        "capacityPerMonth",
        "machines",
        "gauges",
        "complianceStatus",
        "rating",
        "status",
      ],
      filters: ["complianceStatus", "status"],
      sections: [
        sec("Factory profile", [
          T("code", "Factory Code", { readOnly: true, placeholder: "Auto" }),
          T("name", "Factory Name", { required: true, span: 2 }),
          A("address", "Address", { span: 3 }),
          T("contactPerson", "Contact Person"),
          E("email", "Email"),
          PH("phone", "Phone"),
        ]),
        sec("Capability", [
          N("capacityPerMonth", "Capacity (pcs / month)"),
          N("machines", "Flat-knit Machines"),
          T("gauges", "Gauges Available", { placeholder: "7GG, 12GG, 14GG" }),
          N("workers", "Workers"),
          N("leadTimeDays", "Standard Lead Time (days)"),
          N("moq", "MOQ (pcs / style)"),
          T("specialty", "Specialty"),
          S("complianceStatus", "Compliance Status", "complianceStatus", {
            default: "Not Audited",
          }),
          T("certifications", "Certifications / Audits"),
          S("rating", "Rating (1\u20135)", "rating"),
          S("status", "Status", "activeStatus", { default: "Active" }),
          A("bankDetails", "Bank Details"),
          A("remarks", "Remarks"),
        ]),
      ],
    });
    units = entity({
      key: "units",
      slug: "units",
      module: "masters",
      label: "Unit",
      plural: "Units",
      icon: "FiHash",
      quick: true,
      display: (r) => r.name,
      statusField: "status",
      searchFields: ["name"],
      listColumns: ["name", "status"],
      sections: [
        sec("Unit", [
          T("name", "Unit Name", { required: true }),
          S("status", "Status", "activeStatus", { default: "Active" }),
        ]),
      ],
    });
    accessories = entity({
      key: "accessories",
      slug: "accessories",
      module: "masters",
      label: "Accessory",
      plural: "Accessory List",
      icon: "GiSewingNeedle",
      display: (r) => r.name,
      statusField: "status",
      searchFields: ["name", "category", "description"],
      listColumns: [
        "name",
        "category",
        "unitId",
        "price",
        "description",
        "status",
      ],
      filters: ["category", "status"],
      sections: [
        sec("Accessory", [
          T("name", "Accessory Name", { required: true }),
          S("category", "Category", "accessoryTypes"),
          R("unitId", "Unit", "units", { quick: true }),
          M("price", "Unit Price"),
          S("status", "Status", "activeStatus", { default: "Active" }),
          A("description", "Description"),
        ]),
      ],
    });
    yarns = entity({
      key: "yarns",
      slug: "yarn-library",
      module: "masters",
      label: "Yarn / Material",
      plural: "Yarn & Material Library",
      icon: "GiYarn",
      autoNo: { field: "code", prefix: "YRN-", pad: 3 },
      display: (r) => `${r.code} \xB7 ${r.composition || r.name || ""}`,
      statusField: "status",
      searchFields: ["code", "name", "composition", "buyerRef", "color"],
      listColumns: [
        "swatch",
        "code",
        "composition",
        "yarnCount",
        "gaugeRange",
        "recycled",
        "buyerRef",
        "supplierId",
        "pricePerKg",
        "status",
      ],
      filters: ["supplierId", "status"],
      sections: [
        sec("Material", [
          T("code", "Code", { readOnly: true, placeholder: "Auto" }),
          T("name", "Name / Description"),
          T("composition", "Composition", {
            required: true,
            span: 2,
            placeholder: "48% Polyester (Recycled) / 32% Acrylic / 20% Nylon",
          }),
          B("recycled", "Recycled content"),
          T("yarnCount", "Yarn Count"),
          T("ply", "Ply"),
          T("gaugeRange", "Gauge Range"),
          T("color", "Colour"),
          I("swatch", "Swatch Photo"),
        ]),
        sec("Sourcing", [
          R("supplierId", "Supplier", "suppliers", { quick: true }),
          T("buyerRef", "Buyer Reference", {
            placeholder: "e.g. TJX Fall 2027",
          }),
          S("season", "Season", "seasons"),
          M("pricePerKg", "Price / Kg"),
          N("moq", "MOQ (kg)"),
          N("leadTimeDays", "Lead Time (days)"),
          S("status", "Status", "activeStatus", { default: "Active" }),
          A("remarks", "Remarks"),
        ]),
      ],
    });
    inquiries = entity({
      key: "inquiries",
      slug: "inquiries",
      module: "us",
      label: "Inquiry",
      plural: "Inquiries / Design Briefs",
      icon: "FiInbox",
      autoNo: { field: "inquiryNo", prefix: "INQ-", pad: 5 },
      display: (r) => `${r.inquiryNo} \xB7 ${r.styleRef || ""}`,
      statusField: "status",
      dateField: "date",
      searchFields: ["inquiryNo", "styleRef", "description", "brand"],
      listColumns: [
        "inquiryNo",
        "date",
        "buyerId",
        "brand",
        "styleRef",
        "season",
        "targetPrice",
        "targetQty",
        "assignedToId",
        "status",
      ],
      filters: ["buyerId", "status", "season"],
      sections: [
        sec("Inquiry", [
          T("inquiryNo", "Inquiry No.", {
            readOnly: true,
            placeholder: "Auto",
          }),
          D("date", "Received Date", { required: true }),
          S("status", "Status", "inquiryStatus", { default: "New" }),
          R("buyerId", "Buyer", "buyers", { required: true, quick: true }),
          T("brand", "Brand / Label"),
          S("dept", "Department", "departments"),
          S("season", "Season", "seasons"),
          S("year", "Year", "years"),
          R("assignedToId", "Assigned BD Merchandiser", "users", {
            refFilter: (u) => u.role === "bd_office" || u.role === "admin",
          }),
        ]),
        sec("Requirement", [
          T("styleRef", "Buyer Style Ref"),
          A("description", "Description / Design Brief", { span: 3 }),
          M("targetPrice", "Target Price (per pc)"),
          N("targetQty", "Target Qty"),
          D("targetDelivery", "Target Delivery"),
          F("techpackFile", "Tech Pack / Design File"),
          A("notes", "Notes"),
        ]),
      ],
      print: {
        title: "Buyer Inquiry / Design Brief",
        signatures: ["Received By (US Office)", "Assigned To (BD Office)"],
      },
    });
    negotiations = entity({
      key: "negotiations",
      slug: "negotiations",
      module: "us",
      label: "Price Negotiation",
      plural: "Price Negotiation Log",
      icon: "FiRepeat",
      autoNo: { field: "negNo", prefix: "NEG-", pad: 5 },
      display: (r) => `${r.negNo} \xB7 ${r.styleNo || ""}`,
      statusField: "status",
      dateField: "date",
      searchFields: ["negNo", "styleNo"],
      listColumns: [
        "negNo",
        "date",
        "buyerId",
        "styleNo",
        "qty",
        "ourPrice",
        "buyerCounter",
        "agreedPrice",
        "status",
      ],
      filters: ["buyerId", "status"],
      sections: [
        sec("Negotiation", [
          T("negNo", "Negotiation No.", {
            readOnly: true,
            placeholder: "Auto",
          }),
          D("date", "Date", { required: true }),
          R("inquiryId", "Inquiry", "inquiries"),
          R("orderId", "Order / PO (optional)", "orders", { orderLink: true }),
          R("buyerId", "Buyer", "buyers", { required: true }),
          T("styleNo", "Style No."),
          N("qty", "Qty"),
          M("ourPrice", "Our Latest Price"),
          M("buyerCounter", "Buyer Counter"),
          M("agreedPrice", "Agreed Price"),
          S("status", "Status", "negotiationStatus", { default: "Open" }),
          A("notes", "Notes"),
        ]),
      ],
      grids: [
        grid("rounds", "Negotiation Rounds", [
          gcol.date("date", "Date"),
          gcol.num("round", "Round"),
          gcol.money("ourPrice", "Our Price"),
          gcol.money("buyerCounter", "Buyer Counter"),
          gcol.calcMoney("gap", "Gap", (r) =>
            round(num(r.ourPrice) - num(r.buyerCounter)),
          ),
          gcol.text("by", "By"),
          gcol.text("notes", "Notes"),
        ]),
      ],
      print: {
        title: "Price Negotiation Record",
        signatures: ["Prepared By", "Reviewed By (BD Office)", "Approved By"],
      },
    });
    orders = entity({
      key: "orders",
      slug: "orders",
      module: "us",
      label: "Order (Buyer PO)",
      plural: "Orders / Buyer PO",
      icon: "FiShoppingCart",
      hub: true,
      autoNo: { field: "orderNo", prefix: "ORD-", pad: 5 },
      display: (r) => `${r.orderNo} \xB7 ${r.styleNo || ""}`,
      statusField: "status",
      dateField: "contractDate",
      searchFields: ["orderNo", "poNo", "styleNo", "itemDescription", "brand"],
      listColumns: [
        "itemImage",
        "orderNo",
        "poNo",
        "buyerId",
        "styleNo",
        "season",
        "totalQty",
        "totalValue",
        "shipmentDate",
        "factoryId",
        "status",
      ],
      filters: ["buyerId", "status", "season", "factoryId"],
      sections: [
        ...orderSections,
        sec("Order totals (auto)", [
          C("totalQty", "Total Qty", (v) => sumRows(v.lines, "qty")),
          CM("totalValue", "Total Value", (v) =>
            round(sumRows(v.lines, "total")),
          ),
          CM("avgPrice", "Average Unit Price", (v) => {
            const q = sumRows(v.lines, "qty");
            return q ? round(sumRows(v.lines, "total") / q, 3) : 0;
          }),
        ]),
      ],
      grids: [
        grid(
          "lines",
          "Style / Colour Lines",
          [
            gcol.text("style", "Style"),
            gcol.text("color", "Colour"),
            gcol.text("item", "Item Description"),
            gcol.date("shipDate", "Shipment Date"),
            gcol.num("qty", "Qty"),
            gcol.money("unitPrice", "Unit Price"),
            gcol.calcMoney("total", "Total Price", lineTotal),
          ],
          { totals: ["qty", "total"], min: 1 },
        ),
        grid(
          "sizes",
          "Size Breakdown (optional)",
          [
            gcol.text("style", "Style"),
            gcol.text("color", "Colour"),
            ...["XS", "S", "M", "L", "XL", "XXL", "1X", "2X", "3X"].map((s) =>
              gcol.num("s" + s, s),
            ),
            gcol.calc("rowTotal", "Total", (r) =>
              ["XS", "S", "M", "L", "XL", "XXL", "1X", "2X", "3X"].reduce(
                (a, s) => a + num(r["s" + s]),
                0,
              ),
            ),
          ],
          { totals: ["rowTotal"] },
        ),
      ],
      print: {
        title: "Buyer Purchase Order / Order Sheet",
        signatures: ["US Merchandiser", "BD Merchandiser", "Approved By"],
      },
    });
  },
});

// src/Components/constants/schema/entities.bd.js
var entities_bd_exports = {};
__export(entities_bd_exports, {
  TNA_TEMPLATE: () => TNA_TEMPLATE,
  accessoriesOrders: () => accessoriesOrders,
  blockPatterns: () => blockPatterns,
  boms: () => boms,
  bookings: () => bookings,
  btbLcs: () => btbLcs,
  budgets: () => budgets,
  commissionInvoices: () => commissionInvoices,
  compliance: () => compliance,
  costings: () => costings,
  debitCreditNotes: () => debitCreditNotes,
  documents: () => documents,
  factoryQuotations: () => factoryQuotations,
  inspections: () => inspections,
  labTests: () => labTests,
  measurements: () => measurements,
  ppMeetings: () => ppMeetings,
  purchaseOrders: () => purchaseOrders,
  salesContracts: () => salesContracts,
  samples: () => samples,
  shipments: () => shipments,
  styles: () => styles,
  techpacks: () => techpacks,
  tna: () => tna,
});
var lineAmount,
  styles,
  techpacks,
  boms,
  specNum,
  baseOf,
  gradeAt,
  measurements,
  blockPatterns,
  costings,
  budgets,
  bookings,
  factoryQuotations,
  salesContracts,
  btbLcs,
  purchaseOrders,
  accessoriesOrders,
  SIZE_KEYS,
  samples,
  TNA_TEMPLATE,
  tna,
  compliance,
  ppMeetings,
  inspections,
  labTests,
  shipments,
  commissionInvoices,
  debitCreditNotes,
  documents;
var init_entities_bd = __esm({
  "src/Components/constants/schema/entities.bd.js"() {
    init_define_import_meta_env();
    init_helpers();
    init_orderFields();
    lineAmount = (r) => round(num(r.qty) * num(r.unitPrice));
    styles = entity({
      key: "styles",
      slug: "styles",
      module: "bd",
      label: "Style",
      plural: "Style Master",
      icon: "GiTShirt",
      quick: true,
      autoNo: { field: "code", prefix: "STY-", pad: 4 },
      display: (r) =>
        `${r.styleNo}${r.description ? "   " + r.description : ""}`,
      statusField: "status",
      searchFields: ["styleNo", "description", "brand", "content"],
      listColumns: [
        "image",
        "styleNo",
        "description",
        "buyerId",
        "season",
        "category",
        "content",
        "gauge",
        "status",
      ],
      filters: ["buyerId", "category", "status", "season"],
      sections: [
        sec("Style identity", [
          T("code", "Style Code", { readOnly: true, placeholder: "Auto" }),
          T("styleNo", "Buyer Style No.", { required: true }),
          T("description", "Description", { span: 2 }),
          R("buyerId", "Buyer", "buyers", { quick: true }),
          T("brand", "Brand"),
          S("season", "Season", "seasons"),
          S("year", "Year", "years"),
          S("category", "Category", "categories"),
          I("image", "Style Picture"),
        ]),
        sec("Knit specification", [
          T("content", "Content"),
          S("gauge", "Gauge", "gauges"),
          T("yarnEnds", "Yarn / Ends"),
          T("stitch", "Stitch"),
          T("ogWeight", "OG Weight"),
          T("fit", "Fit"),
          T("colorways", "Colourways"),
          T("sizeRange", "Size Range"),
          T("baseSize", "Base Size (grading)"),
          S("status", "Status", "activeStatus", { default: "Active" }),
          A("notes", "Notes"),
        ]),
      ],
    });
    techpacks = entity({
      key: "techpacks",
      slug: "tech-packs",
      module: "bd",
      label: "Tech Pack",
      plural: "Tech Packs",
      icon: "FiFileText",
      autoNo: { field: "tpNo", prefix: "TP-", pad: 5 },
      display: (r) => `${r.tpNo} \xB7 ${r.styleNo || ""} ${r.version || ""}`,
      statusField: "status",
      dateField: "date",
      searchFields: ["tpNo", "styleNo", "itemDescription", "td"],
      listColumns: [
        "sketchFront",
        "tpNo",
        "orderId",
        "styleNo",
        "buyerId",
        "season",
        "version",
        "date",
        "status",
      ],
      filters: ["buyerId", "status"],
      sections: [
        sec("Document", [
          T("tpNo", "Tech Pack No.", { readOnly: true, placeholder: "Auto" }),
          orderLink(),
          T("version", "Version", { default: "V1" }),
          D("date", "Date"),
          S("status", "Status", "docStatus", { default: "Draft" }),
          T("td", "TD (Technical Designer)"),
          T("refNo", "Ref"),
        ]),
        sec(
          "Style (auto-filled from Order)",
          inh([
            "buyerId",
            "brand",
            "season",
            "year",
            "styleNo",
            "itemDescription",
            "content",
            "gauge",
            "yarnCount",
            "stitch",
            "ogWeight",
            "fit",
            "colorWay",
            "pantone",
            "sizeRange",
          ]),
        ),
        sec("Sketches", [
          I("sketchFront", "Front Sketch"),
          I("sketchBack", "Back Sketch"),
          I("detailImage", "Detail / Close-up"),
        ]),
        sec("Construction summary", [
          T("neckline", "Neckline"),
          T("shoulder", "Shoulder / Strap"),
          T("armhole", "Armhole / Sleeve"),
          T("bodyConstruction", "Body Construction"),
          T("hem", "Hem / Bottom"),
          T("cuff", "Cuff"),
          T("ribDetails", "Rib Details"),
          T("closure", "Closure / Buttons / Hardware"),
          T("seams", "Seams / Linking"),
          T("washFinish", "Wash / Finishing"),
          A("knitDownNotes", "Knit-down Notes"),
        ]),
        sec("Packing & labelling", [
          T("foldMethod", "Fold Method"),
          T("polyBag", "Poly Bag Spec"),
          T("cartonSpec", "Carton Spec"),
          T("countryOfOrigin", "Country of Origin", { default: "Bangladesh" }),
          A("careInstructions", "Care Instructions"),
          A("labelNotes", "Label Notes"),
          A("notes", "General Notes"),
        ]),
      ],
      grids: [
        grid("colorways", "Colourways", [
          gcol.text("color", "Colour"),
          gcol.text("pantone", "Pantone"),
          gcol.text("yarnComposition", "Yarn Composition"),
          gcol.text("yarnRef", "Yarn Ref"),
          gcol.text("stripeRepeat", "Stripe / Pattern Repeat"),
          gcol.num("qtyRatio", "Qty Ratio %"),
        ]),
        grid("construction", "Construction Details", [
          gcol.text("area", "Area"),
          gcol.text("detail", "Detail"),
          gcol.text("technique", "Stitch / Technique"),
          gcol.text("tolerance", "Tolerance"),
          gcol.text("notes", "Notes"),
        ]),
        grid("trims", "Trims & Labels", [
          gcol.sel("type", "Type", "accessoryTypes"),
          gcol.text("description", "Description"),
          gcol.ref("supplierId", "Supplier", "suppliers"),
          gcol.text("color", "Colour"),
          gcol.text("placement", "Placement"),
          gcol.num("qtyPerPc", "Qty / Pc"),
          gcol.text("unit", "Unit"),
        ]),
        grid("revisions", "Revision History", [
          gcol.date("date", "Date"),
          gcol.text("rev", "Rev"),
          gcol.text("change", "Change"),
          gcol.text("by", "By"),
        ]),
      ],
      print: {
        title: "TECH PACK",
        signatures: ["Tech Designer", "BD Merchandiser", "Buyer Approval"],
      },
    });
    boms = entity({
      key: "boms",
      slug: "bom-sheets",
      module: "bd",
      label: "BOM Sheet",
      plural: "BOM Sheets (Bill of Materials)",
      icon: "FiLayers",
      autoNo: { field: "bomNo", prefix: "BOM-", pad: 5 },
      display: (r) => `${r.bomNo} \xB7 ${r.styleNo || ""}`,
      statusField: "status",
      dateField: "date",
      searchFields: ["bomNo", "styleNo"],
      listColumns: [
        "bomNo",
        "orderId",
        "styleNo",
        "buyerId",
        "totalQty",
        "totalAmount",
        "version",
        "status",
      ],
      filters: ["buyerId", "status"],
      sections: [
        sec("Document", [
          T("bomNo", "BOM No.", { readOnly: true, placeholder: "Auto" }),
          orderLink(),
          T("version", "Version", { default: "V1" }),
          D("date", "Date"),
          S("status", "Status", "docStatus", { default: "Draft" }),
          S(
            "basis",
            "Consumption Basis",
            [
              { value: "Per Dozen", label: "Per Dozen" },
              { value: "Per Piece", label: "Per Piece" },
            ],
            { default: "Per Dozen" },
          ),
        ]),
        sec(
          "Style (auto-filled from Order)",
          inh(
            [
              "buyerId",
              "styleNo",
              "season",
              "itemDescription",
              "content",
              "gauge",
              "yarnCount",
              "colorWay",
              "totalQty",
              "factoryId",
              "shipmentDate",
            ],
            { totalQty: { label: "Order Qty", type: "number" } },
          ),
        ),
        sec("Totals", [
          CM("totalAmount", "Total Material Cost", (v) =>
            round(sumRows(v.lines, "amount")),
          ),
          A("notes", "Notes"),
        ]),
      ],
      grids: [
        grid(
          "lines",
          "Material Lines",
          [
            gcol.sel("category", "Category", "bomCategories"),
            gcol.text("item", "Item"),
            gcol.text("description", "Description / Spec"),
            gcol.ref("supplierId", "Supplier", "suppliers"),
            gcol.text("color", "Colour"),
            gcol.text("unit", "Unit", { default: "kg" }),
            gcol.num("consPerDz", "Cons / Dz"),
            gcol.pct("wastagePct", "Wastage %"),
            gcol.calc("totalCons", "Total Cons / Dz", (r) =>
              round(num(r.consPerDz) * (1 + num(r.wastagePct) / 100), 3),
            ),
            gcol.calc("reqQty", "Required Qty", (r, v) =>
              round(
                num(r.consPerDz) *
                  (1 + num(r.wastagePct) / 100) *
                  (num(v.totalQty) / 12),
                2,
              ),
            ),
            gcol.money("unitPrice", "Unit Price"),
            gcol.calcMoney("amount", "Amount", (r, v) =>
              round(
                num(r.consPerDz) *
                  (1 + num(r.wastagePct) / 100) *
                  (num(v.totalQty) / 12) *
                  num(r.unitPrice),
              ),
            ),
          ],
          { totals: ["amount"] },
        ),
      ],
      print: {
        title: "BILL OF MATERIALS (BOM)",
        signatures: ["Prepared By", "Merchandiser", "Approved By"],
      },
    });
    specNum = (s) => {
      const n2 = parseFloat(String(s ?? "").replace(/[^0-9.\-]/g, ""));
      return Number.isFinite(n2) ? n2 : null;
    };
    baseOf = (r) => {
      const rev = specNum(r.revisedSpec);
      return rev !== null && r.revisedSpec !== ""
        ? rev
        : specNum(r.initialSpec);
    };
    gradeAt = (steps, key) => (r) => {
      const b = baseOf(r);
      if (b === null) return r.revisedSpec || r.initialSpec || "";
      return round(b + steps * num(r[key]), 3);
    };
    measurements = entity({
      key: "measurements",
      slug: "measurement-sheets",
      module: "bd",
      label: "Measurement Sheet",
      plural: "Measurement & Grading Sheets",
      icon: "FiMaximize",
      autoNo: { field: "msNo", prefix: "MS-", pad: 5 },
      display: (r) => `${r.msNo} \xB7 ${r.styleNo || ""}`,
      statusField: "status",
      dateField: "date",
      searchFields: ["msNo", "styleNo"],
      listColumns: [
        "msNo",
        "orderId",
        "styleNo",
        "buyerId",
        "sizeBase",
        "version",
        "date",
        "status",
      ],
      filters: ["buyerId", "status"],
      sections: [
        sec("Document", [
          T("msNo", "Sheet No.", { readOnly: true, placeholder: "Auto" }),
          orderLink(),
          T("version", "Version", { default: "V1" }),
          D("date", "Date"),
          S("status", "Status", "docStatus", { default: "Draft" }),
          T("refNo", "Ref"),
          T("td", "TD"),
        ]),
        sec(
          "Style header (auto-filled from Order)",
          inh([
            "buyerId",
            "styleNo",
            "itemDescription",
            "content",
            "gauge",
            "yarnCount",
            "stitch",
            "ogWeight",
            "colorWay",
            "fit",
          ]),
        ),
        sec("Size columns (leave blank to hide)", [
          T("sizeM2", "Size \u22122", { placeholder: "" }),
          T("sizeM1", "Size \u22121", { default: "1X" }),
          T("sizeBase", "Base Size", { default: "2X" }),
          T("sizeP1", "Size +1", { default: "3X" }),
          T("sizeP2", "Size +2", { placeholder: "" }),
          A("notes", "Notes"),
        ]),
      ],
      grids: [
        grid("poms", "Points of Measure (Fit Spec + Grade Rule)", [
          gcol.sel("section", "Section", "gradeSections", { default: "TOP" }),
          gcol.num("no", "No."),
          gcol.text("pom", "POM Description", { wide: true }),
          gcol.num("tol", "Tol (\xB1)"),
          gcol.text("initialSpec", "Initial Spec"),
          gcol.text("revisedSpec", "Revised Spec"),
          gcol.num("gradeDown", "Grade \u2193 (per size)"),
          gcol.num("gradeUp", "Grade \u2191 (per size)"),
          gcol.calc("vM2", "Size \u22122", gradeAt(-2, "gradeDown"), {
            hideIf: (v) => !v.sizeM2,
          }),
          gcol.calc("vM1", "Size \u22121", gradeAt(-1, "gradeDown"), {
            hideIf: (v) => !v.sizeM1,
          }),
          gcol.calc("vBase", "Base", (r) => {
            const b = baseOf(r);
            return b === null ? r.revisedSpec || r.initialSpec || "" : b;
          }),
          gcol.calc("vP1", "Size +1", gradeAt(1, "gradeUp"), {
            hideIf: (v) => !v.sizeP1,
          }),
          gcol.calc("vP2", "Size +2", gradeAt(2, "gradeUp"), {
            hideIf: (v) => !v.sizeP2,
          }),
        ]),
      ],
      print: {
        title: "FIT SPEC & GRADED MEASUREMENT SHEET",
        signatures: ["Prepared By (TD)", "Pattern Master", "Buyer Approval"],
      },
    });
    blockPatterns = entity({
      key: "blockPatterns",
      slug: "block-patterns",
      module: "bd",
      label: "Block Pattern",
      plural: "Block Patterns",
      icon: "FiScissors",
      autoNo: { field: "bpNo", prefix: "BP-", pad: 5 },
      display: (r) => `${r.bpNo} \xB7 ${r.styleNo || ""}`,
      statusField: "status",
      dateField: "date",
      searchFields: ["bpNo", "styleNo", "patternMaker"],
      listColumns: [
        "bpNo",
        "orderId",
        "styleNo",
        "patternMaker",
        "baseSize",
        "version",
        "markerEfficiency",
        "status",
      ],
      filters: ["status"],
      sections: [
        sec("Document", [
          T("bpNo", "Pattern No.", { readOnly: true, placeholder: "Auto" }),
          orderLink(),
          T("version", "Version", { default: "V1" }),
          D("date", "Date"),
          S("status", "Status", "cadStatus", { default: "Draft" }),
          T("patternMaker", "Pattern Maker"),
          T("cadFile", "CAD File Name / Path"),
          F("patternFile", "Pattern File (PDF / DXF)"),
        ]),
        sec(
          "Style (auto-filled from Order)",
          inh([
            "buyerId",
            "styleNo",
            "itemDescription",
            "season",
            "fit",
            "sizeRange",
            "gauge",
          ]),
        ),
        sec("Pattern data", [
          T("baseSize", "Base Size"),
          P("shrinkLength", "Shrinkage \u2013 Length %"),
          P("shrinkWidth", "Shrinkage \u2013 Width %"),
          N("markerWidth", "Marker Width (in)"),
          N("markerLength", "Marker Length (in)"),
          P("markerEfficiency", "Marker Efficiency %"),
          A("gradingNote", "Grading Rule Note"),
          T("approvedBy", "Approved By"),
          D("approvedOn", "Approved On"),
          A("notes", "Notes"),
        ]),
      ],
      grids: [
        grid("pieces", "Pattern Pieces", [
          gcol.text("piece", "Piece Name"),
          gcol.num("cutQty", "Cut Qty"),
          gcol.text("fabric", "Fabric / Yarn"),
          gcol.sel("grain", "Grain", "grain"),
          gcol.num("length", "Length (in)"),
          gcol.num("width", "Width (in)"),
          gcol.text("notes", "Notes"),
        ]),
      ],
      print: {
        title: "BLOCK PATTERN SHEET",
        signatures: ["Pattern Maker", "Production Manager", "Approved By"],
      },
    });
    costings = entity({
      key: "costings",
      slug: "costing-sheets",
      module: "bd",
      label: "Costing Sheet",
      plural: "Costing Sheets",
      icon: "FiDollarSign",
      autoNo: { field: "costNo", prefix: "CST-", pad: 5 },
      display: (r) => `${r.costNo} \xB7 ${r.styleNo || ""} ${r.version || ""}`,
      statusField: "status",
      dateField: "date",
      searchFields: ["costNo", "styleNo"],
      listColumns: [
        "costNo",
        "orderId",
        "styleNo",
        "buyerId",
        "version",
        "subtotalPerPc",
        "fobPerPc",
        "fobPerDz",
        "status",
      ],
      filters: ["buyerId", "status"],
      sections: [
        sec("Document", [
          T("costNo", "Costing No.", { readOnly: true, placeholder: "Auto" }),
          orderLink(),
          R("inquiryId", "Inquiry (optional)", "inquiries"),
          T("version", "Version", { default: "V1" }),
          D("date", "Date"),
          S("status", "Status", "costingStatus", { default: "Draft" }),
        ]),
        sec(
          "Style (auto-filled from Order)",
          inh(
            [
              "buyerId",
              "styleNo",
              "itemDescription",
              "content",
              "gauge",
              "yarnCount",
              "ogWeight",
              "currency",
              "totalQty",
              "paymentTerms",
            ],
            { totalQty: { label: "Costing Qty" } },
          ),
        ),
        sec("Pricing", [
          CM("subtotalPerPc", "Cost Subtotal / Pc", (v) =>
            round(sumRows(v.items, "perPc"), 3),
          ),
          P("commercialPct", "Commercial / Finance %", { default: 2 }),
          P("commissionPct", "Buying Commission %", { default: 5 }),
          P("marginPct", "Factory Margin %", { default: 0 }),
          CM("fobPerPc", "FOB / Pc", (v) => {
            const s = sumRows(v.items, "perPc");
            return round(
              (s * (1 + (num(v.commercialPct) + num(v.marginPct)) / 100)) /
                (1 - num(v.commissionPct) / 100),
              3,
            );
          }),
          CM("fobPerDz", "FOB / Dozen", (v) => {
            const s = sumRows(v.items, "perPc");
            return round(
              (12 * s * (1 + (num(v.commercialPct) + num(v.marginPct)) / 100)) /
                (1 - num(v.commissionPct) / 100),
              2,
            );
          }),
          CM("commissionPerPc", "Commission / Pc", (v) => {
            const s = sumRows(v.items, "perPc");
            const f =
              (s * (1 + (num(v.commercialPct) + num(v.marginPct)) / 100)) /
              (1 - num(v.commissionPct) / 100);
            return round((f * num(v.commissionPct)) / 100, 3);
          }),
          M("buyerTargetPrice", "Buyer Target Price"),
          A("notes", "Notes"),
        ]),
      ],
      grids: [
        grid(
          "items",
          "Cost Items",
          [
            gcol.sel("category", "Category", "costCategories"),
            gcol.text("description", "Description"),
            gcol.text("composition", "Composition / Count"),
            gcol.num("qty", "Qty"),
            gcol.text("unit", "Unit", { default: "kg" }),
            gcol.money("price", "Price"),
            gcol.text("basis", "Basis", { default: "per pc" }),
            gcol.calcMoney("perPc", "Cost / Pc", (r) =>
              round(num(r.qty) * num(r.price), 3),
            ),
            gcol.text("remarks", "Remarks"),
          ],
          { totals: ["perPc"] },
        ),
      ],
      print: {
        title: "COSTING SHEET",
        signatures: [
          "Prepared By (BD Merchandiser)",
          "Checked By",
          "Approved By",
        ],
      },
    });
    budgets = entity({
      key: "budgets",
      slug: "budgets",
      module: "bd",
      label: "Budget",
      plural: "Order Budgets",
      icon: "FiPieChart",
      autoNo: { field: "budgetNo", prefix: "BDG-", pad: 5 },
      display: (r) => `${r.budgetNo} \xB7 ${r.styleNo || ""}`,
      statusField: "status",
      dateField: "preCostingDate",
      searchFields: ["budgetNo", "styleNo"],
      listColumns: [
        "budgetNo",
        "orderId",
        "buyerId",
        "styleNo",
        "totalQty",
        "grandTotal",
        "netEarning",
        "status",
      ],
      filters: ["status"],
      sections: [
        sec("Budget header", [
          T("budgetNo", "Budget No.", { readOnly: true, placeholder: "Auto" }),
          orderLink(),
          D("preCostingDate", "Pre-Costing Date"),
          D("postCostingDate", "Post-Costing Date"),
          S("status", "Status", "costingStatus", { default: "Draft" }),
        ]),
        sec(
          "Order info (auto-filled from Order)",
          inh(
            [
              "buyerId",
              "styleNo",
              "colorWay",
              "paymentMode",
              "shipmentDate",
              "totalQty",
              "itemImage",
            ],
            { totalQty: { label: "Quantity" } },
          ),
        ),
        sec("Other costs", [
          M("financeCost", "Finance / Commercial & Logistic Cost"),
          M("deferredInterest", "Deferred Payment With Interest"),
          M("otherCost", "Other Cost"),
          M("factoryCM", "Factory CM Total"),
        ]),
        sec("Summary (auto)", [
          CM("totalFabricCost", "Total Fabric Cost", (v) =>
            round(sumRows(v.fabric, "totalCost")),
          ),
          CM("totalAccessoriesCost", "Total Accessories Cost", (v) =>
            round(sumRows(v.accessories, "totalCost")),
          ),
          CM("grandTotal", "Grand Total", (v) =>
            round(
              sumRows(v.fabric, "totalCost") +
                sumRows(v.accessories, "totalCost") +
                num(v.financeCost) +
                num(v.deferredInterest) +
                num(v.otherCost),
            ),
          ),
          CM("totalExpense", "Total Expense", (v) =>
            round(
              sumRows(v.fabric, "totalCost") +
                sumRows(v.accessories, "totalCost") +
                num(v.financeCost) +
                num(v.deferredInterest) +
                num(v.otherCost) +
                num(v.factoryCM),
            ),
          ),
          CM("netEarning", "Net Earning", (v) =>
            round(
              num(v.lcValue) -
                (sumRows(v.fabric, "totalCost") +
                  sumRows(v.accessories, "totalCost") +
                  num(v.financeCost) +
                  num(v.deferredInterest) +
                  num(v.otherCost) +
                  num(v.factoryCM)),
            ),
          ),
          M("lcValue", "LC / Order Value"),
        ]),
      ],
      grids: [
        grid(
          "fabric",
          "Fabric / Yarn Cost",
          [
            gcol.sel("group", "Group", "budgetFabricGroups"),
            gcol.text("description", "Description"),
            gcol.ref("supplierId", "Supplier", "suppliers"),
            gcol.text("yarnCount", "Yarn Count"),
            gcol.money("unitPrice", "Unit Price ($)"),
            gcol.num("consumption", "Consumption (Kg/Dz)"),
            gcol.pct("wastagePct", "W %"),
            gcol.calc("totalKg", "Total Qty (Kg)", (r, v) =>
              round(
                num(r.consumption) *
                  (1 + num(r.wastagePct) / 100) *
                  (num(v.totalQty) / 12),
                2,
              ),
            ),
            gcol.calcMoney("totalCost", "Total Cost", (r, v) =>
              round(
                num(r.consumption) *
                  (1 + num(r.wastagePct) / 100) *
                  (num(v.totalQty) / 12) *
                  num(r.unitPrice),
              ),
            ),
            gcol.calc("preCostPct", "Pre-Cost %", (r, v) => {
              const lc = num(v.lcValue);
              return lc
                ? round(
                    ((num(r.consumption) *
                      (1 + num(r.wastagePct) / 100) *
                      (num(v.totalQty) / 12) *
                      num(r.unitPrice)) /
                      lc) *
                      100,
                  )
                : 0;
            }),
          ],
          { totals: ["totalKg", "totalCost"] },
        ),
        grid(
          "accessories",
          "Accessories Cost",
          [
            gcol.text("description", "Accessories / Description"),
            gcol.ref("supplierId", "Supplier", "suppliers"),
            gcol.money("unitPrice", "Unit Price ($)"),
            gcol.text("unit", "Unit (in number)"),
            gcol.num("consPerPc", "Consumption / Pc"),
            gcol.pct("wastagePct", "W %"),
            gcol.calc("totalQty", "Total Qty", (r, v) =>
              round(
                num(r.consPerPc) *
                  (1 + num(r.wastagePct) / 100) *
                  num(v.totalQty),
                0,
              ),
            ),
            gcol.calcMoney("totalCost", "Total Cost", (r, v) =>
              round(
                num(r.consPerPc) *
                  (1 + num(r.wastagePct) / 100) *
                  num(v.totalQty) *
                  num(r.unitPrice),
              ),
            ),
            gcol.calc("preCostPct", "Pre-Cost %", (r, v) => {
              const lc = num(v.lcValue);
              return lc
                ? round(
                    ((num(r.consPerPc) *
                      (1 + num(r.wastagePct) / 100) *
                      num(v.totalQty) *
                      num(r.unitPrice)) /
                      lc) *
                      100,
                  )
                : 0;
            }),
          ],
          { totals: ["totalQty", "totalCost"] },
        ),
      ],
      print: {
        title: "ORDER BUDGET (PRE / POST COSTING)",
        signatures: ["Prepared By", "Accounts", "Approved By"],
      },
    });
    bookings = entity({
      key: "bookings",
      slug: "material-bookings",
      module: "bd",
      label: "Material Booking",
      plural: "Material / Fabric Bookings",
      icon: "FiBookmark",
      autoNo: { field: "bookingNo", prefix: "BKG-", pad: 5 },
      display: (r) => `${r.bookingNo} \xB7 ${r.styleNo || ""}`,
      statusField: "status",
      dateField: "bookingDate",
      searchFields: ["bookingNo", "composition", "styleNo"],
      listColumns: [
        "bookingNo",
        "bookingDate",
        "orderId",
        "buyerId",
        "composition",
        "processLoss",
        "preparedBy",
        "status",
      ],
      filters: ["status"],
      sections: [
        sec("Booking", [
          T("bookingNo", "Booking No.", {
            readOnly: true,
            placeholder: "Auto",
          }),
          orderLink(),
          D("bookingDate", "Booking Date"),
          T("preparedBy", "Prepared By"),
          S("status", "Status", "costingStatus", { default: "Draft" }),
          T("composition", "Composition"),
          P("processLoss", "Process Loss %"),
          T("othersFabric", "Others Fabric"),
          T("rib", "Rib"),
          T("collar", "Collar"),
          I("itemImage", "Order Item Image", { inherit: true }),
        ]),
        sec(
          "Style (auto-filled from Order)",
          inh([
            "buyerId",
            "styleNo",
            "pantone",
            "yarnCount",
            "itemDescription",
          ]),
        ),
      ],
      grids: [
        grid(
          "lines",
          "Booking Lines",
          [
            gcol.text("style", "Style"),
            gcol.text("color", "Colour"),
            gcol.text("item", "Item"),
            gcol.date("shipDate", "Shipment Date"),
            gcol.num("qty", "Garments Qty"),
            gcol.money("unitPrice", "Unit Price"),
            gcol.calcMoney("total", "Total Value", lineAmount),
            gcol.text("description", "Description of Garments"),
            gcol.text("pantone", "Pantone"),
            gcol.text("bodyFabrication", "Body Fabrication"),
            gcol.text("yarnCount", "Yarn Count For Body"),
          ],
          { totals: ["qty", "total"] },
        ),
      ],
      print: {
        title: "MATERIAL BOOKING SHEET",
        signatures: ["Prepared By", "Merchandiser", "Approved By"],
      },
    });
    factoryQuotations = entity({
      key: "factoryQuotations",
      slug: "factory-quotations",
      module: "bd",
      label: "Factory Quotation",
      plural: "Factory Quotations (RFQ)",
      icon: "FiSend",
      autoNo: { field: "rfqNo", prefix: "RFQ-", pad: 5 },
      display: (r) => `${r.rfqNo} \xB7 ${r.styleNo || ""}`,
      statusField: "status",
      dateField: "requestDate",
      searchFields: ["rfqNo", "styleNo"],
      listColumns: [
        "rfqNo",
        "orderId",
        "styleNo",
        "factoryId",
        "totalQty",
        "quotedPrice",
        "leadTimeDays",
        "validUntil",
        "status",
      ],
      filters: ["factoryId", "status"],
      sections: [
        sec("Request", [
          T("rfqNo", "RFQ No.", { readOnly: true, placeholder: "Auto" }),
          orderLink(),
          R("factoryId", "Factory", "factories", {
            required: true,
            quick: true,
            inherit: false,
          }),
          D("requestDate", "Request Date"),
          D("receivedDate", "Quotation Received"),
          D("validUntil", "Valid Until"),
          S("status", "Status", "rfqStatus", { default: "Requested" }),
        ]),
        sec(
          "Style (auto-filled from Order)",
          inh(
            [
              "buyerId",
              "styleNo",
              "itemDescription",
              "content",
              "gauge",
              "totalQty",
              "shipmentDate",
              "paymentTerms",
            ],
            { totalQty: { label: "Qty" } },
          ),
        ),
        sec("Quotation", [
          M("yarnCost", "Yarn Cost / Pc"),
          M("cmCost", "CM / Knitting+Making / Pc"),
          M("otherCost", "Other Cost / Pc"),
          M("quotedPrice", "Quoted Price / Pc", { required: true }),
          N("leadTimeDays", "Lead Time (days)"),
          N("moq", "MOQ"),
          D("offeredShipDate", "Offered Ship Date"),
          A("remarks", "Remarks"),
        ]),
      ],
      print: {
        title: "REQUEST FOR QUOTATION / FACTORY QUOTATION",
        signatures: ["Sourcing / Merchandiser", "Factory Representative"],
      },
    });
    salesContracts = entity({
      key: "salesContracts",
      slug: "sales-contracts",
      module: "bd",
      label: "Sales Contract",
      plural: "Sales Contracts (to Factory)",
      icon: "FiFileText",
      autoNo: { field: "contractNo", prefix: "SC-", pad: 5 },
      display: (r) => `${r.contractNo} \xB7 ${r.styleNo || ""}`,
      statusField: "status",
      dateField: "contractDate",
      searchFields: ["contractNo", "styleNo"],
      listColumns: [
        "contractNo",
        "contractDate",
        "orderId",
        "factoryId",
        "styleNo",
        "contractValue",
        "shipmentDate",
        "status",
      ],
      filters: ["factoryId", "status"],
      sections: [
        sec("Contract", [
          T("contractNo", "Contract No.", {
            readOnly: true,
            placeholder: "Auto",
          }),
          orderLink(),
          R("factoryId", "Factory", "factories", {
            required: true,
            inherit: true,
          }),
          D("contractDate", "Contract Date"),
          D("signedDate", "Signed Date"),
          S("status", "Status", "contractStatus", { default: "Draft" }),
        ]),
        sec(
          "Order info (auto-filled from Order)",
          inh(
            [
              "buyerId",
              "styleNo",
              "itemDescription",
              "shipmentDate",
              "currency",
              "paymentTerms",
              "portLoading",
              "portDischarge",
            ],
            { factoryId: {} },
          ),
        ),
        sec("Terms", [
          CM("contractValue", "Contract Value", (v) =>
            round(sumRows(v.items, "total")),
          ),
          T("lcType", "LC / Payment Type"),
          A("penaltyClause", "Delay / Penalty Clause"),
          A("terms", "Terms & Conditions", {
            default:
              "Quality as per approved TOP sample. Packing as per buyer guideline. Shipment on or before the agreed ex-factory date.",
          }),
          A("notes", "Notes"),
        ]),
      ],
      grids: [
        grid(
          "items",
          "Contract Items",
          [
            gcol.text("style", "Style"),
            gcol.text("color", "Colour"),
            gcol.num("qty", "Qty"),
            gcol.money("unitPrice", "Factory Price"),
            gcol.calcMoney("total", "Amount", lineAmount),
          ],
          { totals: ["qty", "total"] },
        ),
      ],
      print: {
        title: "SALES CONTRACT / WORK ORDER",
        signatures: ["Buying House (Authorised)", "Factory (Authorised)"],
      },
    });
    btbLcs = entity({
      key: "btbLcs",
      slug: "back-to-back-lc",
      module: "bd",
      label: "Back-to-Back LC",
      plural: "Back-to-Back LCs",
      icon: "FiCreditCard",
      autoNo: { field: "lcNo", prefix: "BTB-", pad: 4 },
      display: (r) => `${r.lcNo} \xB7 ${r.item || ""}`,
      statusField: "status",
      dateField: "openDate",
      searchFields: ["lcNo", "masterLcNo", "item"],
      listColumns: [
        "lcNo",
        "masterLcNo",
        "orderId",
        "supplierId",
        "item",
        "amount",
        "openDate",
        "expiryDate",
        "status",
      ],
      filters: ["supplierId", "status"],
      sections: [
        sec("Back-to-Back LC", [
          T("lcNo", "BTB LC No.", { readOnly: true, placeholder: "Auto" }),
          T("masterLcNo", "Master LC / Contract No."),
          orderLink(),
          R("contractId", "Sales Contract", "salesContracts"),
          R("bankId", "Opening Bank", "bankAccounts"),
          R("supplierId", "Beneficiary (Supplier)", "suppliers"),
          T("item", "Item (Yarn / Trims \u2026)"),
          S("currency", "Currency", "currencies", { default: "USD" }),
          M("amount", "LC Amount"),
          D("openDate", "Open Date"),
          D("expiryDate", "Expiry Date"),
          D("lastShipDate", "Last Shipment Date"),
          N("tenorDays", "Tenor (days)"),
          S("status", "Status", "lcStatus", { default: "Applied" }),
          A("remarks", "Remarks"),
        ]),
      ],
      print: {
        title: "BACK-TO-BACK LC RECORD",
        signatures: ["Prepared By", "Accounts", "Approved By"],
      },
    });
    purchaseOrders = entity({
      key: "purchaseOrders",
      slug: "material-purchase-orders",
      module: "bd",
      label: "Material PO",
      plural: "Material Purchase Orders (Sourcing)",
      icon: "FiShoppingBag",
      autoNo: { field: "poNo", prefix: "MPO-", pad: 5 },
      display: (r) => `${r.poNo} \xB7 ${r.category || ""}`,
      statusField: "status",
      dateField: "orderDate",
      searchFields: ["poNo", "category"],
      listColumns: [
        "poNo",
        "orderDate",
        "orderId",
        "supplierId",
        "category",
        "totalAmount",
        "deliveryDate",
        "status",
      ],
      filters: ["supplierId", "category", "status"],
      sections: [
        sec("Purchase order", [
          T("poNo", "PO No.", { readOnly: true, placeholder: "Auto" }),
          orderLink(),
          R("supplierId", "Supplier", "suppliers", {
            required: true,
            quick: true,
          }),
          S("category", "Category", "supplierTypes"),
          D("orderDate", "Order Date"),
          D("deliveryDate", "Delivery Date"),
          S("paymentTerms", "Payment Terms", "paymentTerms"),
          S("status", "Status", "poStatus", { default: "Ordered" }),
          CM("totalAmount", "Total Amount", (v) =>
            round(sumRows(v.lines, "amount")),
          ),
          A("remarks", "Remarks"),
        ]),
      ],
      grids: [
        grid(
          "lines",
          "Items",
          [
            gcol.text("item", "Item"),
            gcol.text("description", "Description / Spec"),
            gcol.text("color", "Colour"),
            gcol.text("unit", "Unit"),
            gcol.num("qty", "Qty"),
            gcol.money("unitPrice", "Unit Price"),
            gcol.calcMoney("amount", "Amount", (r) =>
              round(num(r.qty) * num(r.unitPrice)),
            ),
          ],
          { totals: ["qty", "amount"] },
        ),
      ],
      print: {
        title: "MATERIAL PURCHASE ORDER",
        signatures: ["Prepared By", "Approved By", "Supplier Acknowledgement"],
      },
    });
    accessoriesOrders = entity({
      key: "accessoriesOrders",
      slug: "accessories-orders",
      module: "bd",
      label: "Accessories Order",
      plural: "Accessories Orders",
      icon: "FiPackage",
      autoNo: { field: "invoiceNo", prefix: "AINV-", pad: 5 },
      display: (r) => r.invoiceNo,
      dateField: "date",
      searchFields: ["invoiceNo"],
      listColumns: [
        "invoiceNo",
        "date",
        "supplierId",
        "accessoryId",
        "qty",
        "unitPrice",
        "ttlAmount",
      ],
      filters: ["supplierId"],
      sections: [
        sec("Accessories order", [
          T("invoiceNo", "Invoice No.", {
            readOnly: true,
            placeholder: "Auto",
          }),
          D("date", "Date"),
          R("accessoryId", "Accessory", "accessories", {
            required: true,
            quick: true,
          }),
          R("supplierId", "Party (Supplier)", "suppliers", {
            required: true,
            quick: true,
          }),
          R("orderId", "Order (optional)", "orders"),
          N("qty", "Quantity", { required: true }),
          M("unitPrice", "Unit Price"),
          CM("ttlAmount", "TTL Amount", (v) =>
            round(num(v.qty) * num(v.unitPrice)),
          ),
        ]),
      ],
      print: {
        title: "ACCESSORIES PURCHASE INVOICE",
        signatures: ["Prepared By", "Approved By"],
      },
    });
    SIZE_KEYS = [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL",
      "3XL",
      "4XL",
      "1X",
      "2X",
      "3X",
    ];
    samples = entity({
      key: "samples",
      slug: "samples",
      module: "bd",
      label: "Sample",
      plural: "Sample Tracker (Fit \xB7 L/D \xB7 PP \xB7 TOP \u2026)",
      icon: "FiBox",
      autoNo: { field: "sampleNo", prefix: "SMP-", pad: 5 },
      display: (r) => `${r.sampleNo} \xB7 ${r.stage || ""}`,
      statusField: "status",
      dateField: "sendDate",
      searchFields: ["sampleNo", "styleNo", "stage", "awbNo"],
      listColumns: [
        "sampleNo",
        "orderId",
        "styleNo",
        "stage",
        "sendDate",
        "buyerRcvDate",
        "comment",
        "awbNo",
        "status",
      ],
      filters: ["stage", "comment", "status", "buyerId"],
      sections: [
        sec("Sample", [
          T("sampleNo", "Sample No.", { readOnly: true, placeholder: "Auto" }),
          orderLink(),
          S("stage", "Sample Stage", "sampleStages", { required: true }),
          S("status", "Status", "sampleStatus", { default: "Planned" }),
          N("qty", "Sample Qty", { default: 1 }),
        ]),
        sec(
          "Style (auto-filled from Order)",
          inh([
            "buyerId",
            "styleNo",
            "colorWay",
            "itemDescription",
            "season",
            "sizeRange",
          ]),
        ),
        sec("Dispatch & buyer feedback", [
          D("sendDate", "Sending Date"),
          T("courier", "Courier"),
          T("awbNo", "AWB / Tracking No."),
          D("buyerRcvDate", "Buyer / CMT RCV Date"),
          S("comment", "Buyer Comment", "approvalComment", {
            default: "Pending",
          }),
          A("buyerFeedback", "Buyer Feedback / Comments"),
          S("nextStage", "Next Stage", "sampleStages"),
          D("nextDue", "Next Due Date"),
          F("attachment", "Attachment (comment sheet / photo)"),
          A("notes", "Notes"),
        ]),
      ],
      grids: [
        grid("sizes", "Sample Size Breakdown", [
          gcol.text("style", "Style"),
          gcol.text("color", "Colour"),
          gcol.text("item", "Item"),
          gcol.num("qty", "Garments Qty"),
          gcol.text("sampleType", "Sample Type"),
          ...SIZE_KEYS.map((s) => gcol.num("s" + s, s)),
        ]),
      ],
      print: {
        title: "SAMPLE REQUEST / DISPATCH SHEET",
        signatures: ["Prepared By", "Sample Room", "Merchandiser"],
      },
    });
    TNA_TEMPLATE = [
      ["Buyer PO received & order booked", "US Office", 60],
      ["Tech pack / BOM / measurement issued to factory", "BD Office", 55],
      ["Yarn booking & BTB LC", "Sourcing", 50],
      ["1st Fit sample submitted", "BD Office", 45],
      ["Lab dip / knit-down submitted", "BD Office", 40],
      ["Accessories & main label approval", "Sourcing", 38],
      ["PP sample submitted", "BD Office", 30],
      ["Bulk yarn in-house", "Factory", 26],
      [
        "Compliance approvals (care label, shipping mark, poly, DC sticker, price ticket)",
        "BD Office",
        24,
      ],
      ["PP meeting & bulk start approval", "BD Office", 22],
      ["Knitting start", "Factory", 20],
      ["Linking start", "Factory", 14],
      ["Finishing start", "Factory", 9],
      ["TOP sample submitted", "BD Office", 8],
      ["Final inspection", "QC", 3],
      ["Ex-factory", "Factory", 0],
    ];
    tna = entity({
      key: "tna",
      slug: "tna",
      module: "bd",
      label: "TNA",
      plural: "Time & Action Calendars",
      icon: "FiCalendar",
      autoNo: { field: "tnaNo", prefix: "TNA-", pad: 5 },
      display: (r) => `${r.tnaNo} \xB7 ${r.styleNo || ""}`,
      dateField: "createdAt",
      searchFields: ["tnaNo", "styleNo"],
      tnaBoard: true,
      listColumns: [
        "tnaNo",
        "orderId",
        "styleNo",
        "buyerId",
        "shipmentDate",
        "progress",
        "delayed",
      ],
      filters: ["buyerId"],
      sections: [
        sec("TNA", [
          T("tnaNo", "TNA No.", { readOnly: true, placeholder: "Auto" }),
          orderLink(),
          A("notes", "Notes"),
        ]),
        sec(
          "Order info (auto-filled)",
          inh([
            "buyerId",
            "styleNo",
            "shipmentDate",
            "factoryExDate",
            "factoryId",
          ]),
        ),
        sec("Progress (auto)", [
          C("progress", "Completed %", (v) => {
            const r = v.tasks || [];
            return r.length
              ? round(
                  (r.filter((x) => x.actualDate).length / r.length) * 100,
                  0,
                )
              : 0;
          }),
          C(
            "delayed",
            "Delayed Tasks",
            (v) =>
              (v.tasks || []).filter(
                (x) =>
                  !x.actualDate &&
                  x.plannedDate &&
                  x.plannedDate <
                    /* @__PURE__ */ new Date().toISOString().slice(0, 10),
              ).length,
          ),
        ]),
      ],
      grids: [
        grid("tasks", "Tasks", [
          gcol.text("task", "Task / Milestone", { wide: true }),
          gcol.sel("owner", "Responsible", "tnaOwners"),
          gcol.date("plannedDate", "Planned Date"),
          gcol.date("actualDate", "Actual Date"),
          gcol.text("remarks", "Remarks"),
        ]),
      ],
      print: {
        title: "TIME & ACTION (TNA) CALENDAR",
        signatures: ["Prepared By", "Merchandiser", "Approved By"],
      },
    });
    compliance = entity({
      key: "compliance",
      slug: "approvals",
      module: "bd",
      label: "Approval",
      plural: "Trim & Compliance Approvals",
      icon: "FiCheckSquare",
      autoNo: { field: "approvalNo", prefix: "APR-", pad: 5 },
      display: (r) => `${r.approvalNo} \xB7 ${r.type || ""}`,
      statusField: "status",
      dateField: "sentDate",
      searchFields: ["approvalNo", "type", "styleNo"],
      listColumns: [
        "approvalNo",
        "orderId",
        "styleNo",
        "type",
        "sentDate",
        "rcvDate",
        "status",
        "approvedOn",
      ],
      filters: ["type", "status", "buyerId"],
      sections: [
        sec("Approval", [
          T("approvalNo", "Approval No.", {
            readOnly: true,
            placeholder: "Auto",
          }),
          orderLink(),
          S("type", "Approval Type", "complianceTypes", { required: true }),
          S("status", "Status", "approvalStatus", { default: "Pending" }),
          D("sentDate", "Sending Date"),
          D("rcvDate", "Buyer Reply Date"),
          D("approvedOn", "Approved On"),
          A("comment", "Comment"),
          F("file", "Approval File / Photo"),
        ]),
        sec(
          "Style (auto-filled from Order)",
          inh(["buyerId", "styleNo", "itemDescription"]),
        ),
      ],
      print: {
        title: "TRIM / COMPLIANCE APPROVAL RECORD",
        signatures: ["Prepared By", "Merchandiser"],
      },
    });
    ppMeetings = entity({
      key: "ppMeetings",
      slug: "pp-meetings",
      module: "bd",
      label: "PP Meeting",
      plural: "Pre-Production Meetings",
      icon: "FiUsers",
      autoNo: { field: "ppmNo", prefix: "PPM-", pad: 4 },
      display: (r) => `${r.ppmNo} \xB7 ${r.styleNo || ""}`,
      dateField: "date",
      searchFields: ["ppmNo", "styleNo"],
      listColumns: [
        "ppmNo",
        "date",
        "orderId",
        "styleNo",
        "factoryId",
        "bulkApproved",
      ],
      filters: ["factoryId"],
      sections: [
        sec("Meeting", [
          T("ppmNo", "Meeting No.", { readOnly: true, placeholder: "Auto" }),
          orderLink(),
          D("date", "Meeting Date"),
          T("venue", "Venue"),
          T("attendees", "Attendees", { span: 2 }),
          B("bulkApproved", "Bulk production approved"),
        ]),
        sec(
          "Style (auto-filled)",
          inh(["buyerId", "styleNo", "factoryId", "totalQty", "shipmentDate"], {
            totalQty: { label: "Order Qty" },
          }),
        ),
        sec("Notes", [A("notes", "General Notes")]),
      ],
      grids: [
        grid("points", "Discussion Points", [
          gcol.text("topic", "Topic"),
          gcol.text("decision", "Decision / Agreement"),
          gcol.text("responsible", "Responsible"),
          gcol.date("dueDate", "Due Date"),
          gcol.text("status", "Status"),
        ]),
      ],
      print: {
        title: "PRE-PRODUCTION MEETING MINUTES",
        signatures: ["Merchandiser", "Factory Representative", "QC"],
      },
    });
    inspections = entity({
      key: "inspections",
      slug: "inspections",
      module: "bd",
      label: "Inspection",
      plural: "QC / Inspection Reports",
      icon: "FiSearch",
      autoNo: { field: "inspNo", prefix: "INS-", pad: 5 },
      display: (r) => `${r.inspNo} \xB7 ${r.type || ""}`,
      statusField: "result",
      dateField: "date",
      searchFields: ["inspNo", "styleNo", "inspector"],
      listColumns: [
        "inspNo",
        "date",
        "orderId",
        "styleNo",
        "type",
        "lotSize",
        "totalDefects",
        "result",
      ],
      filters: ["type", "result", "factoryId"],
      sections: [
        sec("Inspection", [
          T("inspNo", "Inspection No.", {
            readOnly: true,
            placeholder: "Auto",
          }),
          orderLink(),
          S("type", "Inspection Type", "inspectionTypes", { required: true }),
          D("date", "Date"),
          T("inspector", "Inspector"),
          S("aqlLevel", "AQL Level", "aqlLevels", { default: "AQL 2.5" }),
          N("lotSize", "Lot Size"),
          N("sampleSize", "Sample Size"),
          N("majorAllowed", "Major Allowed"),
          N("minorAllowed", "Minor Allowed"),
          C(
            "totalDefects",
            "Total Defects",
            (v) =>
              sumRows(v.defects, "critical") +
              sumRows(v.defects, "major") +
              sumRows(v.defects, "minor"),
          ),
          S("result", "Result", "inspectionResult", { default: "Pending" }),
        ]),
        sec(
          "Style (auto-filled)",
          inh(["buyerId", "styleNo", "factoryId", "totalQty"], {
            totalQty: { label: "Order Qty" },
          }),
        ),
        sec("Remarks", [A("remarks", "Remarks / Corrective Action")]),
      ],
      grids: [
        grid(
          "defects",
          "Defects Found",
          [
            gcol.text("defect", "Defect"),
            gcol.num("critical", "Critical"),
            gcol.num("major", "Major"),
            gcol.num("minor", "Minor"),
            gcol.text("notes", "Notes"),
          ],
          { totals: ["critical", "major", "minor"] },
        ),
      ],
      print: {
        title: "INSPECTION REPORT (AQL)",
        signatures: [
          "QC Inspector",
          "Factory QC Manager",
          "BD Office Merchandiser",
        ],
      },
    });
    labTests = entity({
      key: "labTests",
      slug: "test-reports",
      module: "bd",
      label: "Test Report",
      plural: "Lab Test Reports",
      icon: "FiActivity",
      autoNo: { field: "reportNo", prefix: "TST-", pad: 4 },
      display: (r) => `${r.reportNo} \xB7 ${r.test || ""}`,
      statusField: "result",
      dateField: "date",
      searchFields: ["reportNo", "test", "lab"],
      listColumns: [
        "reportNo",
        "date",
        "orderId",
        "styleNo",
        "test",
        "lab",
        "result",
      ],
      filters: ["test", "result"],
      sections: [
        sec("Test report", [
          T("reportNo", "Report No.", { readOnly: true, placeholder: "Auto" }),
          orderLink(),
          S("test", "Test", "testTypes", { required: true }),
          T("lab", "Laboratory"),
          D("date", "Report Date"),
          S("result", "Result", "inspectionResult", { default: "Pending" }),
          F("file", "Report File"),
          A("remarks", "Remarks"),
        ]),
        sec("Style (auto-filled)", inh(["buyerId", "styleNo", "content"])),
      ],
      print: {
        title: "LAB TEST REPORT RECORD",
        signatures: ["Prepared By", "QC Manager"],
      },
    });
    shipments = entity({
      key: "shipments",
      slug: "shipments",
      module: "bd",
      label: "Shipment",
      plural: "Shipments & Export Documents",
      icon: "FiTruck",
      autoNo: { field: "shipNo", prefix: "SHIP-", pad: 5 },
      display: (r) => `${r.shipNo} \xB7 ${r.invoiceNo || ""}`,
      statusField: "status",
      dateField: "exFactoryDate",
      searchFields: ["shipNo", "invoiceNo", "blNo", "bookingNo", "vesselName"],
      listColumns: [
        "shipNo",
        "invoiceNo",
        "orderId",
        "buyerId",
        "shippedQty",
        "shippedValue",
        "etd",
        "eta",
        "docsStatus",
        "status",
      ],
      filters: ["buyerId", "status", "docsStatus"],
      sections: [
        sec("Shipment", [
          T("shipNo", "Shipment No.", { readOnly: true, placeholder: "Auto" }),
          orderLink(),
          T("invoiceNo", "Invoice No.", {
            placeholder: "e.g. CKCL/FDI-14/2026",
          }),
          D("invoiceDate", "Invoice Date"),
          S("status", "Status", "shipmentStatus", { default: "Planned" }),
          S("docsStatus", "Docs Status", "docsStatus", { default: "Pending" }),
        ]),
        sec(
          "Order info (auto-filled from Order)",
          inh(
            [
              "buyerId",
              "consignee",
              "notifyParty",
              "shipmentMode",
              "incoterm",
              "currency",
              "paymentTerms",
              "portLoading",
              "portDischarge",
              "factoryId",
              "totalQty",
            ],
            { totalQty: { label: "Order Qty" } },
          ),
        ),
        sec("Logistics", [
          T("bookingNo", "Booking No."),
          T("forwarder", "Forwarder / CNF"),
          T("vesselName", "Vessel / Flight"),
          T("voyageNo", "Voyage No."),
          D("exFactoryDate", "Ex-factory Date"),
          D("etd", "ETD"),
          D("eta", "ETA"),
          T("blNo", "B/L / AWB No."),
          T("containerNo", "Container No."),
          T("sealNo", "Seal No."),
          N("cartons", "Total Cartons"),
          N("grossWeight", "Gross Weight (kg)"),
          N("netWeight", "Net Weight (kg)"),
          N("cbm", "CBM"),
        ]),
        sec("Quantity reconciliation (auto)", [
          C("shippedQty", "Shipped Qty", (v) => sumRows(v.lines, "qty")),
          CM("shippedValue", "Shipped Value", (v) =>
            round(sumRows(v.lines, "amount")),
          ),
          C("shortQty", "Short Qty", (v) =>
            Math.max(0, num(v.totalQty) - sumRows(v.lines, "qty")),
          ),
          C("excessQty", "Excess Qty", (v) =>
            Math.max(0, sumRows(v.lines, "qty") - num(v.totalQty)),
          ),
          N("cancelQty", "Cancel Qty"),
          A("remarks", "Remarks"),
        ]),
      ],
      grids: [
        grid(
          "lines",
          "Packing / Invoice Lines",
          [
            gcol.text("style", "Style"),
            gcol.text("color", "Colour"),
            gcol.text("description", "Description"),
            gcol.num("cartons", "Cartons"),
            gcol.num("qty", "Qty (pcs)"),
            gcol.money("unitPrice", "Unit Price"),
            gcol.calcMoney("amount", "Amount", lineAmount),
          ],
          { totals: ["cartons", "qty", "amount"] },
        ),
      ],
      printVariants: [
        { key: "packing-list", label: "Packing List" },
        { key: "commercial-invoice", label: "Commercial Invoice" },
        { key: "shipping-advice", label: "Shipping Advice" },
      ],
      print: {
        title: "SHIPMENT RECORD",
        signatures: ["Prepared By", "Shipping Manager", "Approved By"],
      },
    });
    commissionInvoices = entity({
      key: "commissionInvoices",
      slug: "commission-invoices",
      module: "bd",
      label: "Commission Invoice",
      plural: "Commission Invoices",
      icon: "FiPercent",
      autoNo: { field: "invNo", prefix: "COM-", pad: 5 },
      display: (r) => r.invNo,
      statusField: "status",
      dateField: "date",
      searchFields: ["invNo"],
      listColumns: [
        "invNo",
        "date",
        "buyerId",
        "orderId",
        "fobValue",
        "commissionPct",
        "amount",
        "status",
      ],
      filters: ["buyerId", "status"],
      sections: [
        sec("Commission invoice", [
          T("invNo", "Invoice No.", { readOnly: true, placeholder: "Auto" }),
          D("date", "Date"),
          orderLink(),
          R("shipmentId", "Shipment", "shipments"),
          R("buyerId", "Buyer", "buyers", { inherit: true }),
          M("fobValue", "FOB Value"),
          P("commissionPct", "Commission %", { default: 5 }),
          CM("amount", "Commission Amount", (v) =>
            round((num(v.fobValue) * num(v.commissionPct)) / 100),
          ),
          S("status", "Status", "invoiceStatus", { default: "Unpaid" }),
          A("remarks", "Remarks"),
        ]),
      ],
      print: {
        title: "COMMISSION INVOICE",
        signatures: ["Prepared By", "Accounts", "Authorised Signatory"],
      },
    });
    debitCreditNotes = entity({
      key: "debitCreditNotes",
      slug: "debit-credit-notes",
      module: "bd",
      label: "Debit / Credit Note",
      plural: "Debit & Credit Notes",
      icon: "FiFileMinus",
      autoNo: { field: "noteNo", prefix: "DCN-", pad: 5 },
      display: (r) => r.noteNo,
      dateField: "date",
      statusField: "status",
      searchFields: ["noteNo", "reason"],
      listColumns: [
        "noteNo",
        "date",
        "type",
        "buyerId",
        "orderId",
        "reason",
        "amount",
        "status",
      ],
      filters: ["type", "status"],
      sections: [
        sec("Note", [
          T("noteNo", "Note No.", { readOnly: true, placeholder: "Auto" }),
          D("date", "Date"),
          S("type", "Type", "noteTypes", { required: true }),
          orderLink({ required: false }),
          R("buyerId", "Buyer", "buyers"),
          R("supplierId", "Supplier / Factory party", "suppliers"),
          T("reason", "Reason", { span: 2 }),
          M("amount", "Amount", { required: true }),
          S("status", "Status", "invoiceStatus", { default: "Unpaid" }),
          A("remarks", "Remarks"),
        ]),
      ],
      print: {
        title: "DEBIT / CREDIT NOTE",
        signatures: ["Prepared By", "Authorised Signatory"],
      },
    });
    documents = entity({
      key: "documents",
      slug: "document-store",
      module: "bd",
      label: "Document",
      plural: "Document Store (Order Files)",
      icon: "FiFolder",
      autoNo: { field: "docNo", prefix: "DOC-", pad: 5 },
      display: (r) => `${r.docNo} \xB7 ${r.title || ""}`,
      dateField: "date",
      searchFields: ["docNo", "title", "category"],
      listColumns: ["docNo", "date", "orderId", "category", "title", "file"],
      filters: ["category"],
      sections: [
        sec("Document", [
          T("docNo", "Doc No.", { readOnly: true, placeholder: "Auto" }),
          orderLink({ required: false }),
          S("category", "Category", "docCategories", { required: true }),
          T("title", "Title", { required: true, span: 2 }),
          D("date", "Date"),
          F("file", "File", { required: true }),
          A("notes", "Notes"),
        ]),
      ],
      print: { title: "DOCUMENT REGISTER ENTRY", signatures: ["Uploaded By"] },
    });
  },
});

// src/Components/constants/schema/entities.ops.js
var entities_ops_exports = {};
__export(entities_ops_exports, {
  attendance: () => attendance,
  bankAccounts: () => bankAccounts,
  bankTransactions: () => bankTransactions,
  cashAdjustments: () => cashAdjustments,
  cheques: () => cheques,
  creditVouchers: () => creditVouchers,
  currencies: () => currencies,
  dailyProduction: () => dailyProduction,
  debitVouchers: () => debitVouchers,
  designations: () => designations,
  employees: () => employees,
  expenseCategories: () => expenseCategories,
  incomeCategories: () => incomeCategories,
  leaves: () => leaves,
  materialRequisitions: () => materialRequisitions,
  productionPlans: () => productionPlans,
  salaries: () => salaries,
  stockLedger: () => stockLedger,
  users: () => users,
});
var productionPlans,
  dailyProduction,
  materialRequisitions,
  stockLedger,
  bankAccounts,
  bankTransactions,
  cashAdjustments,
  cheques,
  incomeCategories,
  expenseCategories,
  partyFields,
  creditVouchers,
  debitVouchers,
  designations,
  employees,
  attendance,
  leaves,
  earn,
  ded,
  salaries,
  users,
  currencies;
var init_entities_ops = __esm({
  "src/Components/constants/schema/entities.ops.js"() {
    init_define_import_meta_env();
    init_helpers();
    init_orderFields();
    productionPlans = entity({
      key: "productionPlans",
      slug: "production-plans",
      module: "factory",
      label: "Production Plan",
      plural: "Production Plans & Milestones",
      icon: "FiCalendar",
      autoNo: { field: "planNo", prefix: "PLN-", pad: 5 },
      display: (r) => `${r.planNo} \xB7 ${r.styleNo || ""}`,
      statusField: "status",
      dateField: "startDate",
      searchFields: ["planNo", "styleNo", "line"],
      listColumns: [
        "planNo",
        "orderId",
        "styleNo",
        "factoryId",
        "line",
        "startDate",
        "endDate",
        "dailyTarget",
        "status",
      ],
      filters: ["factoryId", "status"],
      sections: [
        sec("Plan", [
          T("planNo", "Plan No.", { readOnly: true, placeholder: "Auto" }),
          orderLink(),
          T("line", "Line / Unit"),
          N("machines", "Machines Allocated"),
          N("dailyTarget", "Daily Target (pcs)"),
          D("startDate", "Start Date"),
          D("endDate", "End Date"),
          S("status", "Status", "planStatus", { default: "Planned" }),
        ]),
        sec(
          "Order info (auto-filled)",
          inh(
            ["buyerId", "styleNo", "factoryId", "totalQty", "factoryExDate"],
            {
              totalQty: { label: "Order Qty" },
            },
          ),
        ),
        sec("Milestones   planned", [
          D("yarnInhousePlan", "Bulk Yarn In-house (plan)"),
          D("knittingStartPlan", "Knitting Start (plan)"),
          D("linkingStartPlan", "Linking Start (plan)"),
          D("finishingStartPlan", "Finishing Start (plan)"),
          D("finalInspectionPlan", "Final Inspection (plan)"),
          D("exFactoryPlan", "Ex-factory (plan)"),
        ]),
        sec("Milestones   actual", [
          D("yarnInhouseDate", "Bulk Yarn Inhoused Date"),
          D("knittingStart", "Knitting Start"),
          D("linkingStart", "Linking Start"),
          D("finishingStart", "Finishing Start"),
          D("finalInspectionDate", "Final Inspection Date"),
          D("exFactoryDate", "Ex-factory Date"),
          A("remarks", "Remarks"),
        ]),
      ],
      print: {
        title: "PRODUCTION PLAN & MILESTONES",
        signatures: ["Production Manager", "Merchandiser", "Approved By"],
      },
    });
    dailyProduction = entity({
      key: "dailyProduction",
      slug: "daily-production",
      module: "factory",
      label: "Daily Production",
      plural: "Daily Production Report",
      icon: "FiActivity",
      autoNo: { field: "prodNo", prefix: "DPR-", pad: 5 },
      display: (r) => `${r.prodNo} \xB7 ${r.date || ""}`,
      dateField: "date",
      searchFields: ["prodNo", "styleNo", "line"],
      listColumns: [
        "prodNo",
        "date",
        "orderId",
        "styleNo",
        "line",
        "totalToday",
        "remarks",
      ],
      filters: ["factoryId"],
      sections: [
        sec("Report", [
          T("prodNo", "Report No.", { readOnly: true, placeholder: "Auto" }),
          orderLink(),
          D("date", "Production Date", { required: true }),
          T("line", "Line / Unit"),
          C("totalToday", "Total Output Today", (v) =>
            sumRows(v.stages, "daily"),
          ),
          A("remarks", "Remarks"),
        ]),
        sec(
          "Order info (auto-filled)",
          inh(["buyerId", "styleNo", "colorWay", "factoryId", "totalQty"], {
            totalQty: { label: "Order Qty" },
          }),
        ),
      ],
      grids: [
        grid(
          "stages",
          "Stage-wise Production",
          [
            gcol.sel("stage", "Stage", "prodStages"),
            gcol.num("daily", "Today / Daily"),
            gcol.num("total", "Total (TTL)"),
            gcol.calc("balance", "Balance", (r, v) =>
              Math.max(0, num(v.totalQty) - num(r.total)),
            ),
            gcol.num("received", "Received (Print/Emb)"),
            gcol.text("remarks", "Remarks"),
          ],
          { totals: ["daily"] },
        ),
      ],
      print: {
        title: "DAILY PRODUCTION REPORT",
        signatures: ["Line Supervisor", "Production Manager"],
      },
    });
    materialRequisitions = entity({
      key: "materialRequisitions",
      slug: "material-requisitions",
      module: "factory",
      label: "Requisition",
      plural: "Material Requisitions",
      icon: "FiClipboard",
      autoNo: { field: "reqNo", prefix: "REQ-", pad: 5 },
      display: (r) => r.reqNo,
      statusField: "status",
      dateField: "date",
      searchFields: ["reqNo", "requestedBy"],
      listColumns: ["reqNo", "date", "orderId", "requestedBy", "status"],
      filters: ["status"],
      sections: [
        sec("Requisition", [
          T("reqNo", "Requisition No.", {
            readOnly: true,
            placeholder: "Auto",
          }),
          orderLink(),
          D("date", "Date"),
          T("requestedBy", "Requested By"),
          S("status", "Status", "poStatus", { default: "Ordered" }),
          A("remarks", "Remarks"),
        ]),
        sec("Order info (auto-filled)", inh(["styleNo", "factoryId"])),
      ],
      grids: [
        grid(
          "items",
          "Items",
          [
            gcol.sel("type", "Type", "bomCategories"),
            gcol.text("item", "Item"),
            gcol.text("color", "Colour"),
            gcol.text("unit", "Unit"),
            gcol.num("reqQty", "Required Qty"),
            gcol.num("issuedQty", "Issued Qty"),
            gcol.calc(
              "balance",
              "Balance",
              (r) => num(r.reqQty) - num(r.issuedQty),
            ),
          ],
          { totals: ["reqQty", "issuedQty"] },
        ),
      ],
      print: {
        title: "MATERIAL REQUISITION",
        signatures: ["Requested By", "Store Keeper", "Approved By"],
      },
    });
    stockLedger = entity({
      key: "stockLedger",
      slug: "stock-ledger",
      module: "factory",
      label: "Stock Entry",
      plural: "Stock Ledger (Inventory)",
      icon: "FiDatabase",
      autoNo: { field: "txnNo", prefix: "STK-", pad: 5 },
      display: (r) => r.txnNo,
      dateField: "date",
      searchFields: ["txnNo", "itemName"],
      listColumns: [
        "txnNo",
        "date",
        "itemType",
        "itemName",
        "direction",
        "qty",
        "unit",
        "orderId",
        "supplierId",
      ],
      filters: ["itemType", "direction"],
      sections: [
        sec("Stock movement", [
          T("txnNo", "Txn No.", { readOnly: true, placeholder: "Auto" }),
          D("date", "Date", { required: true }),
          S("itemType", "Item Type", "bomCategories"),
          T("itemName", "Item Name", { required: true, span: 2 }),
          S(
            "direction",
            "Direction",
            [
              { value: "In", label: "In (Receive)" },
              { value: "Out", label: "Out (Issue)" },
            ],
            { required: true },
          ),
          N("qty", "Qty", { required: true }),
          T("unit", "Unit"),
          orderLink({ required: false }),
          R("supplierId", "Supplier", "suppliers"),
          T("ref", "Challan / Ref No."),
          A("remarks", "Remarks"),
        ]),
      ],
      print: {
        title: "STOCK MOVEMENT VOUCHER",
        signatures: ["Store Keeper", "Received / Issued By"],
      },
    });
    bankAccounts = entity({
      key: "bankAccounts",
      slug: "bank-accounts",
      module: "accounts",
      label: "Bank Account",
      plural: "Bank Accounts",
      icon: "FiCreditCard",
      quick: true,
      display: (r) => `${r.bankName}   ${r.accountNumber}`,
      statusField: "status",
      searchFields: ["accountHolder", "bankName", "accountNumber"],
      listColumns: [
        "accountHolder",
        "bankName",
        "accountNumber",
        "branch",
        "routing",
        "openingBalance",
        "status",
      ],
      filters: ["status"],
      sections: [
        sec("Bank account", [
          T("accountHolder", "Account Holder Name", { required: true }),
          T("bankName", "Bank Name", { required: true }),
          T("accountNumber", "Account Number", { required: true }),
          T("branch", "Branch Name"),
          T("routing", "Routing / Swift Number"),
          S("currency", "Currency", "currencies", { default: "USD" }),
          M("openingBalance", "Opening Balance"),
          S("status", "Status", "activeStatus", { default: "Active" }),
        ]),
      ],
      print: {
        title: "BANK ACCOUNT RECORD",
        signatures: ["Prepared By", "Authorised Signatory"],
      },
    });
    bankTransactions = entity({
      key: "bankTransactions",
      slug: "bank-transactions",
      module: "accounts",
      label: "Bank Transaction",
      plural: "Deposit / Withdraw / Transfer",
      icon: "FiRepeat",
      autoNo: { field: "txnNo", prefix: "BTX-", pad: 5 },
      display: (r) => r.txnNo,
      dateField: "date",
      searchFields: ["txnNo", "note"],
      listColumns: [
        "txnNo",
        "date",
        "type",
        "bankFromId",
        "bankToId",
        "amount",
        "note",
      ],
      filters: ["type"],
      sections: [
        sec("Balance transfer", [
          T("txnNo", "Txn No.", { readOnly: true, placeholder: "Auto" }),
          S("type", "Transfer Type", "bankTxnTypes", {
            required: true,
            default: "Deposit",
          }),
          D("date", "Date", { required: true }),
          R("bankFromId", "Bank From", "bankAccounts", {
            showIf: (v) =>
              ["Withdraw", "Bank to Bank Transfer", "Bank to Cash"].includes(
                v.type,
              ),
          }),
          R("bankToId", "Bank To", "bankAccounts", {
            showIf: (v) =>
              ["Deposit", "Bank to Bank Transfer", "Cash to Bank"].includes(
                v.type,
              ),
          }),
          M("amount", "Amount", { required: true }),
          A("note", "Note"),
        ]),
      ],
      print: {
        title: "BANK TRANSACTION VOUCHER",
        signatures: ["Prepared By", "Accounts Manager", "Approved By"],
      },
    });
    cashAdjustments = entity({
      key: "cashAdjustments",
      slug: "cash-in-hand",
      module: "accounts",
      label: "Cash Adjustment",
      plural: "Cash in Hand (Adjustments)",
      icon: "FiDollarSign",
      autoNo: { field: "txnNo", prefix: "CSH-", pad: 5 },
      display: (r) => r.txnNo,
      dateField: "date",
      searchFields: ["txnNo", "note", "description"],
      listColumns: ["txnNo", "date", "type", "note", "amount", "description"],
      filters: ["type"],
      sections: [
        sec("Adjust cash", [
          T("txnNo", "Txn No.", { readOnly: true, placeholder: "Auto" }),
          S("type", "Type", "cashTypes", { required: true }),
          M("amount", "Amount", { required: true }),
          T("note", "Note", { placeholder: "Main cash / Petty cash" }),
          D("date", "Adjustment Date", { required: true }),
          A("description", "Description"),
        ]),
      ],
      print: {
        title: "CASH ADJUSTMENT VOUCHER",
        signatures: ["Prepared By", "Accounts Manager"],
      },
    });
    cheques = entity({
      key: "cheques",
      slug: "cheques",
      module: "accounts",
      label: "Cheque",
      plural: "Cheque Register",
      icon: "FiFileText",
      autoNo: { field: "chqNo", prefix: "CHQ-", pad: 5 },
      display: (r) => r.chequeNumber || r.chqNo,
      statusField: "status",
      dateField: "issueDate",
      searchFields: ["chqNo", "chequeNumber", "partyName"],
      listColumns: [
        "chequeNumber",
        "issueDate",
        "direction",
        "partyName",
        "bankId",
        "amount",
        "status",
      ],
      filters: ["direction", "status"],
      sections: [
        sec("Cheque", [
          T("chqNo", "Register No.", { readOnly: true, placeholder: "Auto" }),
          T("chequeNumber", "Cheque Number", { required: true }),
          D("issueDate", "Issue Date"),
          S("direction", "Income / Expense", "chequeDirection", {
            required: true,
          }),
          T("partyName", "Party Name"),
          R("bankId", "Bank", "bankAccounts"),
          M("amount", "Amount", { required: true }),
          T("chequeType", "Type", { default: "Account Payee" }),
          S("status", "Status", "chequeStatus", { default: "Unused" }),
          A("remarks", "Remarks"),
        ]),
      ],
      print: {
        title: "CHEQUE REGISTER ENTRY",
        signatures: ["Prepared By", "Accounts Manager"],
      },
    });
    incomeCategories = entity({
      key: "incomeCategories",
      slug: "income-categories",
      module: "accounts",
      label: "Income Category",
      plural: "Income Categories",
      icon: "FiTrendingUp",
      quick: true,
      display: (r) => r.name,
      statusField: "status",
      listColumns: ["name", "description", "status"],
      searchFields: ["name"],
      sections: [
        sec("Category", [
          T("name", "Category Name", { required: true }),
          S("status", "Status", "activeStatus", { default: "Active" }),
          A("description", "Description"),
        ]),
      ],
    });
    expenseCategories = entity({
      key: "expenseCategories",
      slug: "expense-categories",
      module: "accounts",
      label: "Expense Category",
      plural: "Expense Categories",
      icon: "FiTrendingDown",
      quick: true,
      display: (r) => r.name,
      statusField: "status",
      listColumns: ["name", "description", "status"],
      searchFields: ["name"],
      sections: [
        sec("Category", [
          T("name", "Category Name", { required: true }),
          S("status", "Status", "activeStatus", { default: "Active" }),
          A("description", "Description"),
        ]),
      ],
    });
    partyFields = [
      S("partyType", "Party Type", "partyTypes", {
        required: true,
        default: "Buyer",
      }),
      {
        key: "partyId",
        label: "Party",
        type: "ref",
        ref: "buyers",
        refDynamic: (v) =>
          v.partyType === "Supplier" ? "suppliers" : "buyers",
        required: true,
        quick: true,
      },
    ];
    creditVouchers = entity({
      key: "creditVouchers",
      slug: "credit-vouchers",
      module: "accounts",
      label: "Credit Voucher",
      plural: "Credit Vouchers (Money In)",
      icon: "FiArrowDownLeft",
      autoNo: { field: "billNo", prefix: "CV-", pad: 5 },
      display: (r) => r.billNo,
      dateField: "billDate",
      searchFields: ["billNo", "voucherNo", "remarks"],
      listColumns: [
        "billNo",
        "voucherNo",
        "transactionBy",
        "partyId",
        "billDate",
        "paymentType",
        "paymentMethod",
        "amount",
      ],
      filters: ["paymentType", "paymentMethod"],
      sections: [
        sec("Credit voucher", [
          T("billNo", "Bill No.", { readOnly: true, placeholder: "Auto" }),
          T("voucherNo", "Credit Voucher No."),
          ...partyFields,
          D("billDate", "Bill Date", { required: true }),
          S("paymentType", "Payment Type", "paymentTypes", {
            default: "Advance Payment",
          }),
          S("paymentMethod", "Payment Method", "paymentMethods", {
            required: true,
            default: "Bank",
          }),
          R("bankId", "Bank Account", "bankAccounts", {
            showIf: (v) => v.paymentMethod === "Bank",
          }),
          R("categoryId", "Income Category", "incomeCategories", {
            quick: true,
          }),
          R("orderId", "Order (optional)", "orders"),
          M("amount", "Credit Amount", { required: true }),
          T("transactionBy", "Transaction By"),
          A("remarks", "Remarks"),
        ]),
      ],
      print: {
        title: "CREDIT VOUCHER (MONEY RECEIPT)",
        signatures: ["Received By", "Accounts Manager", "Authorised Signatory"],
        voucher: true,
      },
    });
    debitVouchers = entity({
      key: "debitVouchers",
      slug: "debit-vouchers",
      module: "accounts",
      label: "Debit Voucher",
      plural: "Debit Vouchers (Money Out)",
      icon: "FiArrowUpRight",
      autoNo: { field: "billNo", prefix: "DV-", pad: 5 },
      display: (r) => r.billNo,
      dateField: "billDate",
      searchFields: ["billNo", "voucherNo", "particulars", "remarks"],
      listColumns: [
        "billNo",
        "voucherNo",
        "transactionBy",
        "partyId",
        "expenseFor",
        "billDate",
        "paymentType",
        "paymentMethod",
        "amount",
      ],
      filters: ["expenseFor", "paymentMethod"],
      sections: [
        sec("Debit voucher", [
          T("billNo", "Bill No.", { readOnly: true, placeholder: "Auto" }),
          T("voucherNo", "Debit Voucher No."),
          ...partyFields.map((f) => ({ ...f, required: false })),
          D("billDate", "Bill Date", { required: true }),
          S("expenseFor", "Payment Purpose", "debitPurposes", {
            required: true,
          }),
          R("categoryId", "Expense Category", "expenseCategories", {
            quick: true,
          }),
          S("paymentType", "Payment Type", "paymentTypes", {
            default: "Due Bill",
          }),
          S("paymentMethod", "Payment Method", "paymentMethods", {
            required: true,
            default: "Cash",
          }),
          R("bankId", "Bank Account", "bankAccounts", {
            showIf: (v) => v.paymentMethod === "Bank",
          }),
          R("orderId", "Order (optional)", "orders"),
          M("amount", "Debit Amount", { required: true }),
          T("particulars", "Particulars"),
          T("transactionBy", "Transaction By"),
          A("remarks", "Remarks"),
        ]),
      ],
      print: {
        title: "DEBIT VOUCHER (PAYMENT)",
        signatures: [
          "Prepared By",
          "Accounts Manager",
          "Authorised Signatory",
          "Received By",
        ],
        voucher: true,
      },
    });
    designations = entity({
      key: "designations",
      slug: "designations",
      module: "hr",
      label: "Designation",
      plural: "Designations",
      icon: "FiAward",
      quick: true,
      display: (r) => r.name,
      listColumns: ["name", "description"],
      searchFields: ["name"],
      sections: [
        sec("Designation", [
          T("name", "Designation Name", { required: true }),
          A("description", "Description"),
        ]),
      ],
    });
    employees = entity({
      key: "employees",
      slug: "employees",
      module: "hr",
      label: "Employee",
      plural: "Employees",
      icon: "FiUser",
      autoNo: { field: "empCode", prefix: "EMP-", pad: 4 },
      display: (r) => `${r.name} (${r.empCode})`,
      statusField: "status",
      dateField: "joiningDate",
      searchFields: ["empCode", "name", "phone", "email"],
      listColumns: [
        "photo",
        "empCode",
        "joiningDate",
        "name",
        "phone",
        "designationId",
        "department",
        "grossSalary",
        "status",
      ],
      filters: ["department", "designationId", "status"],
      sections: [
        sec("Personal", [
          T("empCode", "Employee ID", { readOnly: true, placeholder: "Auto" }),
          T("name", "Full Name", { required: true, span: 2 }),
          PH("phone", "Phone Number", { required: true }),
          E("email", "Email"),
          S("gender", "Gender", "genders"),
          D("birthDate", "Birth Date"),
          A("address", "Address", { span: 3 }),
          I("photo", "Photo"),
          T("emergencyContact", "Emergency Contact"),
        ]),
        sec("Employment", [
          D("joiningDate", "Joining Date", { required: true }),
          R("designationId", "Designation", "designations", {
            required: true,
            quick: true,
          }),
          S("department", "Department", "hrDepartments"),
          S("employmentType", "Employment Type", "employmentTypes"),
          S("status", "Status", "employeeStatus", { default: "Active" }),
          T("bankAccountNo", "Bank / Mobile Account"),
        ]),
        sec("Salary structure", [
          M("basic", "Basic Salary"),
          M("houseRent", "House Rent"),
          M("medical", "Medical"),
          M("conveyance", "Conveyance"),
          M("mobile", "Mobile Allowance"),
          CM("grossSalary", "Gross Salary", (v) =>
            round(
              num(v.basic) +
                num(v.houseRent) +
                num(v.medical) +
                num(v.conveyance) +
                num(v.mobile),
            ),
          ),
        ]),
        sec("Identity documents", [
          T("nidNumber", "NID / Passport No."),
          F("nidFront", "NID / Passport (front)"),
          F("nidBack", "NID / Passport back (optional)"),
        ]),
      ],
      print: {
        title: "EMPLOYEE PROFILE",
        signatures: ["HR Manager", "Employee"],
      },
    });
    attendance = entity({
      key: "attendance",
      slug: "attendance",
      module: "hr",
      label: "Attendance",
      plural: "Attendance",
      icon: "FiClock",
      display: (r) => r.date,
      statusField: "status",
      dateField: "date",
      searchFields: [],
      listColumns: [
        "date",
        "employeeId",
        "inTime",
        "outTime",
        "otHours",
        "status",
        "remarks",
      ],
      filters: ["employeeId", "status"],
      sections: [
        sec("Attendance", [
          D("date", "Date", { required: true }),
          R("employeeId", "Employee", "employees", { required: true }),
          T("inTime", "In Time", { placeholder: "09:00" }),
          T("outTime", "Out Time", { placeholder: "18:00" }),
          N("otHours", "OT Hours"),
          S("status", "Status", "attendanceStatus", { default: "Present" }),
          T("remarks", "Remarks"),
        ]),
      ],
      print: { title: "ATTENDANCE RECORD", signatures: ["HR Manager"] },
    });
    leaves = entity({
      key: "leaves",
      slug: "leave-requests",
      module: "hr",
      label: "Leave",
      plural: "Leave Requests",
      icon: "FiSun",
      autoNo: { field: "leaveNo", prefix: "LV-", pad: 4 },
      display: (r) => r.leaveNo,
      statusField: "status",
      dateField: "fromDate",
      searchFields: ["leaveNo", "reason"],
      listColumns: [
        "leaveNo",
        "employeeId",
        "type",
        "fromDate",
        "toDate",
        "days",
        "status",
      ],
      filters: ["employeeId", "type", "status"],
      sections: [
        sec("Leave", [
          T("leaveNo", "Leave No.", { readOnly: true, placeholder: "Auto" }),
          R("employeeId", "Employee", "employees", { required: true }),
          S("type", "Leave Type", "leaveTypes", { required: true }),
          D("fromDate", "From", { required: true }),
          D("toDate", "To", { required: true }),
          C("days", "Days", (v) =>
            v.fromDate && v.toDate
              ? Math.max(
                  1,
                  Math.round(
                    (new Date(v.toDate) - new Date(v.fromDate)) / 864e5,
                  ) + 1,
                )
              : 0,
          ),
          S("status", "Status", "leaveStatus", { default: "Pending" }),
          T("approvedBy", "Approved By"),
          A("reason", "Reason"),
        ]),
      ],
      print: {
        title: "LEAVE APPLICATION",
        signatures: ["Employee", "Supervisor", "HR Manager"],
      },
    });
    earn = (v) =>
      num(v.basic) +
      num(v.houseRent) +
      num(v.medical) +
      num(v.conveyance) +
      num(v.mobile) +
      num(v.overtime) +
      num(v.bonus);
    ded = (v) =>
      num(v.taxDeduct) +
      num(v.pfDeduct) +
      num(v.advanceDeduct) +
      num(v.absentDeduct);
    salaries = entity({
      key: "salaries",
      slug: "salary-sheet",
      module: "hr",
      label: "Salary",
      plural: "Payroll / Salary Sheet",
      icon: "FiCreditCard",
      autoNo: { field: "payNo", prefix: "PAY-", pad: 5 },
      display: (r) => r.payNo,
      statusField: "status",
      dateField: "payDate",
      searchFields: ["payNo"],
      listColumns: [
        "payNo",
        "employeeId",
        "month",
        "year",
        "grossEarn",
        "totalDeduct",
        "netSalary",
        "paidAmount",
        "dueSalary",
        "status",
      ],
      filters: ["employeeId", "month", "year", "status"],
      sections: [
        sec("Pay period", [
          T("payNo", "Payslip No.", { readOnly: true, placeholder: "Auto" }),
          R("employeeId", "Employee", "employees", { required: true }),
          S("month", "Salary Month", "months", { required: true }),
          S("year", "Salary Year", "years", {
            required: true,
            default: "2026",
          }),
          D("payDate", "Pay Date"),
          S("paymentMethod", "Payment Method", "paymentMethods"),
          S("status", "Status", "salaryStatus", { default: "Due" }),
        ]),
        sec("Earnings", [
          M("basic", "Basic"),
          M("houseRent", "House Rent"),
          M("medical", "Medical"),
          M("conveyance", "Conveyance"),
          M("mobile", "Mobile"),
          M("overtime", "Overtime"),
          M("bonus", "Bonus / Festival"),
          CM("grossEarn", "Gross Earnings", (v) => round(earn(v))),
        ]),
        sec("Deductions", [
          M("taxDeduct", "Income Tax (AIT)"),
          M("pfDeduct", "Provident Fund"),
          M("advanceDeduct", "Advance Recovery"),
          M("absentDeduct", "Absent Deduction"),
          CM("totalDeduct", "Total Deductions", (v) => round(ded(v))),
        ]),
        sec("Net pay", [
          CM("netSalary", "Net Salary", (v) => round(earn(v) - ded(v))),
          M("paidAmount", "Paid Amount"),
          CM("dueSalary", "Due Salary", (v) =>
            round(earn(v) - ded(v) - num(v.paidAmount)),
          ),
          A("notes", "Notes"),
        ]),
      ],
      printVariants: [{ key: "payslip", label: "Payslip" }],
      print: {
        title: "SALARY SHEET / PAYSLIP",
        signatures: ["Prepared By (HR)", "Accounts", "Employee Signature"],
      },
    });
    users = entity({
      key: "users",
      slug: "users",
      module: "admin",
      label: "User",
      plural: "System Users",
      icon: "FiUserCheck",
      display: (r) => r.name,
      statusField: "status",
      searchFields: ["name", "email", "phone", "department"],
      listColumns: [
        "photo",
        "name",
        "phone",
        "email",
        "role",
        "department",
        "status",
      ],
      filters: ["role", "status"],
      sections: [
        sec("User account", [
          T("name", "Full Name", { required: true }),
          PH("phone", "Phone"),
          E("email", "User Name (Email)", { required: true }),
          S("role", "Role", "userRoles", { required: true }),
          T("department", "Department"),
          S("status", "Status", "activeStatus", { default: "Active" }),
          PW("password", "Password", {
            placeholder: "Demo build: not enforced",
          }),
          I("photo", "Upload Image"),
          T("avatarColor", "Avatar Colour (hex)", { placeholder: "#0f8a3c" }),
        ]),
      ],
      print: { title: "USER ACCOUNT RECORD", signatures: ["Admin"] },
    });
    currencies = entity({
      key: "currencies",
      slug: "currencies",
      module: "admin",
      label: "Currency",
      plural: "Currencies",
      icon: "FiDollarSign",
      display: (r) => r.code,
      statusField: "status",
      searchFields: ["name", "code"],
      listColumns: [
        "name",
        "code",
        "symbol",
        "position",
        "rate",
        "isDefault",
        "status",
      ],
      filters: ["status"],
      sections: [
        sec("Currency", [
          T("name", "Name", { required: true }),
          T("code", "Code", { required: true }),
          T("symbol", "Symbol", { required: true }),
          S("position", "Position", "currencyPosition"),
          N("rate", "Rate (vs USD)", { default: 1 }),
          B("isDefault", "Default currency"),
          S("status", "Status", "activeStatus", { default: "Active" }),
        ]),
      ],
    });
  },
});

// src/Components/constants/schema/index.js
var schema_exports = {};
__export(schema_exports, {
  ENTITIES: () => ENTITIES,
  ENTITY_BY_KEY: () => ENTITY_BY_KEY,
  ENTITY_BY_SLUG: () => ENTITY_BY_SLUG,
  OF: () => OF,
  ORDER_INHERIT_KEYS: () => ORDER_INHERIT_KEYS,
  ORDER_LINKED: () => ORDER_LINKED,
  TNA_TEMPLATE: () => TNA_TEMPLATE,
  allFields: () => allFields,
  fieldOf: () => fieldOf,
  getEntity: () => getEntity,
  getEntityBySlug: () => getEntityBySlug,
  inh: () => inh,
});
var ENTITIES,
  ENTITY_BY_KEY,
  ENTITY_BY_SLUG,
  getEntity,
  getEntityBySlug,
  allFields,
  fieldOf,
  ORDER_LINKED;
var init_schema = __esm({
  "src/Components/constants/schema/index.js"() {
    init_define_import_meta_env();
    init_entities_core();
    init_entities_bd();
    init_entities_ops();
    init_entities_bd();
    init_orderFields();
    ENTITIES = [
      ...Object.values(entities_core_exports),
      ...Object.values(entities_bd_exports).filter((e) => e && e.key),
      ...Object.values(entities_ops_exports),
    ].filter((e) => e && e.key && e.sections);
    ENTITY_BY_KEY = Object.fromEntries(ENTITIES.map((e) => [e.key, e]));
    ENTITY_BY_SLUG = Object.fromEntries(ENTITIES.map((e) => [e.slug, e]));
    getEntity = (key) => ENTITY_BY_KEY[key];
    getEntityBySlug = (slug) => ENTITY_BY_SLUG[slug];
    allFields = (ent) => ent.sections.flatMap((s) => s.fields);
    fieldOf = (ent, key) => allFields(ent).find((f) => f.key === key);
    ORDER_LINKED = ENTITIES.filter((e) =>
      allFields(e).some((f) => f.orderLink),
    );
  },
});

// src/Components/constants/roles.js
var ROLES, ROLE_LABELS, ROLE_HOME_ROUTE, VALID_ROLES;
var init_roles = __esm({
  "src/Components/constants/roles.js"() {
    init_define_import_meta_env();
    ROLES = Object.freeze({
      ADMIN: "admin",
      US_OFFICE: "us_office",
      BD_OFFICE: "bd_office",
      FACTORY: "factory",
      ACCOUNTS: "accounts",
      HR: "hr",
    });
    ROLE_LABELS = Object.freeze({
      [ROLES.ADMIN]: "Management / Admin",
      [ROLES.US_OFFICE]: "US Office (Buyer Side)",
      [ROLES.BD_OFFICE]: "BD Office (Merchandising)",
      [ROLES.FACTORY]: "Factory / Garments",
      [ROLES.ACCOUNTS]: "Accounts & Bank",
      [ROLES.HR]: "HR & Payroll",
    });
    ROLE_HOME_ROUTE = Object.freeze({
      [ROLES.ADMIN]: "/app/admin/dashboard",
      [ROLES.US_OFFICE]: "/app/us-office/dashboard",
      [ROLES.BD_OFFICE]: "/app/bd-office/dashboard",
      [ROLES.FACTORY]: "/app/factory/dashboard",
      [ROLES.ACCOUNTS]: "/app/accounts/dashboard",
      [ROLES.HR]: "/app/hr/dashboard",
    });
    VALID_ROLES = Object.values(ROLES);
  },
});

// src/Components/constants/permissions.js
function defaultPermissions(role) {
  if (role === ROLES.ADMIN)
    return Object.fromEntries(ENTITIES.map((e) => [e.key, FULL]));
  const own = OWN_MODULE[role] || [];
  const ov = OVERRIDES[role] || {};
  return Object.fromEntries(
    ENTITIES.map((e) => [
      e.key,
      ov[e.key] !== void 0
        ? ov[e.key]
        : own.includes(e.module)
          ? FULL
          : e.module === "masters"
            ? READ
            : [],
    ]),
  );
}
function setRolesCache(records) {
  cache2 = Object.fromEntries(
    (records || []).map((r) => [r.id, r.permissions || {}]),
  );
}
function can(role, entityKey, action = "view") {
  if (!role) return false;
  if (role === ROLES.ADMIN) return true;
  const perms = (cache2 && cache2[role]) || defaultPermissions(role);
  return (perms[entityKey] || []).includes(action);
}
var ACTIONS,
  ACTION_LABELS,
  FULL,
  READ,
  WRITE,
  OWN_MODULE,
  OVERRIDES,
  defaultRoleRecords,
  cache2,
  rolesWithAccess;
var init_permissions = __esm({
  "src/Components/constants/permissions.js"() {
    init_define_import_meta_env();
    init_schema();
    init_roles();
    ACTIONS = ["view", "create", "edit", "delete", "print", "approve"];
    ACTION_LABELS = {
      view: "View",
      create: "Create",
      edit: "Edit",
      delete: "Delete",
      print: "Print",
      approve: "Approve",
    };
    FULL = [...ACTIONS];
    READ = ["view", "print"];
    WRITE = ["view", "create", "edit", "print"];
    OWN_MODULE = {
      [ROLES.US_OFFICE]: ["us"],
      [ROLES.BD_OFFICE]: ["bd"],
      [ROLES.FACTORY]: ["factory"],
      [ROLES.ACCOUNTS]: ["accounts"],
      [ROLES.HR]: ["hr"],
    };
    OVERRIDES = {
      [ROLES.US_OFFICE]: {
        buyers: FULL,
        orders: FULL,
        samples: READ,
        compliance: READ,
        shipments: READ,
        styles: READ,
        techpacks: READ,
        costings: READ,
        tna: READ,
        factories: READ,
        yarns: READ,
        documents: WRITE,
        inspections: READ,
        productionPlans: READ,
        dailyProduction: READ,
        labTests: READ,
        boms: READ,
        measurements: READ,
        blockPatterns: READ,
        commissionInvoices: WRITE,
        bankAccounts: [],
        users: [],
      },
      [ROLES.BD_OFFICE]: {
        buyers: WRITE,
        orders: WRITE,
        inquiries: READ,
        negotiations: READ,
        factories: FULL,
        suppliers: FULL,
        yarns: FULL,
        accessories: FULL,
        units: FULL,
        productionPlans: READ,
        dailyProduction: READ,
        stockLedger: READ,
        bankAccounts: READ,
        bankTransactions: [],
        creditVouchers: [],
        debitVouchers: [],
      },
      [ROLES.FACTORY]: {
        orders: READ,
        buyers: READ,
        salesContracts: READ,
        boms: READ,
        techpacks: READ,
        measurements: READ,
        blockPatterns: READ,
        samples: READ,
        tna: READ,
        compliance: READ,
        shipments: WRITE,
        purchaseOrders: READ,
        accessories: READ,
        accessoriesOrders: READ,
        yarns: READ,
        suppliers: READ,
        factories: READ,
        inspections: WRITE,
        ppMeetings: READ,
        styles: READ,
        documents: READ,
      },
      [ROLES.ACCOUNTS]: {
        buyers: WRITE,
        suppliers: WRITE,
        orders: READ,
        shipments: READ,
        btbLcs: FULL,
        commissionInvoices: FULL,
        debitCreditNotes: FULL,
        purchaseOrders: READ,
        accessoriesOrders: READ,
        costings: READ,
        budgets: READ,
        salesContracts: READ,
        bankAccounts: FULL,
        currencies: READ,
      },
      [ROLES.HR]: {
        designations: FULL,
        employees: FULL,
        attendance: FULL,
        leaves: FULL,
        salaries: FULL,
        users: [],
      },
    };
    defaultRoleRecords = () =>
      Object.values(ROLES).map((r) => ({
        id: r,
        name: r,
        permissions: defaultPermissions(r),
        locked: r === ROLES.ADMIN,
      }));
    cache2 = null;
    rolesWithAccess = (entityKey) =>
      Object.values(ROLES).filter((r) => can(r, entityKey, "view"));
  },
});

// src/Components/services/permissionsBoot.js
async function loadRoles() {
  let roles = await dataStore.load("roles", "roles.json");
  if (!roles.length) {
    roles = defaultRoleRecords();
    dataStore.replaceAll("roles", roles);
  }
  setRolesCache(roles);
  return roles;
}
function saveRoles(roles) {
  dataStore.replaceAll("roles", roles);
  setRolesCache(roles);
}
var init_permissionsBoot = __esm({
  "src/Components/services/permissionsBoot.js"() {
    init_define_import_meta_env();
    init_dataStore();
    init_permissions();
  },
});

// src/Components/context/AuthContext.jsx
var AuthContext_exports = {};
__export(AuthContext_exports, {
  AuthContext: () => AuthContext,
  AuthProvider: () => AuthProvider,
});
import {
  createContext,
  useCallback,
  useEffect as useEffect5,
  useMemo,
  useState as useState4,
} from "react";
import { jsx as jsx5 } from "react/jsx-runtime";
function readSession() {
  const p = safeJsonParse(localStorage.getItem(SESSION_KEY), null);
  if (!p || !p.user || !p.issuedAt || !VALID_ROLES.includes(p.user.role))
    return null;
  if (Date.now() - p.issuedAt > TIMEOUT) {
    localStorage.removeItem(SESSION_KEY);
    return null;
  }
  return p.user;
}
function AuthProvider({ children }) {
  const [user, setUser] = useState4(null);
  const [loading, setLoading] = useState4(true);
  useEffect5(() => {
    (async () => {
      await loadRoles();
      setUser(readSession());
      setLoading(false);
    })();
  }, []);
  const login2 = useCallback(async (email, password) => {
    const users3 = await dataStore.load("users", "users.json");
    const clean2 = sanitizeEmail(email);
    if (!clean2) return { success: false, message: "Invalid email format." };
    const found = users3.find(
      (u) => u.email.toLowerCase() === clean2 && u.status === "Active",
    );
    if (
      !found ||
      !password ||
      String(password).length < 6 ||
      (String(password) !== String(found.password || APP.demoPassword) &&
        String(password) !== APP.demoPassword)
    )
      return { success: false, message: "Invalid email or password." };
    const safe = {
      id: found.id,
      name: found.name,
      email: found.email,
      role: found.role,
      department: found.department,
      avatarColor: found.avatarColor,
      photo: found.photo || "",
    };
    localStorage.setItem(
      SESSION_KEY,
      JSON.stringify({ user: safe, issuedAt: Date.now() }),
    );
    setUser(safe);
    return { success: true, user: safe };
  }, []);
  const logout = useCallback(() => {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
  }, []);
  const value = useMemo(
    () => ({ user, loading, login: login2, logout }),
    [user, loading, login2, logout],
  );
  return /* @__PURE__ */ jsx5(AuthContext.Provider, { value, children });
}
var AuthContext, SESSION_KEY, TIMEOUT;
var init_AuthContext = __esm({
  "src/Components/context/AuthContext.jsx"() {
    init_define_import_meta_env();
    init_dataStore();
    init_permissionsBoot();
    init_sanitize();
    init_roles();
    init_appConfig();
    AuthContext = createContext(null);
    SESSION_KEY = "farriz_session";
    TIMEOUT = APP.sessionTimeoutMin * 60 * 1e3;
  },
});

// src/Components/hooks/useAuth.js
import { useContext } from "react";
var useAuth;
var init_useAuth = __esm({
  "src/Components/hooks/useAuth.js"() {
    init_define_import_meta_env();
    init_AuthContext();
    useAuth = () => useContext(AuthContext);
  },
});

// src/Components/Shared/Toast.jsx
import {
  FiCheckCircle,
  FiAlertTriangle,
  FiInfo,
  FiXCircle,
  FiRefreshCw,
  FiX as FiX2,
} from "react-icons/fi";
import { Link as Link2 } from "react-router-dom";
import { jsx as jsx6, jsxs as jsxs4 } from "react/jsx-runtime";
function Toast({ toast, onClose }) {
  const [cls, Ico, ico] = STYLE[toast.type] || STYLE.info;
  const body = /* @__PURE__ */ jsxs4("div", {
    className: "min-w-0 flex-1",
    children: [
      toast.title &&
        /* @__PURE__ */ jsx6("p", {
          className: "truncate text-sm font-bold",
          children: toast.title,
        }),
      /* @__PURE__ */ jsx6("p", {
        className: "line-clamp-3 text-[13px] leading-snug",
        children: toast.message,
      }),
    ],
  });
  return /* @__PURE__ */ jsxs4("div", {
    className: `pointer-events-auto flex animate-slide-right items-start gap-3 rounded-xl border p-3 ${cls}`,
    role: "status",
    children: [
      /* @__PURE__ */ jsx6(Ico, {
        size: 18,
        className: `mt-0.5 shrink-0 ${ico}`,
      }),
      toast.link
        ? /* @__PURE__ */ jsx6(Link2, {
            to: toast.link,
            onClick: onClose,
            className: "min-w-0 flex-1 hover:underline",
            children: body,
          })
        : body,
      /* @__PURE__ */ jsx6("button", {
        type: "button",
        onClick: onClose,
        className: "btn-icon h-6 w-6 shrink-0",
        "aria-label": "Dismiss",
        children: /* @__PURE__ */ jsx6(FiX2, { size: 14 }),
      }),
    ],
  });
}
var STYLE;
var init_Toast = __esm({
  "src/Components/Shared/Toast.jsx"() {
    init_define_import_meta_env();
    STYLE = {
      success: [
        "border-brand-300 bg-brand-50 text-brand-800",
        FiCheckCircle,
        "text-brand-600",
      ],
      warning: [
        "border-accent-300 bg-accent-50 text-accent-800",
        FiAlertTriangle,
        "text-accent-600",
      ],
      error: [
        "border-rose-300 bg-rose-50 text-rose-800",
        FiXCircle,
        "text-rose-600",
      ],
      info: [
        "border-teal-200 bg-teal-50 text-teal-800",
        FiInfo,
        "text-teal-600",
      ],
      change: [
        "border-navy-200 bg-navy-50 text-navy-800",
        FiRefreshCw,
        "text-navy-600",
      ],
    };
  },
});

// src/Components/context/ToastContext.jsx
var ToastContext_exports = {};
__export(ToastContext_exports, {
  ToastContext: () => ToastContext,
  ToastProvider: () => ToastProvider,
});
import {
  createContext as createContext2,
  useCallback as useCallback2,
  useMemo as useMemo2,
  useState as useState5,
} from "react";
import { jsx as jsx7, jsxs as jsxs5 } from "react/jsx-runtime";
function ToastProvider({ children }) {
  const [toasts, setToasts] = useState5([]);
  const remove = useCallback2(
    (id) => setToasts((t) => t.filter((x) => x.id !== id)),
    [],
  );
  const push = useCallback2(
    (message, type = "info", opts = {}) => {
      const id = ++seq;
      setToasts((t) => [
        ...t.slice(-4),
        { id, message, type, title: opts.title, link: opts.link },
      ]);
      setTimeout(() => remove(id), opts.duration || 5200);
    },
    [remove],
  );
  const value = useMemo2(() => ({ push }), [push]);
  return /* @__PURE__ */ jsxs5(ToastContext.Provider, {
    value,
    children: [
      children,
      /* @__PURE__ */ jsx7("div", {
        className:
          "no-print pointer-events-none fixed right-4 top-4 z-[100] flex w-[22rem] max-w-[calc(100vw-2rem)] flex-col gap-2",
        children: toasts.map((t) =>
          /* @__PURE__ */ jsx7(
            Toast,
            { toast: t, onClose: () => remove(t.id) },
            t.id,
          ),
        ),
      }),
    ],
  });
}
var ToastContext, seq;
var init_ToastContext = __esm({
  "src/Components/context/ToastContext.jsx"() {
    init_define_import_meta_env();
    init_Toast();
    ToastContext = createContext2(null);
    seq = 0;
  },
});

// src/Components/hooks/useToast.js
import { useContext as useContext2 } from "react";
var useToast;
var init_useToast = __esm({
  "src/Components/hooks/useToast.js"() {
    init_define_import_meta_env();
    init_ToastContext();
    useToast = () => useContext2(ToastContext);
  },
});

// src/Components/utils/schemaUtils.js
function applyComputed(entity2, values) {
  let v = { ...values };
  for (let pass = 0; pass < 2; pass++) {
    (entity2.grids || []).forEach((g) => {
      const cols = g.columns.filter((c) => c.compute);
      if (!cols.length || !Array.isArray(v[g.key])) return;
      v[g.key] = v[g.key].map((row) => {
        const nr = { ...row };
        cols.forEach((c) => {
          nr[c.key] = c.compute(nr, v);
        });
        return nr;
      });
    });
    allFieldsOf(entity2).forEach((f) => {
      if (f.compute) v[f.key] = f.compute(v);
    });
  }
  return v;
}
function emptyRow(grid2) {
  const r = {};
  grid2.columns.forEach((c) => {
    r[c.key] = c.default ?? "";
  });
  r._id = Math.random().toString(36).slice(2, 9);
  return r;
}
function defaultsFor(entity2) {
  const v = {};
  allFieldsOf(entity2).forEach((f) => {
    v[f.key] =
      f.default !== void 0 ? f.default : f.type === "toggle" ? false : "";
  });
  (entity2.grids || []).forEach((g) => {
    v[g.key] = Array.from({ length: g.min || 0 }, () => emptyRow(g));
  });
  return v;
}
var allFieldsOf, resolveOptions;
var init_schemaUtils = __esm({
  "src/Components/utils/schemaUtils.js"() {
    init_define_import_meta_env();
    allFieldsOf = (entity2) => entity2.sections.flatMap((s) => s.fields);
    resolveOptions = (opts, OPTIONS2) =>
      Array.isArray(opts) ? opts : OPTIONS2[opts] || [];
  },
});

// src/Components/utils/completeness.js
function missingFields(entity2, rec) {
  const out = [];
  allFieldsOf(entity2).forEach((f) => {
    if (isFillable(f, rec) && !isFilled(rec, f)) out.push(f.label);
  });
  (entity2.grids || []).forEach((g) =>
    realRows(rec[g.key]).forEach((r, i) =>
      gridFillCols(g, rec).forEach((c) => {
        if (!cellFilled(r, c)) out.push(`${g.title} row ${i + 1}: ${c.label}`);
      }),
    ),
  );
  return out;
}
var isBlank,
  isNa,
  NO_NA,
  isFillable,
  isFilled,
  canNa,
  gridFillCols,
  cellFilled,
  cellCanNa,
  realRows;
var init_completeness = __esm({
  "src/Components/utils/completeness.js"() {
    init_define_import_meta_env();
    init_schemaUtils();
    isBlank = (v) =>
      v === "" ||
      v === null ||
      v === void 0 ||
      (typeof v === "string" && !v.trim());
    isNa = (rec, key) => Array.isArray(rec?._na) && rec._na.includes(key);
    NO_NA = [
      "qty",
      "unitPrice",
      "amount",
      "shipmentDate",
      "factoryExDate",
      "date",
    ];
    isFillable = (f, values) =>
      !f.readOnly &&
      !f.compute &&
      f.type !== "password" &&
      (!f.showIf || f.showIf(values));
    isFilled = (rec, f) =>
      f.type === "toggle" || !isBlank(rec?.[f.key]) || isNa(rec, f.key);
    canNa = (f) => !f.required && f.type !== "toggle" && !NO_NA.includes(f.key);
    gridFillCols = (g, values) =>
      g.columns.filter(
        (c) => !c.compute && !c.readOnly && !(c.hideIf && c.hideIf(values)),
      );
    cellFilled = (row, c) =>
      c.type === "toggle" || !isBlank(row?.[c.key]) || isNa(row, c.key);
    cellCanNa = (c) => !NO_NA.includes(c.key);
    realRows = (rows) =>
      (rows || []).filter((r) =>
        Object.entries(r).some(
          ([k, v]) => k !== "_id" && k !== "_na" && !isBlank(v),
        ),
      );
  },
});

// src/Components/utils/validators.js
function validateLoginForm({ email, password }) {
  const errors2 = {};
  if (!isRequired(email)) errors2.email = "Email is required.";
  else if (!isValidEmail(email)) errors2.email = "Enter a valid email address.";
  if (!isRequired(password)) errors2.password = "Password is required.";
  else if (!minLength(password, 6))
    errors2.password = "Password must be at least 6 characters.";
  return { valid: Object.keys(errors2).length === 0, errors: errors2 };
}
function validateEntity(entity2, values) {
  const errors2 = {};
  entity2.sections.forEach((s) =>
    s.fields.forEach((f) => {
      if (f.showIf && !f.showIf(values)) return;
      const v = values[f.key];
      if (f.required && !f.readOnly && !isRequired(v))
        errors2[f.key] = `${f.label} is required.`;
      else if (isFillable(f, values) && !isFilled(values, f))
        errors2[f.key] = canNa(f)
          ? `${f.label} is empty. Enter a value or mark it N/A.`
          : `${f.label} is required.`;
      if (f.type === "email" && v && !isValidEmail(v))
        errors2[f.key] = "Enter a valid email address.";
      if (f.type === "tel" && v && !isValidPhone(v))
        errors2[f.key] = "Enter a valid phone number.";
      if (
        ["number", "money", "percent"].includes(f.type) &&
        v !== "" &&
        v !== void 0 &&
        v !== null &&
        Number(v) < 0 &&
        !f.allowNegative
      )
        errors2[f.key] = `${f.label} cannot be negative.`;
      if (f.type === "percent" && Number(v) > 100)
        errors2[f.key] = `${f.label} cannot exceed 100%.`;
    }),
  );
  if (values.fromDate && values.toDate && values.toDate < values.fromDate)
    errors2.toDate = "To date must be after From date.";
  if (
    values.contractDate &&
    values.expiryDate &&
    values.expiryDate < values.contractDate
  )
    errors2.expiryDate = "Expiry date must be after contract date.";
  (entity2.grids || []).forEach((g) => {
    const rows = realRows(values[g.key]);
    if (g.min && rows.length < g.min) {
      errors2[g.key] = `Add at least ${g.min} row in "${g.title}".`;
      return;
    }
    for (let i = 0; i < rows.length; i++) {
      const c = gridFillCols(g, values).find(
        (col2) => !cellFilled(rows[i], col2),
      );
      if (c) {
        errors2[g.key] =
          `${g.title}, row ${i + 1}: \u201C${c.label}\u201D is empty. Enter a value or mark it N/A.`;
        break;
      }
    }
  });
  return { valid: Object.keys(errors2).length === 0, errors: errors2 };
}
var isRequired, isValidEmail, isValidPhone, minLength;
var init_validators = __esm({
  "src/Components/utils/validators.js"() {
    init_define_import_meta_env();
    init_completeness();
    isRequired = (v) =>
      v !== null && v !== void 0 && String(v).trim().length > 0;
    isValidEmail = (v) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v || "").trim());
    isValidPhone = (v) => !v || /^[0-9+\-()\s]{6,20}$/.test(String(v).trim());
    minLength = (v, len) => String(v || "").trim().length >= len;
  },
});

// src/Pages/Login/Login.jsx
import { useEffect as useEffect6, useState as useState6 } from "react";
import {
  useNavigate as useNavigate2,
  useLocation as useLocation2,
  Navigate,
  Link as Link3,
} from "react-router-dom";
import {
  FiEye,
  FiEyeOff,
  FiLogIn as FiLogIn2,
  FiArrowLeft,
  FiChevronDown as FiChevronDown2,
} from "react-icons/fi";
import { jsx as jsx8, jsxs as jsxs6 } from "react/jsx-runtime";
function Login() {
  const { user, login: login2 } = useAuth();
  const { push } = useToast();
  const navigate = useNavigate2();
  const location = useLocation2();
  const c = useCompany();
  const [form, setForm] = useState6({ email: "", password: "" });
  const [errors2, setErrors] = useState6({});
  const [show2, setShow] = useState6(false);
  const [busy, setBusy] = useState6(false);
  const [demo, setDemo] = useState6([]);
  useEffect6(() => {
    (async () => {
      const u = await dataStore.load("users", "users.json");
      setDemo(u.filter((x) => x.status === "Active"));
    })();
  }, []);
  if (user)
    return /* @__PURE__ */ jsx8(Navigate, {
      to: ROLE_HOME_ROUTE[user.role] || "/login",
      replace: true,
    });
  async function submit(e) {
    e.preventDefault();
    const clean2 = {
      email: sanitizeText(form.email, 254),
      password: form.password,
    };
    const { valid, errors: ve } = validateLoginForm(clean2);
    setErrors(ve);
    if (!valid) return;
    setBusy(true);
    const res = await login2(clean2.email, clean2.password);
    setBusy(false);
    if (!res.success) {
      push(res.message, "error");
      return;
    }
    push(`Welcome back, ${res.user.name}!`, "success");
    navigate(
      location.state?.from?.pathname || ROLE_HOME_ROUTE[res.user.role] || "/",
      { replace: true },
    );
  }
  return /* @__PURE__ */ jsxs6("div", {
    className: "relative min-h-screen bg-navy-950",
    children: [
      /* @__PURE__ */ jsx8("div", {
        className: "fixed inset-0",
        children: /* @__PURE__ */ jsx8(Photo, {
          name: "login",
          w: 2e3,
          className: "h-full w-full !bg-navy-900",
          children: /* @__PURE__ */ jsx8("div", {
            className: "absolute inset-0 bg-navy-950/55",
          }),
        }),
      }),
      /* @__PURE__ */ jsxs6(Link3, {
        to: "/",
        className:
          "absolute left-5 top-5 z-10 inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-white/90 transition-colors hover:bg-white/10",
        children: [/* @__PURE__ */ jsx8(FiArrowLeft, {}), " Home"],
      }),
      /* @__PURE__ */ jsx8("div", {
        className:
          "relative z-10 flex min-h-screen items-center justify-center px-4 py-10",
        children: /* @__PURE__ */ jsxs6("div", {
          className:
            "w-full max-w-md animate-fade-up rounded-3xl border border-white/30 bg-white/15 p-8 text-white shadow-2xl backdrop-blur-xl",
          children: [
            /* @__PURE__ */ jsxs6("div", {
              className: "mb-6 flex flex-col items-center gap-2 text-center",
              children: [
                /* @__PURE__ */ jsx8("span", {
                  className:
                    "flex h-20 items-center rounded-2xl bg-white/90 px-3",
                  children: /* @__PURE__ */ jsx8("img", {
                    src: c.logo || "/brand/farriz-logo.png",
                    alt: c.name,
                    className: "h-14 w-auto",
                  }),
                }),
                /* @__PURE__ */ jsx8("h1", {
                  className: "font-display text-xl font-extrabold",
                  children: c.name,
                }),
                /* @__PURE__ */ jsx8("p", {
                  className: "text-sm text-white/80",
                  children: "Sign in to your workspace",
                }),
              ],
            }),
            /* @__PURE__ */ jsxs6("form", {
              onSubmit: submit,
              noValidate: true,
              className: "space-y-4",
              children: [
                /* @__PURE__ */ jsxs6("div", {
                  children: [
                    /* @__PURE__ */ jsx8("label", {
                      htmlFor: "email",
                      className: "mb-1 block text-sm font-semibold",
                      children: "Email address",
                    }),
                    /* @__PURE__ */ jsx8("input", {
                      id: "email",
                      type: "email",
                      autoComplete: "username",
                      maxLength: 254,
                      className: `${field} ${errors2.email ? "!border-rose-300" : ""}`,
                      value: form.email,
                      onChange: (e) =>
                        setForm((f) => ({ ...f, email: e.target.value })),
                      placeholder: "you@company.com",
                    }),
                    errors2.email &&
                      /* @__PURE__ */ jsx8("p", {
                        className: "mt-1 text-xs font-medium text-rose-200",
                        children: errors2.email,
                      }),
                  ],
                }),
                /* @__PURE__ */ jsxs6("div", {
                  children: [
                    /* @__PURE__ */ jsx8("label", {
                      htmlFor: "password",
                      className: "mb-1 block text-sm font-semibold",
                      children: "Password",
                    }),
                    /* @__PURE__ */ jsxs6("div", {
                      className: "relative",
                      children: [
                        /* @__PURE__ */ jsx8("input", {
                          id: "password",
                          type: show2 ? "text" : "password",
                          autoComplete: "current-password",
                          maxLength: 128,
                          className: `${field} pr-11 ${errors2.password ? "!border-rose-300" : ""}`,
                          value: form.password,
                          onChange: (e) =>
                            setForm((f) => ({
                              ...f,
                              password: e.target.value,
                            })),
                          placeholder:
                            "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",
                        }),
                        /* @__PURE__ */ jsx8("button", {
                          type: "button",
                          onClick: () => setShow((s) => !s),
                          className:
                            "absolute right-3 top-1/2 -translate-y-1/2 text-white/70 hover:text-white",
                          "aria-label": show2
                            ? "Hide password"
                            : "Show password",
                          children: show2
                            ? /* @__PURE__ */ jsx8(FiEyeOff, { size: 18 })
                            : /* @__PURE__ */ jsx8(FiEye, { size: 18 }),
                        }),
                      ],
                    }),
                    errors2.password &&
                      /* @__PURE__ */ jsx8("p", {
                        className: "mt-1 text-xs font-medium text-rose-200",
                        children: errors2.password,
                      }),
                  ],
                }),
                /* @__PURE__ */ jsxs6("button", {
                  type: "submit",
                  disabled: busy,
                  className:
                    "btn w-full justify-center bg-white py-2.5 font-bold text-brand-800 hover:bg-white/90 disabled:opacity-60",
                  children: [
                    /* @__PURE__ */ jsx8(FiLogIn2, {}),
                    " ",
                    busy ? "Signing in\u2026" : "Sign in",
                  ],
                }),
              ],
            }),
            /* @__PURE__ */ jsxs6("details", {
              className:
                "group mt-5 rounded-xl border border-white/25 bg-white/10",
              children: [
                /* @__PURE__ */ jsxs6("summary", {
                  className:
                    "flex cursor-pointer list-none items-center justify-between px-4 py-2.5 text-sm font-semibold",
                  children: [
                    "Testing accounts",
                    /* @__PURE__ */ jsx8(FiChevronDown2, {
                      className: "transition-transform group-open:rotate-180",
                    }),
                  ],
                }),
                /* @__PURE__ */ jsxs6("div", {
                  className: "space-y-1.5 border-t border-white/20 p-3",
                  children: [
                    /* @__PURE__ */ jsxs6("p", {
                      className: "mb-2 text-xs text-white/75",
                      children: [
                        "Click an account to fill the form. Password for all: ",
                        /* @__PURE__ */ jsx8("b", {
                          className: "font-mono",
                          children: APP.demoPassword,
                        }),
                      ],
                    }),
                    demo.map((u) =>
                      /* @__PURE__ */ jsxs6(
                        "button",
                        {
                          type: "button",
                          onClick: () => {
                            setForm({
                              email: u.email,
                              password: APP.demoPassword,
                            });
                            setErrors({});
                          },
                          className:
                            "flex w-full items-center gap-2.5 rounded-lg border border-white/15 bg-white/10 px-2.5 py-2 text-left transition hover:bg-white/25",
                          children: [
                            /* @__PURE__ */ jsx8("span", {
                              className:
                                "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white",
                              style: { background: u.avatarColor },
                              children: u.name.charAt(0),
                            }),
                            /* @__PURE__ */ jsxs6("span", {
                              className: "min-w-0",
                              children: [
                                /* @__PURE__ */ jsx8("b", {
                                  className: "block truncate text-sm",
                                  children: u.name,
                                }),
                                /* @__PURE__ */ jsxs6("span", {
                                  className:
                                    "block truncate text-[11px] text-white/70",
                                  children: [
                                    ROLE_LABELS[u.role],
                                    " \xB7 ",
                                    u.email,
                                  ],
                                }),
                              ],
                            }),
                          ],
                        },
                        u.id,
                      ),
                    ),
                    demo.length === 0 &&
                      /* @__PURE__ */ jsx8("p", {
                        className: "text-xs text-white/70",
                        children: "Loading testing accounts\u2026",
                      }),
                  ],
                }),
              ],
            }),
            /* @__PURE__ */ jsxs6("p", {
              className:
                "mt-5 flex items-center justify-center gap-2 text-[11px] text-white/70",
              children: [
                TECH_PARTNER.line,
                ": ",
                /* @__PURE__ */ jsx8("img", {
                  src: TECH_PARTNER.logo,
                  alt: "",
                  className: "h-5 w-auto rounded bg-white/90 p-0.5",
                }),
                " ",
                /* @__PURE__ */ jsx8("b", {
                  className: "text-white",
                  children: TECH_PARTNER.name,
                }),
              ],
            }),
          ],
        }),
      }),
    ],
  });
}
var field;
var init_Login = __esm({
  "src/Pages/Login/Login.jsx"() {
    init_define_import_meta_env();
    init_useAuth();
    init_useToast();
    init_validators();
    init_sanitize();
    init_roles();
    init_appConfig();
    init_dataStore();
    init_useCompany();
    init_Photo();
    field =
      "w-full rounded-xl border border-white/35 bg-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-white/60 outline-none transition focus:border-white/70 focus:bg-white/25";
  },
});

// src/Pages/NotFoundPage.jsx
import { Link as Link4 } from "react-router-dom";
import { FiCompass } from "react-icons/fi";
import { jsx as jsx9, jsxs as jsxs7 } from "react/jsx-runtime";
function NotFoundPage() {
  return /* @__PURE__ */ jsxs7("div", {
    className:
      "flex min-h-screen flex-col items-center justify-center gap-3 bg-ink-50 px-4 text-center",
    children: [
      /* @__PURE__ */ jsx9("div", {
        className:
          "flex h-16 w-16 animate-float items-center justify-center rounded-2xl bg-accent-50 text-accent-600",
        children: /* @__PURE__ */ jsx9(FiCompass, { size: 30 }),
      }),
      /* @__PURE__ */ jsx9("h1", {
        className: "font-display text-5xl font-extrabold text-navy-900",
        children: "404",
      }),
      /* @__PURE__ */ jsx9("p", {
        className: "text-sm text-ink-500",
        children: "This page could not be found.",
      }),
      /* @__PURE__ */ jsx9(Link4, {
        to: "/",
        className: "btn btn-primary",
        children: "Go home",
      }),
    ],
  });
}
var init_NotFoundPage = __esm({
  "src/Pages/NotFoundPage.jsx"() {
    init_define_import_meta_env();
  },
});

// src/Pages/ServerErrorPage.jsx
import { Link as Link5 } from "react-router-dom";
import { FiServer } from "react-icons/fi";
import { jsx as jsx10, jsxs as jsxs8 } from "react/jsx-runtime";
function ServerErrorPage() {
  return /* @__PURE__ */ jsxs8("div", {
    className:
      "flex min-h-screen flex-col items-center justify-center gap-3 bg-ink-50 px-4 text-center",
    children: [
      /* @__PURE__ */ jsx10("div", {
        className:
          "flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-50 text-rose-600",
        children: /* @__PURE__ */ jsx10(FiServer, { size: 30 }),
      }),
      /* @__PURE__ */ jsx10("h1", {
        className: "font-display text-3xl font-extrabold text-navy-900",
        children: "Something went wrong",
      }),
      /* @__PURE__ */ jsx10("p", {
        className: "text-sm text-ink-500",
        children: "Please try again in a moment.",
      }),
      /* @__PURE__ */ jsx10(Link5, {
        to: "/",
        className: "btn btn-primary",
        children: "Go home",
      }),
    ],
  });
}
var init_ServerErrorPage = __esm({
  "src/Pages/ServerErrorPage.jsx"() {
    init_define_import_meta_env();
  },
});

// src/Components/Shared/Unauthorized.jsx
import { Link as Link6 } from "react-router-dom";
import { FiLock } from "react-icons/fi";
import { jsx as jsx11, jsxs as jsxs9 } from "react/jsx-runtime";
function Unauthorized() {
  const { user } = useAuth();
  return /* @__PURE__ */ jsxs9("div", {
    className:
      "flex min-h-screen flex-col items-center justify-center gap-3 bg-ink-50 px-4 text-center",
    children: [
      /* @__PURE__ */ jsx11("div", {
        className:
          "flex h-16 w-16 animate-float items-center justify-center rounded-2xl bg-rose-50 text-rose-600",
        children: /* @__PURE__ */ jsx11(FiLock, { size: 30 }),
      }),
      /* @__PURE__ */ jsx11("h1", {
        className: "font-display text-2xl font-extrabold text-ink-900",
        children: "Access restricted",
      }),
      /* @__PURE__ */ jsx11("p", {
        className: "max-w-md text-sm text-ink-500",
        children:
          "Your role does not include this workspace. Ask Management to update your permissions if you need access.",
      }),
      /* @__PURE__ */ jsx11(Link6, {
        to: user ? ROLE_HOME_ROUTE[user.role] : "/login",
        className: "btn btn-primary",
        children: "Back to my workspace",
      }),
    ],
  });
}
var init_Unauthorized = __esm({
  "src/Components/Shared/Unauthorized.jsx"() {
    init_define_import_meta_env();
    init_useAuth();
    init_roles();
  },
});

// src/Components/constants/modules.js
var MODULES, MODULE_LIST, homeModuleForRole;
var init_modules = __esm({
  "src/Components/constants/modules.js"() {
    init_define_import_meta_env();
    init_roles();
    MODULES = {
      "us-office": {
        slug: "us-office",
        label: "US Office",
        sub: "Buyer side \xB7 inquiries \xB7 orders",
        icon: "FiGlobe",
        roles: [ROLES.ADMIN, ROLES.US_OFFICE],
        accent: "navy",
        groups: [
          {
            title: "Overview",
            items: [{ page: "dashboard", label: "Dashboard", icon: "FiHome" }],
          },
          {
            title: "Buyer Desk",
            items: [
              { entity: "buyers" },
              { entity: "inquiries" },
              { entity: "negotiations" },
              { entity: "orders" },
              {
                page: "order-centre",
                label: "All Orders & Documents",
                icon: "FiFolder",
              },
              { page: "order-tracker", label: "Order Tracker", icon: "FiGrid" },
            ],
          },
          {
            title: "Follow-up",
            items: [
              { entity: "samples" },
              { entity: "compliance" },
              { entity: "shipments" },
              { entity: "commissionInvoices" },
              { entity: "debitCreditNotes" },
              { entity: "documents" },
            ],
          },
          {
            title: "Reports & Documents",
            items: [
              { page: "reports", label: "Reports", icon: "FiBarChart2" },
              {
                page: "documents-center",
                label: "Forms & Documents",
                icon: "FiPrinter",
              },
            ],
          },
        ],
      },
      "bd-office": {
        slug: "bd-office",
        label: "BD Office",
        sub: "Merchandising \xB7 sourcing \xB7 samples",
        icon: "FiBriefcase",
        roles: [ROLES.ADMIN, ROLES.BD_OFFICE],
        accent: "brand",
        groups: [
          {
            title: "Overview",
            items: [
              { page: "dashboard", label: "Dashboard", icon: "FiHome" },
              {
                page: "order-centre",
                label: "All Orders & Documents",
                icon: "FiFolder",
              },
              { page: "order-tracker", label: "Order Tracker", icon: "FiGrid" },
              { page: "tna-board", label: "TNA Board", icon: "FiCalendar" },
            ],
          },
          {
            title: "Orders & Styles",
            items: [
              { entity: "orders" },
              { entity: "styles" },
              { entity: "techpacks" },
              { entity: "boms" },
              { entity: "measurements" },
              { entity: "blockPatterns" },
            ],
          },
          {
            title: "Costing & Sourcing",
            items: [
              { entity: "costings" },
              { entity: "budgets" },
              { entity: "bookings" },
              { entity: "factoryQuotations" },
              {
                page: "quotation-compare",
                label: "Quotation Compare",
                icon: "FiColumns",
              },
              { entity: "salesContracts" },
              { entity: "btbLcs" },
              { entity: "purchaseOrders" },
              { entity: "accessoriesOrders" },
            ],
          },
          {
            title: "Samples & Approvals",
            items: [
              { entity: "samples" },
              { entity: "tna" },
              { entity: "compliance" },
              { entity: "ppMeetings" },
            ],
          },
          {
            title: "Quality & Shipment",
            items: [
              { entity: "inspections" },
              { entity: "labTests" },
              { entity: "shipments" },
              { entity: "commissionInvoices" },
              { entity: "debitCreditNotes" },
              { entity: "documents" },
            ],
          },
          {
            title: "Masters",
            items: [
              { entity: "buyers" },
              { entity: "factories" },
              { entity: "suppliers" },
              { entity: "yarns" },
              { entity: "accessories" },
              { entity: "units" },
            ],
          },
          {
            title: "Reports & Documents",
            items: [
              { page: "reports", label: "Reports", icon: "FiBarChart2" },
              {
                page: "documents-center",
                label: "Forms & Documents",
                icon: "FiPrinter",
              },
            ],
          },
        ],
      },
      factory: {
        slug: "factory",
        label: "Factory",
        sub: "Production \xB7 stock \xB7 QC",
        icon: "GiSewingMachine",
        roles: [ROLES.ADMIN, ROLES.FACTORY],
        accent: "accent",
        groups: [
          {
            title: "Overview",
            items: [
              { page: "dashboard", label: "Dashboard", icon: "FiHome" },
              {
                page: "order-centre",
                label: "All Orders & Documents",
                icon: "FiFolder",
              },
              { page: "order-tracker", label: "Order Tracker", icon: "FiGrid" },
            ],
          },
          {
            title: "Orders & Technical",
            items: [
              { entity: "orders" },
              { entity: "salesContracts" },
              { entity: "techpacks" },
              { entity: "boms" },
              { entity: "measurements" },
              { entity: "blockPatterns" },
              { entity: "samples" },
              { entity: "tna" },
            ],
          },
          {
            title: "Materials & Stock",
            items: [
              { entity: "materialRequisitions" },
              { entity: "purchaseOrders" },
              { entity: "stockLedger" },
              { entity: "yarns" },
              { entity: "accessories" },
            ],
          },
          {
            title: "Production",
            items: [
              { entity: "productionPlans" },
              { entity: "dailyProduction" },
              { entity: "ppMeetings" },
              { entity: "inspections" },
            ],
          },
          { title: "Shipment", items: [{ entity: "shipments" }] },
          {
            title: "Reports & Documents",
            items: [
              { page: "reports", label: "Reports", icon: "FiBarChart2" },
              {
                page: "documents-center",
                label: "Forms & Documents",
                icon: "FiPrinter",
              },
            ],
          },
        ],
      },
      accounts: {
        slug: "accounts",
        label: "Accounts & Bank",
        sub: "Bank \xB7 vouchers \xB7 ledgers",
        icon: "FiDollarSign",
        roles: [ROLES.ADMIN, ROLES.ACCOUNTS],
        accent: "teal",
        groups: [
          {
            title: "Overview",
            items: [
              { page: "dashboard", label: "Dashboard", icon: "FiHome" },
              {
                page: "loss-profit",
                label: "Loss / Profit",
                icon: "FiTrendingUp",
              },
              {
                page: "order-centre",
                label: "All Orders & Documents",
                icon: "FiFolder",
              },
            ],
          },
          {
            title: "Commercial",
            items: [
              { entity: "bankAccounts" },
              { entity: "bankTransactions" },
              { entity: "cashAdjustments" },
              { entity: "cheques" },
              { entity: "btbLcs" },
            ],
          },
          {
            title: "General",
            items: [
              { entity: "incomeCategories" },
              { entity: "expenseCategories" },
              { entity: "creditVouchers" },
              { entity: "debitVouchers" },
              {
                page: "monthly-transactions",
                label: "Monthly Transaction",
                icon: "FiCalendar",
              },
              { page: "party-ledger", label: "Party Ledger", icon: "FiBook" },
              {
                page: "daily-cashbook",
                label: "Daily Cash Book",
                icon: "FiBookOpen",
              },
            ],
          },
          {
            title: "Parties & Dues",
            items: [
              { entity: "buyers" },
              { entity: "suppliers" },
              {
                page: "party-due",
                label: "Party Due List",
                icon: "FiAlertCircle",
              },
              { entity: "commissionInvoices" },
              { entity: "debitCreditNotes" },
            ],
          },
          {
            title: "Reports & Documents",
            items: [
              { page: "reports", label: "Reports", icon: "FiBarChart2" },
              {
                page: "documents-center",
                label: "Forms & Documents",
                icon: "FiPrinter",
              },
            ],
          },
        ],
      },
      hr: {
        slug: "hr",
        label: "HR & Payroll",
        sub: "People \xB7 attendance \xB7 salary",
        icon: "FiUsers",
        roles: [ROLES.ADMIN, ROLES.HR],
        accent: "navy",
        groups: [
          {
            title: "Overview",
            items: [{ page: "dashboard", label: "Dashboard", icon: "FiHome" }],
          },
          {
            title: "HRM",
            items: [
              { entity: "designations" },
              { entity: "employees" },
              { entity: "attendance" },
              { entity: "leaves" },
              { entity: "salaries" },
            ],
          },
          {
            title: "Reports & Documents",
            items: [
              { page: "reports", label: "Reports", icon: "FiBarChart2" },
              {
                page: "documents-center",
                label: "Forms & Documents",
                icon: "FiPrinter",
              },
            ],
          },
        ],
      },
      admin: {
        slug: "admin",
        label: "Management",
        sub: "Control room \xB7 settings",
        icon: "FiShield",
        roles: [ROLES.ADMIN],
        accent: "brand",
        groups: [
          {
            title: "Overview",
            items: [
              {
                page: "dashboard",
                label: "Executive Dashboard",
                icon: "FiHome",
              },
              {
                page: "order-centre",
                label: "All Orders & Documents",
                icon: "FiFolder",
              },
              { page: "order-tracker", label: "Order Tracker", icon: "FiGrid" },
              { page: "tna-board", label: "TNA Board", icon: "FiCalendar" },
              {
                page: "loss-profit",
                label: "Loss / Profit",
                icon: "FiTrendingUp",
              },
            ],
          },
          {
            title: "Access",
            items: [
              { entity: "users" },
              { page: "roles", label: "Roles & Permissions", icon: "FiLock" },
            ],
          },
          {
            title: "Monitoring",
            items: [
              { page: "notifications", label: "Notifications", icon: "FiBell" },
              {
                page: "activity-log",
                label: "Activity & Change Log",
                icon: "FiActivity",
              },
            ],
          },
          {
            title: "Settings",
            items: [
              {
                page: "settings",
                label: "Company & System",
                icon: "FiSettings",
              },
              { entity: "currencies" },
            ],
          },
          {
            title: "Reports & Documents",
            items: [
              { page: "reports", label: "Reports", icon: "FiBarChart2" },
              {
                page: "documents-center",
                label: "Forms & Documents",
                icon: "FiPrinter",
              },
            ],
          },
        ],
      },
    };
    MODULE_LIST = Object.values(MODULES);
    homeModuleForRole = (role) =>
      ({
        admin: "admin",
        us_office: "us-office",
        bd_office: "bd-office",
        factory: "factory",
        accounts: "accounts",
        hr: "hr",
      })[role] || "admin";
  },
});

// src/Components/Shared/Loader.jsx
import { jsx as jsx12, jsxs as jsxs10 } from "react/jsx-runtime";
function Loader({ label: label2 = "Loading\u2026" }) {
  return /* @__PURE__ */ jsxs10("div", {
    className: "flex items-center justify-center gap-3 py-16 text-ink-400",
    children: [
      /* @__PURE__ */ jsx12("span", {
        className:
          "h-5 w-5 animate-spin rounded-full border-2 border-ink-200 border-t-brand-600",
      }),
      " ",
      /* @__PURE__ */ jsx12("span", { className: "text-sm", children: label2 }),
    ],
  });
}
var init_Loader = __esm({
  "src/Components/Shared/Loader.jsx"() {
    init_define_import_meta_env();
  },
});

// src/Components/Shared/RoleRoute.jsx
import {
  Navigate as Navigate2,
  useLocation as useLocation3,
  useParams,
} from "react-router-dom";
import { jsx as jsx13 } from "react/jsx-runtime";
function RoleRoute({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation3();
  const { module } = useParams();
  if (loading)
    return /* @__PURE__ */ jsx13(Loader, { label: "Checking session\u2026" });
  if (!user)
    return /* @__PURE__ */ jsx13(Navigate2, {
      to: "/login",
      replace: true,
      state: { from: location },
    });
  const mod = MODULES[module];
  if (!mod)
    return /* @__PURE__ */ jsx13(Navigate2, {
      to: ROLE_HOME_ROUTE[user.role] || "/login",
      replace: true,
    });
  if (!mod.roles.includes(user.role))
    return /* @__PURE__ */ jsx13(Navigate2, {
      to: "/unauthorized",
      replace: true,
    });
  return children;
}
var init_RoleRoute = __esm({
  "src/Components/Shared/RoleRoute.jsx"() {
    init_define_import_meta_env();
    init_useAuth();
    init_modules();
    init_roles();
    init_Loader();
  },
});

// src/Components/layout/Sidebar.jsx
import { NavLink } from "react-router-dom";
import { FiX as FiX3 } from "react-icons/fi";
import {
  Fragment as Fragment2,
  jsx as jsx14,
  jsxs as jsxs11,
} from "react/jsx-runtime";
function resolveItem(item, moduleSlug) {
  if (item.entity) {
    const e = getEntity(item.entity);
    return e
      ? {
          key: item.entity,
          to: `/app/${moduleSlug}/${e.slug}`,
          label: item.label || e.plural,
          icon: item.icon || e.icon,
          entity: e,
        }
      : null;
  }
  return {
    key: item.page,
    to: `/app/${moduleSlug}/${item.page}`,
    label: item.label,
    icon: item.icon,
  };
}
function Sidebar({ moduleSlug, role, collapsed, mobileOpen, onClose }) {
  const mod = MODULES[moduleSlug];
  const company = useCompany();
  return /* @__PURE__ */ jsxs11(Fragment2, {
    children: [
      mobileOpen &&
        /* @__PURE__ */ jsx14("div", {
          className:
            "no-print fixed inset-0 z-30 animate-fade-in bg-navy-950/60 lg:hidden",
          onClick: onClose,
        }),
      /* @__PURE__ */ jsxs11("aside", {
        className: `no-print fixed inset-y-0 left-0 z-40 flex flex-col bg-navy-950 text-ink-300 transition-all duration-300 ${collapsed ? "lg:w-[4.5rem]" : "lg:w-64"} w-72 ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`,
        children: [
          /* @__PURE__ */ jsxs11("div", {
            className:
              "flex h-16 shrink-0 items-center gap-3 border-b border-navy-800 px-4",
            children: [
              /* @__PURE__ */ jsx14("div", {
                className:
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white",
                children: /* @__PURE__ */ jsx14("img", {
                  src: company.logo || "/brand/farriz-logo.png",
                  alt: "",
                  className: "h-8 w-8 object-contain",
                }),
              }),
              !collapsed &&
                /* @__PURE__ */ jsxs11("div", {
                  className: "min-w-0 flex-1",
                  children: [
                    /* @__PURE__ */ jsxs11("p", {
                      className:
                        "truncate font-display text-sm font-extrabold text-white",
                      children: [company.shortName || "Farriz", " ERP"],
                    }),
                    /* @__PURE__ */ jsx14("p", {
                      className:
                        "truncate text-[10px] uppercase tracking-widest text-accent-300",
                      children: mod.label,
                    }),
                  ],
                }),
              /* @__PURE__ */ jsx14("button", {
                className: "btn-icon text-ink-300 hover:bg-navy-800 lg:hidden",
                onClick: onClose,
                "aria-label": "Close menu",
                children: /* @__PURE__ */ jsx14(FiX3, {}),
              }),
            ],
          }),
          /* @__PURE__ */ jsx14("nav", {
            className:
              "no-scrollbar flex-1 space-y-4 overflow-y-auto px-3 py-4",
            children: mod.groups.map((g) => {
              const items = g.items
                .map((i) => resolveItem(i, moduleSlug))
                .filter((i) => i && (!i.entity || can(role, i.key, "view")));
              if (!items.length) return null;
              return /* @__PURE__ */ jsxs11(
                "div",
                {
                  children: [
                    !collapsed &&
                      /* @__PURE__ */ jsx14("p", {
                        className:
                          "mb-1.5 px-2 text-[10px] font-bold uppercase tracking-[0.18em] text-accent-300/80",
                        children: g.title,
                      }),
                    /* @__PURE__ */ jsx14("ul", {
                      className: "space-y-0.5",
                      children: items.map((it) =>
                        /* @__PURE__ */ jsx14(
                          "li",
                          {
                            children: /* @__PURE__ */ jsx14(NavLink, {
                              to: it.to,
                              end: !it.entity,
                              onClick: onClose,
                              title: collapsed ? it.label : void 0,
                              className: ({ isActive }) =>
                                `group relative flex items-center gap-3 rounded-lg px-2.5 py-2 text-[13px] font-medium transition-all duration-200 ${isActive ? "bg-brand-600 text-white" : "hover:translate-x-0.5 hover:bg-navy-800 hover:text-white"}`,
                              children: ({ isActive }) =>
                                /* @__PURE__ */ jsxs11(Fragment2, {
                                  children: [
                                    /* @__PURE__ */ jsx14("span", {
                                      className: `absolute -left-3 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r bg-accent-400 transition-transform duration-300 ${isActive ? "scale-y-100" : "scale-y-0"}`,
                                    }),
                                    /* @__PURE__ */ jsx14(Icon, {
                                      name: it.icon,
                                      size: 17,
                                      className: "shrink-0",
                                    }),
                                    !collapsed &&
                                      /* @__PURE__ */ jsx14("span", {
                                        className: "truncate",
                                        children: it.label,
                                      }),
                                  ],
                                }),
                            }),
                          },
                          it.to,
                        ),
                      ),
                    }),
                  ],
                },
                g.title,
              );
            }),
          }),
          /* @__PURE__ */ jsx14("div", {
            className: "shrink-0 border-t border-navy-800 p-3",
            children: /* @__PURE__ */ jsxs11("div", {
              className: `flex items-center gap-2.5 rounded-xl bg-navy-900 p-2.5 ${collapsed ? "justify-center" : ""}`,
              children: [
                /* @__PURE__ */ jsx14("img", {
                  src: TECH_PARTNER.logo,
                  alt: "",
                  className: "h-8 w-8 shrink-0 object-contain",
                }),
                !collapsed &&
                  /* @__PURE__ */ jsxs11("div", {
                    className: "min-w-0",
                    children: [
                      /* @__PURE__ */ jsx14("p", {
                        className:
                          "text-[9px] uppercase tracking-widest text-ink-400",
                        children: TECH_PARTNER.line,
                      }),
                      /* @__PURE__ */ jsx14("p", {
                        className: "truncate text-xs font-bold text-white",
                        children: TECH_PARTNER.name,
                      }),
                    ],
                  }),
              ],
            }),
          }),
        ],
      }),
    ],
  });
}
var init_Sidebar = __esm({
  "src/Components/layout/Sidebar.jsx"() {
    init_define_import_meta_env();
    init_schema();
    init_modules();
    init_permissions();
    init_appConfig();
    init_useCompany();
    init_Icon();
  },
});

// src/Components/utils/idGenerator.js
function nextNumber(records, field2, prefix, pad = 5) {
  const re = new RegExp(
    `^${prefix.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(\\d+)$`,
  );
  const max = (records || []).reduce((m, r) => {
    const mt = String(r?.[field2] ?? "").match(re);
    return mt ? Math.max(m, parseInt(mt[1], 10)) : m;
  }, 0);
  return `${prefix}${String(max + 1).padStart(pad, "0")}`;
}
var uid;
var init_idGenerator = __esm({
  "src/Components/utils/idGenerator.js"() {
    init_define_import_meta_env();
    uid = (prefix = "ID") =>
      `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`.toUpperCase();
  },
});

// src/Components/services/activityLog.js
function logActivity({
  user,
  action,
  entity: entity2,
  recordId,
  recordLabel,
  changes = [],
  note = "",
}) {
  try {
    dataStore.insert("activityLogs", {
      id: uid("LOG"),
      at: /* @__PURE__ */ new Date().toISOString(),
      userId: user?.id || "system",
      userName: user?.name || "System",
      role: user?.role || "",
      action,
      entity: entity2,
      recordId,
      recordLabel,
      changes,
      note,
    });
  } catch {}
}
var readLogs;
var init_activityLog = __esm({
  "src/Components/services/activityLog.js"() {
    init_define_import_meta_env();
    init_dataStore();
    init_idGenerator();
    readLogs = () =>
      dataStore
        .getAll("activityLogs")
        .sort((a, b) => (b.at || "").localeCompare(a.at || ""));
  },
});

// src/Components/services/notify.js
function pushNotification({
  type = "info",
  title,
  message = "",
  roles = null,
  userId = null,
  link = "",
  entity: entity2 = "",
  recordId = "",
  changes = [],
  actorId = "",
}) {
  const n2 = {
    id: uid("N"),
    type,
    title,
    message,
    roles: roles || [],
    userId,
    link,
    entity: entity2,
    recordId,
    changes,
    actorId,
    createdAt: /* @__PURE__ */ new Date().toISOString(),
    readBy: actorId ? [actorId] : [],
  };
  try {
    dataStore.insert("notifications", n2);
  } catch {}
  bus.emit("notification", n2);
  return n2;
}
var notifyEntityAudience, visibleToUser;
var init_notify = __esm({
  "src/Components/services/notify.js"() {
    init_define_import_meta_env();
    init_dataStore();
    init_bus();
    init_idGenerator();
    init_permissions();
    notifyEntityAudience = (entityKey, extraRoles = []) =>
      Array.from(
        /* @__PURE__ */ new Set([
          "admin",
          ...rolesWithAccess(entityKey),
          ...extraRoles,
        ]),
      );
    visibleToUser = (n2, user) =>
      !!user &&
      (n2.userId
        ? n2.userId === user.id
        : !n2.roles?.length ||
          n2.roles.includes(user.role) ||
          user.role === "admin");
  },
});

// src/Components/utils/diff.js
function displayValue(field2, value, peek2, rec = {}) {
  if (isEmpty(value)) return " ";
  if (field2.type === "ref") {
    const key =
      typeof field2.refDynamic === "function"
        ? field2.refDynamic(rec)
        : field2.ref;
    const found = (peek2 ? peek2(key) : []).find((r) => r.id === value);
    return found
      ? found.name ||
          found.orderNo ||
          found.styleNo ||
          found.code ||
          found.email ||
          value
      : String(value);
  }
  if (field2.type === "toggle") return value ? "Yes" : "No";
  if (field2.type === "image" || field2.type === "file") return "[file]";
  return String(value);
}
function diffRecords(entity2, oldRec, newRec, peek2) {
  const out = [];
  allFieldsOf(entity2).forEach((f) => {
    if (["image", "file"].includes(f.type)) {
      if ((oldRec?.[f.key] || "") !== (newRec?.[f.key] || ""))
        out.push({
          key: f.key,
          label: f.label,
          from: oldRec?.[f.key] ? "[file]" : " ",
          to: newRec?.[f.key] ? "[file]" : " ",
        });
      return;
    }
    const a = oldRec?.[f.key];
    const b = newRec?.[f.key];
    if (isEmpty(a) && isEmpty(b)) return;
    if (String(a ?? "") === String(b ?? "")) return;
    out.push({
      key: f.key,
      label: f.label,
      from: displayValue(f, a, peek2, oldRec),
      to: displayValue(f, b, peek2, newRec),
    });
  });
  (entity2.grids || []).forEach((g) => {
    const a = JSON.stringify(oldRec?.[g.key] || []);
    const b = JSON.stringify(newRec?.[g.key] || []);
    if (a !== b)
      out.push({
        key: g.key,
        label: g.title,
        from: `${(oldRec?.[g.key] || []).length} row(s)`,
        to: `${(newRec?.[g.key] || []).length} row(s)   edited`,
      });
  });
  return out.filter(
    (c) => !["totalQty", "totalValue", "avgPrice"].includes(c.key) || true,
  );
}
var isEmpty;
var init_diff = __esm({
  "src/Components/utils/diff.js"() {
    init_define_import_meta_env();
    init_schemaUtils();
    isEmpty = (v) => v === "" || v === null || v === void 0;
  },
});

// src/Components/services/sync.js
function applyOrderToValues(entity2, values, order, prevOrder = null) {
  const out = { ...values };
  const filled = [];
  allFields(entity2).forEach((f) => {
    if (!f.inherit) return;
    const src = typeof f.inherit === "string" ? f.inherit : f.key;
    if (empty(order?.[src])) {
      if ((order?._na || []).includes(src) && empty(out[f.key]))
        out._na = Array.from(
          /* @__PURE__ */ new Set([...(out._na || []), f.key]),
        );
      return;
    }
    const cur = out[f.key];
    const wasInherited =
      prevOrder &&
      !empty(prevOrder[src]) &&
      String(prevOrder[src]) === String(cur);
    if (empty(cur) || wasInherited) {
      if (String(cur) !== String(order[src])) filled.push(f.key);
      out[f.key] = order[src];
    }
  });
  return { values: out, filled };
}
function overridesFromOrder(entity2, values, order) {
  if (!order) return [];
  return allFields(entity2)
    .filter(
      (f) =>
        f.inherit &&
        !empty(values[f.key]) &&
        !empty(order[typeof f.inherit === "string" ? f.inherit : f.key]) &&
        String(values[f.key]) !==
          String(order[typeof f.inherit === "string" ? f.inherit : f.key]),
    )
    .map((f) => f.key);
}
async function propagateOrderChange(oldOrder, newOrder, changes, user) {
  const changedKeys = new Set(changes.map((c) => c.key));
  const updatedDocs = [];
  const keptDocs = [];
  for (const ent of ORDER_LINKED) {
    const inheritFields = allFields(ent).filter((f) => f.inherit);
    if (!inheritFields.length) continue;
    const rows = (await repo.list(ent.key)).filter(
      (r) => r.orderId === newOrder.id,
    );
    for (const rec of rows) {
      const patch = {};
      let kept = false;
      inheritFields.forEach((f) => {
        const src = typeof f.inherit === "string" ? f.inherit : f.key;
        if (!changedKeys.has(src)) return;
        if (
          empty(rec[f.key]) ||
          String(rec[f.key]) === String(oldOrder[src] ?? "")
        )
          patch[f.key] = newOrder[src] ?? "";
        else kept = true;
      });
      const label2 = `${ent.label} ${rec[ent.titleField] || ""}`.trim();
      if (Object.keys(patch).length) {
        await repo.rawUpdate(ent.key, rec.id, patch);
        updatedDocs.push(label2);
      }
      if (kept) keptDocs.push(label2);
    }
  }
  if (updatedDocs.length || keptDocs.length) {
    const head = changes
      .filter(
        (c) => !["totalQty", "totalValue", "avgPrice", "lines"].includes(c.key),
      )
      .slice(0, 4)
      .map((c) => `${c.label}: "${c.from}" \u2192 "${c.to}"`)
      .join(" \xB7 ");
    const msg = [
      `Order ${newOrder.orderNo} corrected${head ? "   " + head : ""}.`,
      updatedDocs.length
        ? `Auto-updated ${updatedDocs.length} linked sheet(s): ${updatedDocs.slice(0, 6).join(", ")}${updatedDocs.length > 6 ? "\u2026" : ""}.`
        : "",
      keptDocs.length
        ? `Please review (local value kept): ${keptDocs.slice(0, 6).join(", ")}.`
        : "",
    ]
      .filter(Boolean)
      .join(" ");
    pushNotification({
      type: "change",
      title: `Order ${newOrder.orderNo}: linked sheets synchronised`,
      message: msg,
      roles: notifyEntityAudience("orders", ["factory"]),
      link: `/go/orders/${newOrder.id}`,
      entity: "orders",
      recordId: newOrder.id,
      changes,
      actorId: user?.id || "",
    });
    logActivity({
      user,
      action: "synchronised",
      entity: "orders",
      recordId: newOrder.id,
      recordLabel: newOrder.orderNo,
      changes,
      note: `${updatedDocs.length} sheet(s) updated, ${keptDocs.length} kept`,
    });
  }
}
var empty;
var init_sync = __esm({
  "src/Components/services/sync.js"() {
    init_define_import_meta_env();
    init_schema();
    init_repo();
    init_notify();
    init_activityLog();
    empty = (v) => v === "" || v === null || v === void 0;
  },
});

// src/Components/services/repo.js
var repo_exports = {};
__export(repo_exports, {
  default: () => repo_default,
  repo: () => repo,
});
async function ioList(key) {
  if (!REMOTE) {
    await dataStore.load(key);
    return dataStore.getAll(key);
  }
  const slug = getEntity(key)?.slug || key;
  const { data: data2 } = await remoteApi.get(`/${slug}`);
  remoteCache[key] = data2;
  return data2;
}
async function ioSave(key, rec, isNew) {
  if (!REMOTE) return dataStore.insert(key, rec);
  const slug = getEntity(key)?.slug || key;
  const { data: data2 } = isNew
    ? await remoteApi.post(`/${slug}`, rec)
    : await remoteApi.put(`/${slug}/${rec.id}`, rec);
  return data2;
}
async function ioRemove(key, id) {
  if (!REMOTE) return dataStore.remove(key, id);
  const slug = getEntity(key)?.slug || key;
  await remoteApi.delete(`/${slug}/${id}`);
  return true;
}
var REMOTE, remoteCache, peek, label, actor, repo, repo_default;
var init_repo = __esm({
  "src/Components/services/repo.js"() {
    init_define_import_meta_env();
    init_appConfig();
    init_schema();
    init_dataStore();
    init_api();
    init_bus();
    init_activityLog();
    init_notify();
    init_idGenerator();
    init_schemaUtils();
    init_diff();
    init_sanitize();
    init_sync();
    REMOTE = APP.dataMode === "remote";
    remoteCache = {};
    peek = (key) => (REMOTE ? remoteCache[key] || [] : dataStore.getAll(key));
    label = (entity2, rec) =>
      (entity2?.display
        ? entity2.display(rec)
        : rec?.name || rec?.[entity2?.titleField] || rec?.id) || "";
    actor = (user) => ({
      id: user?.id || "system",
      name: user?.name || "System",
      role: user?.role || "",
    });
    repo = {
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
        const rec = {
          ...cur,
          ...patch,
          updatedAt: /* @__PURE__ */ new Date().toISOString(),
        };
        await ioSave(key, rec, false);
        bus.emit("data", { key });
        return rec;
      },
      async nextNo(key) {
        const e = getEntity(key);
        if (!e?.autoNo) return "";
        await ioList(key);
        return nextNumber(
          peek(key),
          e.autoNo.field,
          e.autoNo.prefix,
          e.autoNo.pad,
        );
      },
      async create(key, values, user, opts = {}) {
        const e = getEntity(key);
        const now = /* @__PURE__ */ new Date().toISOString();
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
        rec.updatedAt = /* @__PURE__ */ new Date().toISOString();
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
            .map((c) => `${c.label}: "${c.from}" \u2192 "${c.to}"`)
            .join(" \xB7 ");
          pushNotification({
            type: "change",
            title: `${e.label} corrected   ${label(e, saved)}`,
            message: `${actor(user).name} changed ${changes.length} field(s). ${top}${changes.length > 3 ? " \u2026" : ""}`,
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
    repo_default = repo;
  },
});

// src/Components/hooks/useCollection.js
import {
  useCallback as useCallback3,
  useEffect as useEffect7,
  useMemo as useMemo3,
  useState as useState7,
} from "react";
function useCollection(key) {
  const [records, setRecords] = useState7(() => (key ? repo.peek(key) : []));
  const [loading, setLoading] = useState7(true);
  const load2 = useCallback3(async () => {
    if (!key) return;
    const r = await repo.list(key);
    setRecords(r);
    setLoading(false);
  }, [key]);
  useEffect7(() => {
    setLoading(true);
    load2();
    return bus.on("data", (d) => {
      if (!d || d.key === key) load2();
    });
  }, [key, load2]);
  const byId = useMemo3(
    () => Object.fromEntries(records.map((r) => [r.id, r])),
    [records],
  );
  return { records, byId, loading, reload: load2 };
}
function useCollections(keys) {
  const sig = keys.join("|");
  const [data2, setData] = useState7({});
  const [loading, setLoading] = useState7(true);
  const load2 = useCallback3(async () => {
    const out = {};
    for (const k of keys) out[k] = await repo.list(k);
    setData(out);
    setLoading(false);
  }, [sig]);
  useEffect7(() => {
    load2();
    return bus.on("data", (d) => {
      if (!d || keys.includes(d.key)) load2();
    });
  }, [sig, load2]);
  return { data: data2, loading, reload: load2 };
}
var init_useCollection = __esm({
  "src/Components/hooks/useCollection.js"() {
    init_define_import_meta_env();
    init_repo();
    init_bus();
  },
});

// src/Components/utils/notificationPrefs.js
var KEY, DEFAULTS, getPrefs, setPrefs;
var init_notificationPrefs = __esm({
  "src/Components/utils/notificationPrefs.js"() {
    init_define_import_meta_env();
    init_sanitize();
    KEY = "farriz_notification_prefs";
    DEFAULTS = { sound: true, toast: true, volume: 0.18, changeAlerts: true };
    getPrefs = () => ({
      ...DEFAULTS,
      ...safeJsonParse(localStorage.getItem(KEY), {}),
    });
    setPrefs = (patch) => {
      const n2 = { ...getPrefs(), ...patch };
      localStorage.setItem(KEY, JSON.stringify(n2));
      return n2;
    };
  },
});

// src/Components/utils/format.js
function fmtDate(d) {
  if (!d) return " ";
  const s = String(d).slice(0, 10);
  const [y, m, day] = s.split("-");
  if (!y || !m || !day) return String(d);
  return `${day} ${MONTHS[Number(m) - 1] || m} ${y}`;
}
function fmtDateTime(d) {
  if (!d) return " ";
  const dt = new Date(d);
  if (Number.isNaN(dt.getTime())) return String(d);
  return `${fmtDate(dt.toISOString())}, ${String(dt.getHours()).padStart(2, "0")}:${String(dt.getMinutes()).padStart(2, "0")}`;
}
function fmtNum(n2, d = 0) {
  if (n2 === "" || n2 === null || n2 === void 0 || Number.isNaN(Number(n2)))
    return " ";
  return Number(n2).toLocaleString("en-US", {
    minimumFractionDigits: d,
    maximumFractionDigits: Math.max(d, 2),
  });
}
function fmtMoney(n2, cur = "USD") {
  if (n2 === "" || n2 === null || n2 === void 0 || Number.isNaN(Number(n2)))
    return " ";
  const sym =
    cur === "BDT"
      ? "\u09F3"
      : cur === "EUR"
        ? "\u20AC"
        : cur === "GBP"
          ? "\xA3"
          : "$";
  const v = Number(n2);
  return `${v < 0 ? "\u2212" : ""}${sym}${Math.abs(v).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 3 })}`.replace(
    /\.(\d{2})0$/,
    ".$1",
  );
}
function statusTone(value) {
  const v = String(value ?? "").toLowerCase();
  if (!v) return "neutral";
  if (
    /(approved|apvd|paid|active|completed|done|shipped|delivered|closed|pass|received|selected|won|agreed|signed|compliant|released|present|accepted|opened|running)/.test(
      v,
    ) &&
    !/not|un/.test(v)
  )
    return "success";
  if (
    /(not apvd|not approved|rejected|cancel|fail|lost|overdue|delayed|bounced|unpaid|absent|terminated|resigned|corrective|inactive)/.test(
      v,
    )
  )
    return "danger";
  if (
    /(pending|sent|draft|submitted|requested|open|awc|negotiat|in progress|partial|hold|resubmit|quoted|costing|due|late|applied|probation|booked|in transit|in sampling|in production|docs sent|leave)/.test(
      v,
    )
  )
    return "warning";
  if (
    /(new|planned|issued|confirmed|revised|unused|shortlisted|in cad|on leave)/.test(
      v,
    )
  )
    return "info";
  return "neutral";
}
var MONTHS, todayIso, daysBetween, addDays, initials;
var init_format = __esm({
  "src/Components/utils/format.js"() {
    init_define_import_meta_env();
    MONTHS = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    todayIso = () => /* @__PURE__ */ new Date().toISOString().slice(0, 10);
    daysBetween = (a, b) => Math.round((new Date(b) - new Date(a)) / 864e5);
    addDays = (iso, n2) => {
      const d = new Date(iso);
      d.setDate(d.getDate() + n2);
      return d.toISOString().slice(0, 10);
    };
    initials = (name = "") =>
      name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((p) => p[0])
        .join("")
        .toUpperCase();
  },
});

// src/Components/utils/notificationSound.js
function playNotificationSound(type = "info", volume = 0.18) {
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === "suspended") ctx.resume();
    (TONES[type] || TONES.info).forEach(([freq, at, dur]) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      const t = ctx.currentTime + at;
      o.type = type === "error" ? "triangle" : "sine";
      o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(1e-4, t);
      g.gain.exponentialRampToValueAtTime(volume, t + 0.012);
      g.gain.exponentialRampToValueAtTime(1e-4, t + dur);
      o.connect(g);
      g.connect(ctx.destination);
      o.start(t);
      o.stop(t + dur + 0.02);
    });
  } catch {}
}
var TONES, ctx;
var init_notificationSound = __esm({
  "src/Components/utils/notificationSound.js"() {
    init_define_import_meta_env();
    TONES = {
      info: [
        [740, 0, 0.12],
        [988, 0.1, 0.14],
      ],
      success: [
        [660, 0, 0.1],
        [880, 0.09, 0.1],
        [1175, 0.18, 0.18],
      ],
      warning: [
        [523, 0, 0.16],
        [523, 0.2, 0.16],
      ],
      error: [
        [330, 0, 0.2],
        [247, 0.18, 0.28],
      ],
      change: [
        [880, 0, 0.1],
        [698, 0.1, 0.1],
        [880, 0.2, 0.16],
      ],
    };
  },
});

// src/Components/context/NotificationContext.jsx
var NotificationContext_exports = {};
__export(NotificationContext_exports, {
  NotificationContext: () => NotificationContext,
  NotificationProvider: () => NotificationProvider,
});
import {
  createContext as createContext3,
  useCallback as useCallback4,
  useEffect as useEffect8,
  useMemo as useMemo4,
  useState as useState8,
} from "react";
import { jsx as jsx15 } from "react/jsx-runtime";
function NotificationProvider({ children }) {
  const { user } = useAuth();
  const { push } = useToast();
  const [items, setItems] = useState8([]);
  const [ring, setRing] = useState8(0);
  const refresh = useCallback4(async () => {
    if (!user) {
      setItems([]);
      return;
    }
    await dataStore.load("notifications", "notifications.json");
    setItems(
      dataStore
        .getAll("notifications")
        .filter((n2) => visibleToUser(n2, user))
        .sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || "")),
    );
  }, [user]);
  useEffect8(() => {
    refresh();
  }, [refresh]);
  useEffect8(() => {
    if (!user) return void 0;
    return bus.on("notification", (n2) => {
      refresh();
      if (!visibleToUser(n2, user) || n2.actorId === user.id) return;
      const prefs = getPrefs();
      if (prefs.sound && (n2.type !== "change" || prefs.changeAlerts))
        playNotificationSound(n2.type, prefs.volume);
      if (prefs.toast)
        push(n2.message, TYPE_TO_TOAST[n2.type] || "info", {
          title: n2.title,
          link: n2.link,
        });
      setRing((r) => r + 1);
    });
  }, [user, refresh, push]);
  const markRead = useCallback4(
    (id) => {
      const n2 = dataStore.getById("notifications", id);
      if (!n2 || !user) return;
      if (!(n2.readBy || []).includes(user.id))
        dataStore.update("notifications", id, {
          readBy: [...(n2.readBy || []), user.id],
        });
      refresh();
    },
    [user, refresh],
  );
  const markAllRead = useCallback4(() => {
    items.forEach((n2) => {
      if (!(n2.readBy || []).includes(user.id))
        dataStore.update("notifications", n2.id, {
          readBy: [...(n2.readBy || []), user.id],
        });
    });
    refresh();
  }, [items, user, refresh]);
  const clearAll = useCallback4(() => {
    items.forEach((n2) => dataStore.remove("notifications", n2.id));
    refresh();
  }, [items, refresh]);
  const unread = useMemo4(
    () => items.filter((n2) => !(n2.readBy || []).includes(user?.id)).length,
    [items, user],
  );
  const value = useMemo4(
    () => ({ items, unread, ring, markRead, markAllRead, clearAll, refresh }),
    [items, unread, ring, markRead, markAllRead, clearAll, refresh],
  );
  return /* @__PURE__ */ jsx15(NotificationContext.Provider, {
    value,
    children,
  });
}
var NotificationContext, TYPE_TO_TOAST;
var init_NotificationContext = __esm({
  "src/Components/context/NotificationContext.jsx"() {
    init_define_import_meta_env();
    init_dataStore();
    init_bus();
    init_notify();
    init_notificationSound();
    init_notificationPrefs();
    init_useAuth();
    init_useToast();
    NotificationContext = createContext3(null);
    TYPE_TO_TOAST = {
      success: "success",
      warning: "warning",
      error: "error",
      change: "change",
      info: "info",
    };
  },
});

// src/Components/hooks/useNotifications.js
import { useContext as useContext3 } from "react";
var useNotifications;
var init_useNotifications = __esm({
  "src/Components/hooks/useNotifications.js"() {
    init_define_import_meta_env();
    init_NotificationContext();
    useNotifications = () => useContext3(NotificationContext);
  },
});

// src/Components/Shared/NotificationBell.jsx
import {
  useEffect as useEffect9,
  useRef as useRef2,
  useState as useState9,
} from "react";
import { Link as Link7, useNavigate as useNavigate3 } from "react-router-dom";
import {
  FiBell,
  FiCheck as FiCheck2,
  FiRefreshCw as FiRefreshCw2,
  FiAlertTriangle as FiAlertTriangle2,
  FiInfo as FiInfo2,
  FiCheckCircle as FiCheckCircle2,
  FiXCircle as FiXCircle2,
} from "react-icons/fi";
import { jsx as jsx16, jsxs as jsxs12 } from "react/jsx-runtime";
function NotificationBell({ allPath }) {
  const { items, unread, ring, markRead, markAllRead } = useNotifications();
  const { user } = useAuth();
  const navigate = useNavigate3();
  const [open, setOpen] = useState9(false);
  const box = useRef2();
  useEffect9(() => {
    const h = (e) =>
      box.current && !box.current.contains(e.target) && setOpen(false);
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);
  const go = (n2) => {
    markRead(n2.id);
    setOpen(false);
    if (n2.link) navigate(n2.link);
  };
  return /* @__PURE__ */ jsxs12("div", {
    ref: box,
    className: "relative no-print",
    children: [
      /* @__PURE__ */ jsxs12("button", {
        type: "button",
        className: "btn-icon relative h-10 w-10",
        onClick: () => setOpen((o) => !o),
        "aria-label": "Notifications",
        children: [
          /* @__PURE__ */ jsx16(
            FiBell,
            { size: 20, className: ring ? "animate-wiggle" : "" },
            ring,
          ),
          unread > 0 &&
            /* @__PURE__ */ jsxs12("span", {
              className:
                "absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white",
              children: [
                /* @__PURE__ */ jsx16("span", {
                  className:
                    "absolute inset-0 animate-pulse-dot rounded-full bg-rose-400",
                }),
                /* @__PURE__ */ jsx16("span", {
                  className: "relative",
                  children: unread > 99 ? "99+" : unread,
                }),
              ],
            }),
        ],
      }),
      open &&
        /* @__PURE__ */ jsxs12("div", {
          className:
            "absolute right-0 z-50 mt-2 w-[24rem] max-w-[92vw] animate-scale-in overflow-hidden rounded-2xl border border-ink-100 bg-white",
          children: [
            /* @__PURE__ */ jsxs12("div", {
              className:
                "flex items-center justify-between border-b border-ink-100 px-4 py-3",
              children: [
                /* @__PURE__ */ jsxs12("h4", {
                  className: "font-display text-sm font-bold",
                  children: [
                    "Notifications ",
                    /* @__PURE__ */ jsxs12("span", {
                      className: "text-ink-400",
                      children: ["(", unread, " new)"],
                    }),
                  ],
                }),
                /* @__PURE__ */ jsxs12("button", {
                  className: "btn btn-ghost btn-sm",
                  onClick: markAllRead,
                  children: [
                    /* @__PURE__ */ jsx16(FiCheck2, {}),
                    " Mark all read",
                  ],
                }),
              ],
            }),
            /* @__PURE__ */ jsxs12("ul", {
              className: "max-h-[26rem] divide-y divide-ink-50 overflow-y-auto",
              children: [
                items.length === 0 &&
                  /* @__PURE__ */ jsx16("li", {
                    className: "px-4 py-10 text-center text-sm text-ink-400",
                    children: "You are all caught up.",
                  }),
                items.slice(0, 20).map((n2) => {
                  const [Ico, cls] = ICON[n2.type] || ICON.info;
                  const isNew = !(n2.readBy || []).includes(user?.id);
                  return /* @__PURE__ */ jsx16(
                    "li",
                    {
                      children: /* @__PURE__ */ jsxs12("button", {
                        type: "button",
                        onClick: () => go(n2),
                        className: `flex w-full items-start gap-3 px-4 py-3 text-left transition-colors duration-150 hover:bg-ink-50 ${isNew ? "bg-brand-50/40" : ""}`,
                        children: [
                          /* @__PURE__ */ jsx16("span", {
                            className: `mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${cls}`,
                            children: /* @__PURE__ */ jsx16(Ico, { size: 16 }),
                          }),
                          /* @__PURE__ */ jsxs12("span", {
                            className: "min-w-0 flex-1",
                            children: [
                              /* @__PURE__ */ jsx16("span", {
                                className:
                                  "block truncate text-sm font-semibold text-ink-900",
                                children: n2.title,
                              }),
                              /* @__PURE__ */ jsx16("span", {
                                className: "line-clamp-2 text-xs text-ink-500",
                                children: n2.message,
                              }),
                              /* @__PURE__ */ jsx16("span", {
                                className: "text-[10px] text-ink-400",
                                children: fmtDateTime(n2.createdAt),
                              }),
                            ],
                          }),
                          isNew &&
                            /* @__PURE__ */ jsx16("span", {
                              className:
                                "mt-1.5 h-2 w-2 rounded-full bg-brand-600",
                            }),
                        ],
                      }),
                    },
                    n2.id,
                  );
                }),
              ],
            }),
            /* @__PURE__ */ jsx16(Link7, {
              to: allPath,
              onClick: () => setOpen(false),
              className:
                "block border-t border-ink-100 px-4 py-2.5 text-center text-xs font-semibold text-brand-700 hover:bg-brand-50",
              children: "See all notifications",
            }),
          ],
        }),
    ],
  });
}
var ICON;
var init_NotificationBell = __esm({
  "src/Components/Shared/NotificationBell.jsx"() {
    init_define_import_meta_env();
    init_useNotifications();
    init_useAuth();
    init_format();
    ICON = {
      success: [FiCheckCircle2, "text-brand-600 bg-brand-50"],
      warning: [FiAlertTriangle2, "text-accent-600 bg-accent-50"],
      error: [FiXCircle2, "text-rose-600 bg-rose-50"],
      info: [FiInfo2, "text-teal-600 bg-teal-50"],
      change: [FiRefreshCw2, "text-navy-600 bg-navy-50"],
    };
  },
});

// src/Components/layout/Topbar.jsx
import {
  useEffect as useEffect10,
  useMemo as useMemo5,
  useRef as useRef3,
  useState as useState10,
} from "react";
import { Link as Link8, useNavigate as useNavigate4 } from "react-router-dom";
import {
  FiMenu as FiMenu2,
  FiSearch,
  FiVolume2,
  FiVolumeX,
  FiLogOut,
  FiChevronDown as FiChevronDown3,
  FiGrid,
  FiSidebar,
} from "react-icons/fi";
import { jsx as jsx17, jsxs as jsxs13 } from "react/jsx-runtime";
function GlobalSearch() {
  const [q, setQ] = useState10("");
  const [open, setOpen] = useState10(false);
  const navigate = useNavigate4();
  const box = useRef3();
  const { data: data2 } = useCollections([
    "orders",
    "styles",
    "buyers",
    "shipments",
    "samples",
  ]);
  useEffect10(() => {
    const h = (e) =>
      box.current && !box.current.contains(e.target) && setOpen(false);
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);
  const results = useMemo5(() => {
    const s = q.trim().toLowerCase();
    if (s.length < 2) return [];
    const pick = (k, slug, fields, text) =>
      (data2[k] || [])
        .filter((r) =>
          fields.some((f) =>
            String(r[f] || "")
              .toLowerCase()
              .includes(s),
          ),
        )
        .slice(0, 4)
        .map((r) => ({ id: r.id, slug, kind: k, text: text(r) }));
    return [
      ...pick(
        "orders",
        "orders",
        ["orderNo", "poNo", "styleNo", "orderTitle"],
        (r) => `${r.orderNo} \xB7 ${r.styleNo || ""} \xB7 PO ${r.poNo || " "}`,
      ),
      ...pick(
        "styles",
        "styles",
        ["styleNo", "description"],
        (r) => `${r.styleNo}   ${r.description || ""}`,
      ),
      ...pick("buyers", "buyers", ["name", "code", "brand"], (r) => r.name),
      ...pick(
        "shipments",
        "shipments",
        ["shipNo", "invoiceNo", "blNo"],
        (r) => `${r.shipNo} \xB7 ${r.invoiceNo || ""}`,
      ),
      ...pick(
        "samples",
        "samples",
        ["sampleNo", "styleNo", "awbNo"],
        (r) => `${r.sampleNo} \xB7 ${r.stage || ""}`,
      ),
    ];
  }, [q, data2]);
  return /* @__PURE__ */ jsxs13("div", {
    ref: box,
    className: "relative hidden w-full max-w-sm md:block",
    children: [
      /* @__PURE__ */ jsx17(FiSearch, {
        className:
          "pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-300",
        size: 16,
      }),
      /* @__PURE__ */ jsx17("input", {
        className: "input rounded-xl bg-ink-50 pl-9",
        placeholder: "Search order, PO, style, buyer, shipment\u2026",
        value: q,
        onChange: (e) => {
          setQ(e.target.value);
          setOpen(true);
        },
        onFocus: () => setOpen(true),
      }),
      open &&
        q.trim().length >= 2 &&
        /* @__PURE__ */ jsxs13("ul", {
          className:
            "absolute left-0 right-0 z-50 mt-1 max-h-80 animate-scale-in overflow-y-auto rounded-xl border border-ink-100 bg-white p-1",
          children: [
            results.length === 0 &&
              /* @__PURE__ */ jsx17("li", {
                className: "px-3 py-4 text-center text-sm text-ink-400",
                children: "No matches",
              }),
            results.map((r) =>
              /* @__PURE__ */ jsx17(
                "li",
                {
                  children: /* @__PURE__ */ jsxs13("button", {
                    type: "button",
                    className:
                      "flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-brand-50",
                    onClick: () => {
                      setOpen(false);
                      setQ("");
                      navigate(`/go/${r.slug}/${r.id}`);
                    },
                    children: [
                      /* @__PURE__ */ jsx17("span", {
                        className: "truncate",
                        children: r.text,
                      }),
                      /* @__PURE__ */ jsx17("span", {
                        className: "pill pill-neutral",
                        children: r.kind,
                      }),
                    ],
                  }),
                },
                r.kind + r.id,
              ),
            ),
          ],
        }),
    ],
  });
}
function Topbar({ moduleSlug, onMenu, onCollapse, pageTitle }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate4();
  const mod = MODULES[moduleSlug];
  const [sound, setSound] = useState10(getPrefs().sound);
  const [menu, setMenu] = useState10(false);
  const [mods, setMods] = useState10(false);
  const box = useRef3();
  useEffect10(() => {
    const h = (e) =>
      box.current &&
      !box.current.contains(e.target) &&
      (setMenu(false), setMods(false));
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);
  return /* @__PURE__ */ jsxs13("header", {
    className:
      "no-print sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-ink-100 bg-white/95 px-4 backdrop-blur-sm",
    children: [
      /* @__PURE__ */ jsx17("button", {
        className: "btn-icon lg:hidden",
        onClick: onMenu,
        "aria-label": "Open menu",
        children: /* @__PURE__ */ jsx17(FiMenu2, { size: 20 }),
      }),
      /* @__PURE__ */ jsx17("button", {
        className: "btn-icon hidden lg:inline-flex",
        onClick: onCollapse,
        "aria-label": "Collapse sidebar",
        children: /* @__PURE__ */ jsx17(FiSidebar, { size: 18 }),
      }),
      /* @__PURE__ */ jsxs13("div", {
        className: "hidden min-w-0 sm:block",
        children: [
          /* @__PURE__ */ jsx17("p", {
            className:
              "text-[10px] font-bold uppercase tracking-widest text-accent-600",
            children: mod.label,
          }),
          /* @__PURE__ */ jsx17("p", {
            className:
              "truncate font-display text-sm font-extrabold text-ink-900",
            children: pageTitle,
          }),
        ],
      }),
      /* @__PURE__ */ jsx17("div", {
        className: "mx-auto flex w-full max-w-md flex-1 justify-center",
        children: /* @__PURE__ */ jsx17(GlobalSearch, {}),
      }),
      /* @__PURE__ */ jsxs13("div", {
        ref: box,
        className: "flex items-center gap-1",
        children: [
          user?.role === "admin" &&
            /* @__PURE__ */ jsxs13("div", {
              className: "relative",
              children: [
                /* @__PURE__ */ jsxs13("button", {
                  className: "btn btn-outline btn-sm",
                  onClick: () => {
                    setMods((m) => !m);
                    setMenu(false);
                  },
                  children: [
                    /* @__PURE__ */ jsx17(FiGrid, {}),
                    " ",
                    /* @__PURE__ */ jsx17("span", {
                      className: "hidden sm:inline",
                      children: "Modules",
                    }),
                  ],
                }),
                mods &&
                  /* @__PURE__ */ jsx17("div", {
                    className:
                      "absolute right-0 z-50 mt-2 w-64 animate-scale-in rounded-2xl border border-ink-100 bg-white p-1.5",
                    children: MODULE_LIST.map((m) =>
                      /* @__PURE__ */ jsxs13(
                        Link8,
                        {
                          to: `/app/${m.slug}/dashboard`,
                          onClick: () => setMods(false),
                          className: `flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition-colors hover:bg-brand-50 ${m.slug === moduleSlug ? "bg-brand-50 font-bold text-brand-700" : ""}`,
                          children: [
                            /* @__PURE__ */ jsx17(Icon, { name: m.icon }),
                            /* @__PURE__ */ jsxs13("span", {
                              children: [
                                /* @__PURE__ */ jsx17("b", {
                                  className: "block leading-tight",
                                  children: m.label,
                                }),
                                /* @__PURE__ */ jsx17("span", {
                                  className: "text-[11px] text-ink-400",
                                  children: m.sub,
                                }),
                              ],
                            }),
                          ],
                        },
                        m.slug,
                      ),
                    ),
                  }),
              ],
            }),
          /* @__PURE__ */ jsx17("button", {
            className: "btn-icon h-10 w-10",
            title: sound ? "Sound on" : "Sound off",
            onClick: () => {
              const v = !sound;
              setSound(v);
              setPrefs({ sound: v });
            },
            children: sound
              ? /* @__PURE__ */ jsx17(FiVolume2, { size: 19 })
              : /* @__PURE__ */ jsx17(FiVolumeX, { size: 19 }),
          }),
          /* @__PURE__ */ jsx17(NotificationBell, {
            allPath: `/app/${moduleSlug}/notifications`,
          }),
          /* @__PURE__ */ jsxs13("div", {
            className: "relative",
            children: [
              /* @__PURE__ */ jsxs13("button", {
                className:
                  "flex items-center gap-2 rounded-xl py-1 pl-1 pr-2 transition-colors hover:bg-ink-50",
                onClick: () => {
                  setMenu((m) => !m);
                  setMods(false);
                },
                children: [
                  user?.photo
                    ? /* @__PURE__ */ jsx17("img", {
                        src: user.photo,
                        alt: "",
                        className: "h-9 w-9 rounded-full object-cover",
                      })
                    : /* @__PURE__ */ jsx17("span", {
                        className:
                          "flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold text-white",
                        style: { background: user?.avatarColor || "#0f8a3c" },
                        children: initials(user?.name),
                      }),
                  /* @__PURE__ */ jsxs13("span", {
                    className: "hidden text-left leading-tight md:block",
                    children: [
                      /* @__PURE__ */ jsx17("b", {
                        className: "block text-sm",
                        children: user?.name,
                      }),
                      /* @__PURE__ */ jsx17("span", {
                        className: "text-[11px] text-ink-400",
                        children: ROLE_LABELS[user?.role],
                      }),
                    ],
                  }),
                  /* @__PURE__ */ jsx17(FiChevronDown3, {
                    className: "hidden text-ink-400 md:block",
                  }),
                ],
              }),
              menu &&
                /* @__PURE__ */ jsxs13("div", {
                  className:
                    "absolute right-0 z-50 mt-2 w-56 animate-scale-in rounded-2xl border border-ink-100 bg-white p-1.5",
                  children: [
                    /* @__PURE__ */ jsxs13("div", {
                      className: "px-3 py-2",
                      children: [
                        /* @__PURE__ */ jsx17("p", {
                          className: "truncate text-sm font-bold",
                          children: user?.name,
                        }),
                        /* @__PURE__ */ jsx17("p", {
                          className: "truncate text-xs text-ink-400",
                          children: user?.email,
                        }),
                      ],
                    }),
                    /* @__PURE__ */ jsxs13("button", {
                      className:
                        "flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-rose-600 transition-colors hover:bg-rose-50",
                      onClick: () => {
                        logout();
                        navigate("/login");
                      },
                      children: [
                        /* @__PURE__ */ jsx17(FiLogOut, {}),
                        " Sign out",
                      ],
                    }),
                  ],
                }),
            ],
          }),
        ],
      }),
    ],
  });
}
var init_Topbar = __esm({
  "src/Components/layout/Topbar.jsx"() {
    init_define_import_meta_env();
    init_modules();
    init_roles();
    init_useAuth();
    init_useCollection();
    init_notificationPrefs();
    init_format();
    init_NotificationBell();
    init_Icon();
  },
});

// src/Components/Shared/Letterhead.jsx
import {
  FiPhone as FiPhone2,
  FiMail as FiMail2,
  FiGlobe as FiGlobe2,
} from "react-icons/fi";
import { jsx as jsx18, jsxs as jsxs14 } from "react/jsx-runtime";
function Letterhead({ compact = false }) {
  const c = useCompany();
  return /* @__PURE__ */ jsxs14("header", {
    className: "mb-3",
    children: [
      /* @__PURE__ */ jsxs14("div", {
        className: "flex items-center gap-4 pb-3",
        children: [
          /* @__PURE__ */ jsx18("img", {
            src: c.logo || "/brand/farriz-logo.png",
            alt: c.name,
            className: compact ? "h-12 w-auto" : "h-16 w-auto",
          }),
          /* @__PURE__ */ jsxs14("div", {
            className: "min-w-0 flex-1",
            children: [
              /* @__PURE__ */ jsx18("h2", {
                className:
                  "font-display text-2xl font-extrabold leading-tight text-brand-800",
                children: c.name,
              }),
              c.tagline &&
                /* @__PURE__ */ jsx18("p", {
                  className:
                    "text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-700",
                  children: c.tagline,
                }),
              !compact &&
                (c.usOffice || c.bdOffice) &&
                /* @__PURE__ */ jsxs14("div", {
                  className:
                    "mt-1 space-y-0.5 text-[10.5px] leading-snug text-ink-600",
                  children: [
                    c.usOffice &&
                      /* @__PURE__ */ jsx18("p", { children: c.usOffice }),
                    c.bdOffice &&
                      /* @__PURE__ */ jsx18("p", { children: c.bdOffice }),
                  ],
                }),
            ],
          }),
          /* @__PURE__ */ jsxs14("div", {
            className: "space-y-0.5 text-right text-[10.5px] text-ink-600",
            children: [
              c.phone &&
                /* @__PURE__ */ jsxs14("p", {
                  className: "flex items-center justify-end gap-1.5",
                  children: [
                    /* @__PURE__ */ jsx18(FiPhone2, { size: 11 }),
                    " ",
                    c.phone,
                  ],
                }),
              c.usPhone &&
                /* @__PURE__ */ jsxs14("p", {
                  className: "flex items-center justify-end gap-1.5",
                  children: [
                    /* @__PURE__ */ jsx18(FiPhone2, { size: 11 }),
                    " ",
                    c.usPhone,
                    " (US)",
                  ],
                }),
              c.email &&
                /* @__PURE__ */ jsxs14("p", {
                  className: "flex items-center justify-end gap-1.5",
                  children: [
                    /* @__PURE__ */ jsx18(FiMail2, { size: 11 }),
                    " ",
                    c.email,
                  ],
                }),
              c.website &&
                /* @__PURE__ */ jsxs14("p", {
                  className: "flex items-center justify-end gap-1.5",
                  children: [
                    /* @__PURE__ */ jsx18(FiGlobe2, { size: 11 }),
                    " ",
                    c.website,
                  ],
                }),
            ],
          }),
        ],
      }),
      /* @__PURE__ */ jsx18("div", { className: "h-1 bg-brand-600" }),
      /* @__PURE__ */ jsx18("div", { className: "mt-0.5 h-0.5 bg-accent-500" }),
    ],
  });
}
function LetterFooter() {
  const c = useCompany();
  return /* @__PURE__ */ jsxs14("footer", {
    className:
      "mt-6 flex items-center justify-between gap-3 border-t border-ink-200 pt-2 text-[10px] text-ink-500",
    children: [
      /* @__PURE__ */ jsx18("span", { children: c.letterheadNote }),
      /* @__PURE__ */ jsxs14("span", {
        className: "flex items-center gap-1.5",
        children: [
          TECH_PARTNER.line,
          ":",
          " ",
          /* @__PURE__ */ jsx18("img", {
            src: TECH_PARTNER.logo,
            alt: "",
            className: "h-4 w-auto",
          }),
          " ",
          /* @__PURE__ */ jsx18("b", {
            className: "text-navy-700",
            children: TECH_PARTNER.name,
          }),
        ],
      }),
    ],
  });
}
var init_Letterhead = __esm({
  "src/Components/Shared/Letterhead.jsx"() {
    init_define_import_meta_env();
    init_useCompany();
    init_appConfig();
  },
});

// src/Components/Shared/GlobalErrorBoundary.jsx
import { Component } from "react";
import { jsx as jsx19, jsxs as jsxs15 } from "react/jsx-runtime";
var GlobalErrorBoundary;
var init_GlobalErrorBoundary = __esm({
  "src/Components/Shared/GlobalErrorBoundary.jsx"() {
    init_define_import_meta_env();
    GlobalErrorBoundary = class extends Component {
      state = { error: null };
      static getDerivedStateFromError(error) {
        return { error };
      }
      componentDidCatch(error, info) {
        console.error("[ErrorBoundary]", error, info);
      }
      render() {
        if (!this.state.error) return this.props.children;
        return /* @__PURE__ */ jsxs15("div", {
          className:
            "flex min-h-[60vh] flex-col items-center justify-center gap-3 p-8 text-center",
          children: [
            /* @__PURE__ */ jsx19("h2", {
              className: "font-display text-xl font-extrabold text-rose-700",
              children: "Something went wrong on this page",
            }),
            /* @__PURE__ */ jsx19("p", {
              className: "max-w-lg text-sm text-ink-500",
              children: String(this.state.error?.message || this.state.error),
            }),
            /* @__PURE__ */ jsx19("button", {
              className: "btn btn-primary",
              onClick: () => {
                this.setState({ error: null });
                window.location.reload();
              },
              children: "Reload",
            }),
          ],
        });
      }
    };
  },
});

// src/Components/layout/ModuleLayout.jsx
import { Suspense, useState as useState11 } from "react";
import {
  Outlet as Outlet2,
  useLocation as useLocation4,
  useParams as useParams2,
  Navigate as Navigate3,
  useNavigate as useNavigate5,
} from "react-router-dom";
import { useEffect as useEffect11 } from "react";
import { FiArrowLeft as FiArrowLeft2 } from "react-icons/fi";
import { jsx as jsx20, jsxs as jsxs16 } from "react/jsx-runtime";
function BackButton({ module }) {
  const navigate = useNavigate5();
  const go = () =>
    window.history.state && window.history.state.idx > 0
      ? navigate(-1)
      : navigate(`/app/${module}/dashboard`);
  return /* @__PURE__ */ jsxs16("button", {
    type: "button",
    onClick: go,
    className: "btn btn-outline btn-sm no-print mb-3",
    children: [/* @__PURE__ */ jsx20(FiArrowLeft2, {}), " Back"],
  });
}
function ModuleLayout() {
  const { module } = useParams2();
  const location = useLocation4();
  const { user } = useAuth();
  const [collapsed, setCollapsed] = useState11(
    () => localStorage.getItem("farriz_sidebar") === "1",
  );
  const [mobile, setMobile] = useState11(false);
  useEffect11(() => {
    setMobile(false);
    window.scrollTo({ top: 0 });
  }, [location.pathname]);
  const seg = location.pathname.split("/")[3] || "dashboard";
  const ent = getEntityBySlug(seg);
  const title = PAGE_TITLES[seg] || ent?.plural || "Workspace";
  if (!MODULES[module])
    return /* @__PURE__ */ jsx20(Navigate3, { to: "/", replace: true });
  return /* @__PURE__ */ jsxs16("div", {
    className: "min-h-screen bg-ink-50",
    children: [
      /* @__PURE__ */ jsx20(Sidebar, {
        moduleSlug: module,
        role: user.role,
        collapsed,
        mobileOpen: mobile,
        onClose: () => setMobile(false),
      }),
      /* @__PURE__ */ jsxs16("div", {
        className: `app-main transition-all duration-300 ${collapsed ? "lg:ml-[4.5rem]" : "lg:ml-64"}`,
        children: [
          /* @__PURE__ */ jsx20(Topbar, {
            moduleSlug: module,
            pageTitle: title,
            onMenu: () => setMobile(true),
            onCollapse: () =>
              setCollapsed((c) => {
                localStorage.setItem("farriz_sidebar", c ? "0" : "1");
                return !c;
              }),
          }),
          /* @__PURE__ */ jsxs16("main", {
            className: "mx-auto w-full max-w-[1500px] p-4 sm:p-6",
            children: [
              seg !== "dashboard" &&
                /* @__PURE__ */ jsx20(BackButton, { module }),
              /* @__PURE__ */ jsxs16("div", {
                className: "print-only",
                children: [
                  /* @__PURE__ */ jsx20(Letterhead, { compact: true }),
                  /* @__PURE__ */ jsx20("p", {
                    className:
                      "mb-2 mt-1 bg-navy-900 px-2 py-1 text-center text-xs font-extrabold uppercase tracking-widest text-white",
                    children: title,
                  }),
                ],
              }),
              /* @__PURE__ */ jsx20(
                GlobalErrorBoundary,
                {
                  children: /* @__PURE__ */ jsx20(Suspense, {
                    fallback: /* @__PURE__ */ jsx20(Loader, {}),
                    children: /* @__PURE__ */ jsx20(
                      "div",
                      {
                        className: "page-enter",
                        children: /* @__PURE__ */ jsx20(Outlet2, {}),
                      },
                      location.pathname,
                    ),
                  }),
                },
                location.pathname,
              ),
              /* @__PURE__ */ jsx20("div", {
                className: "print-only",
                children: /* @__PURE__ */ jsx20(LetterFooter, {}),
              }),
              /* @__PURE__ */ jsxs16("footer", {
                className:
                  "no-print mt-10 flex flex-wrap items-center justify-between gap-2 border-t border-ink-100 py-4 text-xs text-ink-400",
                children: [
                  /* @__PURE__ */ jsxs16("span", {
                    children: [
                      "\xA9 ",
                      /* @__PURE__ */ new Date().getFullYear(),
                      " Farriz Design Ltd. \xB7 Buying House ERP",
                    ],
                  }),
                  /* @__PURE__ */ jsxs16("span", {
                    children: [
                      "Technical partner:",
                      " ",
                      /* @__PURE__ */ jsx20("b", {
                        className: "text-navy-700",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function GoRedirect() {
  const { slug, id } = useParams2();
  const { user, loading } = useAuth();
  const navigate = useNavigate5();
  useEffect11(() => {
    if (!loading) {
      if (!user) navigate("/login", { replace: true });
      else
        navigate(`/app/${homeModuleForRole(user.role)}/${slug}/${id}`, {
          replace: true,
        });
    }
  }, [loading, user, slug, id, navigate]);
  return /* @__PURE__ */ jsx20(Loader, { label: "Opening\u2026" });
}
var PAGE_TITLES;
var init_ModuleLayout = __esm({
  "src/Components/layout/ModuleLayout.jsx"() {
    init_define_import_meta_env();
    init_modules();
    init_schema();
    init_useAuth();
    init_modules();
    init_Sidebar();
    init_Topbar();
    init_Letterhead();
    init_Loader();
    init_GlobalErrorBoundary();
    PAGE_TITLES = {
      dashboard: "Dashboard",
      "order-centre": "Orders & Documents",
      "order-tracker": "Order Tracker",
      "tna-board": "TNA Board",
      "quotation-compare": "Quotation Comparison",
      reports: "Reports",
      "documents-center": "Forms & Documents",
      "monthly-transactions": "Monthly Transaction",
      "party-ledger": "Party Ledger",
      "daily-cashbook": "Daily Cash Book",
      "party-due": "Party Due List",
      "loss-profit": "Loss / Profit",
      notifications: "Notifications",
      "activity-log": "Activity & Change Log",
      roles: "Roles & Permissions",
      settings: "Settings",
    };
  },
});

// src/Components/Shared/Badge.jsx
import { jsx as jsx21 } from "react/jsx-runtime";
function Badge({ value, tone }) {
  if (value === void 0 || value === null || value === "")
    return /* @__PURE__ */ jsx21("span", {
      className: "text-ink-300",
      children: " ",
    });
  return /* @__PURE__ */ jsx21("span", {
    className: `pill pill-${tone || statusTone(value)}`,
    children: String(value),
  });
}
var init_Badge = __esm({
  "src/Components/Shared/Badge.jsx"() {
    init_define_import_meta_env();
    init_format();
  },
});

// src/Components/constants/options.js
var L, OPTIONS;
var init_options = __esm({
  "src/Components/constants/options.js"() {
    init_define_import_meta_env();
    L = (arr) =>
      arr.map((v) => (typeof v === "string" ? { value: v, label: v } : v));
    OPTIONS = {
      seasons: L([
        "Spring",
        "Summer",
        "Fall",
        "Winter",
        "Holiday",
        "Resort",
        "Transitional",
      ]),
      years: L(["2025", "2026", "2027", "2028"]),
      departments: L([
        "Juniors",
        "Missy",
        "Plus",
        "Girls",
        "Kids",
        "Mens",
        "Womens",
        "Accessories",
      ]),
      shipmentModes: L(["Ship (Sea)", "Air", "Sea-Air", "Courier", "Road"]),
      incoterms: L(["FOB", "CIF", "CFR", "EXW", "FCA", "DAP", "DDP", "CNF"]),
      paymentModes: L(["LC", "TT", "Cash", "DP", "DA", "Open Account"]),
      paymentTerms: L([
        "LC at sight",
        "LC 60 days",
        "LC 90 days",
        "TT in advance",
        "TT 30 days",
        "TT 60 days",
        "Net 30",
        "Net 45",
        "Net 60",
      ]),
      currencies: L(["USD", "BDT", "EUR", "GBP"]),
      gauges: L(["3GG", "5GG", "7GG", "9GG", "12GG", "14GG", "16GG"]),
      fits: L([
        "Regular",
        "Slim",
        "Relaxed",
        "Oversized",
        "Cropped",
        "Maxi",
        "Wide-leg",
        "A-line",
      ]),
      categories: L([
        "Top",
        "Tank Top",
        "Tube Top",
        "Sweater",
        "Cardigan",
        "Dress",
        "Maxi Dress",
        "Skirt",
        "Pant",
        "Short",
        "Set / Co-ord",
        "Accessory",
      ]),
      sizes: L([
        "XS",
        "S",
        "M",
        "L",
        "XL",
        "XXL",
        "3XL",
        "4XL",
        "1X",
        "2X",
        "3X",
        "One Size",
      ]),
      countries: L([
        "United States",
        "Canada",
        "United Kingdom",
        "Germany",
        "France",
        "Spain",
        "Italy",
        "Netherlands",
        "United Arab Emirates",
        "Colombia",
        "Mexico",
        "Australia",
        "Bangladesh",
        "India",
        "China",
        "Turkey",
        "Vietnam",
      ]),
      genders: L(["Male", "Female", "Other"]),
      orderStatus: L([
        "Draft",
        "Confirmed",
        "In Sampling",
        "In Production",
        "Shipped",
        "Closed",
        "Cancelled",
      ]),
      inquiryStatus: L([
        "New",
        "Costing",
        "Quoted",
        "Negotiating",
        "Won",
        "Lost",
        "Cancelled",
      ]),
      negotiationStatus: L(["Open", "Agreed", "Rejected", "On Hold"]),
      docStatus: L(["Draft", "Issued", "Revised", "Approved", "Cancelled"]),
      costingStatus: L([
        "Draft",
        "Submitted",
        "Negotiating",
        "Approved",
        "Rejected",
      ]),
      rfqStatus: L([
        "Requested",
        "Received",
        "Shortlisted",
        "Selected",
        "Rejected",
      ]),
      contractStatus: L(["Draft", "Issued", "Signed", "Cancelled"]),
      lcStatus: L(["Applied", "Opened", "Accepted", "Paid", "Closed"]),
      poStatus: L(["Ordered", "Partially Received", "Received", "Cancelled"]),
      sampleStages: L([
        "Proto Sample",
        "Accessories / Main Label",
        "1st Fit Sample",
        "2nd Fit Sample",
        "3rd Fit Sample",
        "4th Fit Sample",
        "1st Lab Dip",
        "2nd Lab Dip",
        "1st Knit Down",
        "2nd Knit Down",
        "PP Sample",
        "2nd PP Sample",
        "3rd PP Sample",
        "TOP Sample",
        "Salesman / Showroom Sample",
        "Photo Sample",
        "Shipment Sample",
      ]),
      approvalComment: L(["Pending", "Apvd", "AWC", "Not Apvd", "Resubmit"]),
      sampleStatus: L([
        "Planned",
        "Sent",
        "Approved",
        "AWC",
        "Not Approved",
        "Resubmit",
        "Cancelled",
      ]),
      complianceTypes: L([
        "Main Label",
        "Care Label",
        "Shipping Mark",
        "Poly Bag",
        "DC Sticker",
        "Placement Approval",
        "Trim Card",
        "Price Ticket",
        "Hang Tag",
        "Carton Marking",
        "Test Report",
      ]),
      approvalStatus: L([
        "Pending",
        "Sent",
        "Approved",
        "AWC",
        "Not Approved",
        "Resubmit",
      ]),
      bomCategories: L([
        "Yarn",
        "Trim",
        "Label",
        "Button / Hardware",
        "Thread",
        "Packing",
        "Poly / Carton",
        "Other",
      ]),
      costCategories: L([
        "Yarn",
        "Knitting",
        "Linking",
        "Dyeing / Washing",
        "Finishing",
        "Print / Embroidery",
        "Trims & Accessories",
        "Packing",
        "Testing",
        "Freight / Logistics",
        "Commercial",
        "CM (Cut & Make)",
        "Other",
      ]),
      budgetFabricGroups: L(["Yarn", "Knitting", "Dyeing + Finishing", "AOP"]),
      supplierTypes: L([
        "Yarn",
        "Trims & Accessories",
        "Labels",
        "Packing",
        "Washing / Dyeing",
        "Printing / Embroidery",
        "Testing Lab",
        "Freight / CNF",
        "Other",
      ]),
      accessoryTypes: L([
        "Label",
        "Button",
        "Zipper",
        "Hang Tag",
        "Poly Bag",
        "Carton",
        "Hardware",
        "Thread",
        "Sticker",
        "Other",
      ]),
      tnaOwners: L([
        "US Office",
        "BD Office",
        "Factory",
        "Sourcing",
        "QC",
        "Accounts",
        "Buyer",
      ]),
      tnaStatus: L(["Pending", "In Progress", "Done", "Delayed"]),
      prodStages: L([
        "Yarn In-house",
        "Knitting",
        "Linking",
        "Cutting",
        "Print / Emb.",
        "Input",
        "Sewing / Output",
        "Mending",
        "Washing",
        "Finishing",
        "Poly / Packing",
      ]),
      planStatus: L(["Planned", "Running", "Completed", "On Hold"]),
      inspectionTypes: L([
        "Inline",
        "Mid-line",
        "Pre-final",
        "Final",
        "Re-inspection",
      ]),
      inspectionResult: L(["Pass", "Fail", "Hold", "Pending"]),
      aqlLevels: L(["AQL 1.5", "AQL 2.5", "AQL 4.0"]),
      testTypes: L([
        "Fibre Content",
        "Wash Test",
        "Pilling",
        "Colour Fastness",
        "Shrinkage",
        "Formaldehyde",
        "Needle Detection",
        "Flammability",
        "Other",
      ]),
      docCategories: L([
        "Buyer PO",
        "Tech Pack",
        "Artwork",
        "Test Report",
        "Certificate",
        "Invoice",
        "Packing List",
        "Email / Approval",
        "Other",
      ]),
      docsStatus: L(["Pending", "Docs Sent", "Docs Received", "Released"]),
      shipmentStatus: L([
        "Planned",
        "Booked",
        "Shipped",
        "In Transit",
        "Delivered",
        "Cancelled",
      ]),
      noteTypes: L(["Debit Note", "Credit Note"]),
      invoiceStatus: L(["Unpaid", "Partial", "Paid"]),
      paymentMethods: L(["Cash", "Bank", "Cheque", "Mobile Banking", "LC"]),
      paymentTypes: L([
        "Advance Payment",
        "Due Bill",
        "Order Payment",
        "Commission",
        "Other",
      ]),
      debitPurposes: L([
        "Supplier Payment",
        "Daily Expense",
        "Transport",
        "Salary",
        "Advance Withdraw",
        "Rent / Utility",
        "Courier",
        "Other",
      ]),
      partyTypes: L(["Buyer", "Supplier"]),
      balanceTypes: L(["Receivable", "Payable", "Advance"]),
      bankTxnTypes: L([
        "Deposit",
        "Withdraw",
        "Bank to Bank Transfer",
        "Cash to Bank",
        "Bank to Cash",
      ]),
      cashTypes: L(["Cash Increase", "Cash Reduce"]),
      chequeStatus: L(["Unused", "Issued", "Passed", "Bounced", "Cancelled"]),
      chequeDirection: L(["Income", "Expense"]),
      employmentTypes: L([
        "Permanent",
        "Probation",
        "Contractual",
        "Part-time",
        "Intern",
      ]),
      hrDepartments: L([
        "US Office",
        "BD Office",
        "Merchandising",
        "Sourcing",
        "QC",
        "Accounts",
        "HR & Admin",
        "Factory",
      ]),
      employeeStatus: L(["Active", "On Leave", "Resigned", "Terminated"]),
      attendanceStatus: L([
        "Present",
        "Absent",
        "Late",
        "Leave",
        "Holiday",
        "Weekend",
      ]),
      leaveTypes: L([
        "Casual",
        "Sick",
        "Annual",
        "Maternity",
        "Unpaid",
        "Other",
      ]),
      leaveStatus: L(["Pending", "Approved", "Rejected"]),
      salaryStatus: L(["Due", "Partial", "Paid"]),
      months: L([
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
      ]),
      activeStatus: L(["Active", "Inactive"]),
      currencyPosition: L(["Before amount", "After amount"]),
      rating: L(["1", "2", "3", "4", "5"]),
      complianceStatus: L([
        "Compliant",
        "Pending Audit",
        "Corrective Action",
        "Not Audited",
      ]),
      userRoles: L([
        { value: "admin", label: "Management / Admin" },
        { value: "us_office", label: "US Office" },
        { value: "bd_office", label: "BD Office" },
        { value: "factory", label: "Factory" },
        { value: "accounts", label: "Accounts" },
        { value: "hr", label: "HR" },
      ]),
      gradeSections: L(["TOP", "PANT", "SKIRT", "DRESS", "OTHER"]),
      cadStatus: L(["Draft", "In CAD", "Approved", "Revised"]),
      grain: L(["Lengthwise", "Crosswise", "Bias", "Any"]),
    };
  },
});

// src/Components/Shared/valueRenderer.jsx
import { FiPaperclip } from "react-icons/fi";
import { jsx as jsx22, jsxs as jsxs17 } from "react/jsx-runtime";
function refText(field2, value, rec, lookup) {
  const key =
    typeof field2.refDynamic === "function"
      ? field2.refDynamic(rec || {})
      : field2.ref;
  const r = (lookup(key) || []).find((x) => x.id === value);
  if (!r) return String(value);
  const e = getEntity(key);
  return (e?.display ? e.display(r) : r.name || r.id) || r.id;
}
function formatValue(field2, value, rec, lookup = () => []) {
  if (isEmpty2(value)) return "";
  switch (field2.type) {
    case "ref":
      return refText(field2, value, rec, lookup);
    case "select": {
      const o = resolveOptions(field2.options, OPTIONS).find(
        (x) => x.value === value,
      );
      return o ? o.label : String(value);
    }
    case "date":
      return fmtDate(value);
    case "money":
      return fmtMoney(value, rec?.currency || "USD");
    case "percent":
      return `${fmtNum(value, 0)}%`;
    case "number":
      return typeof value === "number" || /^-?\d+(\.\d+)?$/.test(String(value))
        ? fmtNum(value, 0)
        : String(value);
    case "toggle":
      return value ? "Yes" : "No";
    case "file":
      return value?.name || "File";
    case "image":
      return "[image]";
    case "password":
      return "\u2022\u2022\u2022\u2022\u2022\u2022";
    default:
      return String(value);
  }
}
function CellValue({ field: field2, value, rec, lookup, statusKey }) {
  if (isEmpty2(value))
    return /* @__PURE__ */ jsx22("span", {
      className: "text-ink-400",
      children: (rec?._na || []).includes(field2.key) ? "N/A" : "Not provided",
    });
  if (field2.type === "image")
    return /* @__PURE__ */ jsx22("img", {
      src: value,
      alt: "",
      className: "h-10 w-10 rounded-lg border border-ink-100 object-cover",
    });
  if (field2.type === "file")
    return /* @__PURE__ */ jsxs17("span", {
      className: "inline-flex items-center gap-1 text-xs text-teal-700",
      children: [/* @__PURE__ */ jsx22(FiPaperclip, {}), value?.name || "File"],
    });
  if (field2.type === "toggle")
    return /* @__PURE__ */ jsx22(Badge, {
      value: value ? "Yes" : "No",
      tone: value ? "success" : "neutral",
    });
  if (
    field2.key === statusKey ||
    field2.badge ||
    ["status", "result", "comment", "docsStatus"].includes(field2.key)
  )
    return /* @__PURE__ */ jsx22(Badge, {
      value: formatValue(field2, value, rec, lookup),
    });
  if (["money", "number", "percent"].includes(field2.type))
    return /* @__PURE__ */ jsx22("span", {
      className: "font-medium tabular-nums",
      children: formatValue(field2, value, rec, lookup),
    });
  return /* @__PURE__ */ jsx22("span", {
    children: formatValue(field2, value, rec, lookup),
  });
}
var isEmpty2;
var init_valueRenderer = __esm({
  "src/Components/Shared/valueRenderer.jsx"() {
    init_define_import_meta_env();
    init_options();
    init_schema();
    init_schemaUtils();
    init_format();
    init_Badge();
    isEmpty2 = (v) => v === "" || v === null || v === void 0;
  },
});

// src/Components/utils/words.js
function numberToWords(num2) {
  let n2 = Math.floor(Math.abs(Number(num2) || 0));
  if (n2 === 0) return "Zero";
  const parts = [];
  [
    [1e9, "Billion"],
    [1e6, "Million"],
    [1e3, "Thousand"],
  ].forEach(([v, name]) => {
    if (n2 >= v) {
      parts.push(`${chunk(Math.floor(n2 / v))} ${name}`);
      n2 %= v;
    }
  });
  if (n2) parts.push(chunk(n2));
  return parts.join(" ");
}
function amountInWords(amount, currency = "USD") {
  const a = Math.abs(Number(amount) || 0);
  const whole = Math.floor(a);
  const cents = Math.round((a - whole) * 100);
  const names = {
    USD: ["US Dollar", "Cents"],
    BDT: ["Taka", "Paisa"],
    EUR: ["Euro", "Cents"],
    GBP: ["Pound", "Pence"],
  }[currency] || ["", ""];
  return `${names[0]} ${numberToWords(whole)}${cents ? ` and ${numberToWords(cents)} ${names[1]}` : ""} Only`.trim();
}
var ones, tens, chunk;
var init_words = __esm({
  "src/Components/utils/words.js"() {
    init_define_import_meta_env();
    ones = [
      "",
      "One",
      "Two",
      "Three",
      "Four",
      "Five",
      "Six",
      "Seven",
      "Eight",
      "Nine",
      "Ten",
      "Eleven",
      "Twelve",
      "Thirteen",
      "Fourteen",
      "Fifteen",
      "Sixteen",
      "Seventeen",
      "Eighteen",
      "Nineteen",
    ];
    tens = [
      "",
      "",
      "Twenty",
      "Thirty",
      "Forty",
      "Fifty",
      "Sixty",
      "Seventy",
      "Eighty",
      "Ninety",
    ];
    chunk = (n2) =>
      n2 < 20
        ? ones[n2]
        : n2 < 100
          ? `${tens[Math.floor(n2 / 10)]}${n2 % 10 ? "-" + ones[n2 % 10] : ""}`
          : `${ones[Math.floor(n2 / 100)]} Hundred${n2 % 100 ? " " + chunk(n2 % 100) : ""}`;
  },
});

// src/Components/Shared/printBuilders.js
function buildBlocks(entity2, rec, ctx2, variant) {
  const { lookup, company } = ctx2;
  const val = (f, r = rec) =>
    formatValue(f, r[f.key], r, lookup) ||
    ((r._na || []).includes(f.key) ? "N/A" : "Not provided");
  const order = (lookup("orders") || []).find((o) => o.id === rec.orderId);
  if (entity2.key === "shipments" && variant)
    return shipmentVariant(variant, rec, ctx2, order);
  if (entity2.key === "salaries" && variant === "payslip")
    return payslip(rec, ctx2);
  const blocks = [];
  entity2.sections.forEach((s) => {
    const images = s.fields.filter((f) => f.type === "image" && rec[f.key]);
    const rows = s.fields
      .filter(
        (f) =>
          f.type !== "image" &&
          f.type !== "password" &&
          (!f.showIf || f.showIf(rec)),
      )
      .map((f) => [f.label, val(f)]);
    if (rows.length) blocks.push({ type: "kv", title: s.title, rows });
    if (images.length)
      blocks.push({
        type: "images",
        items: images.map((f) => ({ label: f.label, src: rec[f.key] })),
      });
  });
  (entity2.grids || []).forEach((g) => {
    const cols = g.columns.filter((c) => !(c.hideIf && c.hideIf(rec)));
    const rowsData = (rec[g.key] || []).filter((r) =>
      Object.entries(r).some(([k, v]) => k !== "_id" && v !== "" && v != null),
    );
    if (!rowsData.length) return;
    const totals = g.totals || [];
    blocks.push({
      type: "table",
      title: g.title,
      columns: cols.map((c) => ({
        label:
          c.key === "vM2"
            ? rec.sizeM2
            : c.key === "vM1"
              ? rec.sizeM1
              : c.key === "vBase"
                ? rec.sizeBase || "Base"
                : c.key === "vP1"
                  ? rec.sizeP1
                  : c.key === "vP2"
                    ? rec.sizeP2
                    : c.label,
        align: ["number", "money", "percent"].includes(c.type)
          ? "right"
          : "left",
      })),
      rows: rowsData.map((r) =>
        cols.map(
          (c) =>
            formatValue(c, r[c.key], rec, lookup) ||
            ((r._na || []).includes(c.key) ? "N/A" : ""),
        ),
      ),
      totals: totals.length
        ? cols.map((c, i) =>
            i === 0
              ? "Total"
              : totals.includes(c.key)
                ? formatValue(
                    { type: c.type === "money" ? "money" : "number" },
                    sumKey(rowsData, c.key),
                    rec,
                  )
                : "",
          )
        : null,
    });
  });
  if (entity2.print?.voucher && rec.amount)
    blocks.push({
      type: "text",
      title: "Amount in words",
      text: amountInWords(rec.amount, rec.currency || "USD"),
    });
  return blocks;
}
function shipmentVariant(v, rec, ctx2, order) {
  const { lookup, company } = ctx2;
  const buyer = (lookup("buyers") || []).find((b) => b.id === rec.buyerId);
  const lines = (rec.lines || []).filter((r) => r.qty || r.style);
  const cur = rec.currency || "USD";
  const common = [
    ["Invoice No.", rec.invoiceNo || " "],
    ["Invoice Date", fmtDate(rec.invoiceDate)],
    ["Buyer PO", order?.poNo || " "],
    ["Order No.", order?.orderNo || " "],
    ["Buyer", buyer?.name || " "],
    ["Consignee", rec.consignee || buyer?.name || " "],
    ["Notify Party", rec.notifyParty || " "],
    ["Port of Loading", rec.portLoading || " "],
    ["Port of Discharge", rec.portDischarge || " "],
    ["Vessel / Flight", rec.vesselName || " "],
    ["B/L / AWB No.", rec.blNo || " "],
    [
      "Container / Seal",
      [rec.containerNo, rec.sealNo].filter(Boolean).join(" / ") || " ",
    ],
  ];
  if (v === "packing-list")
    return [
      { type: "kv", title: "Packing List details", rows: common },
      {
        type: "table",
        title: "Packing details",
        columns: [
          { label: "Style" },
          { label: "Colour" },
          { label: "Description" },
          { label: "Cartons", align: "right" },
          { label: "Qty (pcs)", align: "right" },
        ],
        rows: lines.map((l) => [
          l.style,
          l.color,
          l.description,
          fmtNum(l.cartons),
          fmtNum(l.qty),
        ]),
        totals: [
          "Total",
          "",
          "",
          fmtNum(sumKey(lines, "cartons")),
          fmtNum(sumKey(lines, "qty")),
        ],
      },
      {
        type: "kv",
        title: "Weights & measures",
        rows: [
          ["Total Cartons", fmtNum(rec.cartons)],
          ["Gross Weight (kg)", fmtNum(rec.grossWeight, 2)],
          ["Net Weight (kg)", fmtNum(rec.netWeight, 2)],
          ["CBM", fmtNum(rec.cbm, 2)],
        ],
      },
    ];
  if (v === "commercial-invoice") {
    const total = sumKey(lines, "amount");
    return [
      {
        type: "kv",
        title: "Commercial Invoice",
        rows: [
          ["Exporter", `${company.name}`],
          ...common,
          ["Incoterm", rec.incoterm || " "],
          ["Payment Terms", rec.paymentTerms || " "],
          ["Currency", cur],
        ],
      },
      {
        type: "table",
        title: "Goods description",
        columns: [
          { label: "Style" },
          { label: "Colour" },
          { label: "Description" },
          { label: "Qty (pcs)", align: "right" },
          { label: "Unit Price", align: "right" },
          { label: "Amount", align: "right" },
        ],
        rows: lines.map((l) => [
          l.style,
          l.color,
          l.description,
          fmtNum(l.qty),
          fmtMoney(l.unitPrice, cur),
          fmtMoney(l.amount, cur),
        ]),
        totals: [
          "Total",
          "",
          "",
          fmtNum(sumKey(lines, "qty")),
          "",
          fmtMoney(total, cur),
        ],
      },
      {
        type: "text",
        title: "Amount in words",
        text: amountInWords(total, cur),
      },
    ];
  }
  return [
    {
      type: "kv",
      title: "Shipping Advice",
      rows: [
        ...common,
        ["Booking No.", rec.bookingNo || " "],
        ["Forwarder / CNF", rec.forwarder || " "],
        ["ETD", fmtDate(rec.etd)],
        ["ETA", fmtDate(rec.eta)],
        ["Ex-factory", fmtDate(rec.exFactoryDate)],
        ["Cartons / CBM", `${fmtNum(rec.cartons)} / ${fmtNum(rec.cbm, 2)}`],
        ["Shipped Qty", fmtNum(rec.shippedQty)],
        ["Shipped Value", fmtMoney(rec.shippedValue, cur)],
        ["Docs Status", rec.docsStatus || " "],
      ],
    },
    {
      type: "text",
      title: "Enclosed documents",
      text: "Commercial Invoice \xB7 Packing List \xB7 Bill of Lading / AWB \xB7 Certificate of Origin \xB7 Export Form \xB7 Inspection Certificate (as applicable).",
    },
  ];
}
function payslip(rec, ctx2) {
  const emp = (ctx2.lookup("employees") || []).find(
    (e) => e.id === rec.employeeId,
  );
  const desig = (ctx2.lookup("designations") || []).find(
    (d) => d.id === emp?.designationId,
  );
  const earn2 = [
    ["Basic", rec.basic],
    ["House Rent", rec.houseRent],
    ["Medical", rec.medical],
    ["Conveyance", rec.conveyance],
    ["Mobile", rec.mobile],
    ["Overtime", rec.overtime],
    ["Bonus / Festival", rec.bonus],
  ];
  const ded2 = [
    ["Income Tax (AIT)", rec.taxDeduct],
    ["Provident Fund", rec.pfDeduct],
    ["Advance Recovery", rec.advanceDeduct],
    ["Absent Deduction", rec.absentDeduct],
  ];
  const n2 = Math.max(earn2.length, ded2.length);
  return [
    {
      type: "kv",
      title: "Employee",
      rows: [
        ["Employee", emp?.name || " "],
        ["Employee ID", emp?.empCode || " "],
        ["Designation", desig?.name || " "],
        ["Department", emp?.department || " "],
        ["Pay Period", `${rec.month} ${rec.year}`],
        ["Payment Method", rec.paymentMethod || " "],
        ["Pay Date", fmtDate(rec.payDate)],
        ["Status", rec.status || " "],
      ],
    },
    {
      type: "table",
      title: "Earnings & deductions",
      columns: [
        { label: "Earnings" },
        { label: "Amount", align: "right" },
        { label: "Deductions" },
        { label: "Amount", align: "right" },
      ],
      rows: Array.from({ length: n2 }, (_, i) => [
        earn2[i]?.[0] || "",
        earn2[i] ? fmtMoney(earn2[i][1] || 0, "BDT") : "",
        ded2[i]?.[0] || "",
        ded2[i] ? fmtMoney(ded2[i][1] || 0, "BDT") : "",
      ]),
      totals: [
        "Gross Earnings",
        fmtMoney(rec.grossEarn, "BDT"),
        "Total Deductions",
        fmtMoney(rec.totalDeduct, "BDT"),
      ],
    },
    {
      type: "kv",
      title: "Net pay",
      rows: [
        ["Net Salary", fmtMoney(rec.netSalary, "BDT")],
        ["Paid Amount", fmtMoney(rec.paidAmount, "BDT")],
        ["Due Salary", fmtMoney(rec.dueSalary, "BDT")],
      ],
    },
    {
      type: "text",
      title: "Net salary in words",
      text: amountInWords(rec.netSalary, "BDT"),
    },
  ];
}
var sumKey;
var init_printBuilders = __esm({
  "src/Components/Shared/printBuilders.js"() {
    init_define_import_meta_env();
    init_valueRenderer();
    init_words();
    init_format();
    init_helpers();
    sumKey = (rows, k) => (rows || []).reduce((s, r) => s + num(r[k]), 0);
  },
});

// src/Components/Shared/PrintDocument.jsx
import { useMemo as useMemo6 } from "react";
import {
  Link as Link9,
  useNavigate as useNavigate6,
  useParams as useParams3,
  useSearchParams,
} from "react-router-dom";
import { FiPrinter, FiArrowLeft as FiArrowLeft3 } from "react-icons/fi";
import { jsx as jsx23, jsxs as jsxs18 } from "react/jsx-runtime";
function PrintBlocks({ blocks }) {
  return /* @__PURE__ */ jsx23("div", {
    className: "space-y-4",
    children: blocks.map((b, i) => {
      if (b.type === "kv")
        return /* @__PURE__ */ jsxs18(
          "section",
          {
            className: "break-inside-avoid",
            children: [
              /* @__PURE__ */ jsx23("h4", {
                className:
                  "mb-1 border-b-2 border-brand-600 pb-0.5 text-[11px] font-extrabold uppercase tracking-wide text-brand-800",
                children: b.title,
              }),
              /* @__PURE__ */ jsx23("table", {
                className: "w-full border-collapse text-[11px]",
                children: /* @__PURE__ */ jsx23("tbody", {
                  children: Array.from(
                    { length: Math.ceil(b.rows.length / 2) },
                    (_, r) =>
                      /* @__PURE__ */ jsx23(
                        "tr",
                        {
                          children: [b.rows[r * 2], b.rows[r * 2 + 1]]
                            .filter(Boolean)
                            .map((p, k, arr) => [
                              /* @__PURE__ */ jsx23(
                                "td",
                                {
                                  className:
                                    "w-[17%] border border-ink-300 bg-ink-50 px-2 py-1 font-semibold text-ink-700",
                                  children: p[0],
                                },
                                `l${k}`,
                              ),
                              /* @__PURE__ */ jsx23(
                                "td",
                                {
                                  colSpan: arr.length === 1 ? 3 : 1,
                                  className:
                                    "w-[33%] border border-ink-300 px-2 py-1 text-ink-900",
                                  children: p[1],
                                },
                                `v${k}`,
                              ),
                            ]),
                        },
                        r,
                      ),
                  ),
                }),
              }),
            ],
          },
          i,
        );
      if (b.type === "table")
        return /* @__PURE__ */ jsxs18(
          "section",
          {
            children: [
              /* @__PURE__ */ jsx23("h4", {
                className:
                  "mb-1 border-b-2 border-accent-500 pb-0.5 text-[11px] font-extrabold uppercase tracking-wide text-accent-800",
                children: b.title,
              }),
              /* @__PURE__ */ jsxs18("table", {
                className: "w-full border-collapse text-[10.5px]",
                children: [
                  /* @__PURE__ */ jsx23("thead", {
                    children: /* @__PURE__ */ jsx23("tr", {
                      children: b.columns.map((c, k) =>
                        /* @__PURE__ */ jsx23(
                          "th",
                          {
                            className: `border border-ink-400 bg-brand-50 px-1.5 py-1 font-bold text-ink-800 ${c.align === "right" ? "text-right" : "text-left"}`,
                            children: c.label,
                          },
                          k,
                        ),
                      ),
                    }),
                  }),
                  /* @__PURE__ */ jsx23("tbody", {
                    children: b.rows.map((r, ri) =>
                      /* @__PURE__ */ jsx23(
                        "tr",
                        {
                          children: r.map((c, k) =>
                            /* @__PURE__ */ jsx23(
                              "td",
                              {
                                className: `border border-ink-300 px-1.5 py-0.5 ${b.columns[k]?.align === "right" ? "text-right tabular-nums" : ""}`,
                                children: c === "" || c == null ? " " : c,
                              },
                              k,
                            ),
                          ),
                        },
                        ri,
                      ),
                    ),
                  }),
                  b.totals &&
                    /* @__PURE__ */ jsx23("tfoot", {
                      children: /* @__PURE__ */ jsx23("tr", {
                        children: b.totals.map((c, k) =>
                          /* @__PURE__ */ jsx23(
                            "td",
                            {
                              className: `border border-ink-400 bg-ink-100 px-1.5 py-1 font-bold ${b.columns[k]?.align === "right" ? "text-right" : ""}`,
                              children: c === "" || c == null ? " " : c,
                            },
                            k,
                          ),
                        ),
                      }),
                    }),
                ],
              }),
            ],
          },
          i,
        );
      if (b.type === "images")
        return /* @__PURE__ */ jsx23(
          "section",
          {
            className: "flex flex-wrap gap-4 break-inside-avoid",
            children: b.items.map((im) =>
              /* @__PURE__ */ jsxs18(
                "figure",
                {
                  className: "text-center",
                  children: [
                    /* @__PURE__ */ jsx23("img", {
                      src: im.src,
                      alt: im.label,
                      className:
                        "h-44 max-w-[16rem] border border-ink-300 object-contain",
                    }),
                    /* @__PURE__ */ jsx23("figcaption", {
                      className: "mt-1 text-[10px] font-semibold text-ink-600",
                      children: im.label,
                    }),
                  ],
                },
                im.label,
              ),
            ),
          },
          i,
        );
      return /* @__PURE__ */ jsxs18(
        "section",
        {
          className: "break-inside-avoid",
          children: [
            /* @__PURE__ */ jsx23("h4", {
              className:
                "mb-1 text-[11px] font-extrabold uppercase text-brand-800",
              children: b.title,
            }),
            /* @__PURE__ */ jsx23("p", {
              className:
                "border border-ink-300 px-2 py-1.5 text-[11px] font-semibold",
              children: b.text,
            }),
          ],
        },
        i,
      );
    }),
  });
}
function SignatureRow({ labels }) {
  return /* @__PURE__ */ jsx23("div", {
    className: "mt-14 grid break-inside-avoid gap-6",
    style: {
      gridTemplateColumns: `repeat(${labels.length}, minmax(0, 1fr))`,
    },
    children: labels.map((l) =>
      /* @__PURE__ */ jsx23(
        "div",
        {
          className:
            "border-t border-ink-700 pt-1 text-center text-[10px] font-semibold text-ink-700",
          children: l,
        },
        l,
      ),
    ),
  });
}
function PrintDocument() {
  const { slug, id } = useParams3();
  const [sp, setSp] = useSearchParams();
  const navigate = useNavigate6();
  const entity2 = getEntityBySlug(slug);
  const variant = sp.get("variant") || "";
  const { user } = useAuth();
  const company = useCompany();
  const { byId, loading } = useCollection(entity2?.key);
  const refKeys = useMemo6(
    () =>
      Array.from(
        /* @__PURE__ */ new Set([
          ...(entity2
            ? allFields(entity2)
                .filter((f) => f.type === "ref")
                .flatMap((f) =>
                  f.refDynamic ? ["buyers", "suppliers"] : [f.ref],
                )
            : []),
          ...(entity2?.grids || []).flatMap((g) =>
            g.columns.filter((c) => c.type === "ref").map((c) => c.ref),
          ),
          "orders",
          "buyers",
          "employees",
          "designations",
        ]),
      ),
    [entity2],
  );
  const { data: look, loading: l2 } = useCollections(refKeys);
  if (!entity2)
    return /* @__PURE__ */ jsx23("p", {
      className: "p-8 text-sm text-rose-600",
      children: "Unknown document type.",
    });
  if (loading || l2) return /* @__PURE__ */ jsx23(Loader, {});
  const rec = byId[id];
  if (!rec)
    return /* @__PURE__ */ jsx23("p", {
      className: "p-8 text-sm text-rose-600",
      children: "Record not found.",
    });
  if (!can(user?.role, entity2.key, "print"))
    return /* @__PURE__ */ jsx23("p", {
      className: "p-8 text-sm text-rose-600",
      children: "You do not have permission to print this document.",
    });
  const lookup = (k) => look[k] || [];
  const blocks = buildBlocks(entity2, rec, { lookup, company }, variant);
  const variantLabel = entity2.printVariants?.find(
    (v) => v.key === variant,
  )?.label;
  const title = variantLabel
    ? variantLabel.toUpperCase()
    : entity2.print?.title || entity2.plural.toUpperCase();
  const docNo2 = rec[entity2.autoNo?.field] || rec.id;
  const date = rec[entity2.dateField] || rec.createdAt;
  const statusKey = entity2.statusField;
  const order = (look.orders || []).find((o) => o.id === rec.orderId);
  return /* @__PURE__ */ jsxs18("div", {
    className: "mx-auto max-w-[210mm] p-4 print:p-0",
    children: [
      /* @__PURE__ */ jsxs18("div", {
        className: "no-print mb-4 flex flex-wrap items-center gap-2",
        children: [
          /* @__PURE__ */ jsxs18("button", {
            className: "btn btn-outline",
            onClick: () => navigate(-1),
            children: [/* @__PURE__ */ jsx23(FiArrowLeft3, {}), " Back"],
          }),
          entity2.printVariants &&
            /* @__PURE__ */ jsxs18("select", {
              className: "input w-auto",
              value: variant,
              onChange: (e) =>
                setSp(e.target.value ? { variant: e.target.value } : {}),
              children: [
                /* @__PURE__ */ jsxs18("option", {
                  value: "",
                  children: [entity2.label, " (standard)"],
                }),
                entity2.printVariants.map((v) =>
                  /* @__PURE__ */ jsx23(
                    "option",
                    { value: v.key, children: v.label },
                    v.key,
                  ),
                ),
              ],
            }),
          /* @__PURE__ */ jsxs18("button", {
            className: "btn btn-primary ml-auto",
            onClick: () => window.print(),
            children: [
              /* @__PURE__ */ jsx23(FiPrinter, {}),
              " Print / Save PDF",
            ],
          }),
        ],
      }),
      /* @__PURE__ */ jsxs18("article", {
        className:
          "print-doc animate-fade-up border border-ink-200 bg-white p-8",
        children: [
          /* @__PURE__ */ jsx23(Letterhead, {}),
          /* @__PURE__ */ jsx23("div", {
            className:
              "my-3 bg-navy-900 px-3 py-1.5 text-center font-display text-sm font-extrabold tracking-[0.16em] text-white",
            children: title,
          }),
          /* @__PURE__ */ jsx23("table", {
            className: "mb-3 w-full border-collapse text-[11px]",
            children: /* @__PURE__ */ jsx23("tbody", {
              children: /* @__PURE__ */ jsxs18("tr", {
                children: [
                  /* @__PURE__ */ jsxs18("td", {
                    className: "w-1/4 border border-ink-300 px-2 py-1",
                    children: [
                      /* @__PURE__ */ jsx23("span", {
                        className: "text-ink-500",
                        children: "Doc No.",
                      }),
                      /* @__PURE__ */ jsx23("br", {}),
                      /* @__PURE__ */ jsx23("b", { children: docNo2 }),
                    ],
                  }),
                  /* @__PURE__ */ jsxs18("td", {
                    className: "w-1/4 border border-ink-300 px-2 py-1",
                    children: [
                      /* @__PURE__ */ jsx23("span", {
                        className: "text-ink-500",
                        children: "Date",
                      }),
                      /* @__PURE__ */ jsx23("br", {}),
                      /* @__PURE__ */ jsx23("b", { children: fmtDate(date) }),
                    ],
                  }),
                  /* @__PURE__ */ jsxs18("td", {
                    className: "w-1/4 border border-ink-300 px-2 py-1",
                    children: [
                      /* @__PURE__ */ jsx23("span", {
                        className: "text-ink-500",
                        children: order ? "Order / PO" : "Status",
                      }),
                      /* @__PURE__ */ jsx23("br", {}),
                      /* @__PURE__ */ jsx23("b", {
                        children: order
                          ? `${order.orderNo} / ${order.poNo || " "}`
                          : statusKey && rec[statusKey]
                            ? rec[statusKey]
                            : " ",
                      }),
                    ],
                  }),
                  /* @__PURE__ */ jsxs18("td", {
                    className: "w-1/4 border border-ink-300 px-2 py-1",
                    children: [
                      /* @__PURE__ */ jsx23("span", {
                        className: "text-ink-500",
                        children: "Status",
                      }),
                      /* @__PURE__ */ jsx23("br", {}),
                      statusKey && rec[statusKey]
                        ? /* @__PURE__ */ jsx23(Badge, {
                            value: rec[statusKey],
                          })
                        : /* @__PURE__ */ jsx23("b", { children: " " }),
                    ],
                  }),
                ],
              }),
            }),
          }),
          /* @__PURE__ */ jsx23(PrintBlocks, { blocks }),
          /* @__PURE__ */ jsx23(SignatureRow, {
            labels: entity2.print?.signatures || ["Prepared By", "Approved By"],
          }),
          /* @__PURE__ */ jsx23(LetterFooter, {}),
          /* @__PURE__ */ jsxs18("p", {
            className: "mt-1 text-[9px] text-ink-400",
            children: [
              "Printed ",
              fmtDateTime(/* @__PURE__ */ new Date().toISOString()),
              " by ",
              user?.name,
              " \xB7",
              " ",
              docNo2,
            ],
          }),
        ],
      }),
    ],
  });
}
var init_PrintDocument = __esm({
  "src/Components/Shared/PrintDocument.jsx"() {
    init_define_import_meta_env();
    init_schema();
    init_useCollection();
    init_useCompany();
    init_useAuth();
    init_permissions();
    init_format();
    init_Letterhead();
    init_Loader();
    init_Badge();
    init_printBuilders();
  },
});

// src/Components/utils/exporters.js
import * as XLSX from "xlsx";
function downloadBlob(blob, name) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
function exportCsv(name, headers, rows) {
  const csv = [
    headers.map(esc).join(","),
    ...rows.map((r) => r.map(esc).join(",")),
  ].join("\n");
  downloadBlob(
    new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" }),
    `${name}.csv`,
  );
}
function exportXlsx(name, headers, rows, sheet = "Sheet1") {
  const ws = XLSX.utils.aoa_to_sheet([headers, ...rows]);
  ws["!cols"] = headers.map((h, i) => ({
    wch: Math.min(
      40,
      Math.max(
        String(h).length,
        ...rows.slice(0, 50).map((r) => String(r[i] ?? "").length),
      ) + 2,
    ),
  }));
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, sheet.slice(0, 30));
  XLSX.writeFile(wb, `${name}.xlsx`);
}
var esc;
var init_exporters = __esm({
  "src/Components/utils/exporters.js"() {
    init_define_import_meta_env();
    esc = (v) => {
      const s = String(v ?? "");
      return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };
  },
});

// src/Components/utils/files.js
function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = reject;
    r.readAsDataURL(file);
  });
}
async function imageToDataUrl(file, maxSide = 900, quality = 0.82) {
  const raw = await readFileAsDataUrl(file);
  if (!/^data:image\/(png|jpe?g|webp)/i.test(raw)) return raw;
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const ratio = Math.min(1, maxSide / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * ratio);
      c.height = Math.round(img.height * ratio);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      resolve(c.toDataURL("image/jpeg", quality));
    };
    img.onerror = () => resolve(raw);
    img.src = raw;
  });
}
var MAX_FILE_BYTES;
var init_files = __esm({
  "src/Components/utils/files.js"() {
    init_define_import_meta_env();
    MAX_FILE_BYTES = 600 * 1024;
  },
});

// src/Components/Shared/Modal.jsx
import { useEffect as useEffect12 } from "react";
import { FiX as FiX4 } from "react-icons/fi";
import { jsx as jsx24, jsxs as jsxs19 } from "react/jsx-runtime";
function Modal({ open, onClose, title, children, size = "md", footer }) {
  useEffect12(() => {
    if (!open) return void 0;
    const onKey = (e) => e.key === "Escape" && onClose?.();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);
  if (!open) return null;
  const w2 = {
    sm: "max-w-md",
    md: "max-w-2xl",
    lg: "max-w-5xl",
    xl: "max-w-7xl",
  }[size];
  return /* @__PURE__ */ jsxs19("div", {
    className:
      "no-print fixed inset-0 z-[90] flex items-start justify-center overflow-y-auto p-4 sm:p-8",
    role: "dialog",
    "aria-modal": "true",
    children: [
      /* @__PURE__ */ jsx24("div", {
        className: "fixed inset-0 animate-fade-in bg-navy-950/60",
        onClick: onClose,
      }),
      /* @__PURE__ */ jsxs19("div", {
        className: `relative z-10 w-full ${w2} animate-scale-in rounded-2xl border border-ink-100 bg-white`,
        children: [
          /* @__PURE__ */ jsxs19("div", {
            className:
              "flex items-center justify-between border-b border-ink-100 px-5 py-3.5",
            children: [
              /* @__PURE__ */ jsx24("h3", {
                className: "font-display text-base font-bold text-ink-900",
                children: title,
              }),
              /* @__PURE__ */ jsx24("button", {
                type: "button",
                className: "btn-icon",
                onClick: onClose,
                "aria-label": "Close",
                children: /* @__PURE__ */ jsx24(FiX4, {}),
              }),
            ],
          }),
          /* @__PURE__ */ jsx24("div", { className: "p-5", children }),
          footer &&
            /* @__PURE__ */ jsx24("div", {
              className:
                "flex justify-end gap-2 border-t border-ink-100 px-5 py-3",
              children: footer,
            }),
        ],
      }),
    ],
  });
}
var init_Modal = __esm({
  "src/Components/Shared/Modal.jsx"() {
    init_define_import_meta_env();
  },
});

// src/Components/Shared/FormField.jsx
import { jsx as jsx25, jsxs as jsxs20 } from "react/jsx-runtime";
function FormField({
  label: label2,
  error,
  children,
  htmlFor,
  required,
  hint,
}) {
  return /* @__PURE__ */ jsxs20("div", {
    className: "flex flex-col gap-1",
    children: [
      label2 &&
        /* @__PURE__ */ jsxs20("label", {
          htmlFor,
          className: "label",
          children: [
            label2,
            " ",
            required &&
              /* @__PURE__ */ jsx25("span", {
                className: "text-rose-500",
                children: "*",
              }),
          ],
        }),
      children,
      hint &&
        !error &&
        /* @__PURE__ */ jsx25("span", {
          className: "text-[11px] text-ink-400",
          children: hint,
        }),
      error &&
        /* @__PURE__ */ jsx25("span", {
          className: "animate-fade-in text-xs font-medium text-rose-600",
          children: error,
        }),
    ],
  });
}
var init_FormField = __esm({
  "src/Components/Shared/FormField.jsx"() {
    init_define_import_meta_env();
  },
});

// src/Components/Shared/LineGrid.jsx
import { useMemo as useMemo7 } from "react";
import { FiPlus, FiTrash2, FiCopy } from "react-icons/fi";
import { jsx as jsx26, jsxs as jsxs21 } from "react/jsx-runtime";
function LineGrid({
  grid: grid2,
  rows = [],
  values,
  onChange,
  disabled,
  error,
  locked = false,
}) {
  const cols = grid2.columns.filter((c) => !(c.hideIf && c.hideIf(values)));
  const fillCols = useMemo7(() => gridFillCols(grid2, values), [grid2, values]);
  const refKeys = useMemo7(
    () =>
      Array.from(
        new Set(cols.filter((c) => c.type === "ref").map((c) => c.ref)),
      ),
    [cols.length],
  );
  const { data: lookups } = useCollections(refKeys);
  const pos = (i, c) => i * 1e3 + fillCols.findIndex((x) => x.key === c.key);
  let firstBlank = Infinity;
  rows.forEach((r, i) =>
    fillCols.forEach((c) => {
      if (!cellFilled(r, c)) firstBlank = Math.min(firstBlank, pos(i, c));
    }),
  );
  const cellLocked = (i, c, r) =>
    locked || (!cellFilled(r, c) && pos(i, c) > firstBlank);
  const setCell = (i, key, val) =>
    onChange(
      rows.map((r, idx) =>
        idx === i
          ? { ...r, [key]: val, _na: (r._na || []).filter((k) => k !== key) }
          : r,
      ),
    );
  const setNa = (i, key, on) =>
    onChange(
      rows.map((r, idx) => {
        if (idx !== i) return r;
        const na = new Set(r._na || []);
        if (on) na.add(key);
        else na.delete(key);
        return { ...r, _na: [...na] };
      }),
    );
  const add = () => onChange([...rows, emptyRow(grid2)]);
  const del = (i) => onChange(rows.filter((_, idx) => idx !== i));
  const dup = (i) => {
    const c = { ...rows[i], _id: Math.random().toString(36).slice(2, 9) };
    const n2 = [...rows];
    n2.splice(i + 1, 0, c);
    onChange(n2);
  };
  const totals = (grid2.totals || []).reduce(
    (a, k) => ({
      ...a,
      [k]: rows.reduce((s, r) => s + (parseFloat(r[k]) || 0), 0),
    }),
    {},
  );
  const canAdd = !disabled && !locked && firstBlank === Infinity;
  const cell = (c, r, i) => {
    const v = r[c.key];
    const ro = disabled || c.readOnly || c.compute || cellLocked(i, c, r);
    if (c.compute)
      return /* @__PURE__ */ jsx26("span", {
        className:
          "block px-2 py-1.5 text-right text-sm font-semibold text-ink-700",
        children:
          ["money", "number", "percent"].includes(c.type) &&
          v !== "" &&
          v !== void 0
            ? fmtNum(v, c.type === "money" ? 2 : 0)
            : String(v ?? ""),
      });
    if (c.type === "select")
      return /* @__PURE__ */ jsxs21("select", {
        className: "input min-w-28 px-2 py-1.5",
        value: v ?? "",
        disabled: ro,
        onChange: (e) => setCell(i, c.key, e.target.value),
        children: [
          /* @__PURE__ */ jsx26("option", { value: "", children: " " }),
          resolveOptions(c.options, OPTIONS).map((o) =>
            /* @__PURE__ */ jsx26(
              "option",
              { value: o.value, children: o.label },
              o.value,
            ),
          ),
        ],
      });
    if (c.type === "ref")
      return /* @__PURE__ */ jsxs21("select", {
        className: "input min-w-36 px-2 py-1.5",
        value: v ?? "",
        disabled: ro,
        onChange: (e) => setCell(i, c.key, e.target.value),
        children: [
          /* @__PURE__ */ jsx26("option", { value: "", children: " " }),
          (lookups[c.ref] || []).map((o) =>
            /* @__PURE__ */ jsx26(
              "option",
              { value: o.id, children: refLabel(c.ref, o) },
              o.id,
            ),
          ),
        ],
      });
    const num2 = ["number", "money", "percent"].includes(c.type);
    return /* @__PURE__ */ jsx26("input", {
      type: c.type === "date" ? "date" : num2 ? "number" : "text",
      step: "any",
      className: `input px-2 py-1.5 ${num2 ? "min-w-20 text-right" : c.wide ? "min-w-64" : "min-w-28"}`,
      value: v ?? "",
      disabled: ro,
      onChange: (e) => setCell(i, c.key, e.target.value),
    });
  };
  const naControl = (c, r, i) => {
    if (c.compute || c.readOnly || disabled || !cellCanNa(c)) return null;
    if (isNa(r, c.key) && !r[c.key])
      return /* @__PURE__ */ jsx26("button", {
        type: "button",
        className:
          "shrink-0 rounded bg-ink-100 px-1.5 py-0.5 text-[10px] font-bold text-ink-600",
        title: "Marked as not applicable   click to undo",
        onClick: () => setNa(i, c.key, false),
        children: "N/A \u2715",
      });
    if (!cellFilled(r, c) && !cellLocked(i, c, r))
      return /* @__PURE__ */ jsx26("button", {
        type: "button",
        className:
          "shrink-0 text-[10px] font-semibold text-ink-400 hover:text-brand-700",
        title: "Mark as not applicable",
        onClick: () => setNa(i, c.key, true),
        children: "N/A",
      });
    return null;
  };
  return /* @__PURE__ */ jsxs21("fieldset", {
    disabled: locked,
    className: `m-0 min-w-0 overflow-hidden rounded-xl border p-0 ${error ? "border-rose-300" : "border-ink-100"} ${locked ? "opacity-50" : ""}`,
    children: [
      /* @__PURE__ */ jsxs21("div", {
        className:
          "flex items-center justify-between border-b border-ink-100 bg-ink-50 px-4 py-2.5",
        children: [
          /* @__PURE__ */ jsxs21("h4", {
            className: "font-display text-sm font-bold text-ink-800",
            children: [
              grid2.title,
              locked &&
                /* @__PURE__ */ jsxs21("span", {
                  className: "ml-2 text-xs font-normal text-ink-500",
                  children: [" ", "complete the fields above first"],
                }),
            ],
          }),
          !disabled &&
            /* @__PURE__ */ jsxs21("button", {
              type: "button",
              className: "btn btn-primary btn-sm",
              onClick: add,
              disabled: !canAdd,
              title: canAdd ? "" : "Fill every cell of the current rows first",
              children: [/* @__PURE__ */ jsx26(FiPlus, {}), " Add row"],
            }),
        ],
      }),
      /* @__PURE__ */ jsx26("div", {
        className: "table-scroll",
        children: /* @__PURE__ */ jsxs21("table", {
          className: "w-full min-w-max border-collapse",
          children: [
            /* @__PURE__ */ jsx26("thead", {
              children: /* @__PURE__ */ jsxs21("tr", {
                children: [
                  /* @__PURE__ */ jsx26("th", {
                    className: "th w-10",
                    children: "#",
                  }),
                  cols.map((c) =>
                    /* @__PURE__ */ jsx26(
                      "th",
                      { className: "th", children: c.label },
                      c.key,
                    ),
                  ),
                  !disabled &&
                    /* @__PURE__ */ jsx26("th", { className: "th w-20" }),
                ],
              }),
            }),
            /* @__PURE__ */ jsxs21("tbody", {
              children: [
                rows.length === 0 &&
                  /* @__PURE__ */ jsx26("tr", {
                    children: /* @__PURE__ */ jsx26("td", {
                      colSpan: cols.length + 2,
                      className: "px-4 py-8 text-center text-sm text-ink-400",
                      children: "No rows yet click \u201CAdd row\u201D.",
                    }),
                  }),
                rows.map((r, i) =>
                  /* @__PURE__ */ jsxs21(
                    "tr",
                    {
                      className: "row-hover animate-fade-in",
                      children: [
                        /* @__PURE__ */ jsx26("td", {
                          className: "td text-center text-xs text-ink-400",
                          children: i + 1,
                        }),
                        cols.map((c) =>
                          /* @__PURE__ */ jsx26(
                            "td",
                            {
                              className: "border-b border-ink-50 p-1",
                              children: /* @__PURE__ */ jsxs21("div", {
                                className: "flex items-center gap-1",
                                children: [cell(c, r, i), naControl(c, r, i)],
                              }),
                            },
                            c.key,
                          ),
                        ),
                        !disabled &&
                          /* @__PURE__ */ jsxs21("td", {
                            className: "border-b border-ink-50 px-1 text-right",
                            children: [
                              /* @__PURE__ */ jsx26("button", {
                                type: "button",
                                className: "btn-icon",
                                title: "Duplicate",
                                onClick: () => dup(i),
                                children: /* @__PURE__ */ jsx26(FiCopy, {
                                  size: 14,
                                }),
                              }),
                              /* @__PURE__ */ jsx26("button", {
                                type: "button",
                                className: "btn-icon hover:text-rose-600",
                                title: "Remove",
                                onClick: () => del(i),
                                children: /* @__PURE__ */ jsx26(FiTrash2, {
                                  size: 14,
                                }),
                              }),
                            ],
                          }),
                      ],
                    },
                    r._id || i,
                  ),
                ),
              ],
            }),
            grid2.totals?.length > 0 &&
              rows.length > 0 &&
              /* @__PURE__ */ jsx26("tfoot", {
                children: /* @__PURE__ */ jsxs21("tr", {
                  className: "bg-brand-50/60",
                  children: [
                    /* @__PURE__ */ jsx26("td", {
                      className: "px-3 py-2 text-xs font-bold text-brand-800",
                      colSpan: 1,
                      children: "Total",
                    }),
                    cols.map((c) =>
                      /* @__PURE__ */ jsx26(
                        "td",
                        {
                          className:
                            "px-3 py-2 text-right text-sm font-bold text-brand-800",
                          children:
                            totals[c.key] !== void 0
                              ? fmtNum(
                                  totals[c.key],
                                  c.type === "money" ? 2 : 0,
                                )
                              : "",
                        },
                        c.key,
                      ),
                    ),
                    !disabled && /* @__PURE__ */ jsx26("td", {}),
                  ],
                }),
              }),
          ],
        }),
      }),
      error &&
        /* @__PURE__ */ jsx26("p", {
          className: "px-4 py-2 text-xs font-medium text-rose-600",
          children: error,
        }),
    ],
  });
}
var init_LineGrid = __esm({
  "src/Components/Shared/LineGrid.jsx"() {
    init_define_import_meta_env();
    init_options();
    init_useCollection();
    init_schemaUtils();
    init_completeness();
    init_format();
    init_FieldInput();
  },
});

// src/Components/Shared/PageHeader.jsx
import { jsx as jsx27, jsxs as jsxs22 } from "react/jsx-runtime";
function PageHeader({ title, subtitle, icon, actions, children }) {
  return /* @__PURE__ */ jsxs22("div", {
    className:
      "no-print mb-5 flex animate-fade-up flex-wrap items-start justify-between gap-3",
    children: [
      /* @__PURE__ */ jsxs22("div", {
        className: "flex items-center gap-3",
        children: [
          icon &&
            /* @__PURE__ */ jsx27("div", {
              className:
                "flex h-11 w-11 items-center justify-center rounded-xl bg-brand-600 text-white",
              children: /* @__PURE__ */ jsx27(Icon, { name: icon, size: 20 }),
            }),
          /* @__PURE__ */ jsxs22("div", {
            children: [
              /* @__PURE__ */ jsx27("h1", {
                className: "font-display text-xl font-extrabold text-ink-900",
                children: title,
              }),
              subtitle &&
                /* @__PURE__ */ jsx27("p", {
                  className: "text-sm text-ink-500",
                  children: subtitle,
                }),
            ],
          }),
        ],
      }),
      /* @__PURE__ */ jsx27("div", {
        className: "flex flex-wrap items-center gap-2",
        children: actions,
      }),
      children,
    ],
  });
}
var init_PageHeader = __esm({
  "src/Components/Shared/PageHeader.jsx"() {
    init_define_import_meta_env();
    init_Icon();
  },
});

// src/Components/Shared/EntityForm.jsx
import {
  useCallback as useCallback5,
  useEffect as useEffect13,
  useMemo as useMemo8,
  useState as useState12,
} from "react";
import {
  useNavigate as useNavigate7,
  useLocation as useLocation5,
  useParams as useParams4,
} from "react-router-dom";
import {
  FiSave,
  FiX as FiX5,
  FiRefreshCw as FiRefreshCw3,
  FiLink,
} from "react-icons/fi";
import {
  Fragment as Fragment3,
  jsx as jsx28,
  jsxs as jsxs23,
} from "react/jsx-runtime";
function EntityForm({
  entityKey: keyProp,
  id: idProp,
  embedded = false,
  onSaved,
  onCancel,
  basePath,
}) {
  const params = useParams4();
  const navigate = useNavigate7();
  const location = useLocation5();
  const { user } = useAuth();
  const { push } = useToast();
  const entity2 = getEntity(keyProp);
  const id = idProp || params.id;
  const [values, setValues] = useState12(null);
  const [errors2, setErrors] = useState12({});
  const [order, setOrder] = useState12(null);
  const [saving, setSaving] = useState12(false);
  const orderField = useMemo8(
    () => entity2?.sections.flatMap((s) => s.fields).find((f) => f.orderLink),
    [entity2],
  );
  useEffect13(() => {
    let alive = true;
    (async () => {
      if (!entity2) return;
      let base;
      if (id) {
        const rec = await repo.get(entity2.key, id);
        base = rec ? applyComputed(entity2, rec) : null;
        if (!base) {
          push("Record not found.", "error");
          return;
        }
      } else {
        base = defaultsFor(entity2);
        if (entity2.autoNo)
          base[entity2.autoNo.field] = await repo.nextNo(entity2.key);
        const q = new URLSearchParams(location.search);
        q.forEach((v, k) => {
          if (v) base[k] = v;
        });
      }
      let ord2 = null;
      if (orderField && base[orderField.key]) {
        ord2 = await repo.get("orders", base[orderField.key]);
        if (ord2 && !id) {
          const r = applyOrderToValues(entity2, base, ord2);
          base = seedGridFromOrder(entity2, r.values, ord2);
          if (entity2.key === "tna" && !(base.tasks || []).length)
            base.tasks = buildTna(ord2);
        }
      }
      if (alive) {
        setOrder(ord2);
        setValues(applyComputed(entity2, base));
      }
    })();
    return () => {
      alive = false;
    };
  }, [entity2?.key, id]);
  const setField = useCallback5(
    async (f, val) => {
      let next = {
        ...values,
        [f.key]: val,
        _na: (values._na || []).filter((k) => k !== f.key),
      };
      if (f.orderLink) {
        const ord2 = val ? await repo.get("orders", val) : null;
        if (ord2) {
          const r = applyOrderToValues(entity2, next, ord2, order);
          next = seedGridFromOrder(entity2, r.values, ord2);
          if (entity2.key === "tna" && !(next.tasks || []).length)
            next.tasks = buildTna(ord2);
          push(
            `${r.filled.length} field(s) filled from order ${ord2.orderNo}.`,
            "info",
          );
        }
        setOrder(ord2);
      }
      setValues(applyComputed(entity2, next));
      setErrors((e) => ({ ...e, [f.key]: void 0 }));
    },
    [values, entity2, order, push],
  );
  const setGrid = (g, rows) => {
    setValues((v) => applyComputed(entity2, { ...v, [g.key]: rows }));
    setErrors((e) => ({ ...e, [g.key]: void 0 }));
  };
  const reapply = () => {
    if (!order) return;
    const r = applyOrderToValues(
      entity2,
      Object.fromEntries(
        Object.keys(values).map((k) => [
          k,
          entity2.sections
            .flatMap((s) => s.fields)
            .find((f) => f.key === k && f.inherit)
            ? ""
            : values[k],
        ]),
      ),
      order,
    );
    setValues(
      applyComputed(entity2, seedGridFromOrder(entity2, r.values, order)),
    );
    push("Re-applied the order values.", "success");
  };
  const overrides = useMemo8(
    () => (order && values ? overridesFromOrder(entity2, values, order) : []),
    [order, values, entity2],
  );
  const lockInfo = useMemo8(() => {
    const locked = /* @__PURE__ */ new Set();
    let blocked = false;
    if (!values || !entity2) return { locked, allDone: false };
    entity2.sections.forEach((s) =>
      s.fields.forEach((f) => {
        if (!isFillable(f, values) || isFilled(values, f)) return;
        if (f.orderLink) {
          blocked = true;
          return;
        }
        if (blocked) locked.add(f.key);
        else blocked = true;
      }),
    );
    return { locked, allDone: !blocked };
  }, [values, entity2]);
  const markNa = (key, on) =>
    setValues((v) => {
      const na = new Set(v._na || []);
      if (on) na.add(key);
      else na.delete(key);
      return { ...v, _na: [...na] };
    });
  async function submit(e) {
    e?.preventDefault();
    const { valid, errors: errs } = validateEntity(entity2, values);
    setErrors(errs);
    if (!valid) {
      push(
        "Some fields are empty or invalid. Fill them in, or mark them N/A.",
        "warning",
      );
      document
        .querySelector('[data-error="true"]')
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setSaving(true);
    try {
      const clean2 = { ...values };
      (entity2.grids || []).forEach((g) => {
        clean2[g.key] = (clean2[g.key] || []).filter((r) =>
          Object.entries(r).some(
            ([k, x]) => k !== "_id" && x !== "" && x != null,
          ),
        );
      });
      let saved;
      if (id) {
        const res = await repo.update(entity2.key, id, clean2, user);
        saved = res.record;
        push(
          res.changes.length
            ? `${entity2.label} updated   ${res.changes.length} change(s) logged.`
            : "No changes to save.",
          res.changes.length ? "success" : "info",
        );
      } else {
        saved = await repo.create(entity2.key, clean2, user);
        push(`${entity2.label} created.`, "success");
      }
      if (onSaved) onSaved(saved);
      else
        navigate(
          `${basePath || location.pathname.replace(/\/(new|[^/]+\/edit)$/, "")}/${saved.id}`,
        );
    } catch (err) {
      push(
        err.code === "STORAGE_FULL"
          ? err.message
          : "Could not save. Please try again.",
        "error",
      );
    } finally {
      setSaving(false);
    }
  }
  if (!entity2)
    return /* @__PURE__ */ jsx28("p", {
      className: "p-6 text-sm text-rose-600",
      children: "Unknown form.",
    });
  if (!values) return /* @__PURE__ */ jsx28(Loader, {});
  if (!embedded && !can(user?.role, entity2.key, id ? "edit" : "create"))
    return /* @__PURE__ */ jsxs23("p", {
      className: "card p-6 text-sm text-rose-600",
      children: [
        "You do not have permission to ",
        id ? "edit" : "create",
        " ",
        entity2.plural,
        ".",
      ],
    });
  return /* @__PURE__ */ jsxs23("form", {
    onSubmit: submit,
    noValidate: true,
    className: embedded ? "" : "page-enter",
    children: [
      !embedded &&
        /* @__PURE__ */ jsx28(PageHeader, {
          icon: entity2.icon,
          title: `${id ? "Edit" : "New"} ${entity2.label}`,
          subtitle: orderField
            ? "Select the order first; fields that exist on the order are filled in for you. Fill every other field, or mark it N/A, one after the other."
            : "Fill every field, or mark it N/A, in the order shown.",
          actions: /* @__PURE__ */ jsxs23(Fragment3, {
            children: [
              /* @__PURE__ */ jsxs23("button", {
                type: "button",
                className: "btn btn-outline",
                onClick: () => (onCancel ? onCancel() : navigate(-1)),
                children: [/* @__PURE__ */ jsx28(FiX5, {}), " Cancel"],
              }),
              /* @__PURE__ */ jsxs23("button", {
                type: "submit",
                className: "btn btn-primary",
                disabled: saving,
                children: [
                  /* @__PURE__ */ jsx28(FiSave, {}),
                  " ",
                  saving ? "Saving\u2026" : "Save",
                ],
              }),
            ],
          }),
        }),
      order &&
        /* @__PURE__ */ jsxs23("div", {
          className:
            "mb-4 flex animate-fade-in flex-wrap items-center gap-3 rounded-xl border border-teal-200 bg-teal-50 px-4 py-2.5 text-sm text-teal-800",
          children: [
            /* @__PURE__ */ jsx28(FiLink, {}),
            " ",
            /* @__PURE__ */ jsxs23("span", {
              children: [
                "Linked to ",
                /* @__PURE__ */ jsx28("b", {
                  children: refLabel("orders", order),
                }),
                ". Fields marked \u201Cfrom order\u201D follow the order. If you change one here it is flagged, and each change is saved in the change log.",
              ],
            }),
            overrides.length > 0 &&
              /* @__PURE__ */ jsxs23("button", {
                type: "button",
                className: "btn btn-outline btn-sm ml-auto",
                onClick: reapply,
                children: [
                  /* @__PURE__ */ jsx28(FiRefreshCw3, {}),
                  " Re-apply order values (",
                  overrides.length,
                  " differ)",
                ],
              }),
          ],
        }),
      /* @__PURE__ */ jsxs23("div", {
        className: "space-y-5 stagger",
        children: [
          entity2.sections.map((s) =>
            /* @__PURE__ */ jsxs23(
              "section",
              {
                className: "card overflow-hidden",
                children: [
                  /* @__PURE__ */ jsx28("h3", {
                    className:
                      "border-b border-ink-100 bg-ink-50 px-4 py-2.5 font-display text-sm font-bold text-ink-800",
                    children: s.title,
                  }),
                  /* @__PURE__ */ jsx28("div", {
                    className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
                    children: s.fields
                      .filter((f) => !f.showIf || f.showIf(values))
                      .map((f) => {
                        const differs = overrides.includes(f.key);
                        const inherited =
                          f.inherit &&
                          order &&
                          !differs &&
                          values[f.key] !== "" &&
                          values[f.key] != null;
                        return /* @__PURE__ */ jsxs23(
                          "div",
                          {
                            "data-error": !!errors2[f.key],
                            className: `border-b border-r border-ink-100 p-3 transition-colors duration-150 focus-within:bg-brand-50/40 ${SPAN[f.span] || ""}`,
                            children: [
                              /* @__PURE__ */ jsx28("fieldset", {
                                disabled: lockInfo.locked.has(f.key),
                                className: `m-0 min-w-0 border-0 p-0 ${lockInfo.locked.has(f.key) ? "opacity-50" : ""}`,
                                title: lockInfo.locked.has(f.key)
                                  ? "Fill the empty field above first"
                                  : void 0,
                                children: /* @__PURE__ */ jsx28(FormField, {
                                  label: f.label,
                                  required: f.required && !f.readOnly,
                                  htmlFor: `f-${f.key}`,
                                  error: errors2[f.key],
                                  children: /* @__PURE__ */ jsx28(FieldInput, {
                                    field: { ...f, auto: inherited },
                                    value: values[f.key],
                                    values,
                                    error: errors2[f.key],
                                    disabled:
                                      !!f.readOnly &&
                                      !f.compute &&
                                      !!id &&
                                      f.key === entity2.autoNo?.field,
                                    onChange: (v) => setField(f, v),
                                  }),
                                }),
                              }),
                              isFillable(f, values) &&
                                canNa(f) &&
                                !lockInfo.locked.has(f.key) &&
                                isBlank(values[f.key]) &&
                                (isNa(values, f.key)
                                  ? /* @__PURE__ */ jsx28("button", {
                                      type: "button",
                                      className: "pill pill-neutral mt-1.5",
                                      title:
                                        "Marked as not applicable   click to undo",
                                      onClick: () => markNa(f.key, false),
                                      children: "N/A \u2715",
                                    })
                                  : /* @__PURE__ */ jsx28("button", {
                                      type: "button",
                                      className:
                                        "mt-1.5 text-[11px] font-semibold text-ink-400 hover:text-brand-700",
                                      onClick: () => markNa(f.key, true),
                                      children: "Mark as N/A",
                                    })),
                              inherited &&
                                /* @__PURE__ */ jsx28("span", {
                                  className: "pill pill-info mt-1.5",
                                  children: "from order",
                                }),
                              differs &&
                                /* @__PURE__ */ jsx28("span", {
                                  className: "pill pill-warning mt-1.5",
                                  title: `Order value: ${order[typeof f.inherit === "string" ? f.inherit : f.key]}`,
                                  children: "differs from order",
                                }),
                            ],
                          },
                          f.key,
                        );
                      }),
                  }),
                ],
              },
              s.title,
            ),
          ),
          entity2.grids.map((g) =>
            /* @__PURE__ */ jsx28(
              LineGrid,
              {
                grid: g,
                rows: values[g.key] || [],
                values,
                onChange: (rows) => setGrid(g, rows),
                error: errors2[g.key],
                locked: !lockInfo.allDone,
              },
              g.key,
            ),
          ),
        ],
      }),
      /* @__PURE__ */ jsxs23("div", {
        className:
          "sticky bottom-0 z-10 mt-5 flex justify-end gap-2 border-t border-ink-100 bg-white/95 px-1 py-3",
        children: [
          /* @__PURE__ */ jsxs23("button", {
            type: "button",
            className: "btn btn-outline",
            onClick: () => (onCancel ? onCancel() : navigate(-1)),
            children: [/* @__PURE__ */ jsx28(FiX5, {}), " Cancel"],
          }),
          /* @__PURE__ */ jsxs23("button", {
            type: "submit",
            className: "btn btn-primary",
            disabled: saving,
            children: [
              /* @__PURE__ */ jsx28(FiSave, {}),
              " ",
              saving
                ? "Saving\u2026"
                : id
                  ? "Save changes"
                  : `Create ${entity2.label}`,
            ],
          }),
        ],
      }),
    ],
  });
}
var SPAN, seedGridFromOrder, buildTna;
var init_EntityForm = __esm({
  "src/Components/Shared/EntityForm.jsx"() {
    init_define_import_meta_env();
    init_schema();
    init_repo();
    init_sync();
    init_schemaUtils();
    init_validators();
    init_completeness();
    init_format();
    init_useAuth();
    init_useToast();
    init_permissions();
    init_FieldInput();
    init_FormField();
    init_LineGrid();
    init_Loader();
    init_PageHeader();
    SPAN = { 1: "", 2: "lg:col-span-2", 3: "lg:col-span-3" };
    seedGridFromOrder = (entity2, values, order) => {
      const out = { ...values };
      (entity2.grids || []).forEach((g) => {
        if (
          !["lines", "items", "sizes"].includes(g.key) ||
          (out[g.key] || []).some((r) =>
            Object.entries(r).some(([k, x]) => k !== "_id" && k !== "_na" && x),
          )
        )
          return;
        if (!Array.isArray(order.lines) || !order.lines.length) return;
        out[g.key] = order.lines.map((l) => {
          const r = emptyRow(g);
          g.columns.forEach((c) => {
            const src = {
              description: l.item,
              item: l.item,
              garmentsQty: l.qty,
              shipDate: l.shipDate,
            }[c.key];
            const v = l[c.key] !== void 0 && l[c.key] !== "" ? l[c.key] : src;
            if (v !== void 0 && !c.compute) r[c.key] = v;
          });
          return r;
        });
      });
      return out;
    };
    buildTna = (order) => {
      const ship = order.factoryExDate || order.shipmentDate;
      if (!ship) return [];
      return TNA_TEMPLATE.map(([task, owner, offset]) => ({
        ...emptyRow({
          columns: [
            { key: "task" },
            { key: "owner" },
            { key: "plannedDate" },
            { key: "actualDate" },
            { key: "remarks" },
          ],
        }),
        task,
        owner,
        plannedDate: addDays(ship, -offset),
      }));
    };
  },
});

// src/Components/Shared/FieldInput.jsx
import { useRef as useRef4, useState as useState13 } from "react";
import {
  FiUpload,
  FiX as FiX6,
  FiPlus as FiPlus2,
  FiPaperclip as FiPaperclip2,
  FiImage,
} from "react-icons/fi";
import {
  Fragment as Fragment4,
  jsx as jsx29,
  jsxs as jsxs24,
} from "react/jsx-runtime";
function refLabel(entityKey, rec) {
  const e = getEntity(entityKey);
  if (!rec) return "";
  return (
    (e?.display ? e.display(rec) : rec.name || rec[e?.titleField] || rec.id) ||
    rec.id
  );
}
function RefSelect({
  field: field2,
  value,
  onChange,
  values,
  disabled,
  invalid,
}) {
  const refKey =
    typeof field2.refDynamic === "function"
      ? field2.refDynamic(values || {})
      : field2.ref;
  const { records } = useCollection(refKey);
  const [quick, setQuick] = useState13(false);
  const ent = getEntity(refKey);
  const list = records
    .filter((r) => (field2.refFilter ? field2.refFilter(r) : true))
    .map((r) => ({ id: r.id, label: refLabel(refKey, r) }))
    .sort((a, b) => a.label.localeCompare(b.label));
  return /* @__PURE__ */ jsxs24(Fragment4, {
    children: [
      /* @__PURE__ */ jsxs24("div", {
        className: "flex gap-1.5",
        children: [
          /* @__PURE__ */ jsxs24("select", {
            className: `input ${invalid ? "input-error" : ""}`,
            value: value || "",
            disabled,
            onChange: (e) => onChange(e.target.value),
            children: [
              /* @__PURE__ */ jsxs24("option", {
                value: "",
                children: [" Select ", ent?.label || "", " "],
              }),
              list.map((o) =>
                /* @__PURE__ */ jsx29(
                  "option",
                  { value: o.id, children: o.label },
                  o.id,
                ),
              ),
            ],
          }),
          field2.quick &&
            ent?.quick !== false &&
            !disabled &&
            /* @__PURE__ */ jsx29("button", {
              type: "button",
              className: "btn btn-primary btn-sm shrink-0 px-2.5",
              title: `Add new ${ent?.label}`,
              onClick: () => setQuick(true),
              children: /* @__PURE__ */ jsx29(FiPlus2, {}),
            }),
        ],
      }),
      quick &&
        /* @__PURE__ */ jsx29(Modal, {
          open: true,
          onClose: () => setQuick(false),
          title: `Quick add   ${ent?.label}`,
          size: "lg",
          children: /* @__PURE__ */ jsx29(EntityForm, {
            entityKey: refKey,
            embedded: true,
            onCancel: () => setQuick(false),
            onSaved: (rec) => {
              setQuick(false);
              onChange(rec.id);
            },
          }),
        }),
    ],
  });
}
function ImageField({ value, onChange, disabled }) {
  const ref = useRef4();
  const { push } = useToast();
  const pick = async (f) => {
    if (!f) return;
    if (!/^image\//.test(f.type))
      return push("Please choose an image file.", "warning");
    onChange(await imageToDataUrl(f));
  };
  return /* @__PURE__ */ jsxs24("div", {
    className: "flex items-center gap-3",
    children: [
      /* @__PURE__ */ jsx29("div", {
        className:
          "flex h-20 w-20 items-center justify-center overflow-hidden rounded-lg border border-dashed border-ink-200 bg-ink-50 text-ink-300",
        children: value
          ? /* @__PURE__ */ jsx29("img", {
              src: value,
              alt: "",
              className: "h-full w-full object-cover",
            })
          : /* @__PURE__ */ jsx29(FiImage, { size: 24 }),
      }),
      !disabled &&
        /* @__PURE__ */ jsxs24("div", {
          className: "flex flex-col gap-1.5",
          children: [
            /* @__PURE__ */ jsxs24("button", {
              type: "button",
              className: "btn btn-outline btn-sm",
              onClick: () => ref.current.click(),
              children: [
                /* @__PURE__ */ jsx29(FiUpload, {}),
                " ",
                value ? "Change" : "Upload",
              ],
            }),
            value &&
              /* @__PURE__ */ jsxs24("button", {
                type: "button",
                className: "btn btn-ghost btn-sm text-rose-600",
                onClick: () => onChange(""),
                children: [/* @__PURE__ */ jsx29(FiX6, {}), " Remove"],
              }),
            /* @__PURE__ */ jsx29("input", {
              ref,
              type: "file",
              accept: "image/*",
              className: "hidden",
              onChange: (e) => {
                pick(e.target.files?.[0]);
                e.target.value = "";
              },
            }),
          ],
        }),
    ],
  });
}
function FileField({ value, onChange, disabled }) {
  const ref = useRef4();
  const { push } = useToast();
  const pick = async (f) => {
    if (!f) return;
    const meta = { name: f.name, size: f.size, type: f.type };
    if (f.size <= MAX_FILE_BYTES) meta.data = await readFileAsDataUrl(f);
    else
      push(
        "File is large   only its name is stored in this demo build (the backend will store the real file).",
        "info",
      );
    onChange(meta);
  };
  return /* @__PURE__ */ jsxs24("div", {
    className: "flex items-center gap-2",
    children: [
      /* @__PURE__ */ jsx29(FiPaperclip2, {
        className: "shrink-0 text-ink-400",
      }),
      /* @__PURE__ */ jsx29("span", {
        className: "min-w-0 flex-1 truncate text-sm text-ink-700",
        children:
          value?.name ||
          /* @__PURE__ */ jsx29("span", {
            className: "text-ink-300",
            children: "No file chosen",
          }),
      }),
      !disabled &&
        /* @__PURE__ */ jsxs24(Fragment4, {
          children: [
            /* @__PURE__ */ jsxs24("button", {
              type: "button",
              className: "btn btn-outline btn-sm",
              onClick: () => ref.current.click(),
              children: [/* @__PURE__ */ jsx29(FiUpload, {}), " Choose"],
            }),
            value &&
              /* @__PURE__ */ jsx29("button", {
                type: "button",
                className: "btn-icon",
                onClick: () => onChange(""),
                "aria-label": "Remove file",
                children: /* @__PURE__ */ jsx29(FiX6, {}),
              }),
            /* @__PURE__ */ jsx29("input", {
              ref,
              type: "file",
              className: "hidden",
              onChange: (e) => {
                pick(e.target.files?.[0]);
                e.target.value = "";
              },
            }),
          ],
        }),
    ],
  });
}
function FieldInput({
  field: field2,
  value,
  onChange,
  values = {},
  error,
  disabled,
}) {
  const ro = disabled || field2.readOnly || !!field2.compute;
  const cls = `input ${error ? "input-error" : ""} ${field2.auto ? "input-auto" : ""}`;
  const id = `f-${field2.key}`;
  switch (field2.type) {
    case "textarea":
      return /* @__PURE__ */ jsx29("textarea", {
        id,
        rows: 3,
        className: cls,
        value: value ?? "",
        disabled: ro,
        placeholder: field2.placeholder,
        onChange: (e) => onChange(e.target.value),
      });
    case "select":
      return /* @__PURE__ */ jsxs24("select", {
        id,
        className: cls,
        value: value ?? "",
        disabled: ro,
        onChange: (e) => onChange(e.target.value),
        children: [
          /* @__PURE__ */ jsx29("option", { value: "", children: " Select " }),
          resolveOptions(field2.options, OPTIONS).map((o) =>
            /* @__PURE__ */ jsx29(
              "option",
              { value: o.value, children: o.label },
              o.value,
            ),
          ),
        ],
      });
    case "ref":
      return /* @__PURE__ */ jsx29(RefSelect, {
        field: field2,
        value,
        onChange,
        values,
        disabled: ro,
        invalid: !!error,
      });
    case "toggle":
      return /* @__PURE__ */ jsxs24("button", {
        id,
        type: "button",
        role: "switch",
        "aria-checked": !!value,
        disabled: ro,
        onClick: () => onChange(!value),
        className: "flex items-center gap-2.5 py-1.5",
        children: [
          /* @__PURE__ */ jsx29("span", {
            className: `relative h-6 w-11 rounded-full transition-colors duration-300 ${value ? "bg-brand-600" : "bg-ink-200"}`,
            children: /* @__PURE__ */ jsx29("span", {
              className: `absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all duration-300 ${value ? "left-[22px]" : "left-0.5"}`,
            }),
          }),
          /* @__PURE__ */ jsx29("span", {
            className: "text-sm text-ink-600",
            children: value ? "Yes" : "No",
          }),
        ],
      });
    case "image":
      return /* @__PURE__ */ jsx29(ImageField, {
        value,
        onChange,
        disabled: ro,
      });
    case "file":
      return /* @__PURE__ */ jsx29(FileField, {
        value,
        onChange,
        disabled: ro,
      });
    case "number":
    case "money":
    case "percent":
      return /* @__PURE__ */ jsxs24("div", {
        className: "relative",
        children: [
          field2.type === "money" &&
            /* @__PURE__ */ jsx29("span", {
              className:
                "pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-ink-400",
              children: "$",
            }),
          /* @__PURE__ */ jsx29("input", {
            id,
            type: "number",
            step: "any",
            inputMode: "decimal",
            className: `${cls} ${field2.type === "money" ? "pl-7" : ""} ${field2.type === "percent" ? "pr-8" : ""} ${field2.compute ? "bg-ink-50 font-semibold" : ""}`,
            value: value ?? "",
            disabled: ro,
            placeholder: field2.placeholder,
            onChange: (e) => onChange(e.target.value),
          }),
          field2.type === "percent" &&
            /* @__PURE__ */ jsx29("span", {
              className:
                "pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-ink-400",
              children: "%",
            }),
        ],
      });
    case "date":
      return /* @__PURE__ */ jsx29("input", {
        id,
        type: "date",
        className: cls,
        value: value ?? "",
        disabled: ro,
        onChange: (e) => onChange(e.target.value),
      });
    case "email":
      return /* @__PURE__ */ jsx29("input", {
        id,
        type: "email",
        autoComplete: "off",
        className: cls,
        value: value ?? "",
        disabled: ro,
        placeholder: field2.placeholder,
        onChange: (e) => onChange(e.target.value),
      });
    case "tel":
      return /* @__PURE__ */ jsx29("input", {
        id,
        type: "tel",
        className: cls,
        value: value ?? "",
        disabled: ro,
        placeholder: field2.placeholder,
        maxLength: 20,
        onChange: (e) => onChange(e.target.value),
      });
    case "password":
      return /* @__PURE__ */ jsx29("input", {
        id,
        type: "password",
        autoComplete: "new-password",
        className: cls,
        value: value ?? "",
        disabled: ro,
        placeholder: field2.placeholder,
        maxLength: 128,
        onChange: (e) => onChange(e.target.value),
      });
    default:
      return /* @__PURE__ */ jsx29("input", {
        id,
        type: "text",
        className: cls,
        value: value ?? "",
        disabled: ro,
        placeholder: field2.placeholder,
        maxLength: 300,
        onChange: (e) => onChange(e.target.value),
      });
  }
}
var init_FieldInput = __esm({
  "src/Components/Shared/FieldInput.jsx"() {
    init_define_import_meta_env();
    init_options();
    init_schema();
    init_useCollection();
    init_files();
    init_useToast();
    init_schemaUtils();
    init_Modal();
    init_EntityForm();
  },
});

// src/Components/Shared/SearchInput.jsx
import { FiSearch as FiSearch2 } from "react-icons/fi";
import { jsx as jsx30, jsxs as jsxs25 } from "react/jsx-runtime";
function SearchInput({
  value,
  onChange,
  placeholder = "Search\u2026",
  className = "",
}) {
  return /* @__PURE__ */ jsxs25("div", {
    className: `relative ${className}`,
    children: [
      /* @__PURE__ */ jsx30(FiSearch2, {
        className:
          "pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-300",
        size: 15,
      }),
      /* @__PURE__ */ jsx30("input", {
        className: "input pl-9",
        value,
        onChange: (e) => onChange(e.target.value),
        placeholder,
      }),
    ],
  });
}
var init_SearchInput = __esm({
  "src/Components/Shared/SearchInput.jsx"() {
    init_define_import_meta_env();
  },
});

// src/Components/Shared/Pagination.jsx
import {
  FiChevronLeft as FiChevronLeft2,
  FiChevronRight as FiChevronRight2,
} from "react-icons/fi";
import { jsx as jsx31, jsxs as jsxs26 } from "react/jsx-runtime";
function Pagination({ page, pages, onPage, total, perPage }) {
  if (pages <= 1)
    return /* @__PURE__ */ jsxs26("div", {
      className: "px-1 py-2 text-xs text-ink-400",
      children: [total, " record(s)"],
    });
  const nums = [];
  for (let i = 1; i <= pages; i++)
    if (i === 1 || i === pages || Math.abs(i - page) <= 1) nums.push(i);
    else if (nums[nums.length - 1] !== "\u2026") nums.push("\u2026");
  return /* @__PURE__ */ jsxs26("div", {
    className:
      "no-print flex flex-wrap items-center justify-between gap-2 px-1 py-3",
    children: [
      /* @__PURE__ */ jsxs26("span", {
        className: "text-xs text-ink-400",
        children: [
          "Showing ",
          (page - 1) * perPage + 1,
          "\u2013",
          Math.min(page * perPage, total),
          " of ",
          total,
        ],
      }),
      /* @__PURE__ */ jsxs26("div", {
        className: "flex items-center gap-1",
        children: [
          /* @__PURE__ */ jsx31("button", {
            className: "btn-icon",
            disabled: page === 1,
            onClick: () => onPage(page - 1),
            "aria-label": "Previous",
            children: /* @__PURE__ */ jsx31(FiChevronLeft2, {}),
          }),
          nums.map((n2, i) =>
            n2 === "\u2026"
              ? /* @__PURE__ */ jsx31(
                  "span",
                  { className: "px-1 text-ink-300", children: "\u2026" },
                  i,
                )
              : /* @__PURE__ */ jsx31(
                  "button",
                  {
                    onClick: () => onPage(n2),
                    className: `h-8 min-w-8 rounded-lg px-2 text-xs font-semibold transition-all duration-200 ${n2 === page ? "bg-brand-600 text-white" : "text-ink-600 hover:bg-ink-100"}`,
                    children: n2,
                  },
                  n2,
                ),
          ),
          /* @__PURE__ */ jsx31("button", {
            className: "btn-icon",
            disabled: page === pages,
            onClick: () => onPage(page + 1),
            "aria-label": "Next",
            children: /* @__PURE__ */ jsx31(FiChevronRight2, {}),
          }),
        ],
      }),
    ],
  });
}
var init_Pagination = __esm({
  "src/Components/Shared/Pagination.jsx"() {
    init_define_import_meta_env();
  },
});

// src/Components/Shared/EmptyState.jsx
import { jsx as jsx32, jsxs as jsxs27 } from "react/jsx-runtime";
function EmptyState({
  icon = "FiInbox",
  title = "Nothing here yet",
  text,
  action,
}) {
  return /* @__PURE__ */ jsxs27("div", {
    className:
      "flex animate-fade-in flex-col items-center gap-2 px-4 py-14 text-center",
    children: [
      /* @__PURE__ */ jsx32("div", {
        className:
          "flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600",
        children: /* @__PURE__ */ jsx32(Icon, { name: icon, size: 26 }),
      }),
      /* @__PURE__ */ jsx32("p", {
        className: "font-display text-base font-bold text-ink-800",
        children: title,
      }),
      text &&
        /* @__PURE__ */ jsx32("p", {
          className: "max-w-sm text-sm text-ink-500",
          children: text,
        }),
      action,
    ],
  });
}
var init_EmptyState = __esm({
  "src/Components/Shared/EmptyState.jsx"() {
    init_define_import_meta_env();
    init_Icon();
  },
});

// src/Components/Shared/ConfirmDialog.jsx
import {
  Fragment as Fragment5,
  jsx as jsx33,
  jsxs as jsxs28,
} from "react/jsx-runtime";
function ConfirmDialog({
  open,
  title = "Please confirm",
  message,
  confirmLabel = "Confirm",
  tone = "danger",
  onConfirm,
  onCancel,
}) {
  return /* @__PURE__ */ jsx33(Modal, {
    open,
    onClose: onCancel,
    title,
    size: "sm",
    footer: /* @__PURE__ */ jsxs28(Fragment5, {
      children: [
        /* @__PURE__ */ jsx33("button", {
          className: "btn btn-outline",
          onClick: onCancel,
          children: "Cancel",
        }),
        /* @__PURE__ */ jsx33("button", {
          className: `btn ${tone === "danger" ? "btn-danger" : "btn-primary"}`,
          onClick: onConfirm,
          children: confirmLabel,
        }),
      ],
    }),
    children: /* @__PURE__ */ jsx33("p", {
      className: "text-sm text-ink-600",
      children: message,
    }),
  });
}
var init_ConfirmDialog = __esm({
  "src/Components/Shared/ConfirmDialog.jsx"() {
    init_define_import_meta_env();
    init_Modal();
  },
});

// src/Components/Shared/EntityList.jsx
import { useMemo as useMemo9, useState as useState14 } from "react";
import {
  Link as Link10,
  useNavigate as useNavigate8,
  useParams as useParams5,
} from "react-router-dom";
import {
  FiPlus as FiPlus3,
  FiEye as FiEye2,
  FiEdit2,
  FiTrash2 as FiTrash22,
  FiPrinter as FiPrinter2,
  FiDownload,
  FiChevronUp,
  FiChevronDown as FiChevronDown4,
} from "react-icons/fi";
import {
  Fragment as Fragment6,
  jsx as jsx34,
  jsxs as jsxs29,
} from "react/jsx-runtime";
function EntityList({
  entityKey,
  basePath,
  fixedFilter,
  embedded = false,
  title,
}) {
  const params = useParams5();
  const navigate = useNavigate8();
  const { user } = useAuth();
  const { push } = useToast();
  const entity2 = getEntity(entityKey);
  const base = basePath || `/app/${params.module}/${entity2.slug}`;
  const { records, loading } = useCollection(entityKey);
  const fields = useMemo9(() => allFields(entity2), [entity2]);
  const cols = useMemo9(
    () =>
      entity2.listColumns.map(
        (k) =>
          fields.find((f) => f.key === k) || { key: k, label: k, type: "text" },
      ),
    [entity2, fields],
  );
  const refKeys = useMemo9(
    () =>
      Array.from(
        /* @__PURE__ */ new Set([
          ...fields
            .filter(
              (f) =>
                f.type === "ref" &&
                (entity2.listColumns.includes(f.key) ||
                  entity2.filters.includes(f.key)),
            )
            .flatMap((f) => (f.refDynamic ? ["buyers", "suppliers"] : [f.ref])),
        ]),
      ),
    [fields, entity2],
  );
  const { data: look } = useCollections(refKeys);
  const lookup = (k) => look[k] || [];
  const [q, setQ] = useState14("");
  const [page, setPage] = useState14(1);
  const [per, setPer] = useState14(10);
  const [from, setFrom] = useState14("");
  const [to, setTo] = useState14("");
  const [filters, setFilters] = useState14({});
  const [sort, setSort] = useState14({ key: null, dir: "asc" });
  const [del, setDel] = useState14(null);
  const text = (r) =>
    [
      ...entity2.searchFields.map((k) => r[k]),
      ...cols.map((c) => formatValue(c, r[c.key], r, lookup)),
    ]
      .join(" ")
      .toLowerCase();
  const rows = useMemo9(() => {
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
    const df = entity2.dateField;
    if (df && from) out = out.filter((r) => (r[df] || "") >= from);
    if (df && to) out = out.filter((r) => (r[df] || "") <= to);
    if (sort.key)
      out = [...out].sort((a, b) => {
        const A2 = formatValue(
          fields.find((f) => f.key === sort.key) || {},
          a[sort.key],
          a,
          lookup,
        );
        const B2 = formatValue(
          fields.find((f) => f.key === sort.key) || {},
          b[sort.key],
          b,
          lookup,
        );
        const n2 = Number(a[sort.key]) - Number(b[sort.key]);
        const c =
          Number.isFinite(n2) && a[sort.key] !== ""
            ? n2
            : String(A2).localeCompare(String(B2));
        return sort.dir === "asc" ? c : -c;
      });
    else
      out = [...out].sort((a, b) =>
        (b.createdAt || "").localeCompare(a.createdAt || ""),
      );
    return out;
  }, [records, q, filters, from, to, sort, look, fixedFilter]);
  const pages = Math.max(1, Math.ceil(rows.length / per));
  const cur = Math.min(page, pages);
  const slice = rows.slice((cur - 1) * per, cur * per);
  const filterDefs = entity2.filters
    .map((k) => fields.find((f) => f.key === k))
    .filter(Boolean);
  const exportRows = () => ({
    headers: cols.map((c) => c.label),
    rows: rows.map((r) => cols.map((c) => formatValue(c, r[c.key], r, lookup))),
  });
  const doDelete = async () => {
    try {
      await repo.remove(entityKey, del.id, user);
      push(`${entity2.label} deleted.`, "success");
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
    return /* @__PURE__ */ jsxs29("p", {
      className: "card p-6 text-sm text-rose-600",
      children: ["You do not have permission to view ", entity2.plural, "."],
    });
  return /* @__PURE__ */ jsxs29("div", {
    className: embedded ? "" : "page-enter",
    children: [
      !embedded &&
        /* @__PURE__ */ jsx34(PageHeader, {
          icon: entity2.icon,
          title: title || entity2.plural,
          subtitle: `${rows.length} record(s)`,
          actions: /* @__PURE__ */ jsxs29(Fragment6, {
            children: [
              /* @__PURE__ */ jsxs29("button", {
                className: "btn btn-outline",
                onClick: () => {
                  const { headers, rows: rr } = exportRows();
                  exportCsv(entity2.slug, headers, rr);
                },
                children: [/* @__PURE__ */ jsx34(FiDownload, {}), " CSV"],
              }),
              /* @__PURE__ */ jsxs29("button", {
                className: "btn btn-outline",
                onClick: () => {
                  const { headers, rows: rr } = exportRows();
                  exportXlsx(entity2.slug, headers, rr, entity2.plural);
                },
                children: [/* @__PURE__ */ jsx34(FiDownload, {}), " Excel"],
              }),
              /* @__PURE__ */ jsxs29("button", {
                className: "btn btn-outline",
                onClick: () => window.print(),
                children: [
                  /* @__PURE__ */ jsx34(FiPrinter2, {}),
                  " Print list",
                ],
              }),
              canC &&
                /* @__PURE__ */ jsxs29(Link10, {
                  to: `${base}/new`,
                  className: "btn btn-primary",
                  children: [
                    /* @__PURE__ */ jsx34(FiPlus3, {}),
                    " New ",
                    entity2.label,
                  ],
                }),
            ],
          }),
        }),
      /* @__PURE__ */ jsxs29("div", {
        className: "card",
        children: [
          /* @__PURE__ */ jsxs29("div", {
            className:
              "no-print flex flex-wrap items-end gap-3 border-b border-ink-100 p-4",
            children: [
              /* @__PURE__ */ jsx34(SearchInput, {
                className: "w-full sm:w-64",
                value: q,
                onChange: (v) => {
                  setQ(v);
                  setPage(1);
                },
              }),
              filterDefs.map((f) => {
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
                return /* @__PURE__ */ jsxs29(
                  "label",
                  {
                    className: "flex flex-col gap-1",
                    children: [
                      /* @__PURE__ */ jsx34("span", {
                        className: "label !mb-0",
                        children: f.label,
                      }),
                      /* @__PURE__ */ jsxs29("select", {
                        className: "input w-40 py-1.5",
                        value: filters[f.key] || "",
                        onChange: (e) => {
                          setFilters((s) => ({
                            ...s,
                            [f.key]: e.target.value,
                          }));
                          setPage(1);
                        },
                        children: [
                          /* @__PURE__ */ jsx34("option", {
                            value: "",
                            children: "All",
                          }),
                          opts.map((o) =>
                            /* @__PURE__ */ jsx34(
                              "option",
                              { value: o.value, children: o.label },
                              o.value,
                            ),
                          ),
                        ],
                      }),
                    ],
                  },
                  f.key,
                );
              }),
              entity2.dateField &&
                /* @__PURE__ */ jsxs29(Fragment6, {
                  children: [
                    /* @__PURE__ */ jsxs29("label", {
                      className: "flex flex-col gap-1",
                      children: [
                        /* @__PURE__ */ jsx34("span", {
                          className: "label !mb-0",
                          children: "From",
                        }),
                        /* @__PURE__ */ jsx34("input", {
                          type: "date",
                          className: "input py-1.5",
                          value: from,
                          onChange: (e) => {
                            setFrom(e.target.value);
                            setPage(1);
                          },
                        }),
                      ],
                    }),
                    /* @__PURE__ */ jsxs29("label", {
                      className: "flex flex-col gap-1",
                      children: [
                        /* @__PURE__ */ jsx34("span", {
                          className: "label !mb-0",
                          children: "To",
                        }),
                        /* @__PURE__ */ jsx34("input", {
                          type: "date",
                          className: "input py-1.5",
                          value: to,
                          onChange: (e) => {
                            setTo(e.target.value);
                            setPage(1);
                          },
                        }),
                      ],
                    }),
                  ],
                }),
              /* @__PURE__ */ jsxs29("label", {
                className: "ml-auto flex flex-col gap-1",
                children: [
                  /* @__PURE__ */ jsx34("span", {
                    className: "label !mb-0",
                    children: "Per page",
                  }),
                  /* @__PURE__ */ jsx34("select", {
                    className: "input w-24 py-1.5",
                    value: per,
                    onChange: (e) => {
                      setPer(Number(e.target.value));
                      setPage(1);
                    },
                    children: [10, 25, 50, 100].map((n2) =>
                      /* @__PURE__ */ jsx34("option", { children: n2 }, n2),
                    ),
                  }),
                ],
              }),
              (q || from || to || Object.values(filters).some(Boolean)) &&
                /* @__PURE__ */ jsx34("button", {
                  className: "btn btn-ghost btn-sm",
                  onClick: () => {
                    setQ("");
                    setFrom("");
                    setTo("");
                    setFilters({});
                  },
                  children: "Clear",
                }),
            ],
          }),
          loading
            ? /* @__PURE__ */ jsx34(Loader, {})
            : rows.length === 0
              ? /* @__PURE__ */ jsx34(EmptyState, {
                  icon: entity2.icon,
                  title: `No ${entity2.plural.toLowerCase()} found`,
                  text: "Adjust the filters, or create the first record.",
                  action:
                    canC &&
                    /* @__PURE__ */ jsxs29(Link10, {
                      to: `${base}/new`,
                      className: "btn btn-primary",
                      children: [
                        /* @__PURE__ */ jsx34(FiPlus3, {}),
                        " New ",
                        entity2.label,
                      ],
                    }),
                })
              : /* @__PURE__ */ jsx34("div", {
                  className: "table-scroll",
                  children: /* @__PURE__ */ jsxs29("table", {
                    className: "w-full min-w-max border-collapse",
                    children: [
                      /* @__PURE__ */ jsx34("thead", {
                        children: /* @__PURE__ */ jsxs29("tr", {
                          children: [
                            /* @__PURE__ */ jsx34("th", {
                              className: "th w-12",
                              children: "SL",
                            }),
                            cols.map((c) =>
                              /* @__PURE__ */ jsx34(
                                "th",
                                {
                                  className:
                                    "th cursor-pointer select-none transition-colors hover:text-brand-700",
                                  onClick: () =>
                                    setSort((s) => ({
                                      key: c.key,
                                      dir:
                                        s.key === c.key && s.dir === "asc"
                                          ? "desc"
                                          : "asc",
                                    })),
                                  children: /* @__PURE__ */ jsxs29("span", {
                                    className: "inline-flex items-center gap-1",
                                    children: [
                                      c.label,
                                      sort.key === c.key &&
                                        (sort.dir === "asc"
                                          ? /* @__PURE__ */ jsx34(FiChevronUp, {
                                              size: 12,
                                            })
                                          : /* @__PURE__ */ jsx34(
                                              FiChevronDown4,
                                              { size: 12 },
                                            )),
                                    ],
                                  }),
                                },
                                c.key,
                              ),
                            ),
                            /* @__PURE__ */ jsx34("th", {
                              className: "th no-print w-28 text-right",
                              children: "Action",
                            }),
                          ],
                        }),
                      }),
                      /* @__PURE__ */ jsx34("tbody", {
                        children: slice.map((r, i) =>
                          /* @__PURE__ */ jsxs29(
                            "tr",
                            {
                              className:
                                "row-hover animate-fade-in cursor-pointer",
                              onClick: () => navigate(`${base}/${r.id}`),
                              children: [
                                /* @__PURE__ */ jsx34("td", {
                                  className: "td text-xs text-ink-400",
                                  children: (cur - 1) * per + i + 1,
                                }),
                                cols.map((c, ci) =>
                                  /* @__PURE__ */ jsx34(
                                    "td",
                                    {
                                      className: `td ${ci === 0 ? "font-semibold text-brand-700" : ""}`,
                                      children: /* @__PURE__ */ jsx34(
                                        CellValue,
                                        {
                                          field: c,
                                          value: r[c.key],
                                          rec: r,
                                          lookup,
                                          statusKey: entity2.statusField,
                                        },
                                      ),
                                    },
                                    c.key,
                                  ),
                                ),
                                /* @__PURE__ */ jsxs29("td", {
                                  className: "td no-print text-right",
                                  onClick: (e) => e.stopPropagation(),
                                  children: [
                                    /* @__PURE__ */ jsx34(Link10, {
                                      className: "btn-icon",
                                      to: `${base}/${r.id}`,
                                      title: "View",
                                      children: /* @__PURE__ */ jsx34(FiEye2, {
                                        size: 15,
                                      }),
                                    }),
                                    canE &&
                                      /* @__PURE__ */ jsx34(Link10, {
                                        className: "btn-icon",
                                        to: `${base}/${r.id}/edit`,
                                        title: "Edit",
                                        children: /* @__PURE__ */ jsx34(
                                          FiEdit2,
                                          { size: 15 },
                                        ),
                                      }),
                                    canP &&
                                      /* @__PURE__ */ jsx34(Link10, {
                                        className: "btn-icon",
                                        to: `/print/${entity2.slug}/${r.id}`,
                                        title: "Print",
                                        children: /* @__PURE__ */ jsx34(
                                          FiPrinter2,
                                          { size: 15 },
                                        ),
                                      }),
                                    canD &&
                                      /* @__PURE__ */ jsx34("button", {
                                        className:
                                          "btn-icon hover:text-rose-600",
                                        title: "Delete",
                                        onClick: () => setDel(r),
                                        children: /* @__PURE__ */ jsx34(
                                          FiTrash22,
                                          { size: 15 },
                                        ),
                                      }),
                                  ],
                                }),
                              ],
                            },
                            r.id,
                          ),
                        ),
                      }),
                    ],
                  }),
                }),
          /* @__PURE__ */ jsx34("div", {
            className: "px-4",
            children: /* @__PURE__ */ jsx34(Pagination, {
              page: cur,
              pages,
              total: rows.length,
              perPage: per,
              onPage: setPage,
            }),
          }),
        ],
      }),
      /* @__PURE__ */ jsx34(ConfirmDialog, {
        open: !!del,
        title: `Delete ${entity2.label}?`,
        message: `\u201C${del ? (entity2.display ? entity2.display(del) : del.id) : ""}\u201D will be removed permanently. This is logged in the activity log.`,
        confirmLabel: "Delete",
        onConfirm: doDelete,
        onCancel: () => setDel(null),
      }),
      /* @__PURE__ */ jsxs29("p", {
        className: "print-only mt-3 text-[10px] text-ink-500",
        children: [
          entity2.plural,
          " \xB7 ",
          rows.length,
          " record(s) \xB7 filtered",
          " ",
          fmtDate(/* @__PURE__ */ new Date().toISOString()),
        ],
      }),
    ],
  });
}
var init_EntityList = __esm({
  "src/Components/Shared/EntityList.jsx"() {
    init_define_import_meta_env();
    init_schema();
    init_options();
    init_useCollection();
    init_useAuth();
    init_useToast();
    init_permissions();
    init_repo();
    init_exporters();
    init_schemaUtils();
    init_format();
    init_FieldInput();
    init_valueRenderer();
    init_PageHeader();
    init_SearchInput();
    init_Pagination();
    init_Loader();
    init_EmptyState();
    init_ConfirmDialog();
  },
});

// src/Components/Shared/ChangeLog.jsx
import { useEffect as useEffect14, useState as useState15 } from "react";
import { jsx as jsx35, jsxs as jsxs30 } from "react/jsx-runtime";
function ChangeLog({ entityKey, recordId }) {
  const [logs, setLogs] = useState15([]);
  useEffect14(() => {
    const load2 = async () => {
      await dataStore.load("activityLogs", "activityLogs.json");
      setLogs(
        readLogs().filter(
          (l) => l.entity === entityKey && l.recordId === recordId,
        ),
      );
    };
    load2();
    return bus.on("data", load2);
  }, [entityKey, recordId]);
  if (!logs.length)
    return /* @__PURE__ */ jsx35(EmptyState, {
      icon: "FiClock",
      title: "No history yet",
      text: "Every creation, correction and synchronisation of this record is listed here.",
    });
  return /* @__PURE__ */ jsx35("ol", {
    className: "relative ml-3 space-y-4 border-l-2 border-ink-100 py-2 pl-5",
    children: logs.map((l) =>
      /* @__PURE__ */ jsxs30(
        "li",
        {
          className: "relative animate-fade-up",
          children: [
            /* @__PURE__ */ jsx35("span", {
              className:
                "absolute -left-[27px] top-1 h-3 w-3 rounded-full border-2 border-white bg-brand-600",
            }),
            /* @__PURE__ */ jsxs30("p", {
              className: "text-sm text-ink-800",
              children: [
                /* @__PURE__ */ jsx35("b", { children: l.userName }),
                " ",
                l.action,
                " this record",
                " ",
                /* @__PURE__ */ jsxs30("span", {
                  className: "text-xs text-ink-400",
                  children: ["\xB7 ", fmtDateTime(l.at)],
                }),
              ],
            }),
            l.note &&
              /* @__PURE__ */ jsx35("p", {
                className: "text-xs text-ink-500",
                children: l.note,
              }),
            l.changes?.length > 0 &&
              /* @__PURE__ */ jsxs30("table", {
                className: "mt-2 w-full max-w-2xl border-collapse text-xs",
                children: [
                  /* @__PURE__ */ jsx35("thead", {
                    children: /* @__PURE__ */ jsxs30("tr", {
                      children: [
                        /* @__PURE__ */ jsx35("th", {
                          className: "th",
                          children: "Field",
                        }),
                        /* @__PURE__ */ jsx35("th", {
                          className: "th",
                          children: "Was",
                        }),
                        /* @__PURE__ */ jsx35("th", {
                          className: "th",
                          children: "Now",
                        }),
                      ],
                    }),
                  }),
                  /* @__PURE__ */ jsx35("tbody", {
                    children: l.changes.map((c, i) =>
                      /* @__PURE__ */ jsxs30(
                        "tr",
                        {
                          children: [
                            /* @__PURE__ */ jsx35("td", {
                              className: "td font-semibold",
                              children: c.label,
                            }),
                            /* @__PURE__ */ jsx35("td", {
                              className:
                                "td text-rose-700 line-through decoration-rose-300",
                              children: c.from,
                            }),
                            /* @__PURE__ */ jsx35("td", {
                              className: "td font-semibold text-brand-700",
                              children: c.to,
                            }),
                          ],
                        },
                        i,
                      ),
                    ),
                  }),
                ],
              }),
          ],
        },
        l.id,
      ),
    ),
  });
}
var init_ChangeLog = __esm({
  "src/Components/Shared/ChangeLog.jsx"() {
    init_define_import_meta_env();
    init_dataStore();
    init_activityLog();
    init_format();
    init_bus();
    init_EmptyState();
  },
});

// src/Components/Shared/Tabs.jsx
import { jsx as jsx36, jsxs as jsxs31 } from "react/jsx-runtime";
function Tabs({ tabs, active, onChange }) {
  return /* @__PURE__ */ jsx36("div", {
    className: "no-print flex gap-1 overflow-x-auto border-b border-ink-100",
    children: tabs.map((t) =>
      /* @__PURE__ */ jsxs31(
        "button",
        {
          type: "button",
          onClick: () => onChange(t.key),
          className: `relative whitespace-nowrap px-4 py-2.5 text-sm font-semibold transition-colors duration-200 ${active === t.key ? "text-brand-700" : "text-ink-500 hover:text-ink-800"}`,
          children: [
            t.label,
            t.count !== void 0 &&
              /* @__PURE__ */ jsx36("span", {
                className:
                  "ml-1.5 rounded-full bg-ink-100 px-1.5 text-[10px] text-ink-600",
                children: t.count,
              }),
            /* @__PURE__ */ jsx36("span", {
              className: `absolute inset-x-2 -bottom-px h-0.5 origin-left rounded bg-accent-500 transition-transform duration-300 ${active === t.key ? "scale-x-100" : "scale-x-0"}`,
            }),
          ],
        },
        t.key,
      ),
    ),
  });
}
var init_Tabs = __esm({
  "src/Components/Shared/Tabs.jsx"() {
    init_define_import_meta_env();
  },
});

// src/Components/Shared/EntityDetail.jsx
import { useMemo as useMemo10, useState as useState16 } from "react";
import {
  Link as Link11,
  useNavigate as useNavigate9,
  useParams as useParams6,
} from "react-router-dom";
import {
  FiEdit2 as FiEdit22,
  FiPrinter as FiPrinter3,
  FiTrash2 as FiTrash23,
  FiCopy as FiCopy2,
  FiArrowLeft as FiArrowLeft4,
  FiGitBranch,
  FiLink as FiLink2,
  FiChevronDown as FiChevronDown5,
} from "react-icons/fi";
import {
  Fragment as Fragment7,
  jsx as jsx37,
  jsxs as jsxs32,
} from "react/jsx-runtime";
function EntityDetail({ entityKey, basePath }) {
  const params = useParams6();
  const navigate = useNavigate9();
  const { user } = useAuth();
  const { push } = useToast();
  const company = useCompany();
  const entity2 = getEntity(entityKey);
  const id = params.id;
  const base = basePath || `/app/${params.module}/${entity2.slug}`;
  const { byId, loading } = useCollection(entityKey);
  const refKeys = useMemo10(
    () =>
      Array.from(
        /* @__PURE__ */ new Set([
          ...allFields(entity2)
            .filter((f) => f.type === "ref")
            .flatMap((f) => (f.refDynamic ? ["buyers", "suppliers"] : [f.ref])),
          ...(entity2.grids || []).flatMap((g) =>
            g.columns.filter((c) => c.type === "ref").map((c) => c.ref),
          ),
          "orders",
          "buyers",
          "employees",
          "designations",
        ]),
      ),
    [entity2],
  );
  const { data: look } = useCollections(refKeys);
  const [tab, setTab] = useState16("doc");
  const [del, setDel] = useState16(false);
  const [menu, setMenu] = useState16(false);
  const rec = byId[id];
  if (loading) return /* @__PURE__ */ jsx37(Loader, {});
  if (!rec)
    return /* @__PURE__ */ jsxs32("div", {
      className: "card p-8 text-center text-sm text-ink-500",
      children: [
        "This record no longer exists.",
        " ",
        /* @__PURE__ */ jsx37("button", {
          className: "btn btn-outline btn-sm ml-2",
          onClick: () => navigate(base),
          children: "Back to list",
        }),
      ],
    });
  if (!can(user?.role, entityKey, "view"))
    return /* @__PURE__ */ jsx37("p", {
      className: "card p-6 text-sm text-rose-600",
      children: "You do not have permission to view this record.",
    });
  const lookup = (k) => look[k] || [];
  const blocks = buildBlocks(entity2, rec, { lookup, company }, "");
  const order = lookup("orders").find((o) => o.id === rec.orderId);
  const overrides = order ? overridesFromOrder(entity2, rec, order) : [];
  const statusField =
    entity2.statusField &&
    allFields(entity2).find((f) => f.key === entity2.statusField);
  const statusOpts =
    statusField?.type === "select"
      ? resolveOptions(statusField.options, OPTIONS)
      : [];
  const title = entity2.display ? entity2.display(rec) : rec.name || rec.id;
  const canE = can(user?.role, entityKey, "edit");
  const canD = can(user?.role, entityKey, "delete");
  const canP = can(user?.role, entityKey, "print");
  const canC = can(user?.role, entityKey, "create");
  const setStatus = async (v) => {
    try {
      const r = await repo.update(
        entityKey,
        id,
        { [entity2.statusField]: v },
        user,
      );
      push(
        r.changes.length
          ? `${statusField.label} set to \u201C${v}\u201D.`
          : "No change.",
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
    if (entity2.autoNo) copy[entity2.autoNo.field] = "";
    if (entity2.statusField && statusOpts[0])
      copy[entity2.statusField] = statusOpts[0].value;
    const saved = await repo.create(entityKey, copy, user);
    push(`${entity2.label} duplicated.`, "success");
    navigate(`${base}/${saved.id}`);
  };
  const remove = async () => {
    await repo.remove(entityKey, id, user);
    push(`${entity2.label} deleted.`, "success");
    navigate(base);
  };
  return /* @__PURE__ */ jsxs32("div", {
    className: "page-enter",
    children: [
      /* @__PURE__ */ jsx37(PageHeader, {
        icon: entity2.icon,
        title,
        subtitle: `${entity2.label} \xB7 created ${fmtDateTime(rec.createdAt)}${rec.createdByName ? " by " + rec.createdByName : ""}${rec.updatedByName ? ` \xB7 last edited by ${rec.updatedByName}` : ""}`,
        actions: /* @__PURE__ */ jsxs32(Fragment7, {
          children: [
            /* @__PURE__ */ jsxs32("button", {
              className: "btn btn-outline",
              onClick: () => navigate(base),
              children: [/* @__PURE__ */ jsx37(FiArrowLeft4, {}), " List"],
            }),
            entity2.hub &&
              /* @__PURE__ */ jsxs32(Link11, {
                to: `/app/${params.module}/order-centre/${id}`,
                className: "btn btn-accent",
                children: [
                  /* @__PURE__ */ jsx37(FiGitBranch, {}),
                  " All documents",
                ],
              }),
            canE &&
              /* @__PURE__ */ jsxs32(Link11, {
                to: `${base}/${id}/edit`,
                className: "btn btn-primary",
                children: [/* @__PURE__ */ jsx37(FiEdit22, {}), " Edit"],
              }),
            canP &&
              (entity2.printVariants
                ? /* @__PURE__ */ jsxs32("div", {
                    className: "relative",
                    children: [
                      /* @__PURE__ */ jsxs32("button", {
                        className: "btn btn-navy",
                        onClick: () => setMenu((m) => !m),
                        children: [
                          /* @__PURE__ */ jsx37(FiPrinter3, {}),
                          " Print ",
                          /* @__PURE__ */ jsx37(FiChevronDown5, {}),
                        ],
                      }),
                      menu &&
                        /* @__PURE__ */ jsxs32("div", {
                          className:
                            "absolute right-0 z-20 mt-1 w-52 animate-scale-in rounded-xl border border-ink-100 bg-white p-1",
                          onMouseLeave: () => setMenu(false),
                          children: [
                            /* @__PURE__ */ jsxs32(Link11, {
                              to: `/print/${entity2.slug}/${id}`,
                              className:
                                "block rounded-lg px-3 py-2 text-sm hover:bg-ink-50",
                              children: [entity2.label, " (standard)"],
                            }),
                            entity2.printVariants.map((v) =>
                              /* @__PURE__ */ jsx37(
                                Link11,
                                {
                                  to: `/print/${entity2.slug}/${id}?variant=${v.key}`,
                                  className:
                                    "block rounded-lg px-3 py-2 text-sm hover:bg-ink-50",
                                  children: v.label,
                                },
                                v.key,
                              ),
                            ),
                          ],
                        }),
                    ],
                  })
                : /* @__PURE__ */ jsxs32(Link11, {
                    to: `/print/${entity2.slug}/${id}`,
                    className: "btn btn-navy",
                    children: [/* @__PURE__ */ jsx37(FiPrinter3, {}), " Print"],
                  })),
            canC &&
              /* @__PURE__ */ jsxs32("button", {
                className: "btn btn-outline",
                onClick: duplicate,
                children: [/* @__PURE__ */ jsx37(FiCopy2, {}), " Duplicate"],
              }),
            canD &&
              /* @__PURE__ */ jsxs32("button", {
                className:
                  "btn btn-outline text-rose-600 hover:border-rose-400",
                onClick: () => setDel(true),
                children: [/* @__PURE__ */ jsx37(FiTrash23, {}), " Delete"],
              }),
          ],
        }),
      }),
      /* @__PURE__ */ jsxs32("div", {
        className: "mb-4 flex flex-wrap items-center gap-3",
        children: [
          statusField &&
            /* @__PURE__ */ jsxs32("div", {
              className:
                "flex items-center gap-2 rounded-xl border border-ink-100 bg-white px-3 py-2",
              children: [
                /* @__PURE__ */ jsx37("span", {
                  className: "label !mb-0",
                  children: statusField.label,
                }),
                /* @__PURE__ */ jsx37(Badge, {
                  value: rec[entity2.statusField],
                }),
                canE &&
                  statusOpts.length > 0 &&
                  /* @__PURE__ */ jsx37("select", {
                    className: "input w-40 py-1",
                    value: rec[entity2.statusField] || "",
                    onChange: (e) => setStatus(e.target.value),
                    children: statusOpts.map((o) =>
                      /* @__PURE__ */ jsx37(
                        "option",
                        { value: o.value, children: o.label },
                        o.value,
                      ),
                    ),
                  }),
              ],
            }),
          order &&
            /* @__PURE__ */ jsxs32(Link11, {
              to: `/go/orders/${order.id}`,
              className:
                "flex items-center gap-2 rounded-xl border border-teal-200 bg-teal-50 px-3 py-2 text-sm font-semibold text-teal-800 transition-colors hover:bg-teal-100",
              children: [
                /* @__PURE__ */ jsx37(FiLink2, {}),
                " ",
                refLabel("orders", order),
              ],
            }),
          overrides.length > 0 &&
            /* @__PURE__ */ jsxs32("span", {
              className: "pill pill-warning",
              children: [overrides.length, " field(s) differ from the order"],
            }),
        ],
      }),
      /* @__PURE__ */ jsx37(Tabs, {
        active: tab,
        onChange: setTab,
        tabs: [
          { key: "doc", label: "Document view" },
          { key: "log", label: "Change log" },
        ],
      }),
      /* @__PURE__ */ jsx37("div", {
        className: "card mt-4 p-5",
        children:
          tab === "doc"
            ? /* @__PURE__ */ jsx37("div", {
                className: "animate-fade-in",
                children: /* @__PURE__ */ jsx37(PrintBlocks, { blocks }),
              })
            : /* @__PURE__ */ jsx37(ChangeLog, { entityKey, recordId: id }),
      }),
      /* @__PURE__ */ jsx37(ConfirmDialog, {
        open: del,
        title: `Delete ${entity2.label}?`,
        message:
          "This record will be removed permanently and the deletion is logged.",
        confirmLabel: "Delete",
        onConfirm: remove,
        onCancel: () => setDel(false),
      }),
    ],
  });
}
var init_EntityDetail = __esm({
  "src/Components/Shared/EntityDetail.jsx"() {
    init_define_import_meta_env();
    init_schema();
    init_options();
    init_useCollection();
    init_useCompany();
    init_useAuth();
    init_useToast();
    init_permissions();
    init_repo();
    init_schemaUtils();
    init_format();
    init_sync();
    init_printBuilders();
    init_PrintDocument();
    init_FieldInput();
    init_ChangeLog();
    init_ConfirmDialog();
    init_Badge();
    init_Loader();
    init_Tabs();
    init_PageHeader();
  },
});

// src/Components/Shared/StatCard.jsx
import {
  useEffect as useEffect15,
  useRef as useRef5,
  useState as useState17,
} from "react";
import { jsx as jsx38, jsxs as jsxs33 } from "react/jsx-runtime";
function useCountUp(target2, ms = 800) {
  const [v, setV] = useState17(0);
  const raf = useRef5();
  useEffect15(() => {
    const t0 = performance.now();
    const to = Number(target2) || 0;
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / ms);
      setV(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [target2, ms]);
  return v;
}
function StatCard({
  label: label2,
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  icon = "FiActivity",
  tone = "brand",
  hint,
}) {
  const v = useCountUp(value);
  return /* @__PURE__ */ jsxs33("div", {
    className: "card card-hover flex items-center gap-3 p-4",
    children: [
      /* @__PURE__ */ jsx38("div", {
        className: `flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${TONES2[tone] || TONES2.brand}`,
        children: /* @__PURE__ */ jsx38(Icon, { name: icon, size: 20 }),
      }),
      /* @__PURE__ */ jsxs33("div", {
        className: "min-w-0",
        children: [
          /* @__PURE__ */ jsxs33("p", {
            className:
              "truncate font-display text-xl font-extrabold text-ink-900",
            children: [
              prefix,
              v.toLocaleString("en-US", {
                minimumFractionDigits: decimals,
                maximumFractionDigits: decimals,
              }),
              suffix,
            ],
          }),
          /* @__PURE__ */ jsx38("p", {
            className: "truncate text-xs font-medium text-ink-500",
            children: label2,
          }),
          hint &&
            /* @__PURE__ */ jsx38("p", {
              className: "truncate text-[11px] text-ink-400",
              children: hint,
            }),
        ],
      }),
    ],
  });
}
var TONES2;
var init_StatCard = __esm({
  "src/Components/Shared/StatCard.jsx"() {
    init_define_import_meta_env();
    init_Icon();
    TONES2 = {
      brand: "bg-brand-50 text-brand-700",
      accent: "bg-accent-50 text-accent-700",
      navy: "bg-navy-50 text-navy-700",
      teal: "bg-teal-50 text-teal-700",
      rose: "bg-rose-50 text-rose-700",
      ink: "bg-ink-100 text-ink-700",
    };
  },
});

// src/Components/Shared/Charts.jsx
import { jsx as jsx39, jsxs as jsxs34 } from "react/jsx-runtime";
function BarChart({ data: data2, height = 190, unit = "" }) {
  const max = Math.max(1, ...data2.map((d) => d.value));
  const w2 = 100 / Math.max(1, data2.length);
  return /* @__PURE__ */ jsxs34("div", {
    className: "w-full",
    children: [
      /* @__PURE__ */ jsxs34("svg", {
        viewBox: `0 0 100 ${height / 2.2}`,
        preserveAspectRatio: "none",
        className: "h-44 w-full",
        children: [
          [0.25, 0.5, 0.75, 1].map((g) =>
            /* @__PURE__ */ jsx39(
              "line",
              {
                x1: "0",
                x2: "100",
                y1: (height / 2.2) * (1 - g),
                y2: (height / 2.2) * (1 - g),
                stroke: "#eceef2",
                strokeWidth: "0.3",
              },
              g,
            ),
          ),
          data2.map((d, i) => {
            const h = (d.value / max) * (height / 2.2 - 4);
            return /* @__PURE__ */ jsx39(
              "rect",
              {
                x: i * w2 + w2 * 0.2,
                y: height / 2.2 - h,
                width: w2 * 0.6,
                height: h,
                rx: "0.8",
                fill: d.color || pickColor(i),
                style: {
                  transformOrigin: `${i * w2 + w2 * 0.5}px ${height / 2.2}px`,
                  animation: `growY .8s ${i * 0.06}s cubic-bezier(.2,.7,.2,1) both`,
                },
                children: /* @__PURE__ */ jsx39("title", {
                  children: `${d.label}: ${d.value}${unit}`,
                }),
              },
              d.label,
            );
          }),
        ],
      }),
      /* @__PURE__ */ jsx39("div", {
        className: "mt-1 flex",
        children: data2.map((d) =>
          /* @__PURE__ */ jsx39(
            "span",
            {
              className:
                "flex-1 truncate px-0.5 text-center text-[10px] text-ink-500",
              title: d.label,
              children: d.label,
            },
            d.label,
          ),
        ),
      }),
      /* @__PURE__ */ jsx39("style", {
        children:
          "@keyframes growY{from{transform:scaleY(0)}to{transform:scaleY(1)}}",
      }),
    ],
  });
}
function LineChart({ series, labels, height = 190 }) {
  const all = series.flatMap((s) => s.values);
  const max = Math.max(1, ...all);
  const H = height / 2.2;
  const n2 = Math.max(1, labels.length - 1);
  const pts = (vals) =>
    vals
      .map((v, i) => `${(i / n2) * 96 + 2},${H - 3 - (v / max) * (H - 8)}`)
      .join(" ");
  return /* @__PURE__ */ jsxs34("div", {
    className: "w-full",
    children: [
      /* @__PURE__ */ jsxs34("svg", {
        viewBox: `0 0 100 ${H}`,
        preserveAspectRatio: "none",
        className: "h-44 w-full",
        children: [
          [0.25, 0.5, 0.75, 1].map((g) =>
            /* @__PURE__ */ jsx39(
              "line",
              {
                x1: "0",
                x2: "100",
                y1: H * (1 - g),
                y2: H * (1 - g),
                stroke: "#eceef2",
                strokeWidth: "0.3",
              },
              g,
            ),
          ),
          series.map((s, si) =>
            /* @__PURE__ */ jsxs34(
              "g",
              {
                children: [
                  /* @__PURE__ */ jsx39("polyline", {
                    points: pts(s.values),
                    fill: "none",
                    stroke: s.color || pickColor(si),
                    strokeWidth: "0.9",
                    strokeLinejoin: "round",
                    strokeLinecap: "round",
                    pathLength: "1",
                    style: {
                      strokeDasharray: 1,
                      strokeDashoffset: 1,
                      animation: "drawLine 1.2s ease forwards",
                    },
                  }),
                  s.values.map((v, i) =>
                    /* @__PURE__ */ jsx39(
                      "circle",
                      {
                        cx: (i / n2) * 96 + 2,
                        cy: H - 3 - (v / max) * (H - 8),
                        r: "0.9",
                        fill: "#fff",
                        stroke: s.color || pickColor(si),
                        strokeWidth: "0.5",
                        children: /* @__PURE__ */ jsx39("title", {
                          children: `${s.name} \xB7 ${labels[i]}: ${v}`,
                        }),
                      },
                      i,
                    ),
                  ),
                ],
              },
              s.name,
            ),
          ),
        ],
      }),
      /* @__PURE__ */ jsx39("div", {
        className: "mt-1 flex",
        children: labels.map((l) =>
          /* @__PURE__ */ jsx39(
            "span",
            {
              className: "flex-1 text-center text-[10px] text-ink-500",
              children: l,
            },
            l,
          ),
        ),
      }),
      /* @__PURE__ */ jsx39("div", {
        className: "mt-2 flex flex-wrap gap-3",
        children: series.map((s, i) =>
          /* @__PURE__ */ jsxs34(
            "span",
            {
              className: "flex items-center gap-1.5 text-xs text-ink-600",
              children: [
                /* @__PURE__ */ jsx39("i", {
                  className: "h-2.5 w-2.5 rounded-sm",
                  style: { background: s.color || pickColor(i) },
                }),
                s.name,
              ],
            },
            s.name,
          ),
        ),
      }),
      /* @__PURE__ */ jsx39("style", {
        children: "@keyframes drawLine{to{stroke-dashoffset:0}}",
      }),
    ],
  });
}
function DonutChart({ data: data2, size = 150 }) {
  const total = data2.reduce((s, d) => s + d.value, 0) || 1;
  let acc = 0;
  const r = 15.9;
  return /* @__PURE__ */ jsxs34("div", {
    className: "flex flex-wrap items-center gap-5",
    children: [
      /* @__PURE__ */ jsxs34("svg", {
        viewBox: "0 0 36 36",
        style: { width: size, height: size },
        className: "-rotate-90",
        children: [
          /* @__PURE__ */ jsx39("circle", {
            cx: "18",
            cy: "18",
            r,
            fill: "none",
            stroke: "#eceef2",
            strokeWidth: "4.2",
          }),
          data2.map((d, i) => {
            const len = (d.value / total) * 100;
            const el = /* @__PURE__ */ jsx39(
              "circle",
              {
                cx: "18",
                cy: "18",
                r,
                fill: "none",
                stroke: d.color || pickColor(i),
                strokeWidth: "4.2",
                strokeDasharray: `${len} ${100 - len}`,
                strokeDashoffset: -acc,
                pathLength: "100",
                style: { transition: "stroke-dasharray .8s" },
                children: /* @__PURE__ */ jsx39("title", {
                  children: `${d.label}: ${d.value}`,
                }),
              },
              d.label,
            );
            acc += len;
            return el;
          }),
        ],
      }),
      /* @__PURE__ */ jsx39("ul", {
        className: "space-y-1.5",
        children: data2.map((d, i) =>
          /* @__PURE__ */ jsxs34(
            "li",
            {
              className: "flex items-center gap-2 text-xs text-ink-700",
              children: [
                /* @__PURE__ */ jsx39("i", {
                  className: "h-2.5 w-2.5 rounded-sm",
                  style: { background: d.color || pickColor(i) },
                }),
                /* @__PURE__ */ jsx39("span", {
                  className: "min-w-24",
                  children: d.label,
                }),
                /* @__PURE__ */ jsx39("b", { children: d.value }),
              ],
            },
            d.label,
          ),
        ),
      }),
    ],
  });
}
function ProgressBar({ value, tone = "brand", label: label2 }) {
  const c = {
    brand: "bg-brand-500",
    accent: "bg-accent-500",
    teal: "bg-teal-500",
    rose: "bg-rose-500",
    navy: "bg-navy-500",
  }[tone];
  return /* @__PURE__ */ jsxs34("div", {
    children: [
      label2 &&
        /* @__PURE__ */ jsxs34("div", {
          className: "mb-1 flex justify-between text-[11px] text-ink-500",
          children: [
            /* @__PURE__ */ jsx39("span", { children: label2 }),
            /* @__PURE__ */ jsxs34("b", { children: [Math.round(value), "%"] }),
          ],
        }),
      /* @__PURE__ */ jsx39("div", {
        className: "h-2 overflow-hidden rounded-full bg-ink-100",
        children: /* @__PURE__ */ jsx39("div", {
          className: `h-full origin-left animate-grow rounded-full ${c}`,
          style: { width: `${Math.min(100, Math.max(0, value))}%` },
        }),
      }),
    ],
  });
}
var PALETTE, pickColor;
var init_Charts = __esm({
  "src/Components/Shared/Charts.jsx"() {
    init_define_import_meta_env();
    PALETTE = [
      "#0f8a3c",
      "#e08f17",
      "#0c849c",
      "#1f4179",
      "#7fd293",
      "#fcc062",
      "#66c8d9",
      "#5a85cb",
    ];
    pickColor = (i) => PALETTE[i % PALETTE.length];
  },
});

// src/Pages/modules/lib/finance.js
function bankBalances(d) {
  return (d.bankAccounts || []).map((b) => {
    const dep = sum(
      (d.bankTransactions || []).filter((t) => t.bankToId === b.id),
      (t) => t.amount,
    );
    const wd = sum(
      (d.bankTransactions || []).filter((t) => t.bankFromId === b.id),
      (t) => t.amount,
    );
    const cr = sum(
      (d.creditVouchers || []).filter(
        (v) => v.bankId === b.id && v.paymentMethod === "Bank",
      ),
      (v) => v.amount,
    );
    const dr = sum(
      (d.debitVouchers || []).filter(
        (v) => v.bankId === b.id && v.paymentMethod === "Bank",
      ),
      (v) => v.amount,
    );
    return {
      ...b,
      deposit: dep + cr,
      withdraw: wd + dr,
      balance: num(b.openingBalance) + dep + cr - wd - dr,
    };
  });
}
function cashBalance(d, before = null) {
  const ok = (dt) => (before ? String(dt || "") < before : true);
  const adj = sum(
    (d.cashAdjustments || []).filter((a) => ok(a.date)),
    (a) => (a.type === "Cash Increase" ? a.amount : -num(a.amount)),
  );
  const cr = sum(
    (d.creditVouchers || []).filter(
      (v) => v.paymentMethod === "Cash" && ok(v.billDate),
    ),
    (v) => v.amount,
  );
  const dr = sum(
    (d.debitVouchers || []).filter(
      (v) => v.paymentMethod === "Cash" && ok(v.billDate),
    ),
    (v) => v.amount,
  );
  const c2b = sum(
    (d.bankTransactions || []).filter(
      (t) => t.type === "Cash to Bank" && ok(t.date),
    ),
    (t) => t.amount,
  );
  const b2c = sum(
    (d.bankTransactions || []).filter(
      (t) => t.type === "Bank to Cash" && ok(t.date),
    ),
    (t) => t.amount,
  );
  const dep = sum(
    (d.bankTransactions || []).filter(
      (t) => t.type === "Withdraw" && ok(t.date),
    ),
    (t) => t.amount,
  );
  return {
    credit: adj > 0 ? adj + cr : cr,
    balance: adj + cr - dr - c2b + b2c + dep,
    adj,
    cr,
    dr,
  };
}
function partyTotals(d) {
  const ordersById = Object.fromEntries((d.orders || []).map((o) => [o.id, o]));
  const buyers2 = (d.buyers || []).map((b) => {
    const billed =
      sum(
        (d.shipments || []).filter(
          (s) => s.buyerId === b.id || ordersById[s.orderId]?.buyerId === b.id,
        ),
        (s) => s.shippedValue,
      ) +
      sum(
        (d.commissionInvoices || []).filter((c) => c.buyerId === b.id),
        (c) => c.amount,
      ) +
      (b.openingBalanceType === "Receivable" ? num(b.openingBalance) : 0);
    const cr = (d.creditVouchers || []).filter(
      (v) => v.partyType === "Buyer" && v.partyId === b.id,
    );
    const advance =
      sum(
        cr.filter((v) => v.paymentType === "Advance Payment"),
        (v) => v.amount,
      ) + (b.openingBalanceType === "Advance" ? num(b.openingBalance) : 0);
    const pay = sum(
      cr.filter((v) => v.paymentType !== "Advance Payment"),
      (v) => v.amount,
    );
    return {
      id: b.id,
      name: b.name,
      type: "Buyer",
      phone: b.phone,
      country: b.country,
      totalBill: billed,
      pay,
      advance,
      due: Math.max(0, billed - pay),
      balance: advance,
    };
  });
  const suppliers2 = (d.suppliers || []).map((s) => {
    const billed =
      sum(
        (d.purchaseOrders || []).filter(
          (p) => p.supplierId === s.id && p.status !== "Cancelled",
        ),
        (p) => p.totalAmount,
      ) +
      sum(
        (d.accessoriesOrders || []).filter((a) => a.supplierId === s.id),
        (a) => a.ttlAmount,
      ) +
      (s.openingBalanceType === "Payable" ? num(s.openingBalance) : 0);
    const dr = (d.debitVouchers || []).filter(
      (v) => v.partyType === "Supplier" && v.partyId === s.id,
    );
    const advance = sum(
      dr.filter((v) => v.paymentType === "Advance Payment"),
      (v) => v.amount,
    );
    const pay = sum(
      dr.filter((v) => v.paymentType !== "Advance Payment"),
      (v) => v.amount,
    );
    return {
      id: s.id,
      name: s.name,
      type: "Supplier",
      phone: s.phone,
      country: s.country,
      totalBill: billed,
      pay,
      advance,
      due: Math.max(0, billed - pay),
      balance: advance,
    };
  });
  return { buyers: buyers2, suppliers: suppliers2 };
}
function monthlySeries(rows, dateKey, valueFn, yr) {
  const out = Array(12).fill(0);
  rows.forEach((r) => {
    if (year(r[dateKey]) === String(yr))
      out[month(r[dateKey]) - 1] += num(valueFn(r));
  });
  return out;
}
function profitMatrix(d, yr) {
  const shipQty = monthlySeries(
    d.shipments || [],
    "invoiceDate",
    (s) => s.shippedQty,
    yr,
  );
  const sale = monthlySeries(
    d.shipments || [],
    "invoiceDate",
    (s) => s.shippedValue,
    yr,
  );
  const comm = monthlySeries(
    d.commissionInvoices || [],
    "date",
    (c) => c.amount,
    yr,
  );
  const otherIncome = monthlySeries(
    d.creditVouchers || [],
    "billDate",
    (v) => v.amount,
    yr,
  );
  const expense = monthlySeries(
    d.debitVouchers || [],
    "billDate",
    (v) => v.amount,
    yr,
  );
  const salary = (() => {
    const o = Array(12).fill(0);
    (d.salaries || []).forEach((s) => {
      if (String(s.year) === String(yr)) {
        const i = [
          "January",
          "February",
          "March",
          "April",
          "May",
          "June",
          "July",
          "August",
          "September",
          "October",
          "November",
          "December",
        ].indexOf(s.month);
        if (i >= 0) o[i] += num(s.paidAmount);
      }
    });
    return o;
  })();
  const revenue = otherIncome.map((v, i) => v + comm[i]);
  const totalExp = expense.map((v, i) => v + salary[i]);
  const net = revenue.map((v, i) => v - totalExp[i]);
  return {
    shipQty,
    sale,
    comm,
    otherIncome,
    expense,
    salary,
    revenue,
    totalExp,
    net,
  };
}
var sum, year, month, MONTHS2;
var init_finance = __esm({
  "src/Pages/modules/lib/finance.js"() {
    init_define_import_meta_env();
    init_helpers();
    sum = (rows, f) => rows.reduce((s, r) => s + num(f(r)), 0);
    year = (d) => String(d || "").slice(0, 4);
    month = (d) => Number(String(d || "").slice(5, 7));
    MONTHS2 = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
  },
});

// src/Pages/modules/Dashboards.jsx
import { useMemo as useMemo11 } from "react";
import { Link as Link12, useParams as useParams7 } from "react-router-dom";
import { FiArrowRight as FiArrowRight2 } from "react-icons/fi";
import { jsx as jsx40, jsxs as jsxs35 } from "react/jsx-runtime";
function ModuleDashboard() {
  const { module } = useParams7();
  const { user } = useAuth();
  const { data: data2, loading } = useCollections(KEYS);
  const d = useMemo11(
    () => Object.fromEntries(KEYS.map((k) => [k, data2[k] || []])),
    [data2],
  );
  if (loading) return /* @__PURE__ */ jsx40(Loader, {});
  const base = `/app/${module}`;
  const mod = MODULES[module];
  const today = todayIso();
  const yr = today.slice(0, 4);
  const openOrders = d.orders.filter(
    (o) => !["Closed", "Cancelled", "Shipped"].includes(o.status),
  );
  const lateTasks = d.tna.flatMap((t) =>
    (t.tasks || [])
      .filter((x) => !x.actualDate && x.plannedDate && x.plannedDate < today)
      .map((x) => ({ t, x })),
  );
  const waiting = d.samples.filter(
    (s) => s.sendDate && !s.buyerRcvDate && s.status === "Sent",
  );
  const upcoming = d.orders
    .filter(
      (o) =>
        o.shipmentDate &&
        o.shipmentDate >= today &&
        !["Shipped", "Closed", "Cancelled"].includes(o.status),
    )
    .sort((a, b) => a.shipmentDate.localeCompare(b.shipmentDate));
  const buyerName = (id) => d.buyers.find((b) => b.id === id)?.name || " ";
  const orderRow = (o) => ({
    title: `${o.orderNo} \xB7 ${o.styleNo}`,
    sub: `${buyerName(o.buyerId)} \xB7 ship ${fmtDate(o.shipmentDate)}`,
    badge: o.status,
    to: `${base}/orders/${o.id}`,
  });
  const header = /* @__PURE__ */ jsxs35(Photo, {
    name: `dash-${module}`,
    className: "mb-5 h-36 rounded-2xl",
    children: [
      /* @__PURE__ */ jsx40("div", {
        className: "absolute inset-0 bg-navy-950/60",
      }),
      /* @__PURE__ */ jsxs35("div", {
        className: "absolute inset-x-0 bottom-0 p-5 text-white",
        children: [
          /* @__PURE__ */ jsx40("h1", {
            className: "font-display text-xl font-extrabold",
            children: `${mod.label}   ${module === "admin" ? "Executive overview" : "Dashboard"}`,
          }),
          /* @__PURE__ */ jsx40("p", {
            className: "text-sm text-white/85",
            children: `Signed in as ${user.name}. ${mod.sub}.`,
          }),
        ],
      }),
    ],
  });
  if (module === "us-office")
    return /* @__PURE__ */ jsxs35("div", {
      className: "page-enter",
      children: [
        header,
        /* @__PURE__ */ jsxs35("div", {
          className: "mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4 stagger",
          children: [
            /* @__PURE__ */ jsx40(StatCard, {
              label: "Active orders",
              value: openOrders.length,
              icon: "FiShoppingCart",
              tone: "navy",
            }),
            /* @__PURE__ */ jsx40(StatCard, {
              label: "Order value (open)",
              value: openOrders.reduce((s, o) => s + num(o.totalValue), 0),
              prefix: "$",
              icon: "FiDollarSign",
              tone: "brand",
            }),
            /* @__PURE__ */ jsx40(StatCard, {
              label: "Open inquiries",
              value: d.inquiries.filter(
                (i) => !["Won", "Lost", "Cancelled"].includes(i.status),
              ).length,
              icon: "FiInbox",
              tone: "accent",
            }),
            /* @__PURE__ */ jsx40(StatCard, {
              label: "Samples awaiting buyer",
              value: waiting.length,
              icon: "FiClock",
              tone: "teal",
            }),
          ],
        }),
        /* @__PURE__ */ jsxs35("div", {
          className: "grid gap-4 xl:grid-cols-3",
          children: [
            /* @__PURE__ */ jsx40(Panel, {
              title: "Orders by status",
              children: /* @__PURE__ */ jsx40(DonutChart, {
                data: countBy(d.orders, (o) => o.status),
              }),
            }),
            /* @__PURE__ */ jsx40(Panel, {
              title: "Order value by buyer ($)",
              children: /* @__PURE__ */ jsx40(BarChart, {
                data: sumBy(
                  d.orders,
                  (o) => buyerName(o.buyerId),
                  (o) => o.totalValue,
                ),
              }),
            }),
            /* @__PURE__ */ jsx40(Panel, {
              title: "Upcoming ship dates",
              action: /* @__PURE__ */ jsx40(More, {
                to: `${base}/order-tracker`,
                label: "Tracker",
              }),
              children: /* @__PURE__ */ jsx40(Rows, {
                rows: upcoming.slice(0, 6).map(orderRow),
              }),
            }),
            /* @__PURE__ */ jsx40(Panel, {
              title: "Inquiry pipeline",
              action: /* @__PURE__ */ jsx40(More, { to: `${base}/inquiries` }),
              children: /* @__PURE__ */ jsx40(Rows, {
                rows: d.inquiries.slice(0, 6).map((i) => ({
                  title: `${i.inquiryNo} \xB7 ${i.styleRef || ""}`,
                  sub: `${buyerName(i.buyerId)} \xB7 target ${fmtMoney(i.targetPrice)}`,
                  badge: i.status,
                  to: `${base}/inquiries/${i.id}`,
                })),
              }),
            }),
            /* @__PURE__ */ jsx40(Panel, {
              title: "Samples waiting for buyer comment",
              action: /* @__PURE__ */ jsx40(More, { to: `${base}/samples` }),
              children: /* @__PURE__ */ jsx40(Rows, {
                empty: "No sample is waiting.",
                rows: waiting.slice(0, 6).map((s) => ({
                  title: `${s.styleNo} \xB7 ${s.stage}`,
                  sub: `Sent ${fmtDate(s.sendDate)} \xB7 ${daysBetween(s.sendDate, today)} day(s) ago`,
                  badge: s.status,
                  to: `${base}/samples/${s.id}`,
                })),
              }),
            }),
            /* @__PURE__ */ jsx40(Panel, {
              title: "Open negotiations",
              action: /* @__PURE__ */ jsx40(More, {
                to: `${base}/negotiations`,
              }),
              children: /* @__PURE__ */ jsx40(Rows, {
                rows: d.negotiations
                  .filter((n2) => n2.status === "Open")
                  .slice(0, 6)
                  .map((n2) => ({
                    title: `${n2.negNo} \xB7 ${n2.styleNo}`,
                    sub: `Ours ${fmtMoney(n2.ourPrice)} \xB7 Buyer ${fmtMoney(n2.buyerCounter)}`,
                    badge: n2.status,
                    to: `${base}/negotiations/${n2.id}`,
                  })),
              }),
            }),
          ],
        }),
      ],
    });
  if (module === "bd-office")
    return /* @__PURE__ */ jsxs35("div", {
      className: "page-enter",
      children: [
        header,
        /* @__PURE__ */ jsxs35("div", {
          className: "mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4 stagger",
          children: [
            /* @__PURE__ */ jsx40(StatCard, {
              label: "Orders in progress",
              value: openOrders.length,
              icon: "FiShoppingCart",
              tone: "navy",
            }),
            /* @__PURE__ */ jsx40(StatCard, {
              label: "Delayed TNA tasks",
              value: lateTasks.length,
              icon: "FiAlertTriangle",
              tone: "rose",
            }),
            /* @__PURE__ */ jsx40(StatCard, {
              label: "Samples awaiting buyer",
              value: waiting.length,
              icon: "FiClock",
              tone: "accent",
            }),
            /* @__PURE__ */ jsx40(StatCard, {
              label: "Costings pending",
              value: d.costings.filter((c) =>
                ["Draft", "Submitted", "Negotiating"].includes(c.status),
              ).length,
              icon: "FiDollarSign",
              tone: "teal",
            }),
          ],
        }),
        /* @__PURE__ */ jsxs35("div", {
          className: "grid gap-4 xl:grid-cols-3",
          children: [
            /* @__PURE__ */ jsx40(Panel, {
              title: "Sample approvals (buyer comment)",
              children: /* @__PURE__ */ jsx40(DonutChart, {
                data: countBy(d.samples, (s) => s.comment),
              }),
            }),
            /* @__PURE__ */ jsx40(Panel, {
              title: "Samples by stage",
              children: /* @__PURE__ */ jsx40(BarChart, {
                data: countBy(d.samples, (s) =>
                  (s.stage || "").replace(" Sample", ""),
                ),
              }),
            }),
            /* @__PURE__ */ jsx40(Panel, {
              title: "Compliance approvals",
              children: /* @__PURE__ */ jsx40(DonutChart, {
                data: countBy(d.compliance, (c) => c.status),
              }),
            }),
            /* @__PURE__ */ jsx40(Panel, {
              title: "Delayed TNA tasks",
              action: /* @__PURE__ */ jsx40(More, {
                to: `${base}/tna-board`,
                label: "TNA Board",
              }),
              children: /* @__PURE__ */ jsx40(Rows, {
                empty: "No delayed task.",
                rows: lateTasks.slice(0, 7).map(({ t, x }) => ({
                  title: x.task,
                  sub: `${t.styleNo} \xB7 planned ${fmtDate(x.plannedDate)} \xB7 ${daysBetween(x.plannedDate, today)}d late`,
                  badge: x.owner,
                  tone: "danger",
                  to: `${base}/tna/${t.id}`,
                })),
              }),
            }),
            /* @__PURE__ */ jsx40(Panel, {
              title: "RFQs awaiting decision",
              action: /* @__PURE__ */ jsx40(More, {
                to: `${base}/quotation-compare`,
                label: "Compare",
              }),
              children: /* @__PURE__ */ jsx40(Rows, {
                rows: d.factoryQuotations
                  .filter((q) =>
                    ["Requested", "Received", "Shortlisted"].includes(q.status),
                  )
                  .slice(0, 6)
                  .map((q) => ({
                    title: `${q.rfqNo} \xB7 ${q.styleNo}`,
                    sub: `${d.factories.find((f) => f.id === q.factoryId)?.name || ""} \xB7 ${fmtMoney(q.quotedPrice)}`,
                    badge: q.status,
                    to: `${base}/factory-quotations/${q.id}`,
                  })),
              }),
            }),
            /* @__PURE__ */ jsx40(Panel, {
              title: "Approvals pending",
              action: /* @__PURE__ */ jsx40(More, { to: `${base}/approvals` }),
              children: /* @__PURE__ */ jsx40(Rows, {
                rows: d.compliance
                  .filter((c) =>
                    ["Pending", "Sent", "Resubmit", "AWC"].includes(c.status),
                  )
                  .slice(0, 6)
                  .map((c) => ({
                    title: `${c.type} \xB7 ${c.styleNo}`,
                    sub: `Sent ${fmtDate(c.sentDate)}`,
                    badge: c.status,
                    to: `${base}/approvals/${c.id}`,
                  })),
              }),
            }),
          ],
        }),
      ],
    });
  if (module === "factory") {
    const stageTotals = {};
    d.dailyProduction.forEach((p) =>
      (p.stages || []).forEach((s) => {
        stageTotals[s.stage] = (stageTotals[s.stage] || 0) + num(s.daily);
      }),
    );
    const todayOut = d.dailyProduction
      .filter((p) => p.date === today)
      .reduce((s, p) => s + num(p.totalToday), 0);
    return /* @__PURE__ */ jsxs35("div", {
      className: "page-enter",
      children: [
        header,
        /* @__PURE__ */ jsxs35("div", {
          className: "mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4 stagger",
          children: [
            /* @__PURE__ */ jsx40(StatCard, {
              label: "Orders running",
              value: d.productionPlans.filter((p) => p.status === "Running")
                .length,
              icon: "GiSewingMachine",
              tone: "accent",
            }),
            /* @__PURE__ */ jsx40(StatCard, {
              label: "Today\u2019s output (pcs)",
              value: todayOut,
              icon: "FiActivity",
              tone: "brand",
            }),
            /* @__PURE__ */ jsx40(StatCard, {
              label: "Open requisitions",
              value: d.materialRequisitions.filter(
                (r) => r.status !== "Received",
              ).length,
              icon: "FiClipboard",
              tone: "teal",
            }),
            /* @__PURE__ */ jsx40(StatCard, {
              label: "Inspections failed / hold",
              value: d.inspections.filter((i) =>
                ["Fail", "Hold"].includes(i.result),
              ).length,
              icon: "FiAlertTriangle",
              tone: "rose",
            }),
          ],
        }),
        /* @__PURE__ */ jsxs35("div", {
          className: "grid gap-4 xl:grid-cols-3",
          children: [
            /* @__PURE__ */ jsx40(Panel, {
              title: "Output by stage (cumulative daily)",
              children: /* @__PURE__ */ jsx40(BarChart, {
                data: Object.entries(stageTotals).map(([label2, value]) => ({
                  label: label2.split(" ")[0],
                  value,
                })),
              }),
            }),
            /* @__PURE__ */ jsx40(Panel, {
              title: "Inspection results",
              children: /* @__PURE__ */ jsx40(DonutChart, {
                data: countBy(d.inspections, (i) => i.result),
              }),
            }),
            /* @__PURE__ */ jsxs35(Panel, {
              title: "Plan progress",
              children: [
                d.productionPlans.slice(0, 5).map((p) => {
                  const o = d.orders.find((x) => x.id === p.orderId);
                  const out = d.dailyProduction
                    .filter((x) => x.orderId === p.orderId)
                    .flatMap((x) => x.stages || [])
                    .filter((s) => s.stage === "Finishing")
                    .reduce((a, s) => a + num(s.daily), 0);
                  return /* @__PURE__ */ jsx40(
                    "div",
                    {
                      className: "mb-3",
                      children: /* @__PURE__ */ jsx40(ProgressBar, {
                        value: num(o?.totalQty)
                          ? (out / num(o.totalQty)) * 100
                          : 0,
                        label: `${o?.orderNo || ""} \xB7 ${p.styleNo} (finishing)`,
                        tone: "accent",
                      }),
                    },
                    p.id,
                  );
                }),
                d.productionPlans.length === 0 &&
                  /* @__PURE__ */ jsx40("p", {
                    className: "py-6 text-center text-sm text-ink-400",
                    children: "No plans yet.",
                  }),
              ],
            }),
            /* @__PURE__ */ jsx40(Panel, {
              title: "Upcoming ex-factory",
              className: "xl:col-span-2",
              children: /* @__PURE__ */ jsx40(Rows, {
                rows: d.orders
                  .filter(
                    (o) =>
                      o.factoryExDate &&
                      o.factoryExDate >= today &&
                      !["Shipped", "Closed", "Cancelled"].includes(o.status),
                  )
                  .sort((a, b) =>
                    a.factoryExDate.localeCompare(b.factoryExDate),
                  )
                  .slice(0, 6)
                  .map((o) => ({
                    title: `${o.orderNo} \xB7 ${o.styleNo}`,
                    sub: `Ex-factory ${fmtDate(o.factoryExDate)} \xB7 ${daysBetween(today, o.factoryExDate)} day(s) left`,
                    badge: o.status,
                    to: `${base}/orders/${o.id}`,
                  })),
              }),
            }),
            /* @__PURE__ */ jsx40(Panel, {
              title: "Material requisitions",
              action: /* @__PURE__ */ jsx40(More, {
                to: `${base}/material-requisitions`,
              }),
              children: /* @__PURE__ */ jsx40(Rows, {
                rows: d.materialRequisitions.slice(0, 5).map((r) => ({
                  title: r.reqNo,
                  sub: `${fmtDate(r.date)} \xB7 ${r.requestedBy || ""}`,
                  badge: r.status,
                  to: `${base}/material-requisitions/${r.id}`,
                })),
              }),
            }),
          ],
        }),
      ],
    });
  }
  if (module === "accounts") {
    const banks = bankBalances(d);
    const cash = cashBalance(d);
    const party2 = partyTotals(d);
    const inc = monthlySeries(
      d.creditVouchers,
      "billDate",
      (v) => v.amount,
      yr,
    );
    const exp = monthlySeries(d.debitVouchers, "billDate", (v) => v.amount, yr);
    return /* @__PURE__ */ jsxs35("div", {
      className: "page-enter",
      children: [
        header,
        /* @__PURE__ */ jsxs35("div", {
          className: "mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4 stagger",
          children: [
            /* @__PURE__ */ jsx40(StatCard, {
              label: "Cash in hand",
              value: cash.balance,
              prefix: "$",
              icon: "FiDollarSign",
              tone: "brand",
            }),
            /* @__PURE__ */ jsx40(StatCard, {
              label: "Bank balance",
              value: banks.reduce((s, b) => s + b.balance, 0),
              prefix: "$",
              icon: "FiCreditCard",
              tone: "navy",
            }),
            /* @__PURE__ */ jsx40(StatCard, {
              label: "Buyer receivable",
              value: party2.buyers.reduce((s, p) => s + p.due, 0),
              prefix: "$",
              icon: "FiTrendingUp",
              tone: "teal",
            }),
            /* @__PURE__ */ jsx40(StatCard, {
              label: "Supplier payable",
              value: party2.suppliers.reduce((s, p) => s + p.due, 0),
              prefix: "$",
              icon: "FiTrendingDown",
              tone: "rose",
            }),
          ],
        }),
        /* @__PURE__ */ jsxs35("div", {
          className: "grid gap-4 xl:grid-cols-3",
          children: [
            /* @__PURE__ */ jsx40(Panel, {
              title: `Income vs Expense ${yr}`,
              className: "xl:col-span-2",
              children: /* @__PURE__ */ jsx40(LineChart, {
                labels: MONTHS2,
                series: [
                  { name: "Income", values: inc, color: "#0f8a3c" },
                  { name: "Expense", values: exp, color: "#e08f17" },
                ],
              }),
            }),
            /* @__PURE__ */ jsx40(Panel, {
              title: "Bank accounts",
              action: /* @__PURE__ */ jsx40(More, {
                to: `${base}/bank-accounts`,
              }),
              children: /* @__PURE__ */ jsx40(Rows, {
                rows: banks.map((b) => ({
                  title: b.bankName,
                  sub: b.accountNumber,
                  badge: fmtMoney(b.balance),
                  tone: b.balance >= 0 ? "success" : "danger",
                  to: `${base}/bank-accounts/${b.id}`,
                })),
              }),
            }),
            /* @__PURE__ */ jsx40(Panel, {
              title: "Recent credit vouchers",
              action: /* @__PURE__ */ jsx40(More, {
                to: `${base}/credit-vouchers`,
              }),
              children: /* @__PURE__ */ jsx40(Rows, {
                rows: d.creditVouchers
                  .slice(-5)
                  .reverse()
                  .map((v) => ({
                    title: `${v.billNo} \xB7 ${fmtMoney(v.amount)}`,
                    sub: `${fmtDate(v.billDate)} \xB7 ${v.paymentType}`,
                    badge: v.paymentMethod,
                    to: `${base}/credit-vouchers/${v.id}`,
                  })),
              }),
            }),
            /* @__PURE__ */ jsx40(Panel, {
              title: "Recent debit vouchers",
              action: /* @__PURE__ */ jsx40(More, {
                to: `${base}/debit-vouchers`,
              }),
              children: /* @__PURE__ */ jsx40(Rows, {
                rows: d.debitVouchers
                  .slice(-5)
                  .reverse()
                  .map((v) => ({
                    title: `${v.billNo} \xB7 ${fmtMoney(v.amount)}`,
                    sub: `${fmtDate(v.billDate)} \xB7 ${v.expenseFor || ""}`,
                    badge: v.paymentMethod,
                    to: `${base}/debit-vouchers/${v.id}`,
                  })),
              }),
            }),
            /* @__PURE__ */ jsx40(Panel, {
              title: "Highest buyer dues",
              action: /* @__PURE__ */ jsx40(More, { to: `${base}/party-due` }),
              children: /* @__PURE__ */ jsx40(Rows, {
                rows: party2.buyers
                  .sort((a, b) => b.due - a.due)
                  .slice(0, 5)
                  .map((p) => ({
                    title: p.name,
                    sub: `Bill ${fmtMoney(p.totalBill)} \xB7 paid ${fmtMoney(p.pay)}`,
                    badge: fmtMoney(p.due),
                    tone: "danger",
                  })),
              }),
            }),
          ],
        }),
      ],
    });
  }
  if (module === "hr") {
    const active = d.employees.filter((e) => e.status === "Active");
    const month2 = /* @__PURE__ */ new Date().toLocaleString("en-US", {
      month: "long",
    });
    const payroll = d.salaries.filter(
      (s) => s.month === month2 && String(s.year) === yr,
    );
    return /* @__PURE__ */ jsxs35("div", {
      className: "page-enter",
      children: [
        header,
        /* @__PURE__ */ jsxs35("div", {
          className: "mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4 stagger",
          children: [
            /* @__PURE__ */ jsx40(StatCard, {
              label: "Active employees",
              value: active.length,
              icon: "FiUsers",
              tone: "navy",
            }),
            /* @__PURE__ */ jsx40(StatCard, {
              label: "Present today",
              value: d.attendance.filter(
                (a) =>
                  a.date === today && ["Present", "Late"].includes(a.status),
              ).length,
              icon: "FiCheckCircle",
              tone: "brand",
            }),
            /* @__PURE__ */ jsx40(StatCard, {
              label: "Leave requests pending",
              value: d.leaves.filter((l) => l.status === "Pending").length,
              icon: "FiSun",
              tone: "accent",
            }),
            /* @__PURE__ */ jsx40(StatCard, {
              label: `Payroll due (${month2})`,
              value: payroll.reduce((s, p) => s + num(p.dueSalary), 0),
              prefix: "\u09F3",
              icon: "FiCreditCard",
              tone: "rose",
            }),
          ],
        }),
        /* @__PURE__ */ jsxs35("div", {
          className: "grid gap-4 xl:grid-cols-3",
          children: [
            /* @__PURE__ */ jsx40(Panel, {
              title: "Headcount by department",
              children: /* @__PURE__ */ jsx40(DonutChart, {
                data: countBy(active, (e) => e.department),
              }),
            }),
            /* @__PURE__ */ jsx40(Panel, {
              title: "Employment type",
              children: /* @__PURE__ */ jsx40(BarChart, {
                data: countBy(active, (e) => e.employmentType),
              }),
            }),
            /* @__PURE__ */ jsx40(Panel, {
              title: "Pending leave",
              action: /* @__PURE__ */ jsx40(More, {
                to: `${base}/leave-requests`,
              }),
              children: /* @__PURE__ */ jsx40(Rows, {
                empty: "No pending requests.",
                rows: d.leaves
                  .filter((l) => l.status === "Pending")
                  .slice(0, 6)
                  .map((l) => ({
                    title: `${l.leaveNo} \xB7 ${d.employees.find((e) => e.id === l.employeeId)?.name || ""}`,
                    sub: `${l.type} \xB7 ${fmtDate(l.fromDate)} \u2192 ${fmtDate(l.toDate)}`,
                    badge: l.status,
                    to: `${base}/leave-requests/${l.id}`,
                  })),
              }),
            }),
          ],
        }),
      ],
    });
  }
  const logs = readLogs().slice(0, 7);
  const party = partyTotals(d);
  const shipped = d.shipments.reduce((s, x) => s + num(x.shippedValue), 0);
  return /* @__PURE__ */ jsxs35("div", {
    className: "page-enter",
    children: [
      header,
      /* @__PURE__ */ jsxs35("div", {
        className: "mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4 stagger",
        children: [
          /* @__PURE__ */ jsx40(StatCard, {
            label: "Orders (all)",
            value: d.orders.length,
            icon: "FiShoppingCart",
            tone: "navy",
          }),
          /* @__PURE__ */ jsx40(StatCard, {
            label: "Order value",
            value: d.orders.reduce((s, o) => s + num(o.totalValue), 0),
            prefix: "$",
            icon: "FiDollarSign",
            tone: "brand",
          }),
          /* @__PURE__ */ jsx40(StatCard, {
            label: "Shipped value",
            value: shipped,
            prefix: "$",
            icon: "FiTruck",
            tone: "teal",
          }),
          /* @__PURE__ */ jsx40(StatCard, {
            label: "Buyer receivable",
            value: party.buyers.reduce((s, p) => s + p.due, 0),
            prefix: "$",
            icon: "FiAlertCircle",
            tone: "rose",
          }),
        ],
      }),
      /* @__PURE__ */ jsxs35("div", {
        className: "mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4 stagger",
        children: [
          /* @__PURE__ */ jsx40(StatCard, {
            label: "Delayed TNA tasks",
            value: lateTasks.length,
            icon: "FiAlertTriangle",
            tone: "rose",
          }),
          /* @__PURE__ */ jsx40(StatCard, {
            label: "Approvals pending",
            value: d.compliance.filter((c) =>
              ["Pending", "Sent"].includes(c.status),
            ).length,
            icon: "FiCheckSquare",
            tone: "accent",
          }),
          /* @__PURE__ */ jsx40(StatCard, {
            label: "Factories",
            value: d.factories.length,
            icon: "GiSewingMachine",
            tone: "navy",
          }),
          /* @__PURE__ */ jsx40(StatCard, {
            label: "Employees",
            value: d.employees.length,
            icon: "FiUsers",
            tone: "brand",
          }),
        ],
      }),
      /* @__PURE__ */ jsxs35("div", {
        className: "grid gap-4 xl:grid-cols-3",
        children: [
          /* @__PURE__ */ jsx40(Panel, {
            title: "Orders by status",
            children: /* @__PURE__ */ jsx40(DonutChart, {
              data: countBy(d.orders, (o) => o.status),
            }),
          }),
          /* @__PURE__ */ jsx40(Panel, {
            title: "Order value by season ($)",
            children: /* @__PURE__ */ jsx40(BarChart, {
              data: sumBy(
                d.orders,
                (o) => `${o.season || ""} ${o.year || ""}`.trim(),
                (o) => o.totalValue,
              ),
            }),
          }),
          /* @__PURE__ */ jsx40(Panel, {
            title: "Recent activity",
            action: /* @__PURE__ */ jsx40(More, { to: `${base}/activity-log` }),
            children: /* @__PURE__ */ jsx40(Rows, {
              empty: "No activity yet.",
              rows: logs.map((l) => ({
                title: `${l.userName} ${l.action}`,
                sub: `${l.entity} \xB7 ${l.recordLabel || ""}`,
                badge: l.changes?.length
                  ? `${l.changes.length} change(s)`
                  : void 0,
                tone: "info",
              })),
            }),
          }),
          /* @__PURE__ */ jsx40(Panel, {
            title: "Workspaces",
            className: "xl:col-span-3",
            children: /* @__PURE__ */ jsx40("div", {
              className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-3",
              children: MODULE_LIST.filter((m) => m.slug !== "admin").map((m) =>
                /* @__PURE__ */ jsxs35(
                  Link12,
                  {
                    to: `/app/${m.slug}/dashboard`,
                    className: "card card-hover flex items-center gap-3 p-4",
                    children: [
                      /* @__PURE__ */ jsx40("span", {
                        className:
                          "flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700",
                        children: /* @__PURE__ */ jsx40(Icon, {
                          name: m.icon,
                          size: 20,
                        }),
                      }),
                      /* @__PURE__ */ jsxs35("span", {
                        children: [
                          /* @__PURE__ */ jsx40("b", {
                            className: "block font-display text-sm",
                            children: m.label,
                          }),
                          /* @__PURE__ */ jsx40("span", {
                            className: "text-xs text-ink-500",
                            children: m.sub,
                          }),
                        ],
                      }),
                      /* @__PURE__ */ jsx40(FiArrowRight2, {
                        className: "ml-auto text-ink-300",
                      }),
                    ],
                  },
                  m.slug,
                ),
              ),
            }),
          }),
        ],
      }),
    ],
  });
}
var KEYS, countBy, sumBy, Panel, Rows, More;
var init_Dashboards = __esm({
  "src/Pages/modules/Dashboards.jsx"() {
    init_define_import_meta_env();
    init_useCollection();
    init_useAuth();
    init_modules();
    init_format();
    init_helpers();
    init_activityLog();
    init_StatCard();
    init_PageHeader();
    init_Loader();
    init_Badge();
    init_Icon();
    init_EmptyState();
    init_Photo();
    init_Charts();
    init_finance();
    KEYS = [
      "orders",
      "buyers",
      "suppliers",
      "inquiries",
      "negotiations",
      "samples",
      "compliance",
      "tna",
      "costings",
      "factoryQuotations",
      "shipments",
      "productionPlans",
      "dailyProduction",
      "inspections",
      "materialRequisitions",
      "purchaseOrders",
      "accessoriesOrders",
      "creditVouchers",
      "debitVouchers",
      "bankAccounts",
      "cashAdjustments",
      "bankTransactions",
      "employees",
      "attendance",
      "leaves",
      "salaries",
      "commissionInvoices",
      "factories",
      "users",
      "salesContracts",
    ];
    countBy = (rows, f) => {
      const m = {};
      rows.forEach((r) => {
        const k = f(r) || " ";
        m[k] = (m[k] || 0) + 1;
      });
      return Object.entries(m).map(([label2, value]) => ({
        label: label2,
        value,
      }));
    };
    sumBy = (rows, f, v) => {
      const m = {};
      rows.forEach((r) => {
        const k = f(r) || " ";
        m[k] = (m[k] || 0) + num(v(r));
      });
      return Object.entries(m).map(([label2, value]) => ({
        label: label2,
        value: Math.round(value),
      }));
    };
    Panel = ({ title, children, action, className = "" }) =>
      /* @__PURE__ */ jsxs35("section", {
        className: `card p-4 ${className}`,
        children: [
          /* @__PURE__ */ jsxs35("div", {
            className: "mb-3 flex items-center justify-between",
            children: [
              /* @__PURE__ */ jsx40("h3", {
                className: "font-display text-sm font-extrabold text-ink-900",
                children: title,
              }),
              action,
            ],
          }),
          children,
        ],
      });
    Rows = ({ rows, empty: empty2 = "Nothing to show." }) =>
      rows.length === 0
        ? /* @__PURE__ */ jsx40("p", {
            className: "py-6 text-center text-sm text-ink-400",
            children: empty2,
          })
        : /* @__PURE__ */ jsx40("ul", {
            className: "divide-y divide-ink-50",
            children: rows.map((r, i) =>
              /* @__PURE__ */ jsx40(
                "li",
                {
                  className: "animate-fade-in",
                  children: r.to
                    ? /* @__PURE__ */ jsxs35(Link12, {
                        to: r.to,
                        className:
                          "flex items-center justify-between gap-3 px-1 py-2 text-sm transition-colors hover:bg-brand-50/60",
                        children: [
                          /* @__PURE__ */ jsxs35("span", {
                            className: "min-w-0",
                            children: [
                              /* @__PURE__ */ jsx40("b", {
                                className: "block truncate",
                                children: r.title,
                              }),
                              /* @__PURE__ */ jsx40("span", {
                                className:
                                  "block truncate text-xs text-ink-500",
                                children: r.sub,
                              }),
                            ],
                          }),
                          r.badge &&
                            /* @__PURE__ */ jsx40(Badge, {
                              value: r.badge,
                              tone: r.tone,
                            }),
                        ],
                      })
                    : /* @__PURE__ */ jsxs35("div", {
                        className:
                          "flex items-center justify-between gap-3 px-1 py-2 text-sm",
                        children: [
                          /* @__PURE__ */ jsxs35("span", {
                            className: "min-w-0",
                            children: [
                              /* @__PURE__ */ jsx40("b", {
                                className: "block truncate",
                                children: r.title,
                              }),
                              /* @__PURE__ */ jsx40("span", {
                                className:
                                  "block truncate text-xs text-ink-500",
                                children: r.sub,
                              }),
                            ],
                          }),
                          r.badge &&
                            /* @__PURE__ */ jsx40(Badge, {
                              value: r.badge,
                              tone: r.tone,
                            }),
                        ],
                      }),
                },
                i,
              ),
            ),
          });
    More = ({ to, label: label2 = "View all" }) =>
      /* @__PURE__ */ jsxs35(Link12, {
        to,
        className:
          "inline-flex items-center gap-1 text-xs font-semibold text-brand-700 hover:underline",
        children: [
          label2,
          " ",
          /* @__PURE__ */ jsx40(FiArrowRight2, { size: 12 }),
        ],
      });
  },
});

// src/Pages/modules/lib/tracker.js
function buildTrackerRows(d) {
  const buyers2 = Object.fromEntries((d.buyers || []).map((b) => [b.id, b]));
  const rows = [];
  (d.orders || []).forEach((o) => {
    const smp = (d.samples || []).filter((s) => s.orderId === o.id);
    const cmp = (d.compliance || []).filter((c) => c.orderId === o.id);
    const plan =
      (d.productionPlans || []).find((p) => p.orderId === o.id) || {};
    const ships = (d.shipments || []).filter((s) => s.orderId === o.id);
    const lines =
      o.lines && o.lines.length
        ? o.lines
        : [
            {
              style: o.styleNo,
              color: o.colorWay,
              item: o.itemDescription,
              qty: o.totalQty,
              unitPrice: o.avgPrice,
              total: o.totalValue,
              shipDate: o.shipmentDate,
            },
          ];
    lines.forEach((l, i) => {
      const shippedLine = ships.reduce(
        (s, sh) =>
          s +
          (sh.lines || [])
            .filter(
              (x) =>
                String(x.style || "").toLowerCase() ===
                  String(l.style || "").toLowerCase() &&
                String(x.color || "").toLowerCase() ===
                  String(l.color || "").toLowerCase(),
            )
            .reduce((a, x) => a + num(x.qty), 0),
        0,
      );
      const stage = {};
      SAMPLE_GROUPS.forEach((g) =>
        g.stages.forEach(([st]) => {
          const r = latest(smp.filter((s) => s.stage === st));
          stage[st] = r
            ? {
                send: r.sendDate,
                rcv: r.buyerRcvDate,
                comment:
                  r.comment && r.comment !== "Pending" ? r.comment : r.status,
              }
            : null;
        }),
      );
      const comp = {};
      COMPLIANCE_COLS.forEach((c) => {
        const r = latest(cmp.filter((x) => x.type === c));
        comp[c] = r
          ? { date: r.approvedOn || r.rcvDate || r.sentDate, status: r.status }
          : null;
      });
      const pt = latest(cmp.filter((x) => x.type === "Price Ticket"));
      rows.push({
        key: `${o.id}-${i}`,
        order: o,
        line: l,
        first: i === 0,
        buyerName: buyers2[o.buyerId]?.name || " ",
        stage,
        comp,
        priceTicket: pt
          ? { sent: pt.sentDate, rcv: pt.rcvDate, status: pt.status }
          : null,
        plan,
        invoiceNo: ships
          .map((s) => s.invoiceNo)
          .filter(Boolean)
          .join(", "),
        shippedQty: shippedLine,
        shippedValue: shippedLine * num(l.unitPrice),
        shortQty: Math.max(0, num(l.qty) - shippedLine),
        excessQty: Math.max(0, shippedLine - num(l.qty)),
        cancelQty:
          i === 0 ? ships.reduce((s, x) => s + num(x.cancelQty), 0) : 0,
      });
    });
  });
  return rows;
}
var SAMPLE_GROUPS, COMPLIANCE_COLS, latest, stageClass;
var init_tracker = __esm({
  "src/Pages/modules/lib/tracker.js"() {
    init_define_import_meta_env();
    init_helpers();
    SAMPLE_GROUPS = [
      {
        title: "Accessories",
        stages: [["Accessories / Main Label", "Main Label"]],
      },
      {
        title: "Fit Samples",
        stages: [
          ["1st Fit Sample", "1st Fit"],
          ["2nd Fit Sample", "2nd Fit"],
          ["3rd Fit Sample", "3rd Fit"],
          ["4th Fit Sample", "4th Fit"],
        ],
      },
      {
        title: "Lab Dip",
        stages: [
          ["1st Lab Dip", "1st L/D"],
          ["2nd Lab Dip", "2nd L/D"],
        ],
      },
      {
        title: "Pre-Production",
        stages: [
          ["PP Sample", "PP"],
          ["2nd PP Sample", "2nd PP"],
          ["3rd PP Sample", "3rd PP"],
          ["1st Knit Down", "Knit Down"],
          ["2nd Knit Down", "2nd Knit Down"],
          ["TOP Sample", "TOP"],
        ],
      },
      {
        title: "Salesman",
        stages: [["Salesman / Showroom Sample", "Salesman"]],
      },
    ];
    COMPLIANCE_COLS = [
      "Care Label",
      "Shipping Mark",
      "Poly Bag",
      "DC Sticker",
      "Placement Approval",
      "Trim Card",
    ];
    latest = (rows) =>
      rows
        .slice()
        .sort((a, b) =>
          (b.sendDate || b.createdAt || "").localeCompare(
            a.sendDate || a.createdAt || "",
          ),
        )[0];
    stageClass = (v) => {
      const s = String(v || "").toLowerCase();
      if (!s) return "";
      if (/not apvd|not approved|reject/.test(s))
        return "bg-rose-100 text-rose-800";
      if (/awc|resubmit/.test(s)) return "bg-accent-100 text-accent-800";
      if (/apvd|approved/.test(s)) return "bg-brand-100 text-brand-800";
      if (/sent|pending|planned/.test(s)) return "bg-teal-50 text-teal-800";
      return "bg-ink-100 text-ink-700";
    };
  },
});

// src/Pages/modules/OrderTracker.jsx
import {
  useEffect as useEffect16,
  useMemo as useMemo12,
  useState as useState18,
} from "react";
import { Link as Link13, useParams as useParams8 } from "react-router-dom";
import {
  FiDownload as FiDownload2,
  FiPrinter as FiPrinter4,
  FiPlus as FiPlus4,
} from "react-icons/fi";
import {
  Fragment as Fragment8,
  jsx as jsx41,
  jsxs as jsxs36,
} from "react/jsx-runtime";
function usePrintLandscape() {
  useEffect16(() => {
    const s = document.createElement("style");
    s.textContent =
      "@media print{@page{size:A4 landscape;margin:10mm 8mm 12mm}}";
    document.head.appendChild(s);
    return () => s.remove();
  }, []);
}
function OrderTracker() {
  usePrintLandscape();
  const { module } = useParams8();
  const navigate = useNavigate();
  const { data: data2, loading } = useCollections(KEYS2);
  const [q, setQ] = useState18("");
  const [buyer, setBuyer] = useState18("");
  const [season, setSeason] = useState18("");
  const [status, setStatus] = useState18("");
  const rows = useMemo12(
    () => (loading ? [] : buildTrackerRows(data2)),
    [data2, loading],
  );
  const view = rows.filter(
    (r) =>
      (!buyer || r.order.buyerId === buyer) &&
      (!season || r.order.season === season) &&
      (!status || r.order.status === status) &&
      (!q ||
        `${r.order.orderNo} ${r.order.poNo} ${r.line.style} ${r.line.color} ${r.buyerName}`
          .toLowerCase()
          .includes(q.toLowerCase())),
  );
  if (loading) return /* @__PURE__ */ jsx41(Loader, {});
  const seasons = Array.from(
    new Set((data2.orders || []).map((o) => o.season).filter(Boolean)),
  );
  const totals = view.reduce(
    (a, r) => ({
      qty: a.qty + (Number(r.line.qty) || 0),
      val: a.val + (Number(r.line.total) || 0),
      sh: a.sh + r.shippedQty,
    }),
    { qty: 0, val: 0, sh: 0 },
  );
  const exportXls = () => {
    const stageCols = SAMPLE_GROUPS.flatMap((g) =>
      g.stages.flatMap(([, s]) => [`${s} Send`, `${s} RCV`, `${s} Comment`]),
    );
    const headers = [
      "S/L",
      "Style No.",
      "PO",
      "Customer",
      "Description",
      "Weight",
      "Color",
      "Quantity",
      "Unit price",
      "Value",
      "Shipment Date",
      "Factory Ex",
      ...stageCols,
      "Bulk Yarn Inhoused",
      "Knitting Start",
      "Linking Start",
      "Finishing Start",
      "Final Inspection",
      "Ex-factory",
      "Invoice No",
      "Shipment qty",
      "Short qty",
      "Excess qty",
      "Cancel qty",
      "Special Instruction",
      "Price ticket sent",
      "Price ticket rcvd",
      ...COMPLIANCE_COLS,
    ];
    const out = view.map((r, i) => [
      i + 1,
      r.line.style,
      r.order.poNo,
      r.buyerName,
      r.line.item || r.order.itemDescription,
      r.order.ogWeight,
      r.line.color,
      r.line.qty,
      r.line.unitPrice,
      r.line.total,
      r.line.shipDate || r.order.shipmentDate,
      r.order.factoryExDate,
      ...SAMPLE_GROUPS.flatMap((g) =>
        g.stages.flatMap(([st]) => [
          r.stage[st]?.send || "",
          r.stage[st]?.rcv || "",
          r.stage[st]?.comment || "",
        ]),
      ),
      r.plan.yarnInhouseDate,
      r.plan.knittingStart,
      r.plan.linkingStart,
      r.plan.finishingStart,
      r.plan.finalInspectionDate,
      r.plan.exFactoryDate,
      r.invoiceNo,
      r.shippedQty,
      r.shortQty,
      r.excessQty,
      r.cancelQty,
      r.order.specialInstruction,
      r.priceTicket?.sent,
      r.priceTicket?.rcv,
      ...COMPLIANCE_COLS.map((c) =>
        r.comp[c] ? `${r.comp[c].status} ${r.comp[c].date || ""}` : "",
      ),
    ]);
    exportXlsx("order-tracker", headers, out, "Tracker");
  };
  const th2 =
    "border-b border-r border-navy-700 px-1.5 py-1 text-center text-[10px] font-bold uppercase tracking-wide text-white";
  const cell = "border-b border-r border-ink-100 px-1.5 py-1 text-[11px]";
  return /* @__PURE__ */ jsxs36("div", {
    className: "page-enter",
    children: [
      /* @__PURE__ */ jsx41(PageHeader, {
        icon: "FiGrid",
        title: "Order Tracker",
        subtitle:
          "One row per order line. Dates and approvals come from the sample, approval, production and shipment records.",
        actions: /* @__PURE__ */ jsxs36(Fragment8, {
          children: [
            /* @__PURE__ */ jsxs36("button", {
              className: "btn btn-outline",
              onClick: exportXls,
              children: [/* @__PURE__ */ jsx41(FiDownload2, {}), " Excel"],
            }),
            /* @__PURE__ */ jsxs36("button", {
              className: "btn btn-outline",
              onClick: () => window.print(),
              children: [/* @__PURE__ */ jsx41(FiPrinter4, {}), " Print"],
            }),
            /* @__PURE__ */ jsxs36(Link13, {
              to: `/app/${module}/orders/new`,
              className: "btn btn-primary",
              children: [/* @__PURE__ */ jsx41(FiPlus4, {}), " New order"],
            }),
          ],
        }),
      }),
      /* @__PURE__ */ jsxs36("div", {
        className: "card mb-4 flex flex-wrap items-end gap-3 p-4 no-print",
        children: [
          /* @__PURE__ */ jsx41(SearchInput, {
            className: "w-64",
            value: q,
            onChange: setQ,
            placeholder: "Search PO, style, colour, buyer\u2026",
          }),
          /* @__PURE__ */ jsxs36("label", {
            className: "flex flex-col gap-1",
            children: [
              /* @__PURE__ */ jsx41("span", {
                className: "label !mb-0",
                children: "Buyer",
              }),
              /* @__PURE__ */ jsxs36("select", {
                className: "input w-44 py-1.5",
                value: buyer,
                onChange: (e) => setBuyer(e.target.value),
                children: [
                  /* @__PURE__ */ jsx41("option", {
                    value: "",
                    children: "All",
                  }),
                  (data2.buyers || []).map((b) =>
                    /* @__PURE__ */ jsx41(
                      "option",
                      { value: b.id, children: b.name },
                      b.id,
                    ),
                  ),
                ],
              }),
            ],
          }),
          /* @__PURE__ */ jsxs36("label", {
            className: "flex flex-col gap-1",
            children: [
              /* @__PURE__ */ jsx41("span", {
                className: "label !mb-0",
                children: "Season",
              }),
              /* @__PURE__ */ jsxs36("select", {
                className: "input w-36 py-1.5",
                value: season,
                onChange: (e) => setSeason(e.target.value),
                children: [
                  /* @__PURE__ */ jsx41("option", {
                    value: "",
                    children: "All",
                  }),
                  seasons.map((s) =>
                    /* @__PURE__ */ jsx41("option", { children: s }, s),
                  ),
                ],
              }),
            ],
          }),
          /* @__PURE__ */ jsxs36("label", {
            className: "flex flex-col gap-1",
            children: [
              /* @__PURE__ */ jsx41("span", {
                className: "label !mb-0",
                children: "Order status",
              }),
              /* @__PURE__ */ jsxs36("select", {
                className: "input w-40 py-1.5",
                value: status,
                onChange: (e) => setStatus(e.target.value),
                children: [
                  /* @__PURE__ */ jsx41("option", {
                    value: "",
                    children: "All",
                  }),
                  [
                    "Draft",
                    "Confirmed",
                    "In Sampling",
                    "In Production",
                    "Shipped",
                    "Closed",
                    "Cancelled",
                  ].map((s) =>
                    /* @__PURE__ */ jsx41("option", { children: s }, s),
                  ),
                ],
              }),
            ],
          }),
          /* @__PURE__ */ jsxs36("div", {
            className: "ml-auto flex gap-5 text-sm",
            children: [
              /* @__PURE__ */ jsxs36("span", {
                children: [
                  "Lines ",
                  /* @__PURE__ */ jsx41("b", { children: view.length }),
                ],
              }),
              /* @__PURE__ */ jsxs36("span", {
                children: [
                  "Qty ",
                  /* @__PURE__ */ jsx41("b", { children: fmtNum(totals.qty) }),
                ],
              }),
              /* @__PURE__ */ jsxs36("span", {
                children: [
                  "Value ",
                  /* @__PURE__ */ jsx41("b", {
                    children: fmtMoney(totals.val),
                  }),
                ],
              }),
              /* @__PURE__ */ jsxs36("span", {
                children: [
                  "Shipped ",
                  /* @__PURE__ */ jsx41("b", { children: fmtNum(totals.sh) }),
                ],
              }),
            ],
          }),
        ],
      }),
      /* @__PURE__ */ jsx41(TrackerPrintTable, {
        rows: view,
        totals,
        filters: `Printed ${fmtDate(/* @__PURE__ */ new Date().toISOString())} \xB7 ${view.length} order line(s)${buyer ? ` \xB7 Buyer: ${(data2.buyers || []).find((b) => b.id === buyer)?.name || ""}` : ""}${season ? ` \xB7 Season: ${season}` : ""}${status ? ` \xB7 Status: ${status}` : ""}${q ? ` \xB7 Search: \u201C${q}\u201D` : ""}`,
      }),
      /* @__PURE__ */ jsx41("div", {
        className: "card no-print overflow-hidden",
        children: /* @__PURE__ */ jsx41("div", {
          className: "table-scroll max-h-[70vh]",
          children: /* @__PURE__ */ jsxs36("table", {
            className: "w-max min-w-full border-separate border-spacing-0",
            children: [
              /* @__PURE__ */ jsxs36("thead", {
                className: "sticky top-0 z-10",
                children: [
                  /* @__PURE__ */ jsxs36("tr", {
                    children: [
                      /* @__PURE__ */ jsx41("th", {
                        colSpan: 4,
                        className: `${th2} sticky left-0 z-20 bg-navy-900`,
                        children: "Order",
                      }),
                      /* @__PURE__ */ jsx41("th", {
                        colSpan: 9,
                        className: `${th2} bg-navy-900`,
                        children: "Order details",
                      }),
                      SAMPLE_GROUPS.map((g, gi) =>
                        /* @__PURE__ */ jsx41(
                          "th",
                          {
                            colSpan: g.stages.length * 3,
                            className: `${th2} ${GROUP_TONE[(gi + 1) % GROUP_TONE.length]}`,
                            children: g.title,
                          },
                          g.title,
                        ),
                      ),
                      /* @__PURE__ */ jsx41("th", {
                        colSpan: 7,
                        className: `${th2} bg-brand-800`,
                        children: "Production milestones",
                      }),
                      /* @__PURE__ */ jsx41("th", {
                        colSpan: 5,
                        className: `${th2} bg-teal-800`,
                        children: "Shipment",
                      }),
                      /* @__PURE__ */ jsx41("th", {
                        colSpan: 3,
                        className: `${th2} bg-accent-800`,
                        children: "Price ticket / Special",
                      }),
                      /* @__PURE__ */ jsx41("th", {
                        colSpan: COMPLIANCE_COLS.length,
                        className: `${th2} bg-navy-800`,
                        children: "Compliance approvals",
                      }),
                    ],
                  }),
                  /* @__PURE__ */ jsxs36("tr", {
                    className: "bg-navy-800",
                    children: [
                      ["S/L", "PO", "Style No.", "Customer"].map((h, i) =>
                        /* @__PURE__ */ jsx41(
                          "th",
                          {
                            className: `${th2} sticky z-20 bg-navy-800`,
                            style: { left: [0, 42, 130, 218][i] },
                            children: h,
                          },
                          h,
                        ),
                      ),
                      [
                        "Picture",
                        "Description",
                        "Weight",
                        "Color",
                        "Qty",
                        "Unit price",
                        "Value",
                        "Shipment Date",
                        "Factory Ex",
                      ].map((h) =>
                        /* @__PURE__ */ jsx41(
                          "th",
                          { className: `${th2} bg-navy-800`, children: h },
                          h,
                        ),
                      ),
                      SAMPLE_GROUPS.flatMap((g) =>
                        g.stages.map(([, s]) =>
                          /* @__PURE__ */ jsx41(
                            "th",
                            {
                              colSpan: 3,
                              className: `${th2} bg-navy-700`,
                              children: s,
                            },
                            s,
                          ),
                        ),
                      ),
                      [
                        "Yarn Inhoused",
                        "Knitting Start",
                        "Linking Start",
                        "Finishing Start",
                        "Final Insp.",
                        "Ex-factory",
                        "Invoice No",
                      ].map((h) =>
                        /* @__PURE__ */ jsx41(
                          "th",
                          { className: `${th2} bg-navy-800`, children: h },
                          h,
                        ),
                      ),
                      ["Shipped Qty", "Value", "Short", "Excess", "Cancel"].map(
                        (h) =>
                          /* @__PURE__ */ jsx41(
                            "th",
                            { className: `${th2} bg-navy-800`, children: h },
                            h,
                          ),
                      ),
                      [
                        "Price ticket sent",
                        "Price ticket rcvd",
                        "Special Instruction",
                      ].map((h) =>
                        /* @__PURE__ */ jsx41(
                          "th",
                          { className: `${th2} bg-navy-800`, children: h },
                          h,
                        ),
                      ),
                      COMPLIANCE_COLS.map((h) =>
                        /* @__PURE__ */ jsx41(
                          "th",
                          { className: `${th2} bg-navy-800`, children: h },
                          h,
                        ),
                      ),
                    ],
                  }),
                  /* @__PURE__ */ jsxs36("tr", {
                    className: "bg-navy-700",
                    children: [
                      /* @__PURE__ */ jsx41("th", {
                        colSpan: 13,
                        className: th2,
                      }),
                      SAMPLE_GROUPS.flatMap((g) =>
                        g.stages.flatMap(([st]) =>
                          ["Sent", "RCV", "Comment"].map((x) =>
                            /* @__PURE__ */ jsx41(
                              "th",
                              {
                                className: `${th2} bg-navy-700 font-semibold normal-case`,
                                children: x,
                              },
                              st + x,
                            ),
                          ),
                        ),
                      ),
                      /* @__PURE__ */ jsx41("th", {
                        colSpan: 7 + 5 + 3 + COMPLIANCE_COLS.length,
                        className: th2,
                      }),
                    ],
                  }),
                ],
              }),
              /* @__PURE__ */ jsxs36("tbody", {
                children: [
                  view.length === 0 &&
                    /* @__PURE__ */ jsx41("tr", {
                      children: /* @__PURE__ */ jsx41("td", {
                        colSpan: 40,
                        className:
                          "px-4 py-12 text-center text-sm text-ink-400",
                        children: "No orders match.",
                      }),
                    }),
                  view.map((r, i) =>
                    /* @__PURE__ */ jsxs36(
                      "tr",
                      {
                        className: "row-hover animate-fade-in cursor-pointer",
                        title: "Open this order",
                        onClick: () =>
                          navigate(
                            `/app/${module}/order-tracker/${r.order.id}`,
                          ),
                        children: [
                          /* @__PURE__ */ jsx41("td", {
                            className: `${cell} sticky left-0 z-[5] w-[42px] bg-white text-center`,
                            children: i + 1,
                          }),
                          /* @__PURE__ */ jsx41("td", {
                            className: `${cell} sticky z-[5] w-[88px] bg-white font-semibold`,
                            style: { left: 42 },
                            children: /* @__PURE__ */ jsx41("span", {
                              className: "text-brand-700 hover:underline",
                              children: r.order.poNo || r.order.orderNo,
                            }),
                          }),
                          /* @__PURE__ */ jsx41("td", {
                            className: `${cell} sticky z-[5] w-[88px] bg-white font-semibold`,
                            style: { left: 130 },
                            children: r.line.style,
                          }),
                          /* @__PURE__ */ jsx41("td", {
                            className: `${cell} sticky z-[5] w-[110px] bg-white`,
                            style: { left: 218 },
                            children: r.buyerName,
                          }),
                          /* @__PURE__ */ jsx41("td", {
                            className: `${cell} text-center`,
                            children: r.order.itemImage
                              ? /* @__PURE__ */ jsx41("img", {
                                  src: r.order.itemImage,
                                  alt: "",
                                  className:
                                    "mx-auto h-10 w-10 rounded object-cover",
                                })
                              : "",
                          }),
                          /* @__PURE__ */ jsx41("td", {
                            className: `${cell} min-w-48`,
                            children: r.line.item || r.order.itemDescription,
                          }),
                          /* @__PURE__ */ jsx41("td", {
                            className: cell,
                            children: r.order.ogWeight,
                          }),
                          /* @__PURE__ */ jsx41("td", {
                            className: `${cell} font-semibold`,
                            children: r.line.color,
                          }),
                          /* @__PURE__ */ jsx41("td", {
                            className: `${cell} text-right font-semibold tabular-nums`,
                            children: fmtNum(r.line.qty),
                          }),
                          /* @__PURE__ */ jsx41("td", {
                            className: `${cell} text-right tabular-nums`,
                            children: fmtMoney(r.line.unitPrice),
                          }),
                          /* @__PURE__ */ jsx41("td", {
                            className: `${cell} text-right tabular-nums`,
                            children: fmtMoney(r.line.total),
                          }),
                          /* @__PURE__ */ jsx41("td", {
                            className: cell,
                            children: fmtDate(
                              r.line.shipDate || r.order.shipmentDate,
                            ),
                          }),
                          /* @__PURE__ */ jsx41("td", {
                            className: cell,
                            children: fmtDate(r.order.factoryExDate),
                          }),
                          SAMPLE_GROUPS.flatMap((g) =>
                            g.stages.map(([st]) =>
                              /* @__PURE__ */ jsx41(
                                Stage,
                                { s: r.stage[st] },
                                st,
                              ),
                            ),
                          ),
                          [
                            "yarnInhouseDate",
                            "knittingStart",
                            "linkingStart",
                            "finishingStart",
                            "finalInspectionDate",
                            "exFactoryDate",
                          ].map((k) =>
                            /* @__PURE__ */ jsx41(
                              "td",
                              {
                                className: `${cell} text-center`,
                                children: r.plan[k] ? fmtDate(r.plan[k]) : "",
                              },
                              k,
                            ),
                          ),
                          /* @__PURE__ */ jsx41("td", {
                            className: cell,
                            children: r.invoiceNo,
                          }),
                          /* @__PURE__ */ jsx41("td", {
                            className: `${cell} text-right tabular-nums`,
                            children: r.shippedQty || "",
                          }),
                          /* @__PURE__ */ jsx41("td", {
                            className: `${cell} text-right tabular-nums`,
                            children: r.shippedQty
                              ? fmtMoney(r.shippedValue)
                              : "",
                          }),
                          /* @__PURE__ */ jsx41("td", {
                            className: `${cell} text-right tabular-nums ${r.shortQty && r.shippedQty ? "font-bold text-rose-700" : ""}`,
                            children: r.shippedQty ? r.shortQty : "",
                          }),
                          /* @__PURE__ */ jsx41("td", {
                            className: `${cell} text-right tabular-nums ${r.excessQty ? "font-bold text-accent-700" : ""}`,
                            children: r.excessQty || "",
                          }),
                          /* @__PURE__ */ jsx41("td", {
                            className: `${cell} text-right tabular-nums`,
                            children: r.cancelQty || "",
                          }),
                          /* @__PURE__ */ jsx41("td", {
                            className: `${cell} text-center`,
                            children: r.priceTicket?.sent
                              ? fmtDate(r.priceTicket.sent)
                              : "",
                          }),
                          /* @__PURE__ */ jsx41("td", {
                            className: `${cell} text-center`,
                            children: r.priceTicket?.rcv
                              ? fmtDate(r.priceTicket.rcv)
                              : "",
                          }),
                          /* @__PURE__ */ jsx41("td", {
                            className: `${cell} min-w-40`,
                            children: r.first ? r.order.specialInstruction : "",
                          }),
                          COMPLIANCE_COLS.map((c) =>
                            /* @__PURE__ */ jsx41(
                              "td",
                              {
                                className: `${cell} text-center font-semibold ${stageClass(r.comp[c]?.status)}`,
                                children: r.comp[c]
                                  ? r.comp[c].date
                                    ? fmtDate(r.comp[c].date)
                                    : r.comp[c].status
                                  : "",
                              },
                              c,
                            ),
                          ),
                        ],
                      },
                      r.key,
                    ),
                  ),
                ],
              }),
            ],
          }),
        }),
      }),
      /* @__PURE__ */ jsxs36("p", {
        className:
          "no-print mt-3 flex flex-wrap items-center gap-3 text-xs text-ink-500",
        children: [
          /* @__PURE__ */ jsx41("b", {
            children: "Click any row to open that order.",
          }),
          /* @__PURE__ */ jsx41("span", {
            className: "pill bg-brand-100 text-brand-800",
            children: "Apvd",
          }),
          /* @__PURE__ */ jsx41("span", {
            className: "pill bg-accent-100 text-accent-800",
            children: "AWC / Resubmit",
          }),
          /* @__PURE__ */ jsx41("span", {
            className: "pill bg-rose-100 text-rose-800",
            children: "Not Apvd",
          }),
          /* @__PURE__ */ jsx41("span", {
            className: "pill bg-teal-50 text-teal-800",
            children: "Sent / Pending",
          }),
        ],
      }),
    ],
  });
}
var KEYS2, GROUP_TONE, Stage;
var init_OrderTracker = __esm({
  "src/Pages/modules/OrderTracker.jsx"() {
    init_define_import_meta_env();
    init_useCollection();
    init_format();
    init_exporters();
    init_PageHeader();
    init_SearchInput();
    init_Loader();
    init_tracker();
    KEYS2 = [
      "orders",
      "buyers",
      "samples",
      "compliance",
      "productionPlans",
      "shipments",
    ];
    GROUP_TONE = [
      "bg-navy-900",
      "bg-brand-700",
      "bg-teal-700",
      "bg-accent-700",
      "bg-navy-700",
      "bg-brand-800",
      "bg-teal-800",
      "bg-accent-800",
      "bg-navy-800",
    ];
    Stage = ({ s }) =>
      /* @__PURE__ */ jsxs36(Fragment8, {
        children: [
          /* @__PURE__ */ jsx41("td", {
            className:
              "border-b border-r border-ink-100 px-1.5 py-1 text-center text-[11px]",
            children: s?.send ? fmtDate(s.send) : "",
          }),
          /* @__PURE__ */ jsx41("td", {
            className:
              "border-b border-r border-ink-100 px-1.5 py-1 text-center text-[11px]",
            children: s?.rcv ? fmtDate(s.rcv) : "",
          }),
          /* @__PURE__ */ jsx41("td", {
            className: `border-b border-r border-ink-100 px-1.5 py-1 text-center text-[11px] font-bold ${stageClass(s?.comment)}`,
            children: s?.comment || "",
          }),
        ],
      });
  },
});

// src/Pages/modules/OrderCentre.jsx
import { useMemo as useMemo13, useState as useState19 } from "react";
import {
  Link as Link14,
  useNavigate as useNavigate10,
  useParams as useParams9,
} from "react-router-dom";
import { FiFolder, FiPlus as FiPlus5 } from "react-icons/fi";
import { jsx as jsx42, jsxs as jsxs37 } from "react/jsx-runtime";
function OrderCentre() {
  const { module } = useParams9();
  const { user } = useAuth();
  const navigate = useNavigate10();
  const keys = useMemo13(
    () => [
      "orders",
      "buyers",
      ...ORDER_LINKED.filter((e) => can(user.role, e.key, "view")).map(
        (e) => e.key,
      ),
    ],
    [user.role],
  );
  const { data: data2, loading } = useCollections(keys);
  const [q, setQ] = useState19("");
  const [buyer, setBuyer] = useState19("");
  const [status, setStatus] = useState19("");
  const [season, setSeason] = useState19("");
  const rows = useMemo13(() => {
    if (loading) return [];
    const buyers2 = Object.fromEntries(
      (data2.buyers || []).map((b) => [b.id, b]),
    );
    return (data2.orders || [])
      .map((o) => {
        let docs = 0;
        let gaps = missingFields(ORDER_ENTITY, o).length;
        ORDER_LINKED.forEach((e) =>
          (data2[e.key] || []).forEach((r) => {
            if (r.orderId === o.id) {
              docs++;
              gaps += missingFields(e, r).length;
            }
          }),
        );
        return { o, buyerName: buyers2[o.buyerId]?.name || "", docs, gaps };
      })
      .sort((a, b) => (b.o.createdAt || "").localeCompare(a.o.createdAt || ""));
  }, [data2, loading]);
  if (!can(user.role, "orders", "view"))
    return /* @__PURE__ */ jsx42("p", {
      className: "card p-6 text-sm text-rose-600",
      children: "You do not have permission to view orders.",
    });
  if (loading) return /* @__PURE__ */ jsx42(Loader, {});
  const seasons = Array.from(
    new Set(rows.map((r) => r.o.season).filter(Boolean)),
  );
  const view = rows.filter(
    (r) =>
      (!buyer || r.o.buyerId === buyer) &&
      (!status || r.o.status === status) &&
      (!season || r.o.season === season) &&
      (!q ||
        `${r.o.orderNo} ${r.o.poNo} ${r.o.styleNo} ${r.buyerName}`
          .toLowerCase()
          .includes(q.toLowerCase())),
  );
  const th2 = "th whitespace-nowrap";
  return /* @__PURE__ */ jsxs37("div", {
    className: "page-enter",
    children: [
      /* @__PURE__ */ jsx42(PageHeader, {
        icon: "FiFolder",
        title: "All Orders & Documents",
        subtitle: `${rows.length} order(s). Open an order to see every document made for it in one place.`,
        actions:
          can(user.role, "orders", "create") &&
          /* @__PURE__ */ jsxs37(Link14, {
            to: `/app/${module}/orders/new`,
            className: "btn btn-primary",
            children: [/* @__PURE__ */ jsx42(FiPlus5, {}), " New order"],
          }),
      }),
      /* @__PURE__ */ jsxs37("div", {
        className: "card mb-4 flex flex-wrap items-end gap-3 p-4",
        children: [
          /* @__PURE__ */ jsx42(SearchInput, {
            className: "w-64",
            value: q,
            onChange: setQ,
            placeholder: "Order no., PO, style or buyer",
          }),
          /* @__PURE__ */ jsxs37("label", {
            className: "flex flex-col gap-1",
            children: [
              /* @__PURE__ */ jsx42("span", {
                className: "label !mb-0",
                children: "Buyer",
              }),
              /* @__PURE__ */ jsxs37("select", {
                className: "input w-44 py-1.5",
                value: buyer,
                onChange: (e) => setBuyer(e.target.value),
                children: [
                  /* @__PURE__ */ jsx42("option", {
                    value: "",
                    children: "All",
                  }),
                  (data2.buyers || []).map((b) =>
                    /* @__PURE__ */ jsx42(
                      "option",
                      { value: b.id, children: b.name },
                      b.id,
                    ),
                  ),
                ],
              }),
            ],
          }),
          /* @__PURE__ */ jsxs37("label", {
            className: "flex flex-col gap-1",
            children: [
              /* @__PURE__ */ jsx42("span", {
                className: "label !mb-0",
                children: "Season",
              }),
              /* @__PURE__ */ jsxs37("select", {
                className: "input w-36 py-1.5",
                value: season,
                onChange: (e) => setSeason(e.target.value),
                children: [
                  /* @__PURE__ */ jsx42("option", {
                    value: "",
                    children: "All",
                  }),
                  seasons.map((s) =>
                    /* @__PURE__ */ jsx42("option", { children: s }, s),
                  ),
                ],
              }),
            ],
          }),
          /* @__PURE__ */ jsxs37("label", {
            className: "flex flex-col gap-1",
            children: [
              /* @__PURE__ */ jsx42("span", {
                className: "label !mb-0",
                children: "Status",
              }),
              /* @__PURE__ */ jsxs37("select", {
                className: "input w-40 py-1.5",
                value: status,
                onChange: (e) => setStatus(e.target.value),
                children: [
                  /* @__PURE__ */ jsx42("option", {
                    value: "",
                    children: "All",
                  }),
                  [
                    "Draft",
                    "Confirmed",
                    "In Sampling",
                    "In Production",
                    "Shipped",
                    "Closed",
                    "Cancelled",
                  ].map((s) =>
                    /* @__PURE__ */ jsx42("option", { children: s }, s),
                  ),
                ],
              }),
            ],
          }),
          /* @__PURE__ */ jsxs37("div", {
            className: "ml-auto flex gap-5 text-sm",
            children: [
              /* @__PURE__ */ jsxs37("span", {
                children: [
                  "Orders ",
                  /* @__PURE__ */ jsx42("b", { children: view.length }),
                ],
              }),
              /* @__PURE__ */ jsxs37("span", {
                children: [
                  "Qty",
                  " ",
                  /* @__PURE__ */ jsx42("b", {
                    children: fmtNum(
                      view.reduce((s, r) => s + (Number(r.o.totalQty) || 0), 0),
                    ),
                  }),
                ],
              }),
              /* @__PURE__ */ jsxs37("span", {
                children: [
                  "Value",
                  " ",
                  /* @__PURE__ */ jsx42("b", {
                    children: fmtMoney(
                      view.reduce(
                        (s, r) => s + (Number(r.o.totalValue) || 0),
                        0,
                      ),
                    ),
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      /* @__PURE__ */ jsx42("div", {
        className: "card overflow-hidden",
        children:
          view.length === 0
            ? /* @__PURE__ */ jsx42(EmptyState, {
                icon: "FiFolder",
                title: "No order matches",
                text: "Change the filters or create a new order.",
              })
            : /* @__PURE__ */ jsx42("div", {
                className: "table-scroll",
                children: /* @__PURE__ */ jsxs37("table", {
                  className: "w-full min-w-max border-collapse",
                  children: [
                    /* @__PURE__ */ jsx42("thead", {
                      children: /* @__PURE__ */ jsxs37("tr", {
                        children: [
                          /* @__PURE__ */ jsx42("th", {
                            className: th2,
                            children: "Item",
                          }),
                          /* @__PURE__ */ jsx42("th", {
                            className: th2,
                            children: "Order No.",
                          }),
                          /* @__PURE__ */ jsx42("th", {
                            className: th2,
                            children: "Buyer PO",
                          }),
                          /* @__PURE__ */ jsx42("th", {
                            className: th2,
                            children: "Buyer",
                          }),
                          /* @__PURE__ */ jsx42("th", {
                            className: th2,
                            children: "Style",
                          }),
                          /* @__PURE__ */ jsx42("th", {
                            className: `${th2} text-right`,
                            children: "Qty",
                          }),
                          /* @__PURE__ */ jsx42("th", {
                            className: `${th2} text-right`,
                            children: "Value",
                          }),
                          /* @__PURE__ */ jsx42("th", {
                            className: th2,
                            children: "Ship date",
                          }),
                          /* @__PURE__ */ jsx42("th", {
                            className: th2,
                            children: "Status",
                          }),
                          /* @__PURE__ */ jsx42("th", {
                            className: `${th2} text-right`,
                            children: "Documents",
                          }),
                          /* @__PURE__ */ jsx42("th", {
                            className: `${th2} text-right`,
                            children: "Empty fields",
                          }),
                          /* @__PURE__ */ jsx42("th", { className: th2 }),
                        ],
                      }),
                    }),
                    /* @__PURE__ */ jsx42("tbody", {
                      children: view.map(({ o, buyerName, docs, gaps }) =>
                        /* @__PURE__ */ jsxs37(
                          "tr",
                          {
                            className: "row-hover cursor-pointer",
                            onClick: () =>
                              navigate(`/app/${module}/order-centre/${o.id}`),
                            children: [
                              /* @__PURE__ */ jsx42("td", {
                                className: "td",
                                children: /* @__PURE__ */ jsx42(OrderThumb, {
                                  order: o,
                                }),
                              }),
                              /* @__PURE__ */ jsx42("td", {
                                className: "td font-semibold text-brand-700",
                                children: o.orderNo,
                              }),
                              /* @__PURE__ */ jsx42("td", {
                                className: "td",
                                children: o.poNo,
                              }),
                              /* @__PURE__ */ jsx42("td", {
                                className: "td",
                                children: buyerName,
                              }),
                              /* @__PURE__ */ jsx42("td", {
                                className: "td",
                                children: o.styleNo,
                              }),
                              /* @__PURE__ */ jsx42("td", {
                                className: "td text-right tabular-nums",
                                children: fmtNum(o.totalQty),
                              }),
                              /* @__PURE__ */ jsx42("td", {
                                className: "td text-right tabular-nums",
                                children: fmtMoney(o.totalValue, o.currency),
                              }),
                              /* @__PURE__ */ jsx42("td", {
                                className: "td",
                                children: fmtDate(o.shipmentDate),
                              }),
                              /* @__PURE__ */ jsx42("td", {
                                className: "td",
                                children: /* @__PURE__ */ jsx42(Badge, {
                                  value: o.status,
                                }),
                              }),
                              /* @__PURE__ */ jsx42("td", {
                                className: "td text-right font-semibold",
                                children: docs,
                              }),
                              /* @__PURE__ */ jsx42("td", {
                                className: "td text-right",
                                children: gaps
                                  ? /* @__PURE__ */ jsx42("span", {
                                      className: "pill pill-warning",
                                      children: gaps,
                                    })
                                  : /* @__PURE__ */ jsx42("span", {
                                      className: "pill pill-success",
                                      children: "None",
                                    }),
                              }),
                              /* @__PURE__ */ jsx42("td", {
                                className: "td text-right",
                                children: /* @__PURE__ */ jsxs37("span", {
                                  className: "btn btn-outline btn-sm",
                                  children: [
                                    /* @__PURE__ */ jsx42(FiFolder, {}),
                                    " Documents",
                                  ],
                                }),
                              }),
                            ],
                          },
                          o.id,
                        ),
                      ),
                    }),
                  ],
                }),
              }),
      }),
    ],
  });
}
var ORDER_ENTITY;
var init_OrderCentre = __esm({
  "src/Pages/modules/OrderCentre.jsx"() {
    init_define_import_meta_env();
    init_schema();
    init_permissions();
    init_useAuth();
    init_useCollection();
    init_completeness();
    init_format();
    init_Photo();
    init_Badge();
    init_Loader();
    init_PageHeader();
    init_SearchInput();
    init_EmptyState();
    ORDER_ENTITY = ENTITIES.find((e) => e.key === "orders");
  },
});

// src/Pages/modules/lib/TrackerPrintTable.jsx
import { jsx as jsx43, jsxs as jsxs38 } from "react/jsx-runtime";
var MILESTONES, STAGES;
var init_TrackerPrintTable = __esm({
  "src/Pages/modules/lib/TrackerPrintTable.jsx"() {
    init_define_import_meta_env();
    init_format();
    init_tracker();
    MILESTONES = [
      ["yarnInhouseDate", "Yarn in-house"],
      ["knittingStart", "Knitting start"],
      ["linkingStart", "Linking start"],
      ["finishingStart", "Finishing start"],
      ["finalInspectionDate", "Final inspection"],
      ["exFactoryDate", "Ex-factory"],
    ];
    STAGES = SAMPLE_GROUPS.flatMap((g) => g.stages);
  },
});

// src/Pages/modules/OrderTrackerDetail.jsx
import { useMemo as useMemo14 } from "react";
import {
  Link as Link15,
  useNavigate as useNavigate11,
  useParams as useParams10,
} from "react-router-dom";
import {
  FiEdit2 as FiEdit23,
  FiFolder as FiFolder2,
  FiPrinter as FiPrinter5,
} from "react-icons/fi";
import {
  Fragment as Fragment9,
  jsx as jsx44,
  jsxs as jsxs39,
} from "react/jsx-runtime";
function OrderTrackerDetail() {
  const { id, module } = useParams10();
  const { data: data2, loading } = useCollections(KEYS3);
  const rows = useMemo14(
    () =>
      loading ? [] : buildTrackerRows(data2).filter((r) => r.order.id === id),
    [data2, loading, id],
  );
  if (loading) return /* @__PURE__ */ jsx44(Loader, {});
  if (!rows.length)
    return /* @__PURE__ */ jsx44("p", {
      className: "card p-8 text-center text-sm text-ink-500",
      children: "This order is not in the tracker (it may have been deleted).",
    });
  const first = rows[0];
  const o = first.order;
  const ships = (data2.shipments || []).filter((s) => s.orderId === id);
  const qty = rows.reduce((s, r) => s + (Number(r.line.qty) || 0), 0);
  const val = rows.reduce((s, r) => s + (Number(r.line.total) || 0), 0);
  const shipped = rows.reduce((s, r) => s + r.shippedQty, 0);
  const facts = [
    ["Order No.", o.orderNo],
    ["Buyer PO", o.poNo],
    ["Customer", first.buyerName],
    ["Style", o.styleNo],
    ["Season", `${o.season || ""} ${o.year || ""}`.trim()],
    ["Item", o.itemDescription],
    ["Weight", o.ogWeight],
    ["Shipment date", fmtDate(o.shipmentDate)],
    ["Ex-factory date", fmtDate(o.factoryExDate)],
    ["Total quantity", fmtNum(qty)],
    ["Total value", fmtMoney(val, o.currency)],
    ["Shipped so far", fmtNum(shipped)],
  ];
  return /* @__PURE__ */ jsxs39("div", {
    className: "page-enter",
    children: [
      /* @__PURE__ */ jsx44(PageHeader, {
        icon: "FiGrid",
        title: `Order ${o.orderNo} \u2014 tracker details`,
        subtitle: `${first.buyerName} \xB7 PO ${show(o.poNo)}`,
        actions: /* @__PURE__ */ jsxs39(Fragment9, {
          children: [
            /* @__PURE__ */ jsxs39(Link15, {
              to: `/app/${module}/order-centre/${id}`,
              className: "btn btn-outline",
              children: [
                /* @__PURE__ */ jsx44(FiFolder2, {}),
                " All documents",
              ],
            }),
            /* @__PURE__ */ jsxs39(Link15, {
              to: `/app/${module}/orders/${id}`,
              className: "btn btn-outline",
              children: [/* @__PURE__ */ jsx44(FiEdit23, {}), " Order sheet"],
            }),
            /* @__PURE__ */ jsxs39("button", {
              className: "btn btn-navy",
              onClick: () => window.print(),
              children: [
                /* @__PURE__ */ jsx44(FiPrinter5, {}),
                " Print this order",
              ],
            }),
          ],
        }),
      }),
      /* @__PURE__ */ jsxs39("div", {
        className: "print-only mb-2 text-[11px]",
        children: [
          /* @__PURE__ */ jsxs39("b", { children: ["Order ", o.orderNo] }),
          " \xB7 ",
          first.buyerName,
          " \xB7 PO ",
          show(o.poNo),
        ],
      }),
      /* @__PURE__ */ jsxs39(Section, {
        title: "Order summary",
        children: [
          /* @__PURE__ */ jsxs39("div", {
            className: "flex flex-wrap items-start gap-5",
            children: [
              /* @__PURE__ */ jsx44(OrderThumb, {
                order: o,
                className: "h-32 w-32 rounded-xl",
              }),
              /* @__PURE__ */ jsxs39("dl", {
                className:
                  "grid flex-1 grid-cols-2 gap-x-6 gap-y-2 text-sm md:grid-cols-4",
                children: [
                  facts.map(([k, v]) =>
                    /* @__PURE__ */ jsxs39(
                      "div",
                      {
                        children: [
                          /* @__PURE__ */ jsx44("dt", {
                            className: "label !mb-0",
                            children: k,
                          }),
                          /* @__PURE__ */ jsx44("dd", {
                            className: "font-semibold text-ink-900",
                            children: show(v),
                          }),
                        ],
                      },
                      k,
                    ),
                  ),
                  /* @__PURE__ */ jsxs39("div", {
                    children: [
                      /* @__PURE__ */ jsx44("dt", {
                        className: "label !mb-0",
                        children: "Status",
                      }),
                      /* @__PURE__ */ jsx44("dd", {
                        children: /* @__PURE__ */ jsx44(Badge, {
                          value: o.status,
                        }),
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          /* @__PURE__ */ jsxs39("p", {
            className: "mt-3 text-sm",
            children: [
              /* @__PURE__ */ jsx44("b", { children: "Special instruction: " }),
              show(o.specialInstruction),
            ],
          }),
        ],
      }),
      /* @__PURE__ */ jsx44(Section, {
        title: "Order lines",
        children: /* @__PURE__ */ jsx44("div", {
          className: "table-scroll",
          children: /* @__PURE__ */ jsxs39("table", {
            className: "w-full border-collapse",
            children: [
              /* @__PURE__ */ jsx44("thead", {
                children: /* @__PURE__ */ jsx44("tr", {
                  children: [
                    "Style",
                    "Colour",
                    "Item",
                    "Qty",
                    "Unit price",
                    "Value",
                    "Ship date",
                    "Shipped",
                    "Short",
                    "Excess",
                  ].map((h) =>
                    /* @__PURE__ */ jsx44(
                      "th",
                      { className: th, children: h },
                      h,
                    ),
                  ),
                }),
              }),
              /* @__PURE__ */ jsxs39("tbody", {
                children: [
                  rows.map((r) =>
                    /* @__PURE__ */ jsxs39(
                      "tr",
                      {
                        style: { breakInside: "avoid" },
                        children: [
                          /* @__PURE__ */ jsx44("td", {
                            className: td,
                            children: show(r.line.style),
                          }),
                          /* @__PURE__ */ jsx44("td", {
                            className: td,
                            children: show(r.line.color),
                          }),
                          /* @__PURE__ */ jsx44("td", {
                            className: td,
                            children: show(r.line.item || o.itemDescription),
                          }),
                          /* @__PURE__ */ jsx44("td", {
                            className: `${td} text-right`,
                            children: fmtNum(r.line.qty),
                          }),
                          /* @__PURE__ */ jsx44("td", {
                            className: `${td} text-right`,
                            children: fmtMoney(r.line.unitPrice),
                          }),
                          /* @__PURE__ */ jsx44("td", {
                            className: `${td} text-right`,
                            children: fmtMoney(r.line.total),
                          }),
                          /* @__PURE__ */ jsx44("td", {
                            className: td,
                            children: show(
                              fmtDate(r.line.shipDate || o.shipmentDate),
                            ),
                          }),
                          /* @__PURE__ */ jsx44("td", {
                            className: `${td} text-right`,
                            children: fmtNum(r.shippedQty),
                          }),
                          /* @__PURE__ */ jsx44("td", {
                            className: `${td} text-right`,
                            children: r.shippedQty
                              ? fmtNum(r.shortQty)
                              : "\u2014",
                          }),
                          /* @__PURE__ */ jsx44("td", {
                            className: `${td} text-right`,
                            children: r.shippedQty
                              ? fmtNum(r.excessQty)
                              : "\u2014",
                          }),
                        ],
                      },
                      r.key,
                    ),
                  ),
                  /* @__PURE__ */ jsxs39("tr", {
                    children: [
                      /* @__PURE__ */ jsx44("td", {
                        colSpan: 3,
                        className: `${td} bg-ink-100 text-right font-bold`,
                        children: "Total",
                      }),
                      /* @__PURE__ */ jsx44("td", {
                        className: `${td} bg-ink-100 text-right font-bold`,
                        children: fmtNum(qty),
                      }),
                      /* @__PURE__ */ jsx44("td", {
                        className: `${td} bg-ink-100`,
                      }),
                      /* @__PURE__ */ jsx44("td", {
                        className: `${td} bg-ink-100 text-right font-bold`,
                        children: fmtMoney(val),
                      }),
                      /* @__PURE__ */ jsx44("td", {
                        className: `${td} bg-ink-100`,
                      }),
                      /* @__PURE__ */ jsx44("td", {
                        className: `${td} bg-ink-100 text-right font-bold`,
                        children: fmtNum(shipped),
                      }),
                      /* @__PURE__ */ jsx44("td", {
                        colSpan: 2,
                        className: `${td} bg-ink-100`,
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        }),
      }),
      /* @__PURE__ */ jsx44(Section, {
        title: "Samples and approvals",
        children: /* @__PURE__ */ jsx44("div", {
          className: "table-scroll",
          children: /* @__PURE__ */ jsxs39("table", {
            className: "w-full border-collapse",
            children: [
              /* @__PURE__ */ jsx44("thead", {
                children: /* @__PURE__ */ jsx44("tr", {
                  children: [
                    "Group",
                    "Stage",
                    "Sent",
                    "Received by buyer",
                    "Comment / status",
                  ].map((h) =>
                    /* @__PURE__ */ jsx44(
                      "th",
                      { className: th, children: h },
                      h,
                    ),
                  ),
                }),
              }),
              /* @__PURE__ */ jsx44("tbody", {
                children: SAMPLE_GROUPS.flatMap((g) =>
                  g.stages.map(([k, label2]) => {
                    const s = first.stage[k];
                    return /* @__PURE__ */ jsxs39(
                      "tr",
                      {
                        style: { breakInside: "avoid" },
                        children: [
                          /* @__PURE__ */ jsx44("td", {
                            className: td,
                            children: g.title,
                          }),
                          /* @__PURE__ */ jsx44("td", {
                            className: `${td} font-semibold`,
                            children: label2,
                          }),
                          /* @__PURE__ */ jsx44("td", {
                            className: td,
                            children: s?.send ? fmtDate(s.send) : "Not sent",
                          }),
                          /* @__PURE__ */ jsx44("td", {
                            className: td,
                            children: s?.rcv ? fmtDate(s.rcv) : "Not received",
                          }),
                          /* @__PURE__ */ jsx44("td", {
                            className: `${td} font-semibold ${stageClass(s?.comment)}`,
                            children: s?.comment || "No record",
                          }),
                        ],
                      },
                      k,
                    );
                  }),
                ),
              }),
            ],
          }),
        }),
      }),
      /* @__PURE__ */ jsxs39("div", {
        className: "grid gap-5 lg:grid-cols-2",
        children: [
          /* @__PURE__ */ jsx44(Section, {
            title: "Production milestones",
            children: /* @__PURE__ */ jsx44("table", {
              className: "w-full border-collapse",
              children: /* @__PURE__ */ jsx44("tbody", {
                children: MILESTONES.map(([k, label2]) =>
                  /* @__PURE__ */ jsxs39(
                    "tr",
                    {
                      style: { breakInside: "avoid" },
                      children: [
                        /* @__PURE__ */ jsx44("td", {
                          className: `${td} w-1/2 bg-ink-50 font-semibold`,
                          children: label2,
                        }),
                        /* @__PURE__ */ jsx44("td", {
                          className: td,
                          children: first.plan[k]
                            ? fmtDate(first.plan[k])
                            : "Not planned",
                        }),
                      ],
                    },
                    k,
                  ),
                ),
              }),
            }),
          }),
          /* @__PURE__ */ jsx44(Section, {
            title: "Compliance approvals",
            children: /* @__PURE__ */ jsx44("table", {
              className: "w-full border-collapse",
              children: /* @__PURE__ */ jsxs39("tbody", {
                children: [
                  COMPLIANCE_COLS.map((c) =>
                    /* @__PURE__ */ jsxs39(
                      "tr",
                      {
                        style: { breakInside: "avoid" },
                        children: [
                          /* @__PURE__ */ jsx44("td", {
                            className: `${td} w-1/2 bg-ink-50 font-semibold`,
                            children: c,
                          }),
                          /* @__PURE__ */ jsx44("td", {
                            className: `${td} font-semibold ${stageClass(first.comp[c]?.status)}`,
                            children: first.comp[c]
                              ? `${first.comp[c].status}${first.comp[c].date ? ` \xB7 ${fmtDate(first.comp[c].date)}` : ""}`
                              : "No record",
                          }),
                        ],
                      },
                      c,
                    ),
                  ),
                  /* @__PURE__ */ jsxs39("tr", {
                    children: [
                      /* @__PURE__ */ jsx44("td", {
                        className: `${td} bg-ink-50 font-semibold`,
                        children: "Price ticket",
                      }),
                      /* @__PURE__ */ jsx44("td", {
                        className: td,
                        children: first.priceTicket
                          ? `Sent ${first.priceTicket.sent ? fmtDate(first.priceTicket.sent) : "\u2014"} \xB7 Received ${first.priceTicket.rcv ? fmtDate(first.priceTicket.rcv) : "\u2014"}`
                          : "No record",
                      }),
                    ],
                  }),
                ],
              }),
            }),
          }),
        ],
      }),
      /* @__PURE__ */ jsx44(Section, {
        title: "Shipments",
        children:
          ships.length === 0
            ? /* @__PURE__ */ jsx44("p", {
                className: "text-sm text-ink-500",
                children: "No shipment has been recorded for this order yet.",
              })
            : /* @__PURE__ */ jsx44("div", {
                className: "table-scroll",
                children: /* @__PURE__ */ jsxs39("table", {
                  className: "w-full border-collapse",
                  children: [
                    /* @__PURE__ */ jsx44("thead", {
                      children: /* @__PURE__ */ jsx44("tr", {
                        children: [
                          "Shipment",
                          "Invoice",
                          "Ex-factory",
                          "ETD",
                          "ETA",
                          "Shipped qty",
                          "Status",
                        ].map((h) =>
                          /* @__PURE__ */ jsx44(
                            "th",
                            { className: th, children: h },
                            h,
                          ),
                        ),
                      }),
                    }),
                    /* @__PURE__ */ jsx44("tbody", {
                      children: ships.map((s) =>
                        /* @__PURE__ */ jsxs39(
                          "tr",
                          {
                            style: { breakInside: "avoid" },
                            children: [
                              /* @__PURE__ */ jsx44("td", {
                                className: td,
                                children: show(s.shipNo),
                              }),
                              /* @__PURE__ */ jsx44("td", {
                                className: td,
                                children: show(s.invoiceNo),
                              }),
                              /* @__PURE__ */ jsx44("td", {
                                className: td,
                                children: show(fmtDate(s.exFactoryDate)),
                              }),
                              /* @__PURE__ */ jsx44("td", {
                                className: td,
                                children: show(fmtDate(s.etd)),
                              }),
                              /* @__PURE__ */ jsx44("td", {
                                className: td,
                                children: show(fmtDate(s.eta)),
                              }),
                              /* @__PURE__ */ jsx44("td", {
                                className: `${td} text-right`,
                                children: fmtNum(s.shippedQty),
                              }),
                              /* @__PURE__ */ jsx44("td", {
                                className: td,
                                children: show(s.status),
                              }),
                            ],
                          },
                          s.id,
                        ),
                      ),
                    }),
                  ],
                }),
              }),
      }),
    ],
  });
}
var KEYS3, show, th, td, Section;
var init_OrderTrackerDetail = __esm({
  "src/Pages/modules/OrderTrackerDetail.jsx"() {
    init_define_import_meta_env();
    init_useCollection();
    init_format();
    init_Photo();
    init_Badge();
    init_Loader();
    init_PageHeader();
    init_tracker();
    init_TrackerPrintTable();
    init_TrackerPrintTable();
    KEYS3 = [
      "orders",
      "buyers",
      "samples",
      "compliance",
      "productionPlans",
      "shipments",
    ];
    show = (v) => (v === "" || v === null || v === void 0 ? "\u2014" : v);
    th =
      "border border-ink-300 bg-brand-50 px-2 py-1.5 text-left text-[11px] font-bold text-ink-800";
    td = "border border-ink-200 px-2 py-1.5 text-[12px]";
    Section = ({ title, children }) =>
      /* @__PURE__ */ jsxs39("section", {
        className: "card mb-5 break-inside-avoid p-4",
        children: [
          /* @__PURE__ */ jsx44("h3", {
            className:
              "mb-3 border-b-2 border-brand-600 pb-1 font-display text-sm font-extrabold uppercase tracking-wide text-brand-800",
            children: title,
          }),
          children,
        ],
      });
  },
});

// src/Pages/modules/OrderDocuments.jsx
import {
  Fragment as Fragment10,
  useEffect as useEffect17,
  useMemo as useMemo15,
  useState as useState20,
} from "react";
import { Link as Link16, useParams as useParams11 } from "react-router-dom";
import {
  FiArrowLeft as FiArrowLeft5,
  FiEdit2 as FiEdit24,
  FiEye as FiEye3,
  FiPaperclip as FiPaperclip3,
  FiPlus as FiPlus6,
  FiPrinter as FiPrinter6,
} from "react-icons/fi";
import {
  Fragment as Fragment11,
  jsx as jsx45,
  jsxs as jsxs40,
} from "react/jsx-runtime";
function OrderDocuments() {
  const { id, module } = useParams11();
  const { user } = useAuth();
  const { byId, loading } = useCollection("orders");
  const { byId: buyers2 } = useCollection("buyers");
  const [linked, setLinked] = useState20({});
  useEffect17(() => {
    let alive = true;
    const load2 = async () => {
      const r = await repo.linkedToOrder(
        id,
        ORDER_LINKED.map((e) => e.key),
      );
      if (alive) setLinked(r);
    };
    load2();
    const off = bus.on("data", load2);
    return () => {
      alive = false;
      off();
    };
  }, [id]);
  const order = byId[id];
  const orderEntity = getEntity("orders");
  const groups = useMemo15(() => {
    const used = new Set(STAGES2.flatMap((s) => s.keys));
    const rest = ORDER_LINKED.map((e) => e.key).filter((k) => !used.has(k));
    return [
      ...STAGES2,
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
  const attachments = useMemo15(
    () =>
      all.flatMap(({ e, rec }) =>
        allFields(e)
          .filter(
            (f) => (f.type === "file" || f.type === "image") && rec[f.key],
          )
          .map((f) => ({ e, rec, f, v: rec[f.key] })),
      ),
    [all],
  );
  if (loading) return /* @__PURE__ */ jsx45(Loader, {});
  if (!order)
    return /* @__PURE__ */ jsx45("p", {
      className: "card p-8 text-center text-sm text-ink-500",
      children: "This order no longer exists.",
    });
  const orderGaps = missingFields(orderEntity, order);
  const gapCount =
    orderGaps.length +
    all.reduce((n2, { e, rec }) => n2 + missingFields(e, rec).length, 0);
  const th2 = "th whitespace-nowrap";
  return /* @__PURE__ */ jsxs40("div", {
    className: "page-enter",
    children: [
      /* @__PURE__ */ jsx45(PageHeader, {
        icon: "FiFolder",
        title: `Order ${order.orderNo}   documents`,
        subtitle: `${refLabel("orders", order)} \xB7 ${buyers2[order.buyerId]?.name || ""}`,
        actions: /* @__PURE__ */ jsxs40(Fragment11, {
          children: [
            /* @__PURE__ */ jsxs40(Link16, {
              to: `/app/${module}/order-centre`,
              className: "btn btn-outline",
              children: [
                /* @__PURE__ */ jsx45(FiArrowLeft5, {}),
                " All orders",
              ],
            }),
            /* @__PURE__ */ jsxs40(Link16, {
              to: `/app/${module}/orders/${id}`,
              className: "btn btn-outline",
              children: [/* @__PURE__ */ jsx45(FiEye3, {}), " Order sheet"],
            }),
            can(user.role, "orders", "print") &&
              /* @__PURE__ */ jsxs40(Link16, {
                to: `/print-order/${id}`,
                className: "btn btn-navy",
                children: [
                  /* @__PURE__ */ jsx45(FiPrinter6, {}),
                  " Print all documents",
                ],
              }),
          ],
        }),
      }),
      /* @__PURE__ */ jsxs40("div", {
        className: "card mb-5 flex flex-wrap items-start gap-5 p-4",
        children: [
          /* @__PURE__ */ jsx45(OrderThumb, {
            order,
            className: "h-28 w-28 rounded-xl",
          }),
          /* @__PURE__ */ jsx45("dl", {
            className:
              "grid flex-1 grid-cols-2 gap-x-6 gap-y-2 text-sm sm:grid-cols-4",
            children: [
              ["Buyer PO", order.poNo],
              ["Style", order.styleNo],
              ["Season", `${order.season || ""} ${order.year || ""}`.trim()],
              [
                "Status",
                /* @__PURE__ */ jsx45(Badge, { value: order.status }, "s"),
              ],
              ["Quantity", fmtNum(order.totalQty)],
              ["Value", fmtMoney(order.totalValue, order.currency)],
              ["Ship date", fmtDate(order.shipmentDate)],
              ["Ex-factory", fmtDate(order.factoryExDate)],
            ].map(([k, v]) =>
              /* @__PURE__ */ jsxs40(
                "div",
                {
                  children: [
                    /* @__PURE__ */ jsx45("dt", {
                      className: "label !mb-0",
                      children: k,
                    }),
                    /* @__PURE__ */ jsx45("dd", {
                      className: "font-semibold text-ink-900",
                      children: v || "Not provided",
                    }),
                  ],
                },
                k,
              ),
            ),
          }),
          /* @__PURE__ */ jsx45("div", {
            className: "grid grid-cols-3 gap-3 text-center",
            children: [
              ["Documents", all.length + 1],
              ["Attachments", attachments.length],
              ["Empty fields", gapCount],
            ].map(([k, v]) =>
              /* @__PURE__ */ jsxs40(
                "div",
                {
                  className: "rounded-xl bg-ink-50 px-4 py-3",
                  children: [
                    /* @__PURE__ */ jsx45("p", {
                      className:
                        "font-display text-2xl font-extrabold text-ink-900",
                      children: v,
                    }),
                    /* @__PURE__ */ jsx45("p", {
                      className: "text-[11px] text-ink-500",
                      children: k,
                    }),
                  ],
                },
                k,
              ),
            ),
          }),
        ],
      }),
      /* @__PURE__ */ jsx45("div", {
        className: "card mb-5 overflow-hidden",
        children: /* @__PURE__ */ jsx45("div", {
          className: "table-scroll",
          children: /* @__PURE__ */ jsxs40("table", {
            className: "w-full min-w-max border-collapse",
            children: [
              /* @__PURE__ */ jsx45("thead", {
                children: /* @__PURE__ */ jsxs40("tr", {
                  children: [
                    /* @__PURE__ */ jsx45("th", {
                      className: th2,
                      children: "Document",
                    }),
                    /* @__PURE__ */ jsx45("th", {
                      className: th2,
                      children: "Number",
                    }),
                    /* @__PURE__ */ jsx45("th", {
                      className: th2,
                      children: "Date",
                    }),
                    /* @__PURE__ */ jsx45("th", {
                      className: th2,
                      children: "Status",
                    }),
                    /* @__PURE__ */ jsx45("th", {
                      className: th2,
                      children: "Completeness",
                    }),
                    /* @__PURE__ */ jsx45("th", {
                      className: `${th2} text-right`,
                      children: "Action",
                    }),
                  ],
                }),
              }),
              /* @__PURE__ */ jsx45("tbody", {
                children: [
                  {
                    title: "Order",
                    docs: [{ e: orderEntity, rec: order }],
                    missing: [],
                  },
                  ...groups,
                ].map((g) =>
                  g.docs.length === 0
                    ? null
                    : /* @__PURE__ */ jsxs40(
                        Fragment10,
                        {
                          children: [
                            /* @__PURE__ */ jsx45("tr", {
                              children: /* @__PURE__ */ jsx45("td", {
                                colSpan: 6,
                                className:
                                  "bg-accent-50 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-accent-800",
                                children: g.title,
                              }),
                            }),
                            g.docs.map(({ e, rec }) => {
                              const gaps = missingFields(e, rec);
                              return /* @__PURE__ */ jsxs40(
                                "tr",
                                {
                                  className: "row-hover",
                                  children: [
                                    /* @__PURE__ */ jsx45("td", {
                                      className: "td",
                                      children: /* @__PURE__ */ jsxs40("span", {
                                        className:
                                          "flex items-center gap-2 font-semibold",
                                        children: [
                                          /* @__PURE__ */ jsx45(Icon, {
                                            name: e.icon,
                                            size: 15,
                                            className: "text-brand-700",
                                          }),
                                          e.label,
                                        ],
                                      }),
                                    }),
                                    /* @__PURE__ */ jsx45("td", {
                                      className: "td",
                                      children: docNo(e, rec),
                                    }),
                                    /* @__PURE__ */ jsx45("td", {
                                      className: "td",
                                      children: fmtDate(
                                        rec[e.dateField] || rec.createdAt,
                                      ),
                                    }),
                                    /* @__PURE__ */ jsx45("td", {
                                      className: "td",
                                      children: e.statusField
                                        ? /* @__PURE__ */ jsx45(Badge, {
                                            value: rec[e.statusField],
                                          })
                                        : /* @__PURE__ */ jsx45("span", {
                                            className: "text-ink-400",
                                            children: "No status on this form",
                                          }),
                                    }),
                                    /* @__PURE__ */ jsx45("td", {
                                      className: "td",
                                      children: gaps.length
                                        ? /* @__PURE__ */ jsxs40("span", {
                                            className: "pill pill-warning",
                                            title: gaps.join("\n"),
                                            children: [
                                              gaps.length,
                                              " empty fill in",
                                            ],
                                          })
                                        : /* @__PURE__ */ jsx45("span", {
                                            className: "pill pill-success",
                                            children: "Complete",
                                          }),
                                    }),
                                    /* @__PURE__ */ jsxs40("td", {
                                      className:
                                        "td whitespace-nowrap text-right",
                                      children: [
                                        /* @__PURE__ */ jsx45(Link16, {
                                          className: "btn-icon",
                                          to: `/app/${module}/${e.slug}/${rec.id}`,
                                          title: "View",
                                          children: /* @__PURE__ */ jsx45(
                                            FiEye3,
                                            { size: 15 },
                                          ),
                                        }),
                                        can(user.role, e.key, "edit") &&
                                          /* @__PURE__ */ jsx45(Link16, {
                                            className: "btn-icon",
                                            to: `/app/${module}/${e.slug}/${rec.id}/edit`,
                                            title: "Edit",
                                            children: /* @__PURE__ */ jsx45(
                                              FiEdit24,
                                              { size: 15 },
                                            ),
                                          }),
                                        can(user.role, e.key, "print") &&
                                          /* @__PURE__ */ jsx45(Link16, {
                                            className: "btn-icon",
                                            to: `/print/${e.slug}/${rec.id}`,
                                            title: "Print",
                                            children: /* @__PURE__ */ jsx45(
                                              FiPrinter6,
                                              { size: 15 },
                                            ),
                                          }),
                                      ],
                                    }),
                                  ],
                                },
                                `${e.key}-${rec.id}`,
                              );
                            }),
                          ],
                        },
                        g.title,
                      ),
                ),
              }),
            ],
          }),
        }),
      }),
      /* @__PURE__ */ jsxs40("div", {
        className: "grid gap-5 lg:grid-cols-2",
        children: [
          /* @__PURE__ */ jsxs40("section", {
            className: "card p-4",
            children: [
              /* @__PURE__ */ jsx45("h3", {
                className:
                  "mb-3 font-display text-sm font-extrabold text-ink-900",
                children: "Documents not made yet for this order",
              }),
              groups.every((g) => g.missing.length === 0)
                ? /* @__PURE__ */ jsx45("p", {
                    className: "text-sm text-ink-500",
                    children: "Every document type has at least one record.",
                  })
                : groups.map(
                    (g) =>
                      g.missing.length > 0 &&
                      /* @__PURE__ */ jsxs40(
                        "div",
                        {
                          className: "mb-3",
                          children: [
                            /* @__PURE__ */ jsx45("p", {
                              className:
                                "mb-1 text-[11px] font-bold uppercase tracking-wide text-ink-500",
                              children: g.title,
                            }),
                            /* @__PURE__ */ jsx45("div", {
                              className: "flex flex-wrap gap-1.5",
                              children: g.missing.map((e) =>
                                can(user.role, e.key, "create")
                                  ? /* @__PURE__ */ jsxs40(
                                      Link16,
                                      {
                                        to: `/app/${module}/${e.slug}/new?orderId=${id}`,
                                        className: "btn btn-outline btn-sm",
                                        children: [
                                          /* @__PURE__ */ jsx45(FiPlus6, {}),
                                          " ",
                                          e.label,
                                        ],
                                      },
                                      e.key,
                                    )
                                  : /* @__PURE__ */ jsx45(
                                      "span",
                                      {
                                        className: "pill pill-neutral",
                                        children: e.label,
                                      },
                                      e.key,
                                    ),
                              ),
                            }),
                          ],
                        },
                        g.title,
                      ),
                  ),
            ],
          }),
          /* @__PURE__ */ jsxs40("section", {
            className: "card p-4",
            children: [
              /* @__PURE__ */ jsx45("h3", {
                className:
                  "mb-3 font-display text-sm font-extrabold text-ink-900",
                children: "Attached files and pictures",
              }),
              attachments.length === 0
                ? /* @__PURE__ */ jsx45("p", {
                    className: "text-sm text-ink-500",
                    children:
                      "No file or picture is attached to any document of this order.",
                  })
                : /* @__PURE__ */ jsx45("ul", {
                    className: "divide-y divide-ink-50",
                    children: attachments.map(({ e, rec, f, v }) =>
                      /* @__PURE__ */ jsxs40(
                        "li",
                        {
                          className: "flex items-center gap-3 py-2 text-sm",
                          children: [
                            f.type === "image"
                              ? /* @__PURE__ */ jsx45("img", {
                                  src: v,
                                  alt: "",
                                  className:
                                    "h-10 w-10 rounded border border-ink-100 object-cover",
                                })
                              : /* @__PURE__ */ jsx45(FiPaperclip3, {
                                  className: "text-teal-700",
                                }),
                            /* @__PURE__ */ jsxs40("span", {
                              className: "min-w-0 flex-1",
                              children: [
                                /* @__PURE__ */ jsx45("b", {
                                  className: "block truncate",
                                  children:
                                    f.type === "image"
                                      ? f.label
                                      : v.name || f.label,
                                }),
                                /* @__PURE__ */ jsxs40("span", {
                                  className:
                                    "block truncate text-xs text-ink-500",
                                  children: [
                                    e.label,
                                    " ",
                                    docNo(e, rec),
                                    " \xB7 ",
                                    f.label,
                                  ],
                                }),
                              ],
                            }),
                            f.type === "file" &&
                              v.data &&
                              /* @__PURE__ */ jsx45("a", {
                                href: v.data,
                                download: v.name,
                                className: "btn btn-outline btn-sm",
                                children: "Download",
                              }),
                          ],
                        },
                        `${rec.id}-${f.key}`,
                      ),
                    ),
                  }),
            ],
          }),
        ],
      }),
    ],
  });
}
var STAGES2, docNo;
var init_OrderDocuments = __esm({
  "src/Pages/modules/OrderDocuments.jsx"() {
    init_define_import_meta_env();
    init_schema();
    init_permissions();
    init_useAuth();
    init_useCollection();
    init_repo();
    init_bus();
    init_completeness();
    init_format();
    init_FieldInput();
    init_Photo();
    init_Badge();
    init_Icon();
    init_Loader();
    init_PageHeader();
    STAGES2 = [
      {
        title: "Inquiry & costing",
        keys: ["costings", "budgets", "negotiations"],
      },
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
    docNo = (e, r) =>
      (e.autoNo ? r[e.autoNo.field] : "") || (e.display ? e.display(r) : r.id);
  },
});

// src/Pages/modules/PrintOrderPack.jsx
import { useMemo as useMemo16 } from "react";
import {
  useNavigate as useNavigate12,
  useParams as useParams12,
} from "react-router-dom";
import {
  FiArrowLeft as FiArrowLeft6,
  FiPrinter as FiPrinter7,
} from "react-icons/fi";
import { jsx as jsx46, jsxs as jsxs41 } from "react/jsx-runtime";
function PrintOrderPack() {
  const { id } = useParams12();
  const navigate = useNavigate12();
  const { user } = useAuth();
  const company = useCompany();
  const keys = useMemo16(() => {
    const set = /* @__PURE__ */ new Set([
      "orders",
      "buyers",
      "employees",
      "designations",
    ]);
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
  const { data: data2, loading } = useCollections(keys);
  if (loading) return /* @__PURE__ */ jsx46(Loader, {});
  const order = (data2.orders || []).find((o) => o.id === id);
  if (!order)
    return /* @__PURE__ */ jsx46("p", {
      className: "p-8 text-sm text-rose-600",
      children: "Order not found.",
    });
  const lookup = (k) => data2[k] || [];
  const ordered = [
    ...STAGES2.flatMap((s) => s.keys),
    ...ORDER_LINKED.map((e) => e.key),
  ].filter((k, i, a) => a.indexOf(k) === i);
  const docs = [
    { e: getEntity("orders"), rec: order },
    ...ordered
      .map(getEntity)
      .filter((e) => e && can(user.role, e.key, "print"))
      .flatMap((e) =>
        (data2[e.key] || [])
          .filter((r) => r.orderId === id)
          .map((rec) => ({ e, rec })),
      ),
  ].filter(({ e }) => can(user.role, e.key, "print"));
  const label2 = ({ e, rec }) =>
    (e.autoNo ? rec[e.autoNo.field] : "") ||
    (e.display ? e.display(rec) : rec.id);
  return /* @__PURE__ */ jsxs41("div", {
    className: "mx-auto max-w-[210mm] p-4 print:p-0",
    children: [
      /* @__PURE__ */ jsxs41("div", {
        className: "no-print mb-4 flex items-center gap-2",
        children: [
          /* @__PURE__ */ jsxs41("button", {
            className: "btn btn-outline",
            onClick: () => navigate(-1),
            children: [/* @__PURE__ */ jsx46(FiArrowLeft6, {}), " Back"],
          }),
          /* @__PURE__ */ jsxs41("button", {
            className: "btn btn-primary ml-auto",
            onClick: () => window.print(),
            children: [
              /* @__PURE__ */ jsx46(FiPrinter7, {}),
              " Print / Save PDF (",
              docs.length,
              " documents)",
            ],
          }),
        ],
      }),
      /* @__PURE__ */ jsxs41("article", {
        className: "print-doc border border-ink-200 bg-white p-8",
        style: { breakAfter: "page" },
        children: [
          /* @__PURE__ */ jsx46(Letterhead, {}),
          /* @__PURE__ */ jsxs41("div", {
            className:
              "my-3 bg-navy-900 px-3 py-1.5 text-center font-display text-sm font-extrabold tracking-[0.16em] text-white",
            children: ["ORDER FILE ", order.orderNo],
          }),
          /* @__PURE__ */ jsx46("table", {
            className: "mb-4 w-full border-collapse text-[11px]",
            children: /* @__PURE__ */ jsx46("tbody", {
              children: [
                ["Buyer PO", order.poNo],
                ["Style", order.styleNo],
                ["Ship date", fmtDate(order.shipmentDate)],
                ["Status", order.status],
              ].map(([k, v]) =>
                /* @__PURE__ */ jsxs41(
                  "tr",
                  {
                    children: [
                      /* @__PURE__ */ jsx46("td", {
                        className:
                          "w-1/4 border border-ink-300 bg-ink-50 px-2 py-1 font-semibold",
                        children: k,
                      }),
                      /* @__PURE__ */ jsx46("td", {
                        className: "border border-ink-300 px-2 py-1",
                        children: v || "Not provided",
                      }),
                    ],
                  },
                  k,
                ),
              ),
            }),
          }),
          /* @__PURE__ */ jsx46("h4", {
            className:
              "mb-1 border-b-2 border-brand-600 pb-0.5 text-[11px] font-extrabold uppercase tracking-wide text-brand-800",
            children: "Contents",
          }),
          /* @__PURE__ */ jsxs41("table", {
            className: "w-full border-collapse text-[11px]",
            children: [
              /* @__PURE__ */ jsx46("thead", {
                children: /* @__PURE__ */ jsxs41("tr", {
                  children: [
                    /* @__PURE__ */ jsx46("th", {
                      className:
                        "border border-ink-300 bg-brand-50 px-2 py-1 text-left",
                      children: "#",
                    }),
                    /* @__PURE__ */ jsx46("th", {
                      className:
                        "border border-ink-300 bg-brand-50 px-2 py-1 text-left",
                      children: "Document",
                    }),
                    /* @__PURE__ */ jsx46("th", {
                      className:
                        "border border-ink-300 bg-brand-50 px-2 py-1 text-left",
                      children: "Number",
                    }),
                  ],
                }),
              }),
              /* @__PURE__ */ jsx46("tbody", {
                children: docs.map((d, i) =>
                  /* @__PURE__ */ jsxs41(
                    "tr",
                    {
                      children: [
                        /* @__PURE__ */ jsx46("td", {
                          className: "border border-ink-300 px-2 py-0.5",
                          children: i + 1,
                        }),
                        /* @__PURE__ */ jsx46("td", {
                          className: "border border-ink-300 px-2 py-0.5",
                          children: d.e.label,
                        }),
                        /* @__PURE__ */ jsx46("td", {
                          className: "border border-ink-300 px-2 py-0.5",
                          children: label2(d),
                        }),
                      ],
                    },
                    `${d.e.key}-${d.rec.id}`,
                  ),
                ),
              }),
            ],
          }),
          /* @__PURE__ */ jsx46(LetterFooter, {}),
        ],
      }),
      docs.map(({ e, rec }, i) => {
        const blocks = buildBlocks(e, rec, { lookup, company }, "");
        const statusKey = e.statusField;
        return /* @__PURE__ */ jsxs41(
          "article",
          {
            className: "print-doc border border-ink-200 bg-white p-8",
            style: i < docs.length - 1 ? { breakAfter: "page" } : void 0,
            children: [
              /* @__PURE__ */ jsx46(Letterhead, {}),
              /* @__PURE__ */ jsx46("div", {
                className:
                  "my-3 bg-navy-900 px-3 py-1.5 text-center font-display text-sm font-extrabold tracking-[0.16em] text-white",
                children: (e.print?.title || e.plural).toUpperCase(),
              }),
              /* @__PURE__ */ jsx46("table", {
                className: "mb-3 w-full border-collapse text-[11px]",
                children: /* @__PURE__ */ jsx46("tbody", {
                  children: /* @__PURE__ */ jsxs41("tr", {
                    children: [
                      /* @__PURE__ */ jsxs41("td", {
                        className: "w-1/3 border border-ink-300 px-2 py-1",
                        children: [
                          /* @__PURE__ */ jsx46("span", {
                            className: "text-ink-500",
                            children: "Doc No.",
                          }),
                          /* @__PURE__ */ jsx46("br", {}),
                          /* @__PURE__ */ jsx46("b", {
                            children: label2({ e, rec }),
                          }),
                        ],
                      }),
                      /* @__PURE__ */ jsxs41("td", {
                        className: "w-1/3 border border-ink-300 px-2 py-1",
                        children: [
                          /* @__PURE__ */ jsx46("span", {
                            className: "text-ink-500",
                            children: "Date",
                          }),
                          /* @__PURE__ */ jsx46("br", {}),
                          /* @__PURE__ */ jsx46("b", {
                            children: fmtDate(
                              rec[e.dateField] || rec.createdAt,
                            ),
                          }),
                        ],
                      }),
                      /* @__PURE__ */ jsxs41("td", {
                        className: "w-1/3 border border-ink-300 px-2 py-1",
                        children: [
                          /* @__PURE__ */ jsx46("span", {
                            className: "text-ink-500",
                            children: "Status",
                          }),
                          /* @__PURE__ */ jsx46("br", {}),
                          /* @__PURE__ */ jsx46("b", {
                            children:
                              (statusKey && rec[statusKey]) ||
                              "No status on this form",
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
              }),
              /* @__PURE__ */ jsx46(PrintBlocks, { blocks }),
              /* @__PURE__ */ jsx46(SignatureRow, {
                labels: e.print?.signatures || ["Prepared By", "Approved By"],
              }),
              /* @__PURE__ */ jsx46(LetterFooter, {}),
              /* @__PURE__ */ jsxs41("p", {
                className: "mt-1 text-[9px] text-ink-400",
                children: [
                  "Printed ",
                  fmtDateTime(/* @__PURE__ */ new Date().toISOString()),
                  " by ",
                  user?.name,
                  " \xB7 order ",
                  order.orderNo,
                ],
              }),
            ],
          },
          `${e.key}-${rec.id}`,
        );
      }),
    ],
  });
}
var init_PrintOrderPack = __esm({
  "src/Pages/modules/PrintOrderPack.jsx"() {
    init_define_import_meta_env();
    init_schema();
    init_permissions();
    init_useAuth();
    init_useCompany();
    init_useCollection();
    init_format();
    init_Letterhead();
    init_PrintDocument();
    init_printBuilders();
    init_Loader();
    init_OrderDocuments();
  },
});

// src/Pages/modules/TnaBoard.jsx
import { useMemo as useMemo17, useState as useState21 } from "react";
import { Link as Link17, useParams as useParams13 } from "react-router-dom";
import { FiCheck as FiCheck3, FiDownload as FiDownload3 } from "react-icons/fi";
import {
  Fragment as Fragment12,
  jsx as jsx47,
  jsxs as jsxs42,
} from "react/jsx-runtime";
function taskState(t) {
  if (t.actualDate) return "done";
  if (!t.plannedDate) return "ok";
  const d = daysBetween(todayIso(), t.plannedDate);
  return d < 0 ? "late" : d <= 5 ? "soon" : "ok";
}
function TnaBoard() {
  const { module } = useParams13();
  const { user } = useAuth();
  const { push } = useToast();
  const { data: data2, loading } = useCollections(["tna", "orders", "buyers"]);
  const [owner, setOwner] = useState21("");
  const [show2, setShow] = useState21("open");
  const rows = useMemo17(
    () =>
      (data2.tna || []).flatMap((t) =>
        (t.tasks || []).map((task, idx) => ({
          t,
          task,
          idx,
          order: (data2.orders || []).find((o) => o.id === t.orderId),
          state: taskState(task),
        })),
      ),
    [data2],
  );
  if (loading) return /* @__PURE__ */ jsx47(Loader, {});
  const view = rows
    .filter(
      (r) =>
        (!owner || r.task.owner === owner) &&
        (show2 === "all" ||
          (show2 === "late" ? r.state === "late" : r.state !== "done")),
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
      push(`\u201C${r.task.task}\u201D marked done.`, "success");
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
  return /* @__PURE__ */ jsxs42("div", {
    className: "page-enter",
    children: [
      /* @__PURE__ */ jsx47(PageHeader, {
        icon: "FiCalendar",
        title: "TNA Board",
        subtitle:
          "Time & Action   what is late, what is due this week, what is done.",
        actions: /* @__PURE__ */ jsxs42(Fragment12, {
          children: [
            /* @__PURE__ */ jsxs42("button", {
              className: "btn btn-outline",
              onClick: exp,
              children: [/* @__PURE__ */ jsx47(FiDownload3, {}), " Excel"],
            }),
            /* @__PURE__ */ jsx47(Link17, {
              className: "btn btn-primary",
              to: `/app/${module}/tna/new`,
              children: "New TNA",
            }),
          ],
        }),
      }),
      /* @__PURE__ */ jsxs42("div", {
        className: "mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4 stagger",
        children: [
          /* @__PURE__ */ jsx47(StatCard, {
            label: "TNA calendars",
            value: (data2.tna || []).length,
            icon: "FiCalendar",
            tone: "navy",
          }),
          /* @__PURE__ */ jsx47(StatCard, {
            label: "Delayed tasks",
            value: late,
            icon: "FiAlertTriangle",
            tone: "rose",
          }),
          /* @__PURE__ */ jsx47(StatCard, {
            label: "Due within 5 days",
            value: soon,
            icon: "FiClock",
            tone: "accent",
          }),
          /* @__PURE__ */ jsx47(StatCard, {
            label: "Completed",
            value: done,
            icon: "FiCheckCircle",
            tone: "brand",
          }),
        ],
      }),
      /* @__PURE__ */ jsx47("div", {
        className: "mb-5 grid gap-3 md:grid-cols-2 xl:grid-cols-3",
        children: (data2.tna || []).map((t) => {
          const o = (data2.orders || []).find((x) => x.id === t.orderId);
          return /* @__PURE__ */ jsxs42(
            Link17,
            {
              to: `/app/${module}/tna/${t.id}`,
              className: "card card-hover p-4",
              children: [
                /* @__PURE__ */ jsx47("p", {
                  className: "text-xs font-semibold text-accent-700",
                  children: t.tnaNo,
                }),
                /* @__PURE__ */ jsxs42("p", {
                  className: "font-display font-bold",
                  children: [o?.orderNo, " \xB7 ", t.styleNo],
                }),
                /* @__PURE__ */ jsx47("div", {
                  className: "mt-2",
                  children: /* @__PURE__ */ jsx47(ProgressBar, {
                    value: Number(t.progress) || 0,
                    label: "Completed",
                    tone: Number(t.delayed) ? "rose" : "brand",
                  }),
                }),
                Number(t.delayed) > 0 &&
                  /* @__PURE__ */ jsxs42("p", {
                    className: "mt-1.5 text-xs font-semibold text-rose-600",
                    children: [t.delayed, " delayed"],
                  }),
              ],
            },
            t.id,
          );
        }),
      }),
      /* @__PURE__ */ jsxs42("div", {
        className: "card",
        children: [
          /* @__PURE__ */ jsxs42("div", {
            className:
              "no-print flex flex-wrap items-center gap-3 border-b border-ink-100 p-4",
            children: [
              /* @__PURE__ */ jsxs42("label", {
                className: "flex items-center gap-2 text-sm",
                children: [
                  "Show",
                  " ",
                  /* @__PURE__ */ jsxs42("select", {
                    className: "input w-36 py-1.5",
                    value: show2,
                    onChange: (e) => setShow(e.target.value),
                    children: [
                      /* @__PURE__ */ jsx47("option", {
                        value: "open",
                        children: "Open tasks",
                      }),
                      /* @__PURE__ */ jsx47("option", {
                        value: "late",
                        children: "Delayed only",
                      }),
                      /* @__PURE__ */ jsx47("option", {
                        value: "all",
                        children: "All tasks",
                      }),
                    ],
                  }),
                ],
              }),
              /* @__PURE__ */ jsxs42("label", {
                className: "flex items-center gap-2 text-sm",
                children: [
                  "Owner",
                  " ",
                  /* @__PURE__ */ jsxs42("select", {
                    className: "input w-36 py-1.5",
                    value: owner,
                    onChange: (e) => setOwner(e.target.value),
                    children: [
                      /* @__PURE__ */ jsx47("option", {
                        value: "",
                        children: "All",
                      }),
                      [
                        "US Office",
                        "BD Office",
                        "Factory",
                        "Sourcing",
                        "QC",
                        "Accounts",
                        "Buyer",
                      ].map((o) =>
                        /* @__PURE__ */ jsx47("option", { children: o }, o),
                      ),
                    ],
                  }),
                ],
              }),
            ],
          }),
          view.length === 0
            ? /* @__PURE__ */ jsx47(EmptyState, {
                icon: "FiCheckCircle",
                title: "Nothing pending",
                text: "All tasks in this view are complete.",
              })
            : /* @__PURE__ */ jsx47("div", {
                className: "table-scroll",
                children: /* @__PURE__ */ jsxs42("table", {
                  className: "w-full min-w-max border-collapse",
                  children: [
                    /* @__PURE__ */ jsx47("thead", {
                      children: /* @__PURE__ */ jsx47("tr", {
                        children: [
                          "Order",
                          "Style",
                          "Task",
                          "Owner",
                          "Planned",
                          "Days",
                          "Actual",
                          "State",
                          "",
                        ].map((h) =>
                          /* @__PURE__ */ jsx47(
                            "th",
                            { className: "th", children: h },
                            h,
                          ),
                        ),
                      }),
                    }),
                    /* @__PURE__ */ jsx47("tbody", {
                      children: view.map((r) => {
                        const dd = r.task.plannedDate
                          ? daysBetween(todayIso(), r.task.plannedDate)
                          : null;
                        return /* @__PURE__ */ jsxs42(
                          "tr",
                          {
                            className: "row-hover animate-fade-in",
                            children: [
                              /* @__PURE__ */ jsx47("td", {
                                className: "td font-semibold text-brand-700",
                                children: /* @__PURE__ */ jsx47(Link17, {
                                  to: `/app/${module}/tna/${r.t.id}`,
                                  children: r.order?.orderNo,
                                }),
                              }),
                              /* @__PURE__ */ jsx47("td", {
                                className: "td",
                                children: r.order?.styleNo,
                              }),
                              /* @__PURE__ */ jsx47("td", {
                                className: "td min-w-64",
                                children: r.task.task,
                              }),
                              /* @__PURE__ */ jsx47("td", {
                                className: "td",
                                children: r.task.owner,
                              }),
                              /* @__PURE__ */ jsx47("td", {
                                className: "td",
                                children: fmtDate(r.task.plannedDate),
                              }),
                              /* @__PURE__ */ jsx47("td", {
                                className: `td font-semibold ${dd !== null && dd < 0 && !r.task.actualDate ? "text-rose-600" : ""}`,
                                children: r.task.actualDate
                                  ? ""
                                  : dd === null
                                    ? ""
                                    : dd < 0
                                      ? `${-dd}d late`
                                      : `${dd}d left`,
                              }),
                              /* @__PURE__ */ jsx47("td", {
                                className: "td",
                                children: fmtDate(r.task.actualDate),
                              }),
                              /* @__PURE__ */ jsx47("td", {
                                className: "td",
                                children: /* @__PURE__ */ jsx47("span", {
                                  className: `pill ${RAG[r.state]}`,
                                  children: {
                                    done: "Done",
                                    late: "Delayed",
                                    soon: "Due soon",
                                    ok: "On track",
                                  }[r.state],
                                }),
                              }),
                              /* @__PURE__ */ jsx47("td", {
                                className: "td text-right",
                                children:
                                  !r.task.actualDate &&
                                  can(user.role, "tna", "edit") &&
                                  /* @__PURE__ */ jsxs42("button", {
                                    className: "btn btn-outline btn-sm",
                                    onClick: () => complete(r),
                                    children: [
                                      /* @__PURE__ */ jsx47(FiCheck3, {}),
                                      " Done",
                                    ],
                                  }),
                              }),
                            ],
                          },
                          `${r.t.id}-${r.idx}`,
                        );
                      }),
                    }),
                  ],
                }),
              }),
        ],
      }),
    ],
  });
}
var RAG;
var init_TnaBoard = __esm({
  "src/Pages/modules/TnaBoard.jsx"() {
    init_define_import_meta_env();
    init_useCollection();
    init_useAuth();
    init_useToast();
    init_permissions();
    init_repo();
    init_notify();
    init_format();
    init_exporters();
    init_PageHeader();
    init_Loader();
    init_EmptyState();
    init_StatCard();
    init_Charts();
    RAG = {
      done: "bg-brand-100 text-brand-800",
      late: "bg-rose-100 text-rose-800",
      soon: "bg-accent-100 text-accent-800",
      ok: "bg-ink-100 text-ink-700",
    };
  },
});

// src/Pages/modules/QuotationCompare.jsx
import { useMemo as useMemo18, useState as useState22 } from "react";
import { Link as Link18, useParams as useParams14 } from "react-router-dom";
import { FiAward } from "react-icons/fi";
import { jsx as jsx48, jsxs as jsxs43 } from "react/jsx-runtime";
function QuotationCompare() {
  const { module } = useParams14();
  const { user } = useAuth();
  const { push } = useToast();
  const { data: data2, loading } = useCollections([
    "factoryQuotations",
    "orders",
    "factories",
  ]);
  const [orderId, setOrderId] = useState22("");
  const quotes = useMemo18(
    () =>
      (data2.factoryQuotations || []).filter(
        (q) => !orderId || q.orderId === orderId,
      ),
    [data2, orderId],
  );
  if (loading) return /* @__PURE__ */ jsx48(Loader, {});
  const num2 = (v) => Number(v) || 0;
  const priced = quotes.filter((q) => num2(q.quotedPrice) > 0);
  const best = priced.reduce(
    (m, q) => (!m || num2(q.quotedPrice) < num2(m.quotedPrice) ? q : m),
    null,
  );
  const fastest = quotes
    .filter((q) => num2(q.leadTimeDays) > 0)
    .reduce(
      (m, q) => (!m || num2(q.leadTimeDays) < num2(m.leadTimeDays) ? q : m),
      null,
    );
  const select = async (q) => {
    try {
      for (const x of quotes.filter((r) => r.orderId === q.orderId))
        await repo.update(
          "factoryQuotations",
          x.id,
          { status: x.id === q.id ? "Selected" : "Rejected" },
          user,
          { silent: x.id !== q.id },
        );
      await repo.update("orders", q.orderId, { factoryId: q.factoryId }, user);
      push(
        "Factory selected   the order and all linked sheets now show this factory.",
        "success",
      );
    } catch {
      push("Could not select the factory.", "error");
    }
  };
  return /* @__PURE__ */ jsxs43("div", {
    className: "page-enter",
    children: [
      /* @__PURE__ */ jsx48(PageHeader, {
        icon: "FiColumns",
        title: "Factory Quotation Comparison",
        subtitle:
          "Lowest price and shortest lead time are highlighted. Selecting a factory writes it to the order.",
        actions: /* @__PURE__ */ jsx48(Link18, {
          to: `/app/${module}/factory-quotations/new`,
          className: "btn btn-primary",
          children: "New RFQ",
        }),
      }),
      /* @__PURE__ */ jsx48("div", {
        className: "card mb-4 p-4",
        children: /* @__PURE__ */ jsxs43("label", {
          className: "flex max-w-md flex-col gap-1",
          children: [
            /* @__PURE__ */ jsx48("span", {
              className: "label !mb-0",
              children: "Order",
            }),
            /* @__PURE__ */ jsxs43("select", {
              className: "input",
              value: orderId,
              onChange: (e) => setOrderId(e.target.value),
              children: [
                /* @__PURE__ */ jsx48("option", {
                  value: "",
                  children: "All orders",
                }),
                (data2.orders || []).map((o) =>
                  /* @__PURE__ */ jsxs43(
                    "option",
                    { value: o.id, children: [o.orderNo, " \xB7 ", o.styleNo] },
                    o.id,
                  ),
                ),
              ],
            }),
          ],
        }),
      }),
      quotes.length === 0
        ? /* @__PURE__ */ jsx48("div", {
            className: "card",
            children: /* @__PURE__ */ jsx48(EmptyState, {
              icon: "FiColumns",
              title: "No quotations yet",
              text: "Create a Request for Quotation for each candidate factory.",
            }),
          })
        : /* @__PURE__ */ jsx48("div", {
            className: "card table-scroll",
            children: /* @__PURE__ */ jsxs43("table", {
              className: "w-full min-w-max border-collapse",
              children: [
                /* @__PURE__ */ jsx48("thead", {
                  children: /* @__PURE__ */ jsx48("tr", {
                    children: [
                      "Order",
                      "Factory",
                      "Yarn / pc",
                      "CM / pc",
                      "Other / pc",
                      "Quoted price / pc",
                      "Lead time",
                      "MOQ",
                      "Valid until",
                      "Status",
                      "",
                    ].map((h) =>
                      /* @__PURE__ */ jsx48(
                        "th",
                        { className: "th", children: h },
                        h,
                      ),
                    ),
                  }),
                }),
                /* @__PURE__ */ jsx48("tbody", {
                  children: quotes.map((q) => {
                    const o = (data2.orders || []).find(
                      (x) => x.id === q.orderId,
                    );
                    const f = (data2.factories || []).find(
                      (x) => x.id === q.factoryId,
                    );
                    return /* @__PURE__ */ jsxs43(
                      "tr",
                      {
                        className: "row-hover animate-fade-in",
                        children: [
                          /* @__PURE__ */ jsxs43("td", {
                            className: "td font-semibold text-brand-700",
                            children: [o?.orderNo, " \xB7 ", q.styleNo],
                          }),
                          /* @__PURE__ */ jsx48("td", {
                            className: "td font-semibold",
                            children: f?.name,
                          }),
                          /* @__PURE__ */ jsx48("td", {
                            className: "td",
                            children: fmtMoney(q.yarnCost),
                          }),
                          /* @__PURE__ */ jsx48("td", {
                            className: "td",
                            children: fmtMoney(q.cmCost),
                          }),
                          /* @__PURE__ */ jsx48("td", {
                            className: "td",
                            children: fmtMoney(q.otherCost),
                          }),
                          /* @__PURE__ */ jsxs43("td", {
                            className: `td font-bold ${best?.id === q.id ? "bg-brand-50 text-brand-700" : ""}`,
                            children: [
                              fmtMoney(q.quotedPrice),
                              " ",
                              best?.id === q.id &&
                                /* @__PURE__ */ jsxs43("span", {
                                  className: "pill pill-success ml-1",
                                  children: [
                                    /* @__PURE__ */ jsx48(FiAward, {}),
                                    " lowest",
                                  ],
                                }),
                            ],
                          }),
                          /* @__PURE__ */ jsx48("td", {
                            className: `td ${fastest?.id === q.id ? "bg-accent-50 font-bold text-accent-700" : ""}`,
                            children: q.leadTimeDays
                              ? `${q.leadTimeDays} days`
                              : " ",
                          }),
                          /* @__PURE__ */ jsx48("td", {
                            className: "td",
                            children: q.moq || " ",
                          }),
                          /* @__PURE__ */ jsx48("td", {
                            className: "td",
                            children: fmtDate(q.validUntil),
                          }),
                          /* @__PURE__ */ jsx48("td", {
                            className: "td",
                            children: /* @__PURE__ */ jsx48(Badge, {
                              value: q.status,
                            }),
                          }),
                          /* @__PURE__ */ jsx48("td", {
                            className: "td text-right",
                            children:
                              q.status !== "Selected" &&
                              /* @__PURE__ */ jsx48("button", {
                                className: "btn btn-primary btn-sm",
                                onClick: () => select(q),
                                children: "Select",
                              }),
                          }),
                        ],
                      },
                      q.id,
                    );
                  }),
                }),
              ],
            }),
          }),
    ],
  });
}
var init_QuotationCompare = __esm({
  "src/Pages/modules/QuotationCompare.jsx"() {
    init_define_import_meta_env();
    init_useCollection();
    init_useAuth();
    init_useToast();
    init_repo();
    init_format();
    init_PageHeader();
    init_Loader();
    init_Badge();
    init_EmptyState();
  },
});

// src/Pages/modules/DocumentsCenter.jsx
import { useMemo as useMemo19, useState as useState23 } from "react";
import { Link as Link19, useParams as useParams15 } from "react-router-dom";
import {
  FiPlus as FiPlus7,
  FiList,
  FiPrinter as FiPrinter8,
} from "react-icons/fi";
import { jsx as jsx49, jsxs as jsxs44 } from "react/jsx-runtime";
function DocumentsCenter() {
  const { module } = useParams15();
  const { user } = useAuth();
  const [q, setQ] = useState23("");
  const list = useMemo19(
    () =>
      ENTITIES.filter(
        (e) =>
          can(user.role, e.key, "view") &&
          (!q ||
            `${e.plural} ${e.label}`.toLowerCase().includes(q.toLowerCase())),
      ),
    [user, q],
  );
  const printable =
    list.filter((e) => e.print?.title).length +
    list.reduce((n2, e) => n2 + (e.printVariants?.length || 0), 0);
  return /* @__PURE__ */ jsxs44("div", {
    className: "page-enter",
    children: [
      /* @__PURE__ */ jsx49(PageHeader, {
        icon: "FiPrinter",
        title: "Forms & Documents",
        subtitle: `${list.length} forms \xB7 ${printable} printable documents   every one prints on the Farriz letterhead.`,
        actions: /* @__PURE__ */ jsx49(SearchInput, {
          className: "w-64",
          value: q,
          onChange: setQ,
          placeholder: "Find a form\u2026",
        }),
      }),
      /* @__PURE__ */ jsx49("div", {
        className: "space-y-6",
        children: GROUPS.map(([mk, title]) => {
          const items = list.filter((e) => e.module === mk);
          if (!items.length) return null;
          return /* @__PURE__ */ jsxs44(
            "section",
            {
              children: [
                /* @__PURE__ */ jsx49("h2", {
                  className:
                    "mb-2 font-display text-sm font-extrabold uppercase tracking-wide text-accent-700",
                  children: title,
                }),
                /* @__PURE__ */ jsx49("div", {
                  className: "grid gap-3 sm:grid-cols-2 xl:grid-cols-3 stagger",
                  children: items.map((e) =>
                    /* @__PURE__ */ jsxs44(
                      "div",
                      {
                        className: "card card-hover flex items-start gap-3 p-4",
                        children: [
                          /* @__PURE__ */ jsx49("span", {
                            className:
                              "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700",
                            children: /* @__PURE__ */ jsx49(Icon, {
                              name: e.icon,
                              size: 19,
                            }),
                          }),
                          /* @__PURE__ */ jsxs44("div", {
                            className: "min-w-0 flex-1",
                            children: [
                              /* @__PURE__ */ jsx49("p", {
                                className:
                                  "truncate font-display text-sm font-bold",
                                children: e.plural,
                              }),
                              /* @__PURE__ */ jsxs44("p", {
                                className: "truncate text-[11px] text-ink-500",
                                children: [
                                  e.print?.title || "Form",
                                  e.printVariants
                                    ? ` + ${e.printVariants.map((v) => v.label).join(", ")}`
                                    : "",
                                ],
                              }),
                              /* @__PURE__ */ jsxs44("div", {
                                className: "mt-2 flex flex-wrap gap-1.5",
                                children: [
                                  /* @__PURE__ */ jsxs44(Link19, {
                                    to: `/app/${module}/${e.slug}`,
                                    className: "btn btn-outline btn-sm",
                                    children: [
                                      /* @__PURE__ */ jsx49(FiList, {}),
                                      " Open",
                                    ],
                                  }),
                                  can(user.role, e.key, "create") &&
                                    /* @__PURE__ */ jsxs44(Link19, {
                                      to: `/app/${module}/${e.slug}/new`,
                                      className: "btn btn-primary btn-sm",
                                      children: [
                                        /* @__PURE__ */ jsx49(FiPlus7, {}),
                                        " New form",
                                      ],
                                    }),
                                  can(user.role, e.key, "print") &&
                                    /* @__PURE__ */ jsxs44("span", {
                                      className: "pill pill-info",
                                      children: [
                                        /* @__PURE__ */ jsx49(FiPrinter8, {}),
                                        " printable",
                                      ],
                                    }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      },
                      e.key,
                    ),
                  ),
                }),
              ],
            },
            mk,
          );
        }),
      }),
    ],
  });
}
var GROUPS;
var init_DocumentsCenter = __esm({
  "src/Pages/modules/DocumentsCenter.jsx"() {
    init_define_import_meta_env();
    init_schema();
    init_permissions();
    init_useAuth();
    init_PageHeader();
    init_SearchInput();
    init_Icon();
    GROUPS = [
      ["us", "US Office"],
      ["bd", "BD Office"],
      ["factory", "Factory"],
      ["accounts", "Accounts & Bank"],
      ["hr", "HR & Payroll"],
      ["masters", "Master data"],
      ["admin", "Administration"],
    ];
  },
});

// src/Pages/modules/Reports.jsx
import { useMemo as useMemo20, useState as useState24 } from "react";
import {
  FiDownload as FiDownload4,
  FiPrinter as FiPrinter9,
} from "react-icons/fi";
import {
  Fragment as Fragment13,
  jsx as jsx50,
  jsxs as jsxs45,
} from "react/jsx-runtime";
function Reports() {
  const { user } = useAuth();
  const { data: data2, loading } = useCollections(KEYS4);
  const avail = REPORTS.filter((r) => can(user.role, r.entity, "view"));
  const [sel, setSel] = useState24(avail[0]?.key);
  const [from, setFrom] = useState24("");
  const [to, setTo] = useState24("");
  const rep = avail.find((r) => r.key === sel) || avail[0];
  const rows = useMemo20(
    () =>
      rep && !loading
        ? rep.rows(Object.fromEntries(KEYS4.map((k) => [k, data2[k] || []])), {
            from,
            to,
          })
        : [],
    [rep, data2, loading, from, to],
  );
  if (loading) return /* @__PURE__ */ jsx50(Loader, {});
  if (!rep)
    return /* @__PURE__ */ jsx50("p", {
      className: "card p-6 text-sm text-ink-500",
      children: "No reports available for your role.",
    });
  return /* @__PURE__ */ jsxs45("div", {
    className: "page-enter",
    children: [
      /* @__PURE__ */ jsx50(PageHeader, {
        icon: "FiBarChart2",
        title: "Reports",
        subtitle: `${avail.length} reports available to you`,
      }),
      /* @__PURE__ */ jsxs45("div", {
        className: "grid gap-4 lg:grid-cols-[16rem_1fr]",
        children: [
          /* @__PURE__ */ jsx50("nav", {
            className: "no-print card h-fit p-2",
            children: avail.map((r) =>
              /* @__PURE__ */ jsxs45(
                "button",
                {
                  onClick: () => setSel(r.key),
                  className: `flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm font-medium transition-all duration-200 ${rep.key === r.key ? "bg-brand-600 text-white" : "text-ink-700 hover:translate-x-0.5 hover:bg-brand-50"}`,
                  children: [
                    /* @__PURE__ */ jsx50(Icon, { name: r.icon, size: 16 }),
                    r.label,
                  ],
                },
                r.key,
              ),
            ),
          }),
          /* @__PURE__ */ jsxs45("div", {
            className: "card min-w-0",
            children: [
              /* @__PURE__ */ jsxs45("div", {
                className:
                  "no-print flex flex-wrap items-end gap-3 border-b border-ink-100 p-4",
                children: [
                  /* @__PURE__ */ jsxs45("h2", {
                    className: "mr-auto font-display text-base font-extrabold",
                    children: [
                      rep.label,
                      " ",
                      /* @__PURE__ */ jsxs45("span", {
                        className: "text-sm font-medium text-ink-400",
                        children: ["\xB7 ", rows.length, " row(s)"],
                      }),
                    ],
                  }),
                  rep.dated &&
                    /* @__PURE__ */ jsxs45(Fragment13, {
                      children: [
                        /* @__PURE__ */ jsxs45("label", {
                          className: "flex flex-col gap-1",
                          children: [
                            /* @__PURE__ */ jsx50("span", {
                              className: "label !mb-0",
                              children: "From",
                            }),
                            /* @__PURE__ */ jsx50("input", {
                              type: "date",
                              className: "input py-1.5",
                              value: from,
                              onChange: (e) => setFrom(e.target.value),
                            }),
                          ],
                        }),
                        /* @__PURE__ */ jsxs45("label", {
                          className: "flex flex-col gap-1",
                          children: [
                            /* @__PURE__ */ jsx50("span", {
                              className: "label !mb-0",
                              children: "To",
                            }),
                            /* @__PURE__ */ jsx50("input", {
                              type: "date",
                              className: "input py-1.5",
                              value: to,
                              onChange: (e) => setTo(e.target.value),
                            }),
                          ],
                        }),
                      ],
                    }),
                  /* @__PURE__ */ jsxs45("button", {
                    className: "btn btn-outline",
                    onClick: () => exportCsv(rep.key, rep.cols, rows),
                    children: [/* @__PURE__ */ jsx50(FiDownload4, {}), " CSV"],
                  }),
                  /* @__PURE__ */ jsxs45("button", {
                    className: "btn btn-outline",
                    onClick: () =>
                      exportXlsx(rep.key, rep.cols, rows, rep.label),
                    children: [
                      /* @__PURE__ */ jsx50(FiDownload4, {}),
                      " Excel",
                    ],
                  }),
                  /* @__PURE__ */ jsxs45("button", {
                    className: "btn btn-navy",
                    onClick: () => window.print(),
                    children: [/* @__PURE__ */ jsx50(FiPrinter9, {}), " Print"],
                  }),
                ],
              }),
              /* @__PURE__ */ jsxs45("p", {
                className: "print-only px-1 pb-2 text-xs font-bold",
                children: [
                  rep.label,
                  from || to
                    ? ` \xB7 ${from ? fmtDate(from) : "\u2026"} to ${to ? fmtDate(to) : "\u2026"}`
                    : "",
                ],
              }),
              rows.length === 0
                ? /* @__PURE__ */ jsx50(EmptyState, {
                    icon: "FiBarChart2",
                    title: "No data for this report",
                    text: "Change the date range or add records.",
                  })
                : /* @__PURE__ */ jsx50("div", {
                    className: "table-scroll",
                    children: /* @__PURE__ */ jsxs45("table", {
                      className: "w-full min-w-max border-collapse",
                      children: [
                        /* @__PURE__ */ jsx50("thead", {
                          children: /* @__PURE__ */ jsxs45("tr", {
                            children: [
                              /* @__PURE__ */ jsx50("th", {
                                className: "th",
                                children: "SL",
                              }),
                              rep.cols.map((c) =>
                                /* @__PURE__ */ jsx50(
                                  "th",
                                  { className: "th", children: c },
                                  c,
                                ),
                              ),
                            ],
                          }),
                        }),
                        /* @__PURE__ */ jsx50("tbody", {
                          children: rows.map((r, i) =>
                            /* @__PURE__ */ jsxs45(
                              "tr",
                              {
                                className: "row-hover",
                                children: [
                                  /* @__PURE__ */ jsx50("td", {
                                    className: "td text-xs text-ink-400",
                                    children: i + 1,
                                  }),
                                  r.map((c, k) =>
                                    /* @__PURE__ */ jsx50(
                                      "td",
                                      {
                                        className: "td",
                                        children:
                                          c === void 0 || c === null || c === ""
                                            ? /* @__PURE__ */ jsx50("span", {
                                                className: "text-ink-300",
                                                children: " ",
                                              })
                                            : String(c),
                                      },
                                      k,
                                    ),
                                  ),
                                ],
                              },
                              i,
                            ),
                          ),
                        }),
                      ],
                    }),
                  }),
            ],
          }),
        ],
      }),
    ],
  });
}
var KEYS4, inRange, nm, REPORTS;
var init_Reports = __esm({
  "src/Pages/modules/Reports.jsx"() {
    init_define_import_meta_env();
    init_useCollection();
    init_useAuth();
    init_permissions();
    init_exporters();
    init_format();
    init_helpers();
    init_PageHeader();
    init_Loader();
    init_EmptyState();
    init_Icon();
    init_finance();
    KEYS4 = [
      "orders",
      "buyers",
      "suppliers",
      "users",
      "factories",
      "samples",
      "shipments",
      "costings",
      "tna",
      "dailyProduction",
      "creditVouchers",
      "debitVouchers",
      "purchaseOrders",
      "accessoriesOrders",
      "commissionInvoices",
      "inspections",
      "employees",
      "designations",
      "salaries",
      "attendance",
      "leaves",
      "compliance",
      "bankAccounts",
      "cashAdjustments",
      "bankTransactions",
    ];
    inRange = (d, { from, to }) =>
      (!from || String(d || "") >= from) && (!to || String(d || "") <= to);
    nm = (list, id, k = "name") => list?.find((x) => x.id === id)?.[k] || " ";
    REPORTS = [
      {
        key: "order",
        label: "Order Report",
        icon: "FiShoppingCart",
        entity: "orders",
        dated: true,
        cols: [
          "Date",
          "Order No.",
          "PO",
          "Party",
          "Merchandiser",
          "Style",
          "Dept",
          "GSM",
          "Shipment Mode",
          "Payment Mode",
          "Year",
          "Season",
          "Qty",
          "Value",
          "Status",
        ],
        rows: (d, f) =>
          d.orders
            .filter((o) =>
              inRange(o.contractDate || o.createdAt?.slice(0, 10), f),
            )
            .map((o) => [
              fmtDate(o.contractDate || o.createdAt),
              o.orderNo,
              o.poNo,
              nm(d.buyers, o.buyerId),
              nm(d.users, o.bdMerchandiserId),
              o.styleNo,
              o.dept,
              o.gsm,
              o.shipmentMode,
              o.paymentMode,
              o.year,
              o.season,
              fmtNum(o.totalQty),
              fmtMoney(o.totalValue),
              o.status,
            ]),
      },
      {
        key: "transaction",
        label: "Transaction Report",
        icon: "FiRepeat",
        entity: "creditVouchers",
        dated: true,
        cols: [
          "Date",
          "Voucher No.",
          "Party Name",
          "Party Type",
          "Voucher Type",
          "Payment Method",
          "Payment Type",
          "Amount",
          "Created By",
          "Remarks",
        ],
        rows: (d, f) =>
          [
            ...d.creditVouchers.map((v) => ({
              ...v,
              t: "Credit",
              date: v.billDate,
            })),
            ...d.debitVouchers.map((v) => ({
              ...v,
              t: "Debit",
              date: v.billDate,
            })),
          ]
            .filter((v) => inRange(v.date, f))
            .sort((a, b) => (a.date || "").localeCompare(b.date || ""))
            .map((v) => [
              fmtDate(v.date),
              v.billNo,
              nm(
                v.partyType === "Supplier" ? d.suppliers : d.buyers,
                v.partyId,
              ),
              v.partyType,
              `${v.t} Voucher`,
              v.paymentMethod,
              v.paymentType,
              `${v.t === "Credit" ? "+" : "\u2212"}${fmtMoney(v.amount)}`,
              v.createdByName,
              v.remarks,
            ]),
      },
      {
        key: "production",
        label: "Production Report",
        icon: "FiActivity",
        entity: "dailyProduction",
        dated: true,
        cols: [
          "Date",
          "Order",
          "Style",
          "Line",
          "Stage",
          "Daily",
          "Total",
          "Balance",
          "Remarks",
        ],
        rows: (d, f) =>
          d.dailyProduction
            .filter((p) => inRange(p.date, f))
            .flatMap((p) =>
              (p.stages || []).map((s) => [
                fmtDate(p.date),
                nm(d.orders, p.orderId, "orderNo"),
                p.styleNo,
                p.line,
                s.stage,
                fmtNum(s.daily),
                fmtNum(s.total),
                fmtNum(Math.max(0, num(p.totalQty) - num(s.total))),
                s.remarks,
              ]),
            ),
      },
      {
        key: "sales",
        label: "Sales Invoice Report",
        icon: "FiFileText",
        entity: "shipments",
        dated: true,
        cols: [
          "Date",
          "Invoice No.",
          "Party",
          "Order",
          "Total Bill",
          "Total Paid",
          "Total Due",
          "Status",
        ],
        rows: (d, f) =>
          d.shipments
            .filter((s) => inRange(s.invoiceDate, f))
            .map((s) => {
              const paid = d.creditVouchers
                .filter(
                  (v) =>
                    v.orderId === s.orderId &&
                    v.paymentType !== "Advance Payment",
                )
                .reduce((a, v) => a + num(v.amount), 0);
              const bill = num(s.shippedValue);
              return [
                fmtDate(s.invoiceDate),
                s.invoiceNo,
                nm(d.buyers, s.buyerId),
                nm(d.orders, s.orderId, "orderNo"),
                fmtMoney(bill),
                fmtMoney(Math.min(paid, bill)),
                fmtMoney(Math.max(0, bill - paid)),
                bill - paid <= 0 ? "Paid" : paid > 0 ? "Partial" : "Unpaid",
              ];
            }),
      },
      {
        key: "purchase",
        label: "Purchase Invoice Report",
        icon: "FiShoppingBag",
        entity: "purchaseOrders",
        dated: true,
        cols: [
          "Date",
          "Invoice / PO",
          "Supplier",
          "Category",
          "Total Bill",
          "Status",
        ],
        rows: (d, f) =>
          [
            ...d.purchaseOrders.map((p) => [
              p.orderDate,
              p.poNo,
              nm(d.suppliers, p.supplierId),
              p.category,
              p.totalAmount,
              p.status,
            ]),
            ...d.accessoriesOrders.map((a) => [
              a.date,
              a.invoiceNo,
              nm(d.suppliers, a.supplierId),
              "Accessories",
              a.ttlAmount,
              "Ordered",
            ]),
          ]
            .filter((r) => inRange(r[0], f))
            .map((r) => [
              fmtDate(r[0]),
              r[1],
              r[2],
              r[3],
              fmtMoney(r[4]),
              r[5],
            ]),
      },
      {
        key: "buyerDue",
        label: "Buyer Due List",
        icon: "FiAlertCircle",
        entity: "buyers",
        cols: [
          "Party Name",
          "Phone",
          "Country",
          "Total Bill",
          "Pay Amount",
          "Advance",
          "Due Amount",
        ],
        rows: (d) =>
          partyTotals(d).buyers.map((p) => [
            p.name,
            p.phone,
            p.country,
            fmtMoney(p.totalBill),
            fmtMoney(p.pay),
            fmtMoney(p.advance),
            fmtMoney(p.due),
          ]),
      },
      {
        key: "supplierDue",
        label: "Supplier Due List",
        icon: "FiAlertCircle",
        entity: "suppliers",
        cols: [
          "Party Name",
          "Phone",
          "Country",
          "Total Bill",
          "Pay Amount",
          "Advance",
          "Due Amount",
        ],
        rows: (d) =>
          partyTotals(d).suppliers.map((p) => [
            p.name,
            p.phone,
            p.country,
            fmtMoney(p.totalBill),
            fmtMoney(p.pay),
            fmtMoney(p.advance),
            fmtMoney(p.due),
          ]),
      },
      {
        key: "sample",
        label: "Sample Status Report",
        icon: "FiBox",
        entity: "samples",
        dated: true,
        cols: [
          "Sample No.",
          "Order",
          "Style",
          "Stage",
          "Sent",
          "Buyer RCV",
          "Days waiting",
          "Comment",
          "Status",
          "AWB",
        ],
        rows: (d, f) =>
          d.samples
            .filter((s) => inRange(s.sendDate || s.createdAt?.slice(0, 10), f))
            .map((s) => [
              s.sampleNo,
              nm(d.orders, s.orderId, "orderNo"),
              s.styleNo,
              s.stage,
              fmtDate(s.sendDate),
              fmtDate(s.buyerRcvDate),
              s.sendDate && !s.buyerRcvDate
                ? daysBetween(s.sendDate, todayIso())
                : "",
              s.comment,
              s.status,
              s.awbNo,
            ]),
      },
      {
        key: "shipment",
        label: "Shipment Report",
        icon: "FiTruck",
        entity: "shipments",
        dated: true,
        cols: [
          "Ship No.",
          "Invoice",
          "Order",
          "Buyer",
          "Shipped Qty",
          "Short",
          "Excess",
          "Cancel",
          "Value",
          "ETD",
          "ETA",
          "Docs",
          "Status",
        ],
        rows: (d, f) =>
          d.shipments
            .filter((s) => inRange(s.exFactoryDate || s.invoiceDate, f))
            .map((s) => [
              s.shipNo,
              s.invoiceNo,
              nm(d.orders, s.orderId, "orderNo"),
              nm(d.buyers, s.buyerId),
              fmtNum(s.shippedQty),
              fmtNum(s.shortQty),
              fmtNum(s.excessQty),
              fmtNum(s.cancelQty),
              fmtMoney(s.shippedValue),
              fmtDate(s.etd),
              fmtDate(s.eta),
              s.docsStatus,
              s.status,
            ]),
      },
      {
        key: "costing",
        label: "Costing Summary",
        icon: "FiDollarSign",
        entity: "costings",
        dated: true,
        cols: [
          "Costing No.",
          "Order",
          "Style",
          "Version",
          "Cost / pc",
          "FOB / pc",
          "FOB / dz",
          "Commission / pc",
          "Status",
        ],
        rows: (d, f) =>
          d.costings
            .filter((c) => inRange(c.date, f))
            .map((c) => [
              c.costNo,
              nm(d.orders, c.orderId, "orderNo"),
              c.styleNo,
              c.version,
              fmtMoney(c.subtotalPerPc),
              fmtMoney(c.fobPerPc),
              fmtMoney(c.fobPerDz),
              fmtMoney(c.commissionPerPc),
              c.status,
            ]),
      },
      {
        key: "tnaDelay",
        label: "TNA Delay Report",
        icon: "FiCalendar",
        entity: "tna",
        cols: ["Order", "Style", "Task", "Owner", "Planned", "Days late"],
        rows: (d) =>
          d.tna.flatMap((t) =>
            (t.tasks || [])
              .filter(
                (x) =>
                  !x.actualDate && x.plannedDate && x.plannedDate < todayIso(),
              )
              .map((x) => [
                nm(d.orders, t.orderId, "orderNo"),
                t.styleNo,
                x.task,
                x.owner,
                fmtDate(x.plannedDate),
                daysBetween(x.plannedDate, todayIso()),
              ]),
          ),
      },
      {
        key: "inspection",
        label: "Inspection Summary",
        icon: "FiSearch",
        entity: "inspections",
        dated: true,
        cols: [
          "Inspection",
          "Date",
          "Order",
          "Type",
          "Lot",
          "Defects",
          "Result",
        ],
        rows: (d, f) =>
          d.inspections
            .filter((i) => inRange(i.date, f))
            .map((i) => [
              i.inspNo,
              fmtDate(i.date),
              nm(d.orders, i.orderId, "orderNo"),
              i.type,
              fmtNum(i.lotSize),
              fmtNum(i.totalDefects),
              i.result,
            ]),
      },
      {
        key: "employee",
        label: "Employee List",
        icon: "FiUsers",
        entity: "employees",
        cols: [
          "ID",
          "Name",
          "Designation",
          "Department",
          "Joining",
          "Phone",
          "Gross salary",
          "Status",
        ],
        rows: (d) =>
          d.employees.map((e) => [
            e.empCode,
            e.name,
            nm(d.designations, e.designationId),
            e.department,
            fmtDate(e.joiningDate),
            e.phone,
            fmtMoney(e.grossSalary, "BDT"),
            e.status,
          ]),
      },
      {
        key: "salary",
        label: "Salary Sheet",
        icon: "FiCreditCard",
        entity: "salaries",
        cols: [
          "Payslip",
          "Employee",
          "Month",
          "Year",
          "Gross",
          "Deductions",
          "Net",
          "Paid",
          "Due",
          "Status",
        ],
        rows: (d) =>
          d.salaries.map((s) => [
            s.payNo,
            nm(d.employees, s.employeeId),
            s.month,
            s.year,
            fmtMoney(s.grossEarn, "BDT"),
            fmtMoney(s.totalDeduct, "BDT"),
            fmtMoney(s.netSalary, "BDT"),
            fmtMoney(s.paidAmount, "BDT"),
            fmtMoney(s.dueSalary, "BDT"),
            s.status,
          ]),
      },
      {
        key: "attendance",
        label: "Attendance Summary",
        icon: "FiClock",
        entity: "attendance",
        dated: true,
        cols: ["Employee", "Present", "Late", "Absent", "Leave", "OT hours"],
        rows: (d, f) =>
          d.employees.map((e) => {
            const a = d.attendance.filter(
              (x) => x.employeeId === e.id && inRange(x.date, f),
            );
            const c = (s) => a.filter((x) => x.status === s).length;
            return [
              e.name,
              c("Present"),
              c("Late"),
              c("Absent"),
              c("Leave"),
              a.reduce((s, x) => s + num(x.otHours), 0),
            ];
          }),
      },
    ];
  },
});

// src/Pages/modules/FinancePages.jsx
import { useMemo as useMemo21, useState as useState25 } from "react";
import {
  FiDownload as FiDownload5,
  FiPrinter as FiPrinter10,
} from "react-icons/fi";
import {
  Fragment as Fragment14,
  jsx as jsx51,
  jsxs as jsxs46,
} from "react/jsx-runtime";
function MonthlyTransactions() {
  const { d, loading } = useFin();
  const now = /* @__PURE__ */ new Date();
  const [yr, setYr] = useState25(String(now.getFullYear()));
  const [mo, setMo] = useState25(OPTIONS.months[now.getMonth()].value);
  const [q, setQ] = useState25("");
  const mi = OPTIONS.months.findIndex((m) => m.value === mo) + 1;
  const rows = useMemo21(() => {
    const k = `${yr}-${String(mi).padStart(2, "0")}`;
    const days = {};
    [
      ...d.creditVouchers.map((v) => ({ ...v, t: "Credit" })),
      ...d.debitVouchers.map((v) => ({ ...v, t: "Debit" })),
    ]
      .filter((v) => String(v.billDate || "").startsWith(k))
      .forEach((v) => {
        const x = (days[v.billDate] = days[v.billDate] || {
          date: v.billDate,
          n: 0,
          cr: 0,
          dr: 0,
          rem: [],
        });
        x.n += 1;
        if (v.t === "Credit") x.cr += num(v.amount);
        else x.dr += num(v.amount);
        if (v.remarks) x.rem.push(v.remarks);
      });
    return Object.values(days)
      .sort((a, b) => a.date.localeCompare(b.date))
      .filter(
        (x) => !q || x.rem.join(" ").toLowerCase().includes(q.toLowerCase()),
      );
  }, [d, yr, mi, q]);
  if (loading) return /* @__PURE__ */ jsx51(Loader, {});
  const cr = rows.reduce((s, r) => s + r.cr, 0);
  const dr = rows.reduce((s, r) => s + r.dr, 0);
  return /* @__PURE__ */ jsxs46("div", {
    className: "page-enter",
    children: [
      /* @__PURE__ */ jsx51(PageHeader, {
        icon: "FiCalendar",
        title: "Monthly Transaction",
        subtitle: `Month of ${mo} ${yr}`,
        actions: /* @__PURE__ */ jsxs46(Fragment14, {
          children: [
            /* @__PURE__ */ jsxs46("button", {
              className: "btn btn-outline",
              onClick: () =>
                exportXlsx(
                  `monthly-${yr}-${mo}`,
                  ["Date", "Transactions", "Credit", "Debit", "Net"],
                  rows.map((r) => [r.date, r.n, r.cr, r.dr, r.cr - r.dr]),
                ),
              children: [/* @__PURE__ */ jsx51(FiDownload5, {}), " Excel"],
            }),
            /* @__PURE__ */ jsxs46("button", {
              className: "btn btn-outline",
              onClick: () => window.print(),
              children: [/* @__PURE__ */ jsx51(FiPrinter10, {}), " Print"],
            }),
          ],
        }),
      }),
      /* @__PURE__ */ jsxs46("div", {
        className: "mb-5 grid gap-4 sm:grid-cols-3 stagger",
        children: [
          /* @__PURE__ */ jsx51(StatCard, {
            label: "Total amount",
            value: cr + dr,
            prefix: "$",
            icon: "FiLayers",
            tone: "navy",
          }),
          /* @__PURE__ */ jsx51(StatCard, {
            label: "Credit amount",
            value: cr,
            prefix: "$",
            icon: "FiArrowDownLeft",
            tone: "brand",
          }),
          /* @__PURE__ */ jsx51(StatCard, {
            label: "Debit amount",
            value: dr,
            prefix: "$",
            icon: "FiArrowUpRight",
            tone: "rose",
          }),
        ],
      }),
      /* @__PURE__ */ jsxs46("div", {
        className: "card",
        children: [
          /* @__PURE__ */ jsxs46("div", {
            className:
              "no-print flex flex-wrap items-end gap-3 border-b border-ink-100 p-4",
            children: [
              /* @__PURE__ */ jsxs46("label", {
                className: "flex flex-col gap-1",
                children: [
                  /* @__PURE__ */ jsx51("span", {
                    className: "label !mb-0",
                    children: "Year",
                  }),
                  /* @__PURE__ */ jsx51("input", {
                    className: "input w-28 py-1.5",
                    value: yr,
                    onChange: (e) => setYr(e.target.value),
                  }),
                ],
              }),
              /* @__PURE__ */ jsxs46("label", {
                className: "flex flex-col gap-1",
                children: [
                  /* @__PURE__ */ jsx51("span", {
                    className: "label !mb-0",
                    children: "Month",
                  }),
                  /* @__PURE__ */ jsx51("select", {
                    className: "input w-40 py-1.5",
                    value: mo,
                    onChange: (e) => setMo(e.target.value),
                    children: OPTIONS.months.map((m) =>
                      /* @__PURE__ */ jsx51(
                        "option",
                        { children: m.label },
                        m.value,
                      ),
                    ),
                  }),
                ],
              }),
              /* @__PURE__ */ jsxs46("label", {
                className: "flex flex-col gap-1",
                children: [
                  /* @__PURE__ */ jsx51("span", {
                    className: "label !mb-0",
                    children: "Search remarks",
                  }),
                  /* @__PURE__ */ jsx51("input", {
                    className: "input w-56 py-1.5",
                    value: q,
                    onChange: (e) => setQ(e.target.value),
                  }),
                ],
              }),
            ],
          }),
          /* @__PURE__ */ jsx51(Table, {
            head: [
              "Date",
              "Total Transaction",
              "Credit",
              "Debit",
              "Net",
              "Remarks",
            ],
            right: [1, 2, 3, 4],
            rows: rows.map((r) => [
              fmtDate(r.date),
              r.n,
              fmtMoney(r.cr),
              fmtMoney(r.dr),
              fmtMoney(r.cr - r.dr),
              r.rem.slice(0, 2).join("; "),
            ]),
            foot: [
              "Total",
              rows.reduce((s, r) => s + r.n, 0),
              fmtMoney(cr),
              fmtMoney(dr),
              fmtMoney(cr - dr),
              "",
            ],
          }),
        ],
      }),
    ],
  });
}
function PartyLedger() {
  const { d, loading } = useFin();
  const [tab, setTab] = useState25("buyers");
  const [q, setQ] = useState25("");
  if (loading) return /* @__PURE__ */ jsx51(Loader, {});
  const p = partyTotals(d)[tab].filter(
    (x) => !q || x.name.toLowerCase().includes(q.toLowerCase()),
  );
  const t = p.reduce(
    (a, x) => ({
      bill: a.bill + x.totalBill,
      pay: a.pay + x.pay,
      adv: a.adv + x.advance,
      due: a.due + x.due,
    }),
    { bill: 0, pay: 0, adv: 0, due: 0 },
  );
  return /* @__PURE__ */ jsxs46("div", {
    className: "page-enter",
    children: [
      /* @__PURE__ */ jsx51(PageHeader, {
        icon: "FiBook",
        title:
          tab === "buyers" ? "Buyer Ledger Details" : "Supplier Ledger Details",
        subtitle: "Bills, payments, advances and dues per party.",
        actions: /* @__PURE__ */ jsxs46("button", {
          className: "btn btn-outline",
          onClick: () => window.print(),
          children: [/* @__PURE__ */ jsx51(FiPrinter10, {}), " Print"],
        }),
      }),
      /* @__PURE__ */ jsxs46("div", {
        className: "mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4 stagger",
        children: [
          /* @__PURE__ */ jsx51(StatCard, {
            label: "Total bill",
            value: t.bill,
            prefix: "$",
            icon: "FiFileText",
            tone: "navy",
          }),
          /* @__PURE__ */ jsx51(StatCard, {
            label: "Total payment",
            value: t.pay,
            prefix: "$",
            icon: "FiCheckCircle",
            tone: "brand",
          }),
          /* @__PURE__ */ jsx51(StatCard, {
            label: "Advance amount",
            value: t.adv,
            prefix: "$",
            icon: "FiTrendingUp",
            tone: "teal",
          }),
          /* @__PURE__ */ jsx51(StatCard, {
            label: "Due amount",
            value: t.due,
            prefix: "$",
            icon: "FiAlertCircle",
            tone: "rose",
          }),
        ],
      }),
      /* @__PURE__ */ jsxs46("div", {
        className: "card",
        children: [
          /* @__PURE__ */ jsxs46("div", {
            className:
              "no-print flex flex-wrap items-center justify-between gap-3 border-b border-ink-100 px-4 pt-2",
            children: [
              /* @__PURE__ */ jsx51(Tabs, {
                active: tab,
                onChange: setTab,
                tabs: [
                  { key: "buyers", label: "Buyer" },
                  { key: "suppliers", label: "Supplier" },
                ],
              }),
              /* @__PURE__ */ jsx51("input", {
                className: "input mb-2 w-56 py-1.5",
                placeholder: "Search party\u2026",
                value: q,
                onChange: (e) => setQ(e.target.value),
              }),
            ],
          }),
          /* @__PURE__ */ jsx51(Table, {
            head: [
              "SL",
              "Party Name",
              "Party Type",
              "Total Bill",
              "Pay Amount",
              "Advance Amount",
              "Due Amount",
              "Balance",
            ],
            right: [3, 4, 5, 6, 7],
            rows: p.map((x, i) => [
              i + 1,
              /* @__PURE__ */ jsx51("b", { children: x.name }, "n"),
              /* @__PURE__ */ jsx51(
                Badge,
                {
                  value: x.type,
                  tone: x.type === "Buyer" ? "info" : "warning",
                },
                "b",
              ),
              fmtMoney(x.totalBill),
              fmtMoney(x.pay),
              fmtMoney(x.advance),
              fmtMoney(x.due),
              fmtMoney(x.balance),
            ]),
            foot: [
              "",
              "Total",
              "",
              fmtMoney(t.bill),
              fmtMoney(t.pay),
              fmtMoney(t.adv),
              fmtMoney(t.due),
              "",
            ],
          }),
        ],
      }),
    ],
  });
}
function DailyCashbook() {
  const { d, loading } = useFin();
  const [from, setFrom] = useState25(todayIso().slice(0, 8) + "01");
  const [to, setTo] = useState25(todayIso());
  const [cashOnly, setCashOnly] = useState25(true);
  const rows = useMemo21(
    () =>
      [
        ...d.creditVouchers.map((v) => ({ ...v, t: "C" })),
        ...d.debitVouchers.map((v) => ({ ...v, t: "D" })),
      ]
        .filter(
          (v) =>
            v.billDate >= from &&
            v.billDate <= to &&
            (!cashOnly || v.paymentMethod === "Cash"),
        )
        .sort((a, b) => a.billDate.localeCompare(b.billDate)),
    [d, from, to, cashOnly],
  );
  if (loading) return /* @__PURE__ */ jsx51(Loader, {});
  const prev = cashBalance(d, from).balance;
  const cr = rows
    .filter((r) => r.t === "C")
    .reduce((s, r) => s + num(r.amount), 0);
  const dr = rows
    .filter((r) => r.t === "D")
    .reduce((s, r) => s + num(r.amount), 0);
  return /* @__PURE__ */ jsxs46("div", {
    className: "page-enter",
    children: [
      /* @__PURE__ */ jsx51(PageHeader, {
        icon: "FiBookOpen",
        title: "Daily Cash Book",
        subtitle: "Receipts and payments with opening and closing balance.",
        actions: /* @__PURE__ */ jsxs46(Fragment14, {
          children: [
            /* @__PURE__ */ jsxs46("button", {
              className: "btn btn-outline",
              onClick: () =>
                exportXlsx(
                  "cashbook",
                  [
                    "Date",
                    "Purpose",
                    "Voucher",
                    "Type",
                    "Credit",
                    "Debit",
                    "Remarks",
                  ],
                  rows.map((r) => [
                    r.billDate,
                    r.expenseFor || r.paymentType,
                    r.voucherNo || r.billNo,
                    r.t === "C" ? "Credit" : "Debit",
                    r.t === "C" ? r.amount : "",
                    r.t === "D" ? r.amount : "",
                    r.remarks,
                  ]),
                ),
              children: [/* @__PURE__ */ jsx51(FiDownload5, {}), " Excel"],
            }),
            /* @__PURE__ */ jsxs46("button", {
              className: "btn btn-outline",
              onClick: () => window.print(),
              children: [/* @__PURE__ */ jsx51(FiPrinter10, {}), " Print"],
            }),
          ],
        }),
      }),
      /* @__PURE__ */ jsxs46("div", {
        className: "card",
        children: [
          /* @__PURE__ */ jsxs46("div", {
            className:
              "no-print flex flex-wrap items-end gap-3 border-b border-ink-100 p-4",
            children: [
              /* @__PURE__ */ jsxs46("label", {
                className: "flex flex-col gap-1",
                children: [
                  /* @__PURE__ */ jsx51("span", {
                    className: "label !mb-0",
                    children: "From",
                  }),
                  /* @__PURE__ */ jsx51("input", {
                    type: "date",
                    className: "input py-1.5",
                    value: from,
                    onChange: (e) => setFrom(e.target.value),
                  }),
                ],
              }),
              /* @__PURE__ */ jsxs46("label", {
                className: "flex flex-col gap-1",
                children: [
                  /* @__PURE__ */ jsx51("span", {
                    className: "label !mb-0",
                    children: "To",
                  }),
                  /* @__PURE__ */ jsx51("input", {
                    type: "date",
                    className: "input py-1.5",
                    value: to,
                    onChange: (e) => setTo(e.target.value),
                  }),
                ],
              }),
              /* @__PURE__ */ jsxs46("label", {
                className: "flex items-center gap-2 pb-2 text-sm",
                children: [
                  /* @__PURE__ */ jsx51("input", {
                    type: "checkbox",
                    checked: cashOnly,
                    onChange: (e) => setCashOnly(e.target.checked),
                  }),
                  " ",
                  "Cash vouchers only",
                ],
              }),
            ],
          }),
          /* @__PURE__ */ jsx51(Table, {
            head: [
              "SL",
              "Date",
              "Receivable / Payment Purpose",
              "C.V. / D.V. No.",
              "Type",
              "Credit Amount",
              "Bill No",
              "Debit Amount",
              "Remarks",
            ],
            right: [5, 7],
            rows: rows.map((r, i) => [
              i + 1,
              fmtDate(r.billDate),
              r.expenseFor || r.paymentType,
              r.voucherNo,
              r.t === "C" ? "Credit" : "Debit",
              r.t === "C" ? fmtMoney(r.amount) : "",
              r.billNo,
              r.t === "D" ? fmtMoney(r.amount) : "",
              r.remarks,
            ]),
            foot: ["", "", "", "", "Total", fmtMoney(cr), "", fmtMoney(dr), ""],
          }),
          /* @__PURE__ */ jsxs46("div", {
            className: "ml-auto max-w-xs space-y-1 p-4 text-sm",
            children: [
              [
                ["Prev. Balance", prev],
                ["Credit Amount", cr],
                ["Sub Total", prev + cr],
                ["Total Expenses", dr],
              ].map(([k, v]) =>
                /* @__PURE__ */ jsxs46(
                  "p",
                  {
                    className: "flex justify-between",
                    children: [
                      /* @__PURE__ */ jsx51("span", {
                        className: "text-ink-500",
                        children: k,
                      }),
                      /* @__PURE__ */ jsx51("b", { children: fmtMoney(v) }),
                    ],
                  },
                  k,
                ),
              ),
              /* @__PURE__ */ jsxs46("p", {
                className:
                  "flex justify-between border-t border-ink-200 pt-1 text-base font-extrabold text-brand-700",
                children: [
                  /* @__PURE__ */ jsx51("span", { children: "Cash In Hand" }),
                  /* @__PURE__ */ jsx51("span", {
                    children: fmtMoney(prev + cr - dr),
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function PartyDue() {
  const { d, loading } = useFin();
  const [tab, setTab] = useState25("buyers");
  if (loading) return /* @__PURE__ */ jsx51(Loader, {});
  const p = partyTotals(d);
  const list = p[tab] || [];
  const vouchers = tab === "credit" ? d.creditVouchers : d.debitVouchers;
  const t = list.reduce(
    (a, x) => ({
      bill: a.bill + x.totalBill,
      pay: a.pay + x.pay,
      adv: a.adv + x.advance,
      due: a.due + x.due,
    }),
    { bill: 0, pay: 0, adv: 0, due: 0 },
  );
  return /* @__PURE__ */ jsxs46("div", {
    className: "page-enter",
    children: [
      /* @__PURE__ */ jsx51(PageHeader, {
        icon: "FiAlertCircle",
        title:
          tab === "buyers"
            ? "All Buyer Due List"
            : tab === "suppliers"
              ? "All Supplier Due List"
              : tab === "credit"
                ? "Credit Vouchers"
                : "Debit Vouchers",
        actions: /* @__PURE__ */ jsxs46("button", {
          className: "btn btn-outline",
          onClick: () => window.print(),
          children: [/* @__PURE__ */ jsx51(FiPrinter10, {}), " Print"],
        }),
      }),
      (tab === "buyers" || tab === "suppliers") &&
        /* @__PURE__ */ jsxs46("div", {
          className: "mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4 stagger",
          children: [
            /* @__PURE__ */ jsx51(StatCard, {
              label: "Total bill",
              value: t.bill,
              prefix: "$",
              icon: "FiFileText",
              tone: "navy",
            }),
            /* @__PURE__ */ jsx51(StatCard, {
              label: "Advance amount",
              value: t.adv,
              prefix: "$",
              icon: "FiTrendingUp",
              tone: "teal",
            }),
            /* @__PURE__ */ jsx51(StatCard, {
              label: "Pay amount",
              value: t.pay,
              prefix: "$",
              icon: "FiCheckCircle",
              tone: "brand",
            }),
            /* @__PURE__ */ jsx51(StatCard, {
              label: "Due amount",
              value: t.due,
              prefix: "$",
              icon: "FiAlertCircle",
              tone: "rose",
            }),
          ],
        }),
      /* @__PURE__ */ jsxs46("div", {
        className: "card",
        children: [
          /* @__PURE__ */ jsx51("div", {
            className: "no-print px-4 pt-2",
            children: /* @__PURE__ */ jsx51(Tabs, {
              active: tab,
              onChange: setTab,
              tabs: [
                { key: "buyers", label: "Buyer" },
                { key: "suppliers", label: "Supplier" },
                { key: "credit", label: "Credit Voucher" },
                { key: "debit", label: "Debit Voucher" },
              ],
            }),
          }),
          tab === "buyers" || tab === "suppliers"
            ? /* @__PURE__ */ jsx51(Table, {
                head: [
                  "SL",
                  "Party Name",
                  "Phone",
                  "Total Bill",
                  "Advance Amount",
                  "Pay Amount",
                  "Due Amount",
                ],
                right: [3, 4, 5, 6],
                rows: list.map((x, i) => [
                  i + 1,
                  /* @__PURE__ */ jsx51("b", { children: x.name }, "n"),
                  x.phone,
                  fmtMoney(x.totalBill),
                  fmtMoney(x.advance),
                  fmtMoney(x.pay),
                  /* @__PURE__ */ jsx51(
                    "b",
                    {
                      className: x.due > 0 ? "text-rose-600" : "",
                      children: fmtMoney(x.due),
                    },
                    "d",
                  ),
                ]),
                foot: [
                  "",
                  "Total",
                  "",
                  fmtMoney(t.bill),
                  fmtMoney(t.adv),
                  fmtMoney(t.pay),
                  fmtMoney(t.due),
                ],
              })
            : vouchers.length === 0
              ? /* @__PURE__ */ jsx51(EmptyState, { title: "No vouchers" })
              : /* @__PURE__ */ jsx51(Table, {
                  head: [
                    "SL",
                    "Bill No",
                    "Date",
                    "Party",
                    "Payment Type",
                    "Method",
                    "Amount",
                  ],
                  right: [6],
                  rows: vouchers.map((v, i) => [
                    i + 1,
                    v.billNo,
                    fmtDate(v.billDate),
                    (v.partyType === "Supplier" ? d.suppliers : d.buyers).find(
                      (x) => x.id === v.partyId,
                    )?.name,
                    v.paymentType,
                    v.paymentMethod,
                    fmtMoney(v.amount),
                  ]),
                }),
        ],
      }),
    ],
  });
}
function LossProfit() {
  const { d, loading } = useFin();
  const [tab, setTab] = useState25("lp");
  const [yr, setYr] = useState25(
    String(/* @__PURE__ */ new Date().getFullYear()),
  );
  if (loading) return /* @__PURE__ */ jsx51(Loader, {});
  const m = profitMatrix(d, yr);
  const sum2 = (a) => a.reduce((s, v) => s + v, 0);
  const rowDefs = [
    ["Shipment Qty", m.shipQty, false],
    ["Shipment Value (Sale)", m.sale, true],
    ["Commission Income", m.comm, true],
    ["Other Income (Credit Vouchers)", m.otherIncome, true],
    ["Other Expenses (Debit Vouchers)", m.expense, true],
    ["Employees Salaries (Paid)", m.salary, true],
    ["Total Revenues (Income \u2212 Expense)", m.net, true],
  ];
  const exp = {};
  d.debitVouchers
    .filter((v) => String(v.billDate).startsWith(yr))
    .forEach((v) => {
      const k = v.expenseFor || "Other";
      exp[k] = exp[k] || Array(12).fill(0);
      exp[k][Number(String(v.billDate).slice(5, 7)) - 1] += num(v.amount);
    });
  const inc = {};
  d.creditVouchers
    .filter((v) => String(v.billDate).startsWith(yr))
    .forEach((v) => {
      const k = v.paymentType || "Other";
      inc[k] = inc[k] || Array(12).fill(0);
      inc[k][Number(String(v.billDate).slice(5, 7)) - 1] += num(v.amount);
    });
  const matrix = (rows, totalLabel) =>
    /* @__PURE__ */ jsx51("div", {
      className: "table-scroll",
      children: /* @__PURE__ */ jsxs46("table", {
        className: "w-full min-w-max border-collapse",
        children: [
          /* @__PURE__ */ jsx51("thead", {
            children: /* @__PURE__ */ jsxs46("tr", {
              children: [
                /* @__PURE__ */ jsx51("th", {
                  className: "th",
                  children: "Category",
                }),
                MONTHS2.map((x) =>
                  /* @__PURE__ */ jsx51(
                    "th",
                    { className: "th text-right", children: x },
                    x,
                  ),
                ),
                /* @__PURE__ */ jsx51("th", {
                  className: "th text-right",
                  children: "Total",
                }),
              ],
            }),
          }),
          /* @__PURE__ */ jsxs46("tbody", {
            children: [
              rows.map(([k, a]) =>
                /* @__PURE__ */ jsxs46(
                  "tr",
                  {
                    className: "row-hover",
                    children: [
                      /* @__PURE__ */ jsx51("td", {
                        className: "td font-semibold",
                        children: k,
                      }),
                      a.map((v, i) =>
                        /* @__PURE__ */ jsx51(
                          "td",
                          {
                            className: "td text-right tabular-nums",
                            children: v ? fmtNum(v, 0) : " ",
                          },
                          i,
                        ),
                      ),
                      /* @__PURE__ */ jsx51("td", {
                        className: "td text-right font-bold",
                        children: fmtNum(sum2(a), 0),
                      }),
                    ],
                  },
                  k,
                ),
              ),
              /* @__PURE__ */ jsxs46("tr", {
                className: "bg-accent-100",
                children: [
                  /* @__PURE__ */ jsx51("td", {
                    className: "px-3 py-2 text-sm font-bold",
                    children: totalLabel,
                  }),
                  MONTHS2.map((_, i) =>
                    /* @__PURE__ */ jsx51(
                      "td",
                      {
                        className: "px-3 py-2 text-right text-sm font-bold",
                        children: fmtNum(
                          rows.reduce((s, [, a]) => s + a[i], 0),
                          0,
                        ),
                      },
                      i,
                    ),
                  ),
                  /* @__PURE__ */ jsx51("td", {
                    className: "px-3 py-2 text-right text-sm font-extrabold",
                    children: fmtNum(
                      rows.reduce((s, [, a]) => s + sum2(a), 0),
                      0,
                    ),
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    });
  return /* @__PURE__ */ jsxs46("div", {
    className: "page-enter",
    children: [
      /* @__PURE__ */ jsx51(PageHeader, {
        icon: "FiTrendingUp",
        title: "Loss / Profit",
        subtitle: `Financial year ${yr}`,
        actions: /* @__PURE__ */ jsxs46("button", {
          className: "btn btn-outline",
          onClick: () => window.print(),
          children: [/* @__PURE__ */ jsx51(FiPrinter10, {}), " Print"],
        }),
      }),
      /* @__PURE__ */ jsxs46("div", {
        className: "mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4 stagger",
        children: [
          /* @__PURE__ */ jsx51(StatCard, {
            label: "Total sale (shipped)",
            value: sum2(m.sale),
            prefix: "$",
            icon: "FiShoppingCart",
            tone: "navy",
          }),
          /* @__PURE__ */ jsx51(StatCard, {
            label: "Total expense",
            value: sum2(m.totalExp),
            prefix: "$",
            icon: "FiTrendingDown",
            tone: "accent",
          }),
          /* @__PURE__ */ jsx51(StatCard, {
            label: "Total profit",
            value: Math.max(0, sum2(m.net)),
            prefix: "$",
            icon: "FiTrendingUp",
            tone: "brand",
          }),
          /* @__PURE__ */ jsx51(StatCard, {
            label: "Total loss",
            value: Math.max(0, -sum2(m.net)),
            prefix: "$",
            icon: "FiAlertTriangle",
            tone: "rose",
          }),
        ],
      }),
      /* @__PURE__ */ jsxs46("div", {
        className: "card",
        children: [
          /* @__PURE__ */ jsxs46("div", {
            className:
              "no-print flex flex-wrap items-center justify-between gap-3 px-4 pt-2",
            children: [
              /* @__PURE__ */ jsx51(Tabs, {
                active: tab,
                onChange: setTab,
                tabs: [
                  { key: "lp", label: "Loss / Profit" },
                  { key: "exp", label: "Expense List" },
                  { key: "inc", label: "Income List" },
                ],
              }),
              /* @__PURE__ */ jsxs46("label", {
                className: "flex items-center gap-2 pb-2 text-sm",
                children: [
                  "Year",
                  " ",
                  /* @__PURE__ */ jsx51("input", {
                    className: "input w-24 py-1.5",
                    value: yr,
                    onChange: (e) => setYr(e.target.value),
                  }),
                ],
              }),
            ],
          }),
          /* @__PURE__ */ jsx51("div", {
            className: "p-4",
            children:
              tab === "lp"
                ? matrix(
                    rowDefs.map(([k, a]) => [k, a]),
                    "Net result",
                  )
                : tab === "exp"
                  ? matrix(Object.entries(exp), "Total Expenses")
                  : matrix(Object.entries(inc), "Total Income"),
          }),
        ],
      }),
    ],
  });
}
var KEYS5, useFin, Table;
var init_FinancePages = __esm({
  "src/Pages/modules/FinancePages.jsx"() {
    init_define_import_meta_env();
    init_useCollection();
    init_exporters();
    init_format();
    init_helpers();
    init_options();
    init_PageHeader();
    init_Loader();
    init_Tabs();
    init_StatCard();
    init_EmptyState();
    init_Badge();
    init_finance();
    KEYS5 = [
      "buyers",
      "suppliers",
      "orders",
      "shipments",
      "commissionInvoices",
      "creditVouchers",
      "debitVouchers",
      "purchaseOrders",
      "accessoriesOrders",
      "cashAdjustments",
      "bankTransactions",
      "salaries",
      "incomeCategories",
      "expenseCategories",
    ];
    useFin = () => {
      const { data: data2, loading } = useCollections(KEYS5);
      return {
        d: Object.fromEntries(KEYS5.map((k) => [k, data2[k] || []])),
        loading,
      };
    };
    Table = ({ head, rows, foot, right = [] }) =>
      /* @__PURE__ */ jsx51("div", {
        className: "table-scroll",
        children: /* @__PURE__ */ jsxs46("table", {
          className: "w-full min-w-max border-collapse",
          children: [
            /* @__PURE__ */ jsx51("thead", {
              children: /* @__PURE__ */ jsx51("tr", {
                children: head.map((h) =>
                  /* @__PURE__ */ jsx51(
                    "th",
                    { className: "th", children: h },
                    h,
                  ),
                ),
              }),
            }),
            /* @__PURE__ */ jsxs46("tbody", {
              children: [
                rows.length === 0 &&
                  /* @__PURE__ */ jsx51("tr", {
                    children: /* @__PURE__ */ jsx51("td", {
                      colSpan: head.length,
                      className: "px-4 py-10 text-center text-sm text-ink-400",
                      children: "No records.",
                    }),
                  }),
                rows.map((r, i) =>
                  /* @__PURE__ */ jsx51(
                    "tr",
                    {
                      className: "row-hover",
                      children: r.map((c, k) =>
                        /* @__PURE__ */ jsx51(
                          "td",
                          {
                            className: `td ${right.includes(k) ? "text-right tabular-nums" : ""}`,
                            children: c ?? " ",
                          },
                          k,
                        ),
                      ),
                    },
                    i,
                  ),
                ),
              ],
            }),
            foot &&
              /* @__PURE__ */ jsx51("tfoot", {
                children: /* @__PURE__ */ jsx51("tr", {
                  className: "bg-brand-50/70",
                  children: foot.map((c, k) =>
                    /* @__PURE__ */ jsx51(
                      "td",
                      {
                        className: `px-3 py-2 text-sm font-bold text-brand-800 ${right.includes(k) ? "text-right" : ""}`,
                        children: c === "" || c == null ? " " : c,
                      },
                      k,
                    ),
                  ),
                }),
              }),
          ],
        }),
      });
  },
});

// src/Pages/modules/AdminPages.jsx
import {
  useEffect as useEffect18,
  useMemo as useMemo22,
  useState as useState26,
} from "react";
import { Link as Link20 } from "react-router-dom";
import {
  FiCheck as FiCheck4,
  FiTrash2 as FiTrash24,
  FiDownload as FiDownload6,
  FiUpload as FiUpload2,
  FiRefreshCw as FiRefreshCw4,
  FiPlay,
  FiSave as FiSave2,
} from "react-icons/fi";
import {
  Fragment as Fragment15,
  jsx as jsx52,
  jsxs as jsxs47,
} from "react/jsx-runtime";
function NotificationsPage() {
  const { items, markRead, markAllRead, clearAll, unread } = useNotifications();
  const { user } = useAuth();
  const [type, setType] = useState26("");
  const [only, setOnly] = useState26(false);
  const [open, setOpen] = useState26(null);
  const [confirm, setConfirm] = useState26(false);
  const view = items.filter(
    (n2) =>
      (!type || n2.type === type) &&
      (!only || !(n2.readBy || []).includes(user.id)),
  );
  return /* @__PURE__ */ jsxs47("div", {
    className: "page-enter",
    children: [
      /* @__PURE__ */ jsx52(PageHeader, {
        icon: "FiBell",
        title: "Notifications",
        subtitle: `${unread} unread \xB7 ${items.length} total`,
        actions: /* @__PURE__ */ jsxs47(Fragment15, {
          children: [
            /* @__PURE__ */ jsxs47("button", {
              className: "btn btn-outline",
              onClick: markAllRead,
              children: [/* @__PURE__ */ jsx52(FiCheck4, {}), " Mark all read"],
            }),
            /* @__PURE__ */ jsxs47("button", {
              className: "btn btn-outline text-rose-600",
              onClick: () => setConfirm(true),
              children: [/* @__PURE__ */ jsx52(FiTrash24, {}), " Clear all"],
            }),
          ],
        }),
      }),
      /* @__PURE__ */ jsxs47("div", {
        className: "card",
        children: [
          /* @__PURE__ */ jsxs47("div", {
            className:
              "flex flex-wrap items-center gap-3 border-b border-ink-100 p-4",
            children: [
              /* @__PURE__ */ jsxs47("select", {
                className: "input w-44 py-1.5",
                value: type,
                onChange: (e) => setType(e.target.value),
                children: [
                  /* @__PURE__ */ jsx52("option", {
                    value: "",
                    children: "All types",
                  }),
                  ["info", "success", "warning", "change", "error"].map((t) =>
                    /* @__PURE__ */ jsx52("option", { children: t }, t),
                  ),
                ],
              }),
              /* @__PURE__ */ jsxs47("label", {
                className: "flex items-center gap-2 text-sm",
                children: [
                  /* @__PURE__ */ jsx52("input", {
                    type: "checkbox",
                    checked: only,
                    onChange: (e) => setOnly(e.target.checked),
                  }),
                  " ",
                  "Unread only",
                ],
              }),
            ],
          }),
          view.length === 0
            ? /* @__PURE__ */ jsx52(EmptyState, {
                icon: "FiBell",
                title: "No notifications",
              })
            : /* @__PURE__ */ jsx52("ul", {
                className: "divide-y divide-ink-50",
                children: view.map((n2) => {
                  const isNew = !(n2.readBy || []).includes(user.id);
                  return /* @__PURE__ */ jsx52(
                    "li",
                    {
                      className: "animate-fade-in",
                      children: /* @__PURE__ */ jsxs47("div", {
                        className: `flex items-start gap-3 px-4 py-3 ${isNew ? "bg-brand-50/40" : ""}`,
                        children: [
                          /* @__PURE__ */ jsx52(Badge, {
                            value: n2.type,
                            tone: {
                              success: "success",
                              warning: "warning",
                              error: "danger",
                              change: "info",
                              info: "neutral",
                            }[n2.type],
                          }),
                          /* @__PURE__ */ jsxs47("div", {
                            className: "min-w-0 flex-1",
                            children: [
                              /* @__PURE__ */ jsx52("p", {
                                className: "text-sm font-bold text-ink-900",
                                children: n2.title,
                              }),
                              /* @__PURE__ */ jsx52("p", {
                                className: "text-sm text-ink-600",
                                children: n2.message,
                              }),
                              n2.changes?.length > 0 &&
                                /* @__PURE__ */ jsxs47("button", {
                                  className:
                                    "mt-1 text-xs font-semibold text-brand-700 hover:underline",
                                  onClick: () =>
                                    setOpen(open === n2.id ? null : n2.id),
                                  children: [
                                    open === n2.id ? "Hide" : "Show",
                                    " ",
                                    n2.changes.length,
                                    " ",
                                    "change(s) was \u2192 now",
                                  ],
                                }),
                              open === n2.id &&
                                /* @__PURE__ */ jsxs47("table", {
                                  className:
                                    "mt-2 w-full max-w-xl animate-fade-in border-collapse text-xs",
                                  children: [
                                    /* @__PURE__ */ jsx52("thead", {
                                      children: /* @__PURE__ */ jsxs47("tr", {
                                        children: [
                                          /* @__PURE__ */ jsx52("th", {
                                            className: "th",
                                            children: "Field",
                                          }),
                                          /* @__PURE__ */ jsx52("th", {
                                            className: "th",
                                            children: "Was",
                                          }),
                                          /* @__PURE__ */ jsx52("th", {
                                            className: "th",
                                            children: "Now",
                                          }),
                                        ],
                                      }),
                                    }),
                                    /* @__PURE__ */ jsx52("tbody", {
                                      children: n2.changes.map((c, i) =>
                                        /* @__PURE__ */ jsxs47(
                                          "tr",
                                          {
                                            children: [
                                              /* @__PURE__ */ jsx52("td", {
                                                className: "td font-semibold",
                                                children: c.label,
                                              }),
                                              /* @__PURE__ */ jsx52("td", {
                                                className:
                                                  "td text-rose-700 line-through",
                                                children: c.from,
                                              }),
                                              /* @__PURE__ */ jsx52("td", {
                                                className:
                                                  "td font-semibold text-brand-700",
                                                children: c.to,
                                              }),
                                            ],
                                          },
                                          i,
                                        ),
                                      ),
                                    }),
                                  ],
                                }),
                              /* @__PURE__ */ jsx52("p", {
                                className: "mt-1 text-[11px] text-ink-400",
                                children: fmtDateTime(n2.createdAt),
                              }),
                            ],
                          }),
                          /* @__PURE__ */ jsxs47("div", {
                            className: "flex shrink-0 gap-1",
                            children: [
                              n2.link &&
                                /* @__PURE__ */ jsx52(Link20, {
                                  to: n2.link,
                                  className: "btn btn-outline btn-sm",
                                  onClick: () => markRead(n2.id),
                                  children: "Open",
                                }),
                              isNew &&
                                /* @__PURE__ */ jsx52("button", {
                                  className: "btn btn-ghost btn-sm",
                                  onClick: () => markRead(n2.id),
                                  children: "Read",
                                }),
                            ],
                          }),
                        ],
                      }),
                    },
                    n2.id,
                  );
                }),
              }),
        ],
      }),
      /* @__PURE__ */ jsx52(ConfirmDialog, {
        open: confirm,
        title: "Clear all notifications?",
        message: "This removes the notifications from your list.",
        confirmLabel: "Clear",
        onConfirm: () => {
          clearAll();
          setConfirm(false);
        },
        onCancel: () => setConfirm(false),
      }),
    ],
  });
}
function ActivityLogPage() {
  const [logs, setLogs] = useState26([]);
  const [q, setQ] = useState26("");
  const [ent, setEnt] = useState26("");
  const [act, setAct] = useState26("");
  const [open, setOpen] = useState26(null);
  useEffect18(() => {
    const load2 = async () => {
      await dataStore.load("activityLogs", "activityLogs.json");
      setLogs(readLogs());
    };
    load2();
    return bus.on("data", load2);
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
  return /* @__PURE__ */ jsxs47("div", {
    className: "page-enter",
    children: [
      /* @__PURE__ */ jsx52(PageHeader, {
        icon: "FiActivity",
        title: "Activity & Change Log",
        subtitle:
          "Who created, changed or deleted each record, with the old and new value of every changed field.",
      }),
      /* @__PURE__ */ jsxs47("div", {
        className: "card",
        children: [
          /* @__PURE__ */ jsxs47("div", {
            className: "flex flex-wrap gap-3 border-b border-ink-100 p-4",
            children: [
              /* @__PURE__ */ jsx52(SearchInput, {
                className: "w-64",
                value: q,
                onChange: setQ,
                placeholder: "Search user, record\u2026",
              }),
              /* @__PURE__ */ jsxs47("select", {
                className: "input w-48 py-1.5",
                value: ent,
                onChange: (e) => setEnt(e.target.value),
                children: [
                  /* @__PURE__ */ jsx52("option", {
                    value: "",
                    children: "All forms",
                  }),
                  ENTITIES.map((e) =>
                    /* @__PURE__ */ jsx52(
                      "option",
                      { value: e.key, children: e.plural },
                      e.key,
                    ),
                  ),
                ],
              }),
              /* @__PURE__ */ jsxs47("select", {
                className: "input w-40 py-1.5",
                value: act,
                onChange: (e) => setAct(e.target.value),
                children: [
                  /* @__PURE__ */ jsx52("option", {
                    value: "",
                    children: "All actions",
                  }),
                  ["created", "updated", "deleted", "synchronised"].map((a) =>
                    /* @__PURE__ */ jsx52("option", { children: a }, a),
                  ),
                ],
              }),
            ],
          }),
          view.length === 0
            ? /* @__PURE__ */ jsx52(EmptyState, {
                icon: "FiActivity",
                title: "No activity",
              })
            : /* @__PURE__ */ jsx52("div", {
                className: "table-scroll",
                children: /* @__PURE__ */ jsxs47("table", {
                  className: "w-full min-w-max border-collapse",
                  children: [
                    /* @__PURE__ */ jsx52("thead", {
                      children: /* @__PURE__ */ jsx52("tr", {
                        children: [
                          "When",
                          "User",
                          "Action",
                          "Form",
                          "Record",
                          "Changes",
                        ].map((h) =>
                          /* @__PURE__ */ jsx52(
                            "th",
                            { className: "th", children: h },
                            h,
                          ),
                        ),
                      }),
                    }),
                    /* @__PURE__ */ jsx52("tbody", {
                      children: view.slice(0, 300).map((l) =>
                        /* @__PURE__ */ jsxs47(Fragment15, {
                          children: [
                            /* @__PURE__ */ jsxs47(
                              "tr",
                              {
                                className: "row-hover",
                                children: [
                                  /* @__PURE__ */ jsx52("td", {
                                    className: "td",
                                    children: fmtDateTime(l.at),
                                  }),
                                  /* @__PURE__ */ jsx52("td", {
                                    className: "td font-semibold",
                                    children: l.userName,
                                  }),
                                  /* @__PURE__ */ jsx52("td", {
                                    className: "td",
                                    children: /* @__PURE__ */ jsx52(Badge, {
                                      value: l.action,
                                      tone: {
                                        created: "success",
                                        updated: "info",
                                        deleted: "danger",
                                        synchronised: "warning",
                                      }[l.action],
                                    }),
                                  }),
                                  /* @__PURE__ */ jsx52("td", {
                                    className: "td",
                                    children:
                                      ENTITIES.find((e) => e.key === l.entity)
                                        ?.label || l.entity,
                                  }),
                                  /* @__PURE__ */ jsx52("td", {
                                    className: "td",
                                    children: l.recordLabel,
                                  }),
                                  /* @__PURE__ */ jsx52("td", {
                                    className: "td",
                                    children: l.changes?.length
                                      ? /* @__PURE__ */ jsxs47("button", {
                                          className:
                                            "text-xs font-semibold text-brand-700 hover:underline",
                                          onClick: () =>
                                            setOpen(
                                              open === l.id ? null : l.id,
                                            ),
                                          children: [
                                            l.changes.length,
                                            " field(s)",
                                          ],
                                        })
                                      : /* @__PURE__ */ jsx52("span", {
                                          className: "text-ink-300",
                                          children: " ",
                                        }),
                                  }),
                                ],
                              },
                              l.id,
                            ),
                            open === l.id &&
                              /* @__PURE__ */ jsx52(
                                "tr",
                                {
                                  children: /* @__PURE__ */ jsx52("td", {
                                    colSpan: 6,
                                    className: "bg-ink-50 px-6 py-3",
                                    children: /* @__PURE__ */ jsxs47("table", {
                                      className:
                                        "w-full max-w-2xl border-collapse text-xs",
                                      children: [
                                        /* @__PURE__ */ jsx52("thead", {
                                          children: /* @__PURE__ */ jsxs47(
                                            "tr",
                                            {
                                              children: [
                                                /* @__PURE__ */ jsx52("th", {
                                                  className: "th",
                                                  children: "Field",
                                                }),
                                                /* @__PURE__ */ jsx52("th", {
                                                  className: "th",
                                                  children: "Was",
                                                }),
                                                /* @__PURE__ */ jsx52("th", {
                                                  className: "th",
                                                  children: "Now",
                                                }),
                                              ],
                                            },
                                          ),
                                        }),
                                        /* @__PURE__ */ jsx52("tbody", {
                                          children: l.changes.map((c, i) =>
                                            /* @__PURE__ */ jsxs47(
                                              "tr",
                                              {
                                                children: [
                                                  /* @__PURE__ */ jsx52("td", {
                                                    className:
                                                      "td font-semibold",
                                                    children: c.label,
                                                  }),
                                                  /* @__PURE__ */ jsx52("td", {
                                                    className:
                                                      "td text-rose-700 line-through",
                                                    children: c.from,
                                                  }),
                                                  /* @__PURE__ */ jsx52("td", {
                                                    className:
                                                      "td font-semibold text-brand-700",
                                                    children: c.to,
                                                  }),
                                                ],
                                              },
                                              i,
                                            ),
                                          ),
                                        }),
                                      ],
                                    }),
                                  }),
                                },
                                l.id + "d",
                              ),
                          ],
                        }),
                      ),
                    }),
                  ],
                }),
              }),
        ],
      }),
    ],
  });
}
function RolesPage() {
  const { user } = useAuth();
  const { push } = useToast();
  const { records: users3 } = useCollection("users");
  const [roles, setRoles] = useState26(null);
  const [role, setRole] = useState26(ROLES.US_OFFICE);
  const [assign, setAssign] = useState26({ userId: "", role: "" });
  useEffect18(() => {
    loadRoles().then(setRoles);
  }, []);
  if (!roles) return /* @__PURE__ */ jsx52(Loader, {});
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
  return /* @__PURE__ */ jsxs47("div", {
    className: "page-enter",
    children: [
      /* @__PURE__ */ jsx52(PageHeader, {
        icon: "FiLock",
        title: "Roles & Permissions",
        subtitle:
          "Decide who can view, create, edit, delete, print and approve every form.",
        actions:
          !locked &&
          /* @__PURE__ */ jsxs47(Fragment15, {
            children: [
              /* @__PURE__ */ jsxs47("button", {
                className: "btn btn-outline",
                onClick: reset,
                children: [
                  /* @__PURE__ */ jsx52(FiRefreshCw4, {}),
                  " Defaults",
                ],
              }),
              /* @__PURE__ */ jsxs47("button", {
                className: "btn btn-primary",
                onClick: save,
                children: [/* @__PURE__ */ jsx52(FiSave2, {}), " Save"],
              }),
            ],
          }),
      }),
      /* @__PURE__ */ jsx52("div", {
        className: "mb-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3 stagger",
        children: Object.values(ROLES).map((r) =>
          /* @__PURE__ */ jsxs47(
            "button",
            {
              onClick: () => setRole(r),
              className: `card card-hover p-4 text-left ${role === r ? "!border-brand-500 bg-brand-50/50" : ""}`,
              children: [
                /* @__PURE__ */ jsx52("p", {
                  className: "font-display text-sm font-extrabold",
                  children: ROLE_LABELS[r],
                }),
                /* @__PURE__ */ jsxs47("p", {
                  className: "text-xs text-ink-500",
                  children: [
                    users3.filter((u) => u.role === r).length,
                    " user(s)",
                  ],
                }),
              ],
            },
            r,
          ),
        ),
      }),
      /* @__PURE__ */ jsxs47("div", {
        className: "card mb-5 p-4",
        children: [
          /* @__PURE__ */ jsx52("h3", {
            className: "mb-3 font-display text-sm font-extrabold",
            children: "Assign role to user",
          }),
          /* @__PURE__ */ jsxs47("div", {
            className: "flex flex-wrap items-end gap-3",
            children: [
              /* @__PURE__ */ jsx52(FormField, {
                label: "User",
                children: /* @__PURE__ */ jsxs47("select", {
                  className: "input w-64",
                  value: assign.userId,
                  onChange: (e) =>
                    setAssign((a) => ({ ...a, userId: e.target.value })),
                  children: [
                    /* @__PURE__ */ jsx52("option", {
                      value: "",
                      children: "-Select User-",
                    }),
                    users3.map((u) =>
                      /* @__PURE__ */ jsxs47(
                        "option",
                        {
                          value: u.id,
                          children: [u.name, " (", ROLE_LABELS[u.role], ")"],
                        },
                        u.id,
                      ),
                    ),
                  ],
                }),
              }),
              /* @__PURE__ */ jsx52(FormField, {
                label: "Role",
                children: /* @__PURE__ */ jsxs47("select", {
                  className: "input w-64",
                  value: assign.role,
                  onChange: (e) =>
                    setAssign((a) => ({ ...a, role: e.target.value })),
                  children: [
                    /* @__PURE__ */ jsx52("option", {
                      value: "",
                      children: "-Select Role-",
                    }),
                    Object.values(ROLES).map((r) =>
                      /* @__PURE__ */ jsx52(
                        "option",
                        { value: r, children: ROLE_LABELS[r] },
                        r,
                      ),
                    ),
                  ],
                }),
              }),
              /* @__PURE__ */ jsx52("button", {
                className: "btn btn-primary",
                onClick: doAssign,
                children: "Assign",
              }),
            ],
          }),
        ],
      }),
      /* @__PURE__ */ jsxs47("div", {
        className: "card",
        children: [
          /* @__PURE__ */ jsx52("div", {
            className: "border-b border-ink-100 px-4 py-3",
            children: /* @__PURE__ */ jsxs47("h3", {
              className: "font-display text-sm font-extrabold",
              children: [
                ROLE_LABELS[role],
                " permission matrix",
                " ",
                locked &&
                  /* @__PURE__ */ jsx52("span", {
                    className: "pill pill-warning ml-2",
                    children: "locked: full access",
                  }),
              ],
            }),
          }),
          /* @__PURE__ */ jsx52("div", {
            className: "table-scroll max-h-[60vh]",
            children: /* @__PURE__ */ jsxs47("table", {
              className: "w-full min-w-max border-collapse",
              children: [
                /* @__PURE__ */ jsx52("thead", {
                  className: "sticky top-0 z-10",
                  children: /* @__PURE__ */ jsxs47("tr", {
                    children: [
                      /* @__PURE__ */ jsx52("th", {
                        className: "th",
                        children: "Form",
                      }),
                      ACTIONS.map((a) =>
                        /* @__PURE__ */ jsx52(
                          "th",
                          {
                            className: "th text-center",
                            children: ACTION_LABELS[a],
                          },
                          a,
                        ),
                      ),
                    ],
                  }),
                }),
                /* @__PURE__ */ jsx52("tbody", {
                  children: groups.map(([mk, title]) => {
                    const list = ENTITIES.filter((e) => e.module === mk);
                    return [
                      /* @__PURE__ */ jsx52(
                        "tr",
                        {
                          children: /* @__PURE__ */ jsx52("td", {
                            colSpan: ACTIONS.length + 1,
                            className:
                              "bg-accent-50 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-accent-800",
                            children: title,
                          }),
                        },
                        mk,
                      ),
                      ...list.map((e) =>
                        /* @__PURE__ */ jsxs47(
                          "tr",
                          {
                            className: "row-hover",
                            children: [
                              /* @__PURE__ */ jsx52("td", {
                                className: "td font-medium",
                                children: e.plural,
                              }),
                              ACTIONS.map((a) =>
                                /* @__PURE__ */ jsx52(
                                  "td",
                                  {
                                    className: "td text-center",
                                    children: /* @__PURE__ */ jsx52("input", {
                                      type: "checkbox",
                                      className:
                                        "h-4 w-4 cursor-pointer accent-brand-600",
                                      disabled: locked,
                                      checked:
                                        locked ||
                                        (perms[e.key] || []).includes(a),
                                      onChange: () => toggle(e.key, a),
                                    }),
                                  },
                                  a,
                                ),
                              ),
                            ],
                          },
                          e.key,
                        ),
                      ),
                    ];
                  }),
                }),
              ],
            }),
          }),
        ],
      }),
    ],
  });
}
function SettingsPage() {
  const { user } = useAuth();
  const { push } = useToast();
  const company = useCompany();
  const [tab, setTab] = useState26("company");
  const [form, setForm] = useState26(company);
  const [prefs, setP] = useState26(getPrefs());
  const [confirm, setConfirm] = useState26(false);
  useEffect18(() => setForm(company), [company]);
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
    const empty2 = REQUIRED_COMPANY.filter(
      ([k]) => !String(form[k] || "").trim(),
    ).map(([, l]) => l);
    if (empty2.length) return push(`Fill in: ${empty2.join(", ")}.`, "warning");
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
      `farriz-erp-backup-${/* @__PURE__ */ new Date().toISOString().slice(0, 10)}.json`,
    );
  const importAll = (file) => {
    const r = new FileReader();
    r.onload = () => {
      try {
        dataStore.importAll(JSON.parse(r.result));
        push("Backup imported   reloading\u2026", "success");
        setTimeout(() => window.location.reload(), 700);
      } catch {
        push("Invalid backup file.", "error");
      }
    };
    r.readAsText(file);
  };
  const field2 = (k, label2, o = {}) =>
    /* @__PURE__ */ jsx52(FormField, {
      label: label2,
      htmlFor: `c-${k}`,
      children: o.area
        ? /* @__PURE__ */ jsx52("textarea", {
            id: `c-${k}`,
            rows: 2,
            className: "input",
            value: form[k] || "",
            onChange: (e) => set(k, e.target.value),
          })
        : /* @__PURE__ */ jsx52("input", {
            id: `c-${k}`,
            className: "input",
            value: form[k] || "",
            onChange: (e) => set(k, e.target.value),
          }),
    });
  return /* @__PURE__ */ jsxs47("div", {
    className: "page-enter",
    children: [
      /* @__PURE__ */ jsx52(PageHeader, {
        icon: "FiSettings",
        title: "Settings",
        subtitle:
          "Company letterhead, notifications, data tools and system information.",
      }),
      /* @__PURE__ */ jsx52(Tabs, {
        active: tab,
        onChange: setTab,
        tabs: [
          { key: "company", label: "Company Settings" },
          { key: "notify", label: "Notifications & Sound" },
          { key: "data", label: "Data & Backup" },
          { key: "system", label: "System" },
        ],
      }),
      /* @__PURE__ */ jsxs47("div", {
        className: "card mt-4 p-5",
        children: [
          tab === "company" &&
            /* @__PURE__ */ jsxs47("div", {
              className: "animate-fade-in",
              children: [
                /* @__PURE__ */ jsxs47("div", {
                  className: "grid gap-4 md:grid-cols-2",
                  children: [
                    field2("name", "Company Name"),
                    field2("shortName", "Short Name"),
                    field2("tagline", "Tagline"),
                    field2("email", "Company Email"),
                    field2("phone", "Phone (BD)"),
                    field2("usPhone", "Phone (US)"),
                    field2("website", "Website"),
                    field2("bin", "BIN / Registration"),
                    field2("tin", "TIN"),
                    field2("usOffice", "US Office address", { area: true }),
                    field2("bdOffice", "Bangladesh Office address", {
                      area: true,
                    }),
                    field2("letterheadNote", "Footer note on every printout", {
                      area: true,
                    }),
                  ],
                }),
                /* @__PURE__ */ jsxs47("div", {
                  className: "mt-4 flex items-center gap-4",
                  children: [
                    /* @__PURE__ */ jsx52("img", {
                      src: form.logo || COMPANY_SEED.logo,
                      alt: "",
                      className:
                        "h-16 w-auto rounded border border-ink-100 bg-white p-1",
                    }),
                    /* @__PURE__ */ jsxs47("label", {
                      className: "btn btn-outline cursor-pointer",
                      children: [
                        /* @__PURE__ */ jsx52(FiUpload2, {}),
                        " Change logo",
                        /* @__PURE__ */ jsx52("input", {
                          type: "file",
                          accept: "image/*",
                          className: "hidden",
                          onChange: async (e) => {
                            const f = e.target.files?.[0];
                            if (f) set("logo", await imageToDataUrl(f, 500));
                          },
                        }),
                      ],
                    }),
                    /* @__PURE__ */ jsxs47("button", {
                      className: "btn btn-primary ml-auto",
                      onClick: saveCompany,
                      children: [/* @__PURE__ */ jsx52(FiSave2, {}), " Save"],
                    }),
                  ],
                }),
              ],
            }),
          tab === "notify" &&
            /* @__PURE__ */ jsxs47("div", {
              className: "animate-fade-in max-w-xl space-y-4",
              children: [
                [
                  ["sound", "Play a sound for new notifications"],
                  ["toast", "Show pop-up messages"],
                  [
                    "changeAlerts",
                    "Alert me when an order or a sheet is corrected (old value \u2192 new value)",
                  ],
                ].map(([k, l]) =>
                  /* @__PURE__ */ jsxs47(
                    "label",
                    {
                      className:
                        "flex items-center justify-between rounded-xl border border-ink-100 p-3 text-sm",
                      children: [
                        /* @__PURE__ */ jsx52("span", { children: l }),
                        /* @__PURE__ */ jsx52("input", {
                          type: "checkbox",
                          className: "h-5 w-5 accent-brand-600",
                          checked: !!prefs[k],
                          onChange: (e) => updPref({ [k]: e.target.checked }),
                        }),
                      ],
                    },
                    k,
                  ),
                ),
                /* @__PURE__ */ jsx52(FormField, {
                  label: `Volume   ${Math.round((prefs.volume * 100) / 0.4)}%`,
                  children: /* @__PURE__ */ jsx52("input", {
                    type: "range",
                    min: "0.04",
                    max: "0.4",
                    step: "0.02",
                    value: prefs.volume,
                    onChange: (e) =>
                      updPref({ volume: Number(e.target.value) }),
                    className: "w-full accent-brand-600",
                  }),
                }),
                /* @__PURE__ */ jsx52("div", {
                  className: "flex flex-wrap gap-2",
                  children: [
                    "info",
                    "success",
                    "warning",
                    "change",
                    "error",
                  ].map((t) =>
                    /* @__PURE__ */ jsxs47(
                      "button",
                      {
                        className: "btn btn-outline btn-sm",
                        onClick: () => playNotificationSound(t, prefs.volume),
                        children: [/* @__PURE__ */ jsx52(FiPlay, {}), " ", t],
                      },
                      t,
                    ),
                  ),
                }),
              ],
            }),
          tab === "data" &&
            /* @__PURE__ */ jsxs47("div", {
              className: "animate-fade-in max-w-2xl space-y-4",
              children: [
                /* @__PURE__ */ jsx52("p", {
                  className: "text-sm text-ink-600",
                  children:
                    "The demo build keeps all data in this browser (localStorage). Use backup / restore to move it, or reset to the original demo data.",
                }),
                /* @__PURE__ */ jsxs47("div", {
                  className: "flex flex-wrap gap-2",
                  children: [
                    /* @__PURE__ */ jsxs47("button", {
                      className: "btn btn-outline",
                      onClick: exportAll,
                      children: [
                        /* @__PURE__ */ jsx52(FiDownload6, {}),
                        " Export backup (JSON)",
                      ],
                    }),
                    /* @__PURE__ */ jsxs47("label", {
                      className: "btn btn-outline cursor-pointer",
                      children: [
                        /* @__PURE__ */ jsx52(FiUpload2, {}),
                        " Import backup",
                        /* @__PURE__ */ jsx52("input", {
                          type: "file",
                          accept: "application/json",
                          className: "hidden",
                          onChange: (e) =>
                            e.target.files?.[0] && importAll(e.target.files[0]),
                        }),
                      ],
                    }),
                    /* @__PURE__ */ jsxs47("button", {
                      className: "btn btn-danger",
                      onClick: () => setConfirm(true),
                      children: [
                        /* @__PURE__ */ jsx52(FiRefreshCw4, {}),
                        " Reset demo data",
                      ],
                    }),
                  ],
                }),
                /* @__PURE__ */ jsxs47("p", {
                  className: "text-xs text-ink-400",
                  children: [
                    "Storage used: ",
                    dataStore.usageKb(),
                    " KB of ~5,000 KB.",
                  ],
                }),
              ],
            }),
          tab === "system" &&
            /* @__PURE__ */ jsx52("dl", {
              className:
                "animate-fade-in grid max-w-2xl grid-cols-2 gap-x-6 gap-y-3 text-sm",
              children: [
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
              ].map(([k, v]) =>
                /* @__PURE__ */ jsxs47(
                  "div",
                  {
                    children: [
                      /* @__PURE__ */ jsx52("dt", {
                        className: "label !mb-0",
                        children: k,
                      }),
                      /* @__PURE__ */ jsx52("dd", {
                        className: "font-semibold",
                        children: v,
                      }),
                    ],
                  },
                  k,
                ),
              ),
            }),
        ],
      }),
      /* @__PURE__ */ jsx52(ConfirmDialog, {
        open: confirm,
        title: "Reset all demo data?",
        message:
          "Everything you entered in this browser is replaced by the original demo data and you will be signed out.",
        confirmLabel: "Reset",
        onConfirm: () => {
          dataStore.resetAll();
          localStorage.removeItem("farriz_session");
          window.location.href = "/login";
        },
        onCancel: () => setConfirm(false),
      }),
    ],
  });
}
var init_AdminPages = __esm({
  "src/Pages/modules/AdminPages.jsx"() {
    init_define_import_meta_env();
    init_schema();
    init_permissions();
    init_roles();
    init_appConfig();
    init_useNotifications();
    init_useAuth();
    init_useToast();
    init_useCollection();
    init_useCompany();
    init_dataStore();
    init_activityLog();
    init_permissionsBoot();
    init_repo();
    init_bus();
    init_notify();
    init_notificationSound();
    init_notificationPrefs();
    init_exporters();
    init_files();
    init_format();
    init_PageHeader();
    init_Tabs();
    init_Badge();
    init_EmptyState();
    init_FormField();
    init_ConfirmDialog();
    init_Loader();
    init_SearchInput();
  },
});

// src/Router.jsx
var Router_exports = {};
__export(Router_exports, {
  default: () => Router_default,
});
import {
  createBrowserRouter,
  Navigate as Navigate4,
  useParams as useParams16,
} from "react-router-dom";
import { jsx as jsx53 } from "react/jsx-runtime";
function Entity({ view }) {
  const { slug } = useParams16();
  const e = getEntityBySlug(slug);
  if (!e) return /* @__PURE__ */ jsx53(NotFoundPage, {});
  const key = e.key;
  if (view === "list")
    return /* @__PURE__ */ jsx53(EntityList, { entityKey: key }, key);
  if (view === "new" || view === "edit")
    return /* @__PURE__ */ jsx53(
      EntityForm,
      { entityKey: key },
      `${key}-${view}`,
    );
  return /* @__PURE__ */ jsx53(EntityDetail, { entityKey: key }, key);
}
function RequireAuth({ children }) {
  const { user, loading } = useAuth();
  if (loading) return /* @__PURE__ */ jsx53(Loader, {});
  return user
    ? children
    : /* @__PURE__ */ jsx53(Navigate4, { to: "/login", replace: true });
}
var Router, Router_default;
var init_Router = __esm({
  "src/Router.jsx"() {
    init_define_import_meta_env();
    init_Root();
    init_Home();
    init_Login();
    init_NotFoundPage();
    init_ServerErrorPage();
    init_Unauthorized();
    init_RoleRoute();
    init_ModuleLayout();
    init_PrintDocument();
    init_EntityList();
    init_EntityForm();
    init_EntityDetail();
    init_schema();
    init_useAuth();
    init_Loader();
    init_Dashboards();
    init_OrderTracker();
    init_OrderCentre();
    init_OrderTrackerDetail();
    init_OrderDocuments();
    init_PrintOrderPack();
    init_TnaBoard();
    init_QuotationCompare();
    init_DocumentsCenter();
    init_Reports();
    init_FinancePages();
    init_AdminPages();
    Router = createBrowserRouter([
      {
        path: "/",
        element: /* @__PURE__ */ jsx53(Root, {}),
        children: [{ index: true, element: /* @__PURE__ */ jsx53(Home, {}) }],
      },
      { path: "/login", element: /* @__PURE__ */ jsx53(Login, {}) },
      {
        path: "/unauthorized",
        element: /* @__PURE__ */ jsx53(Unauthorized, {}),
      },
      { path: "/go/:slug/:id", element: /* @__PURE__ */ jsx53(GoRedirect, {}) },
      {
        path: "/print-order/:id",
        element: /* @__PURE__ */ jsx53(RequireAuth, {
          children: /* @__PURE__ */ jsx53(PrintOrderPack, {}),
        }),
      },
      {
        path: "/print/:slug/:id",
        element: /* @__PURE__ */ jsx53(RequireAuth, {
          children: /* @__PURE__ */ jsx53(PrintDocument, {}),
        }),
      },
      {
        path: "/app/:module",
        element: /* @__PURE__ */ jsx53(RoleRoute, {
          children: /* @__PURE__ */ jsx53(ModuleLayout, {}),
        }),
        children: [
          {
            index: true,
            element: /* @__PURE__ */ jsx53(Navigate4, {
              to: "dashboard",
              replace: true,
            }),
          },
          {
            path: "dashboard",
            element: /* @__PURE__ */ jsx53(ModuleDashboard, {}),
          },
          {
            path: "order-tracker",
            element: /* @__PURE__ */ jsx53(OrderTracker, {}),
          },
          {
            path: "order-tracker/:id",
            element: /* @__PURE__ */ jsx53(OrderTrackerDetail, {}),
          },
          { path: "tna-board", element: /* @__PURE__ */ jsx53(TnaBoard, {}) },
          {
            path: "quotation-compare",
            element: /* @__PURE__ */ jsx53(QuotationCompare, {}),
          },
          {
            path: "documents-center",
            element: /* @__PURE__ */ jsx53(DocumentsCenter, {}),
          },
          { path: "reports", element: /* @__PURE__ */ jsx53(Reports, {}) },
          {
            path: "monthly-transactions",
            element: /* @__PURE__ */ jsx53(MonthlyTransactions, {}),
          },
          {
            path: "party-ledger",
            element: /* @__PURE__ */ jsx53(PartyLedger, {}),
          },
          {
            path: "daily-cashbook",
            element: /* @__PURE__ */ jsx53(DailyCashbook, {}),
          },
          { path: "party-due", element: /* @__PURE__ */ jsx53(PartyDue, {}) },
          {
            path: "loss-profit",
            element: /* @__PURE__ */ jsx53(LossProfit, {}),
          },
          {
            path: "notifications",
            element: /* @__PURE__ */ jsx53(NotificationsPage, {}),
          },
          {
            path: "activity-log",
            element: /* @__PURE__ */ jsx53(ActivityLogPage, {}),
          },
          { path: "roles", element: /* @__PURE__ */ jsx53(RolesPage, {}) },
          {
            path: "settings",
            element: /* @__PURE__ */ jsx53(SettingsPage, {}),
          },
          {
            path: "order-centre",
            element: /* @__PURE__ */ jsx53(OrderCentre, {}),
          },
          {
            path: "order-centre/:id",
            element: /* @__PURE__ */ jsx53(OrderDocuments, {}),
          },
          {
            path: "orders/:id/hub",
            element: /* @__PURE__ */ jsx53(OrderDocuments, {}),
          },
          {
            path: ":slug",
            element: /* @__PURE__ */ jsx53(Entity, { view: "list" }),
          },
          {
            path: ":slug/new",
            element: /* @__PURE__ */ jsx53(Entity, { view: "new" }),
          },
          {
            path: ":slug/:id",
            element: /* @__PURE__ */ jsx53(Entity, { view: "detail" }),
          },
          {
            path: ":slug/:id/edit",
            element: /* @__PURE__ */ jsx53(Entity, { view: "edit" }),
          },
        ],
      },
      { path: "/500", element: /* @__PURE__ */ jsx53(ServerErrorPage, {}) },
      { path: "*", element: /* @__PURE__ */ jsx53(NotFoundPage, {}) },
    ]);
    Router_default = Router;
  },
});

// scripts/smoke-test.mjs
init_define_import_meta_env();
import fs from "node:fs";
import { JSDOM } from "jsdom";
var dom = new JSDOM(
  '<!doctype html><html><body><div id="root"></div></body></html>',
  { url: "http://localhost/", pretendToBeVisual: true },
);
var w = dom.window;
var defs = {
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
var SEED_VERSION2 = process.env.SEED_VERSION;
for (const f of fs
  .readdirSync("public/data")
  .filter((x) => x.endsWith(".json"))) {
  const c = f.replace(".json", "");
  w.localStorage.setItem(
    "farriz_store_" + c,
    fs.readFileSync("public/data/" + f, "utf8"),
  );
  w.localStorage.setItem("farriz_store_version_" + c, SEED_VERSION2);
}
var users2 = JSON.parse(fs.readFileSync("public/data/users.json", "utf8"));
var login = (u) =>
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
var errors = [];
var origErr = console.error;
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
var React = (await import("react")).default;
var { createRoot } = await import("react-dom/client");
var { RouterProvider } = await import("react-router-dom");
var { default: Router2 } = await Promise.resolve().then(
  () => (init_Router(), Router_exports),
);
var { ToastProvider: ToastProvider2 } = await Promise.resolve().then(
  () => (init_ToastContext(), ToastContext_exports),
);
var { AuthProvider: AuthProvider2 } = await Promise.resolve().then(
  () => (init_AuthContext(), AuthContext_exports),
);
var { NotificationProvider: NotificationProvider2 } =
  await Promise.resolve().then(
    () => (init_NotificationContext(), NotificationContext_exports),
  );
var { ENTITIES: ENTITIES2 } = await Promise.resolve().then(
  () => (init_schema(), schema_exports),
);
var root = createRoot(document.getElementById("root"));
root.render(
  React.createElement(
    ToastProvider2,
    null,
    React.createElement(
      AuthProvider2,
      null,
      React.createElement(
        NotificationProvider2,
        null,
        React.createElement(RouterProvider, { router: Router2 }),
      ),
    ),
  ),
);
var sleep = (ms) => new Promise((r) => setTimeout(r, ms));
var n = 0;
var fails = [];
async function visit(url, label2, role = "admin") {
  const before = errors.length;
  await Router2.navigate(url);
  await sleep(260);
  n++;
  const html = document.getElementById("root").innerHTML;
  const bad =
    /Something went wrong|Unknown form|Unknown document type|Record not found|Access restricted/.test(
      html,
    ) || html.length < 200;
  if (errors.length > before || bad)
    fails.push(
      `${label2 || url}: ${bad ? "BAD RENDER " : ""}${errors.slice(before).join(" | ") || html.slice(0, 120).replace(/<[^>]+>/g, " ")}`,
    );
}
var U = (role) => users2.find((u) => u.role === role);
await visit("/", "home");
for (const slug of ["tank-tops", "sweaters-and-cardigans", "no-such-product"])
  await visit(`/products/${slug}`, `product ${slug}`);
await visit("/login", "login");
login(U("admin"));
await Router2.navigate("/app/admin/dashboard");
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
var data = (k) => JSON.parse(fs.readFileSync(`public/data/${k}.json`, "utf8"));
for (const e of ENTITIES2) {
  let rec = null;
  try {
    rec = data(e.key)[0];
  } catch {}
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
var ord = data("orders")[0];
await visit(`/app/admin/orders/${ord.id}/hub`, "order hub");
await visit("/app/admin/order-centre", "order centre");
await visit(`/app/admin/order-centre/${ord.id}`, "order documents");
await visit(`/print-order/${ord.id}`, "order print pack");
for (const r of ["us_office", "bd_office", "factory", "accounts", "hr"]) {
  login(U(r));
  const mod = {
    us_office: "us-office",
    bd_office: "bd-office",
    factory: "factory",
    accounts: "accounts",
    hr: "hr",
  }[r];
  await Router2.navigate("/login");
  await sleep(50);
  await visit(`/app/${mod}/dashboard`, `role ${r} dash`);
  await visit(`/app/${mod}/reports`, `role ${r} reports`);
  await visit(`/app/${mod}/documents-center`, `role ${r} docs`);
}
{
  const { repo: repo2 } = await Promise.resolve().then(
    () => (init_repo(), repo_exports),
  );
  const admin = U("admin");
  const ord2 = (await repo2.list("orders")).find((o) => o.poNo === "R8500");
  const tp = (await repo2.list("techpacks"))[0];
  const bom = (await repo2.list("boms"))[0];
  await repo2.rawUpdate("techpacks", tp.id, { styleNo: "LOCAL-OVERRIDE" });
  const nBefore = (
    await Promise.resolve().then(() => (init_dataStore(), dataStore_exports))
  ).dataStore.getAll("notifications").length;
  await repo2.update(
    "orders",
    ord2.id,
    { season: "Summer", styleNo: "NEW-STYLE" },
    admin,
  );
  const tp2 = await repo2.get("techpacks", tp.id);
  const bom2 = await repo2.get("boms", bom.id);
  const notes = (
    await Promise.resolve().then(() => (init_dataStore(), dataStore_exports))
  ).dataStore
    .getAll("notifications")
    .slice(nBefore);
  const ok =
    tp2.season === "Summer" &&
    bom2.season === "Summer" &&
    bom2.styleNo === "NEW-STYLE" &&
    tp2.styleNo === "LOCAL-OVERRIDE" &&
    notes.some(
      (n2) =>
        n2.type === "change" &&
        n2.changes.some(
          (c) => c.key === "season" && c.from === "Spring" && c.to === "Summer",
        ),
    ) &&
    notes.some((n2) => /Please review/.test(n2.message));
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
          (n2) => n2.type + ": " + n2.message.slice(0, 150),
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
