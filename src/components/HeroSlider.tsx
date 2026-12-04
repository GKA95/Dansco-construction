import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { COMPANY_CONFIG } from '../config/company';
import { useRouter } from '../context/RouterContext';
import { HERO_SLIDES } from '../data/siteContent';
import { SafeImage } from './SafeImage';

export function HeroSlider() {
  const { navigate } = useRouter();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isPaused || prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
    touchStartX.current = null;
  };

  const slide = HERO_SLIDES[activeIndex];

  return (
    <section
      aria-label="Featured Ghanaian construction showcase"
      className="relative bg-[#18232D] text-white overflow-hidden min-h-[540px] sm:min-h-[600px] lg:min-h-[650px] flex items-center"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Background Image Slides */}
      <div className="absolute inset-0">
        {HERO_SLIDES.map((item, idx) => (
          <div
            key={item.id}
            className={`absolute inset-0 transition-opacity duration-700 ${
              idx === activeIndex ? 'opacity-100 z-0' : 'opacity-0 -z-10 pointer-events-none'
            }`}
          >
            <SafeImage
              src={item.image}
              alt={item.alt}
              eager={idx === 0}
              fallbackTitle={item.headline}
              className="w-full h-full object-cover object-center"
            />
          </div>
        ))}
        {/* Measured Contrast Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#18232D]/92 via-[#18232D]/72 to-[#18232D]/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#18232D]/80 via-transparent to-transparent"
        />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 sm:px-6 py-16 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-medium tracking-wider uppercase text-[#E87524] mb-3">
            {COMPANY_CONFIG.legalName} · {COMPANY_CONFIG.location}
          </p>

          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              <h1 className="font-display font-extrabold text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.03] tracking-tight text-white [text-wrap:balance]">
                {slide.headline}
              </h1>
              <p className="mt-4 text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
                {slide.supportingText}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Action Controls */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('/quote')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#E87524] hover:bg-[#d46418] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Start Your Building Project</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => navigate('/quote')}
              className="inline-flex items-center justify-center px-5 py-3.5 text-sm font-semibold text-white border border-white/35 bg-[#18232D]/60 hover:bg-white/15 transition-colors whitespace-nowrap shrink-0"
            >
              Request a Quotation
            </button>

            <button
              type="button"
              onClick={() => navigate('/services')}
              className="inline-flex items-center justify-center px-5 py-3.5 text-sm font-semibold text-white border border-white/35 bg-[#18232D]/60 hover:bg-white/15 transition-colors whitespace-nowrap shrink-0"
            >
              Explore Our Services
            </button>

            <a
              href={COMPANY_CONFIG.telephoneHref}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white border border-white/35 bg-[#18232D]/60 hover:bg-white/15 transition-colors whitespace-nowrap shrink-0"
            >
              <Phone className="w-4 h-4 text-[#E87524]" aria-hidden="true" />
              <span>Call Us Now</span>
            </a>
          </div>
        </div>

        {/* Bottom Slider Controls & Illustrative Caption */}
        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2" role="tablist" aria-label="Hero slide selection">
              {HERO_SLIDES.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`View slide ${idx + 1}: ${item.headline}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-1.5 transition-all ${
                    idx === activeIndex
                      ? 'w-10 bg-[#E87524]'
                      : 'w-5 bg-white/35 hover:bg-white/60'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs font-medium text-slate-300 tabular-nums">
              0{activeIndex + 1} / 0{HERO_SLIDES.length}
            </span>

            <div className="flex items-center gap-1.5 ml-2">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous slide"
                className="w-9 h-9 flex items-center justify-center border border-white/25 text-white hover:bg-white/15 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next slide"
                className="w-9 h-9 flex items-center justify-center border border-white/25 text-white hover:bg-white/15 transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <p className="text-xs text-slate-300">{slide.illustrativeLabel}</p>
        </div>
      </div>
    </section>
  );
}
