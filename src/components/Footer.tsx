import { ArrowUpRight, MapPin, MessageSquare, Phone } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import { AppRoute, useRouter } from '../context/RouterContext';
import { DanscoLogo } from './DanscoLogo';

const FOOTER_COL_1: { label: string; route: AppRoute }[] = [
  { label: 'Home', route: '/' },
  { label: 'About Us', route: '/about' },
  { label: 'Our Services', route: '/services' },
  { label: 'Building Designs', route: '/designs' },
  { label: 'Projects & Gallery', route: '/projects' },
  { label: 'Construction Process', route: '/process' },
];

const FOOTER_COL_2: { label: string; route: AppRoute }[] = [
  { label: 'Diaspora Enquiries', route: '/diaspora' },
  { label: 'Construction Resources', route: '/resources' },
  { label: 'Frequently Asked Questions', route: '/faq' },
  { label: 'Contact Us', route: '/contact' },
  { label: 'Request a Quotation', route: '/quote' },
  { label: 'Privacy Policy', route: '/privacy' },
];

export function Footer() {
  const { navigate } = useRouter();
  const currentYear = new Date().getFullYear();

  const linkHandler = (e: React.MouseEvent, to: AppRoute) => {
    e.preventDefault();
    navigate(to);
  };

  return (
    <footer className="bg-[#18232D] text-slate-300 border-t border-white/10 pb-16 md:pb-0">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <DanscoLogo variant="light" />
            <p className="font-display text-lg text-white tracking-wide">
              {COMPANY_CONFIG.slogan}
            </p>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {COMPANY_CONFIG.legalName} — residential houses, luxury mansions, and office
              building construction enquiries in Ghana. Listed establishment year:{' '}
              {COMPANY_CONFIG.establishedYear} (subject to owner confirmation).
            </p>
            <div className="pt-2">
              <a
                href="/quote"
                onClick={(e) => linkHandler(e, '/quote')}
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#E87524] hover:bg-[#d46418] transition-colors whitespace-nowrap"
              >
                Request a Quotation
              </a>
            </div>
          </div>

          {/* Navigation Pages */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-6">
            <div>
              <h3 className="font-display text-base font-bold text-white tracking-wider uppercase mb-4">
                Company &amp; Build
              </h3>
              <ul className="space-y-2.5 text-sm">
                {FOOTER_COL_1.map((item) => (
                  <li key={item.route}>
                    <a
                      href={item.route}
                      onClick={(e) => linkHandler(e, item.route)}
                      className="text-slate-300 hover:text-[#E87524] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-base font-bold text-white tracking-wider uppercase mb-4">
                Planning &amp; Support
              </h3>
              <ul className="space-y-2.5 text-sm">
                {FOOTER_COL_2.map((item) => (
                  <li key={item.route}>
                    <a
                      href={item.route}
                      onClick={(e) => linkHandler(e, item.route)}
                      className="text-slate-300 hover:text-[#E87524] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact & Areas */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-display text-base font-bold text-white tracking-wider uppercase mb-4">
              Contact &amp; Location
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E87524] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{COMPANY_CONFIG.location}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#E87524] shrink-0" aria-hidden="true" />
                <a
                  href={COMPANY_CONFIG.telephoneHref}
                  className="hover:text-white transition-colors tabular-nums"
                >
                  Telephone: {COMPANY_CONFIG.telephoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4 text-[#E87524] shrink-0" aria-hidden="true" />
                <a
                  href={COMPANY_CONFIG.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors tabular-nums"
                >
                  WhatsApp: {COMPANY_CONFIG.whatsappDisplay}
                </a>
              </li>
            </ul>
            <p className="text-xs text-slate-400 pt-2 leading-relaxed">
              Reported profile activity areas: Accra, Winneba, Agona Swedru (Greater Accra &amp;
              Central Regions).
            </p>
          </div>
        </div>

        {/* Bottom Copyright & NexaFlow Credit */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {currentYear} {COMPANY_CONFIG.legalName}. Client Website Demonstration.
          </p>
          <p>
            Designed and Developed by{' '}
            <a
              href={COMPANY_CONFIG.developerCredit.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-[#E87524] font-medium inline-flex items-center gap-1 transition-colors"
            >
              <span>{COMPANY_CONFIG.developerCredit.name}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
