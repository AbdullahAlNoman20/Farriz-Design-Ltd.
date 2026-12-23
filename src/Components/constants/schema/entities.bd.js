// FILE: src/Components/constants/schema/entities.bd.js   BD Office (middle layer: merchandising, tech, sourcing, samples, QC, shipment)
import {
  T,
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
  C,
  CM,
  sec,
  gcol,
  grid,
  entity,
  num,
  round,
  sumRows,
} from "./helpers";
import { inh, orderLink } from "./orderFields";

const STATUS_COLS = {};
const lineAmount = (r) => round(num(r.qty) * num(r.unitPrice));

/* ───────── Style master ───────── */
export const styles = entity({
  key: "styles",
  slug: "styles",
  module: "bd",
  label: "Style",
  plural: "Style Master",
  icon: "GiTShirt",
  quick: true,
  autoNo: { field: "code", prefix: "STY-", pad: 4 },
  display: (r) => `${r.styleNo}${r.description ? "   " + r.description : ""}`,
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

/* ───────── Tech pack ───────── */
export const techpacks = entity({
  key: "techpacks",
  slug: "tech-packs",
  module: "bd",
  label: "Tech Pack",
  plural: "Tech Packs",
  icon: "FiFileText",
  autoNo: { field: "tpNo", prefix: "TP-", pad: 5 },
  display: (r) => `${r.tpNo} · ${r.styleNo || ""} ${r.version || ""}`,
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

/* ───────── BOM ───────── */
export const boms = entity({
  key: "boms",
  slug: "bom-sheets",
  module: "bd",
  label: "BOM Sheet",
  plural: "BOM Sheets (Bill of Materials)",
  icon: "FiLayers",
  autoNo: { field: "bomNo", prefix: "BOM-", pad: 5 },
  display: (r) => `${r.bomNo} · ${r.styleNo || ""}`,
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

/* ───────── Measurement / grading sheet ───────── */
const specNum = (s) => {
  const n = parseFloat(String(s ?? "").replace(/[^0-9.\-]/g, ""));
  return Number.isFinite(n) ? n : null;
};
const baseOf = (r) => {
  const rev = specNum(r.revisedSpec);
  return rev !== null && r.revisedSpec !== "" ? rev : specNum(r.initialSpec);
};
const gradeAt = (steps, key) => (r) => {
  const b = baseOf(r);
  if (b === null) return r.revisedSpec || r.initialSpec || "";
  return round(b + steps * num(r[key]), 3);
};
export const measurements = entity({
  key: "measurements",
  slug: "measurement-sheets",
  module: "bd",
  label: "Measurement Sheet",
  plural: "Measurement & Grading Sheets",
  icon: "FiMaximize",
  autoNo: { field: "msNo", prefix: "MS-", pad: 5 },
  display: (r) => `${r.msNo} · ${r.styleNo || ""}`,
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
      T("sizeM2", "Size −2", { placeholder: "" }),
      T("sizeM1", "Size −1", { default: "1X" }),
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
      gcol.num("tol", "Tol (±)"),
      gcol.text("initialSpec", "Initial Spec"),
      gcol.text("revisedSpec", "Revised Spec"),
      gcol.num("gradeDown", "Grade ↓ (per size)"),
      gcol.num("gradeUp", "Grade ↑ (per size)"),
      gcol.calc("vM2", "Size −2", gradeAt(-2, "gradeDown"), {
        hideIf: (v) => !v.sizeM2,
      }),
      gcol.calc("vM1", "Size −1", gradeAt(-1, "gradeDown"), {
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

/* ───────── Block pattern ───────── */
export const blockPatterns = entity({
  key: "blockPatterns",
  slug: "block-patterns",
  module: "bd",
  label: "Block Pattern",
  plural: "Block Patterns",
  icon: "FiScissors",
  autoNo: { field: "bpNo", prefix: "BP-", pad: 5 },
  display: (r) => `${r.bpNo} · ${r.styleNo || ""}`,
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
      P("shrinkLength", "Shrinkage – Length %"),
      P("shrinkWidth", "Shrinkage – Width %"),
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

/* ───────── Costing / budget / booking ───────── */
export const costings = entity({
  key: "costings",
  slug: "costing-sheets",
  module: "bd",
  label: "Costing Sheet",
  plural: "Costing Sheets",
  icon: "FiDollarSign",
  autoNo: { field: "costNo", prefix: "CST-", pad: 5 },
  display: (r) => `${r.costNo} · ${r.styleNo || ""} ${r.version || ""}`,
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
    signatures: ["Prepared By (BD Merchandiser)", "Checked By", "Approved By"],
  },
});

export const budgets = entity({
  key: "budgets",
  slug: "budgets",
  module: "bd",
  label: "Budget",
  plural: "Order Budgets",
  icon: "FiPieChart",
  autoNo: { field: "budgetNo", prefix: "BDG-", pad: 5 },
  display: (r) => `${r.budgetNo} · ${r.styleNo || ""}`,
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
            num(r.consPerPc) * (1 + num(r.wastagePct) / 100) * num(v.totalQty),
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

export const bookings = entity({
  key: "bookings",
  slug: "material-bookings",
  module: "bd",
  label: "Material Booking",
  plural: "Material / Fabric Bookings",
  icon: "FiBookmark",
  autoNo: { field: "bookingNo", prefix: "BKG-", pad: 5 },
  display: (r) => `${r.bookingNo} · ${r.styleNo || ""}`,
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
      T("bookingNo", "Booking No.", { readOnly: true, placeholder: "Auto" }),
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
      inh(["buyerId", "styleNo", "pantone", "yarnCount", "itemDescription"]),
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

/* ───────── Factory sourcing / contract / LC ───────── */
export const factoryQuotations = entity({
  key: "factoryQuotations",
  slug: "factory-quotations",
  module: "bd",
  label: "Factory Quotation",
  plural: "Factory Quotations (RFQ)",
  icon: "FiSend",
  autoNo: { field: "rfqNo", prefix: "RFQ-", pad: 5 },
  display: (r) => `${r.rfqNo} · ${r.styleNo || ""}`,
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

export const salesContracts = entity({
  key: "salesContracts",
  slug: "sales-contracts",
  module: "bd",
  label: "Sales Contract",
  plural: "Sales Contracts (to Factory)",
  icon: "FiFileText",
  autoNo: { field: "contractNo", prefix: "SC-", pad: 5 },
  display: (r) => `${r.contractNo} · ${r.styleNo || ""}`,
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
      T("contractNo", "Contract No.", { readOnly: true, placeholder: "Auto" }),
      orderLink(),
      R("factoryId", "Factory", "factories", { required: true, inherit: true }),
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

export const btbLcs = entity({
  key: "btbLcs",
  slug: "back-to-back-lc",
  module: "bd",
  label: "Back-to-Back LC",
  plural: "Back-to-Back LCs",
  icon: "FiCreditCard",
  autoNo: { field: "lcNo", prefix: "BTB-", pad: 4 },
  display: (r) => `${r.lcNo} · ${r.item || ""}`,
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
      T("item", "Item (Yarn / Trims …)"),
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

export const purchaseOrders = entity({
  key: "purchaseOrders",
  slug: "material-purchase-orders",
  module: "bd",
  label: "Material PO",
  plural: "Material Purchase Orders (Sourcing)",
  icon: "FiShoppingBag",
  autoNo: { field: "poNo", prefix: "MPO-", pad: 5 },
  display: (r) => `${r.poNo} · ${r.category || ""}`,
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
      R("supplierId", "Supplier", "suppliers", { required: true, quick: true }),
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

export const accessoriesOrders = entity({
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
      T("invoiceNo", "Invoice No.", { readOnly: true, placeholder: "Auto" }),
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

/* ───────── Samples / TNA / compliance / QC / tests ───────── */
const SIZE_KEYS = [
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
export const samples = entity({
  key: "samples",
  slug: "samples",
  module: "bd",
  label: "Sample",
  plural: "Sample Tracker (Fit · L/D · PP · TOP …)",
  icon: "FiBox",
  autoNo: { field: "sampleNo", prefix: "SMP-", pad: 5 },
  display: (r) => `${r.sampleNo} · ${r.stage || ""}`,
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
      S("comment", "Buyer Comment", "approvalComment", { default: "Pending" }),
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

const TNA_TEMPLATE = [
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
export { TNA_TEMPLATE };
export const tna = entity({
  key: "tna",
  slug: "tna",
  module: "bd",
  label: "TNA",
  plural: "Time & Action Calendars",
  icon: "FiCalendar",
  autoNo: { field: "tnaNo", prefix: "TNA-", pad: 5 },
  display: (r) => `${r.tnaNo} · ${r.styleNo || ""}`,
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
      inh(["buyerId", "styleNo", "shipmentDate", "factoryExDate", "factoryId"]),
    ),
    sec("Progress (auto)", [
      C("progress", "Completed %", (v) => {
        const r = v.tasks || [];
        return r.length
          ? round((r.filter((x) => x.actualDate).length / r.length) * 100, 0)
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
              x.plannedDate < new Date().toISOString().slice(0, 10),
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

export const compliance = entity({
  key: "compliance",
  slug: "approvals",
  module: "bd",
  label: "Approval",
  plural: "Trim & Compliance Approvals",
  icon: "FiCheckSquare",
  autoNo: { field: "approvalNo", prefix: "APR-", pad: 5 },
  display: (r) => `${r.approvalNo} · ${r.type || ""}`,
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
      T("approvalNo", "Approval No.", { readOnly: true, placeholder: "Auto" }),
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

export const ppMeetings = entity({
  key: "ppMeetings",
  slug: "pp-meetings",
  module: "bd",
  label: "PP Meeting",
  plural: "Pre-Production Meetings",
  icon: "FiUsers",
  autoNo: { field: "ppmNo", prefix: "PPM-", pad: 4 },
  display: (r) => `${r.ppmNo} · ${r.styleNo || ""}`,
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

export const inspections = entity({
  key: "inspections",
  slug: "inspections",
  module: "bd",
  label: "Inspection",
  plural: "QC / Inspection Reports",
  icon: "FiSearch",
  autoNo: { field: "inspNo", prefix: "INS-", pad: 5 },
  display: (r) => `${r.inspNo} · ${r.type || ""}`,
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
      T("inspNo", "Inspection No.", { readOnly: true, placeholder: "Auto" }),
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

export const labTests = entity({
  key: "labTests",
  slug: "test-reports",
  module: "bd",
  label: "Test Report",
  plural: "Lab Test Reports",
  icon: "FiActivity",
  autoNo: { field: "reportNo", prefix: "TST-", pad: 4 },
  display: (r) => `${r.reportNo} · ${r.test || ""}`,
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

/* ───────── Shipment & finance docs ───────── */
export const shipments = entity({
  key: "shipments",
  slug: "shipments",
  module: "bd",
  label: "Shipment",
  plural: "Shipments & Export Documents",
  icon: "FiTruck",
  autoNo: { field: "shipNo", prefix: "SHIP-", pad: 5 },
  display: (r) => `${r.shipNo} · ${r.invoiceNo || ""}`,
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
      T("invoiceNo", "Invoice No.", { placeholder: "e.g. CKCL/FDI-14/2026" }),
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

export const commissionInvoices = entity({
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

export const debitCreditNotes = entity({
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

export const documents = entity({
  key: "documents",
  slug: "document-store",
  module: "bd",
  label: "Document",
  plural: "Document Store (Order Files)",
  icon: "FiFolder",
  autoNo: { field: "docNo", prefix: "DOC-", pad: 5 },
  display: (r) => `${r.docNo} · ${r.title || ""}`,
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
