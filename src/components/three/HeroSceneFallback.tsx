export function HeroSceneFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <svg
        viewBox="0 0 220 220"
        className="w-44 h-44 text-[#1D4ED8]"
        fill="none"
        aria-hidden="true"
      >
        <ellipse
          cx="110"
          cy="110"
          rx="86"
          ry="34"
          transform="rotate(-22 110 110)"
          stroke="currentColor"
          strokeOpacity="0.3"
          strokeWidth="1.5"
        />
        <ellipse
          cx="110"
          cy="110"
          rx="86"
          ry="34"
          transform="rotate(28 110 110)"
          stroke="#64748B"
          strokeOpacity="0.28"
          strokeWidth="1.25"
        />
        <polygon
          points="110,48 164,84 144,148 76,148 56,84"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1.5"
          fill="#EFF6FF"
          fillOpacity="0.6"
        />
        <polygon points="110,72 138,110 110,142 82,110" fill="currentColor" fillOpacity="0.88" />
        <circle cx="190" cy="78" r="5" fill="#1D4ED8" />
        <circle cx="32" cy="142" r="4" fill="#0B1324" />
      </svg>
    </div>
  );
}
