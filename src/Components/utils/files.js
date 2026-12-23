// FILE: src/Components/utils/files.js   read uploads as data URLs (images are down-scaled so localStorage stays small)
export function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = reject;
    r.readAsDataURL(file);
  });
}
export async function imageToDataUrl(file, maxSide = 900, quality = 0.82) {
  const raw = await readFileAsDataUrl(file);
  if (!/^data:image\/(png|jpe?g|webp)/i.test(raw)) return raw;
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const ratio = Math.min(1, maxSide / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * ratio);
      c.height = Math.round(img.height * ratio);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      resolve(c.toDataURL("image/jpeg", quality));
    };
    img.onerror = () => resolve(raw);
    img.src = raw;
  });
}
export const MAX_FILE_BYTES = 600 * 1024; // keeps the demo (localStorage) healthy; backend will lift this
