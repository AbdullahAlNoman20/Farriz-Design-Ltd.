// FILE: src/Components/context/AuthContext.jsx
import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { dataStore } from "../services/dataStore";
import { loadRoles } from "../services/permissionsBoot";
import { safeJsonParse, sanitizeEmail } from "../utils/sanitize";
import { VALID_ROLES } from "../constants/roles";
import { APP } from "../constants/appConfig";

export const AuthContext = createContext(null);
const SESSION_KEY = "farriz_session";
const TIMEOUT = APP.sessionTimeoutMin * 60 * 1000;

function readSession() {
  const p = safeJsonParse(localStorage.getItem(SESSION_KEY), null);
  if (!p || !p.user || !p.issuedAt || !VALID_ROLES.includes(p.user.role))
    return null;
  if (Date.now() - p.issuedAt > TIMEOUT) {
    localStorage.removeItem(SESSION_KEY);
    return null;
  }
  return p.user;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      await loadRoles();
      setUser(readSession());
      setLoading(false);
    })();
  }, []);

  const login = useCallback(async (email, password) => {
    const users = await dataStore.load("users", "users.json");
    const clean = sanitizeEmail(email);
    if (!clean) return { success: false, message: "Invalid email format." };
    const found = users.find(
      (u) => u.email.toLowerCase() === clean && u.status === "Active",
    );
    // DEMO authentication only   replace with the backend /auth/login (JWT) when the server is ready.
    if (
      !found ||
      !password ||
      String(password).length < 6 ||
      (String(password) !== String(found.password || APP.demoPassword) &&
        String(password) !== APP.demoPassword)
    )
      return { success: false, message: "Invalid email or password." };
    const safe = {
      id: found.id,
      name: found.name,
      email: found.email,
      role: found.role,
      department: found.department,
      avatarColor: found.avatarColor,
      photo: found.photo || "",
    };
    localStorage.setItem(
      SESSION_KEY,
      JSON.stringify({ user: safe, issuedAt: Date.now() }),
    );
    setUser(safe);
    return { success: true, user: safe };
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
  }, []);
  const value = useMemo(
    () => ({ user, loading, login, logout }),
    [user, loading, login, logout],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
