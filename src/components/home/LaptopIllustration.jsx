/** Decorative laptop with floating price tags for the landing-page hero. Pure SVG/CSS, no image assets. */
export default function LaptopIllustration() {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="hero-glow" />
      <svg className="laptop-svg" viewBox="0 0 480 320">
        <defs>
          <linearGradient id="lx-lid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2b2f3a" />
            <stop offset="1" stopColor="#14161c" />
          </linearGradient>
          <linearGradient id="lx-screen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#4f7cff" />
            <stop offset="0.55" stopColor="#7b5cff" />
            <stop offset="1" stopColor="#ff7ac6" />
          </linearGradient>
          <linearGradient id="lx-base" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e9ebf1" />
            <stop offset="1" stopColor="#b9bdc9" />
          </linearGradient>
        </defs>

        {/* lid + screen */}
        <rect x="70" y="20" width="340" height="226" rx="14" fill="url(#lx-lid)" />
        <rect x="84" y="34" width="312" height="196" rx="6" fill="url(#lx-screen)" />
        <circle cx="240" cy="27" r="2.5" fill="#555b6b" />

        {/* on-screen "price compare" UI */}
        <rect x="104" y="52" width="140" height="12" rx="6" fill="#fff" opacity="0.9" />
        <rect x="104" y="72" width="90" height="8" rx="4" fill="#fff" opacity="0.5" />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(104 ${96 + i * 40})`}>
            <rect width="272" height="30" rx="8" fill="#fff" opacity={i === 0 ? 0.95 : 0.35} />
            <rect x="10" y="10" width="70" height="10" rx="5" fill={i === 0 ? '#2557d6' : '#fff'} opacity={i === 0 ? 1 : 0.7} />
            <rect x="200" y="9" width="60" height="12" rx="6" fill={i === 0 ? '#1a7f37' : '#fff'} opacity={i === 0 ? 1 : 0.7} />
          </g>
        ))}

        {/* base */}
        <path d="M30 252 H450 L436 274 Q432 280 424 280 H56 Q48 280 44 274 Z" fill="url(#lx-base)" />
        <rect x="205" y="252" width="70" height="7" rx="3.5" fill="#9ea3b0" />
        <ellipse cx="240" cy="296" rx="200" ry="10" fill="#0b1640" opacity="0.18" />
      </svg>

      <div className="price-tag tag-a">
        <span className="tag-label">Lowest price</span>
        <strong>$1,149</strong>
        <span className="tag-save">Save $230</span>
      </div>
      <div className="price-tag tag-b">
        <span className="tag-dot" /> 4 stores compared
      </div>
    </div>
  );
}
