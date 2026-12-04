import { useState } from 'react';
import { ArrowRight, ExternalLink, MapPin, MessageSquare, Phone } from 'lucide-react';
import { COMPANY_CONFIG, isValidPhoneNumber } from '../config/company';
import { useRouter } from '../context/RouterContext';
import { PageHeader } from '../components/PageHeader';
import { WhatsAppPreviewModal } from '../components/WhatsAppPreviewModal';

export function ContactPage() {
  const { navigate } = useRouter();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [subject, setSubject] = useState('General Project Enquiry');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [previewMsg, setPreviewMsg] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = 'Please enter your name.';
    if (!isValidPhoneNumber(phone)) {
      nextErrors.phone = 'Enter a valid telephone or WhatsApp number.';
    }
    if (!message.trim()) nextErrors.message = 'Please enter your message.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const formatted = [
      'DANSCO — CONTACT ENQUIRY',
      '------------------------',
      `Name: ${name.trim()}`,
      `Telephone / WhatsApp: ${phone.trim()}`,
      `Location: ${location.trim() || 'Not specified'}`,
      `Topic: ${subject}`,
      '',
      'Message:',
      message.trim(),
    ].join('\n');

    setPreviewMsg(formatted);
  };

  return (
    <div>
      <PageHeader
        kicker="Get in Touch"
        title="Contact Dansco Building Construction Company Ltd"
        subtitle="Connect via telephone, listed WhatsApp, or prepare an enquiry message for our Madina, Adenta, Accra base."
        currentLabel="Contact Us"
      />

      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Details & Area Map */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E87524]">
                Direct Channels
              </p>
              <h2 className="font-display text-3xl font-bold text-[#18232D] mt-1">
                {COMPANY_CONFIG.legalName}
              </h2>
              <p className="text-sm text-slate-600 mt-2">
                Numbers below reflect public business directory listings and remain configurable
                until confirmed by the company owner.
              </p>
            </div>

            <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
              <div className="py-4 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#E87524] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Listed Area
                  </p>
                  <p className="text-base font-semibold text-[#18232D] mt-0.5">
                    {COMPANY_CONFIG.location}
                  </p>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#E87524] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Telephone
                  </p>
                  <a
                    href={COMPANY_CONFIG.telephoneHref}
                    className="text-base font-semibold text-[#18232D] hover:text-[#E87524] transition-colors tabular-nums mt-0.5 inline-block"
                  >
                    {COMPANY_CONFIG.telephoneDisplay}
                  </a>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3">
                <MessageSquare className="w-5 h-5 text-[#E87524] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Listed WhatsApp Number
                  </p>
                  <a
                    href={COMPANY_CONFIG.whatsappBaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base font-semibold text-[#18232D] hover:text-[#E87524] transition-colors tabular-nums mt-0.5 inline-block"
                  >
                    {COMPANY_CONFIG.whatsappDisplay}
                  </a>
                </div>
              </div>
            </div>

            {/* Area Locator Box */}
            <div className="bg-[#18232D] text-white blueprint-grid p-6 space-y-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#E87524]">
                  Area Search · Greater Accra
                </p>
                <h3 className="font-display text-2xl font-bold mt-1">
                  Madina &amp; Adenta Corridor, Accra
                </h3>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  Exact office street address is pending owner confirmation. Search the general
                  Madina–Adenta service area on Google Maps:
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={COMPANY_CONFIG.mapsAreaSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-white text-[#18232D] text-xs font-semibold hover:bg-slate-100 transition-colors"
                >
                  <span>Search Madina &amp; Adenta on Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => navigate('/quote')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#E87524] hover:bg-[#d46418] text-white text-xs font-semibold transition-colors"
                >
                  <span>Request a Quotation</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Contact Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#F4F5F7] border border-slate-200 p-6 sm:p-8">
              <h2 className="font-display text-3xl font-bold text-[#18232D]">
                Send a General Enquiry
              </h2>
              <p className="text-sm text-slate-600 mt-1 mb-6">
                For detailed building project specifications, use our multi-step Request a
                Quotation planner. For quick questions, complete this form.
              </p>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-name" className="block text-xs font-semibold text-[#18232D] mb-1.5">
                      Your Name *
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#18232D]"
                    />
                    {errors.name && <p className="text-xs text-red-700 mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="c-phone" className="block text-xs font-semibold text-[#18232D] mb-1.5">
                      Telephone or WhatsApp *
                    </label>
                    <input
                      id="c-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+233 ..."
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-300 text-sm tabular-nums focus:outline-none focus:border-[#18232D]"
                    />
                    {errors.phone && <p className="text-xs text-red-700 mt-1">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-loc" className="block text-xs font-semibold text-[#18232D] mb-1.5">
                      Project Location (Optional)
                    </label>
                    <input
                      id="c-loc"
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. Madina, Accra"
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#18232D]"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-subject" className="block text-xs font-semibold text-[#18232D] mb-1.5">
                      Enquiry Topic
                    </label>
                    <select
                      id="c-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#18232D]"
                    >
                      <option>General Project Enquiry</option>
                      <option>Residential Construction</option>
                      <option>Commercial / Office Construction</option>
                      <option>Site Inspection / Consultation</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="c-msg" className="block text-xs font-semibold text-[#18232D] mb-1.5">
                    Message *
                  </label>
                  <textarea
                    id="c-msg"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share how we can assist with your building plans..."
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#18232D]"
                  />
                  {errors.message && <p className="text-xs text-red-700 mt-1">{errors.message}</p>}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#E87524] hover:bg-[#d46418] text-white text-sm font-semibold transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" aria-hidden="true" />
                    <span>Preview Enquiry Message</span>
                  </button>
                  <a
                    href={COMPANY_CONFIG.telephoneHref}
                    className="inline-flex items-center gap-2 px-5 py-3 bg-white border border-slate-300 text-sm font-semibold text-[#18232D] hover:border-[#18232D] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#E87524]" aria-hidden="true" />
                    <span>Call {COMPANY_CONFIG.telephoneDisplay}</span>
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <WhatsAppPreviewModal
        isOpen={previewMsg !== null}
        onClose={() => setPreviewMsg(null)}
        title="Contact Enquiry Preview"
        message={previewMsg || ''}
      />
    </div>
  );
}
