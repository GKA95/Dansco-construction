import { COMPANY_CONFIG } from '../config/company';
import { PageHeader } from '../components/PageHeader';

export function PrivacyPage() {
  return (
    <div>
      <PageHeader
        kicker="Data & Privacy"
        title="Privacy Policy"
        subtitle="How this demonstration website handles project enquiry details and browser privacy."
        currentLabel="Privacy Policy"
      />

      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8 text-slate-700 leading-relaxed">
          <div className="space-y-3">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#18232D]">
              1. Client Demonstration Notice
            </h2>
            <p>
              This website is a personalized corporate website demonstration created by{' '}
              {COMPANY_CONFIG.developerCredit.name} for {COMPANY_CONFIG.legalName}. Search engine
              indexing is disabled during demonstration mode.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#18232D]">
              2. No Backend Storage or Customer Tracking
            </h2>
            <p>
              All enquiry forms on this site—including the Contact Form, Diaspora Enquiry Form, and
              Building Project Planner—operate strictly within your browser session. We do not store
              your personal contact details, project descriptions, or phone numbers in any external
              database, analytics tracker, or customer account system.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#18232D]">
              3. WhatsApp &amp; Telephone Links
            </h2>
            <p>
              When you choose to preview and open an enquiry in WhatsApp, or click a telephone
              call link, your device launches your chosen communication application directly using
              the publicly listed numbers ({COMPANY_CONFIG.telephoneDisplay} and{' '}
              {COMPANY_CONFIG.whatsappDisplay}). Those third-party communications are governed by
              your carrier or WhatsApp&apos;s own privacy policies.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#18232D]">
              4. Information Verification
            </h2>
            <p>
              Public business directory records referenced on this demonstration site require
              confirmation from the authorized owners of {COMPANY_CONFIG.legalName} before final
              production launch.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
