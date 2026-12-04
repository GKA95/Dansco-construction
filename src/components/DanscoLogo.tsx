interface DanscoLogoProps {
  variant?: 'light' | 'dark';
  showWordmark?: boolean;
  className?: string;
}

export function DanscoLogo({
  variant = 'dark',
  showWordmark = true,
  className = '',
}: DanscoLogoProps) {
  const strokeColor = variant === 'light' ? '#FFFFFF' : '#18232D';
  const textColor = variant === 'light' ? 'text-white' : 'text-[#18232D]';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="3"
          y="3"
          width="58"
          height="58"
          rx="4"
          stroke={strokeColor}
          strokeWidth="2.5"
          strokeOpacity="0.22"
        />
        <path
          d="M14 14H33C43.5 14 50 20.8 50 32C50 43.2 43.5 50 33 50H14V14Z"
          stroke={strokeColor}
          strokeWidth="5.5"
        />
        <path
          d="M23 23H32.5C38.2 23 41.5 26.6 41.5 32C41.5 37.4 38.2 41 32.5 41H23V23Z"
          fill="#E87524"
        />
        <rect x="11" y="53" width="42" height="3.5" fill="#E87524" />
      </svg>
      {showWordmark && (
        <span
          className={`font-display text-2xl font-extrabold tracking-tight leading-none ${textColor}`}
        >
          DANSCO
        </span>
      )}
    </span>
  );
}
