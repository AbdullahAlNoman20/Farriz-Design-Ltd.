import { Link } from 'react-router-dom';
import { FiCompass } from 'react-icons/fi';
export default function NotFoundPage() {
  return (<div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-ink-50 px-4 text-center"><div className="flex h-16 w-16 animate-float items-center justify-center rounded-2xl bg-accent-50 text-accent-600"><FiCompass size={30} /></div><h1 className="font-display text-5xl font-extrabold text-navy-900">404</h1><p className="text-sm text-ink-500">This page could not be found.</p><Link to="/" className="btn btn-primary">Go home</Link></div>);
}
