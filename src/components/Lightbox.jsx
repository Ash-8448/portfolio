import { useEffect } from "react";

export default function Lightbox({ images, index, onClose, onChange }) {
  const count = images.length;
  const next = () => onChange((index + 1) % count);
  const prev = () => onChange((index - 1 + count) % count);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onChange((index + 1) % count);
      if (e.key === "ArrowLeft") onChange((index - 1 + count) % count);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, count, onClose, onChange]);

  const current = images[index];

  return (
    <div className="lightbox" onClick={onClose} role="dialog" aria-modal="true">
      <button type="button" className="lb-btn lb-close" onClick={onClose} aria-label="Close">
        ×
      </button>

      {count > 1 && (
        <button
          type="button"
          className="lb-btn lb-prev"
          onClick={(e) => { e.stopPropagation(); prev(); }}
          aria-label="Previous image"
        >
          ‹
        </button>
      )}

      <img src={current.src} alt={current.alt} onClick={(e) => e.stopPropagation()} />

      {count > 1 && (
        <button
          type="button"
          className="lb-btn lb-next"
          onClick={(e) => { e.stopPropagation(); next(); }}
          aria-label="Next image"
        >
          ›
        </button>
      )}

      <span className="lb-count">{index + 1} / {count}</span>
    </div>
  );
}