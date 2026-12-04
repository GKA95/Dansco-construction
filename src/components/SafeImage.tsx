import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
  fallbackTitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  eager = false,
  fallbackTitle = 'DANSCO Architecture',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#18232D] text-white/80 p-6 text-center blueprint-grid ${className}`}
      >
        <Building2 className="w-8 h-8 text-[#E87524] mb-2" aria-hidden="true" />
        <span className="font-display text-lg tracking-wide text-white">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
