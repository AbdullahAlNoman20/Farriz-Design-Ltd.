import { FiCheckCircle, FiAlertTriangle, FiInfo, FiXCircle, FiRefreshCw, FiX } from 'react-icons/fi';
import { Link } from 'react-router-dom';
const STYLE = {
  success: ['border-brand-300 bg-brand-50 text-brand-800', FiCheckCircle, 'text-brand-600'],
  warning: ['border-accent-300 bg-accent-50 text-accent-800', FiAlertTriangle, 'text-accent-600'],
  error: ['border-rose-300 bg-rose-50 text-rose-800', FiXCircle, 'text-rose-600'],
  info: ['border-teal-200 bg-teal-50 text-teal-800', FiInfo, 'text-teal-600'],
  change: ['border-navy-200 bg-navy-50 text-navy-800', FiRefreshCw, 'text-navy-600']
};
export default function Toast({ toast, onClose }) {
  const [cls, Ico, ico] = STYLE[toast.type] || STYLE.info;
  const body = (
    <div className="min-w-0 flex-1">
      {toast.title && <p className="truncate text-sm font-bold">{toast.title}</p>}
      <p className="line-clamp-3 text-[13px] leading-snug">{toast.message}</p>
    </div>
  );
  return (
    <div className={`pointer-events-auto flex animate-slide-right items-start gap-3 rounded-xl border p-3 ${cls}`} role="status">
      <Ico size={18} className={`mt-0.5 shrink-0 ${ico}`} />
      {toast.link ? <Link to={toast.link} onClick={onClose} className="min-w-0 flex-1 hover:underline">{body}</Link> : body}
      <button type="button" onClick={onClose} className="btn-icon h-6 w-6 shrink-0" aria-label="Dismiss"><FiX size={14} /></button>
    </div>
  );
}
