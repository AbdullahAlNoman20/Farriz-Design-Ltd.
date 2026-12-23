// FILE: scripts/generate-seed.mjs   builds public/data/*.json (demo seed) from the client's Excel tracker + tech pack
// Run:  npm run seed      (re-creates every JSON file; computed fields are calculated by the same schema the app uses)
import fs from "node:fs";
import rows from "./source/corus-rows.json";
import {
  ENTITY_BY_KEY,
  TNA_TEMPLATE,
} from "../src/Components/constants/schema/index.js";
import { applyComputed } from "../src/Components/utils/schemaUtils.js";
import { nextNumber } from "../src/Components/utils/idGenerator.js";
import { defaultRoleRecords } from "../src/Components/constants/permissions.js";

const OUT = "public/data";
fs.mkdirSync(OUT, { recursive: true });
const C = {};
const NOW = "2026-12-01T09:00:00.000Z";
const add = (key, rec, ts = NOW) => {
  const list = (C[key] = C[key] || []);
  const e = ENTITY_BY_KEY[key];
  const r = { ...rec };
  r.id =
    r.id || `${key.slice(0, 3)}-${String(list.length + 1).padStart(3, "0")}`;
  if (e?.autoNo && !r[e.autoNo.field])
    r[e.autoNo.field] = nextNumber(
      list,
      e.autoNo.field,
      e.autoNo.prefix,
      e.autoNo.pad,
    );
  r.createdAt = r.createdAt || ts;
  r.updatedAt = r.createdAt;
  r.createdBy = r.createdBy || "usr-admin";
  r.createdByName = r.createdByName || "Farriz Admin";
  list.push(e ? applyComputed(e, r) : r);
  return r;
};
const d = (iso, n) => {
  const x = new Date(iso);
  x.setDate(x.getDate() + n);
  return x.toISOString().slice(0, 10);
};
const styleOf = (s) => String(s).split(" - ")[0].trim();
const itemOf = (s) =>
  String(s).includes(" - ") ? String(s).split(" - ").slice(1).join(" - ") : "";

/* ───────── users & access ───────── */
const colors = [
  "#0f8a3c",
  "#e08f17",
  "#0c849c",
  "#1f4179",
  "#7a3e9d",
  "#c2410c",
];
const users = [
  ["usr-admin", "Farriz Admin", "admin@farriz.demo", "admin", "Management"],
  ["usr-us1", "Olivia Carter", "us@farriz.demo", "us_office", "US Office"],
  ["usr-us2", "Daniel Reed", "us2@farriz.demo", "us_office", "US Office"],
  ["usr-bd1", "Nusrat Jahan", "bd@farriz.demo", "bd_office", "BD Office"],
  ["usr-bd2", "Tanvir Ahmed", "bd2@farriz.demo", "bd_office", "BD Office"],
  ["usr-fac", "Rafiq Hasan", "factory@farriz.demo", "factory", "Factory"],
  ["usr-acc", "Mahmuda Akter", "accounts@farriz.demo", "accounts", "Accounts"],
  ["usr-hr", "Shirin Sultana", "hr@farriz.demo", "hr", "HR & Admin"],
];
users.forEach(([id, name, email, role, department], i) =>
  add("users", {
    id,
    name,
    email,
    role,
    department,
    phone: `01700-0000${i}0`,
    password: "Demo@123",
    status: "Active",
    avatarColor: colors[i % colors.length],
  }),
);
C.roles = defaultRoleRecords();
C.company = [
  {
    id: "company",
    name: "Farriz Design Ltd.",
    shortName: "Farriz",
    tagline: "Design · Sourcing · Buying House",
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
    letterheadNote:
      "Computer generated document   valid with authorised signature.",
    logo: "/brand/farriz-logo.png",
  },
];
[
  ["US Dollar", "USD", "$", 1, true],
  ["Bangladeshi Taka", "BDT", "৳", 120, false],
  ["Euro", "EUR", "€", 0.92, false],
  ["British Pound", "GBP", "£", 0.79, false],
].forEach(([name, code, symbol, rate, isDefault]) =>
  add("currencies", {
    name,
    code,
    symbol,
    rate,
    isDefault,
    position: "Before amount",
    status: "Active",
  }),
);

/* ───────── masters ───────── */
const buyerNames = [...new Set(rows.map((r) => r.cust).filter(Boolean))];
if (!buyerNames.includes("GABES")) buyerNames.push("GABES");
const buyerIds = {};
buyerNames.forEach((n, i) => {
  const b = add("buyers", {
    name: n,
    brand: n,
    country: "United States",
    city: "",
    contactPerson: `${n.split(" ")[0]} Buying Team`,
    email: `buying@${n.toLowerCase().replace(/[^a-z]/g, "")}.example`,
    phone: `+1 000 000 00${i}0`,
    currency: "USD",
    paymentTerms: "LC at sight",
    creditDays: 0,
    openingBalanceType: "Receivable",
    openingBalance: 0,
    status: "Active",
  });
  buyerIds[n] = b.id;
});
const fac = [
  add("factories", {
    name: "Demo Knit Factory A",
    address: "Gazipur, Bangladesh",
    contactPerson: "Mr. Karim",
    phone: "01800-000001",
    email: "factorya@demo.example",
    capacityPerMonth: 90000,
    machines: 140,
    gauges: "7GG, 12GG, 14GG",
    workers: 850,
    leadTimeDays: 75,
    moq: 600,
    specialty: "Fine-gauge sweaters & co-ords",
    complianceStatus: "Compliant",
    certifications: "Social audit (demo)",
    rating: "4",
    status: "Active",
  }),
  add("factories", {
    name: "Demo Knit Factory B",
    address: "Narayanganj, Bangladesh",
    contactPerson: "Ms. Rina",
    phone: "01800-000002",
    email: "factoryb@demo.example",
    capacityPerMonth: 60000,
    machines: 96,
    gauges: "5GG, 7GG, 12GG",
    workers: 540,
    leadTimeDays: 85,
    moq: 500,
    specialty: "Chunky & textured knits",
    complianceStatus: "Pending Audit",
    certifications: "",
    rating: "3",
    status: "Active",
  }),
  add("factories", {
    name: "Demo Knit Factory C",
    address: "Savar, Bangladesh",
    contactPerson: "Mr. Alam",
    phone: "01800-000003",
    email: "factoryc@demo.example",
    capacityPerMonth: 45000,
    machines: 70,
    gauges: "12GG, 14GG",
    workers: 400,
    leadTimeDays: 70,
    moq: 800,
    specialty: "Viscose / nylon blends",
    complianceStatus: "Compliant",
    certifications: "",
    rating: "4",
    status: "Active",
  }),
];
const sup = [
  add("suppliers", {
    name: "Demo Yarn Mills Ltd.",
    category: "Yarn",
    country: "Bangladesh",
    contactPerson: "Mr. Sohel",
    phone: "01900-000001",
    email: "yarn@demo.example",
    paymentTerms: "LC 60 days",
    openingBalanceType: "Payable",
    openingBalance: 0,
    status: "Active",
  }),
  add("suppliers", {
    name: "Demo Label & Trims Co.",
    category: "Trims & Accessories",
    country: "Bangladesh",
    contactPerson: "Ms. Lipi",
    phone: "01900-000002",
    email: "trims@demo.example",
    paymentTerms: "TT 30 days",
    openingBalanceType: "Payable",
    openingBalance: 0,
    status: "Active",
  }),
  add("suppliers", {
    name: "Demo Packaging Ltd.",
    category: "Packing",
    country: "Bangladesh",
    contactPerson: "Mr. Habib",
    phone: "01900-000003",
    email: "pack@demo.example",
    paymentTerms: "TT 30 days",
    openingBalanceType: "Payable",
    openingBalance: 0,
    status: "Active",
  }),
];
const unitIds = {};
["pcs", "dzn", "kg", "meter", "set"].forEach((n) => {
  unitIds[n] = add("units", { name: n, status: "Active" }).id;
});
[
  ["Main Label", "Label", "pcs", 0.04],
  ["Care Label", "Label", "pcs", 0.02],
  ["Hang Tag", "Hang Tag", "pcs", 0.05],
  ["Poly Bag", "Poly Bag", "pcs", 0.03],
  ["Carton (5-ply)", "Carton", "pcs", 1.1],
  ["Button 15L", "Button", "pcs", 0.02],
  ["Price Ticket", "Sticker", "pcs", 0.015],
  ["Sewing Thread", "Thread", "kg", 9],
].forEach(([name, category, u, price]) =>
  add("accessories", {
    name,
    category,
    unitId: unitIds[u],
    price,
    description: "",
    status: "Active",
  }),
);
const swatch = [
  ["76% Polyester / 21% Acrylic / 3% Spandex", "Stripe jersey", false],
  ["67% Acrylic / 30% Recycled Polyester / 3% Spandex", "Stripe", true],
  [
    "76% Polyester / 23% Acrylic / 1% Spandex-Elastane",
    "Rib, tweed look",
    false,
  ],
  ["53% Cotton / 28% Nylon / 19% Acrylic", "Stripe knit", false],
  ["48% Polyester (Recycled) / 32% Acrylic / 20% Nylon", "Rib", true],
];
swatch.forEach(([composition, name, recycled], i) =>
  add("yarns", {
    name,
    composition,
    recycled,
    yarnCount: "",
    gaugeRange: "",
    buyerRef: "TJX Fall 2027",
    season: "Fall",
    supplierId: sup[0].id,
    pricePerKg: 0,
    status: "Active",
    swatch: `/data/img/swatch-${i + 1}.jpg`,
    remarks: "From yarn-sourcing reference sheet",
  }),
);

