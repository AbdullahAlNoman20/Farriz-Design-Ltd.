import Icon from './Icon';
export default function PageHeader({ title, subtitle, icon, actions, children }) {
  return (
    <div className="no-print mb-5 flex animate-fade-up flex-wrap items-start justify-between gap-3">
      <div className="flex items-center gap-3">
        {icon && <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-600 text-white"><Icon name={icon} size={20} /></div>}
        <div><h1 className="font-display text-xl font-extrabold text-ink-900">{title}</h1>{subtitle && <p className="text-sm text-ink-500">{subtitle}</p>}</div>
      </div>
      <div className="flex flex-wrap items-center gap-2">{actions}</div>
      {children}
    </div>
  );
}
