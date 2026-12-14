export default function Tabs({ tabs, active, onChange }) {
  return (
    <div className="no-print flex gap-1 overflow-x-auto border-b border-ink-100">
      {tabs.map((t) => (
        <button key={t.key} type="button" onClick={() => onChange(t.key)}
          className={`relative whitespace-nowrap px-4 py-2.5 text-sm font-semibold transition-colors duration-200 ${active === t.key ? 'text-brand-700' : 'text-ink-500 hover:text-ink-800'}`}>
          {t.label}{t.count !== undefined && <span className="ml-1.5 rounded-full bg-ink-100 px-1.5 text-[10px] text-ink-600">{t.count}</span>}
          <span className={`absolute inset-x-2 -bottom-px h-0.5 origin-left rounded bg-accent-500 transition-transform duration-300 ${active === t.key ? 'scale-x-100' : 'scale-x-0'}`} />
        </button>
      ))}
    </div>
  );
}