/* ───────── orders (from the Excel tracker) ───────── */
let cust = null;
const groups = [];
rows.forEach((r) => {
  if (r.cust) cust = r.cust;
  r.cust = cust;
  const g = groups[groups.length - 1];
  if (r.newpo || !g) groups.push({ po: r.po, cust, rows: [r] });
  else g.rows.push(r);
});
const toDate = (s) => {
  if (!s) return "";
  const m = String(s).match(/(\d{1,2})\.(\d{1,2})\.(\d{2,4})/);
  return m
    ? `${m[3].length === 2 ? "20" + m[3] : m[3]}-${m[1].padStart(2, "0")}-${m[2].padStart(2, "0")}`
    : "";
};
const cm = (c) => {
  const x = String(c || "").toLowerCase();
  return /not/.test(x)
    ? "Not Apvd"
    : /awc/.test(x)
      ? "AWC"
      : /apvd/.test(x)
        ? "Apvd"
        : "";
};
const orderIds = [];
const orderByStyle = {};
groups.forEach((g, gi) => {
  const first = g.rows[0];
  const shipped = g.rows.some((r) => r.ship_qty);
  const prod = g.rows.some((r) => r.prod.knit || r.prod.yarn);
  const o = add(
    "orders",
    {
      poNo: String(g.po),
      orderTitle: g.rows.map((r) => styleOf(r.style)).join(" + "),
      status: shipped ? "Shipped" : prod ? "In Production" : "In Sampling",
      buyerId: buyerIds[g.cust] || buyerIds[buyerNames[0]],
      brand: String(first.label || ""),
      dept: "Juniors",
      season: "Fall",
      year: "2026",
      usMerchandiserId: gi % 2 ? "usr-us2" : "usr-us1",
      bdMerchandiserId: gi % 2 ? "usr-bd2" : "usr-bd1",
      factoryId: fac[gi % 3].id,
      styleNo: styleOf(first.style),
      itemDescription: [first.desc, itemOf(first.style)]
        .filter(Boolean)
        .join("   "),
      content: "",
      gauge: "12GG",
      ogWeight: String(first.weight || ""),
      colorWay: [...new Set(g.rows.map((r) => r.color).filter(Boolean))].join(
        " / ",
      ),
      itemImage: first.img ? `/data/img/${first.img}` : "",
      currency: "USD",
      incoterm: "FOB",
      paymentMode: "LC",
      paymentTerms: "LC at sight",
      negotiationDays: 15,
      portLoading: "Chattogram, Bangladesh",
      portDischarge: "Los Angeles, USA",
      shipmentMode: "Ship (Sea)",
      contractDate: d(first.ship || "2026-02-02", -75),
      expiryDate: d(first.ship || "2026-02-02", 45),
      shipmentDate: first.ship || "",
      factoryExDate: first.fex || first.ship || "",
      inHandDate: d(first.ship || "2026-02-02", 30),
      specialInstruction: g.rows
        .map((r) => r.special)
        .filter(Boolean)
        .join(" · "),
      remarks: g.rows
        .map((r) => r.remark)
        .filter(Boolean)
        .join(" · "),
      lines: g.rows.map((r) => ({
        _id: `l${r.row}`,
        style: styleOf(r.style),
        color: String(r.color || ""),
        item: [r.desc, itemOf(r.style)].filter(Boolean).join("   "),
        shipDate: r.ship || "",
        qty: r.qty || 0,
        unitPrice: r.price || 0,
      })),
      sizes: [],
    },
    d(first.ship || "2026-02-02", -80) + "T09:00:00.000Z",
  );
  orderIds.push(o.id);
  g.order = o;
  g.rows.forEach((r) => {
    orderByStyle[styleOf(r.style)] = o;
    r.stages.forEach((s) => {
      const c = cm(s.comment);
      add(
        "samples",
        {
          orderId: o.id,
          styleNo: styleOf(r.style),
          buyerId: o.buyerId,
          colorWay: String(r.color || ""),
          itemDescription: o.itemDescription,
          stage: s.stage,
          qty: 1,
          sendDate: s.send || "",
          courier: "DHL",
          awbNo: "",
          buyerRcvDate: s.rcv || "",
          comment: c || "Pending",
          buyerFeedback:
            s.comment && !c
              ? s.comment
              : s.stage.startsWith("Accessories") && r.label
                ? `Main label: ${r.label}`
                : "",
          status:
            c === "Apvd"
              ? "Approved"
              : c === "AWC"
                ? "AWC"
                : c === "Not Apvd"
                  ? "Not Approved"
                  : s.send
                    ? "Sent"
                    : "Planned",
          sizes: [
            {
              _id: `s${r.row}${s.stage}`,
              style: styleOf(r.style),
              color: String(r.color || ""),
              item: itemOf(r.style),
              qty: 1,
              sampleType: s.stage,
            },
          ],
        },
        (s.send || "2026-01-05") + "T09:00:00.000Z",
      );
    });
    r.comp.forEach((c) => {
      const ad = toDate(c.val);
      add("compliance", {
        orderId: o.id,
        styleNo: styleOf(r.style),
        buyerId: o.buyerId,
        itemDescription: o.itemDescription,
        type: c.type,
        sentDate: ad ? d(ad, -6) : "",
        rcvDate: ad,
        approvedOn: ad,
        status: /apvd/i.test(c.val) ? "Approved" : "Sent",
        comment: String(c.val),
      });
    });
    if (r.pt)
      add("compliance", {
        orderId: o.id,
        styleNo: styleOf(r.style),
        buyerId: o.buyerId,
        itemDescription: o.itemDescription,
        type: "Price Ticket",
        sentDate: r.pt_sent || "",
        rcvDate: r.pt_rcv || "",
        approvedOn: r.pt_rcv || "",
        status: r.pt_rcv ? "Approved" : "Sent",
        comment: "Price ticket",
      });
  });
  if (prod) {
    const p = g.rows.find((r) => r.prod.knit || r.prod.yarn)?.prod || {};
    add("productionPlans", {
      orderId: o.id,
      buyerId: o.buyerId,
      styleNo: o.styleNo,
      factoryId: o.factoryId,
      totalQty: o.totalQty,
      factoryExDate: o.factoryExDate,
      line: `Line ${(gi % 4) + 1}`,
      machines: 12,
      dailyTarget: 400,
      startDate: p.knit || "",
      endDate: p.exf || "",
      status: p.exf ? "Completed" : "Running",
      yarnInhouseDate: p.yarn || "",
      knittingStart: p.knit || "",
      linkingStart: p.link || "",
      finishingStart: p.fin || "",
      finalInspectionDate: p.insp || "",
      exFactoryDate: p.exf || "",
    });
  }
  if (shipped) {
    const inv = g.rows.map((r) => r.prod.inv).find(Boolean) || "";
    const exf = g.rows.map((r) => r.prod.exf).find(Boolean) || first.ship;
    add(
      "shipments",
      {
        orderId: o.id,
        buyerId: o.buyerId,
        consignee: g.cust,
        notifyParty: g.cust,
        shipmentMode: "Ship (Sea)",
        incoterm: "FOB",
        currency: "USD",
        paymentTerms: "LC at sight",
        portLoading: "Chattogram, Bangladesh",
        portDischarge: "Los Angeles, USA",
        factoryId: o.factoryId,
        totalQty: o.totalQty,
        invoiceNo: String(inv),
        invoiceDate: exf,
        exFactoryDate: exf,
        etd: d(exf, 6),
        eta: d(exf, 38),
        cartons: 60,
        grossWeight: 1200,
        netWeight: 1080,
        cbm: 28,
        cancelQty: g.rows.reduce((s, r) => s + (Number(r.cancel) || 0), 0),
        status: "Shipped",
        docsStatus: "Docs Received",
        forwarder: "Demo Forwarder",
        vesselName: "MV Demo Voyager",
        lines: g.rows
          .filter((r) => r.ship_qty)
          .map((r) => ({
            _id: `sh${r.row}`,
            style: styleOf(r.style),
            color: String(r.color || ""),
            description: itemOf(r.style),
            cartons: 30,
            qty: r.ship_qty,
            unitPrice: r.price || 0,
          })),
      },
      exf + "T09:00:00.000Z",
    );
  }
  if (gi < 12) {
    const tasks = TNA_TEMPLATE.map(([task, owner, off]) => {
      const planned = d(
        o.factoryExDate || o.shipmentDate || "2026-12-30",
        -off,
      );
      const done = shipped ? true : planned < "2026-10-01" && gi % 3 !== 0;
      return {
        _id: `${o.id}${off}`,
        task,
        owner,
        plannedDate: planned,
        actualDate: done ? d(planned, gi % 4 === 0 ? 2 : 0) : "",
        remarks: "",
      };
    });
    add("tna", {
      orderId: o.id,
      buyerId: o.buyerId,
      styleNo: o.styleNo,
      shipmentDate: o.shipmentDate,
      factoryExDate: o.factoryExDate,
      factoryId: o.factoryId,
      tasks,
    });
  }
});

