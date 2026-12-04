import { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { CONSTRUCTION_STAGES } from '../data/siteContent';
import { useRouter } from '../context/RouterContext';
import { SafeImage } from './SafeImage';

export function ConstructionTimeline({ showFullLink = true }: { showFullLink?: boolean }) {
  const { navigate } = useRouter();
  const [activeIdx, setActiveIdx] = useState(0);
  const currentStage = CONSTRUCTION_STAGES[activeIdx];

  return (
    <section className="bg-[#18232D] text-white blueprint-grid py-16 lg:py-24">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E87524] mb-2">
              Educational Overview · Typical Building Lifecycle
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white [text-wrap:balance]">
              Interactive Construction Timeline
            </h2>
            <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
              Explore the seven typical phases of building construction in Ghana. Presented as an
              educational illustration rather than an actual DANSCO company project.
            </p>
          </div>
          {showFullLink && (
            <button
              type="button"
              onClick={() => navigate('/process')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-white border border-white/25 px-4 py-2.5 hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <span>Full Process Guide</span>
              <ArrowRight className="w-4 h-4 text-[#E87524]" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Horizontal 7-Stage Step Selector */}
        <div
          className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 mb-8"
          role="tablist"
          aria-label="Construction stages"
        >
          {CONSTRUCTION_STAGES.map((stage, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={stage.step}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveIdx(idx)}
                className={`text-left p-3 border transition-colors ${
                  active
                    ? 'bg-[#E87524] border-[#E87524] text-white'
                    : 'bg-[#1f2d3a] border-white/10 text-slate-300 hover:border-white/30 hover:text-white'
                }`}
              >
                <span className="block text-xs font-semibold tabular-nums opacity-85">
                  Stage {stage.step}
                </span>
                <span className="block font-display text-base font-bold leading-snug mt-0.5 truncate">
                  {stage.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Stage Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-[#1f2d3a] border border-white/10 p-5 sm:p-8 items-stretch">
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative aspect-[4/3] lg:aspect-auto lg:flex-1 min-h-[260px] overflow-hidden bg-[#18232D]">
              <SafeImage
                src={currentStage.image}
                alt={currentStage.alt}
                fallbackTitle={currentStage.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#18232D]/90 to-transparent px-4 py-3">
                <p className="text-xs text-slate-200">{currentStage.illustrativeNote}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#E87524] tabular-nums">
                    Stage {currentStage.step} of 07
                  </span>
                  <h3 className="font-display text-3xl font-bold text-white mt-1">
                    {currentStage.title}
                  </h3>
                  <p className="text-sm text-slate-300">{currentStage.subtitle}</p>
                </div>
              </div>

              <p className="mt-5 text-slate-200 leading-relaxed text-sm sm:text-base">
                {currentStage.description}
              </p>

              <div className="mt-6">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                  Typical Scope Focus
                </h4>
                <ul className="space-y-2.5 text-sm text-slate-200">
                  {currentStage.keyActivities.map((act) => (
                    <li key={act} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 bg-[#E87524] mt-2 shrink-0" aria-hidden="true" />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIdx(
                      (prev) => (prev - 1 + CONSTRUCTION_STAGES.length) % CONSTRUCTION_STAGES.length
                    )
                  }
                  disabled={activeIdx === 0}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold border border-white/20 text-white hover:bg-white/10 disabled:opacity-40 disabled:pointer-events-none transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIdx((prev) => (prev + 1) % CONSTRUCTION_STAGES.length)
                  }
                  disabled={activeIdx === CONSTRUCTION_STAGES.length - 1}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold border border-white/20 text-white hover:bg-white/10 disabled:opacity-40 disabled:pointer-events-none transition-colors"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => navigate('/quote')}
                className="text-xs sm:text-sm font-semibold text-[#E87524] hover:text-white transition-colors whitespace-nowrap"
              >
                Plan Your Project →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
