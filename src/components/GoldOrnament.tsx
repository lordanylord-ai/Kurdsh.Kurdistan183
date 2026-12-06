import React from 'react';

interface RingsProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const AnimatedWeddingRings: React.FC<RingsProps> = ({
  className = '',
  size = 'lg',
}) => {
  const dimensions =
    size === 'sm'
      ? 'w-20 h-14'
      : size === 'md'
        ? 'w-32 h-20'
        : 'w-44 h-28 sm:w-52 sm:h-32';

  return (
    <div
      className={`relative inline-flex items-center justify-center animate-float-slow ${dimensions} ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 220 130"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_10px_22px_rgba(212,175,55,0.32)]"
      >
        <defs>
          <linearGradient id="goldBandA" x1="20" y1="20" x2="140" y2="115" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9B711F" />
            <stop offset="28%" stopColor="#F3E5AB" />
            <stop offset="52%" stopColor="#FFF7DA" />
            <stop offset="76%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#855E16" />
          </linearGradient>
          <linearGradient id="goldBandB" x1="80" y1="20" x2="200" y2="115" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8A6318" />
            <stop offset="32%" stopColor="#D4AF37" />
            <stop offset="55%" stopColor="#FFF4CC" />
            <stop offset="80%" stopColor="#C89D3C" />
            <stop offset="100%" stopColor="#7C5613" />
          </linearGradient>
          <linearGradient id="diamondFacet" x1="145" y1="6" x2="165" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="50%" stopColor="#FFF7DC" />
            <stop offset="100%" stopColor="#D8C28B" />
          </linearGradient>
        </defs>

        {/* Left Wedding Band */}
        <circle
          cx="82"
          cy="70"
          r="40"
          stroke="url(#goldBandA)"
          strokeWidth="10"
        />
        <circle
          cx="82"
          cy="70"
          r="35.5"
          stroke="#FFF5D6"
          strokeOpacity="0.45"
          strokeWidth="1"
        />

        {/* Right Wedding Band (Interlocking) */}
        <circle
          cx="138"
          cy="70"
          r="40"
          stroke="url(#goldBandB)"
          strokeWidth="10"
        />
        <circle
          cx="138"
          cy="70"
          r="35.5"
          stroke="#FFF5D6"
          strokeOpacity="0.45"
          strokeWidth="1"
        />

        {/* Interlock overlap arc from left ring over top crossing */}
        <path
          d="M 105 37.5 A 40 40 0 0 1 119 54"
          stroke="url(#goldBandA)"
          strokeWidth="10"
          strokeLinecap="round"
        />

        {/* Solitaire Crown & Diamond on Right Ring */}
        <g className="animate-ring-shimmer" style={{ transformOrigin: '154px 22px' }}>
          <path
            d="M144 30 L150 22 H158 L164 30"
            stroke="url(#goldBandB)"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <polygon
            points="154,8 164,18 154,27 144,18"
            fill="url(#diamondFacet)"
            stroke="#E7CE86"
            strokeWidth="1.2"
          />
          <line x1="144" y1="18" x2="164" y2="18" stroke="#D4AF37" strokeOpacity="0.55" strokeWidth="0.9" />
          <line x1="154" y1="8" x2="154" y2="27" stroke="#D4AF37" strokeOpacity="0.4" strokeWidth="0.9" />
          {/* Subtle light glint */}
          <path
            d="M154 2 V7 M154 29 V33 M138 18 H142 M166 18 H170"
            stroke="#FFF4CC"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeOpacity="0.7"
          />
        </g>
      </svg>
    </div>
  );
};

interface CornerOrnamentProps {
  position: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
  tone?: 'dark' | 'light';
}

export const FloralCornerOrnament: React.FC<CornerOrnamentProps> = ({
  position,
  tone = 'dark',
}) => {
  const strokeColor = tone === 'dark' ? '#D4AF37' : '#B88A36';
  const opacityClass = tone === 'dark' ? 'opacity-55' : 'opacity-45';

  const transformMap = {
    'top-right': 'top-4 right-4 sm:top-7 sm:right-7 rotate-0',
    'top-left': 'top-4 left-4 sm:top-7 sm:left-7 -scale-x-100',
    'bottom-right': 'bottom-4 right-4 sm:bottom-7 sm:right-7 -scale-y-100',
    'bottom-left': 'bottom-4 left-4 sm:bottom-7 sm:left-7 -scale-x-100 -scale-y-100',
  };

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none absolute w-20 h-20 sm:w-28 sm:h-28 ${opacityClass} ${transformMap[position]}`}
    >
      <path
        d="M112 8 H28 C16 8 8 16 8 28 V112"
        stroke={strokeColor}
        strokeWidth="1.2"
      />
      <path
        d="M104 16 H34 C24 16 16 24 16 34 V104"
        stroke={strokeColor}
        strokeWidth="0.7"
        strokeDasharray="3 4"
      />
      {/* Delicate floral botanical sprig */}
      <path
        d="M22 22 C36 24 44 34 48 48 C34 44 24 36 22 22 Z"
        stroke={strokeColor}
        strokeWidth="1.1"
        fill={strokeColor}
        fillOpacity="0.1"
      />
      <path
        d="M42 18 C52 22 58 26 68 20 C60 12 50 12 42 18 Z"
        stroke={strokeColor}
        strokeWidth="1"
      />
      <path
        d="M18 42 C22 52 26 58 20 68 C12 60 12 50 18 42 Z"
        stroke={strokeColor}
        strokeWidth="1"
      />
      <circle cx="22" cy="22" r="2.4" fill={strokeColor} />
    </svg>
  );
};

export const FloralDivider: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <div
    className={`flex items-center justify-center gap-4 w-full max-w-md mx-auto ${className}`}
    aria-hidden="true"
  >
    <div className="h-px flex-1 bg-gradient-to-l from-[#B88A36]/60 to-transparent" />
    <svg
      viewBox="0 0 64 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-14 h-6 text-[#B88A36] shrink-0"
    >
      <path
        d="M32 4 C35 9 35 15 32 20 C29 15 29 9 32 4 Z"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="currentColor"
        fillOpacity="0.14"
      />
      <path
        d="M18 12 C23 8 27 9 30 12 C27 15 23 16 18 12 Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M46 12 C41 8 37 9 34 12 C37 15 41 16 46 12 Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <circle cx="10" cy="12" r="1.5" fill="currentColor" fillOpacity="0.7" />
      <circle cx="54" cy="12" r="1.5" fill="currentColor" fillOpacity="0.7" />
    </svg>
    <div className="h-px flex-1 bg-gradient-to-r from-[#B88A36]/60 to-transparent" />
  </div>
);