/* ───────── demo order with full technical pack (2151X / 2152X from the tech-pack workbook) ───────── */
const ord = add(
  "orders",
  {
    poNo: "R8500",
    orderTitle: "2151X + 2152X",
    status: "In Sampling",
    buyerId: buyerIds[buyerNames[1] || buyerNames[0]],
    brand: "Demo Brand",
    dept: "Juniors",
    season: "Spring",
    year: "2027",
    usMerchandiserId: "usr-us1",
    bdMerchandiserId: "usr-bd1",
    factoryId: fac[2].id,
    styleNo: "2151X_2152X",
    itemDescription: "S/L VERTICAL STRIPE BUTTON FRONT TOP + WIDE-LEG PANT",
    content: "VISCOSE / NYLON",
    gauge: "12GG",
    stitch: "Jersey with vertical stripe",
    ogWeight: "",
    fit: "Regular",
    colorWay: "Ecru / Navy stripe",
    pantone: "",
    sizeRange: "1X-3X",
    currency: "USD",
    incoterm: "FOB",
    paymentMode: "LC",
    paymentTerms: "LC at sight",
    portLoading: "Chattogram, Bangladesh",
    portDischarge: "New York, USA",
    shipmentMode: "Ship (Sea)",
    contractDate: "2026-11-20",
    expiryDate: "2027-01-20",
    shipmentDate: "2027-03-15",
    factoryExDate: "2027-03-10",
    inHandDate: "2027-04-20",
    specialInstruction:
      "DEMO order built from the 2151X/2152X tech-pack workbook   quantities and prices are placeholders.",
    itemImage: "/data/img/techpack-FitSpec-r1-c7.jpg",
    lines: [
      {
        _id: "a1",
        style: "2151X",
        color: "Ecru / Navy",
        item: "S/L vertical stripe button-front top",
        shipDate: "2027-03-15",
        qty: 1200,
        unitPrice: 3.4,
      },
      {
        _id: "a2",
        style: "2152X",
        color: "Ecru / Navy",
        item: "Wide-leg pant",
        shipDate: "2027-03-15",
        qty: 1200,
        unitPrice: 6.9,
      },
    ],
    sizes: [],
  },
  "2026-11-20T09:00:00.000Z",
);
const pick = (o, keys) =>
  Object.fromEntries(
    keys.filter((k) => o[k] !== undefined).map((k) => [k, o[k]]),
  );
