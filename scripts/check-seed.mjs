// FILE: scripts/check-seed.mjs   validates public/data/*.json against the schema (unknown keys, broken references)
import fs from "node:fs";
import {
  ENTITIES,
  ENTITY_BY_KEY,
} from "../src/Components/constants/schema/index.js";
const SYS = new Set([
  "id",
  "createdAt",
  "updatedAt",
  "createdBy",
  "createdByName",
  "updatedBy",
  "updatedByName",
]);
const read = (k) => {
  try {
    return JSON.parse(fs.readFileSync(`public/data/${k}.json`, "utf8"));
  } catch {
    return null;
  }
};
const all = Object.fromEntries(ENTITIES.map((e) => [e.key, read(e.key) || []]));
let problems = 0;
const warn = (m) => {
  problems++;
  console.log(" -", m);
};
ENTITIES.forEach((e) => {
  const fields = e.sections.flatMap((s) => s.fields);
  const keys = new Set([
    ...fields.map((f) => f.key),
    ...(e.grids || []).map((g) => g.key),
    ...SYS,
  ]);
  all[e.key].forEach((r) => {
    Object.keys(r)
      .filter((k) => !keys.has(k))
      .forEach((k) => warn(`${e.key}/${r.id}: unknown column "${k}"`));
    fields
      .filter((f) => f.type === "ref" && r[f.key])
      .forEach((f) => {
        const t = f.refDynamic ? f.refDynamic(r) : f.ref;
        if (!(all[t] || []).some((x) => x.id === r[f.key]))
          warn(`${e.key}/${r.id}: ${f.key} → missing ${t}/${r[f.key]}`);
      });
    (e.grids || []).forEach((g) =>
      (r[g.key] || []).forEach((row) =>
        g.columns
          .filter((c) => c.type === "ref" && row[c.key])
          .forEach((c) => {
            if (!(all[c.ref] || []).some((x) => x.id === row[c.key]))
              warn(
                `${e.key}/${r.id}/${g.key}: ${c.key} → missing ${c.ref}/${row[c.key]}`,
              );
          }),
      ),
    );
  });
});
console.log(
  problems
    ? `${problems} problem(s)`
    : `seed OK   ${ENTITIES.length} collections checked`,
);
process.exit(problems ? 1 : 0);
