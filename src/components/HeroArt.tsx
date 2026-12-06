/* Illustration de l'accueil : tricycle de livraison, ville et maison. */
export function HeroArt() {
  return (
<svg viewBox="0 0 620 470">
        <defs>
          <linearGradient id="g-blob" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#edf1f7"/><stop offset="1" stopColor="#e4e9f1"/></linearGradient>
        </defs>
        <path d="M120 60C220 0 430 -10 530 70c80 64 95 190 60 280-40 100-170 130-300 120C160 460 40 420 15 310 -10 200 40 110 120 60z" fill="url(#g-blob)"/>
        {/* ville */}
        <g fill="#d3d9e3">
          <circle cx="200" cy="90" r="38" fill="#dde2ea"/>
          <ellipse cx="135" cy="70" rx="26" ry="9" fill="#d9dee7"/><ellipse cx="150" cy="64" rx="14" ry="8" fill="#d9dee7"/>
          <ellipse cx="420" cy="58" rx="24" ry="7" fill="#d9dee7"/>
          <rect x="70" y="180" width="60" height="210"/>
          <rect x="195" y="190" width="70" height="200"/>
          <rect x="270" y="65" width="65" height="325"/>
          <rect x="345" y="95" width="55" height="295"/>
          <rect x="405" y="145" width="80" height="245"/>
          <rect x="140" y="150" width="45" height="240"/>
          <rect x="490" y="180" width="50" height="210"/>
        </g>
        <g fill="#eef1f6">
          <rect x="80" y="196" width="9" height="11"/><rect x="100" y="196" width="9" height="11"/><rect x="80" y="220" width="9" height="11"/>
          <rect x="150" y="166" width="8" height="10"/><rect x="167" y="166" width="8" height="10"/><rect x="150" y="186" width="8" height="10"/>
          <rect x="282" y="80" width="9" height="12"/><rect x="300" y="80" width="9" height="12"/><rect x="318" y="80" width="9" height="12"/>
          <rect x="282" y="110" width="9" height="12"/><rect x="300" y="110" width="9" height="12"/><rect x="300" y="140" width="9" height="12"/>
          <rect x="356" y="110" width="9" height="11"/><rect x="376" y="110" width="9" height="11"/><rect x="356" y="135" width="9" height="11"/>
          <rect x="418" y="160" width="9" height="11"/><rect x="440" y="160" width="9" height="11"/><rect x="462" y="160" width="9" height="11"/>
        </g>
        <ellipse cx="300" cy="392" rx="240" ry="14" fill="#d9dfe8"/>
        {/* tricycle */}
        <g>
          <rect x="108" y="250" width="160" height="112" rx="10" fill="#0B4FBF"/>
          <rect x="108" y="250" width="160" height="16" rx="6" fill="#2a66d0"/>
          <path d="M188 280c6 9 13 15 13 24a13 13 0 0 1-26 0c0-9 7-15 13-24z" fill="#fff"/>
          <path d="M188 297c2 3 4 5 4 7a4 4 0 0 1-8 0c0-2 2-4 4-7z" fill="#0B4FBF"/>
          <g fill="#1d5ed3">
            <rect x="126" y="206" width="24" height="46" rx="9"/><rect x="160" y="206" width="24" height="46" rx="9"/><rect x="194" y="206" width="24" height="46" rx="9"/>
          </g>
          <g fill="#9aa5b5"><rect x="133" y="198" width="10" height="10" rx="2"/><rect x="167" y="198" width="10" height="10" rx="2"/><rect x="201" y="198" width="10" height="10" rx="2"/></g>
          <path d="M268 320h40l35-40" stroke="#0B4FBF" strokeWidth="12" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M343 280l-8-22h26" stroke="#1a1f26" strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          <rect x="268" y="300" width="45" height="10" rx="5" fill="#1a1f26"/>
          <path d="M290 300c0-12 8-18 20-18" stroke="#1a1f26" strokeWidth="0" fill="none"/>
          <ellipse cx="300" cy="297" rx="22" ry="9" fill="#1a1f26"/>
          <g><circle cx="140" cy="372" r="27" fill="#1a1f26"/><circle cx="140" cy="372" r="8" fill="#d9dfe8"/>
             <circle cx="220" cy="372" r="27" fill="#1a1f26"/><circle cx="220" cy="372" r="8" fill="#d9dfe8"/>
             <circle cx="350" cy="372" r="27" fill="#1a1f26"/><circle cx="350" cy="372" r="8" fill="#d9dfe8"/></g>
        </g>
        <path d="M352 352c30 40 90 40 130 0" stroke="#1a1f26" strokeWidth="2.5" strokeDasharray="3 7" fill="none" strokeLinecap="round"/>
        {/* maison et bouteille */}
        <g>
          <rect x="488" y="280" width="78" height="96" fill="#fff"/>
          <path d="M476 284l52-45 52 45z" fill="#1a1f26"/>
          <rect x="520" y="318" width="26" height="58" fill="#0B4FBF"/><circle cx="541" cy="348" r="2" fill="#fff"/>
          <rect x="497" y="296" width="18" height="16" fill="#e8edf4"/>
          <rect x="452" y="366" width="56" height="9" rx="3" fill="#1a1f26"/>
          <rect x="460" y="357" width="40" height="10" rx="3" fill="#9aa5b5"/>
          <rect x="460" y="300" width="38" height="58" rx="13" fill="#1d5ed3"/>
          <rect x="471" y="291" width="16" height="11" rx="2" fill="#9aa5b5"/>
          <rect x="467" y="322" width="24" height="5" rx="2" fill="#8fb4f5"/>
          <rect x="458" y="268" width="50" height="22" rx="11" fill="#fff"/>
          <path d="M467 279l5 5 9-9" stroke="#1E8E3E" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          <rect x="486" y="277" width="14" height="4" rx="2" fill="#1a1f26"/>
        </g>
        {/* nuages */}
        <g fill="#a8c4f5"><circle cx="60" cy="400" r="26"/><circle cx="92" cy="385" r="32"/><circle cx="126" cy="402" r="24"/></g>
        <circle cx="84" cy="380" r="14" fill="#8fb0ee"/>
        <g fill="#c4d6f8"><circle cx="560" cy="374" r="20"/><circle cx="582" cy="382" r="16"/></g>
      </svg>
  );
}
