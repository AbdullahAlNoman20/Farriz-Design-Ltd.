export default function FormField({ label, error, children, htmlFor, required, hint }) {
  return (
    <div className="flex flex-col gap-1">
      {label && <label htmlFor={htmlFor} className="label">{label} {required && <span className="text-rose-500">*</span>}</label>}
      {children}
      {hint && !error && <span className="text-[11px] text-ink-400">{hint}</span>}
      {error && <span className="animate-fade-in text-xs font-medium text-rose-600">{error}</span>}
    </div>
  );
}
