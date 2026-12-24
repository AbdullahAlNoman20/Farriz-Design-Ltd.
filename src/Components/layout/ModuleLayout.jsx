// FILE: src/Components/layout/ModuleLayout.jsx   one shell for all 6 workspaces (sidebar differs per module)
import { Suspense, useState } from "react";
import {
  Outlet,
  useLocation,
  useParams,
  Navigate,
  useNavigate,
} from "react-router-dom";
import { useEffect } from "react";
import { MODULES } from "../constants/modules";
import { getEntityBySlug } from "../constants/schema";
import { useAuth } from "../hooks/useAuth";
import { homeModuleForRole } from "../constants/modules";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import Letterhead, { LetterFooter } from "../Shared/Letterhead";
import Loader from "../Shared/Loader";
import GlobalErrorBoundary from '../Shared/GlobalErrorBoundary';
import { FiArrowLeft } from 'react-icons/fi';

const PAGE_TITLES = {
  dashboard: "Dashboard",
  "order-centre": "Orders & Documents",
  "order-tracker": "Order Tracker",
  "tna-board": "TNA Board",
  "quotation-compare": "Quotation Comparison",
  reports: "Reports",
  "documents-center": "Forms & Documents",
  "monthly-transactions": "Monthly Transaction",
  "party-ledger": "Party Ledger",
  "daily-cashbook": "Daily Cash Book",
  "party-due": "Party Due List",
  "loss-profit": "Loss / Profit",
  notifications: "Notifications",
  "activity-log": "Activity & Change Log",
  roles: "Roles & Permissions",
  settings: "Settings",
};

// goes back to the page the user came from; if the page was opened directly, back to the workspace dashboard
function BackButton({ module }) {
  const navigate = useNavigate();
  const go = () => (window.history.state && window.history.state.idx > 0 ? navigate(-1) : navigate(`/app/${module}/dashboard`));
  return <button type="button" onClick={go} className="btn btn-outline btn-sm no-print mb-3"><FiArrowLeft /> Back</button>;
}

export default function ModuleLayout() {
  const { module } = useParams();
  const location = useLocation();
  const { user } = useAuth();
  const [collapsed, setCollapsed] = useState(
    () => localStorage.getItem("farriz_sidebar") === "1",
  );
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    setMobile(false);
    window.scrollTo({ top: 0 });
  }, [location.pathname]);
  const seg = location.pathname.split("/")[3] || "dashboard";
  const ent = getEntityBySlug(seg);
  const title = PAGE_TITLES[seg] || ent?.plural || "Workspace";
  if (!MODULES[module]) return <Navigate to="/" replace />;
  return (
    <div className="min-h-screen bg-ink-50">
      <Sidebar
        moduleSlug={module}
        role={user.role}
        collapsed={collapsed}
        mobileOpen={mobile}
        onClose={() => setMobile(false)}
      />
      <div
        className={`app-main transition-all duration-300 ${collapsed ? "lg:ml-[4.5rem]" : "lg:ml-64"}`}
      >
        <Topbar
          moduleSlug={module}
          pageTitle={title}
          onMenu={() => setMobile(true)}
          onCollapse={() =>
            setCollapsed((c) => {
              localStorage.setItem("farriz_sidebar", c ? "0" : "1");
              return !c;
            })
          }
        />
        <main className="mx-auto w-full max-w-[1500px] p-4 sm:p-6">
          {seg !== 'dashboard' && <BackButton module={module} />}
          <div className="print-only">
            <Letterhead compact />
            <p className="mb-2 mt-1 bg-navy-900 px-2 py-1 text-center text-xs font-extrabold uppercase tracking-widest text-white">
              {title}
            </p>
          </div>
          <GlobalErrorBoundary key={location.pathname}>
            <Suspense fallback={<Loader />}>
              <div key={location.pathname} className="page-enter">
                <Outlet />
              </div>
            </Suspense>
          </GlobalErrorBoundary>
          <div className="print-only">
            <LetterFooter />
          </div>
          <footer className="no-print mt-10 flex flex-wrap items-center justify-between gap-2 border-t border-ink-100 py-4 text-xs text-ink-400">
            <span>
              © {new Date().getFullYear()} Farriz Design Ltd. · Buying House ERP
            </span>
            <span>
              Technical partner:{" "}
              <b className="text-navy-700"></b>
            </span>
          </footer>
        </main>
      </div>
    </div>
  );
}

// /go/:slug/:id  → opens a record inside the visitor's own workspace (used by notifications & global search)
export function GoRedirect() {
  const { slug, id } = useParams();
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  useEffect(() => {
    if (!loading) {
      if (!user) navigate("/login", { replace: true });
      else
        navigate(`/app/${homeModuleForRole(user.role)}/${slug}/${id}`, {
          replace: true,
        });
    }
  }, [loading, user, slug, id, navigate]);
  return <Loader label="Opening…" />;
}
