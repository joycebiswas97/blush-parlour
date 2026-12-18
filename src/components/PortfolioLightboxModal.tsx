import { useEffect } from 'react';
import { Clock, Sparkles, X } from 'lucide-react';
import { PortfolioItem } from '../data/studioData';

interface PortfolioLightboxModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
  onBookLook: (itemTitle: string) => void;
}

export function PortfolioLightboxModal({
  item,
  onClose,
  onBookLook,
}: PortfolioLightboxModalProps) {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-xl rounded-2xl bg-surface text-on-surface border border-outline-variant shadow-2xl overflow-hidden">
        <div className="relative bg-charcoal-black">
          {item.imageSrc ? (
            <img
              src={item.imageSrc}
              alt={item.alt}
              referrerPolicy="no-referrer"
              className="w-full max-h-[56vh] object-cover"
            />
          ) : (
            <div className="w-full py-16 px-6 bg-charcoal-black text-on-charcoal-black flex flex-col items-center justify-center text-center gap-3">
              <Sparkles className="w-8 h-8 text-champagne-gold" aria-hidden="true" />
              <p className="font-label text-xs text-gold-text-dark">{item.category}</p>
              <p className="font-display text-2xl font-semibold">{item.title}</p>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close look preview"
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-charcoal-black/80 border border-charcoal-border text-white hover:border-champagne-gold flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 flex flex-col gap-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="font-label text-xs text-gold-text-light">{item.category}</span>
              <h3 id="lightbox-title" className="font-headline text-2xl font-semibold text-on-surface">
                {item.title}
              </h3>
            </div>
            <span className="font-headline text-xl font-semibold text-gold-text-light tabular-nums shrink-0">
              {item.startingPrice}
            </span>
          </div>

          <p className="font-body text-sm leading-relaxed text-on-surface-variant">
            {item.caption}
          </p>

          <div className="flex items-center justify-between pt-3 border-t border-outline-variant gap-4">
            <span className="inline-flex items-center gap-1.5 font-label text-xs text-on-surface-variant tabular-nums">
              <Clock className="w-4 h-4" aria-hidden="true" />
              {item.duration}
            </span>

            <button
              type="button"
              onClick={() => {
                const title = `${item.title} (${item.startingPrice})`;
                onClose();
                onBookLook(title);
              }}
              className="px-5 py-2.5 rounded-full bg-champagne-gold text-on-champagne-gold font-label text-sm font-medium hover:bg-gold-hover transition-colors duration-150 cursor-pointer"
            >
              Book This Look
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
