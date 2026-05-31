export function PremiumIcon({ type, className = "" }) {
  return (
    <svg className={className} viewBox="0 0 180 180" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`g-${type}`} x1="20" y1="20" x2="160" y2="160" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7DD3FC" />
          <stop offset=".5" stopColor="#60A5FA" />
          <stop offset="1" stopColor="#A78BFA" />
        </linearGradient>
        <filter id={`glow-${type}`} x="-40" y="-40" width="260" height="260" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation="9" result="blur" />
          <feColorMatrix in="blur" type="matrix" values="0 0 0 0 0.25 0 0 0 0 0.55 0 0 0 0 1 0 0 0 .45 0" />
          <feBlend in="SourceGraphic" />
        </filter>
      </defs>
      <rect x="18" y="18" width="144" height="144" rx="42" fill="url(#g-${type})" fillOpacity=".16" />
      {type === "door" && (
        <g filter={`url(#glow-${type})`}>
          <path d="M58 143V51c0-18 13-31 31-31h35v123H58Z" fill="url(#g-door)" fillOpacity=".45" />
          <path d="M91 143V20h33c18 0 31 13 31 31v92H91Z" fill="#EAF6FF" fillOpacity=".76" />
          <path d="M89 30v106" stroke="#0B1B3A" strokeOpacity=".35" strokeWidth="3" />
          <path d="M115 87h9" stroke="#0B1B3A" strokeOpacity=".42" strokeWidth="5" strokeLinecap="round" />
          <path d="M42 143h112" stroke="#EAF6FF" strokeOpacity=".85" strokeWidth="8" strokeLinecap="round" />
        </g>
      )}
      {type === "food" && (
        <g filter={`url(#glow-${type})`}>
          <ellipse cx="88" cy="110" rx="54" ry="24" fill="#F8FBFF" fillOpacity=".9" />
          <path d="M38 102h100c-6 33-25 49-50 49s-44-16-50-49Z" fill="#CFE2FF" fillOpacity=".6" />
          <path d="M61 92c8-18 23-29 44-30 20 1 34 12 42 30" stroke="#F8FBFF" strokeOpacity=".84" strokeWidth="8" strokeLinecap="round" />
          <path d="M132 48c20 16 27 39 18 70M145 43c17 19 22 44 12 76" stroke="#FBBF24" strokeWidth="7" strokeLinecap="round" />
        </g>
      )}
      {type === "ball" && (
        <g filter={`url(#glow-${type})`}>
          <circle cx="103" cy="101" r="44" fill="url(#g-ball)" fillOpacity=".62" />
          <path d="M68 84c29 4 54 27 66 58M136 67c-17 22-42 34-75 36M103 57c-5 30-2 58 11 87" stroke="#EAF6FF" strokeOpacity=".75" strokeWidth="5" strokeLinecap="round" />
          <path d="M30 119c34-58 78-82 132-71" stroke="#7DD3FC" strokeOpacity=".5" strokeWidth="6" strokeLinecap="round" />
        </g>
      )}
      {type === "pin" && (
        <g filter={`url(#glow-${type})`}>
          <path d="M34 117 76 96l42 18 30-15v38l-32 18-43-19-39 19v-38Z" fill="#EAF6FF" fillOpacity=".48" />
          <path d="M93 24c26 0 45 19 45 44 0 35-45 75-45 75S48 103 48 68c0-25 19-44 45-44Z" fill="url(#g-pin)" fillOpacity=".7" />
          <circle cx="93" cy="68" r="15" fill="#F8FBFF" fillOpacity=".86" />
        </g>
      )}
      {type === "movie" && (
        <g filter={`url(#glow-${type})`}>
          <circle cx="58" cy="73" r="32" fill="url(#g-movie)" fillOpacity=".56" />
          <path d="M46 117c18-12 38-12 59 0" stroke="#EAF6FF" strokeOpacity=".7" strokeWidth="7" strokeLinecap="round" />
          <path d="M102 58h48v72h-48z" fill="#EAF6FF" fillOpacity=".22" />
          <path d="m102 58 48-20 7 18-48 20-7-18Z" fill="#EAF6FF" fillOpacity=".5" />
        </g>
      )}
      {type === "trophy" && (
        <g filter={`url(#glow-${type})`}>
          <path d="M65 43h50v36c0 26-12 45-25 45S65 105 65 79V43Z" fill="url(#g-trophy)" fillOpacity=".7" />
          <path d="M65 51H43c0 27 12 43 33 47M115 51h22c0 27-12 43-33 47" stroke="#EAF6FF" strokeOpacity=".55" strokeWidth="9" strokeLinecap="round" />
          <path d="M90 124v18M62 145h56" stroke="#EAF6FF" strokeOpacity=".65" strokeWidth="9" strokeLinecap="round" />
          <path d="m90 59 6 13 14 2-10 10 3 14-13-7-13 7 3-14-10-10 14-2 6-13Z" fill="#F8FBFF" fillOpacity=".9" />
        </g>
      )}
    </svg>
  );
}
