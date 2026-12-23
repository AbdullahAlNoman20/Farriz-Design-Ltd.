// FILE: src/Components/constants/appConfig.js
// ONE central place for branding + app-wide switches. Change here → changes everywhere
// (login, home portfolio, letterhead on every printed document, sidebar, page titles).
// The company block below is only the *seed*: the live values are edited in
// Settings → Company Settings and stored under the "company" collection.

export const APP = Object.freeze({
  name: "Farriz ERP",
  fullName: "Farriz Design Ltd. · Buying House ERP",
  version: "1.0.0",
  dataMode: import.meta.env.VITE_DATA_MODE || "local", // 'local' | 'remote'
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || "/api",
  sessionTimeoutMin: Number(import.meta.env.VITE_SESSION_TIMEOUT_MIN) || 120,
  demoPassword: "Demo@123",
});

export const COMPANY_SEED = Object.freeze({
  id: "company",
  name: "Farriz Design Ltd.",
  shortName: "Farriz",
  tagline: "Design · Sourcing · Buying House",
  usOffice:
    "US Office   [Street, City, State, ZIP] (update in Company Settings)",
  bdOffice:
    "Bangladesh Office   [House/Road, Area], Dhaka, Bangladesh (update in Company Settings)",
  phone: "+880 0000 000000",
  usPhone: "+1 000 000 0000",
  email: "info@your-domain.com",
  website: "www.your-domain.com",
  bin: "",
  tin: "",
  currencyDefault: "USD",
  letterheadNote:
    "Computer generated document   valid with authorised signature.",
  logo: "/brand/farriz-logo.png",
});

export const TECH_PARTNER = Object.freeze({
  name: " ",
  line: "Technical Partner",
  logo: "/brand/techof-logo.png",
});

// Storage keys that are NOT entity collections (still go through dataStore).
export const SINGLETONS = Object.freeze({
  company: "company",
  settings: "settings",
});
