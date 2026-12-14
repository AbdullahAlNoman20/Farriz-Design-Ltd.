// FILE: src/Components/context/ToastContext.jsx
import { createContext, useCallback, useMemo, useState } from 'react';
import Toast from '../Shared/Toast';

export const ToastContext = createContext(null);
let seq = 0;
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const remove = useCallback((id) => setToasts((t) => t.filter((x) => x.id !== id)), []);
  const push = useCallback((message, type = 'info', opts = {}) => {
    const id = ++seq; setToasts((t) => [...t.slice(-4), { id, message, type, title: opts.title, link: opts.link }]);
    setTimeout(() => remove(id), opts.duration || 5200);
  }, [remove]);
  const value = useMemo(() => ({ push }), [push]);
  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="no-print pointer-events-none fixed right-4 top-4 z-[100] flex w-[22rem] max-w-[calc(100vw-2rem)] flex-col gap-2">
        {toasts.map((t) => <Toast key={t.id} toast={t} onClose={() => remove(t.id)} />)}
      </div>
    </ToastContext.Provider>
  );
}
