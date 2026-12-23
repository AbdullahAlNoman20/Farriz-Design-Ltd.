// FILE: src/Components/Shared/RoleRoute.jsx   module gate: must be signed in AND the role must own the module
import { Navigate, useLocation, useParams } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { MODULES } from "../constants/modules";
import { ROLE_HOME_ROUTE } from "../constants/roles";
import Loader from "./Loader";

export default function RoleRoute({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();
  const { module } = useParams();
  if (loading) return <Loader label="Checking session…" />;
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />;
  const mod = MODULES[module];
  if (!mod)
    return <Navigate to={ROLE_HOME_ROUTE[user.role] || "/login"} replace />;
  if (!mod.roles.includes(user.role))
    return <Navigate to="/unauthorized" replace />;
  return children;
}
