import { ArrowRight, Check } from 'lucide-react';
import { SERVICES_DATA } from '../data/siteContent';
import { useRouter } from '../context/RouterContext';
import { PageHeader } from '../components/PageHeader';

export function ServicesPage() {
  const { navigate } = useRouter();

  const documented = SERVICES_DATA.filter((s) => s.classification === 'Documented Activity');
  const proposed = SERVICES_DATA.filter((s) => s.classification === 'Proposed Enquiry Category');

  return (
    <div>
      <PageHeader
        kicker="Construction Capabilities"
        title="Our Services & Enquiry Scope"
        subtitle="Clearly distinguishing publicly documented residential and commercial activities from proposed enquiry categories."
        currentLabel="Our Services"
      />

      {/* Documented Core Activities */}
      <section className="py-16 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E87524] mb-2">
              Publicly Documented Construction Activities
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#18232D]">
              Core Building Activities Listed in Company Profile
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {documented.map((service) => (
              <div
                key={service.id}
                className="border border-slate-200 bg-white p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-semibold text-[#E87524] tabular-nums">
                    {service.number}. Documented Activity
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#18232D] mt-2">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">{service.summary}</p>
                  <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                    {service.scopeNotes.map((note) => (
                      <li key={note} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#E87524] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-5 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => navigate('/quote', { serviceTitle: service.title })}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#18232D] hover:bg-[#233240] text-white text-sm font-semibold transition-colors"
                  >
                    <span>Enquire About {service.title}</span>
                    <ArrowRight className="w-4 h-4 text-[#E87524]" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proposed Enquiry Categories */}
      <section className="py-16 bg-[#F4F5F7] border-t border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#375A7F] mb-2">
              Proposed Enquiry Categories
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#18232D]">
              Additional Project Enquiry Channels
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              These categories help prospective clients organize specific building enquiries. Final
              service scope and any specialized engineering sign-offs are subject to direct
              discussion and owner confirmation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {proposed.map((service) => (
              <div
                key={service.id}
                className="bg-white border border-slate-200 p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-semibold text-[#375A7F] tabular-nums">
                      {service.number}.
                    </span>
                    <span>Proposed Enquiry Category</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#18232D] mt-1.5">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{service.summary}</p>
                  <ul className="mt-4 space-y-2 text-sm text-slate-700">
                    {service.scopeNotes.map((note) => (
                      <li key={note} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 bg-[#375A7F] mt-2 shrink-0" aria-hidden="true" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => navigate('/quote', { serviceTitle: service.title })}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#E87524] hover:text-[#18232D] transition-colors"
                  >
                    <span>Start Project Enquiry</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
