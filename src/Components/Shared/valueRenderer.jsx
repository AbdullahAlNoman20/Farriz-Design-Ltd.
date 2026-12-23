// FILE: src/Components/Shared/valueRenderer.jsx   one place that formats every field value (lists, details, print, export)
import { FiPaperclip } from "react-icons/fi";
import { OPTIONS } from "../constants/options";
import { getEntity } from "../constants/schema";
import { resolveOptions } from "../utils/schemaUtils";
import { fmtDate, fmtMoney, fmtNum } from "../utils/format";
import Badge from "./Badge";

const isEmpty = (v) => v === "" || v === null || v === undefined;
function refText(field, value, rec, lookup) {
  const key =
    typeof field.refDynamic === "function"
      ? field.refDynamic(rec || {})
      : field.ref;
  const r = (lookup(key) || []).find((x) => x.id === value);
  if (!r) return String(value);
  const e = getEntity(key);
  return (e?.display ? e.display(r) : r.name || r.id) || r.id;
}
// plain string (print / export / diff)
export function formatValue(field, value, rec, lookup = () => []) {
  if (isEmpty(value)) return "";
  switch (field.type) {
    case "ref":
      return refText(field, value, rec, lookup);
    case "select": {
      const o = resolveOptions(field.options, OPTIONS).find(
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
      return "••••••";
    default:
      return String(value);
  }
}
// React node (tables / detail pages)
export function CellValue({ field, value, rec, lookup, statusKey }) {
  if (isEmpty(value))
    return (
      <span className="text-ink-400">
        {(rec?._na || []).includes(field.key) ? "N/A" : "Not provided"}
      </span>
    );
  if (field.type === "image")
    return (
      <img
        src={value}
        alt=""
        className="h-10 w-10 rounded-lg border border-ink-100 object-cover"
      />
    );
  if (field.type === "file")
    return (
      <span className="inline-flex items-center gap-1 text-xs text-teal-700">
        <FiPaperclip />
        {value?.name || "File"}
      </span>
    );
  if (field.type === "toggle")
    return (
      <Badge
        value={value ? "Yes" : "No"}
        tone={value ? "success" : "neutral"}
      />
    );
  if (
    field.key === statusKey ||
    field.badge ||
    ["status", "result", "comment", "docsStatus"].includes(field.key)
  )
    return <Badge value={formatValue(field, value, rec, lookup)} />;
  if (["money", "number", "percent"].includes(field.type))
    return (
      <span className="font-medium tabular-nums">
        {formatValue(field, value, rec, lookup)}
      </span>
    );
  return <span>{formatValue(field, value, rec, lookup)}</span>;
}
