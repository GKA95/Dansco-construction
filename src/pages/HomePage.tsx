import { useState } from 'react';
import { ArrowRight, ExternalLink, MapPin, MessageSquare, Phone } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import { useRouter } from '../context/RouterContext';
import {
  BUILDING_DESIGNS,
  GENERATED_IMAGES,
  SERVICES_DATA,
} from '../data/siteContent';
import { ConstructionTimeline } from '../components/ConstructionTimeline';
import { DesignVisual } from '../components/DesignVisual';
import { HeroSlider } from '../components/HeroSlider';
import { SafeImage } from '../components/SafeImage';

type HomeFilter = 'All' | 'Single-Storey' | 'Two-Storey' | 'Luxury Mansions' | 'Office & Commercial';

const HOME_FILTERS: HomeFilter[] = [
  'All',
  'Single-Storey',
  'Two-Storey',
  'Luxury Mansions',
  'Office & Commercial',
];

const WHY_VALUES = [
  {
    number: '01',
    title: 'Established Construction Experience',
    body: 'Public business directory records list Dansco Building Construction Company Ltd as established in 1999 in Greater Accra.',
  },
  {
    number: '02',
    title: 'Professional Communication',
    body: 'Structured enquiry intake by telephone, WhatsApp, and guided project briefing so expectations stay aligned from day one.',
  },
  {
    number: '03',
    title: 'Attention to Detail',
    body: 'Careful emphasis on setting out, reinforcement alignment, concrete curing, and clean masonry lines across every phase.',
  },
  {
    number: '04',
    title: 'Quality-Conscious Workmanship',
    body: 'Practical material handling and disciplined site supervision suited to residential homes, mansions, and commercial structures.',
  },
  {
    number: '05',
    title: 'Responsible Construction Practices',
    body: 'Clear site safety awareness, personal protective equipment standards, and transparent distinction between enquiry stages and confirmed specs.',
  },
  {
    number: '06',
    title: 'Customer-Focused Project Planning',
    body: 'Tailored project scoping for both Ghana-based developers and diaspora clients preparing residential or office developments.',
  },
];

