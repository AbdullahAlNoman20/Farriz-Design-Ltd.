// FILE: src/Components/context/NotificationContext.jsx
import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { dataStore } from '../services/dataStore';
import { bus } from '../services/bus';
import { visibleToUser } from '../services/notify';
import { playNotificationSound } from '../utils/notificationSound';
import { getPrefs } from '../utils/notificationPrefs';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';

export const NotificationContext = createContext(null);
const TYPE_TO_TOAST = { success: 'success', warning: 'warning', error: 'error', change: 'change', info: 'info' };

export function NotificationProvider({ children }) {
  const { user } = useAuth();
  const { push } = useToast();
  const [items, setItems] = useState([]);
  const [ring, setRing] = useState(0);

  const refresh = useCallback(async () => {
    if (!user) { setItems([]); return; }
    await dataStore.load('notifications', 'notifications.json');
    setItems(dataStore.getAll('notifications').filter((n) => visibleToUser(n, user)).sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || '')));
  }, [user]);

  useEffect(() => { refresh(); }, [refresh]);

  useEffect(() => {
    if (!user) return undefined;
    return bus.on('notification', (n) => {
      refresh();
      if (!visibleToUser(n, user) || n.actorId === user.id) return;
      const prefs = getPrefs();
      if (prefs.sound && (n.type !== 'change' || prefs.changeAlerts)) playNotificationSound(n.type, prefs.volume);
      if (prefs.toast) push(n.message, TYPE_TO_TOAST[n.type] || 'info', { title: n.title, link: n.link });
      setRing((r) => r + 1);
    });
  }, [user, refresh, push]);

  const markRead = useCallback((id) => {
    const n = dataStore.getById('notifications', id); if (!n || !user) return;
    if (!(n.readBy || []).includes(user.id)) dataStore.update('notifications', id, { readBy: [...(n.readBy || []), user.id] });
    refresh();
  }, [user, refresh]);
  const markAllRead = useCallback(() => { items.forEach((n) => { if (!(n.readBy || []).includes(user.id)) dataStore.update('notifications', n.id, { readBy: [...(n.readBy || []), user.id] }); }); refresh(); }, [items, user, refresh]);
  const clearAll = useCallback(() => { items.forEach((n) => dataStore.remove('notifications', n.id)); refresh(); }, [items, refresh]);

  const unread = useMemo(() => items.filter((n) => !(n.readBy || []).includes(user?.id)).length, [items, user]);
  const value = useMemo(() => ({ items, unread, ring, markRead, markAllRead, clearAll, refresh }), [items, unread, ring, markRead, markAllRead, clearAll, refresh]);
  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>;
}
