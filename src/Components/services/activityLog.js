// FILE: src/Components/services/activityLog.js
import { dataStore } from './dataStore';
import { uid } from '../utils/idGenerator';
export function logActivity({ user, action, entity, recordId, recordLabel, changes = [], note = '' }) {
  try {
    dataStore.insert('activityLogs', { id: uid('LOG'), at: new Date().toISOString(), userId: user?.id || 'system', userName: user?.name || 'System', role: user?.role || '', action, entity, recordId, recordLabel, changes, note });
  } catch { /* log must never break the user flow */ }
}
export const readLogs = () => dataStore.getAll('activityLogs').sort((a, b) => (b.at || '').localeCompare(a.at || ''));