const inherit = pick(ord, [
  "buyerId",
  "brand",
  "season",
  "year",
  "styleNo",
  "itemDescription",
  "content",
  "gauge",
  "stitch",
  "fit",
  "colorWay",
  "sizeRange",
]);
add("styles", {
  styleNo: "2151X",
  description: "S/L vertical stripe button-front top",
  buyerId: ord.buyerId,
  season: "Spring",
  year: "2027",
  category: "Top",
  content: "VISCOSE / NYLON",
  gauge: "12GG",
  colorways: "Ecru / Navy",
  sizeRange: "1X-3X",
  baseSize: "2X",
  status: "Active",
  image: "/data/img/techpack-FitSpec-r1-c7.jpg",
});
add("styles", {
  styleNo: "2152X",
  description: "Wide-leg pant",
  buyerId: ord.buyerId,
  season: "Spring",
  year: "2027",
  category: "Pant",
  content: "VISCOSE / NYLON",
  gauge: "12GG",
  colorways: "Ecru / Navy",
  sizeRange: "1X-3X",
  baseSize: "2X",
  status: "Active",
  image: "/data/img/techpack-FitSpec-r1-c8.jpg",
});
add("techpacks", {
  orderId: ord.id,
  ...inherit,
  version: "V1",
  date: "2026-08-21",
  status: "Issued",
  td: "",
  refNo: "2151X_2152X",
  neckline: "Scoop neck with rib",
  shoulder: 'Strap, 1.25" neck strap width',
  armhole: 'Armhole rib 1.25"',
  bodyConstruction: "Vertical stripe, button front",
  hem: 'Bottom trim 1" self',
  closure: "Button front",
  seams: "Linked",
  washFinish: "Soft finish",
  polyBag: "Individual poly bag",
  cartonSpec: "5-ply export carton",
  countryOfOrigin: "Bangladesh",
  careInstructions: "Hand wash cold, dry flat",
  sketchFront: "/data/img/techpack-FitSpec-r1-c7.jpg",
  sketchBack: "/data/img/techpack-FitSpec-r1-c8.jpg",
  detailImage: "/data/img/techpack-FitSpec-r1-c9.jpg",
  colorways: [
    {
      _id: "c1",
      color: "Ecru / Navy",
      pantone: "",
      yarnComposition: "Viscose / Nylon",
      yarnRef: "",
      stripeRepeat: "Vertical",
      qtyRatio: 100,
    },
  ],
  construction: [
    {
      _id: "k1",
      area: "Neck",
      detail: "Scoop neck",
      technique: "Rib attached",
      tolerance: '±0.25"',
      notes: "",
    },
    {
      _id: "k2",
      area: "Front",
      detail: "Button placket",
      technique: "Linked",
      tolerance: "",
      notes: "",
    },
  ],
  trims: [
    {
      _id: "t1",
      type: "Button",
      description: "15L matching button",
      supplierId: sup[1].id,
      color: "Self",
      placement: "CF",
      qtyPerPc: 6,
      unit: "pcs",
    },
    {
      _id: "t2",
      type: "Label",
      description: "Main label",
      supplierId: sup[1].id,
      color: "Buyer std",
      placement: "CB neck",
      qtyPerPc: 1,
      unit: "pcs",
    },
  ],
  revisions: [
    {
      _id: "r1",
      date: "2026-08-21",
      rev: "V1",
      change: "Initial issue",
      by: "TD",
    },
  ],
});
const pom = (sec, no, name, tol, init, down, up) => ({
  _id: `${sec}${no}`,
  section: sec,
  no,
  pom: name,
  tol,
  initialSpec: init,
  revisedSpec: "",
  gradeDown: down,
  gradeUp: up,
});
const TOP = [
  ["FRONT BODY LENGTH FROM JOINT SEAM TO CF", 0.25, "22", -0.5, 0.5],
  ["BACK BODY LENGTH FROM JOINT SEAM TO CF", 0.25, "22", -0.5, 0.5],
  ['BACK BUST 1" BELOW JOINT SEAM', 0.25, "17.5", -1, 1],
  ['WAIST - 8" BELOW JOINT SEAM', 0.25, "18", -1, 1],
  ["BOTTOM SWEEP AT EDGE", 0.25, "18", -1, 1],
  ["BOTTOM TRIM HEIGHT", 0.125, '1" Self', 0, 0],
  ["ARMHOLE STRAIGHT", 0.25, "8.5", -0.5, 0.5],
  ["ARMHOLE RIB HEIGHT", 0.25, "1.25", 0, 0],
  ["NECK WIDTH SEAM TO SEAM", 0.25, "9.5", 0, 0],
  ["BACK NECK DROP FROM NECK SEAM", 0.25, "4", 0, 0],
  ["FRONT NECK DROP FROM NECK SEAM", 0.25, "4.5", 0, 0],
  ["STRAP HEIGHT @ FRONT", 0.25, "3.5", 0, 0],
  ["STRAP HEIGHT @ BACK", 0.25, "4", 0, 0],
  ["NECK STRAP WIDTH", 0.25, "1.25", 0, 0],
];
const PANT = [
  ["FULL LENGTH", 0.25, "44", -0.5, 0.5],
  ["WAIST BAND HEIGHT", 0.25, "2", 0, 0],
  ["INSEAM LENGTH", 0.25, "32", -0.5, 0.5],
  ["WAIST @ WAIST BAND", 0.25, "18", -1, 1],
  ["FRONT RISE", 0.25, "14", -0.5, 0.5],
  ["BACK RISE", 0.25, "15.5", -0.5, 0.5],
  ['5" FROM WAIST BAND', 0.25, "20.5", -1, 1],
  ['9.5" FROM WAIST BAND', 0.25, "23", -1, 1],
  ['1 LEG 12" FROM WAIST BAND', 0.25, "13", -0.5, 0.5],
  ['1 LEG 24" FROM WAIST BAND', 0.25, "13", -0.5, 0.5],
  ["LEG OPENING", 0.25, "13", -0.5, 0.5],
];
add("measurements", {
  orderId: ord.id,
  ...pick(ord, [
    "buyerId",
    "styleNo",
    "itemDescription",
    "content",
    "gauge",
    "stitch",
    "fit",
    "colorWay",
  ]),
  version: "V1",
  date: "2026-08-21",
  status: "Issued",
  refNo: "2151X_2152X",
  sizeM1: "1X",
  sizeBase: "2X",
  sizeP1: "3X",
  poms: [
    ...TOP.map((t, i) => pom("TOP", i + 1, ...t)),
    ...PANT.map((t, i) => pom("PANT", i + 1, ...t)),
  ],
});
add("blockPatterns", {
  orderId: ord.id,
  buyerId: ord.buyerId,
  styleNo: ord.styleNo,
  itemDescription: ord.itemDescription,
  season: ord.season,
  fit: ord.fit,
  sizeRange: ord.sizeRange,
  gauge: ord.gauge,
  version: "V1",
  date: "2026-08-25",
  status: "In CAD",
  patternMaker: "Pattern Master (demo)",
  cadFile: "2151X_2152X_V1.dxf",
  baseSize: "2X",
  shrinkLength: 3,
  shrinkWidth: 2,
  markerWidth: 60,
  markerLength: 180,
  markerEfficiency: 82,
  gradingNote: "1X = base −, 3X = base +, see measurement sheet",
  pieces: [
    {
      _id: "p1",
      piece: "Front body",
      cutQty: 1,
      fabric: "Viscose/Nylon",
      grain: "Lengthwise",
      length: 22,
      width: 18,
      notes: "",
    },
    {
      _id: "p2",
      piece: "Back body",
      cutQty: 1,
      fabric: "Viscose/Nylon",
      grain: "Lengthwise",
      length: 22,
      width: 18,
      notes: "",
    },
    {
      _id: "p3",
      piece: "Pant leg",
      cutQty: 2,
      fabric: "Viscose/Nylon",
      grain: "Lengthwise",
      length: 44,
      width: 13,
      notes: "",
    },
  ],
});
add("boms", {
  orderId: ord.id,
  buyerId: ord.buyerId,
  styleNo: ord.styleNo,
  season: ord.season,
  itemDescription: ord.itemDescription,
  content: ord.content,
  gauge: ord.gauge,
  yarnCount: "",
  colorWay: ord.colorWay,
  totalQty: 2400,
  factoryId: ord.factoryId,
  shipmentDate: ord.shipmentDate,
  version: "V1",
  date: "2026-08-22",
  status: "Issued",
  basis: "Per Dozen",
  lines: [
    {
      _id: "b1",
      category: "Yarn",
      item: "Viscose/Nylon yarn",
      description: "2/28Nm",
      supplierId: sup[0].id,
      color: "Ecru",
      unit: "kg",
      consPerDz: 3.2,
      wastagePct: 6,
      unitPrice: 9.5,
    },
    {
      _id: "b2",
      category: "Yarn",
      item: "Viscose/Nylon yarn",
      description: "2/28Nm",
      supplierId: sup[0].id,
      color: "Navy",
      unit: "kg",
      consPerDz: 1.1,
      wastagePct: 6,
      unitPrice: 9.8,
    },
    {
      _id: "b3",
      category: "Button / Hardware",
      item: "Button 15L",
      description: "Self colour",
      supplierId: sup[1].id,
      color: "Self",
      unit: "pcs",
      consPerDz: 72,
      wastagePct: 3,
      unitPrice: 0.02,
    },
    {
      _id: "b4",
      category: "Label",
      item: "Main label + care label",
      description: "Buyer std",
      supplierId: sup[1].id,
      color: "",
      unit: "pcs",
      consPerDz: 24,
      wastagePct: 3,
      unitPrice: 0.06,
    },
    {
      _id: "b5",
      category: "Packing",
      item: "Poly bag",
      description: "With size sticker",
      supplierId: sup[2].id,
      color: "",
      unit: "pcs",
      consPerDz: 12,
      wastagePct: 2,
      unitPrice: 0.03,
    },
  ],
});
add("costings", {
  orderId: ord.id,
  buyerId: ord.buyerId,
  styleNo: ord.styleNo,
  itemDescription: ord.itemDescription,
  content: ord.content,
  gauge: ord.gauge,
  currency: "USD",
  totalQty: 2400,
  paymentTerms: ord.paymentTerms,
  version: "V2",
  date: "2026-08-24",
  status: "Negotiating",
  commercialPct: 2,
  commissionPct: 5,
  marginPct: 0,
  buyerTargetPrice: 4.0,
  items: [
    {
      _id: "c1",
      category: "Yarn",
      description: "Viscose/Nylon",
      composition: "2/28Nm",
      qty: 0.3,
      unit: "kg",
      price: 9.6,
      basis: "per pc",
    },
    {
      _id: "c2",
      category: "Knitting",
      description: "12GG flat-knit",
      composition: "",
      qty: 1,
      unit: "pc",
      price: 0.55,
      basis: "per pc",
    },
    {
      _id: "c3",
      category: "Linking",
      description: "Linking & mending",
      composition: "",
      qty: 1,
      unit: "pc",
      price: 0.22,
      basis: "per pc",
    },
    {
      _id: "c4",
      category: "Finishing",
      description: "Wash, press, finish",
      composition: "",
      qty: 1,
      unit: "pc",
      price: 0.18,
      basis: "per pc",
    },
    {
      _id: "c5",
      category: "Trims & Accessories",
      description: "Labels, buttons, tags",
      composition: "",
      qty: 1,
      unit: "set",
      price: 0.14,
      basis: "per pc",
    },
    {
      _id: "c6",
      category: "Packing",
      description: "Poly + carton share",
      composition: "",
      qty: 1,
      unit: "pc",
      price: 0.1,
      basis: "per pc",
    },
  ],
});
add("budgets", {
  orderId: ord.id,
  buyerId: ord.buyerId,
  styleNo: ord.styleNo,
  colorWay: ord.colorWay,
  paymentMode: "LC",
  shipmentDate: ord.shipmentDate,
  totalQty: 2400,
  preCostingDate: "2026-11-22",
  status: "Draft",
  financeCost: 180,
  deferredInterest: 60,
  otherCost: 40,
  factoryCM: 1500,
  lcValue: 20000,
  fabric: [
    {
      _id: "f1",
      group: "Yarn",
      description: "Viscose/Nylon",
      supplierId: sup[0].id,
      yarnCount: "2/28Nm",
      unitPrice: 9.6,
      consumption: 3.2,
      wastagePct: 6,
    },
    {
      _id: "f2",
      group: "Knitting",
      description: "Knitting charge",
      supplierId: "",
      yarnCount: "",
      unitPrice: 1.6,
      consumption: 3.2,
      wastagePct: 0,
    },
  ],
  accessories: [
    {
      _id: "a1",
      description: "Button 15L",
      supplierId: sup[1].id,
      unitPrice: 0.02,
      unit: "pcs",
      consPerPc: 6,
      wastagePct: 3,
    },
    {
      _id: "a2",
      description: "Main label",
      supplierId: sup[1].id,
      unitPrice: 0.04,
      unit: "pcs",
      consPerPc: 1,
      wastagePct: 3,
    },
  ],
});
add("bookings", {
  orderId: ord.id,
  buyerId: ord.buyerId,
  styleNo: ord.styleNo,
  pantone: "",
  yarnCount: "",
  itemDescription: ord.itemDescription,
  bookingDate: "2026-11-25",
  preparedBy: "Nusrat Jahan",
  status: "Draft",
  composition: "Viscose / Nylon",
  processLoss: 3,
  lines: [
    {
      _id: "k1",
      style: "2151X",
      color: "Ecru / Navy",
      item: "Top",
      shipDate: "2027-03-15",
      qty: 1200,
      unitPrice: 3.4,
      description: "Top",
      pantone: "",
      bodyFabrication: "12GG jersey",
      yarnCount: "2/28Nm",
    },
  ],
});
[
  [fac[0], 6.4, 21, "Received"],
  [fac[1], 6.9, 28, "Received"],
  [fac[2], 6.6, 18, "Shortlisted"],
].forEach(([f, price, lead, status], i) =>
  add("factoryQuotations", {
    orderId: ord.id,
    buyerId: ord.buyerId,
    styleNo: ord.styleNo,
    itemDescription: ord.itemDescription,
    content: ord.content,
    gauge: ord.gauge,
    totalQty: 2400,
    shipmentDate: ord.shipmentDate,
    paymentTerms: ord.paymentTerms,
    factoryId: f.id,
    requestDate: "2026-11-23",
    receivedDate: "2026-11-26",
    validUntil: "2026-12-31",
    yarnCost: 2.9,
    cmCost: price - 3.6,
    otherCost: 0.7,
    quotedPrice: price,
    leadTimeDays: lead + 40,
    moq: 600,
    status,
  }),
);
add("salesContracts", {
  orderId: ord.id,
  buyerId: ord.buyerId,
  styleNo: ord.styleNo,
  itemDescription: ord.itemDescription,
  shipmentDate: ord.shipmentDate,
  currency: "USD",
  paymentTerms: ord.paymentTerms,
  portLoading: ord.portLoading,
  portDischarge: ord.portDischarge,
  factoryId: fac[2].id,
  contractDate: "2026-12-02",
  status: "Draft",
  lcType: "LC at sight",
  items: [
    {
      _id: "s1",
      style: "2151X",
      color: "Ecru / Navy",
      qty: 1200,
      unitPrice: 3.0,
    },
    {
      _id: "s2",
      style: "2152X",
      color: "Ecru / Navy",
      qty: 1200,
      unitPrice: 6.0,
    },
  ],
});
add("purchaseOrders", {
  orderId: ord.id,
  supplierId: sup[0].id,
  category: "Yarn",
  orderDate: "2026-12-03",
  deliveryDate: "2027-01-15",
  paymentTerms: "LC 60 days",
  status: "Ordered",
  lines: [
    {
      _id: "y1",
      item: "Viscose/Nylon 2/28Nm",
      description: "Ecru",
      color: "Ecru",
      unit: "kg",
      qty: 900,
      unitPrice: 9.5,
    },
    {
      _id: "y2",
      item: "Viscose/Nylon 2/28Nm",
      description: "Navy",
      color: "Navy",
      unit: "kg",
      qty: 300,
      unitPrice: 9.8,
    },
  ],
});
add("btbLcs", {
  orderId: ord.id,
  masterLcNo: "MLC-DEMO-001",
  supplierId: sup[0].id,
  item: "Yarn",
  currency: "USD",
  amount: 11490,
  openDate: "2026-12-05",
  expiryDate: "2027-02-05",
  lastShipDate: "2027-01-20",
  tenorDays: 60,
  status: "Applied",
});
add("ppMeetings", {
  orderId: ord.id,
  buyerId: ord.buyerId,
  styleNo: ord.styleNo,
  factoryId: ord.factoryId,
  totalQty: 2400,
  shipmentDate: ord.shipmentDate,
  date: "2026-12-10",
  venue: "Factory",
  attendees: "Merchandiser, QC, Factory manager",
  bulkApproved: false,
  points: [
    {
      _id: "p1",
      topic: "Yarn lead time",
      decision: "Confirm by 20 Dec",
      responsible: "Sourcing",
      dueDate: "2026-12-20",
      status: "Open",
    },
  ],
});
add("labTests", {
  orderId: ord.id,
  buyerId: ord.buyerId,
  styleNo: ord.styleNo,
  content: ord.content,
  test: "Fibre Content",
  lab: "Demo Test Lab",
  date: "2026-12-08",
  result: "Pending",
});
add("tna", {
  orderId: ord.id,
  buyerId: ord.buyerId,
  styleNo: ord.styleNo,
  shipmentDate: ord.shipmentDate,
  factoryExDate: ord.factoryExDate,
  factoryId: ord.factoryId,
  tasks: TNA_TEMPLATE.map(([task, owner, off], i) => ({
    _id: `t${i}`,
    task,
    owner,
    plannedDate: d(ord.factoryExDate, -off),
    actualDate: i < 3 ? d(ord.factoryExDate, -off) : "",
    remarks: "",
  })),
});
["Fit", "1st Fit Sample"].length &&
  add(
    "samples",
    {
      orderId: ord.id,
      buyerId: ord.buyerId,
      styleNo: ord.styleNo,
      colorWay: ord.colorWay,
      itemDescription: ord.itemDescription,
      season: ord.season,
      stage: "1st Fit Sample",
      qty: 2,
      sendDate: "2026-12-09",
      courier: "DHL",
      awbNo: "1234567890",
      buyerRcvDate: "",
      comment: "Pending",
      status: "Sent",
      sizes: [
        {
          _id: "z1",
          style: "2151X",
          color: "Ecru / Navy",
          item: "Top",
          qty: 1,
          sampleType: "Fit",
          s2X: 1,
        },
      ],
    },
    "2026-12-09T09:00:00.000Z",
  );
