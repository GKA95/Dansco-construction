import { useState } from 'react';
import { Globe, Info, MessageSquare } from 'lucide-react';
import { isValidPhoneNumber } from '../config/company';
import { PageHeader } from '../components/PageHeader';
import { WhatsAppPreviewModal } from '../components/WhatsAppPreviewModal';

const DIASPORA_PILLARS = [
  {
    number: '01',
    title: 'Project Planning',
    text: 'Clarify plot documentation, building footprint, and phased scope before mobilizing materials or labour.',
  },
  {
    number: '02',
    title: 'Clear Communication',
    text: 'Establish structured WhatsApp and telephone check-in channels across time zones with one clear point of contact.',
  },
  {
    number: '03',
    title: 'Construction Budgeting',
    text: 'Plan realistic Ghana cedi budgets broken into substructure, frame, roofing, and finishing stages with a contingency buffer.',
  },
  {
    number: '04',
    title: 'Agreed Construction Milestones',
    text: 'Organize project execution around measurable physical milestones rather than open-ended timelines.',
  },
  {
    number: '05',
    title: 'Project Documentation',
    text: 'Keep written scope notes, architectural drawings, and stage summaries organized for reference throughout the build.',
  },
  {
    number: '06',
    title: 'Progress Updates',
    text: 'Request regular photographic and video site walkthroughs showing steelwork, concrete casting, and masonry progress.',
  },
  {
    number: '07',
    title: 'Independent Site Inspections',
    text: 'Where appropriate, combine contractor updates with independent third-party engineer or surveyor inspections at key stages.',
  },
];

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

