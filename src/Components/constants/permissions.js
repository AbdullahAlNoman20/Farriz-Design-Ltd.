// FILE: src/Components/constants/permissions.js
// Role → entity → actions. Defaults are generated from entity.module; Management edits the live matrix in
// "Roles & Permissions" (stored in the `roles` collection). `can()` is what every page/button asks.
import { ENTITIES } from './schema';
import { ROLES } from './roles';

export const ACTIONS = ['view', 'create', 'edit', 'delete', 'print', 'approve'];
export const ACTION_LABELS = { view: 'View', create: 'Create', edit: 'Edit', delete: 'Delete', print: 'Print', approve: 'Approve' };
const FULL = [...ACTIONS];
const READ = ['view', 'print'];
const WRITE = ['view', 'create', 'edit', 'print'];

const OWN_MODULE = { [ROLES.US_OFFICE]: ['us'], [ROLES.BD_OFFICE]: ['bd'], [ROLES.FACTORY]: ['factory'], [ROLES.ACCOUNTS]: ['accounts'], [ROLES.HR]: ['hr'] };

// explicit overrides on top of module defaults  { role: { entityKey: actions } }
const OVERRIDES = {
  [ROLES.US_OFFICE]: {
    buyers: FULL, orders: FULL, samples: READ, compliance: READ, shipments: READ, styles: READ, techpacks: READ, costings: READ, tna: READ, factories: READ, yarns: READ, documents: WRITE, inspections: READ, productionPlans: READ, dailyProduction: READ, labTests: READ, boms: READ, measurements: READ, blockPatterns: READ, commissionInvoices: WRITE, bankAccounts: [], users: []
  },
  [ROLES.BD_OFFICE]: {
    buyers: WRITE, orders: WRITE, inquiries: READ, negotiations: READ, factories: FULL, suppliers: FULL, yarns: FULL, accessories: FULL, units: FULL, productionPlans: READ, dailyProduction: READ, stockLedger: READ, bankAccounts: READ, bankTransactions: [], creditVouchers: [], debitVouchers: []
  },
  [ROLES.FACTORY]: {
    orders: READ, buyers: READ, salesContracts: READ, boms: READ, techpacks: READ, measurements: READ, blockPatterns: READ, samples: READ, tna: READ, compliance: READ, shipments: WRITE, purchaseOrders: READ, accessories: READ, accessoriesOrders: READ, yarns: READ, suppliers: READ, factories: READ, inspections: WRITE, ppMeetings: READ, styles: READ, documents: READ
  },
  [ROLES.ACCOUNTS]: {
    buyers: WRITE, suppliers: WRITE, orders: READ, shipments: READ, btbLcs: FULL, commissionInvoices: FULL, debitCreditNotes: FULL, purchaseOrders: READ, accessoriesOrders: READ, costings: READ, budgets: READ, salesContracts: READ, bankAccounts: FULL, currencies: READ
  },
  [ROLES.HR]: { designations: FULL, employees: FULL, attendance: FULL, leaves: FULL, salaries: FULL, users: [] }
};

export function defaultPermissions(role) {
  if (role === ROLES.ADMIN) return Object.fromEntries(ENTITIES.map((e) => [e.key, FULL]));
  const own = OWN_MODULE[role] || [];
  const ov = OVERRIDES[role] || {};
  return Object.fromEntries(ENTITIES.map((e) => [e.key, ov[e.key] !== undefined ? ov[e.key] : own.includes(e.module) ? FULL : e.module === 'masters' ? READ : []]));
}
export const defaultRoleRecords = () => Object.values(ROLES).map((r) => ({ id: r, name: r, permissions: defaultPermissions(r), locked: r === ROLES.ADMIN }));

let cache = null;
export function setRolesCache(records) { cache = Object.fromEntries((records || []).map((r) => [r.id, r.permissions || {}])); }
export function can(role, entityKey, action = 'view') {
  if (!role) return false;
  if (role === ROLES.ADMIN) return true;
  const perms = (cache && cache[role]) || defaultPermissions(role);
  return (perms[entityKey] || []).includes(action);
}
// roles that can view an entity (used to address notifications)
export const rolesWithAccess = (entityKey) => Object.values(ROLES).filter((r) => can(r, entityKey, 'view'));
