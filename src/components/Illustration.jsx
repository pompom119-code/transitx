export default function Illustration({ type, className = "" }) {
  const common = "absolute inset-0";
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {type === "door" && (
        <svg className={common} viewBox="0 0 180 130" fill="none">
          <path d="M64 112V36c0-17 12-28 29-28h18v104H64Z" fill="white" fillOpacity=".78" />
          <path d="M92 112V8h19c17 0 29 11 29 28v76H92Z" fill="#3D8BFF" fillOpacity=".56" />
          <path d="M42 112h96" stroke="white" strokeWidth="8" strokeLinecap="round" />
          <circle cx="116" cy="65" r="4" fill="white" />
        </svg>
      )}
      {type === "food" && (
        <svg className={common} viewBox="0 0 180 130" fill="none">
          <ellipse cx="82" cy="82" rx="54" ry="26" fill="#F8FAFF" />
          <path d="M34 78h96c-4 25-23 39-48 39S38 103 34 78Z" fill="#E9EEF8" />
          <circle cx="61" cy="69" r="15" fill="#FF7A4F" />
          <circle cx="85" cy="64" r="14" fill="#7AC46B" />
          <circle cx="108" cy="70" r="16" fill="#FFF1CA" />
          <path d="M128 44c22 8 29 28 20 48" stroke="#292B38" strokeWidth="8" strokeLinecap="round" />
          <path d="M142 45c18 12 21 28 12 48" stroke="#FFC949" strokeWidth="8" strokeLinecap="round" />
        </svg>
      )}
      {type === "ball" && (
        <svg className={common} viewBox="0 0 180 130" fill="none">
          <circle cx="113" cy="77" r="37" fill="#F59430" />
          <path d="M82 66c21 3 43 20 56 43M139 48c-14 18-33 28-59 31M113 40c-4 24-3 47 7 73" stroke="#9D5318" strokeWidth="5" strokeLinecap="round" />
          <path d="M56 25c32 15 39 36 19 63C43 73 36 52 56 25Z" fill="white" fillOpacity=".9" />
          <path d="M50 36c15 5 28 17 34 34" stroke="#DDE4F7" strokeWidth="5" strokeLinecap="round" />
        </svg>
      )}
      {type === "pin" && (
        <svg className={common} viewBox="0 0 180 130" fill="none">
          <path d="M28 82 73 58l48 20 31-16v40l-37 18-48-19-39 17V82Z" fill="#D9F1D2" />
          <path d="M73 58v43M121 78v42" stroke="#96C7E6" strokeWidth="6" />
          <path d="M93 13c23 0 40 17 40 39 0 31-40 65-40 65S53 83 53 52c0-22 17-39 40-39Z" fill="#F66B75" />
          <circle cx="93" cy="52" r="14" fill="#FFD7D9" />
        </svg>
      )}
      {type === "movie" && (
        <svg className={common} viewBox="0 0 180 130" fill="none">
          <path d="M68 42h83v62H68z" fill="#202534" />
          <path d="m68 42 83-21 7 25-83 21-7-25Z" fill="#2A3040" />
          <path d="M82 38 95 55M111 31l13 17M140 24l13 17" stroke="white" strokeWidth="6" />
          <path d="M30 63c0-17 13-30 30-30s30 13 30 30v45H30V63Z" fill="#FF6A62" />
          <circle cx="60" cy="57" r="13" fill="white" />
        </svg>
      )}
      {type === "trophy" && (
        <svg className={common} viewBox="0 0 180 130" fill="none">
          <path d="M66 30h48v31c0 21-11 36-24 36S66 82 66 61V30Z" fill="#F7C64A" />
          <path d="M66 38H42c0 25 12 39 31 42M114 38h24c0 25-12 39-31 42" stroke="#F1B72E" strokeWidth="10" strokeLinecap="round" />
          <path d="M90 97v18M64 116h52" stroke="#D8971A" strokeWidth="10" strokeLinecap="round" />
          <path d="m90 47 6 12 13 2-9 9 2 13-12-6-12 6 2-13-9-9 13-2 6-12Z" fill="#FFF3A7" />
        </svg>
      )}
    </div>
  );
}
