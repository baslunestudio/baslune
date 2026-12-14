interface BasluneLogoProps {
  className?: string;
}

const DEGREE_TICKS = Array.from({ length: 36 }, (_, index) => {
  const angle = index * 10;
  const isMajor = index % 3 === 0;
  return { angle, isMajor };
});

export function BasluneMark({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        cx="100"
        cy="100"
        r="92"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="3"
      />
      <g transform="translate(22, 16) scale(0.78)" fill="currentColor">
        <path d="M 109 14 C 58 17, 25 60, 26 105 C 26 129, 36 149, 50 161 C 43 146, 41 127, 43 106 C 47 64, 73 28, 109 14 Z" />
        <path d="M 138 18 C 102 20, 74 37, 62 63 C 76 46, 97 38, 115 41 C 127 44, 132 56, 129 73 L 146 57 C 147 41, 143 27, 138 18 Z" />
        <path d="M 55 158 L 106 52 L 114 82 L 73 144 Z" />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M 94 103 C 122 101, 142 116, 140 139 C 138 159, 117 171, 91 167 C 76 164, 64 156, 56 146 L 74 134 C 81 146, 93 151, 105 149 C 117 146, 122 135, 119 125 C 115 116, 104 113, 91 116 Z"
        />
        <path d="M 149 48 L 122 76 L 122 90 L 145 90 L 145 104 L 136 104 L 136 112 L 160 112 C 159 132, 149 149, 134 162 C 156 151, 173 128, 174 98 L 150 98 L 150 85 L 164 48 Z" />
        <path d="M 118 176 C 141 174, 161 159, 171 138 C 157 156, 138 168, 118 176 Z" />
      </g>
    </svg>
  );
}

