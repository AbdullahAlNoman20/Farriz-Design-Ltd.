import { resolveIcon } from '../constants/icons';
export default function Icon({ name, size = 18, className = '' }) {
  const C = resolveIcon(name);
  return <C size={size} className={className} aria-hidden="true" />;
}
