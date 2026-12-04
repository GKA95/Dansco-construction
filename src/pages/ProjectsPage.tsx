import { useState } from 'react';
import { ArrowRight, Expand, FolderLock, Info } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  GalleryCategory,
} from '../data/siteContent';
import { useRouter } from '../context/RouterContext';
import { LightboxModal, LightboxSlide } from '../components/LightboxModal';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

export function ProjectsPage() {
  const { navigate } = useRouter();
  const [activeCat, setActiveCat] = useState<GalleryCategory>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visibleItems =
    activeCat === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCat);

  const lightboxSlides: LightboxSlide[] = visibleItems.map((item) => ({
    id: item.id,
    title: item.title,
    category: item.category,
    caption: item.caption,
    image: item.image,
    alt: item.alt,
  }));

  return (
    <div>
      <PageHeader
        kicker="Construction Showcase & Portfolio Readiness"
        title="Projects & Construction Gallery"
        subtitle="Browse illustrative Ghanaian construction photography alongside the dedicated placeholder for verified DANSCO project case studies."
        currentLabel="Projects & Gallery"
      />

      {/* Official Company Portfolio Placeholder (Unpublished until owner provides genuine photos) */}
      <section className="py-12 bg-[#F4F5F7] border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="bg-white border border-slate-200 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="w-11 h-11 bg-[#18232D] text-[#E87524] flex items-center justify-center shrink-0">
                <FolderLock className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#375A7F]">
                  Official Company Portfolio · Ready for Publication
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#18232D] mt-1">
                  Authentic DANSCO Project Portfolio (Awaiting Owner Media)
                </h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  To uphold strict authenticity, no fabricated company projects or stock claims are
                  listed as completed DANSCO builds. This dedicated portfolio section remains
                  unpublished until the owner of Dansco Building Construction Company Ltd supplies
                  verified site photographs and project descriptions.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#18232D] text-white text-sm font-semibold hover:bg-[#233240] transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
            >
              <span>Connect With DANSCO</span>
              <ArrowRight className="w-4 h-4 text-[#E87524]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Illustrative Masonry Gallery */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="flex items-start gap-3 p-4 bg-[#F4F5F7] border border-slate-200 text-sm text-slate-700 mb-8">
            <Info className="w-5 h-5 text-[#E87524] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <span className="font-semibold text-[#18232D]">Illustrative Construction Gallery:</span>{' '}
              The images below depict representative Ghanaian residential, commercial, and
              structural works for visual reference and are not presented as actual DANSCO projects.
            </p>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2 mb-8 pb-4 border-b border-slate-200">
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCat(cat)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                  activeCat === cat
                    ? 'bg-[#18232D] text-white'
                    : 'bg-[#F4F5F7] text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Masonry Layout */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {visibleItems.map((item, idx) => (
              <figure
                key={item.id}
                className="break-inside-avoid border border-slate-200 bg-white overflow-hidden group"
              >
                <div className={`relative ${item.aspectClass} overflow-hidden bg-[#18232D]`}>
                  <SafeImage
                    src={item.image}
                    alt={item.alt}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    aria-label={`Open ${item.title} in lightbox`}
                    className="absolute top-3 right-3 w-10 h-10 flex items-center justify-center bg-[#18232D]/85 text-white hover:bg-[#E87524] transition-colors"
                  >
                    <Expand className="w-4 h-4" />
                  </button>
                </div>
                <figcaption className="p-4">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-[#375A7F]">{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>Illustrative</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#18232D] mt-1">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <LightboxModal
        slides={lightboxSlides}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </div>
  );
}
