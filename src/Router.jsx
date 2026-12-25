// FILE: src/Router.jsx   data router. One generic entity route-set serves ALL forms (list / new / view / edit / print).
import { createBrowserRouter, Navigate, useParams } from "react-router-dom";
import Root from "./Root";
import Home from "./Pages/Home/Home";
import Login from "./Pages/Login/Login";
import NotFoundPage from "./Pages/NotFoundPage";
import ServerErrorPage from "./Pages/ServerErrorPage";
import Unauthorized from "./Components/Shared/Unauthorized";
import RoleRoute from "./Components/Shared/RoleRoute";
import ModuleLayout, { GoRedirect } from "./Components/layout/ModuleLayout";
import PrintDocument from "./Components/Shared/PrintDocument";
import EntityList from "./Components/Shared/EntityList";
import EntityForm from "./Components/Shared/EntityForm";
import EntityDetail from "./Components/Shared/EntityDetail";
import { getEntityBySlug } from "./Components/constants/schema";
import { useAuth } from "./Components/hooks/useAuth";
import Loader from "./Components/Shared/Loader";
import ModuleDashboard from "./Pages/modules/Dashboards";
import OrderTracker from "./Pages/modules/OrderTracker";
import OrderCentre from "./Pages/modules/OrderCentre";
import OrderTrackerDetail from './Pages/modules/OrderTrackerDetail';
import OrderDocuments from "./Pages/modules/OrderDocuments";
import PrintOrderPack from "./Pages/modules/PrintOrderPack";
import TnaBoard from "./Pages/modules/TnaBoard";
import QuotationCompare from "./Pages/modules/QuotationCompare";
import DocumentsCenter from "./Pages/modules/DocumentsCenter";
import Reports from "./Pages/modules/Reports";
import ProductDetail from './Pages/Home/ProductDetail';
import {
  MonthlyTransactions,
  PartyLedger,
  DailyCashbook,
  PartyDue,
  LossProfit,
} from "./Pages/modules/FinancePages";
import {
  NotificationsPage,
  ActivityLogPage,
  RolesPage,
  SettingsPage,
} from "./Pages/modules/AdminPages";

function Entity({ view }) {
  const { slug } = useParams();
  const e = getEntityBySlug(slug);
  if (!e) return <NotFoundPage />;
  const key = e.key;
  if (view === "list") return <EntityList key={key} entityKey={key} />;
  if (view === "new" || view === "edit")
    return <EntityForm key={`${key}-${view}`} entityKey={key} />;
  return <EntityDetail key={key} entityKey={key} />;
}
function RequireAuth({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <Loader />;
  return user ? children : <Navigate to="/login" replace />;
}

const Router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [{ index: true, element: <Home /> }],
  },
  { path: '/login', element: <Login /> },
  { path: '/products/:slug', element: <ProductDetail /> },
  { path: "/unauthorized", element: <Unauthorized /> },
  { path: "/go/:slug/:id", element: <GoRedirect /> },
  {
    path: "/print-order/:id",
    element: (
      <RequireAuth>
        <PrintOrderPack />
      </RequireAuth>
    ),
  },
  {
    path: "/print/:slug/:id",
    element: (
      <RequireAuth>
        <PrintDocument />
      </RequireAuth>
    ),
  },
  {
    path: "/app/:module",
    element: (
      <RoleRoute>
        <ModuleLayout />
      </RoleRoute>
    ),
    children: [
      { index: true, element: <Navigate to="dashboard" replace /> },
      { path: "dashboard", element: <ModuleDashboard /> },
      { path: "order-tracker", element: <OrderTracker /> },
      { path: "order-tracker/:id", element: <OrderTrackerDetail /> },
      { path: "tna-board", element: <TnaBoard /> },
      { path: "quotation-compare", element: <QuotationCompare /> },
      { path: "documents-center", element: <DocumentsCenter /> },
      { path: "reports", element: <Reports /> },
      { path: "monthly-transactions", element: <MonthlyTransactions /> },
      { path: "party-ledger", element: <PartyLedger /> },
      { path: "daily-cashbook", element: <DailyCashbook /> },
      { path: "party-due", element: <PartyDue /> },
      { path: "loss-profit", element: <LossProfit /> },
      { path: "notifications", element: <NotificationsPage /> },
      { path: "activity-log", element: <ActivityLogPage /> },
      { path: "roles", element: <RolesPage /> },
      { path: "settings", element: <SettingsPage /> },
      { path: "order-centre", element: <OrderCentre /> },
      { path: "order-centre/:id", element: <OrderDocuments /> },
      { path: "orders/:id/hub", element: <OrderDocuments /> },
      { path: ":slug", element: <Entity view="list" /> },
      { path: ":slug/new", element: <Entity view="new" /> },
      { path: ":slug/:id", element: <Entity view="detail" /> },
      { path: ":slug/:id/edit", element: <Entity view="edit" /> },
    ],
  },
  { path: "/500", element: <ServerErrorPage /> },
  { path: "*", element: <NotFoundPage /> },
]);
export default Router;
