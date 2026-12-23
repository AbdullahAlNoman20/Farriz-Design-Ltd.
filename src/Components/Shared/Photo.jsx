// FILE: src/Components/Shared/Photo.jsx   one Unsplash photo with the photographer credit Unsplash asks for
import { sizedUrl, useImage } from "../hooks/useImages";
import { referencePhotoKey } from "../constants/imageQueries";

export default function Photo({
  name,
  className = "",
  w = 1200,
  credit = true,
  alt,
  children,
}) {
  const img = useImage(name);
  if (!img)
    return (
      <div
        className={`relative flex items-center justify-center bg-ink-100 text-xs text-ink-400 ${className}`}
      >
        {children ? (
          <div className="absolute inset-0">{children}</div>
        ) : (
          "Photo not loaded yet"
        )}
      </div>
    );
  return (
    <figure className={`relative m-0 overflow-hidden bg-ink-100 ${className}`}>
      <img
        src={sizedUrl(img.url, w)}
        alt={alt || img.alt || ""}
        loading="lazy"
        className="h-full w-full object-cover"
      />
      {children && <div className="absolute inset-0">{children}</div>}
      {credit && (
        <figcaption className="absolute bottom-0 right-0 z-10 max-w-full truncate bg-black/55 px-1.5 py-0.5 text-[9px] leading-none text-white">
          Photo:{" "}
          <a
            href={img.authorUrl}
            target="_blank"
            rel="noreferrer"
            className="underline"
          >
            {img.author}
          </a>{" "}
          /{" "}
          <a
            href="https://unsplash.com/?utm_source=farriz_erp&utm_medium=referral"
            target="_blank"
            rel="noreferrer"
            className="underline"
          >
            Unsplash
          </a>
        </figcaption>
      )}
    </figure>
  );
}

// the order's own picture; when none was uploaded, a labelled reference photo of the same kind of garment
export function OrderThumb({ order, className = "h-12 w-12 rounded-lg" }) {
  if (order?.itemImage)
    return (
      <img
        src={order.itemImage}
        alt={order.styleNo || ""}
        className={`${className} border border-ink-100 object-cover`}
      />
    );
  return (
    <Photo
      name={referencePhotoKey(order)}
      w={200}
      credit={false}
      alt="Reference photo   no item image uploaded for this order"
      className={className}
    />
  );
}
