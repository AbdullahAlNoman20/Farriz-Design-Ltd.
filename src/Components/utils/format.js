// FILE: src/Components/utils/format.js
const MONTHS = [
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
export const todayIso = () => new Date().toISOString().slice(0, 10);
export function fmtDate(d) {
  if (!d) return " ";
  const s = String(d).slice(0, 10);
  const [y, m, day] = s.split("-");
  if (!y || !m || !day) return String(d);
  return `${day} ${MONTHS[Number(m) - 1] || m} ${y}`;
}
export function fmtDateTime(d) {
  if (!d) return " ";
  const dt = new Date(d);
  if (Number.isNaN(dt.getTime())) return String(d);
  return `${fmtDate(dt.toISOString())}, ${String(dt.getHours()).padStart(2, "0")}:${String(dt.getMinutes()).padStart(2, "0")}`;
}
export function fmtNum(n, d = 0) {
  if (n === "" || n === null || n === undefined || Number.isNaN(Number(n)))
    return " ";
  return Number(n).toLocaleString("en-US", {
    minimumFractionDigits: d,
    maximumFractionDigits: Math.max(d, 2),
  });
}
export function fmtMoney(n, cur = "USD") {
  if (n === "" || n === null || n === undefined || Number.isNaN(Number(n)))
    return " ";
  const sym =
    cur === "BDT" ? "৳" : cur === "EUR" ? "€" : cur === "GBP" ? "£" : "$";
  const v = Number(n);
  return `${v < 0 ? "−" : ""}${sym}${Math.abs(v).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 3 })}`.replace(
    /\.(\d{2})0$/,
    ".$1",
  );
}
export const daysBetween = (a, b) =>
  Math.round((new Date(b) - new Date(a)) / 86400000);
export const addDays = (iso, n) => {
  const d = new Date(iso);
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
};
export const initials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();

// status → colour tone (meaningful colours: green=good, amber=waiting, red=problem, teal=info)
export function statusTone(value) {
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
