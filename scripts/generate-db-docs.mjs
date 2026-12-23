// FILE: scripts/generate-db-docs.mjs   builds docs/DATABASE.md, docs/db-schema.sql and docs/FORMS_AND_DOCUMENTS.md from the entity schema
import fs from "node:fs";
import {
  ENTITIES,
  ENTITY_BY_KEY,
} from "../src/Components/constants/schema/index.js";
import { OPTIONS } from "../src/Components/constants/options.js";

const snake = (s) => s.replace(/([A-Z])/g, "_$1").toLowerCase();
const table = (e) => snake(e.key);
const opts = (f) =>
  (Array.isArray(f.options) ? f.options : OPTIONS[f.options] || []).map(
    (o) => o.value,
  );
const sqlType = (f) =>
  ({
    text: "VARCHAR(255)",
    email: "VARCHAR(254)",
    tel: "VARCHAR(30)",
    password: "VARCHAR(255)",
    textarea: "TEXT",
    number: "DECIMAL(18,3)",
    money: "DECIMAL(18,2)",
    percent: "DECIMAL(6,2)",
    date: "DATE",
    select: "VARCHAR(80)",
    ref: "VARCHAR(40)",
    image: "MEDIUMTEXT",
    file: "JSON",
    toggle: "BOOLEAN",
  })[f.type] || "VARCHAR(255)";
const col = (c) => ({ ...c, type: c.type || "text" });
const refTargets = (f) => (f.refDynamic ? ["buyers", "suppliers"] : [f.ref]);

let md = `# Database design (generated)\n\n_Generated from \`src/Components/constants/schema\`   do not edit by hand. Run \`npm run docs:db\` after changing a schema._\n\nEvery table also has: \`id\` (PK, VARCHAR 40), \`created_at\`, \`updated_at\`, \`created_by\`, \`created_by_name\`, \`updated_by\`, \`updated_by_name\`.\n\n**Fields marked _computed_** are derived by formulas in the UI. A backend should recompute them on save (formulas are in the schema files)   the column is stored so reports stay fast.\n\n**Order inheritance:** columns marked _inherits from order_ are copied from \`orders\` when a sheet is linked to an order (\`order_id\`). When the order is corrected the backend must (1) update every linked sheet whose value still equals the old order value, (2) keep local overrides, (3) write one notification: "was → now". See \`docs/BACKEND_INTEGRATION.md\`.\n\n`;
let sql = `-- Farriz Buying House ERP   MySQL 8 / MariaDB schema (generated). Review types & indexes before production.\nSET NAMES utf8mb4;\n\n`;
const modules = {
  us: "US Office",
  bd: "BD Office",
  factory: "Factory",
  accounts: "Accounts & Bank",
  hr: "HR & Payroll",
  masters: "Master data",
  admin: "Administration",
};

