// FILE: src/Components/Shared/NotificationBell.jsx
import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiBell, FiCheck, FiRefreshCw, FiAlertTriangle, FiInfo, FiCheckCircle, FiXCircle } from 'react-icons/fi';
import { useNotifications } from '../hooks/useNotifications';
import { useAuth } from '../hooks/useAuth';
import { fmtDateTime } from '../utils/format';

const ICON = { success: [FiCheckCircle, 'text-brand-600 bg-brand-50'], warning: [FiAlertTriangle, 'text-accent-600 bg-accent-50'], error: [FiXCircle, 'text-rose-600 bg-rose-50'], info: [FiInfo, 'text-teal-600 bg-teal-50'], change: [FiRefreshCw, 'text-navy-600 bg-navy-50'] };
export default function NotificationBell({ allPath }) {
  const { items, unread, ring, markRead, markAllRead } = useNotifications(); const { user } = useAuth(); const navigate = useNavigate();
  const [open, setOpen] = useState(false); const box = useRef();
  useEffect(() => { const h = (e) => box.current && !box.current.contains(e.target) && setOpen(false); document.addEventListener('mousedown', h); return () => document.removeEventListener('mousedown', h); }, []);
  const go = (n) => { markRead(n.id); setOpen(false); if (n.link) navigate(n.link); };
  return (
    <div ref={box} className="relative no-print">
      <button type="button" className="btn-icon relative h-10 w-10" onClick={() => setOpen((o) => !o)} aria-label="Notifications">
        <FiBell key={ring} size={20} className={ring ? 'animate-wiggle' : ''} />
        {unread > 0 && <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white"><span className="absolute inset-0 animate-pulse-dot rounded-full bg-rose-400" /><span className="relative">{unread > 99 ? '99+' : unread}</span></span>}
      </button>
      {open && (
        <div className="absolute right-0 z-50 mt-2 w-[24rem] max-w-[92vw] animate-scale-in overflow-hidden rounded-2xl border border-ink-100 bg-white">
          <div className="flex items-center justify-between border-b border-ink-100 px-4 py-3"><h4 className="font-display text-sm font-bold">Notifications <span className="text-ink-400">({unread} new)</span></h4><button className="btn btn-ghost btn-sm" onClick={markAllRead}><FiCheck /> Mark all read</button></div>
          <ul className="max-h-[26rem] divide-y divide-ink-50 overflow-y-auto">
            {items.length === 0 && <li className="px-4 py-10 text-center text-sm text-ink-400">You are all caught up.</li>}
            {items.slice(0, 20).map((n) => { const [Ico, cls] = ICON[n.type] || ICON.info; const isNew = !(n.readBy || []).includes(user?.id); return (
              <li key={n.id}><button type="button" onClick={() => go(n)} className={`flex w-full items-start gap-3 px-4 py-3 text-left transition-colors duration-150 hover:bg-ink-50 ${isNew ? 'bg-brand-50/40' : ''}`}>
                <span className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${cls}`}><Ico size={16} /></span>
                <span className="min-w-0 flex-1"><span className="block truncate text-sm font-semibold text-ink-900">{n.title}</span><span className="line-clamp-2 text-xs text-ink-500">{n.message}</span><span className="text-[10px] text-ink-400">{fmtDateTime(n.createdAt)}</span></span>
                {isNew && <span className="mt-1.5 h-2 w-2 rounded-full bg-brand-600" />}</button></li>); })}
          </ul>
          <Link to={allPath} onClick={() => setOpen(false)} className="block border-t border-ink-100 px-4 py-2.5 text-center text-xs font-semibold text-brand-700 hover:bg-brand-50">See all notifications</Link>
        </div>)}
    </div>
  );
}
