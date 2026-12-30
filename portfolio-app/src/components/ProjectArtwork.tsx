import type { ProjectArtId } from '../data/projects';

interface Props {
  art: ProjectArtId;
  index: string;
}

/**
 * Bespoke 16:9 architectural artwork plates crafted in the obsidian + brick-red system.
 * Instant-loading SVG graphics — zero external image dependencies or broken thumbnails.
 */
export function ProjectArtwork({ art, index }: Props) {
  return (
    <div className="relative aspect-video w-full overflow-hidden bg-[#0A0A0D]">
      {/* Base ambient brick-red wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 72% 72% at 72% 38%, rgba(155,44,44,0.28) 0%, rgba(17,17,21,0.25) 55%, #070709 100%)',
        }}
      />

      {/* Subtle architectural grid */}
      <div
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(245,243,240,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(245,243,240,0.08) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* Custom SVG visual per project */}
      <svg
        viewBox="0 0 640 360"
        className="relative z-10 h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {art === 'rescuelink' && (
          <>
            <circle cx="430" cy="175" r="120" stroke="#9B2C2C" strokeOpacity="0.35" strokeWidth="1.2" />
            <circle cx="430" cy="175" r="82" stroke="#B23A3A" strokeOpacity="0.48" strokeWidth="1.2" strokeDasharray="6 6" />
            <circle cx="430" cy="175" r="44" stroke="#F5F3F0" strokeOpacity="0.28" strokeWidth="1" />
            <path d="M120 280 L250 220 L345 190 L430 175 L540 110" stroke="#B23A3A" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M180 95 L290 140 L430 175 L515 260" stroke="#F5F3F0" strokeOpacity="0.26" strokeWidth="1.5" strokeDasharray="5 5" />
            <circle cx="250" cy="220" r="6" fill="#F5F3F0" />
            <circle cx="345" cy="190" r="5" fill="#B23A3A" />
            <circle cx="430" cy="175" r="10" fill="#B23A3A" />
            <circle cx="430" cy="175" r="20" stroke="#B23A3A" strokeOpacity="0.5" strokeWidth="1.5" />
            <circle cx="540" cy="110" r="5" fill="#F5F3F0" fillOpacity="0.7" />
            <rect x="44" y="232" width="150" height="72" rx="8" fill="#111115" stroke="#9B2C2C" strokeOpacity="0.5" />
            <text x="60" y="260" fill="#F5F3F0" fontSize="13" fontFamily="JetBrains Mono, monospace" fontWeight="600">112 · 108 · 101</text>
            <text x="60" y="282" fill="#A39E99" fontSize="10.5" fontFamily="JetBrains Mono, monospace">CORRIDOR PREEMPTION</text>
          </>
        )}

        {art === 'cybertrace' && (
          <>
            <path d="M445 66 L525 102 L525 186 C525 240 486 278 445 298 C404 278 365 240 365 186 L365 102 Z" fill="#111115" fillOpacity="0.7" stroke="#9B2C2C" strokeWidth="2" />
            <path d="M445 96 L498 120 L498 180 C498 218 472 246 445 262 C418 246 392 218 392 180 L392 120 Z" stroke="#B23A3A" strokeOpacity="0.5" strokeWidth="1.2" />
            <path d="M120 120 L230 165 L310 130 L392 175" stroke="#B23A3A" strokeWidth="2" />
            <path d="M150 245 L245 220 L310 130" stroke="#F5F3F0" strokeOpacity="0.3" strokeWidth="1.4" strokeDasharray="4 4" />
            <path d="M230 165 L285 265 L380 225" stroke="#9B2C2C" strokeOpacity="0.65" strokeWidth="1.4" />
            {[
              [120, 120],
              [230, 165],
              [310, 130],
              [150, 245],
              [245, 220],
              [285, 265],
              [445, 175],
            ].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={i === 6 ? 8 : 5} fill={i === 6 ? '#B23A3A' : '#F5F3F0'} />
            ))}
            <text x="52" y="84" fill="#B23A3A" fontSize="11" fontFamily="JetBrains Mono, monospace" letterSpacing="2">PS-26183 · MHA / I4C</text>
            <text x="52" y="294" fill="#A39E99" fontSize="10.5" fontFamily="JetBrains Mono, monospace">CRYPTO &amp; UPI RAIL GRAPH</text>
          </>
        )}

        {art === 'dharanidrishti' && (
          <>
            <path d="M40 250 Q170 210 260 225 T460 155 T610 120" stroke="#F5F3F0" strokeOpacity="0.22" strokeWidth="1.5" />
            <path d="M40 280 Q190 240 280 248 T480 185 T610 155" stroke="#9B2C2C" strokeOpacity="0.45" strokeWidth="1.5" />
            <path d="M40 310 Q210 268 300 278 T500 215 T610 190" stroke="#9B2C2C" strokeOpacity="0.25" strokeWidth="1.2" />
            {[
              { y: 86, w: 195, pos: true, label: 'LITIGATION' },
              { y: 122, w: 145, pos: true, label: 'VALUATION' },
              { y: 158, w: 112, pos: false, label: 'COMPENSATION' },
              { y: 194, w: 84, pos: true, label: 'FOREST CLEAR.' },
            ].map((b, i) => (
              <g key={i}>
                <text x="52" y={b.y + 13} fill="#A39E99" fontSize="10" fontFamily="JetBrains Mono, monospace">{b.label}</text>
                <rect x="165" y={b.y} width={b.w} height="18" rx="3" fill={b.pos ? '#9B2C2C' : '#2F2C2A'} stroke={b.pos ? '#B23A3A' : '#5E5854'} strokeOpacity="0.6" />
              </g>
            ))}
            <text x="415" y="294" fill="#F5F3F0" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">SHAP · XGBOOST · GIS</text>
          </>
        )}

        {art === 'silentmic' && (
          <>
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map((i) => {
              const h = 28 + Math.round(Math.abs(Math.sin(i * 0.72)) * 96);
              return (
                <rect
                  key={i}
                  x={110 + i * 28}
                  y={180 - h / 2}
                  width="12"
                  height={h}
                  rx="6"
                  fill={i % 3 === 0 ? '#B23A3A' : '#F5F3F0'}
                  fillOpacity={i % 3 === 0 ? 0.9 : 0.24}
                />
              );
            })}
            <rect x="52" y="54" width="66" height="66" rx="8" fill="#111115" stroke="#9B2C2C" strokeWidth="1.5" />
            <rect x="64" y="66" width="16" height="16" fill="#F5F3F0" fillOpacity="0.85" />
            <rect x="90" y="66" width="16" height="16" fill="#B23A3A" />
            <rect x="64" y="92" width="16" height="16" fill="#B23A3A" />
            <rect x="90" y="92" width="16" height="16" fill="#F5F3F0" fillOpacity="0.4" />
            <text x="52" y="292" fill="#A39E99" fontSize="11" fontFamily="JetBrains Mono, monospace">GOOGLE MEET SIDE PANEL · LIVE Q&amp;A</text>
          </>
        )}

        {art === 'contentiq' && (
          <>
            <circle cx="320" cy="176" r="108" stroke="#9B2C2C" strokeOpacity="0.32" strokeWidth="1.2" />
            <circle cx="320" cy="176" r="64" stroke="#F5F3F0" strokeOpacity="0.18" strokeWidth="1" strokeDasharray="4 5" />
            {[
              [175, 118],
              [210, 250],
              [445, 112],
              [470, 236],
              [320, 68],
              [320, 282],
            ].map(([x, y], i) => (
              <g key={i}>
                <line x1="320" y1="176" x2={x} y2={y} stroke="#9B2C2C" strokeOpacity="0.55" strokeWidth="1.5" />
                <circle cx={x} cy={y} r="7" fill="#111115" stroke="#B23A3A" strokeWidth="2" />
              </g>
            ))}
            <circle cx="320" cy="176" r="24" fill="#9B2C2C" fillOpacity="0.28" stroke="#B23A3A" strokeWidth="2" />
            <circle cx="320" cy="176" r="7" fill="#F5F3F0" />
            <text x="48" y="62" fill="#B23A3A" fontSize="11" fontFamily="JetBrains Mono, monospace" letterSpacing="1.6">HINDSIGHT MEMORY</text>
            <text x="424" y="302" fill="#A39E99" fontSize="10.5" fontFamily="JetBrains Mono, monospace">LLAMA 3.3 70B</text>
          </>
        )}

        {art === 'finpulse' && (
          <>
            <path d="M56 260 L145 215 L220 232 L305 162 L390 184 L485 112 L584 90" stroke="#B23A3A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M56 260 L145 215 L220 232 L305 162 L390 184 L485 112 L584 90 L584 285 L56 285 Z" fill="url(#fpGrad)" />
            <defs>
              <linearGradient id="fpGrad" x1="0" y1="90" x2="0" y2="285" gradientUnits="userSpaceOnUse">
                <stop stopColor="#9B2C2C" stopOpacity="0.42" />
                <stop offset="1" stopColor="#070709" stopOpacity="0" />
              </linearGradient>
            </defs>
            <circle cx="485" cy="112" r="7" fill="#F5F3F0" stroke="#B23A3A" strokeWidth="2.5" />
            <text x="56" y="78" fill="#F5F3F0" fontSize="26" fontFamily="Syne, sans-serif" fontWeight="700">₹ / DAY</text>
            <text x="56" y="102" fill="#A39E99" fontSize="10.5" fontFamily="JetBrains Mono, monospace">BURN PACE · UPI PARSER · APK</text>
          </>
        )}

        {art === 'originflow' && (
          <>
            <circle cx="320" cy="180" r="110" stroke="#9B2C2C" strokeOpacity="0.4" strokeWidth="1.4" strokeDasharray="8 6" />
            <circle cx="320" cy="180" r="64" fill="#111115" stroke="#B23A3A" strokeWidth="1.8" />
            <circle cx="320" cy="180" r="16" fill="#B23A3A" />
            {[
              { x: 320, y: 70, label: 'SUMMARIZE' },
              { x: 430, y: 180, label: 'SCHEDULE' },
              { x: 320, y: 290, label: 'EXTRACT' },
              { x: 210, y: 180, label: 'STACK' },
            ].map((n, i) => (
              <g key={i}>
                <circle cx={n.x} cy={n.y} r="18" fill="#111115" stroke="#F5F3F0" strokeOpacity="0.45" strokeWidth="1.5" />
                <circle cx={n.x} cy={n.y} r="4.5" fill="#B23A3A" />
              </g>
            ))}
            <text x="48" y="64" fill="#B23A3A" fontSize="11" fontFamily="JetBrains Mono, monospace">KOTLIN · COMPOSE OVERLAY</text>
            <text x="448" y="302" fill="#A39E99" fontSize="10.5" fontFamily="JetBrains Mono, monospace">RADIAL INTENT-WHEEL</text>
          </>
        )}

        {art === 'collegeportal' && (
          <>
            {[0, 1, 2, 3, 4].map((i) => (
              <g key={i}>
                <rect
                  x={64 + i * 106}
                  y={96 + (i % 2) * 28}
                  width="86"
                  height="148"
                  rx="8"
                  fill="#111115"
                  stroke={i === 2 ? '#B23A3A' : '#F5F3F0'}
                  strokeOpacity={i === 2 ? 0.85 : 0.16}
                  strokeWidth={i === 2 ? 2 : 1.2}
                />
                <rect x={80 + i * 106} y={118 + (i % 2) * 28} width="54" height="6" rx="3" fill={i === 2 ? '#B23A3A' : '#F5F3F0'} fillOpacity={i === 2 ? 0.9 : 0.35} />
                <rect x={80 + i * 106} y={138 + (i % 2) * 28} width="42" height="5" rx="2.5" fill="#A39E99" fillOpacity="0.35" />
                <rect x={80 + i * 106} y={154 + (i % 2) * 28} width="50" height="5" rx="2.5" fill="#A39E99" fillOpacity="0.22" />
              </g>
            ))}
            <text x="64" y="302" fill="#A39E99" fontSize="10.5" fontFamily="JetBrains Mono, monospace">ADMIN · HOD · FACULTY · DEO · STUDENT</text>
          </>
        )}
      </svg>

      {/* Bottom fade & subtle index mark */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20"
        style={{ background: 'linear-gradient(to top, #111115 0%, transparent 100%)' }}
      />
      <span className="absolute left-5 top-4 z-20 font-mono text-[11px] font-medium tracking-[0.2em] text-[#F5F3F0]/65">
        {index}
      </span>
    </div>
  );
}
