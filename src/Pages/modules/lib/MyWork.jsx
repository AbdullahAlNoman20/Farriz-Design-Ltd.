// FILE: src/Pages/modules/lib/MyWork.jsx — "Your work now": what is waiting for this role, each item opens the work itself
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheckCircle, FiMap } from 'react-icons/fi';
import { can } from '../../../Components/constants/permissions';
import { getEntity } from '../../../Components/constants/schema';
import { useAuth } from '../../../Components/hooks/useAuth';
import { useCollections } from '../../../Components/hooks/useCollection';
import { readLogs } from '../../../Components/services/activityLog';
import { actionPath, buildTasks, fmtSpan, roleLabel, ROLES_WITH_WORK, WORKFLOW_KEYS } from './workflow';

const ROLE_OF_MODULE = { 'us-office': 'us_office', 'bd-office': 'bd_office', factory: 'factory', accounts: 'accounts', hr: 'hr' };
const DAY = 86400000;

export default function MyWork({ module }) {
  const { user } = useAuth(); const { data, loading } = useCollections(WORKFLOW_KEYS);
  const base = `/app/${module}`; const moduleRole = ROLE_OF_MODULE[module] || null; // null = management sees every role
  const [role, setRole] = useState(moduleRole || 'all'); const [all, setAll] = useState(false);
  const tasks = useMemo(() => (loading ? [] : buildTasks(data, readLogs())), [data, loading]);
  if (loading) return null;
  const visible = tasks.filter((t) => can(user.role, t.entityKey, 'view'));
  const mine = visible.filter((t) => (moduleRole ? t.roleId === moduleRole : role === 'all' || t.roleId === role));
  const shown = all ? mine : mine.slice(0, 6);
  const counts = Object.fromEntries(ROLES_WITH_WORK.map((r) => [r, visible.filter((t) => t.roleId === r).length]));
  const tone = (ms) => (ms === null ? 'text-ink-500' : ms > 7 * DAY ? 'bg-rose-50 text-rose-700' : ms > 3 * DAY ? 'bg-amber-50 text-amber-700' : 'bg-ink-100 text-ink-700');

  return (
    <section className="card mb-5 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink-100 bg-ink-50 px-4 py-3">
        <div><h2 className="font-display text-base font-extrabold text-navy-900">Your work now</h2><p className="text-xs text-ink-500">{moduleRole ? `Everything that is waiting for ${roleLabel(moduleRole)}. Click an item to do it.` : 'Everything that is waiting for each team. Click an item to open it.'}</p></div>
        <span className={`pill ${mine.length ? 'pill-warning' : 'pill-success'}`}>{mine.length} waiting</span>
      </div>
      {!moduleRole && <div className="flex flex-wrap gap-2 border-b border-ink-100 px-4 py-2.5">{[['all', 'All teams', visible.length], ...ROLES_WITH_WORK.map((r) => [r, roleLabel(r), counts[r]])].map(([k, l, n]) => <button key={k} type="button" onClick={() => setRole(k)} className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${role === k ? 'border-brand-600 bg-brand-600 text-white' : 'border-ink-200 bg-white text-ink-700 hover:border-brand-400'}`}>{l} <span className="opacity-75">{n}</span></button>)}</div>}
      {mine.length === 0 ? (
        <p className="flex items-center justify-center gap-2 px-4 py-10 text-sm text-ink-500"><FiCheckCircle className="text-brand-600" /> Nothing is waiting right now.</p>
      ) : (
        <ul className="divide-y divide-ink-50">{shown.map((t) => { const e = getEntity(t.entityKey); const ok = t.to.mode === 'create' ? can(user.role, t.entityKey, 'create') : t.to.mode === 'edit' ? can(user.role, t.entityKey, 'edit') : true;
          return (
            <li key={t.id} className="flex flex-wrap items-center gap-3 px-4 py-3 transition-colors hover:bg-ink-50">
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${t.kind === 'order' ? 'bg-accent-100 text-accent-700' : 'bg-brand-50 text-brand-700'}`}><FiArrowRight size={17} /></span>
              <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-ink-900">{t.title}</p>
                <p className="truncate text-xs text-ink-500">{t.sub}{t.progress ? ` · ${t.progress}` : ''}{!moduleRole ? ` · ${roleLabel(t.roleId)}` : ''}</p></div>
              {t.waitMs !== null && <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${tone(t.waitMs)}`}>waiting {fmtSpan(t.waitMs)}</span>}
              <div className="flex gap-2">
                {t.orderId && <Link to={`${base}/order-tracker/${t.orderId}`} className="btn btn-outline btn-sm" title="See where this order is"><FiMap /> Roadmap</Link>}
                {ok && <Link to={t.kind === 'order' ? actionPath(t.to, base, t.orderId) : `${base}/${e.slug}/${t.to.id}`} className="btn btn-primary btn-sm">{t.kind === 'order' && t.to.mode === 'create' ? 'Create' : 'Open'} <FiArrowRight /></Link>}
              </div>
            </li>); })}</ul>)}
      {mine.length > 6 && <button type="button" onClick={() => setAll((a) => !a)} className="w-full border-t border-ink-100 px-4 py-2.5 text-center text-xs font-semibold text-brand-700 hover:bg-ink-50">{all ? 'Show fewer' : `Show all ${mine.length}`}</button>}
    </section>
  );
}