add("inspections", {
  orderId: ord.id,
  buyerId: ord.buyerId,
  styleNo: ord.styleNo,
  factoryId: ord.factoryId,
  totalQty: 2400,
  type: "Inline",
  date: "2026-12-12",
  inspector: "QC (demo)",
  aqlLevel: "AQL 2.5",
  lotSize: 500,
  sampleSize: 50,
  majorAllowed: 3,
  minorAllowed: 5,
  result: "Pass",
  defects: [
    {
      _id: "d1",
      defect: "Loose yarn",
      critical: 0,
      major: 1,
      minor: 2,
      notes: "",
    },
  ],
});

/* ───────── US-office demo flow ───────── */
[
  ["New", "Slub-knit tank with cut-outs", 2.9],
  ["Costing", "Boucle sweater vest", 5.2],
  ["Quoted", "Pointelle cardigan", 6.8],
  ["Won", "Rib maxi dress", 7.4],
].forEach(([status, desc, tp], i) =>
  add("inquiries", {
    date: `2026-11-${10 + i * 3}`,
    buyerId: buyerIds[buyerNames[i % buyerNames.length]],
    brand: "",
    dept: "Juniors",
    season: "Spring",
    year: "2027",
    assignedToId: "usr-bd1",
    styleRef: `DEMO-${900 + i}`,
    description: desc,
    targetPrice: tp,
    targetQty: 1200 * (i + 1),
    targetDelivery: "2027-04-15",
    status,
  }),
);
add("negotiations", {
  date: "2026-11-18",
  inquiryId: C.inquiries[2].id,
  buyerId: C.inquiries[2].buyerId,
  styleNo: "DEMO-902",
  qty: 3600,
  ourPrice: 7.2,
  buyerCounter: 6.6,
  agreedPrice: 0,
  status: "Open",
  rounds: [
    {
      _id: "n1",
      date: "2026-11-16",
      round: 1,
      ourPrice: 7.4,
      buyerCounter: 6.4,
      by: "Olivia Carter",
      notes: "",
    },
    {
      _id: "n2",
      date: "2026-11-18",
      round: 2,
      ourPrice: 7.2,
      buyerCounter: 6.6,
      by: "Olivia Carter",
      notes: "",
    },
  ],
});
add("commissionInvoices", {
  date: "2026-03-10",
  orderId: orderIds[0],
  buyerId: C.orders[0].buyerId,
  fobValue: 14700,
  commissionPct: 5,
  status: "Paid",
});
add("debitCreditNotes", {
  date: "2026-03-12",
  type: "Debit Note",
  orderId: orderIds[0],
  buyerId: C.orders[0].buyerId,
  reason: "Excess shipment 12 pcs",
  amount: 33.6,
  status: "Unpaid",
});
add("documents", {
  orderId: ord.id,
  category: "Tech Pack",
  title: "2151X_2152X tech pack (workbook)",
  date: "2026-08-21",
  notes: "Fit spec + graded spec",
});

