import { ArrowRight } from 'lucide-react';
import { CONSTRUCTION_STAGES } from '../data/siteContent';
import { useRouter } from '../context/RouterContext';
import { ConstructionTimeline } from '../components/ConstructionTimeline';
import { PageHeader } from '../components/PageHeader';

export function ProcessPage() {
  const { navigate } = useRouter();

  return (
    <div>
      <PageHeader
        kicker="Educational Construction Guide"
        title="The Building Construction Process"
        subtitle="An educational overview of typical residential and commercial building stages in Ghana—from site preparation to handover."
        currentLabel="Construction Process"
      />

      <ConstructionTimeline showFullLink={false} />

      <section className="py-16 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#18232D]">
              Stage-by-Stage Breakdown
            </h2>
            <p className="mt-2 text-slate-600 text-sm sm:text-base">
              Actual sequences and specifications depend on your architectural drawings, soil
              report, and local assembly approvals.
            </p>
          </div>

          <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
            {CONSTRUCTION_STAGES.map((stage) => (
              <div
                key={stage.step}
                className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              >
                <div className="lg:col-span-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#E87524] tabular-nums">
                    Stage {stage.step}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#18232D] mt-1">
                    {stage.title}
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">{stage.subtitle}</p>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {stage.description}
                  </p>
                </div>
                <div className="lg:col-span-3">
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                    {stage.keyActivities.map((act) => (
                      <li key={act} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 bg-[#E87524] mt-1.5 shrink-0" aria-hidden="true" />
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 bg-[#F4F5F7] border border-slate-200 p-6">
            <div>
              <h3 className="font-display text-2xl font-bold text-[#18232D]">
                Ready to Outline Your Current Building Stage?
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Tell us whether you are starting from bare land, continuing from foundation level,
                or planning finishes.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/quote')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#E87524] hover:bg-[#d46418] text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <span>Open Project Planner</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
