// Pure-SVG charts (no library): animated, flat colours, no shadows / gradients.
const PALETTE = ['#0f8a3c', '#e08f17', '#0c849c', '#1f4179', '#7fd293', '#fcc062', '#66c8d9', '#5a85cb'];
export const pickColor = (i) => PALETTE[i % PALETTE.length];

export function BarChart({ data, height = 190, unit = '' }) {
  const max = Math.max(1, ...data.map((d) => d.value)); const w = 100 / Math.max(1, data.length);
  return (
    <div className="w-full">
      <svg viewBox={`0 0 100 ${height / 2.2}`} preserveAspectRatio="none" className="h-44 w-full">
        {[0.25, 0.5, 0.75, 1].map((g) => <line key={g} x1="0" x2="100" y1={(height / 2.2) * (1 - g)} y2={(height / 2.2) * (1 - g)} stroke="#eceef2" strokeWidth="0.3" />)}
        {data.map((d, i) => { const h = (d.value / max) * (height / 2.2 - 4); return (
          <rect key={d.label} x={i * w + w * 0.2} y={height / 2.2 - h} width={w * 0.6} height={h} rx="0.8" fill={d.color || pickColor(i)} style={{ transformOrigin: `${i * w + w * 0.5}px ${height / 2.2}px`, animation: `growY .8s ${i * 0.06}s cubic-bezier(.2,.7,.2,1) both` }}><title>{`${d.label}: ${d.value}${unit}`}</title></rect>); })}
      </svg>
      <div className="mt-1 flex">{data.map((d) => <span key={d.label} className="flex-1 truncate px-0.5 text-center text-[10px] text-ink-500" title={d.label}>{d.label}</span>)}</div>
      <style>{'@keyframes growY{from{transform:scaleY(0)}to{transform:scaleY(1)}}'}</style>
    </div>
  );
}

export function LineChart({ series, labels, height = 190 }) {
  const all = series.flatMap((s) => s.values); const max = Math.max(1, ...all); const H = height / 2.2; const n = Math.max(1, labels.length - 1);
  const pts = (vals) => vals.map((v, i) => `${(i / n) * 96 + 2},${H - 3 - (v / max) * (H - 8)}`).join(' ');
  return (
    <div className="w-full">
      <svg viewBox={`0 0 100 ${H}`} preserveAspectRatio="none" className="h-44 w-full">
        {[0.25, 0.5, 0.75, 1].map((g) => <line key={g} x1="0" x2="100" y1={H * (1 - g)} y2={H * (1 - g)} stroke="#eceef2" strokeWidth="0.3" />)}
        {series.map((s, si) => (<g key={s.name}><polyline points={pts(s.values)} fill="none" stroke={s.color || pickColor(si)} strokeWidth="0.9" strokeLinejoin="round" strokeLinecap="round" pathLength="1" style={{ strokeDasharray: 1, strokeDashoffset: 1, animation: 'drawLine 1.2s ease forwards' }} />
          {s.values.map((v, i) => <circle key={i} cx={(i / n) * 96 + 2} cy={H - 3 - (v / max) * (H - 8)} r="0.9" fill="#fff" stroke={s.color || pickColor(si)} strokeWidth="0.5"><title>{`${s.name} · ${labels[i]}: ${v}`}</title></circle>)}</g>))}
      </svg>
      <div className="mt-1 flex">{labels.map((l) => <span key={l} className="flex-1 text-center text-[10px] text-ink-500">{l}</span>)}</div>
      <div className="mt-2 flex flex-wrap gap-3">{series.map((s, i) => <span key={s.name} className="flex items-center gap-1.5 text-xs text-ink-600"><i className="h-2.5 w-2.5 rounded-sm" style={{ background: s.color || pickColor(i) }} />{s.name}</span>)}</div>
      <style>{'@keyframes drawLine{to{stroke-dashoffset:0}}'}</style>
    </div>
  );
}

export function DonutChart({ data, size = 150 }) {
  const total = data.reduce((s, d) => s + d.value, 0) || 1; let acc = 0; const r = 15.9;
  return (
    <div className="flex flex-wrap items-center gap-5">
      <svg viewBox="0 0 36 36" style={{ width: size, height: size }} className="-rotate-90">
        <circle cx="18" cy="18" r={r} fill="none" stroke="#eceef2" strokeWidth="4.2" />
        {data.map((d, i) => { const len = (d.value / total) * 100; const el = (
          <circle key={d.label} cx="18" cy="18" r={r} fill="none" stroke={d.color || pickColor(i)} strokeWidth="4.2" strokeDasharray={`${len} ${100 - len}`} strokeDashoffset={-acc} pathLength="100" style={{ transition: 'stroke-dasharray .8s' }}><title>{`${d.label}: ${d.value}`}</title></circle>); acc += len; return el; })}
      </svg>
      <ul className="space-y-1.5">{data.map((d, i) => <li key={d.label} className="flex items-center gap-2 text-xs text-ink-700"><i className="h-2.5 w-2.5 rounded-sm" style={{ background: d.color || pickColor(i) }} /><span className="min-w-24">{d.label}</span><b>{d.value}</b></li>)}</ul>
    </div>
  );
}

export function ProgressBar({ value, tone = 'brand', label }) {
  const c = { brand: 'bg-brand-500', accent: 'bg-accent-500', teal: 'bg-teal-500', rose: 'bg-rose-500', navy: 'bg-navy-500' }[tone];
  return (
    <div>
      {label && <div className="mb-1 flex justify-between text-[11px] text-ink-500"><span>{label}</span><b>{Math.round(value)}%</b></div>}
      <div className="h-2 overflow-hidden rounded-full bg-ink-100"><div className={`h-full origin-left animate-grow rounded-full ${c}`} style={{ width: `${Math.min(100, Math.max(0, value))}%` }} /></div>
    </div>
  );
}
