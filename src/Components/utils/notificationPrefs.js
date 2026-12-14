// FILE: src/Components/utils/notificationPrefs.js
import { safeJsonParse } from './sanitize';
const KEY = 'farriz_notification_prefs';
const DEFAULTS = { sound: true, toast: true, volume: 0.18, changeAlerts: true };
export const getPrefs = () => ({ ...DEFAULTS, ...safeJsonParse(localStorage.getItem(KEY), {}) });
export const setPrefs = (patch) => { const n = { ...getPrefs(), ...patch }; localStorage.setItem(KEY, JSON.stringify(n)); return n; };
