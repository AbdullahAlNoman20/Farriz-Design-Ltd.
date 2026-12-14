// FILE: src/Components/constants/roles.js
export const ROLES = Object.freeze({
  ADMIN: 'admin',
  US_OFFICE: 'us_office',
  BD_OFFICE: 'bd_office',
  FACTORY: 'factory',
  ACCOUNTS: 'accounts',
  HR: 'hr'
});

export const ROLE_LABELS = Object.freeze({
  [ROLES.ADMIN]: 'Management / Admin',
  [ROLES.US_OFFICE]: 'US Office (Buyer Side)',
  [ROLES.BD_OFFICE]: 'BD Office (Merchandising)',
  [ROLES.FACTORY]: 'Factory / Garments',
  [ROLES.ACCOUNTS]: 'Accounts & Bank',
  [ROLES.HR]: 'HR & Payroll'
});

// route slug of each module (see modules.js)
export const ROLE_HOME_ROUTE = Object.freeze({
  [ROLES.ADMIN]: '/app/admin/dashboard',
  [ROLES.US_OFFICE]: '/app/us-office/dashboard',
  [ROLES.BD_OFFICE]: '/app/bd-office/dashboard',
  [ROLES.FACTORY]: '/app/factory/dashboard',
  [ROLES.ACCOUNTS]: '/app/accounts/dashboard',
  [ROLES.HR]: '/app/hr/dashboard'
});

export const VALID_ROLES = Object.values(ROLES);
