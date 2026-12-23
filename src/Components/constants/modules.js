// FILE: src/Components/constants/modules.js
// Sidebar / module map. `entity` items resolve to /app/<module>/<slug>; `page` items are special pages.
import { ROLES } from './roles';

export const MODULES = {
  'us-office': {
    slug: 'us-office', label: 'US Office', sub: 'Buyer side · inquiries · orders', icon: 'FiGlobe', roles: [ROLES.ADMIN, ROLES.US_OFFICE], accent: 'navy',
    groups: [
      { title: 'Overview', items: [{ page: 'dashboard', label: 'Dashboard', icon: 'FiHome' }] },
      { title: 'Buyer Desk', items: [{ entity: 'buyers' }, { entity: 'inquiries' }, { entity: 'negotiations' }, { entity: 'orders' }, { page: 'order-centre', label: 'All Orders & Documents', icon: 'FiFolder' }, { page: 'order-tracker', label: 'Order Tracker', icon: 'FiGrid' }] },
      { title: 'Follow-up', items: [{ entity: 'samples' }, { entity: 'compliance' }, { entity: 'shipments' }, { entity: 'commissionInvoices' }, { entity: 'debitCreditNotes' }, { entity: 'documents' }] },
      { title: 'Reports & Documents', items: [{ page: 'reports', label: 'Reports', icon: 'FiBarChart2' }, { page: 'documents-center', label: 'Forms & Documents', icon: 'FiPrinter' }] }
    ]
  },
  'bd-office': {
    slug: 'bd-office', label: 'BD Office', sub: 'Merchandising · sourcing · samples', icon: 'FiBriefcase', roles: [ROLES.ADMIN, ROLES.BD_OFFICE], accent: 'brand',
    groups: [
      { title: 'Overview', items: [{ page: 'dashboard', label: 'Dashboard', icon: 'FiHome' }, { page: 'order-centre', label: 'All Orders & Documents', icon: 'FiFolder' }, { page: 'order-tracker', label: 'Order Tracker', icon: 'FiGrid' }, { page: 'tna-board', label: 'TNA Board', icon: 'FiCalendar' }] },
      { title: 'Orders & Styles', items: [{ entity: 'orders' }, { entity: 'styles' }, { entity: 'techpacks' }, { entity: 'boms' }, { entity: 'measurements' }, { entity: 'blockPatterns' }] },
      { title: 'Costing & Sourcing', items: [{ entity: 'costings' }, { entity: 'budgets' }, { entity: 'bookings' }, { entity: 'factoryQuotations' }, { page: 'quotation-compare', label: 'Quotation Compare', icon: 'FiColumns' }, { entity: 'salesContracts' }, { entity: 'btbLcs' }, { entity: 'purchaseOrders' }, { entity: 'accessoriesOrders' }] },
      { title: 'Samples & Approvals', items: [{ entity: 'samples' }, { entity: 'tna' }, { entity: 'compliance' }, { entity: 'ppMeetings' }] },
      { title: 'Quality & Shipment', items: [{ entity: 'inspections' }, { entity: 'labTests' }, { entity: 'shipments' }, { entity: 'commissionInvoices' }, { entity: 'debitCreditNotes' }, { entity: 'documents' }] },
      { title: 'Masters', items: [{ entity: 'buyers' }, { entity: 'factories' }, { entity: 'suppliers' }, { entity: 'yarns' }, { entity: 'accessories' }, { entity: 'units' }] },
      { title: 'Reports & Documents', items: [{ page: 'reports', label: 'Reports', icon: 'FiBarChart2' }, { page: 'documents-center', label: 'Forms & Documents', icon: 'FiPrinter' }] }
    ]
  },
  factory: {
    slug: 'factory', label: 'Factory', sub: 'Production · stock · QC', icon: 'GiSewingMachine', roles: [ROLES.ADMIN, ROLES.FACTORY], accent: 'accent',
    groups: [
      { title: 'Overview', items: [{ page: 'dashboard', label: 'Dashboard', icon: 'FiHome' }, { page: 'order-centre', label: 'All Orders & Documents', icon: 'FiFolder' }, { page: 'order-tracker', label: 'Order Tracker', icon: 'FiGrid' }] },
      { title: 'Orders & Technical', items: [{ entity: 'orders' }, { entity: 'salesContracts' }, { entity: 'techpacks' }, { entity: 'boms' }, { entity: 'measurements' }, { entity: 'blockPatterns' }, { entity: 'samples' }, { entity: 'tna' }] },
      { title: 'Materials & Stock', items: [{ entity: 'materialRequisitions' }, { entity: 'purchaseOrders' }, { entity: 'stockLedger' }, { entity: 'yarns' }, { entity: 'accessories' }] },
      { title: 'Production', items: [{ entity: 'productionPlans' }, { entity: 'dailyProduction' }, { entity: 'ppMeetings' }, { entity: 'inspections' }] },
      { title: 'Shipment', items: [{ entity: 'shipments' }] },
      { title: 'Reports & Documents', items: [{ page: 'reports', label: 'Reports', icon: 'FiBarChart2' }, { page: 'documents-center', label: 'Forms & Documents', icon: 'FiPrinter' }] }
    ]
  },
  accounts: {
    slug: 'accounts', label: 'Accounts & Bank', sub: 'Bank · vouchers · ledgers', icon: 'FiDollarSign', roles: [ROLES.ADMIN, ROLES.ACCOUNTS], accent: 'teal',
    groups: [
      { title: 'Overview', items: [{ page: 'dashboard', label: 'Dashboard', icon: 'FiHome' }, { page: 'loss-profit', label: 'Loss / Profit', icon: 'FiTrendingUp' }, { page: 'order-centre', label: 'All Orders & Documents', icon: 'FiFolder' }] },
      { title: 'Commercial', items: [{ entity: 'bankAccounts' }, { entity: 'bankTransactions' }, { entity: 'cashAdjustments' }, { entity: 'cheques' }, { entity: 'btbLcs' }] },
      { title: 'General', items: [{ entity: 'incomeCategories' }, { entity: 'expenseCategories' }, { entity: 'creditVouchers' }, { entity: 'debitVouchers' }, { page: 'monthly-transactions', label: 'Monthly Transaction', icon: 'FiCalendar' }, { page: 'party-ledger', label: 'Party Ledger', icon: 'FiBook' }, { page: 'daily-cashbook', label: 'Daily Cash Book', icon: 'FiBookOpen' }] },
      { title: 'Parties & Dues', items: [{ entity: 'buyers' }, { entity: 'suppliers' }, { page: 'party-due', label: 'Party Due List', icon: 'FiAlertCircle' }, { entity: 'commissionInvoices' }, { entity: 'debitCreditNotes' }] },
      { title: 'Reports & Documents', items: [{ page: 'reports', label: 'Reports', icon: 'FiBarChart2' }, { page: 'documents-center', label: 'Forms & Documents', icon: 'FiPrinter' }] }
    ]
  },
  hr: {
    slug: 'hr', label: 'HR & Payroll', sub: 'People · attendance · salary', icon: 'FiUsers', roles: [ROLES.ADMIN, ROLES.HR], accent: 'navy',
    groups: [
      { title: 'Overview', items: [{ page: 'dashboard', label: 'Dashboard', icon: 'FiHome' }] },
      { title: 'HRM', items: [{ entity: 'designations' }, { entity: 'employees' }, { entity: 'attendance' }, { entity: 'leaves' }, { entity: 'salaries' }] },
      { title: 'Reports & Documents', items: [{ page: 'reports', label: 'Reports', icon: 'FiBarChart2' }, { page: 'documents-center', label: 'Forms & Documents', icon: 'FiPrinter' }] }
    ]
  },
  admin: {
    slug: 'admin', label: 'Management', sub: 'Control room · settings', icon: 'FiShield', roles: [ROLES.ADMIN], accent: 'brand',
    groups: [
      { title: 'Overview', items: [{ page: 'dashboard', label: 'Executive Dashboard', icon: 'FiHome' }, { page: 'order-centre', label: 'All Orders & Documents', icon: 'FiFolder' }, { page: 'order-tracker', label: 'Order Tracker', icon: 'FiGrid' }, { page: 'tna-board', label: 'TNA Board', icon: 'FiCalendar' }, { page: 'loss-profit', label: 'Loss / Profit', icon: 'FiTrendingUp' }] },
      { title: 'Access', items: [{ entity: 'users' }, { page: 'roles', label: 'Roles & Permissions', icon: 'FiLock' }] },
      { title: 'Monitoring', items: [{ page: 'notifications', label: 'Notifications', icon: 'FiBell' }, { page: 'activity-log', label: 'Activity & Change Log', icon: 'FiActivity' }] },
      { title: 'Settings', items: [{ page: 'settings', label: 'Company & System', icon: 'FiSettings' }, { entity: 'currencies' }] },
      { title: 'Reports & Documents', items: [{ page: 'reports', label: 'Reports', icon: 'FiBarChart2' }, { page: 'documents-center', label: 'Forms & Documents', icon: 'FiPrinter' }] }
    ]
  }
};

export const MODULE_LIST = Object.values(MODULES);
export const modulesForRole = (role) => MODULE_LIST.filter((m) => m.roles.includes(role));
export const homeModuleForRole = (role) => ({ admin: 'admin', us_office: 'us-office', bd_office: 'bd-office', factory: 'factory', accounts: 'accounts', hr: 'hr' }[role] || 'admin');
