import { useEffect, useState } from 'react';
import { ArrowUp, FileText, MessageSquare, Phone } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import { useRouter } from '../context/RouterContext';

export function MobileBottomBar() {
  const { navigate } = useRouter();

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 h-12 bg-[#18232D] border-t border-white/15 grid grid-cols-3 divide-x divide-white/15">
      <a
        href={COMPANY_CONFIG.telephoneHref}
        className="flex items-center justify-center gap-1.5 text-xs font-semibold text-white hover:bg-white/5 transition-colors whitespace-nowrap"
      >
        <Phone className="w-3.5 h-3.5 text-[#E87524]" aria-hidden="true" />
        <span>Call</span>
      </a>
      <a
        href={COMPANY_CONFIG.whatsappBaseUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-1.5 text-xs font-semibold text-white hover:bg-white/5 transition-colors whitespace-nowrap"
      >
        <MessageSquare className="w-3.5 h-3.5 text-[#E87524]" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
      <button
        type="button"
        onClick={() => navigate('/quote')}
        className="flex items-center justify-center gap-1.5 text-xs font-semibold text-white bg-[#E87524] hover:bg-[#d46418] transition-colors whitespace-nowrap"
      >
        <FileText className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Get a Quote</span>
      </button>
    </div>
  );
}

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="hidden md:flex fixed bottom-6 right-6 z-40 flex-col items-end gap-2.5">
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="w-11 h-11 flex items-center justify-center bg-white text-[#18232D] border border-slate-300 shadow-md hover:bg-[#F4F5F7] transition-colors"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
      <a
        href={COMPANY_CONFIG.whatsappBaseUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Message DANSCO on WhatsApp (${COMPANY_CONFIG.whatsappDisplay})`}
        className="inline-flex items-center gap-2 px-4 py-3 bg-[#18232D] text-white border border-white/15 shadow-lg hover:bg-[#233240] transition-colors text-sm font-semibold whitespace-nowrap"
      >
        <MessageSquare className="w-4 h-4 text-[#E87524]" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
