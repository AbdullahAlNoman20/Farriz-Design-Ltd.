import { Link } from 'react-router-dom';
import { FiLock } from 'react-icons/fi';
import { useAuth } from '../hooks/useAuth';
import { ROLE_HOME_ROUTE } from '../constants/roles';
export default function Unauthorized() {
  const { user } = useAuth();
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-ink-50 px-4 text-center">
      <div className="flex h-16 w-16 animate-float items-center justify-center rounded-2xl bg-rose-50 text-rose-600"><FiLock size={30} /></div>
      <h1 className="font-display text-2xl font-extrabold text-ink-900">Access restricted</h1>
      <p className="max-w-md text-sm text-ink-500">Your role does not include this workspace. Ask Management to update your permissions if you need access.</p>
      <Link to={user ? ROLE_HOME_ROUTE[user.role] : '/login'} className="btn btn-primary">Back to my workspace</Link>
    </div>
  );
}