export function DiasporaPage() {
  const [fullName, setFullName] = useState('');
  const [country, setCountry] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [propertyType, setPropertyType] = useState('Residential house');
  const [budget, setBudget] = useState('');
  const [startDate, setStartDate] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [previewMessage, setPreviewMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!fullName.trim()) nextErrors.fullName = 'Please enter your full name.';
    if (!country.trim()) nextErrors.country = 'Please enter your country of residence.';
    if (!isValidPhoneNumber(phone)) {
      nextErrors.phone = 'Enter a valid international telephone or WhatsApp number (e.g. +44 7...).';
    }
    if (!location.trim()) nextErrors.location = 'Please specify the intended project location in Ghana.';
    if (!description.trim()) nextErrors.description = 'Please add a short description of your project.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const formatted = [
      'DANSCO — DIASPORA BUILDING ENQUIRY',
      '-----------------------------------',
      `Full Name: ${fullName.trim()}`,
      `Country of Residence: ${country.trim()}`,
      `International Tel / WhatsApp: ${phone.trim()}`,
      `Intended Location in Ghana: ${location.trim()}`,
      `Property Type: ${propertyType}`,
      `Estimated Budget: ${budget.trim() || 'To be discussed'}`,
      `Preferred Start Date: ${startDate || 'Flexible / To be discussed'}`,
      '',
      'Project Description:',
      description.trim(),
    ].join('\n');

    setPreviewMessage(formatted);
  };

  return (
    <div>
      <PageHeader
        kicker="Ghanaians Abroad · Proposed Enquiry Channel"
        title="Living Abroad? Let Your Building Plans Start in Ghana."
        subtitle="Structured planning guidance and an international enquiry channel for diaspora property owners looking to build in Ghana."
        currentLabel="Diaspora Enquiries"
      />

      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Guidance Pillars */}
          <div className="lg:col-span-6 space-y-6">
            <div className="p-4 bg-[#F4F5F7] border border-slate-200 flex items-start gap-3 text-sm text-slate-700">
              <Info className="w-5 h-5 text-[#375A7F] shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                <span className="font-semibold text-[#18232D]">Proposed Enquiry Channel:</span>{' '}
                This page serves as an organized enquiry route for diaspora clients wishing to
                discuss building projects with DANSCO. It does not claim a pre-packaged remote
                management guarantee without direct agreement.
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E87524]">
                Key Considerations When Building From Abroad
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#18232D] mt-1">
                Seven Essentials for Successful Diaspora Projects
              </h2>
            </div>

            <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
              {DIASPORA_PILLARS.map((pillar) => (
                <div key={pillar.number} className="py-4 flex items-start gap-4">
                  <span className="text-xs font-semibold text-[#E87524] tabular-nums mt-1">
                    {pillar.number}.
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#18232D]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1 leading-relaxed">{pillar.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Diaspora Enquiry Form */}
          <div className="lg:col-span-6">
            <div className="bg-[#F4F5F7] border border-slate-200 p-6 sm:p-8">
              <div className="flex items-center gap-2.5 mb-2">
                <Globe className="w-5 h-5 text-[#E87524]" aria-hidden="true" />
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#18232D]">
                  Diaspora Project Enquiry Form
                </h2>
              </div>
              <p className="text-sm text-slate-600 mb-6">
                Outline your location abroad and your intended project in Ghana to generate a
                structured WhatsApp enquiry.
              </p>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label htmlFor="d-name" className="block text-xs font-semibold text-[#18232D] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="d-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Kwame Boateng"
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#18232D]"
                  />
                  {errors.fullName && <p className="text-xs text-red-700 mt-1">{errors.fullName}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="d-country" className="block text-xs font-semibold text-[#18232D] mb-1.5">
                      Country of Residence *
                    </label>
                    <input
                      id="d-country"
                      type="text"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      placeholder="e.g. United Kingdom, USA, Germany"
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#18232D]"
                    />
                    {errors.country && <p className="text-xs text-red-700 mt-1">{errors.country}</p>}
                  </div>
                  <div>
                    <label htmlFor="d-phone" className="block text-xs font-semibold text-[#18232D] mb-1.5">
                      International Tel / WhatsApp *
                    </label>
                    <input
                      id="d-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +44 7700 900123"
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-300 text-sm tabular-nums focus:outline-none focus:border-[#18232D]"
                    />
                    {errors.phone && <p className="text-xs text-red-700 mt-1">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="d-location" className="block text-xs font-semibold text-[#18232D] mb-1.5">
                      Intended Project Location in Ghana *
                    </label>
                    <input
                      id="d-location"
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. Adenta, East Legon, Winneba"
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#18232D]"
                    />
                    {errors.location && <p className="text-xs text-red-700 mt-1">{errors.location}</p>}
                  </div>
                  <div>
                    <label htmlFor="d-type" className="block text-xs font-semibold text-[#18232D] mb-1.5">
                      Property Type
                    </label>
                    <select
                      id="d-type"
                      value={propertyType}
                      onChange={(e) => setPropertyType(e.target.value)}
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="d-budget" className="block text-xs font-semibold text-[#18232D] mb-1.5">
                      Estimated Budget (GHS or Currency)
                    </label>
                    <input
                      id="d-budget"
                      type="text"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      placeholder="e.g. GHS 650,000 (Phased)"
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#18232D]"
                    />
                  </div>
                  <div>
                    <label htmlFor="d-date" className="block text-xs font-semibold text-[#18232D] mb-1.5">
                      Preferred Start Date
                    </label>
                    <input
                      id="d-date"
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#18232D]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="d-desc" className="block text-xs font-semibold text-[#18232D] mb-1.5">
                    Project Description *
                  </label>
                  <textarea
                    id="d-desc"
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe plot readiness, whether architectural drawings exist, bedrooms/floors, and how you prefer to communicate."
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#18232D]"
                  />
                  {errors.description && (
                    <p className="text-xs text-red-700 mt-1">{errors.description}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#E87524] hover:bg-[#d46418] text-white text-sm font-semibold transition-colors"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>Generate Diaspora WhatsApp Enquiry</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <WhatsAppPreviewModal
        isOpen={previewMessage !== null}
        onClose={() => setPreviewMessage(null)}
        title="Diaspora Enquiry Preview"
        message={previewMessage || ''}
      />
    </div>
  );
}
