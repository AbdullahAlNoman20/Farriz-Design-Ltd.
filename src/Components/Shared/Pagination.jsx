import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
export default function Pagination({ page, pages, onPage, total, perPage }) {
  if (pages <= 1) return <div className="px-1 py-2 text-xs text-ink-400">{total} record(s)</div>;
  const nums = []; for (let i = 1; i <= pages; i++) if (i === 1 || i === pages || Math.abs(i - page) <= 1) nums.push(i); else if (nums[nums.length - 1] !== '…') nums.push('…');
  return (
    <div className="no-print flex flex-wrap items-center justify-between gap-2 px-1 py-3">
      <span className="text-xs text-ink-400">Showing {(page - 1) * perPage + 1}–{Math.min(page * perPage, total)} of {total}</span>
      <div className="flex items-center gap-1">
        <button className="btn-icon" disabled={page === 1} onClick={() => onPage(page - 1)} aria-label="Previous"><FiChevronLeft /></button>
        {nums.map((n, i) => n === '…' ? <span key={i} className="px-1 text-ink-300">…</span> : (
          <button key={n} onClick={() => onPage(n)} className={`h-8 min-w-8 rounded-lg px-2 text-xs font-semibold transition-all duration-200 ${n === page ? 'bg-brand-600 text-white' : 'text-ink-600 hover:bg-ink-100'}`}>{n}</button>))}
        <button className="btn-icon" disabled={page === pages} onClick={() => onPage(page + 1)} aria-label="Next"><FiChevronRight /></button>
      </div>
    </div>
  );
}
