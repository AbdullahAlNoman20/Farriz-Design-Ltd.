// FILE: src/Components/Shared/Photo.jsx — one Unsplash photo (photographer credit is not shown on screen)
// `soft` turns the photo into a very blurry background (use it together with SoftBg); without it the photo is sharp.
import { sizedUrl, useImage } from '../hooks/useImages';
import { referencePhotoKey } from '../constants/imageQueries';

export default function Photo({ name, className = '', w = 1200, alt, soft = false, children }) {
  const img = useImage(name);
  if (!img) return <div className={`relative flex items-center justify-center bg-ink-100 text-xs text-ink-400 ${className}`}>{children ? <div className="absolute inset-0">{children}</div> : 'Photo not loaded yet'}</div>;
  return (
    <figure className={`relative m-0 overflow-hidden bg-ink-100 ${className}`}>
      <img src={sizedUrl(img.url, w)} alt={soft ? '' : alt || img.alt || ''} loading="lazy" className={`h-full w-full object-cover ${soft ? 'scale-110 blur-lg' : ''}`} />
      {children && <div className="absolute inset-0">{children}</div>}
    </figure>
  );
}

// a very blurry fabric photo under a colour layer: the background of dark and green sections
export function SoftBg({ name = 'login', tone = 'bg-navy-950/85', w = 1200 }) {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      <Photo name={name} w={w} soft className="absolute inset-0 h-full w-full" />
      <div className={`absolute inset-0 ${tone}`} />
    </div>
  );
}

// the order's own picture; when none was uploaded, a reference photo of the same kind of garment
export function OrderThumb({ order, className = 'h-12 w-12 rounded-lg' }) {
  if (order?.itemImage) return <img src={order.itemImage} alt={order.styleNo || ''} className={`${className} border border-ink-100 object-cover`} />;
  return <Photo name={referencePhotoKey(order)} w={200} alt="Reference photo — no item image uploaded for this order" className={className} />;
}