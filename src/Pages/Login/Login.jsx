// FILE: src/Pages/Login/Login.jsx — full-screen photo, centred glass sign-in card
import { useEffect, useState } from 'react';
import { useNavigate, useLocation, Navigate, Link } from 'react-router-dom';
import { FiEye, FiEyeOff, FiLogIn, FiArrowLeft, FiChevronDown } from 'react-icons/fi';
import { useAuth } from '../../Components/hooks/useAuth';
import { useToast } from '../../Components/hooks/useToast';
import { validateLoginForm } from '../../Components/utils/validators';
import { sanitizeText } from '../../Components/utils/sanitize';
import { ROLE_HOME_ROUTE, ROLE_LABELS } from '../../Components/constants/roles';
import { APP, TECH_PARTNER } from '../../Components/constants/appConfig';
import { dataStore } from '../../Components/services/dataStore';
import { useCompany } from '../../Components/hooks/useCompany';
import Photo from '../../Components/Shared/Photo';

const field = 'w-full rounded-xl border border-white/35 bg-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-white/60 outline-none transition focus:border-white/70 focus:bg-white/25';

export default function Login() {
  const { user, login } = useAuth(); const { push } = useToast(); const navigate = useNavigate(); const location = useLocation(); const c = useCompany();
  const [form, setForm] = useState({ email: '', password: '' }); const [errors, setErrors] = useState({}); const [show, setShow] = useState(false); const [busy, setBusy] = useState(false); const [demo, setDemo] = useState([]);
  useEffect(() => { (async () => { const u = await dataStore.load('users', 'users.json'); setDemo(u.filter((x) => x.status === 'Active')); })(); }, []);
  if (user) return <Navigate to={ROLE_HOME_ROUTE[user.role] || '/login'} replace />;

  async function submit(e) {
    e.preventDefault();
    const clean = { email: sanitizeText(form.email, 254), password: form.password };
    const { valid, errors: ve } = validateLoginForm(clean); setErrors(ve); if (!valid) return;
    setBusy(true); const res = await login(clean.email, clean.password); setBusy(false);
    if (!res.success) { push(res.message, 'error'); return; }
    push(`Welcome back, ${res.user.name}!`, 'success');
    navigate(location.state?.from?.pathname || ROLE_HOME_ROUTE[res.user.role] || '/', { replace: true });
  }
  return (
    <div className="relative min-h-screen bg-navy-950">
      <div className="fixed inset-0"><Photo name="login" w={2000} blur="center" className="h-full w-full !bg-navy-900"><div className="absolute inset-0 bg-navy-950/55" /></Photo></div>
      <Link to="/" className="absolute left-5 top-5 z-10 inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-white/90 transition-colors hover:bg-white/10"><FiArrowLeft /> Home</Link>
      <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-10">
        <div className="w-full max-w-md animate-fade-up rounded-3xl border border-white/30 bg-white/15 p-8 text-white shadow-2xl backdrop-blur-xl">
          <div className="mb-6 flex flex-col items-center gap-2 text-center">
            <span className="flex h-20 items-center rounded-2xl bg-white/90 px-3"><img src={c.logo || '/brand/farriz-logo.png'} alt={c.name} className="h-14 w-auto" /></span>
            <h1 className="font-display text-xl font-extrabold">{c.name}</h1>
            <p className="text-sm text-white/80">Sign in to your workspace</p>
          </div>
          <form onSubmit={submit} noValidate className="space-y-4">
            <div><label htmlFor="email" className="mb-1 block text-sm font-semibold">Email address</label>
              <input id="email" type="email" autoComplete="username" maxLength={254} className={`${field} ${errors.email ? '!border-rose-300' : ''}`} value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} placeholder="you@company.com" />
              {errors.email && <p className="mt-1 text-xs font-medium text-rose-200">{errors.email}</p>}</div>
            <div><label htmlFor="password" className="mb-1 block text-sm font-semibold">Password</label>
              <div className="relative"><input id="password" type={show ? 'text' : 'password'} autoComplete="current-password" maxLength={128} className={`${field} pr-11 ${errors.password ? '!border-rose-300' : ''}`} value={form.password} onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))} placeholder="••••••••" />
                <button type="button" onClick={() => setShow((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/70 hover:text-white" aria-label={show ? 'Hide password' : 'Show password'}>{show ? <FiEyeOff size={18} /> : <FiEye size={18} />}</button></div>
              {errors.password && <p className="mt-1 text-xs font-medium text-rose-200">{errors.password}</p>}</div>
            <button type="submit" disabled={busy} className="btn w-full justify-center bg-white py-2.5 font-bold text-brand-800 hover:bg-white/90 disabled:opacity-60"><FiLogIn /> {busy ? 'Signing in…' : 'Sign in'}</button>
          </form>

          <details className="group mt-5 rounded-xl border border-white/25 bg-white/10">
            <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-2.5 text-sm font-semibold">Testing accounts<FiChevronDown className="transition-transform group-open:rotate-180" /></summary>
            <div className="space-y-1.5 border-t border-white/20 p-3">
              <p className="mb-2 text-xs text-white/75">Click an account to fill the form. Password for all: <b className="font-mono">{APP.demoPassword}</b></p>
              {demo.map((u) => (
                <button key={u.id} type="button" onClick={() => { setForm({ email: u.email, password: APP.demoPassword }); setErrors({}); }} className="flex w-full items-center gap-2.5 rounded-lg border border-white/15 bg-white/10 px-2.5 py-2 text-left transition hover:bg-white/25">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white" style={{ background: u.avatarColor }}>{u.name.charAt(0)}</span>
                  <span className="min-w-0"><b className="block truncate text-sm">{u.name}</b><span className="block truncate text-[11px] text-white/70">{ROLE_LABELS[u.role]} · {u.email}</span></span>
                </button>))}
              {demo.length === 0 && <p className="text-xs text-white/70">Loading testing accounts…</p>}
            </div>
          </details>
          <p className="mt-5 flex items-center justify-center gap-2 text-[11px] text-white/70">{TECH_PARTNER.line}: <img src={TECH_PARTNER.logo} alt="" className="h-5 w-auto rounded bg-white/90 p-0.5" /> <b className="text-white">{TECH_PARTNER.name}</b></p>
        </div>
      </div>
    </div>
  );
}