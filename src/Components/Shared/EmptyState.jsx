import Icon from './Icon';
export default function EmptyState({ icon = 'FiInbox', title = 'Nothing here yet', text, action }) {
  return (
    <div className="flex animate-fade-in flex-col items-center gap-2 px-4 py-14 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600"><Icon name={icon} size={26} /></div>
      <p className="font-display text-base font-bold text-ink-800">{title}</p>
      {text && <p className="max-w-sm text-sm text-ink-500">{text}</p>}
      {action}
    </div>
  );
}
