// FILE: src/Components/utils/sanitize.js
// Defense-in-depth sanitizers for values coming from JSON / localStorage / forms before render or storage.
export function sanitizeText(value, maxLength = 500) {
  if (value === null || value === undefined) return '';
  return String(value).replace(/<[^>]*>/g, '').replace(/[<>]/g, '').trim().slice(0, maxLength);
}
export function sanitizeEmail(value) {
  const str = sanitizeText(value, 254).toLowerCase();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(str) ? str : '';
}
export function safeJsonParse(raw, fallback) {
  if (!raw) return fallback;
  try { const parsed = JSON.parse(raw); return parsed ?? fallback; } catch { return fallback; }
}
// strips tags from every string inside a record (used before saving form data)
export function sanitizeDeep(value, depth = 0) {
  if (depth > 6) return value;
  if (typeof value === 'string') return value.startsWith('data:') ? value : value.replace(/<[^>]*>/g, '').replace(/[<>]/g, '');
  if (Array.isArray(value)) return value.map((v) => sanitizeDeep(v, depth + 1));
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, sanitizeDeep(v, depth + 1)]));
  return value;
}
