import { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, Info, MessageSquare, X } from 'lucide-react';
import { COMPANY_CONFIG, buildWhatsAppUrl } from '../config/company';

interface WhatsAppPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message: string;
}

export function WhatsAppPreviewModal({
  isOpen,
  onClose,
  title,
  message,
}: WhatsAppPreviewModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const whatsappUrl = buildWhatsAppUrl(message);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#18232D]/80 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-preview-heading"
    >
      <div className="w-full max-w-xl bg-white border border-slate-200 shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 bg-[#18232D] text-white">
          <div className="flex items-center gap-2.5">
            <MessageSquare className="w-5 h-5 text-[#E87524]" aria-hidden="true" />
            <h2 id="enquiry-preview-heading" className="font-display text-xl font-bold tracking-wide">
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="p-2 text-slate-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="flex items-start gap-3 p-3.5 bg-[#F4F5F7] border border-slate-200 text-sm text-[#18232D]">
            <Info className="w-5 h-5 text-[#375A7F] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold">Demonstration Mode Active</p>
              <p className="text-slate-600 mt-0.5 leading-relaxed">
                This website preview does not automatically transmit enquiries or store your
                personal details. Review your formatted message below before copying or choosing to
                test the WhatsApp link ({COMPANY_CONFIG.whatsappDisplay}).
              </p>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Formatted WhatsApp Enquiry Preview
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#375A7F] hover:text-[#18232D] transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                    <span className="text-emerald-700">Copied to clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Message</span>
                  </>
                )}
              </button>
            </div>
            <pre className="w-full max-h-64 overflow-y-auto whitespace-pre-wrap break-words bg-[#F4F5F7] border border-slate-200 p-4 text-xs sm:text-sm font-sans text-[#18232D] leading-relaxed">
              {message}
            </pre>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-medium text-slate-700 border border-slate-300 hover:bg-slate-50 transition-colors"
            >
              Edit Details
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#E87524] hover:bg-[#d46418] transition-colors whitespace-nowrap"
            >
              <span>Open in WhatsApp</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
