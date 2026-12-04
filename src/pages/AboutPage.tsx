import { ArrowRight, ExternalLink, MapPin, ShieldCheck } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import { useRouter } from '../context/RouterContext';
import { GENERATED_IMAGES } from '../data/siteContent';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

export function AboutPage() {
  const { navigate } = useRouter();

  return (
    <div>
      <PageHeader
        kicker="Company Profile"
        title="About Dansco Building Construction Company Ltd"
        subtitle="A Ghanaian building construction and civil engineering firm listed in Madina, Adenta, Accra since 1999."
        currentLabel="About Us"
      />

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#E87524]">
              Identity &amp; Background
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#18232D]">
              Strong Foundations. Lasting Structures.
            </h2>
            <p className="text-slate-600 leading-relaxed">
              {COMPANY_CONFIG.legalName} ({COMPANY_CONFIG.brandName}) is documented in Ghana&apos;s
              public business directory as a building construction and civil engineering enterprise
              established in {COMPANY_CONFIG.establishedYear} and operating from{' '}
              {COMPANY_CONFIG.location}.
            </p>
            <p className="text-slate-600 leading-relaxed">
              The company&apos;s public profile highlights construction experience covering
              residential houses, luxury mansions, and office buildings, with previously referenced
              project locations in Accra, Winneba, and Agona Swedru across the Greater Accra and
              Central Regions.
            </p>

            <div className="p-5 bg-[#F4F5F7] border border-slate-200 space-y-2">
              <div className="flex items-center gap-2 text-[#18232D] font-semibold text-sm">
                <ShieldCheck className="w-4 h-4 text-[#E87524]" aria-hidden="true" />
                <span>Demonstration Transparency &amp; Owner Verification</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                This corporate website is a personalized demonstration prepared by{' '}
                {COMPANY_CONFIG.developerCredit.name}. All publicly sourced company details require
                direct review and confirmation by the owner of {COMPANY_CONFIG.legalName} before
                official publication. No fabricated project claims, awards, staff counts, or
                unverified certifications are included.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <div className="flex-1 min-h-[280px] overflow-hidden bg-[#18232D]">
              <SafeImage
                src={GENERATED_IMAGES.site}
                alt="Ghanaian building team in safety helmets and high-visibility vests inspecting rebar on site"
                fallbackTitle="DANSCO Site Standards"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="bg-[#18232D] text-slate-300 text-xs px-4 py-2.5">
              Illustrative Ghanaian construction scene — representative of residential and commercial
              building environments.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F4F5F7] border-y border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <h2 className="font-display text-3xl font-bold text-[#18232D] mb-8">
            Public Business Profile Summary
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-white border border-slate-200 p-6">
              <p className="text-xs text-slate-500 uppercase tracking-wider">Registered Name</p>
              <p className="font-display text-2xl font-bold text-[#18232D] mt-1">
                {COMPANY_CONFIG.legalName}
              </p>
            </div>
            <div className="bg-white border border-slate-200 p-6">
              <p className="text-xs text-slate-500 uppercase tracking-wider">Listed Est. Year</p>
              <p className="font-display text-2xl font-bold text-[#18232D] mt-1 tabular-nums">
                {COMPANY_CONFIG.establishedYear}
              </p>
              <p className="text-xs text-slate-500 mt-1">Pending owner confirmation</p>
            </div>
            <div className="bg-white border border-slate-200 p-6">
              <p className="text-xs text-slate-500 uppercase tracking-wider">Location Base</p>
              <p className="font-display text-2xl font-bold text-[#18232D] mt-1">
                {COMPANY_CONFIG.location}
              </p>
            </div>
            <div className="bg-white border border-slate-200 p-6">
              <p className="text-xs text-slate-500 uppercase tracking-wider">Reported Areas</p>
              <p className="font-display text-2xl font-bold text-[#18232D] mt-1">
                Accra · Winneba · Agona Swedru
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => navigate('/quote')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#E87524] hover:bg-[#d46418] text-white text-sm font-semibold transition-colors"
            >
              <span>Request a Project Quotation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={COMPANY_CONFIG.directoryReferenceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 bg-white border border-slate-300 text-sm font-semibold text-[#18232D] hover:border-[#18232D] transition-colors"
            >
              <MapPin className="w-4 h-4 text-[#E87524]" aria-hidden="true" />
              <span>View GhanaYello Directory Listing</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