export function BasluneLogo({ className = '' }: BasluneLogoProps) {
  return (
    <div
      role="img"
      aria-label="BASLUNE"
      className={`relative aspect-square w-[256px] select-none sm:w-[310px] lg:w-[356px] ${className}`}
      style={{ perspective: '1100px' }}
    >
      {/* Unified Circular Architectural Medallion Shadow with Subtle Sage Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full"
        style={{
          boxShadow:
            '0 28px 64px -20px rgba(17, 21, 19, 0.52), 0 0 44px -16px rgba(142, 179, 152, 0.28)',
        }}
      />

      {/* Layer 1: Circular Structural Dial & Sequential Illuminated Sage Frame */}
      <svg
        viewBox="0 0 420 420"
        className="pointer-events-none absolute inset-0 h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="blDialSurface" cx="50%" cy="44%" r="54%">
            <stop offset="0%" stopColor="#1D2520" />
            <stop offset="56%" stopColor="#141A16" />
            <stop offset="100%" stopColor="#0E1310" />
          </radialGradient>

          <radialGradient id="blSageAura" cx="50%" cy="46%" r="50%">
            <stop offset="0%" stopColor="#8EB398" stopOpacity="0.22" />
            <stop offset="55%" stopColor="#6E8F78" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#0E1310" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="blBezelGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#EFECE2" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#8EB398" stopOpacity="0.68" />
            <stop offset="100%" stopColor="#A9B5AC" stopOpacity="0.25" />
          </linearGradient>

          <linearGradient id="blSegGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F2EFE7" stopOpacity="0.92" />
            <stop offset="55%" stopColor="#8EB398" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#6E8F78" stopOpacity="0.24" />
          </linearGradient>
        </defs>

        {/* Outer Architectural Medallion Disc */}
        <circle cx="210" cy="210" r="196" fill="url(#blDialSurface)" />
        <circle
          cx="210"
          cy="210"
          r="196"
          stroke="url(#blBezelGrad)"
          strokeWidth="1.25"
        />

        {/* Subtle Inner Botanical Sage Radiance */}
        <circle
          cx="210"
          cy="210"
          r="174"
          fill="url(#blSageAura)"
          className="bl-core-radiance"
        />

        {/* Fine Concentric Frame Lines */}
        <circle
          cx="210"
          cy="210"
          r="186"
          stroke="#A9B5AC"
          strokeOpacity="0.14"
          strokeWidth="0.75"
        />
        <circle
          cx="210"
          cy="210"
          r="134"
          stroke="#8EB398"
          strokeOpacity="0.18"
          strokeWidth="0.75"
        />

        {/* Calibrated Architectural Precision Ticks */}
        <g>
          {DEGREE_TICKS.map(({ angle, isMajor }) => (
            <line
              key={angle}
              x1="210"
              y1={isMajor ? '24' : '27'}
              x2="210"
              y2="31"
              stroke={isMajor ? '#8EB398' : '#A9B5AC'}
              strokeOpacity={isMajor ? '0.68' : '0.24'}
              strokeWidth={isMajor ? '1.35' : '0.85'}
              strokeLinecap="round"
              transform={`rotate(${angle} 210 210)`}
            />
          ))}
        </g>

        {/* 4 Sequential Illuminated Circular Frame Segments */}
        <g stroke="url(#blSegGrad)" strokeWidth="2.1" strokeLinecap="round">
          <path d="M 224 19.5 A 191 191 0 0 1 400.5 196" className="bl-segment-1" />
          <path d="M 400.5 224 A 191 191 0 0 1 224 400.5" className="bl-segment-2" />
          <path d="M 196 400.5 A 191 191 0 0 1 19.5 224" className="bl-segment-3" />
          <path d="M 19.5 196 A 191 191 0 0 1 196 19.5" className="bl-segment-4" />
        </g>

        {/* 4 Cardinal Architectural Joint Notches */}
        <g fill="#F2EFE7" fillOpacity="0.62">
          <rect x="208.5" y="14" width="3" height="8" rx="1.5" />
          <rect x="208.5" y="398" width="3" height="8" rx="1.5" />
          <rect x="14" y="208.5" width="8" height="3" rx="1.5" />
          <rect x="398" y="208.5" width="8" height="3" rx="1.5" />
        </g>
      </svg>

      {/* Layer 2: Multi-Speed Orbital Rings & Soft Sage Flowing Light Paths */}
      <div className="bl-gyro-plane pointer-events-none absolute inset-0 overflow-hidden rounded-full">
        <svg
          viewBox="0 0 420 420"
          className="h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="blOrbitSage" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F2EFE7" stopOpacity="0.9" />
              <stop offset="45%" stopColor="#8EB398" stopOpacity="0.76" />
              <stop offset="100%" stopColor="#6E8F78" stopOpacity="0.06" />
            </linearGradient>

            <linearGradient id="blOrbitStone" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#C8D8CC" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#8EB398" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#A9B5AC" stopOpacity="0.06" />
            </linearGradient>

            <linearGradient id="blSageLightPulse" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8EB398" stopOpacity="0" />
              <stop offset="45%" stopColor="#8EB398" stopOpacity="0.88" />
              <stop offset="75%" stopColor="#F2EFE7" stopOpacity="0.96" />
              <stop offset="100%" stopColor="#F2EFE7" stopOpacity="0" />
            </linearGradient>

            <filter id="blSoftGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="2.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Outer Orbital Ring System (r = 162) */}
          <g className="bl-ring-outer-cw">
            <circle
              cx="210"
              cy="210"
              r="162"
              stroke="#8EB398"
              strokeOpacity="0.2"
              strokeWidth="0.9"
            />
            <path
              d="M 210 48 A 162 162 0 0 1 358 145"
              stroke="url(#blOrbitSage)"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            <path
              d="M 210 372 A 162 162 0 0 1 62 275"
              stroke="url(#blOrbitStone)"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <polygon points="210,43.5 214.5,48 210,52.5 205.5,48" fill="#F2EFE7" />
            <polygon points="210,367.5 214.5,372 210,376.5 205.5,372" fill="#8EB398" />
          </g>

          {/* Sage Light Stream Traveling Along Circular Path */}
          <circle
            cx="210"
            cy="210"
            r="162"
            stroke="url(#blSageLightPulse)"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeDasharray="135 883"
            className="bl-light-trace-outer"
            filter="url(#blSoftGlow)"
          />

          {/* Mid Counter-Orbital Ring System */}
          <g className="bl-ring-mid-ccw">
            <circle
              cx="210"
              cy="210"
              r="144"
              stroke="#A9B5AC"
              strokeOpacity="0.16"
              strokeWidth="0.85"
              strokeDasharray="6 6"
            />
            <path
              d="M 340 148 A 144 144 0 0 1 285 333"
              stroke="url(#blOrbitSage)"
              strokeWidth="1.65"
              strokeLinecap="round"
            />
            <path
              d="M 80 272 A 144 144 0 0 1 135 87"
              stroke="url(#blOrbitStone)"
              strokeWidth="1.35"
              strokeLinecap="round"
            />
          </g>

          {/* Counter-Traveling Sage Light Stream */}
          <circle
            cx="210"
            cy="210"
            r="144"
            stroke="url(#blSageLightPulse)"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeDasharray="105 800"
            className="bl-light-trace-inner"
          />

          {/* Flowing Harmonic Light Path Woven Along Inner Bezel */}
          <path
            d="M 210 82 C 282 82, 338 136, 338 210 C 338 282, 282 338, 210 338 C 138 338, 82 282, 82 210 C 82 136, 138 82, 210 82 Z"
            stroke="#8EB398"
            strokeOpacity="0.2"
            strokeWidth="0.9"
          />
          <path
            d="M 210 82 C 282 82, 338 136, 338 210 C 338 282, 282 338, 210 338 C 138 338, 82 282, 82 210 C 82 136, 138 82, 210 82 Z"
            stroke="#C8D8CC"
            strokeOpacity="0.8"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeDasharray="88 754"
            className="bl-light-wave"
          />

          {/* Inner Architectural Ring */}
          <g className="bl-ring-inner-cw">
            <path
              d="M 210 96 A 114 114 0 0 1 312 160"
              stroke="#8EB398"
              strokeOpacity="0.62"
              strokeWidth="1.15"
              strokeLinecap="round"
            />
            <path
              d="M 210 324 A 114 114 0 0 1 108 260"
              stroke="#C8D8CC"
              strokeOpacity="0.45"
              strokeWidth="1.05"
              strokeLinecap="round"
            />
          </g>

          {/* Small Luminous Particles */}
          <g className="bl-particle-orbit-a" filter="url(#blSoftGlow)">
            <circle cx="210" cy="48" r="2.6" fill="#F2EFE7" />
            <circle cx="210" cy="48" r="5.5" fill="#8EB398" fillOpacity="0.3" />
          </g>

          <g className="bl-particle-orbit-b" filter="url(#blSoftGlow)">
            <circle cx="354" cy="210" r="2.2" fill="#8EB398" />
            <circle cx="354" cy="210" r="4.8" fill="#F2EFE7" fillOpacity="0.24" />
          </g>

          <g className="bl-particle-orbit-c" filter="url(#blSoftGlow)">
            <circle cx="210" cy="324" r="2" fill="#F2EFE7" />
            <circle cx="210" cy="324" r="4.2" fill="#8EB398" fillOpacity="0.24" />
          </g>
        </svg>
      </div>

      {/* Subtle Sage Halo Ring Plane */}
      <div
        aria-hidden="true"
        className="bl-gyro-ellipse pointer-events-none absolute inset-[26px] rounded-full border"
        style={{
          borderColor: 'rgba(142, 179, 152, 0.28)',
          boxShadow: 'inset 0 0 16px rgba(142, 179, 152, 0.08)',
        }}
      />

      {/* Layer 3: Central BASLUNE Symbol & Wordmark */}
      <svg
        viewBox="0 0 420 420"
        className="pointer-events-none relative z-20 h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="blMonogramIvory" x1="20%" y1="10%" x2="85%" y2="90%">
            <stop offset="0%" stopColor="#F8F5EE" />
            <stop offset="60%" stopColor="#EFEBE0" />
            <stop offset="100%" stopColor="#DDD8CA" />
          </linearGradient>

          <linearGradient id="blMonogramSage" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A9C7B1" />
            <stop offset="100%" stopColor="#6D8E77" />
          </linearGradient>
        </defs>

        {/* Central Stable Frame Ring */}
        <circle
          cx="210"
          cy="210"
          r="128"
          stroke="#8EB398"
          strokeOpacity="0.28"
          strokeWidth="0.9"
        />

        {/* Central BASLUNE Monogram */}
        <g transform="translate(132, 92) scale(0.78)">
          {/* Subtle Sage Bevel Layer */}
          <g fill="url(#blMonogramSage)">
            <path d="M 101 44 C 73 45, 55 68, 55 96 C 55 110, 61 122, 69 130 C 63 119, 60 106, 62 93 C 65 67, 81 51, 102 51 C 117 51, 127 60, 127 77 L 132 73 C 132 54, 119 44, 101 44 Z" />
            <path d="M 65 155 C 83 172, 114 174, 134 156 C 141 149, 146 140, 147 132 C 139 147, 125 161, 102 162 C 85 162, 74 155, 65 155 Z" />
            <path d="M 111 89 L 135 89 L 135 102 L 118 102 Z" />
          </g>

          {/* Primary Warm Cream Monogram Geometry */}
          <g fill="url(#blMonogramIvory)">
            <path d="M 109 14 C 58 17, 25 60, 26 105 C 26 129, 36 149, 50 161 C 43 146, 41 127, 43 106 C 47 64, 73 28, 109 14 Z" />
            <path
              d="M 98 30 C 66 39, 49 69, 51 102 C 52 117, 57 130, 64 140"
              stroke="#EFEBE0"
              strokeOpacity="0.88"
              strokeWidth="2.1"
              strokeLinecap="round"
              fill="none"
            />
            <path d="M 138 18 C 102 20, 74 37, 62 63 C 76 46, 97 38, 115 41 C 127 44, 132 56, 129 73 L 146 57 C 147 41, 143 27, 138 18 Z" />
            <path d="M 55 158 L 106 52 L 114 82 L 73 144 Z" />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M 94 103 C 122 101, 142 116, 140 139 C 138 159, 117 171, 91 167 C 76 164, 64 156, 56 146 L 74 134 C 81 146, 93 151, 105 149 C 117 146, 122 135, 119 125 C 115 116, 104 113, 91 116 Z"
            />
            <path d="M 149 48 L 122 76 L 122 90 L 145 90 L 145 104 L 136 104 L 136 112 L 160 112 C 159 132, 149 149, 134 162 C 156 151, 173 128, 174 98 L 150 98 L 150 85 L 164 48 Z" />
            <path d="M 118 176 C 141 174, 161 159, 171 138 C 157 156, 138 168, 118 176 Z" />
          </g>
        </g>

        {/* Subtle Divider Flanking Wordmark */}
        <line
          x1="142"
          y1="254"
          x2="196"
          y2="254"
          stroke="#8EB398"
          strokeOpacity="0.5"
          strokeWidth="0.9"
        />
        <polygon points="210,251 213,254 210,257 207,254" fill="#8EB398" fillOpacity="0.88" />
        <line
          x1="224"
          y1="254"
          x2="278"
          y2="254"
          stroke="#8EB398"
          strokeOpacity="0.5"
          strokeWidth="0.9"
        />

        {/* Integrated BASLUNE Wordmark Inside the Circular Emblem */}
        <text
          x="212"
          y="286"
          textAnchor="middle"
          fill="#F2EFE7"
          style={{
            fontFamily: 'var(--font-ltr)',
            fontSize: '21px',
            fontWeight: 600,
            letterSpacing: '0.32em',
          }}
        >
          BASLUNE
        </text>
      </svg>
    </div>
  );
}
