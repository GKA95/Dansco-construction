import { useState } from 'react';
import { ArrowRight, Expand, Info } from 'lucide-react';
import {
  BUILDING_DESIGNS,
  BuildingDesignItem,
  DESIGN_CATEGORIES,
  DesignCategory,
} from '../data/siteContent';
import { useRouter } from '../context/RouterContext';
import { DesignVisual } from '../components/DesignVisual';
import { LightboxModal, LightboxSlide } from '../components/LightboxModal';
import { PageHeader } from '../components/PageHeader';

export function DesignsPage() {
  const { navigate } = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<'All' | DesignCategory>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filteredDesigns: BuildingDesignItem[] =
    selectedCategory === 'All'
      ? BUILDING_DESIGNS
      : BUILDING_DESIGNS.filter((d) => d.category === selectedCategory);

  const lightboxSlides: LightboxSlide[] = filteredDesigns.map((d) => ({
    id: d.id,
    title: d.title,
    category: d.category,
    caption: `${d.summary} (Illustrative inspiration only — not an approved construction drawing.)`,
    image: d.image,
    alt: d.alt,
    customVisual: d.visualType === 'schematic' ? <DesignVisual design={d} /> : undefined,
  }));

  return (
    <div>
      <PageHeader
        kicker="Architectural Inspiration"
        title="Building Designs Gallery"
        subtitle="Explore residential, commercial, exterior, and interior concepts tailored to Ghanaian building aspirations."
        currentLabel="Building Designs"
      />

      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          {/* Disclaimer Banner */}
          <div className="mb-8 p-4 bg-[#F4F5F7] border border-slate-200 flex items-start gap-3 text-sm text-slate-700">
            <Info className="w-5 h-5 text-[#375A7F] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <span className="font-semibold text-[#18232D]">Illustrative Inspiration Notice:</span>{' '}
              Designs displayed below are illustrative architectural inspiration to help clients
              communicate property preferences. They are not approved construction drawings, fixed
              specifications, or owned DANSCO blueprints, and no unverified dimensions or build
              prices are advertised.
            </p>
          </div>

          {/* 8 Category Filter Tabs */}
          <div className="flex flex-wrap gap-2 mb-8 pb-5 border-b border-slate-200">
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                selectedCategory === 'All'
                  ? 'bg-[#18232D] text-white'
                  : 'bg-[#F4F5F7] text-slate-700 hover:bg-slate-200'
              }`}
            >
              All Designs
            </button>
            {DESIGN_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-[#18232D] text-white'
                    : 'bg-[#F4F5F7] text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDesigns.map((design, idx) => (
              <article
                key={design.id}
                className="border border-slate-200 bg-white flex flex-col justify-between group"
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#18232D]">
                    <DesignVisual
                      design={design}
                      className="w-full h-full group-hover:scale-[1.02] transition-transform duration-300"
                    />
                    <button
                      type="button"
                      onClick={() => setLightboxIdx(idx)}
                      aria-label={`View ${design.title} full screen`}
                      className="absolute top-3 right-3 w-10 h-10 flex items-center justify-center bg-[#18232D]/85 text-white hover:bg-[#E87524] transition-colors"
                    >
                      <Expand className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-[#375A7F]">{design.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>Inspiration Only</span>
                    </div>
                    <h2 className="font-display text-2xl font-bold text-[#18232D] mt-1.5">
                      {design.title}
                    </h2>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{design.summary}</p>
                    <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-500">
                      {design.highlights.map((h, i) => (
                        <li key={h} className="inline-flex items-center gap-1.5">
                          {i > 0 && <span aria-hidden="true">·</span>}
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      navigate('/quote', {
                        designTitle: design.title,
                        designCategory: design.category,
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#E87524] hover:bg-[#d46418] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <span>Enquire About This Design</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    className="text-xs font-medium text-slate-600 hover:text-[#18232D] px-2 py-2 whitespace-nowrap"
                  >
                    Full View
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <LightboxModal
        slides={lightboxSlides}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
        onEnquire={(slide) => {
          setLightboxIdx(null);
          navigate('/quote', {
            designTitle: slide.title,
            designCategory: slide.category,
          });
        }}
      />
    </div>
  );
}
