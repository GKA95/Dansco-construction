import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Edit3,
  Info,
  MessageSquare,
  Phone,
  X,
} from 'lucide-react';
import {
  COMPANY_CONFIG,
  isValidEmailOptional,
  isValidPhoneNumber,
} from '../config/company';
import { useRouter } from '../context/RouterContext';
import { PageHeader } from '../components/PageHeader';
import { WhatsAppPreviewModal } from '../components/WhatsAppPreviewModal';

const PROPERTY_TYPES = [
  'Residential house',
  'Apartment',
  'Luxury mansion',
  'Office building',
  'Commercial building',
  'Renovation',
  'Building extension',
  'Other',
];

const STAGES = [
  'Early concept / Planning only',
  'Land acquired, preparing drawings',
  'Architectural drawings ready',
  'Foundation / Substructure already started',
  'Uncompleted building (superstructure/finishes)',
  'Renovation of existing structure',
];

interface PlannerState {
  fullName: string;
  phone: string;
  email: string;
  location: string;
  propertyType: string;
  bedrooms: string;
  floors: string;
  estimatedSize: string;
  landAcquired: string;
  drawingsAvailable: string;
  currentStage: string;
  budgetGhs: string;
  startDate: string;
  requirements: string;
}

export function QuotePage() {
  const { enquiryPrefill, clearPrefill } = useRouter();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [previewOpen, setPreviewOpen] = useState(false);

  const [form, setForm] = useState<PlannerState>({
    fullName: '',
    phone: '',
    email: '',
    location: '',
    propertyType: 'Residential house',
    bedrooms: '3 Bedrooms',
    floors: '1 Storey (Ground Floor)',
    estimatedSize: '',
    landAcquired: 'Yes, land is acquired',
    drawingsAvailable: 'Not yet — need guidance',
    currentStage: STAGES[0],
    budgetGhs: '',
    startDate: '',
    requirements: '',
  });

  useEffect(() => {
    if (!enquiryPrefill) return;
    if (enquiryPrefill.designCategory) {
      const cat = enquiryPrefill.designCategory.toLowerCase();
      if (cat.includes('luxury')) setForm((f) => ({ ...f, propertyType: 'Luxury mansion' }));
      else if (cat.includes('apartment')) setForm((f) => ({ ...f, propertyType: 'Apartment' }));
      else if (cat.includes('office')) setForm((f) => ({ ...f, propertyType: 'Office building' }));
      else if (cat.includes('commercial'))
        setForm((f) => ({ ...f, propertyType: 'Commercial building' }));
      else if (cat.includes('two-storey'))
        setForm((f) => ({ ...f, floors: '2 Storeys (Ground + 1st)' }));
    }
  }, [enquiryPrefill]);

  const updateField = <K extends keyof PlannerState>(key: K, value: PlannerState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[key];
        return copy;
      });
    }
  };

  const validateStep = (targetStep: number): boolean => {
    const nextErrors: Record<string, string> = {};
    if (targetStep === 1) {
      if (!form.fullName.trim()) nextErrors.fullName = 'Please enter your full name.';
      if (!isValidPhoneNumber(form.phone)) {
        nextErrors.phone = 'Enter a valid Ghana or international telephone / WhatsApp number.';
      }
      if (!isValidEmailOptional(form.email)) {
        nextErrors.email = 'Please enter a valid email address or leave blank.';
      }
    }
    if (targetStep === 2) {
      if (!form.location.trim()) nextErrors.location = 'Please enter your project location.';
    }
    if (targetStep === 3) {
      if (!form.budgetGhs.trim()) {
        nextErrors.budgetGhs = 'Please enter an estimated budget or range in Ghana cedis (GHS).';
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step) && step < 4) {
      setStep((s) => (s + 1) as 1 | 2 | 3 | 4);
    }
  };

  const buildStructuredMessage = (): string => {
    const lines = [
      'DANSCO — BUILDING PROJECT & QUOTATION ENQUIRY',
      '==============================================',
    ];
    if (enquiryPrefill?.designCategory || enquiryPrefill?.designTitle) {
      lines.push(
        `Selected Design Inspiration: ${enquiryPrefill.designCategory || ''}${
          enquiryPrefill.designTitle ? ` (${enquiryPrefill.designTitle})` : ''
        }`
      );
    }
    if (enquiryPrefill?.serviceTitle) {
      lines.push(`Selected Service Interest: ${enquiryPrefill.serviceTitle}`);
    }
    lines.push(
      `Client Name: ${form.fullName.trim()}`,
      `Telephone / WhatsApp: ${form.phone.trim()}`,
      `Email: ${form.email.trim() || 'Not provided'}`,
      `Project Location: ${form.location.trim()}`,
      `Property Type: ${form.propertyType}`,
      `Bedrooms / Units: ${form.bedrooms}`,
      `Number of Floors: ${form.floors}`,
      `Estimated Size: ${form.estimatedSize.trim() || 'Not specified'}`,
      `Land Acquired: ${form.landAcquired}`,
      `Architectural Drawings: ${form.drawingsAvailable}`,
      `Current Construction Stage: ${form.currentStage}`,
      `Estimated Budget (GHS): ${form.budgetGhs.trim()}`,
      `Preferred Start Date: ${form.startDate || 'Flexible / To be discussed'}`,
      '',
      'Additional Project Requirements:',
      form.requirements.trim() || 'None specified'
    );
    return lines.join('\n');
  };

  return (
    <div>
      <PageHeader
        kicker="Interactive Building Project Planner"
        title="Request a Quotation"
        subtitle="Organize your building requirements step by step to generate a structured quotation enquiry for DANSCO."
        currentLabel="Request a Quotation"
      />

      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          {/* Prefill Banner if navigated from Designs or Services */}
          {enquiryPrefill && (enquiryPrefill.designTitle || enquiryPrefill.serviceTitle) && (
            <div className="mb-6 p-4 bg-[#18232D] text-white flex items-center justify-between gap-4">
              <div className="text-sm">
                <span className="text-[#E87524] font-semibold">Included Reference: </span>
                <span>
                  {enquiryPrefill.designCategory
                    ? `${enquiryPrefill.designCategory} — ${enquiryPrefill.designTitle}`
                    : enquiryPrefill.serviceTitle}
                </span>
              </div>
              <button
                type="button"
                onClick={clearPrefill}
                aria-label="Remove design reference"
                className="p-1 text-slate-300 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Step Indicator */}
          <div className="grid grid-cols-4 gap-2 mb-8">
            {[
              { num: 1, label: 'Contact Details' },
              { num: 2, label: 'Property Scope' },
              { num: 3, label: 'Site & Budget' },
              { num: 4, label: 'Review & Preview' },
            ].map((item) => {
              const active = step === item.num;
              const completed = step > item.num;
              return (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => {
                    if (item.num < step) setStep(item.num as 1 | 2 | 3 | 4);
                  }}
                  className={`p-3 text-left border transition-colors ${
                    active
                      ? 'bg-[#18232D] border-[#18232D] text-white'
                      : completed
                      ? 'bg-[#F4F5F7] border-[#E87524] text-[#18232D]'
                      : 'bg-[#F4F5F7] border-slate-200 text-slate-500'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-semibold tabular-nums">
                    <span>Step 0{item.num}</span>
                    {completed && <Check className="w-3.5 h-3.5 text-[#E87524]" aria-hidden="true" />}
                  </div>
                  <span className="block font-display text-base sm:text-lg font-bold mt-0.5 truncate">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="bg-[#F4F5F7] border border-slate-200 p-6 sm:p-8">
            {/* Step 1: Contact Details */}
            {step === 1 && (
              <div className="space-y-5">
                <div>
                  <h2 className="font-display text-3xl font-bold text-[#18232D]">
                    01. Your Contact Details
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Provide your name and telephone/WhatsApp number for the quotation summary.
                  </p>
                </div>

                <div>
                  <label htmlFor="q-name" className="block text-xs font-semibold text-[#18232D] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="q-name"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="e.g. Akua Mensah"
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#18232D]"
                  />
                  {errors.fullName && <p className="text-xs text-red-700 mt-1">{errors.fullName}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="q-phone" className="block text-xs font-semibold text-[#18232D] mb-1.5">
                      Telephone or WhatsApp Number *
                    </label>
                    <input
                      id="q-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      placeholder="e.g. +233 24 000 0000"
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-300 text-sm tabular-nums focus:outline-none focus:border-[#18232D]"
                    />
                    {errors.phone && <p className="text-xs text-red-700 mt-1">{errors.phone}</p>}
                  </div>
                  <div>
                    <label htmlFor="q-email" className="block text-xs font-semibold text-[#18232D] mb-1.5">
                      Email Address (Optional)
                    </label>
                    <input
                      id="q-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#18232D]"
                    />
                    {errors.email && <p className="text-xs text-red-700 mt-1">{errors.email}</p>}
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Property Scope */}
            {step === 2 && (
              <div className="space-y-5">
                <div>
                  <h2 className="font-display text-3xl font-bold text-[#18232D]">
                    02. Property &amp; Location Details
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Describe the building type and location you have in mind.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="q-location" className="block text-xs font-semibold text-[#18232D] mb-1.5">
                      Project Location *
                    </label>
                    <input
                      id="q-location"
                      type="text"
                      value={form.location}
                      onChange={(e) => updateField('location', e.target.value)}
                      placeholder="e.g. Madina, Adenta, Winneba, Swedru"
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#18232D]"
                    />
                    {errors.location && <p className="text-xs text-red-700 mt-1">{errors.location}</p>}
                  </div>

                  <div>
                    <label htmlFor="q-type" className="block text-xs font-semibold text-[#18232D] mb-1.5">
                      Property Type *
                    </label>
                    <select
                      id="q-type"
                      value={form.propertyType}
                      onChange={(e) => updateField('propertyType', e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#18232D]"
                    >
                      {PROPERTY_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="q-bedrooms" className="block text-xs font-semibold text-[#18232D] mb-1.5">
                      Number of Bedrooms / Units
                    </label>
                    <select
                      id="q-bedrooms"
                      value={form.bedrooms}
                      onChange={(e) => updateField('bedrooms', e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#18232D]"
                    >
                      <option>2 Bedrooms</option>
                      <option>3 Bedrooms</option>
                      <option>4 Bedrooms</option>
                      <option>5+ Bedrooms</option>
                      <option>Multiple Units / Apartments</option>
                      <option>Commercial / Office Layout</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="q-floors" className="block text-xs font-semibold text-[#18232D] mb-1.5">
                      Number of Floors
                    </label>
                    <select
                      id="q-floors"
                      value={form.floors}
                      onChange={(e) => updateField('floors', e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#18232D]"
                    >
                      <option>1 Storey (Ground Floor)</option>
                      <option>2 Storeys (Ground + 1st)</option>
                      <option>3 Storeys</option>
                      <option>4+ Storeys</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="q-size" className="block text-xs font-semibold text-[#18232D] mb-1.5">
                      Estimated Size (Optional)
                    </label>
                    <input
                      id="q-size"
                      type="text"
                      value={form.estimatedSize}
                      onChange={(e) => updateField('estimatedSize', e.target.value)}
                      placeholder="e.g. 70 x 100 ft plot or 240 sqm"
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#18232D]"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Land, Drawings, Budget & Timeline */}
            {step === 3 && (
              <div className="space-y-5">
                <div>
                  <h2 className="font-display text-3xl font-bold text-[#18232D]">
                    03. Site Readiness, Budget &amp; Requirements
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Note: We do not calculate automated unverified construction prices. Your budget
                    input helps frame the enquiry discussion.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="q-land" className="block text-xs font-semibold text-[#18232D] mb-1.5">
                      Has Land Been Acquired?
                    </label>
                    <select
                      id="q-land"
                      value={form.landAcquired}
                      onChange={(e) => updateField('landAcquired', e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#18232D]"
                    >
                      <option>Yes, land is acquired</option>
                      <option>Acquisition in progress</option>
                      <option>Not yet acquired</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="q-drawings" className="block text-xs font-semibold text-[#18232D] mb-1.5">
                      Architectural Drawings Available?
                    </label>
                    <select
                      id="q-drawings"
                      value={form.drawingsAvailable}
                      onChange={(e) => updateField('drawingsAvailable', e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#18232D]"
                    >
                      <option>Yes, architectural drawings ready</option>
                      <option>In progress with architect</option>
                      <option>Not yet — need guidance</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="q-stage" className="block text-xs font-semibold text-[#18232D] mb-1.5">
                    Current Construction Stage
                  </label>
                  <select
                    id="q-stage"
                    value={form.currentStage}
                    onChange={(e) => updateField('currentStage', e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#18232D]"
                  >
                    {STAGES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="q-budget" className="block text-xs font-semibold text-[#18232D] mb-1.5">
                      Estimated Budget in Ghana Cedis (GHS) *
                    </label>
                    <input
                      id="q-budget"
                      type="text"
                      value={form.budgetGhs}
                      onChange={(e) => updateField('budgetGhs', e.target.value)}
                      placeholder="e.g. GHS 450,000 – GHS 650,000"
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#18232D]"
                    />
                    {errors.budgetGhs && (
                      <p className="text-xs text-red-700 mt-1">{errors.budgetGhs}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="q-start" className="block text-xs font-semibold text-[#18232D] mb-1.5">
                      Preferred Construction Start Date
                    </label>
                    <input
                      id="q-start"
                      type="date"
                      value={form.startDate}
                      onChange={(e) => updateField('startDate', e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#18232D]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="q-req" className="block text-xs font-semibold text-[#18232D] mb-1.5">
                    Additional Project Requirements
                  </label>
                  <textarea
                    id="q-req"
                    rows={4}
                    value={form.requirements}
                    onChange={(e) => updateField('requirements', e.target.value)}
                    placeholder="Mention fence wall, borehole, solar readiness, phased building plan, or preferred callback times..."
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#18232D]"
                  />
                </div>
              </div>
            )}

            {/* Step 4: Review Summary */}
            {step === 4 && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-display text-3xl font-bold text-[#18232D]">
                    04. Review Your Project Brief
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Confirm your project summary below. You can edit any section before previewing
                    your formatted WhatsApp enquiry.
                  </p>
                </div>

                <div className="bg-white border border-slate-200 divide-y divide-slate-200">
                  <div className="p-4 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Contact Details
                      </p>
                      <p className="text-sm font-semibold text-[#18232D] mt-1">{form.fullName}</p>
                      <p className="text-sm text-slate-600 tabular-nums">
                        {form.phone} {form.email ? `· ${form.email}` : ''}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#375A7F] hover:text-[#18232D]"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                  </div>

                  <div className="p-4 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Property &amp; Location
                      </p>
                      <p className="text-sm font-semibold text-[#18232D] mt-1">
                        {form.propertyType} · {form.location}
                      </p>
                      <p className="text-sm text-slate-600">
                        {form.bedrooms} · {form.floors}
                        {form.estimatedSize ? ` · ${form.estimatedSize}` : ''}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#375A7F] hover:text-[#18232D]"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                  </div>

                  <div className="p-4 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Site Readiness, Budget &amp; Notes
                      </p>
                      <p className="text-sm font-semibold text-[#18232D] mt-1">
                        Budget: {form.budgetGhs} · {form.currentStage}
                      </p>
                      <p className="text-sm text-slate-600 mt-1">
                        Land: {form.landAcquired} · Drawings: {form.drawingsAvailable}
                        {form.startDate ? ` · Start: ${form.startDate}` : ''}
                      </p>
                      {form.requirements && (
                        <p className="text-xs text-slate-500 mt-2">{form.requirements}</p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#375A7F] hover:text-[#18232D]"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                  </div>
                </div>

                <div className="p-4 bg-white border border-slate-200 flex items-start gap-3 text-xs sm:text-sm text-slate-600">
                  <Info className="w-5 h-5 text-[#375A7F] shrink-0 mt-0.5" aria-hidden="true" />
                  <p>
                    During demonstration mode, clicking &ldquo;Preview Enquiry Message&rdquo;
                    displays your formatted enquiry without automatically sending data or claiming
                    message delivery. No personal data is stored on a server.
                  </p>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div>
                {step > 1 && (
                  <button
                    type="button"
                    onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3 | 4)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-300 text-sm font-semibold text-[#18232D] hover:border-[#18232D] transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Previous Step</span>
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={COMPANY_CONFIG.telephoneHref}
                  className="inline-flex items-center gap-2 px-4 py-2.5 border border-slate-300 bg-white text-sm font-semibold text-[#18232D] hover:border-[#18232D] transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#E87524]" aria-hidden="true" />
                  <span>Call {COMPANY_CONFIG.telephoneDisplay}</span>
                </a>

                {step < 4 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#E87524] hover:bg-[#d46418] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <span>Continue</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setPreviewOpen(true)}
                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#E87524] hover:bg-[#d46418] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <MessageSquare className="w-4 h-4" aria-hidden="true" />
                    <span>Preview Enquiry Message</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <WhatsAppPreviewModal
        isOpen={previewOpen}
        onClose={() => setPreviewOpen(false)}
        title="Quotation Enquiry Preview"
        message={buildStructuredMessage()}
      />
    </div>
  );
}
