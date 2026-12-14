import { Link } from 'react-router-dom';
import { FiServer } from 'react-icons/fi';
export default function ServerErrorPage() {
  return (<div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-ink-50 px-4 text-center"><div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-50 text-rose-600"><FiServer size={30} /></div><h1 className="font-display text-3xl font-extrabold text-navy-900">Something went wrong</h1><p className="text-sm text-ink-500">Please try again in a moment.</p><Link to="/" className="btn btn-primary">Go home</Link></div>);
}
