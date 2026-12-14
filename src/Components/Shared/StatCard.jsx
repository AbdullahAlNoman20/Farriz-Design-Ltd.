import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
const TONES = { brand: 'bg-brand-50 text-brand-700', accent: 'bg-accent-50 text-accent-700', navy: 'bg-navy-50 text-navy-700', teal: 'bg-teal-50 text-teal-700', rose: 'bg-rose-50 text-rose-700', ink: 'bg-ink-100 text-ink-700' };
function useCountUp(target, ms = 800) {
  const [v, setV] = useState(0); const raf = useRef();
  useEffect(() => { const t0 = performance.now(); const to = Number(target) || 0; const tick = (t) => { const p = Math.min(1, (t - t0) / ms); setV(to * (1 - Math.pow(1 - p, 3))); if (p < 1) raf.current = requestAnimationFrame(tick); }; raf.current = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf.current); }, [target, ms]);
  return v;
}
export default function StatCard({ label, value, prefix = '', suffix = '', decimals = 0, icon = 'FiActivity', tone = 'brand', hint }) {
  const v = useCountUp(value);
  return (
    <div className="card card-hover flex items-center gap-3 p-4">
      <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${TONES[tone] || TONES.brand}`}><Icon name={icon} size={20} /></div>
      <div className="min-w-0">
        <p className="truncate font-display text-xl font-extrabold text-ink-900">{prefix}{v.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}{suffix}</p>
        <p className="truncate text-xs font-medium text-ink-500">{label}</p>
        {hint && <p className="truncate text-[11px] text-ink-400">{hint}</p>}
      </div>
    </div>
  );
}
