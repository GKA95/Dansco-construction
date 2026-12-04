import { BuildingDesignItem } from '../data/siteContent';
import { SafeImage } from './SafeImage';

interface DesignVisualProps {
  design: BuildingDesignItem;
  className?: string;
}

export function DesignVisual({ design, className = 'w-full h-full' }: DesignVisualProps) {
  if (design.visualType === 'photo' && design.image) {
    return (
      <SafeImage
        src={design.image}
        alt={design.alt}
        fallbackTitle={design.title}
        className={`${className} object-cover ${design.imageFocus || 'object-center'}`}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={design.alt}
      className={`${className} bg-[#18232D] blueprint-grid flex items-center justify-center p-5 relative overflow-hidden`}
    >
      {design.schematicVariant === 'four-bed' && (
        <svg viewBox="0 0 360 220" className="w-full h-full max-h-56" fill="none">
          <rect x="28" y="24" width="304" height="172" stroke="#E2E8F0" strokeWidth="2.5" />
          <line x1="130" y1="24" x2="130" y2="196" stroke="#94A3B8" strokeWidth="1.5" />
          <line x1="230" y1="24" x2="230" y2="196" stroke="#94A3B8" strokeWidth="1.5" />
          <line x1="28" y1="110" x2="130" y2="110" stroke="#94A3B8" strokeWidth="1.5" />
          <line x1="230" y1="110" x2="332" y2="110" stroke="#94A3B8" strokeWidth="1.5" />
          <rect x="130" y="138" width="100" height="58" stroke="#E87524" strokeWidth="2" fill="#E87524" fillOpacity="0.08" />
          <text x="180" y="76" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontFamily="Inter, sans-serif">LIVING HALL</text>
          <text x="79" y="70" textAnchor="middle" fill="#CBD5E1" fontSize="9" fontFamily="Inter, sans-serif">MASTER SUITE</text>
          <text x="79" y="156" textAnchor="middle" fill="#CBD5E1" fontSize="9" fontFamily="Inter, sans-serif">BEDROOM 02</text>
          <text x="281" y="70" textAnchor="middle" fill="#CBD5E1" fontSize="9" fontFamily="Inter, sans-serif">BEDROOM 03</text>
          <text x="281" y="156" textAnchor="middle" fill="#CBD5E1" fontSize="9" fontFamily="Inter, sans-serif">BEDROOM 04</text>
          <text x="180" y="170" textAnchor="middle" fill="#E87524" fontSize="9" fontFamily="Inter, sans-serif">COVERED VERANDA</text>
        </svg>
      )}

      {design.schematicVariant === 'apartment' && (
        <svg viewBox="0 0 360 220" className="w-full h-full max-h-56" fill="none">
          <rect x="44" y="34" width="272" height="156" stroke="#E2E8F0" strokeWidth="2.5" />
          <line x1="44" y1="86" x2="316" y2="86" stroke="#64748B" strokeWidth="1.5" />
          <line x1="44" y1="138" x2="316" y2="138" stroke="#64748B" strokeWidth="1.5" />
          <rect x="158" y="34" width="44" height="156" stroke="#E87524" strokeWidth="2" fill="#E87524" fillOpacity="0.1" />
          {[62, 106, 214, 258].map((x) => (
            <g key={x}>
              <rect x={x} y="46" width="32" height="24" stroke="#94A3B8" strokeWidth="1.5" />
              <rect x={x} y="98" width="32" height="24" stroke="#94A3B8" strokeWidth="1.5" />
              <rect x={x} y="150" width="32" height="24" stroke="#94A3B8" strokeWidth="1.5" />
            </g>
          ))}
          <text x="180" y="22" textAnchor="middle" fill="#E87524" fontSize="10" fontFamily="Inter, sans-serif">
            3-LEVEL APARTMENT ELEVATION CONCEPT
          </text>
          <text x="180" y="208" textAnchor="middle" fill="#94A3B8" fontSize="9" fontFamily="Inter, sans-serif">
            CENTRAL STAIRWELL &amp; SYMMETRIC UNIT BAYS
          </text>
        </svg>
      )}

      {design.schematicVariant === 'commercial' && (
        <svg viewBox="0 0 360 220" className="w-full h-full max-h-56" fill="none">
          <polygon points="36,52 324,52 332,36 28,36" stroke="#E87524" strokeWidth="2" fill="#E87524" fillOpacity="0.12" />
          <rect x="40" y="52" width="280" height="132" stroke="#E2E8F0" strokeWidth="2.5" />
          <line x1="40" y1="118" x2="320" y2="118" stroke="#94A3B8" strokeWidth="2" />
          {[62, 128, 194, 260].map((x) => (
            <g key={x}>
              <rect x={x} y="66" width="40" height="38" stroke="#60A5FA" strokeOpacity="0.65" strokeWidth="1.5" />
              <rect x={x} y="132" width="40" height="52" stroke="#E2E8F0" strokeWidth="1.5" />
            </g>
          ))}
          <line x1="20" y1="184" x2="340" y2="184" stroke="#E87524" strokeWidth="2" />
          <text x="180" y="205" textAnchor="middle" fill="#CBD5E1" fontSize="9.5" fontFamily="Inter, sans-serif">
            GROUND RETAIL BAYS · UPPER COMMERCIAL SUITES
          </text>
        </svg>
      )}

      {design.schematicVariant === 'interior' && (
        <svg viewBox="0 0 360 220" className="w-full h-full max-h-56" fill="none">
          <rect x="36" y="30" width="288" height="156" stroke="#E2E8F0" strokeWidth="2" />
          <rect x="52" y="42" width="256" height="18" stroke="#E87524" strokeWidth="1.5" strokeDasharray="4 4" />
          <rect x="64" y="80" width="110" height="72" stroke="#60A5FA" strokeOpacity="0.7" strokeWidth="1.5" />
          <line x1="64" y1="116" x2="174" y2="116" stroke="#60A5FA" strokeOpacity="0.5" strokeWidth="1" />
          <line x1="119" y1="80" x2="119" y2="152" stroke="#60A5FA" strokeOpacity="0.5" strokeWidth="1" />
          <rect x="206" y="128" width="90" height="58" stroke="#94A3B8" strokeWidth="1.5" />
          <text x="180" y="54" textAnchor="middle" fill="#E87524" fontSize="8.5" fontFamily="Inter, sans-serif">
            RECESSED CEILING COVE &amp; LIGHTING
          </text>
          <text x="119" y="170" textAnchor="middle" fill="#CBD5E1" fontSize="8.5" fontFamily="Inter, sans-serif">
            CROSS-VENTILATED GLAZING
          </text>
          <text x="180" y="206" textAnchor="middle" fill="#94A3B8" fontSize="9" fontFamily="Inter, sans-serif">
            INTERIOR ARCHITECTURAL SECTION CONCEPT
          </text>
        </svg>
      )}
    </div>
  );
}
