// FILE: src/Pages/Login/Login.jsx
import { useEffect, useState } from "react";
import { useNavigate, useLocation, Navigate, Link } from "react-router-dom";
import { FiEye, FiEyeOff, FiLogIn, FiFlag, FiArrowLeft } from "react-icons/fi";
import { useAuth } from "../../Components/hooks/useAuth";
import { useToast } from "../../Components/hooks/useToast";
import { validateLoginForm } from "../../Components/utils/validators";
import { sanitizeText } from "../../Components/utils/sanitize";
import FormField from "../../Components/Shared/FormField";
import { ROLE_HOME_ROUTE, ROLE_LABELS } from "../../Components/constants/roles";
import { APP, TECH_PARTNER } from "../../Components/constants/appConfig";
import { dataStore } from "../../Components/services/dataStore";
import { useCompany } from "../../Components/hooks/useCompany";
import Photo from "../../Components/Shared/Photo";

export default function Login() {
  const { user, login } = useAuth();
  const { push } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const c = useCompany();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [demo, setDemo] = useState([]);
  useEffect(() => {
    (async () => {
      const u = await dataStore.load("users", "users.json");
      setDemo(u.filter((x) => x.status === "Active"));
    })();
  }, []);
  if (user)
    return <Navigate to={ROLE_HOME_ROUTE[user.role] || "/login"} replace />;

  async function submit(e) {
    e.preventDefault();
    const clean = {
      email: sanitizeText(form.email, 254),
      password: form.password,
    };
    const { valid, errors: ve } = validateLoginForm(clean);
    setErrors(ve);
    if (!valid) return;
    setBusy(true);
    const res = await login(clean.email, clean.password);
    setBusy(false);
    if (!res.success) {
      push(res.message, "error");
      return;
    }
    push(`Welcome back, ${res.user.name}!`, "success");
    navigate(
      location.state?.from?.pathname || ROLE_HOME_ROUTE[res.user.role] || "/",
      { replace: true },
    );
  }
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-brand-900 px-4 py-10">
      <Photo name="login" w={1800} className="absolute inset-0 h-full w-full">
        <div className="absolute inset-0 bg-brand-900/80" />
      </Photo>
      <Link
        to="/"
        className="absolute left-5 top-5 z-10 inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-white/90 transition-colors hover:bg-white/10"
      >
        <FiArrowLeft /> Portfolio
      </Link>
      <div className="relative z-10 grid w-full max-w-5xl gap-6 lg:grid-cols-2">
        <div className="animate-fade-up rounded-2xl bg-white p-8">
          <div className="mb-6 flex flex-col items-center gap-2 text-center">
            <img
              src={c.logo || "/brand/farriz-logo.png"}
              alt={c.name}
              className="h-20 w-auto"
            />
            <h1 className="font-display text-xl font-extrabold text-brand-800">
              {c.name}
            </h1>
            <p className="text-sm text-ink-500">
              Buying House ERP sign in to your workspace
            </p>
          </div>
          <form onSubmit={submit} noValidate className="space-y-4">
            <FormField
              label="Email Address"
              htmlFor="email"
              error={errors.email}
              required
            >
              <input
                id="email"
                type="email"
                autoComplete="username"
                maxLength={254}
                className={`input py-2.5 ${errors.email ? "input-error" : ""}`}
                value={form.email}
                onChange={(e) =>
                  setForm((f) => ({ ...f, email: e.target.value }))
                }
                placeholder="you@company.com"
              />
            </FormField>
            <FormField
              label="Password"
              htmlFor="password"
              error={errors.password}
              required
            >
              <div className="relative">
                <input
                  id="password"
                  type={show ? "text" : "password"}
                  autoComplete="current-password"
                  maxLength={128}
                  className={`input py-2.5 pr-10 ${errors.password ? "input-error" : ""}`}
                  value={form.password}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, password: e.target.value }))
                  }
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShow((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-700"
                  aria-label={show ? "Hide password" : "Show password"}
                >
                  {show ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                </button>
              </div>
            </FormField>
            <button
              type="submit"
              disabled={busy}
              className="btn btn-primary w-full py-2.5"
            >
              <FiLogIn /> {busy ? "Signing in…" : "Sign In"}
            </button>
          </form>
          <p className="mt-6 flex items-center justify-center gap-2 text-[11px] text-ink-400">
            {TECH_PARTNER.line}:{" "}
            <img src={TECH_PARTNER.logo} alt="" className="h-5 w-auto" />{" "}
            <b className="text-navy-700">{TECH_PARTNER.name}</b>
          </p>
        </div>
        <div
          className="animate-fade-up rounded-2xl border-2 border-dashed border-accent-400/70 bg-white/95 p-6"
          style={{ animationDelay: ".1s" }}
        >
          <div className="mb-3 flex items-center gap-2 text-accent-700">
            <FiFlag size={18} />
            <p className="text-sm font-extrabold uppercase tracking-wide">
              Testing accounts
            </p>
          </div>
          <p className="mb-4 text-xs text-ink-500">
            Click an account to fill the login. All demo passwords:{" "}
            <b className="font-mono text-brand-700">{APP.demoPassword}</b>
          </p>
          <div className="space-y-2">
            {demo.map((u) => (
              <button
                key={u.id}
                type="button"
                onClick={() => {
                  setForm({ email: u.email, password: APP.demoPassword });
                  setErrors({});
                }}
                className="flex w-full items-center justify-between gap-3 rounded-xl border border-ink-100 px-3 py-2.5 text-left transition-all duration-200 hover:translate-x-1 hover:border-brand-400 hover:bg-brand-50"
              >
                <span className="flex items-center gap-2.5">
                  <span
                    className="flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold text-white"
                    style={{ background: u.avatarColor }}
                  >
                    {u.name.charAt(0)}
                  </span>
                  <span>
                    <b className="block text-sm text-ink-900">{u.name}</b>
                    <span className="block text-xs text-ink-400">
                      {ROLE_LABELS[u.role]}
                    </span>
                  </span>
                </span>
                <span className="text-right text-xs text-ink-500">
                  {u.email}
                </span>
              </button>
            ))}
            {demo.length === 0 && (
              <p className="text-xs text-ink-400">Loading testing accounts…</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
