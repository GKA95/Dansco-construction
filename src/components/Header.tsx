import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import { AppRoute, useRouter } from '../context/RouterContext';
import { DanscoLogo } from './DanscoLogo';

const MORE_LINKS: { label: string; route: AppRoute }[] = [
  { label: 'About Us', route: '/about' },
  { label: 'Construction Process', route: '/process' },
  { label: 'Construction Resources', route: '/resources' },
  { label: 'Frequently Asked Questions', route: '/faq' },
  { label: 'Contact Us', route: '/contact' },
  { label: 'Privacy Policy', route: '/privacy' },
];

const ALL_MOBILE_LINKS: { label: string; route: AppRoute }[] = [
  { label: 'Home', route: '/' },
  { label: 'About Us', route: '/about' },
  { label: 'Our Services', route: '/services' },
  { label: 'Building Designs', route: '/designs' },
  { label: 'Projects & Gallery', route: '/projects' },
  { label: 'Construction Process', route: '/process' },
  { label: 'Diaspora Enquiries', route: '/diaspora' },
  { label: 'Construction Resources', route: '/resources' },
  { label: 'Frequently Asked Questions', route: '/faq' },
  { label: 'Contact Us', route: '/contact' },
  { label: 'Request a Quotation', route: '/quote' },
  { label: 'Privacy Policy', route: '/privacy' },
];

export function Header() {
  const { route, navigate } = useRouter();
  const [companyOpen, setCompanyOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCompanyOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCompanyOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const handleNav = (to: AppRoute) => {
    setCompanyOpen(false);
    setMobileOpen(false);
    navigate(to);
  };

  const navLinkClass = (active: boolean) =>
    `text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
      active
        ? 'text-[#18232D] border-[#E87524]'
        : 'text-slate-600 border-transparent hover:text-[#18232D] hover:border-slate-300'
    }`;

  const isCompanyRouteActive = MORE_LINKS.some((item) => item.route === route);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-14 md:h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('/');
          }}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E87524]"
          aria-label="Dansco Building Construction Company Ltd Home"
        >
          <DanscoLogo variant="dark" />
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-7"
        >
          <a
            href="/services"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/services');
            }}
            className={navLinkClass(route === '/services')}
          >
            Services
          </a>
          <a
            href="/designs"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/designs');
            }}
            className={navLinkClass(route === '/designs')}
          >
            Designs
          </a>
          <a
            href="/projects"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/projects');
            }}
            className={navLinkClass(route === '/projects')}
          >
            Projects
          </a>
          <a
            href="/diaspora"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/diaspora');
            }}
            className={navLinkClass(route === '/diaspora')}
          >
            Diaspora
          </a>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setCompanyOpen((prev) => !prev)}
              aria-expanded={companyOpen}
              aria-haspopup="true"
              className={`inline-flex items-center gap-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
                isCompanyRouteActive || companyOpen
                  ? 'text-[#18232D] border-[#E87524]'
                  : 'text-slate-600 border-transparent hover:text-[#18232D]'
              }`}
            >
              <span>Company</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${companyOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            {companyOpen && (
              <div className="absolute left-0 top-full mt-2 w-60 bg-white border border-slate-200 shadow-lg py-2 z-50">
                {MORE_LINKS.map((item) => (
                  <a
                    key={item.route}
                    href={item.route}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(item.route);
                    }}
                    className={`block px-4 py-2.5 text-sm transition-colors ${
                      route === item.route
                        ? 'bg-[#F4F5F7] text-[#E87524] font-semibold'
                        : 'text-slate-700 hover:bg-[#F4F5F7] hover:text-[#18232D]'
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Zone 3: 1 primary action on desktop, menu toggle on mobile */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/quote"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/quote');
            }}
            className="hidden lg:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#E87524] hover:bg-[#d46418] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18232D]"
          >
            Request Quote
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#18232D] border border-slate-200 hover:bg-[#F4F5F7] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-x-0 top-14 bottom-12 bg-white z-40 overflow-y-auto border-t border-slate-200 px-4 py-5">
          <nav aria-label="Mobile navigation" className="grid grid-cols-1 divide-y divide-slate-100">
            {ALL_MOBILE_LINKS.map((item) => (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.route);
                }}
                className={`py-3.5 text-base font-medium flex items-center justify-between ${
                  route === item.route ? 'text-[#E87524] font-semibold' : 'text-[#18232D]'
                }`}
              >
                <span>{item.label}</span>
                {route === item.route && <span className="text-xs text-[#E87524]">Active</span>}
              </a>
            ))}
          </nav>

          <div className="mt-6 pt-5 border-t border-slate-200 space-y-3">
            <a
              href={COMPANY_CONFIG.telephoneHref}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 border border-[#18232D] text-[#18232D] font-semibold text-sm"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call {COMPANY_CONFIG.telephoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