/* ───────── factory ───────── */
add("materialRequisitions", {
  orderId: orderIds[4],
  date: "2026-02-01",
  requestedBy: "Rafiq Hasan",
  status: "Received",
  items: [
    {
      _id: "q1",
      type: "Yarn",
      item: "Acrylic blend",
      color: "Black",
      unit: "kg",
      reqQty: 800,
      issuedQty: 800,
    },
  ],
});
add("materialRequisitions", {
  orderId: ord.id,
  date: "2026-12-10",
  requestedBy: "Rafiq Hasan",
  status: "Ordered",
  items: [
    {
      _id: "q2",
      type: "Yarn",
      item: "Viscose/Nylon",
      color: "Ecru",
      unit: "kg",
      reqQty: 900,
      issuedQty: 0,
    },
  ],
});
[
  ["In", "Yarn", "Viscose/Nylon 2/28Nm Ecru", 600, "kg"],
  ["Out", "Yarn", "Viscose/Nylon 2/28Nm Ecru", 250, "kg"],
  ["In", "Trim", "Button 15L", 8000, "pcs"],
  ["In", "Packing", "Poly bags", 3000, "pcs"],
].forEach(([direction, itemType, itemName, qty, unit], i) =>
  add("stockLedger", {
    date: `2026-12-0${i + 3}`,
    itemType: itemType === "Trim" ? "Trim" : itemType,
    itemName,
    direction,
    qty,
    unit,
    orderId: ord.id,
    supplierId: sup[i % 3].id,
    ref: `CH-${100 + i}`,
  }),
);
["2026-12-09", "2026-12-10", "2026-12-11"].forEach((date, i) =>
  add("dailyProduction", {
    orderId: orderIds[Math.max(0, orderIds.length - 3)],
    date,
    line: "Line 2",
    buyerId: C.orders[orderIds.length - 3]?.buyerId,
    styleNo: C.orders[orderIds.length - 3]?.styleNo,
    factoryId: C.orders[orderIds.length - 3]?.factoryId,
    totalQty: C.orders[orderIds.length - 3]?.totalQty,
    stages: [
      {
        _id: `s1${i}`,
        stage: "Knitting",
        daily: 380 + i * 10,
        total: 380 * (i + 1) + 15 * i,
        received: "",
      },
      {
        _id: `s2${i}`,
        stage: "Linking",
        daily: 300 + i * 12,
        total: 300 * (i + 1),
        received: "",
      },
      {
        _id: `s3${i}`,
        stage: "Finishing",
        daily: 150 + i * 20,
        total: 150 * (i + 1),
        received: "",
      },
    ],
  }),
);

