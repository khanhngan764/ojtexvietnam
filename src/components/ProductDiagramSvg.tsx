interface ProductDiagramSvgProps {
  type: 'flute' | 'diecut' | 'cushion' | 'fsc-roll';
}

export function ProductDiagramSvg({ type }: ProductDiagramSvgProps) {
  const gridId = `cad-grid-${type}`;

  if (type === 'flute') {
    return (
      <svg
        viewBox="0 0 360 180"
        className="w-full h-full"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <pattern id={gridId} width="18" height="18" patternUnits="userSpaceOnUse">
            <path d="M 18 0 L 0 0 0 18" stroke="#E2E8F0" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="360" height="180" fill="#F8FAFC" />
        <rect width="360" height="180" fill={`url(#${gridId})`} />

        {/* Top liner */}
        <line x1="32" y1="54" x2="314" y2="54" stroke="#0F172A" strokeWidth="2.25" />
        {/* Corrugated C-wave */}
        <path
          d="M32 88 C46 56, 58 56, 72 88 C86 120, 98 120, 112 88 C126 56, 138 56, 152 88 C166 120, 178 120, 192 88 C206 56, 218 56, 232 88 C246 120, 258 120, 272 88 C286 56, 298 56, 314 88"
          stroke="#274E91"
          strokeWidth="2.25"
          strokeLinecap="round"
        />
        {/* Middle liner */}
        <line x1="32" y1="122" x2="314" y2="122" stroke="#0F172A" strokeWidth="2" />
        {/* Fine E-flute lower layer */}
        <path
          d="M32 135 Q42 122 52 135 T72 135 T92 135 T112 135 T132 135 T152 135 T172 135 T192 135 T212 135 T232 135 T252 135 T272 135 T292 135 T314 135"
          stroke="#475569"
          strokeWidth="1.65"
        />
        <line x1="32" y1="142" x2="314" y2="142" stroke="#0F172A" strokeWidth="2" />

        {/* JIS Dimension Caliper */}
        <line x1="328" y1="54" x2="328" y2="142" stroke="#274E91" strokeWidth="1.25" />
        <line x1="322" y1="54" x2="334" y2="54" stroke="#274E91" strokeWidth="1.25" />
        <line x1="322" y1="142" x2="334" y2="142" stroke="#274E91" strokeWidth="1.25" />
        <text x="334" y="101" fill="#274E91" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          6.8mm
        </text>
        <text x="32" y="30" fill="#334155" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
          JIS BC-FLUTE · 5-PLY PROFILE
        </text>
        <text x="32" y="164" fill="#64748B" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          MOISTURE 7%–9% · ECT TESTED
        </text>
      </svg>
    );
  }

  if (type === 'diecut') {
    return (
      <svg
        viewBox="0 0 360 180"
        className="w-full h-full"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <pattern id={gridId} width="18" height="18" patternUnits="userSpaceOnUse">
            <path d="M 18 0 L 0 0 0 18" stroke="#E2E8F0" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="360" height="180" fill="#F8FAFC" />
        <rect width="360" height="180" fill={`url(#${gridId})`} />

        {/* Die-cut unfolding blueprint */}
        <rect x="120" y="54" width="120" height="72" stroke="#0F172A" strokeWidth="2" fill="#FFFFFF" />
        <rect x="64" y="54" width="56" height="72" stroke="#274E91" strokeWidth="1.75" strokeDasharray="4 3" fill="#FFFFFF" fillOpacity="0.55" />
        <rect x="240" y="54" width="56" height="72" stroke="#274E91" strokeWidth="1.75" strokeDasharray="4 3" fill="#FFFFFF" fillOpacity="0.55" />
        <path d="M120 54 L132 28 L228 28 L240 54" stroke="#0F172A" strokeWidth="1.75" />
        <path d="M120 126 L132 152 L228 152 L240 126" stroke="#0F172A" strokeWidth="1.75" />
        {/* Perforation tear line */}
        <line x1="126" y1="90" x2="234" y2="90" stroke="#274E91" strokeWidth="1.25" strokeDasharray="2 3" />
        <circle cx="180" cy="90" r="14" stroke="#274E91" strokeWidth="1.5" fill="#EEF4FC" fillOpacity="0.5" />
        <line x1="180" y1="70" x2="180" y2="110" stroke="#94A3B8" strokeWidth="1" />
        <text x="28" y="28" fill="#334155" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
          CAD DIE-LINE · TOLERANCE ±0.5MM
        </text>
        <text x="28" y="166" fill="#64748B" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          PERFORATION EASY-DISPLAY CUT
        </text>
      </svg>
    );
  }

  if (type === 'cushion') {
    return (
      <svg
        viewBox="0 0 360 180"
        className="w-full h-full"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <pattern id={gridId} width="18" height="18" patternUnits="userSpaceOnUse">
            <path d="M 18 0 L 0 0 0 18" stroke="#E2E8F0" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="360" height="180" fill="#F8FAFC" />
        <rect width="360" height="180" fill={`url(#${gridId})`} />

        {/* Honeycomb / corner protector isometric sketch */}
        <polygon
          points="90,126 180,82 270,126 180,156"
          fill="#FFFFFF"
          stroke="#0F172A"
          strokeWidth="2"
        />
        <polygon
          points="90,126 180,156 180,168 90,138"
          fill="#E2E8F0"
          stroke="#0F172A"
          strokeWidth="1.5"
        />
        <polygon
          points="270,126 180,156 180,168 270,138"
          fill="#CBD5E1"
          stroke="#0F172A"
          strokeWidth="1.5"
        />
        {/* Honeycomb cells */}
        <polygon points="160,114 175,107 190,114 190,126 175,133 160,126" stroke="#274E91" strokeWidth="1.75" fill="#EEF4FC" />
        <polygon points="130,114 145,107 160,114 160,126 145,133 130,126" stroke="#274E91" strokeWidth="1.25" />
        <polygon points="190,114 205,107 220,114 220,126 205,133 190,126" stroke="#274E91" strokeWidth="1.25" />
        {/* Load force arrow */}
        <line x1="180" y1="36" x2="180" y2="74" stroke="#274E91" strokeWidth="2" />
        <polyline points="173,66 180,75 187,66" stroke="#274E91" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <text x="28" y="30" fill="#334155" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
          EPS-FREE CUSHION · BCT 1200 KG
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 360 180"
      className="w-full h-full"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <pattern id={gridId} width="18" height="18" patternUnits="userSpaceOnUse">
          <path d="M 18 0 L 0 0 0 18" stroke="#E2E8F0" strokeWidth="0.6" />
        </pattern>
      </defs>
      <rect width="360" height="180" fill="#F8FAFC" />
      <rect width="360" height="180" fill={`url(#${gridId})`} />

      {/* Sustainable Kraft Paper Roll Vector with Mori Green accent */}
      <ellipse cx="122" cy="96" rx="28" ry="48" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
      <ellipse cx="122" cy="96" rx="10" ry="18" fill="#ECF4F0" stroke="#2D6A4F" strokeWidth="1.75" />
      <path d="M122 48 L244 48 A28 48 0 0 1 244 144 L122 144" stroke="#0F172A" strokeWidth="2" fill="#FFFFFF" fillOpacity="0.6" />
      <path d="M182 144 L292 144 L310 120 L244 120" stroke="#2D6A4F" strokeWidth="2" fill="#ECF4F0" />
      <text x="28" y="30" fill="#2D6A4F" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
        FSC-COC · 100% RECYCLED FIBER
      </text>
      <text x="28" y="166" fill="#64748B" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        WATER-BASED INK · ISO 14001
      </text>
    </svg>
  );
}
