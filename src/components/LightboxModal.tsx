import { useEffect, useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { SafeImage } from './SafeImage';

export interface LightboxSlide {
  id: string;
  title: string;
  category: string;
  caption: string;
  image?: string;
  alt: string;
  customVisual?: React.ReactNode;
}

interface LightboxModalProps {
  slides: LightboxSlide[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
  onEnquire?: (slide: LightboxSlide) => void;
}

export function LightboxModal({
  slides,
  activeIndex,
  onClose,
  onChangeIndex,
  onEnquire,
}: LightboxModalProps) {
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + slides.length) % slides.length);
      }
      if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % slides.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, slides.length, onClose, onChangeIndex]);

  if (activeIndex === null || !slides[activeIndex]) return null;
  const current = slides[activeIndex];

  return (
    <div
      className="fixed inset-0 z-50 bg-[#18232D]/95 flex flex-col justify-between p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const diff = touchStartX.current - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 45) {
          if (diff > 0) onChangeIndex((activeIndex + 1) % slides.length);
          else onChangeIndex((activeIndex - 1 + slides.length) % slides.length);
        }
        touchStartX.current = null;
      }}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4 text-white">
        <div className="min-w-0">
          <p className="text-xs text-[#E87524] font-semibold uppercase tracking-wider">
            {current.category} · Illustrative Reference
          </p>
          <h3 className="font-display text-xl sm:text-2xl font-bold truncate">{current.title}</h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close full-screen view"
          className="w-11 h-11 flex items-center justify-center border border-white/20 text-white hover:bg-white/10 shrink-0"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Visual */}
      <div className="relative flex-1 flex items-center justify-center my-4 min-h-0">
        <button
          type="button"
          onClick={() => onChangeIndex((activeIndex - 1 + slides.length) % slides.length)}
          aria-label="Previous item"
          className="hidden sm:flex w-11 h-11 items-center justify-center border border-white/25 bg-[#18232D]/70 text-white hover:bg-white/15 mr-4 shrink-0"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="w-full max-w-4xl max-h-full aspect-[16/10] bg-[#0f171f] border border-white/15 overflow-hidden flex items-center justify-center">
          {current.image ? (
            <SafeImage
              src={current.image}
              alt={current.alt}
              fallbackTitle={current.title}
              className="w-full h-full object-contain"
            />
          ) : (
            current.customVisual
          )}
        </div>

        <button
          type="button"
          onClick={() => onChangeIndex((activeIndex + 1) % slides.length)}
          aria-label="Next item"
          className="hidden sm:flex w-11 h-11 items-center justify-center border border-white/25 bg-[#18232D]/70 text-white hover:bg-white/15 ml-4 shrink-0"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Bottom Info & Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/15 pt-4 text-white">
        <div className="space-y-1">
          <p className="text-sm text-slate-200">{current.caption}</p>
          <p className="text-xs text-slate-400 tabular-nums">
            Item {activeIndex + 1} of {slides.length} · Use arrow keys or swipe to browse
          </p>
        </div>

        {onEnquire && (
          <button
            type="button"
            onClick={() => onEnquire(current)}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#E87524] hover:bg-[#d46418] text-white text-sm font-semibold whitespace-nowrap shrink-0"
          >
            <span>Enquire About This Design</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