/* extra factory demo data (production plans / accessories orders) */
C.orders
  .slice(-4)
  .forEach((o, i) =>
    add("productionPlans", {
      orderId: o.id,
      buyerId: o.buyerId,
      styleNo: o.styleNo,
      factoryId: o.factoryId,
      totalQty: o.totalQty,
      factoryExDate: o.factoryExDate,
      line: `Line ${i + 1}`,
      machines: 10 + i,
      dailyTarget: 350 + i * 25,
      startDate: "2026-11-20",
      endDate: "2027-01-15",
      status: i === 3 ? "Planned" : "Running",
      yarnInhouseDate: "2026-11-15",
      knittingStart: i === 3 ? "" : "2026-11-22",
      linkingStart: i > 1 ? "" : "2026-11-30",
      finishingStart: "",
      finalInspectionDate: "",
      exFactoryDate: "",
      yarnInhousePlan: "2026-11-14",
      knittingStartPlan: "2026-11-20",
      linkingStartPlan: "2026-11-28",
      finishingStartPlan: "2026-12-08",
      finalInspectionPlan: "2027-01-08",
      exFactoryPlan: "2027-01-15",
    }),
  );
add("productionPlans", {
  orderId: ord.id,
  buyerId: ord.buyerId,
  styleNo: ord.styleNo,
  factoryId: ord.factoryId,
  totalQty: 2400,
  factoryExDate: ord.factoryExDate,
  line: "Line 5",
  machines: 8,
  dailyTarget: 300,
  startDate: "2027-01-20",
  endDate: "2027-03-05",
  status: "Planned",
  yarnInhousePlan: "2027-01-10",
  knittingStartPlan: "2027-01-20",
  linkingStartPlan: "2027-02-01",
  finishingStartPlan: "2027-02-15",
  finalInspectionPlan: "2027-03-05",
  exFactoryPlan: "2027-03-10",
});
[
  ["Main Label", sup[1].id, 5000, 0.04],
  ["Poly Bag", sup[2].id, 3000, 0.03],
  ["Hang Tag", sup[1].id, 2500, 0.05],
].forEach(([name, supplierId, qty, unitPrice], i) =>
  add("accessoriesOrders", {
    date: `2026-11-${8 + i * 4}`,
    accessoryId:
      C.accessories.find((a) => a.name === name)?.id || C.accessories[0].id,
    supplierId,
    orderId: ord.id,
    qty,
    unitPrice,
  }),
);

