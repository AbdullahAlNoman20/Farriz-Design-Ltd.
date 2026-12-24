// FILE: src/Components/layout/Sidebar.jsx
import { NavLink } from 'react-router-dom';
import { FiX } from 'react-icons/fi';
import { getEntity } from '../constants/schema';
import { MODULES } from '../constants/modules';
import { can } from '../constants/permissions';
import { TECH_PARTNER } from '../constants/appConfig';
import { useCompany } from '../hooks/useCompany';
import Icon from '../Shared/Icon';

export function resolveItem(item, moduleSlug) {
  if (item.entity) { const e = getEntity(item.entity); return e ? { key: item.entity, to: `/app/${moduleSlug}/${e.slug}`, label: item.label || e.plural, icon: item.icon || e.icon, entity: e } : null; }
  return { key: item.page, to: `/app/${moduleSlug}/${item.page}`, label: item.label, icon: item.icon };
}

export default function Sidebar({ moduleSlug, role, collapsed, mobileOpen, onClose }) {
  const mod = MODULES[moduleSlug]; const company = useCompany();
  return (
    <>
      {mobileOpen && <div className="no-print fixed inset-0 z-30 animate-fade-in bg-navy-950/60 lg:hidden" onClick={onClose} />}
      <aside className={`no-print fixed inset-y-0 left-0 z-40 flex flex-col bg-navy-950 text-ink-300 transition-all duration-300 ${collapsed ? 'lg:w-[4.5rem]' : 'lg:w-64'} w-72 ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="flex h-16 shrink-0 items-center gap-3 border-b border-navy-800 px-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white"><img src={company.logo || '/brand/farriz-logo.png'} alt="" className="h-8 w-8 object-contain" /></div>
          {!collapsed && <div className="min-w-0 flex-1"><p className="truncate font-display text-sm font-extrabold text-white">{company.shortName || 'Farriz'} ERP</p><p className="truncate text-[10px] uppercase tracking-widest text-accent-300">{mod.label}</p></div>}
          <button className="btn-icon text-ink-300 hover:bg-navy-800 lg:hidden" onClick={onClose} aria-label="Close menu"><FiX /></button>
        </div>
        <nav className="no-scrollbar flex-1 space-y-4 overflow-y-auto px-3 py-4">
          {mod.groups.map((g) => {
            const items = g.items.map((i) => resolveItem(i, moduleSlug)).filter((i) => i && (!i.entity || can(role, i.key, 'view')));
            if (!items.length) return null;
            return (
              <div key={g.title}>
                {!collapsed && <p className="mb-1.5 px-2 text-[10px] font-bold uppercase tracking-[0.18em] text-accent-300/80">{g.title}</p>}
                <ul className="space-y-0.5">
                  {items.map((it) => (
                    <li key={it.to}>
                      <NavLink to={it.to} end={!it.entity} onClick={onClose} title={collapsed ? it.label : undefined}
                        className={({ isActive }) => `group relative flex items-center gap-3 rounded-lg px-2.5 py-2 text-[13px] font-medium transition-all duration-200 ${isActive ? 'bg-brand-600 text-white' : 'hover:translate-x-0.5 hover:bg-navy-800 hover:text-white'}`}>
                        {({ isActive }) => (<>
                          <span className={`absolute -left-3 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r bg-accent-400 transition-transform duration-300 ${isActive ? 'scale-y-100' : 'scale-y-0'}`} />
                          <Icon name={it.icon} size={17} className="shrink-0" />
                          {!collapsed && <span className="truncate">{it.label}</span>}</>)}
                      </NavLink>
                    </li>))}
                </ul>
              </div>);
          })}
        </nav>
        <div className="shrink-0 border-t border-navy-800 p-3">
          <div className={`flex items-center gap-2.5 rounded-xl bg-navy-900 p-2.5 ${collapsed ? 'justify-center' : ''}`}>
            <img src={TECH_PARTNER.logo} alt="" className="h-8 w-8 shrink-0 object-contain" />
            {!collapsed && <div className="min-w-0"><p className="text-[9px] uppercase tracking-widest text-ink-400">{TECH_PARTNER.line}</p><p className="truncate text-xs font-bold text-white">{TECH_PARTNER.name}</p></div>}
          </div>
        </div>
      </aside>
    </>
  );
}