ENTITIES.forEach((e) => {
  const t = table(e);
  const fields = e.sections.flatMap((s) => s.fields);
  md += `## ${e.plural}   \`${t}\`\n\n_Module: ${modules[e.module] || e.module} · REST: \`/${e.slug}\`${e.autoNo ? ` · number: \`${e.autoNo.field}\` = ${e.autoNo.prefix}${"0".repeat(e.autoNo.pad - 1)}1…` : ""}_\n\n| Column | Type | Rules / notes |\n|---|---|---|\n`;
  sql += `CREATE TABLE ${t} (\n  id VARCHAR(40) NOT NULL PRIMARY KEY,\n`;
  const fks = [];
  fields.forEach((f) => {
    const c = snake(f.key);
    const notes = [];
    if (f.required) notes.push("required");
    if (f.compute) notes.push("_computed_");
    if (f.inherit) notes.push("_inherits from order_");
    if (f.orderLink) notes.push("**FK → orders** (order link)");
    if (f.type === "ref")
      notes.push(
        `FK → ${refTargets(f).map(snake).join(" / ")}${f.refDynamic ? " (by party_type)" : ""}`,
      );
    if (f.type === "select") notes.push(`one of: ${opts(f).join(", ")}`);
    if (f.type === "file") notes.push("{name,size,type,url}");
    if (f.default !== undefined && f.default !== "")
      notes.push(`default ${JSON.stringify(f.default)}`);
    md += `| \`${c}\` | ${sqlType(f)} | ${f.label}${notes.length ? "   " + notes.join("; ") : ""} |\n`;
    sql += `  ${c} ${sqlType(f)}${f.required ? " NOT NULL" : " NULL"},\n`;
    if (f.type === "ref" && !f.refDynamic)
      fks.push(
        `  CONSTRAINT fk_${t}_${c} FOREIGN KEY (${c}) REFERENCES ${snake(f.ref)}(id)`,
      );
  });
  sql += `  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120)${fks.length ? ",\n" + fks.join(",\n") : ""}\n);\n\n`;
  md += "\n";
  (e.grids || []).forEach((g) => {
    const gt = `${t}_${snake(g.key)}`;
    md += `### Child table \`${gt}\`   ${g.title}\n\n| Column | Type | Notes |\n|---|---|---|\n| \`${t}_id\` | VARCHAR(40) | FK → ${t}.id (ON DELETE CASCADE) |\n| \`line_no\` | INT | row order |\n`;
    sql += `CREATE TABLE ${gt} (\n  id BIGINT AUTO_INCREMENT PRIMARY KEY,\n  ${t}_id VARCHAR(40) NOT NULL,\n  line_no INT NOT NULL DEFAULT 0,\n`;
    const cf = [];
    g.columns.map(col).forEach((c) => {
      const cn = snake(c.key);
      const n = [];
      if (c.compute) n.push("_computed_");
      if (c.type === "select") n.push(`one of: ${opts(c).join(", ")}`);
      if (c.type === "ref") n.push(`FK → ${snake(c.ref)}`);
      md += `| \`${cn}\` | ${sqlType(c)} | ${c.label}${n.length ? "   " + n.join("; ") : ""} |\n`;
      sql += `  ${cn} ${sqlType(c)} NULL,\n`;
      if (c.type === "ref")
        cf.push(
          `  CONSTRAINT fk_${gt}_${cn} FOREIGN KEY (${cn}) REFERENCES ${snake(c.ref)}(id)`,
        );
    });
    sql += `  CONSTRAINT fk_${gt}_parent FOREIGN KEY (${t}_id) REFERENCES ${t}(id) ON DELETE CASCADE${cf.length ? ",\n" + cf.join(",\n") : ""}\n);\n\n`;
    md += "\n";
  });
});
md += `## Other collections used by the app\n\n| Collection | Purpose | Main columns |\n|---|---|---|\n| \`notifications\` | in-app notifications | id, type, title, message, roles[], user_id, link, entity, record_id, changes (JSON: [{label, from, to}]), actor_id, created_at; read state per user in \`notification_reads(notification_id, user_id, read_at)\` |\n| \`activity_logs\` | audit trail | id, at, user_id, user_name, role, action, entity, record_id, record_label, changes (JSON), note |\n| \`roles\` | permission matrix | role, entity_key, can_view, can_create, can_edit, can_delete, can_print, can_approve |\n| \`company\` | single row, drives the printed letterhead | name, short_name, tagline, us_office, bd_office, phone, us_phone, email, website, bin, tin, letterhead_note, logo |\n\n## Relationship overview\n\n\`orders\` is the hub: every table with an \`order_id\` column belongs to one order.\n\n`;
const linked = ENTITIES.filter((e) =>
  e.sections.flatMap((s) => s.fields).some((f) => f.orderLink),
).map((e) => `\`${table(e)}\``);
md += linked.join(", ") + ".\n";
sql += `-- audit & system tables\nCREATE TABLE notifications (id VARCHAR(40) PRIMARY KEY, type VARCHAR(20), title VARCHAR(255), message TEXT, roles JSON, user_id VARCHAR(40) NULL, link VARCHAR(255), entity VARCHAR(60), record_id VARCHAR(40), changes JSON, actor_id VARCHAR(40), created_at DATETIME);\nCREATE TABLE notification_reads (notification_id VARCHAR(40), user_id VARCHAR(40), read_at DATETIME, PRIMARY KEY (notification_id, user_id));\nCREATE TABLE activity_logs (id VARCHAR(40) PRIMARY KEY, at DATETIME, user_id VARCHAR(40), user_name VARCHAR(120), role VARCHAR(30), action VARCHAR(30), entity VARCHAR(60), record_id VARCHAR(40), record_label VARCHAR(255), changes JSON, note TEXT);\nCREATE TABLE role_permissions (role VARCHAR(30), entity_key VARCHAR(60), can_view BOOLEAN, can_create BOOLEAN, can_edit BOOLEAN, can_delete BOOLEAN, can_print BOOLEAN, can_approve BOOLEAN, PRIMARY KEY (role, entity_key));\nCREATE TABLE company (id VARCHAR(20) PRIMARY KEY, name VARCHAR(255), short_name VARCHAR(80), tagline VARCHAR(255), us_office TEXT, bd_office TEXT, phone VARCHAR(40), us_phone VARCHAR(40), email VARCHAR(254), website VARCHAR(255), bin VARCHAR(60), tin VARCHAR(60), letterhead_note TEXT, logo MEDIUMTEXT);\n`;
fs.mkdirSync("docs", { recursive: true });
fs.writeFileSync("docs/DATABASE.md", md);
fs.writeFileSync("docs/db-schema.sql", sql);

// forms & documents list
let fd = `# Forms & printable documents (generated)\n\n${ENTITIES.length} forms. Every form prints on the company letterhead (logo, both office addresses, contact line, signature block,   footer).\n\n`;
Object.entries(modules).forEach(([mk, title]) => {
  const list = ENTITIES.filter((e) => e.module === mk);
  if (!list.length) return;
  fd += `## ${title}\n\n| Form | Route slug | Printed document title | Extra print layouts | Signature block |\n|---|---|---|---|---|\n`;
  list.forEach((e) => {
    fd += `| ${e.plural} | \`${e.slug}\` | ${e.print?.title || " "} | ${(e.printVariants || []).map((v) => v.label).join(", ") || " "} | ${(e.print?.signatures || []).join(" / ")} |\n`;
  });
  fd += "\n";
});
fd += `## Reports (print / Excel / CSV)\n\nOrder · Transaction · Production · Sales Invoice · Purchase Invoice · Buyer Due · Supplier Due · Sample Status · Shipment · Costing Summary · TNA Delay · Inspection Summary · Employee List · Salary Sheet · Attendance Summary\n\n## Special printable screens\n\nOrder Tracker (A3 landscape) · TNA Board · Monthly Transaction · Party Ledger · Daily Cash Book · Party Due List · Loss / Profit · every list page (Print list)\n`;
fs.writeFileSync("docs/FORMS_AND_DOCUMENTS.md", fd);
console.log(
  `docs written: ${ENTITIES.length} tables, ${ENTITIES.reduce((n, e) => n + (e.grids || []).length, 0)} child tables`,
);
