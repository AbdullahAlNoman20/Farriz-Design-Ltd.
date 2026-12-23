// FILE: src/Components/services/bus.js   tiny event bus (data changed, new notification, toast)
const target = new EventTarget();
export const bus = {
  emit(name, detail) {
    target.dispatchEvent(new CustomEvent(name, { detail }));
  },
  on(name, fn) {
    const h = (e) => fn(e.detail);
    target.addEventListener(name, h);
    return () => target.removeEventListener(name, h);
  },
};
