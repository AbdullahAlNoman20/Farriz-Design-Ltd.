// FILE: src/Components/Shared/Photo.jsx — one Unsplash photo, optionally blurred on one side (photographer credit is not shown)
import { sizedUrl, useImage } from '../hooks/useImages';
import { referencePhotoKey } from '../constants/imageQueries';

// `blur` softens only part of the photo, so text sits on a calm area while the rest stays sharp
const MASKS = {
  left: 'linear-gradient(to right, #000 0%, #000 38%, transparent 78%)',
  right: 'linear-gradient(to left, #000 0%, #000 38%, transparent 78%)',
  bottom: 'linear-gradient(to top, #000 0%, #000 30%, transparent 72%)',
  top: 'linear-gradient(to bottom, #000 0%, #000 30%, transparent 72%)',
  center: 'radial-gradient(circle at center, #000 0%, #000 30%, transparent 72%)',
  edges: 'radial-gradient(circle at center, transparent 30%, #000 85%)'
};

export default function Photo({ name, className = '', w = 1200, alt, blur, children }) {
  const img = useImage(name);
  if (!img) return <div className={`relative flex items-center justify-center bg-ink-100 text-xs text-ink-400 ${className}`}>{children ? <div className="absolute inset-0">{children}</div> : 'Photo not loaded yet'}</div>;
  return (
    <figure className={`relative m-0 overflow-hidden bg-ink-100 ${className}`}>
      <img src={sizedUrl(img.url, w)} alt={alt || img.alt || ''} loading="lazy" className="h-full w-full object-cover" />
      {blur && MASKS[blur] && <div className="absolute inset-0 backdrop-blur-md" style={{ WebkitMaskImage: MASKS[blur], maskImage: MASKS[blur] }} />}
      {children && <div className="absolute inset-0">{children}</div>}
    </figure>
  );
}

// the order's own picture; when none was uploaded, a reference photo of the same kind of garment
export function OrderThumb({ order, className = 'h-12 w-12 rounded-lg' }) {
  if (order?.itemImage) return <img src={order.itemImage} alt={order.styleNo || ''} className={`${className} border border-ink-100 object-cover`} />;
  return <Photo name={referencePhotoKey(order)} w={200} alt="Reference photo — no item image uploaded for this order" className={className} />;
}