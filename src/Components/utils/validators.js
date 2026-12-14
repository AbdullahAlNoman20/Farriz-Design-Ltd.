// FILE: src/Components/utils/validators.js
export const isRequired = (v) => v !== null && v !== undefined && String(v).trim().length > 0;
export const isValidEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v || '').trim());
export const isValidPhone = (v) => !v || /^[0-9+\-()\s]{6,20}$/.test(String(v).trim());
export const minLength = (v, len) => String(v || '').trim().length >= len;

export function validateLoginForm({ email, password }) {
  const errors = {};
  if (!isRequired(email)) errors.email = 'Email is required.';
  else if (!isValidEmail(email)) errors.email = 'Enter a valid email address.';
  if (!isRequired(password)) errors.password = 'Password is required.';
  else if (!minLength(password, 6)) errors.password = 'Password must be at least 6 characters.';
  return { valid: Object.keys(errors).length === 0, errors };
}

// Generic validator driven by the entity schema (required, email, phone, negative numbers, date order)
export function validateEntity(entity, values) {
  const errors = {};
  entity.sections.forEach((s) => s.fields.forEach((f) => {
    if (f.showIf && !f.showIf(values)) return;
    const v = values[f.key];
    if (f.required && !f.readOnly && !isRequired(v)) errors[f.key] = `${f.label} is required.`;
    if (f.type === 'email' && v && !isValidEmail(v)) errors[f.key] = 'Enter a valid email address.';
    if (f.type === 'tel' && v && !isValidPhone(v)) errors[f.key] = 'Enter a valid phone number.';
    if (['number', 'money', 'percent'].includes(f.type) && v !== '' && v !== undefined && v !== null && Number(v) < 0 && !f.allowNegative) errors[f.key] = `${f.label} cannot be negative.`;
    if (f.type === 'percent' && Number(v) > 100) errors[f.key] = `${f.label} cannot exceed 100%.`;
  }));
  if (values.fromDate && values.toDate && values.toDate < values.fromDate) errors.toDate = 'To date must be after From date.';
  if (values.contractDate && values.expiryDate && values.expiryDate < values.contractDate) errors.expiryDate = 'Expiry date must be after contract date.';
  (entity.grids || []).forEach((g) => {
    if (g.min && (values[g.key] || []).filter((r) => Object.values(r).some((x) => x !== '' && x != null)).length < g.min) errors[g.key] = `Add at least ${g.min} row in "${g.title}".`;
  });
  return { valid: Object.keys(errors).length === 0, errors };
}
