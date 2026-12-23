// FILE: src/Components/utils/diff.js   "was X → now Y" change detection driven by the schema
import { allFieldsOf } from "./schemaUtils";

const isEmpty = (v) => v === "" || v === null || v === undefined;
export function displayValue(field, value, peek, rec = {}) {
  if (isEmpty(value)) return " ";
  if (field.type === "ref") {
    const key =
      typeof field.refDynamic === "function"
        ? field.refDynamic(rec)
        : field.ref;
    const found = (peek ? peek(key) : []).find((r) => r.id === value);
    return found
      ? found.name ||
          found.orderNo ||
          found.styleNo ||
          found.code ||
          found.email ||
          value
      : String(value);
  }
  if (field.type === "toggle") return value ? "Yes" : "No";
  if (field.type === "image" || field.type === "file") return "[file]";
  return String(value);
}
// returns [{ key, label, from, to }]
export function diffRecords(entity, oldRec, newRec, peek) {
  const out = [];
  allFieldsOf(entity).forEach((f) => {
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
      from: displayValue(f, a, peek, oldRec),
      to: displayValue(f, b, peek, newRec),
    });
  });
  (entity.grids || []).forEach((g) => {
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