export function HomePage() {
  const { navigate } = useRouter();
  const [designFilter, setDesignFilter] = useState<HomeFilter>('All');

  const featuredDesigns = BUILDING_DESIGNS.filter((d) => d.featuredOnHome);
  const visibleDesigns =
    designFilter === 'All'
      ? featuredDesigns
      : featuredDesigns.filter((d) => d.homeFilterGroup === designFilter);

  const documentedServices = SERVICES_DATA.filter(
    (s) => s.classification === 'Documented Activity'
  );
  const enquiryCategories = SERVICES_DATA.filter(
    (s) => s.classification === 'Proposed Enquiry Category'
  );

  return (
    <div>
      {/* 1. Hero Slider */}
      <HeroSlider />

      {/* 2. Company Highlights Strip */}
      <section aria-label="Company highlights" className="bg-white border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
            <div className="py-6 sm:pr-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E87524]">
                Directory Listed
              </p>
              <p className="font-display text-2xl font-bold text-[#18232D] mt-1 tabular-nums">
                Established in {COMPANY_CONFIG.establishedYear}
              </p>
              <p className="text-xs text-slate-600 mt-1">
                Listed in public business records; pending owner confirmation.
              </p>
            </div>
            <div className="py-6 sm:px-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#375A7F]">
                Core Focus
              </p>
              <p className="font-display text-2xl font-bold text-[#18232D] mt-1">
                Residential Building Construction
              </p>
              <p className="text-xs text-slate-600 mt-1">
                Detached houses, family residences, and luxury mansions.
              </p>
            </div>
            <div className="py-6 sm:px-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#375A7F]">
                Enterprise Scope
              </p>
              <p className="font-display text-2xl font-bold text-[#18232D] mt-1">
                Commercial Building Construction
              </p>
              <p className="text-xs text-slate-600 mt-1">
                Office buildings and functional organizational spaces.
              </p>
            </div>
            <div className="py-6 sm:pl-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#375A7F]">
                Home Base
              </p>
              <p className="font-display text-2xl font-bold text-[#18232D] mt-1">
                Based in Ghana
              </p>
              <p className="text-xs text-slate-600 mt-1">
                {COMPANY_CONFIG.location}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Company Introduction */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col">
              <div className="relative flex-1 min-h-[300px] overflow-hidden bg-[#18232D]">
                <SafeImage
                  src={GENERATED_IMAGES.engineers}
                  alt="Ghanaian civil engineers and site supervisor in safety gear reviewing architectural drawings"
                  fallbackTitle="DANSCO Building Construction"
                  className="w-full h-full object-cover"
                />
                <div className="bg-[#18232D] text-slate-200 px-4 py-2.5 text-xs">
                  Illustrative Ghanaian construction supervision scene — not an actual DANSCO team photograph.
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#E87524]">
                About Dansco Building Construction Company Ltd
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#18232D] [text-wrap:balance]">
                Grounded Ghanaian Building Experience Since 1999
              </h2>
              <p className="text-slate-600 leading-relaxed text-base">
                Dansco Building Construction Company Ltd (DANSCO) is a Ghanaian building
                construction and civil engineering firm based in Madina, Adenta, Accra, with a
                publicly listed establishment year of 1999.
              </p>
              <p className="text-slate-600 leading-relaxed text-base">
                According to its published business profile, the company undertakes construction of
                residential houses, luxury mansions, and office buildings for private individuals
                and organizations across key Ghanaian corridors.
              </p>
              <div className="p-4 bg-[#F4F5F7] border border-slate-200 text-xs sm:text-sm text-slate-700 leading-relaxed">
                <span className="font-semibold text-[#18232D]">Profile Transparency Note:</span>{' '}
                Company details on this demonstration site reflect public directory records and
                await direct confirmation from the business owner prior to official publication.
              </div>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/about')}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#18232D] text-white text-sm font-semibold hover:bg-[#233240] transition-colors whitespace-nowrap"
                >
                  <span>Read Company Overview</span>
                  <ArrowRight className="w-4 h-4 text-[#E87524]" aria-hidden="true" />
                </button>
                <a
                  href={COMPANY_CONFIG.directoryReferenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#375A7F] hover:text-[#18232D] transition-colors"
                >
                  <span>Public Directory Reference</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Services Overview */}
      <section className="py-16 lg:py-24 bg-[#F4F5F7] border-y border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#E87524] mb-2">
                Capabilities &amp; Enquiry Scope
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#18232D] [text-wrap:balance]">
                Construction Services &amp; Project Enquiries
              </h2>
              <p className="mt-3 text-slate-600 text-sm sm:text-base">
                Publicly documented construction activities are presented separately from proposed
                project enquiry categories requiring owner scope confirmation.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/services')}
              className="inline-flex items-center gap-2 px-5 py-3 bg-white border border-slate-300 text-sm font-semibold text-[#18232D] hover:border-[#18232D] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <span>Explore All Services</span>
              <ArrowRight className="w-4 h-4 text-[#E87524]" aria-hidden="true" />
            </button>
          </div>

          {/* Documented Activities */}
          <div className="mb-10">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#375A7F] mb-4">
              Publicly Documented Construction Activities
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {documentedServices.map((service) => (
                <div
                  key={service.id}
                  className="bg-white border border-slate-200 p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                      <span className="font-semibold text-[#E87524] tabular-nums">
                        {service.number}.
                      </span>
                      <span>Documented Profile Activity</span>
                    </div>
                    <h4 className="font-display text-2xl font-bold text-[#18232D]">
                      {service.title}
                    </h4>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {service.summary}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => navigate('/quote', { serviceTitle: service.title })}
                      className="text-sm font-semibold text-[#18232D] hover:text-[#E87524] inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>Enquire on This Activity</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Proposed Enquiry Categories */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-600 mb-4">
              Proposed Project Enquiry Categories (Subject to Owner Confirmation)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {enquiryCategories.map((cat) => (
                <div
                  key={cat.id}
                  className="bg-white border border-slate-200 p-5 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-xs font-semibold text-slate-400 tabular-nums">
                      {cat.number}.
                    </span>
                    <h4 className="font-display text-xl font-bold text-[#18232D] mt-1">
                      {cat.title}
                    </h4>
                    <p className="mt-2 text-xs text-slate-600 leading-relaxed">{cat.summary}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/quote', { serviceTitle: cat.title })}
                    className="mt-4 text-xs font-semibold text-[#375A7F] hover:text-[#E87524] text-left transition-colors"
                  >
                    Start Enquiry →
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Featured Building Designs */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#E87524] mb-2">
                Architectural Inspiration · Illustrative Concepts
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#18232D] [text-wrap:balance]">
                Featured Building Designs
              </h2>
              <p className="mt-3 text-slate-600 text-sm sm:text-base">
                Browse residential and commercial design concepts suited to Ghanaian plots. All
                featured visuals are illustrative inspiration—not approved construction drawings or
                DANSCO-owned blueprints.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/designs')}
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#18232D] text-white text-sm font-semibold hover:bg-[#233240] transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
            >
              <span>View Full Design Gallery</span>
              <ArrowRight className="w-4 h-4 text-[#E87524]" aria-hidden="true" />
            </button>
          </div>

          {/* Interactive Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 mb-8 pb-4 border-b border-slate-200">
            {HOME_FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setDesignFilter(filter)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                  designFilter === filter
                    ? 'bg-[#18232D] text-white'
                    : 'bg-[#F4F5F7] text-slate-700 hover:bg-slate-200'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Design Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleDesigns.map((design) => (
              <article
                key={design.id}
                className="border border-slate-200 bg-white flex flex-col justify-between group"
              >
                <div>
                  <div className="aspect-[4/3] overflow-hidden bg-[#18232D] relative">
                    <DesignVisual
                      design={design}
                      className="w-full h-full group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-medium text-[#375A7F]">{design.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>Illustrative Inspiration</span>
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[#18232D] mt-1.5">
                      {design.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{design.summary}</p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      navigate('/quote', {
                        designTitle: design.title,
                        designCategory: design.category,
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E87524] hover:text-[#18232D] transition-colors whitespace-nowrap"
                  >
                    <span>Enquire About Design</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/designs')}
                    className="text-xs font-medium text-slate-500 hover:text-[#18232D] whitespace-nowrap"
                  >
                    Details
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Interactive Construction Timeline */}
      <ConstructionTimeline />

      {/* 7. Areas of Previous Construction Activity */}
      <section className="py-16 lg:py-24 bg-[#F4F5F7] border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E87524] mb-2">
              Geographic Footprint · Public Profile Records
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#18232D] [text-wrap:balance]">
              Areas of Previous Construction Activity
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
              The locations below appear in DANSCO&apos;s published business profile. Inclusion here
              records past listed activity areas and does not imply active site operations across
              every district without direct company confirmation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {COMPANY_CONFIG.reportedAreas.map((area) => (
              <div key={area.name} className="bg-white border border-slate-200 p-5">
                <div className="flex items-center gap-2 text-[#E87524] mb-2">
                  <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="text-xs font-medium text-slate-500">{area.region}</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-[#18232D]">{area.name}</h3>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed">{area.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Why Choose DANSCO? */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#375A7F] mb-2">
              Proposed Brand Values
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#18232D] [text-wrap:balance]">
              Why Choose DANSCO?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-slate-200">
            {WHY_VALUES.map((item) => (
              <div
                key={item.number}
                className="p-6 sm:p-8 border-r border-b border-slate-200 bg-white"
              >
                <span className="text-xs font-semibold text-[#E87524] tabular-nums">
                  {item.number}.
                </span>
                <h3 className="font-display text-2xl font-bold text-[#18232D] mt-2">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Final Call to Action */}
      <section className="bg-[#18232D] text-white blueprint-grid py-16 lg:py-20 border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E87524] mb-2">
              Discuss Your Development
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white [text-wrap:balance]">
              Ready to Turn Your Building Plans into Reality?
            </h2>
            <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
              Share your plot location, preferred building type, and timeline to prepare a
              structured project enquiry with {COMPANY_CONFIG.legalName}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate('/quote')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#E87524] hover:bg-[#d46418] text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <span>Request a Quotation</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <a
              href={COMPANY_CONFIG.whatsappBaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 border border-white/25 hover:bg-white/10 text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <MessageSquare className="w-4 h-4 text-[#E87524]" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <a
              href={COMPANY_CONFIG.telephoneHref}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 border border-white/25 hover:bg-white/10 text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#E87524]" aria-hidden="true" />
              <span>Call Now</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
