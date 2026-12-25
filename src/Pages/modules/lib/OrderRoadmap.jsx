// FILE: src/Pages/modules/lib/OrderRoadmap.jsx — pipeline of one order: where it started, where it is now, what is waiting
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheck, FiClock, FiUser } from 'react-icons/fi';
import { can } from '../../../Components/constants/permissions';
import { getEntity } from '../../../Components/constants/schema';
import { useAuth } from '../../../Components/hooks/useAuth';
import { readLogs } from '../../../Components/services/activityLog';
import { fmtDateTime } from '../../../Components/utils/format';
import { actionPath, evaluateOrder, fmtSpan, indexLogs, PHASES, roleLabel } from './workflow';

export default function OrderRoadmap({ order, data, base }) {
  const { user } = useAuth();
  const ev = useMemo(() => evaluateOrder(order, data, indexLogs(readLogs())), [order, data]);
  const phaseName = Object.fromEntries(PHASES);
  const lastDone = [...ev.steps].reverse().find((s) => s.state === 'done');
  const canDo = (a) => a && (a.mode === 'create' ? can(user.role, a.entity, 'create') : a.mode === 'edit' ? can(user.role, a.entity, 'edit') : can(user.role, a.entity, 'view'));
  let lastPhase = '';

  return (
    <section className="card mb-5 p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h3 className="border-b-2 border-brand-600 pb-1 font-display text-sm font-extrabold uppercase tracking-wide text-brand-800">Order roadmap</h3>
        <span className={`pill ${ev.finished ? 'pill-success' : 'pill-info'}`}>{ev.done} of {ev.total} steps done</span>
      </div>

      <p className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-1 rounded-xl bg-ink-50 px-4 py-2.5 text-sm text-ink-800">
        <span>Started <b>{fmtDateTime(ev.startedAt)}</b>{ev.startedBy ? <> by <b>{ev.startedBy}</b></> : ''}</span>
        {ev.elapsedMs !== null && <span className="flex items-center gap-1"><FiClock size={13} /> {fmtSpan(ev.elapsedMs)} {ev.finished ? 'in total' : 'so far'}</span>}
        {ev.cancelled ? <b className="text-rose-700">This order was cancelled.</b> : ev.finished ? <b className="text-brand-700">All steps are finished.</b> : <span>Now waiting for <b>{ev.ready.map((s) => `${roleLabel(s.owner)}: ${s.label}`).join('  ·  ') || '—'}</b></span>}
        {lastDone && <span className="text-xs text-ink-500">Last finished: {lastDone.label}</span>}
      </p>

      <div className="mb-5 grid grid-cols-2 gap-2 md:grid-cols-6">{PHASES.map(([k, name]) => { const st = ev.steps.filter((s) => s.phase === k); const d = st.filter((s) => s.state === 'done').length; return (
        <div key={k} className="rounded-lg border border-ink-100 p-2"><p className="truncate text-[11px] font-bold text-ink-700">{name}</p><div className="my-1 h-1.5 overflow-hidden rounded-full bg-ink-100"><div className="h-full rounded-full bg-brand-600 transition-all duration-700" style={{ width: `${(d / st.length) * 100}%` }} /></div><p className="text-[10px] text-ink-500">{d} of {st.length}</p></div>); })}</div>

      <ol>
        {ev.steps.map((s, i) => {
          const newPhase = s.phase !== lastPhase; lastPhase = s.phase; const last = i === ev.steps.length - 1;
          const node = s.state === 'done' ? 'bg-brand-600 text-white' : s.state === 'skipped' ? 'bg-ink-100 text-ink-400' : s.state === 'ready' && !ev.cancelled ? 'bg-accent-500 text-white ring-4 ring-accent-200' : 'bg-ink-200 text-ink-500';
          const card = s.state === 'done' ? 'border-brand-200 bg-brand-50/50' : s.state === 'skipped' ? 'border-dashed border-ink-200 bg-white opacity-75' : s.state === 'ready' && !ev.cancelled ? 'border-accent-400 bg-accent-50 shadow-sm' : 'border-ink-100 bg-white opacity-60 blur-[0.7px] transition hover:opacity-100 hover:blur-none print:opacity-70 print:blur-none';
          return (
            <li key={s.key} style={{ breakInside: 'avoid' }}>
              {newPhase && <p className="mb-1.5 ml-12 mt-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-accent-700">{phaseName[s.phase]}</p>}
              <div className="flex gap-3">
                <div className="relative flex w-9 shrink-0 justify-center">
                  <span className={`z-10 flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold ${node} ${s.state === 'ready' && !ev.cancelled ? 'animate-pulse' : ''}`}>{s.state === 'done' ? <FiCheck size={18} /> : s.state === 'skipped' ? '–' : i + 1}</span>
                  {!last && <span className={`absolute left-1/2 top-9 -ml-px h-[calc(100%-0.5rem)] w-0.5 ${s.state === 'done' ? 'bg-brand-400' : 'bg-ink-200'}`} />}
                </div>
                <div className={`mb-3 min-w-0 flex-1 rounded-xl border px-4 py-3 ${card}`}>
                  <div className="flex flex-wrap items-center gap-2"><b className="font-display text-sm text-navy-900">{s.label}</b><span className="pill pill-neutral">{roleLabel(s.owner)}</span></div>
                  {s.state === 'done' && <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-ink-700"><span className="flex items-center gap-1"><FiUser size={12} /> {s.by || 'Name not recorded'}</span><span>{s.at ? fmtDateTime(s.at) : 'Date not recorded'}</span>{s.tookMs !== null && <span className="rounded-full bg-white px-2 py-0.5 font-semibold text-brand-700">took {fmtSpan(s.tookMs)}</span>}</p>}
                  {s.state === 'ready' && !ev.cancelled && <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2"><p className="text-xs text-ink-800">Waiting for <b>{roleLabel(s.owner)}</b>: {s.task}{s.waitMs !== null && <span className="ml-2 rounded-full bg-white px-2 py-0.5 font-semibold text-accent-700">waiting {fmtSpan(s.waitMs)}</span>}</p>
                    {canDo(s.action) && <Link to={actionPath(s.action, base, order.id)} className="btn btn-accent btn-sm no-print">{s.action.mode === 'create' ? `Create ${getEntity(s.action.entity)?.label || ''}` : 'Open'} <FiArrowRight /></Link>}</div>}
                  {s.state === 'skipped' && <p className="mt-1.5 text-xs text-ink-600">Not recorded in the system. A later step of this order is already done.</p>}
                  {s.state === 'blocked' && <p className="mt-1.5 text-xs text-ink-600">{s.task}. Starts after: {s.blockedBy.join(', ')}.</p>}
                  {s.note && s.state !== 'blocked' && s.state !== 'skipped' && <p className="mt-1 text-[11px] text-ink-500">{s.note}</p>}
                </div>
              </div>
            </li>);
        })}
      </ol>
    </section>
  );
}