/* ───────── accounts ───────── */
const bank = [
  add("bankAccounts", {
    accountHolder: "Farriz Design Ltd.",
    bankName: "Demo City Bank",
    accountNumber: "1234567001",
    branch: "Gulshan",
    routing: "111111111",
    currency: "USD",
    openingBalance: 25000,
    status: "Active",
  }),
  add("bankAccounts", {
    accountHolder: "Farriz Design Ltd.",
    bankName: "Demo Dutch Bank",
    accountNumber: "9876543002",
    branch: "Motijheel",
    routing: "222222222",
    currency: "USD",
    openingBalance: 10000,
    status: "Active",
  }),
];
add("bankTransactions", {
  type: "Deposit",
  date: "2026-11-02",
  bankToId: bank[0].id,
  amount: 12000,
  note: "Commission received",
});
add("bankTransactions", {
  type: "Bank to Bank Transfer",
  date: "2026-11-10",
  bankFromId: bank[0].id,
  bankToId: bank[1].id,
  amount: 3000,
  note: "Reserve",
});
add("bankTransactions", {
  type: "Withdraw",
  date: "2026-11-15",
  bankFromId: bank[1].id,
  amount: 1500,
  note: "Cash for petty expenses",
});
add("cashAdjustments", {
  type: "Cash Increase",
  date: "2026-11-01",
  amount: 5000,
  note: "Main cash",
  description: "Opening cash",
});
add("cashAdjustments", {
  type: "Cash Reduce",
  date: "2026-11-20",
  amount: 400,
  note: "Petty cash",
  description: "Stationery",
});
["100201", "100202", "100203"].forEach((n, i) =>
  add("cheques", {
    chequeNumber: n,
    issueDate: `2026-11-${5 + i * 6}`,
    direction: i === 1 ? "Income" : "Expense",
    partyName: i === 1 ? buyerNames[0] : sup[i % 3].name,
    bankId: bank[0].id,
    amount: [1800, 4200, 950][i],
    chequeType: "Account Payee",
    status: ["Passed", "Issued", "Unused"][i],
  }),
);
const inc = ["Buying Commission", "Customer Payment", "Other Income"].map(
  (name) => add("incomeCategories", { name, status: "Active" }),
);
const exp = [
  "Supplier Payment",
  "Daily Expense",
  "Transport",
  "Courier",
  "Rent / Utility",
].map((name) => add("expenseCategories", { name, status: "Active" }));
[
  [
    "Buyer",
    buyerIds[buyerNames[0]],
    "2026-11-03",
    "Advance Payment",
    "Bank",
    5000,
  ],
  [
    "Buyer",
    buyerIds[buyerNames[1]],
    "2026-11-12",
    "Order Payment",
    "Bank",
    7200,
  ],
  ["Buyer", buyerIds[buyerNames[0]], "2026-11-24", "Due Bill", "Cash", 900],
  ["Buyer", buyerIds[buyerNames[1]], "2026-12-04", "Commission", "Bank", 1750],
].forEach(
  ([partyType, partyId, billDate, paymentType, paymentMethod, amount], i) =>
    add("creditVouchers", {
      voucherNo: `CVN-${i + 1}`,
      partyType,
      partyId,
      billDate,
      paymentType,
      paymentMethod,
      bankId: paymentMethod === "Bank" ? bank[0].id : "",
      categoryId: inc[i % 3].id,
      amount,
      transactionBy: "Mahmuda Akter",
      remarks: "",
    }),
);
[
  [
    "Supplier",
    sup[0].id,
    "2026-11-06",
    "Supplier Payment",
    "Due Bill",
    "Bank",
    3800,
  ],
  [
    "Supplier",
    sup[1].id,
    "2026-11-14",
    "Supplier Payment",
    "Advance Payment",
    "Cash",
    600,
  ],
  ["", "", "2026-11-18", "Daily Expense", "Other", "Cash", 180],
  ["", "", "2026-11-25", "Courier", "Other", "Cash", 240],
  ["", "", "2026-12-02", "Rent / Utility", "Other", "Bank", 1200],
].forEach(
  (
    [
      partyType,
      partyId,
      billDate,
      expenseFor,
      paymentType,
      paymentMethod,
      amount,
    ],
    i,
  ) =>
    add("debitVouchers", {
      voucherNo: `DVN-${i + 1}`,
      partyType: partyType || "Supplier",
      partyId,
      billDate,
      expenseFor,
      categoryId: exp[i % 5].id,
      paymentType,
      paymentMethod,
      bankId: paymentMethod === "Bank" ? bank[1].id : "",
      amount,
      particulars: expenseFor,
      transactionBy: "Mahmuda Akter",
      remarks: "",
    }),
);

/* ───────── HR ───────── */
const des = [
  "Managing Director",
  "Senior Merchandiser",
  "Merchandiser",
  "QC Officer",
  "Accounts Executive",
  "HR Executive",
].map((name) => add("designations", { name, description: "" }));
const emp = [
  ["Nusrat Jahan", 2, "BD Office", 45000, "2023-02-01"],
  ["Tanvir Ahmed", 1, "Merchandising", 62000, "2021-06-15"],
  ["Rafiq Hasan", 3, "QC", 38000, "2022-09-01"],
  ["Mahmuda Akter", 4, "Accounts", 42000, "2022-01-10"],
  ["Shirin Sultana", 5, "HR & Admin", 40000, "2023-08-20"],
  ["Imran Hossain", 2, "Sourcing", 47000, "2024-03-05"],
].map(([name, di, department, g, joiningDate], i) =>
  add("employees", {
    name,
    phone: `01711-00000${i}`,
    email: `emp${i + 1}@farriz.demo`,
    gender: i % 2 ? "Male" : "Female",
    joiningDate,
    designationId: des[di].id,
    department,
    employmentType: "Permanent",
    status: "Active",
    basic: Math.round(g * 0.6),
    houseRent: Math.round(g * 0.25),
    medical: Math.round(g * 0.05),
    conveyance: Math.round(g * 0.05),
    mobile: Math.round(g * 0.05),
    nidNumber: "",
  }),
);
emp.forEach((e, ei) =>
  [
    "2026-12-07",
    "2026-12-08",
    "2026-12-09",
    "2026-12-10",
    "2026-12-11",
  ].forEach((date, i) =>
    add("attendance", {
      date,
      employeeId: e.id,
      inTime: "09:0" + ((ei + i) % 6),
      outTime: "18:05",
      otHours: i === 3 ? 1.5 : 0,
      status: (ei + i) % 7 === 0 ? "Late" : "Present",
      remarks: "",
    }),
  ),
);
add("leaves", {
  employeeId: emp[1].id,
  type: "Casual",
  fromDate: "2026-12-15",
  toDate: "2026-12-16",
  reason: "Family event",
  status: "Pending",
});
add("leaves", {
  employeeId: emp[4].id,
  type: "Sick",
  fromDate: "2026-11-22",
  toDate: "2026-11-23",
  reason: "Fever",
  status: "Approved",
  approvedBy: "Farriz Admin",
});
emp.forEach((e, i) =>
  ["November"].forEach((month) =>
    add("salaries", {
      employeeId: e.id,
      month,
      year: "2026",
      payDate: "2026-11-30",
      paymentMethod: "Bank",
      status: i < 4 ? "Paid" : "Due",
      basic: e.basic,
      houseRent: e.houseRent,
      medical: e.medical,
      conveyance: e.conveyance,
      mobile: e.mobile,
      overtime: 0,
      bonus: 0,
      taxDeduct: Math.round(e.grossSalary * 0.02),
      pfDeduct: 0,
      advanceDeduct: 0,
      absentDeduct: 0,
      paidAmount: i < 4 ? Math.round(e.grossSalary * 0.98) : 0,
    }),
  ),
);

/* ───────── notifications & logs ───────── */
const n = (type, title, message, roles) => ({
  id: `n-${Math.random().toString(36).slice(2, 8)}`,
  type,
  title,
  message,
  roles,
  userId: null,
  link: "",
  entity: "",
  recordId: "",
  changes: [],
  actorId: "usr-admin",
  createdAt: NOW,
  readBy: ["usr-admin"],
});
C.notifications = [
  n(
    "success",
    "Welcome to Farriz ERP",
    "Your workspace is ready. Fill an order once   every sheet auto-fills from it.",
    [],
  ),
  n(
    "info",
    "Demo data loaded",
    "Orders, samples and approvals were imported from the merchandiser’s Excel tracker.",
    ["admin", "bd_office", "us_office"],
  ),
  n(
    "warning",
    "Samples waiting for buyer",
    "Open the Order Tracker to see samples without a buyer comment.",
    ["bd_office", "us_office"],
  ),
];
C.activityLogs = [
  {
    id: "log-1",
    at: NOW,
    userId: "usr-admin",
    userName: "Farriz Admin",
    role: "admin",
    action: "created",
    entity: "orders",
    recordId: orderIds[0],
    recordLabel: C.orders[0].orderNo,
    changes: [],
    note: "Seed import from Excel tracker",
  },
];

/* ───────── write ───────── */
let total = 0;
Object.entries(C).forEach(([k, v]) => {
  fs.writeFileSync(`${OUT}/${k}.json`, JSON.stringify(v, null, 1));
  total += v.length;
});
console.log(
  `seed written: ${Object.keys(C).length} files, ${total} records, ${orderIds.length + 1} orders`,
);
