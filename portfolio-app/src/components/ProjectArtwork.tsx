import type { ProjectArtId } from '../data/projects';

interface Props {
  art: ProjectArtId;
  index: string;
}

/**
 * Sharp 16:9 technical SVG covers strictly matching #0B0B0D / #141418 / #B8292F / #F5F5F7.
 */
export function ProjectArtwork({ art, index }: Props) {
  return (
    <div className="relative aspect-video w-full overflow-hidden bg-[#0B0B0D]">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 68% at 72% 38%, rgba(184,41,47,0.16) 0%, rgba(20,20,24,0.3) 56%, #0B0B0D 100%)',
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(245,245,247,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(245,245,247,0.08) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      <svg
        viewBox="0 0 640 360"
        className="relative z-10 h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {art === 'rescuelink' && (
          <>
            <circle cx="430" cy="175" r="118" stroke="#B8292F" strokeOpacity="0.32" strokeWidth="1.2" />
            <circle cx="430" cy="175" r="80" stroke="#B8292F" strokeOpacity="0.48" strokeWidth="1.2" strokeDasharray="6 6" />
            <circle cx="430" cy="175" r="42" stroke="#F5F5F7" strokeOpacity="0.25" strokeWidth="1" />
            <path d="M120 276 L250 220 L345 190 L430 175 L540 110" stroke="#B8292F" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M180 96 L290 140 L430 175 L515 260" stroke="#F5F5F7" strokeOpacity="0.25" strokeWidth="1.4" strokeDasharray="5 5" />
            <circle cx="250" cy="220" r="5.5" fill="#F5F5F7" />
            <circle cx="345" cy="190" r="4.5" fill="#B8292F" />
            <circle cx="430" cy="175" r="9" fill="#B8292F" />
            <circle cx="540" cy="110" r="4.5" fill="#F5F5F7" fillOpacity="0.7" />
            <rect x="44" y="232" width="160" height="72" rx="4" fill="#141418" stroke="#242429" />
            <text x="60" y="260" fill="#F5F5F7" fontSize="13" fontFamily="Fira Code, monospace">112 · 108 · 101</text>
            <text x="60" y="282" fill="#8E8E93" fontSize="10" fontFamily="Fira Code, monospace">CORRIDOR DISPATCH</text>
          </>
        )}

        {art === 'cybertrace' && (
          <>
            <path d="M445 66 L525 102 L525 186 C525 240 486 278 445 298 C404 278 365 240 365 186 L365 102 Z" fill="#141418" stroke="#B8292F" strokeWidth="1.8" />
            <path d="M445 96 L498 120 L498 180 C498 218 472 246 445 262 C418 246 392 218 392 180 L392 120 Z" stroke="#B8292F" strokeOpacity="0.45" strokeWidth="1.2" />
            <path d="M120 120 L230 165 L310 130 L392 175" stroke="#B8292F" strokeWidth="2" />
            <path d="M150 245 L245 220 L310 130" stroke="#F5F5F7" strokeOpacity="0.28" strokeWidth="1.3" strokeDasharray="4 4" />
            <path d="M230 165 L285 265 L380 225" stroke="#B8292F" strokeOpacity="0.55" strokeWidth="1.3" />
            {[[120, 120], [230, 165], [310, 130], [150, 245], [245, 220], [285, 265], [445, 175]].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={i === 6 ? 8 : 4.5} fill={i === 6 ? '#B8292F' : '#F5F5F7'} />
            ))}
            <text x="52" y="84" fill="#B8292F" fontSize="11" fontFamily="Fira Code, monospace" letterSpacing="1.6">PS-26183 · I4C</text>
            <text x="52" y="294" fill="#8E8E93" fontSize="10.5" fontFamily="Fira Code, monospace">CRYPTO &amp; UPI GRAPH</text>
          </>
        )}

        {art === 'dharanidrishti' && (
          <>
            <path d="M40 250 Q170 210 260 225 T460 155 T610 120" stroke="#F5F5F7" strokeOpacity="0.2" strokeWidth="1.4" />
            <path d="M40 280 Q190 240 280 248 T480 185 T610 155" stroke="#B8292F" strokeOpacity="0.4" strokeWidth="1.4" />
            {[
              { y: 86, w: 200, pos: true, label: 'LITIGATION' },
              { y: 122, w: 150, pos: true, label: 'VALUATION' },
              { y: 158, w: 112, pos: false, label: 'COMPENSATION' },
              { y: 194, w: 86, pos: true, label: 'CLEARANCE' },
            ].map((b, i) => (
              <g key={i}>
                <text x="52" y={b.y + 13} fill="#8E8E93" fontSize="10" fontFamily="Fira Code, monospace">{b.label}</text>
                <rect x="170" y={b.y} width={b.w} height="18" rx="2" fill={b.pos ? '#B8292F' : '#242429'} />
              </g>
            ))}
            <text x="415" y="294" fill="#F5F5F7" fontSize="11" fontFamily="Fira Code, monospace">SHAP · XGBOOST</text>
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
                  width="11"
                  height={h}
                  rx="2"
                  fill={i % 3 === 0 ? '#B8292F' : '#F5F5F7'}
                  fillOpacity={i % 3 === 0 ? 0.92 : 0.22}
                />
              );
            })}
            <rect x="52" y="54" width="64" height="64" rx="4" fill="#141418" stroke="#242429" />
            <rect x="64" y="66" width="15" height="15" fill="#F5F5F7" fillOpacity="0.85" />
            <rect x="89" y="66" width="15" height="15" fill="#B8292F" />
            <rect x="64" y="91" width="15" height="15" fill="#B8292F" />
            <rect x="89" y="91" width="15" height="15" fill="#F5F5F7" fillOpacity="0.35" />
            <text x="52" y="292" fill="#8E8E93" fontSize="10.5" fontFamily="Fira Code, monospace">MEET ADD-ON · LIVE Q&amp;A</text>
          </>
        )}

        {art === 'finpulse' && (
          <>
            <path d="M56 260 L145 215 L220 232 L305 162 L390 184 L485 112 L584 90" stroke="#B8292F" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M56 260 L145 215 L220 232 L305 162 L390 184 L485 112 L584 90 L584 285 L56 285 Z" fill="url(#fpGrad2)" />
            <defs>
              <linearGradient id="fpGrad2" x1="0" y1="90" x2="0" y2="285" gradientUnits="userSpaceOnUse">
                <stop stopColor="#B8292F" stopOpacity="0.32" />
                <stop offset="1" stopColor="#0B0B0D" stopOpacity="0" />
              </linearGradient>
            </defs>
            <circle cx="485" cy="112" r="6.5" fill="#F5F5F7" stroke="#B8292F" strokeWidth="2.4" />
            <text x="56" y="78" fill="#F5F5F7" fontSize="26" fontFamily="Space Grotesk, sans-serif" fontWeight="700">INR / DAY</text>
            <text x="56" y="102" fill="#8E8E93" fontSize="10.5" fontFamily="Fira Code, monospace">BURN PACE · UPI · APK</text>
          </>
        )}

        {art === 'originflow' && (
          <>
            <circle cx="320" cy="180" r="108" stroke="#B8292F" strokeOpacity="0.35" strokeWidth="1.3" strokeDasharray="8 6" />
            <circle cx="320" cy="180" r="62" fill="#141418" stroke="#B8292F" strokeWidth="1.8" />
            <circle cx="320" cy="180" r="14" fill="#B8292F" />
            {[[320, 72], [428, 180], [320, 288], [212, 180]].map(([x, y], i) => (
              <g key={i}>
                <circle cx={x} cy={y} r="16" fill="#141418" stroke="#242429" strokeWidth="1.6" />
                <circle cx={x} cy={y} r="4" fill="#B8292F" />
              </g>
            ))}
            <text x="48" y="64" fill="#B8292F" fontSize="10.5" fontFamily="Fira Code, monospace">KOTLIN · COMPOSE</text>
            <text x="448" y="302" fill="#8E8E93" fontSize="10.5" fontFamily="Fira Code, monospace">INTENT-WHEEL</text>
          </>
        )}

        {art === 'collegeportal' && (
          <>
            {[0, 1, 2, 3, 4].map((i) => (
              <g key={i}>
                <rect
                  x={64 + i * 106}
                  y={96 + (i % 2) * 26}
                  width="86"
                  height="146"
                  rx="4"
                  fill="#141418"
                  stroke={i === 2 ? '#B8292F' : '#242429'}
                  strokeWidth={i === 2 ? 1.8 : 1.2}
                />
                <rect x={80 + i * 106} y={118 + (i % 2) * 26} width="54" height="5" rx="1" fill={i === 2 ? '#B8292F' : '#F5F5F7'} fillOpacity={i === 2 ? 0.95 : 0.35} />
                <rect x={80 + i * 106} y={138 + (i % 2) * 26} width="42" height="4" rx="1" fill="#8E8E93" fillOpacity="0.4" />
                <rect x={80 + i * 106} y={152 + (i % 2) * 26} width="50" height="4" rx="1" fill="#8E8E93" fillOpacity="0.25" />
              </g>
            ))}
            <text x="64" y="302" fill="#8E8E93" fontSize="10.5" fontFamily="Fira Code, monospace">ADMIN · HOD · FACULTY · DEO · STUDENT</text>
          </>
        )}
      </svg>

      <span className="font-code absolute left-4 top-3.5 z-20 text-[12px] text-[#F5F5F7]/70">
        {index}
      </span>
    </div>
  );
}
