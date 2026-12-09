/* Visuel de l'accueil : la bouteille blue energy de 12,5 kg sur fond marine, avec le slogan. */
export function HeroArt() {
  return (
    <div className="bottle-panel">
      <svg className="bottle" viewBox="0 0 300 430" role="img" aria-label="Bouteille de gaz blue energy de 12,5 kg">
        <defs>
          <linearGradient id="b-body" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#2f6be0" />
            <stop offset=".3" stopColor="#1f55c8" />
            <stop offset=".72" stopColor="#123a9c" />
            <stop offset="1" stopColor="#0a2873" />
          </linearGradient>
          <linearGradient id="b-brass" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#8a6a1f" /><stop offset=".4" stopColor="#e6c568" /><stop offset="1" stopColor="#9c7a26" />
          </linearGradient>
          <linearGradient id="b-label" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#ffffff" /><stop offset=".6" stopColor="#f3f6fc" /><stop offset="1" stopColor="#d9e1f2" />
          </linearGradient>
          <radialGradient id="b-shadow"><stop offset="0" stopColor="#000" stopOpacity=".5" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
        </defs>

        <ellipse cx="150" cy="408" rx="105" ry="13" fill="url(#b-shadow)" />

        {/* pied */}
        <path d="M82 356h136l4 40c0 6-6 10-14 10H92c-8 0-14-4-14-10z" fill="#0b2a78" />
        <g fill="#060f2c"><rect x="104" y="388" width="22" height="18" rx="5" /><rect x="139" y="388" width="22" height="18" rx="5" /><rect x="174" y="388" width="22" height="18" rx="5" /></g>

        {/* corps */}
        <path d="M68 158C68 118 98 100 150 100s82 18 82 58v196c0 12-16 20-82 20S68 366 68 354z" fill="url(#b-body)" />
        <rect x="86" y="128" width="13" height="70" rx="6.5" fill="#fff" opacity=".2" />
        <rect x="86" y="306" width="13" height="40" rx="6.5" fill="#fff" opacity=".14" />

        {/* collerette à deux poignées */}
        <path fillRule="evenodd" fill="#1b4fc0"
              d="M96 112V76c0-16 11-26 28-26h52c17 0 28 10 28 26v36zM110 106h34V70c0-6-4-10-10-10h-14c-6 0-10 4-10 10zM156 106h34V70c0-6-4-10-10-10h-14c-6 0-10 4-10 10z" />
        <rect x="118" y="100" width="64" height="14" rx="4" fill="#0f378f" />

        {/* robinet en laiton */}
        <rect x="140" y="38" width="20" height="26" rx="4" fill="url(#b-brass)" />
        <rect x="124" y="26" width="52" height="16" rx="8" fill="url(#b-brass)" />
        <rect x="170" y="45" width="22" height="9" rx="4.5" fill="url(#b-brass)" />

        {/* étiquette */}
        <g transform="rotate(-2.5 150 250)">
          <path d="M68 206q82 20 164 0v92q-82 20-164 0z" fill="url(#b-label)" />
          <g transform="translate(82 224)">
            <path d="M14 0C19 8 27 14 27 22a13 13 0 0 1-26 0C1 14 9 8 14 0z" fill="#0b4fbf" />
            <path d="M14 14c2 3 5 5 5 8a5 5 0 0 1-10 0c0-3 3-5 5-8z" fill="#fff" />
          </g>
          <text x="116" y="247" fontFamily="var(--font-figtree), system-ui, sans-serif" fontWeight="700" fontSize="19" letterSpacing="-.7" fill="#0b4fbf">blue energy</text>
          <text x="150" y="282" textAnchor="middle" fontFamily="var(--font-figtree), system-ui, sans-serif" fontWeight="700" fontSize="26" fill="#14285c">12,5 kg</text>
        </g>
      </svg>
      <p className="panel-cap">Livré. Pesé. <em>Sécurisé.</em></p>
    </div>
  );
}
