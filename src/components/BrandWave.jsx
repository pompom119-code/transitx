export default function BrandWave({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 112 56" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="cityLine" x1="8" y1="30" x2="104" y2="30" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F4F0E8" stopOpacity=".62" />
          <stop offset=".46" stopColor="#9CCBFF" stopOpacity=".86" />
          <stop offset="1" stopColor="#7FA8FF" stopOpacity=".56" />
        </linearGradient>
        <linearGradient id="cityLineSoft" x1="18" y1="38" x2="94" y2="38" gradientUnits="userSpaceOnUse">
          <stop stopColor="#9CCBFF" stopOpacity=".2" />
          <stop offset=".55" stopColor="#F4F0E8" stopOpacity=".52" />
          <stop offset="1" stopColor="#9CCBFF" stopOpacity=".18" />
        </linearGradient>
      </defs>
      <path
        className="brand-line-flow"
        d="M10 31C22 17 34 17 47 30.5C60.5 44.5 75 43.5 101 18"
        stroke="url(#cityLine)"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path
        d="M19 39C31 31 41 31.5 53 40C66 49 80 45.5 94 33"
        stroke="url(#cityLineSoft)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="25" cy="24" r="2.4" fill="#F4F0E8" fillOpacity=".78" />
      <circle cx="87" cy="30" r="2.2" fill="#9CCBFF" fillOpacity=".72" />
    </svg>
  );
}
