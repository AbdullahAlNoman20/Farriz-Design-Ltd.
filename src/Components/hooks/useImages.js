// FILE: src/Components/hooks/useImages.js   reads public/data/images.json (written by `npm run images`)
import { useEffect, useState } from "react";

let cache = null;
let pending = null;
const load = () => {
  if (cache) return Promise.resolve(cache);
  if (!pending)
    pending = fetch(
      `${import.meta.env.VITE_DATA_BASE_URL || "/data"}/images.json`,
    )
      .then((r) => (r.ok ? r.json() : { items: {} }))
      .catch(() => ({ items: {} }))
      .then((j) => {
        cache = j.items || {};
        return cache;
      });
  return pending;
};
// raw Unsplash URL (keeps the ixid parameter Unsplash needs) + the size we want
export const sizedUrl = (url, w = 1200) =>
  `${url}${url.includes("?") ? "&" : "?"}w=${w}&q=75&fit=crop&auto=format`;

export function useImage(key) {
  const [items, setItems] = useState(cache || {});
  useEffect(() => {
    let alive = true;
    load().then((i) => alive && setItems(i));
    return () => {
      alive = false;
    };
  }, []);
  return items[key] || null;
}
