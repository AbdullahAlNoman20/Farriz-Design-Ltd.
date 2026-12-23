// FILE: src/Components/services/permissionsBoot.js   loads the live role matrix into the permission cache
import { dataStore } from "./dataStore";
import { defaultRoleRecords, setRolesCache } from "../constants/permissions";
export async function loadRoles() {
  let roles = await dataStore.load("roles", "roles.json");
  if (!roles.length) {
    roles = defaultRoleRecords();
    dataStore.replaceAll("roles", roles);
  }
  setRolesCache(roles);
  return roles;
}
export function saveRoles(roles) {
  dataStore.replaceAll("roles", roles);
  setRolesCache(roles);
}
