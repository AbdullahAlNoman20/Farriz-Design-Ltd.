// FILE: src/Components/services/notify.js   create notifications (stored) + broadcast to the live UI (toast + sound)
import { dataStore } from "./dataStore";
import { bus } from "./bus";
import { uid } from "../utils/idGenerator";
import { rolesWithAccess } from "../constants/permissions";

export function pushNotification({
  type = "info",
  title,
  message = "",
  roles = null,
  userId = null,
  link = "",
  entity = "",
  recordId = "",
  changes = [],
  actorId = "",
}) {
  const n = {
    id: uid("N"),
    type,
    title,
    message,
    roles: roles || [],
    userId,
    link,
    entity,
    recordId,
    changes,
    actorId,
    createdAt: new Date().toISOString(),
    readBy: actorId ? [actorId] : [],
  };
  try {
    dataStore.insert("notifications", n);
  } catch {
    /* storage full   still show live */
  }
  bus.emit("notification", n);
  return n;
}
export const notifyEntityAudience = (entityKey, extraRoles = []) =>
  Array.from(new Set(["admin", ...rolesWithAccess(entityKey), ...extraRoles]));
export const visibleToUser = (n, user) =>
  !!user &&
  (n.userId
    ? n.userId === user.id
    : !n.roles?.length || n.roles.includes(user.role) || user.role === "admin");
