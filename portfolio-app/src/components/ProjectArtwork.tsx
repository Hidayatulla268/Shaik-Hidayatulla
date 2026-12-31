import type { ProjectArtId } from '../data/projects';

interface Props {
  art: ProjectArtId;
  index: string;
}

/**
 * Timeless 16:9 editorial SVG plates crafted in Midnight Navy (#0F172A), Deep Slate (#1E293B) & Champagne Gold (#D4AF37).
 */
export function ProjectArtwork({ art, index }: Props) {
  return (
    <div className="relative aspect-video w-full overflow-hidden bg-[#0F172A]">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 68% at 72% 38%, rgba(212,175,55,0.09) 0%, rgba(30,41,59,0.45) 56%, #0F172A 100%)',
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(203,213,225,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(203,213,225,0.12) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      <svg
        viewBox="0 0 640 360"
        className="relative z-10 h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.025]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {art === 'rescuelink' && (
          <>
            <circle cx="430" cy="175" r="118" stroke="#D4AF37" strokeOpacity="0.28" strokeWidth="1.2" />
            <circle cx="430" cy="175" r="80" stroke="#D4AF37" strokeOpacity="0.44" strokeWidth="1.2" strokeDasharray="6 6" />
            <circle cx="430" cy="175" r="42" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1" />
            <path d="M120 276 L250 220 L345 190 L430 175 L540 110" stroke="#D4AF37" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M180 96 L290 140 L430 175 L515 260" stroke="#CBD5E1" strokeOpacity="0.28" strokeWidth="1.4" strokeDasharray="5 5" />
            <circle cx="250" cy="220" r="5" fill="#FFFFFF" />
            <circle cx="345" cy="190" r="4.5" fill="#D4AF37" />
            <circle cx="430" cy="175" r="8.5" fill="#D4AF37" />
            <circle cx="540" cy="110" r="4.5" fill="#FFFFFF" fillOpacity="0.7" />
            <rect x="44" y="232" width="166" height="72" rx="4" fill="#1E293B" stroke="#334155" />
            <text x="60" y="260" fill="#FFFFFF" fontSize="13" fontFamily="DM Sans, sans-serif" fontWeight="500" letterSpacing="1">112 · 108 · 101</text>
            <text x="60" y="282" fill="#D4AF37" fontSize="10" fontFamily="DM Sans, sans-serif" letterSpacing="1.4">CORRIDOR DISPATCH</text>
          </>
        )}

        {art === 'cybertrace' && (
          <>
            <path d="M445 66 L525 102 L525 186 C525 240 486 278 445 298 C404 278 365 240 365 186 L365 102 Z" fill="#1E293B" stroke="#D4AF37" strokeWidth="1.6" />
            <path d="M445 96 L498 120 L498 180 C498 218 472 246 445 262 C418 246 392 218 392 180 L392 120 Z" stroke="#D4AF37" strokeOpacity="0.4" strokeWidth="1.2" />
            <path d="M120 120 L230 165 L310 130 L392 175" stroke="#D4AF37" strokeWidth="1.8" />
            <path d="M150 245 L245 220 L310 130" stroke="#CBD5E1" strokeOpacity="0.28" strokeWidth="1.3" strokeDasharray="4 4" />
            <path d="M230 165 L285 265 L380 225" stroke="#D4AF37" strokeOpacity="0.5" strokeWidth="1.3" />
            {[[120, 120], [230, 165], [310, 130], [150, 245], [245, 220], [285, 265], [445, 175]].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={i === 6 ? 8 : 4.5} fill={i === 6 ? '#D4AF37' : '#FFFFFF'} />
            ))}
            <text x="52" y="84" fill="#D4AF37" fontSize="11" fontFamily="DM Sans, sans-serif" letterSpacing="1.8">PS-26183 · I4C</text>
            <text x="52" y="294" fill="#CBD5E1" fontSize="10.5" fontFamily="DM Sans, sans-serif" letterSpacing="1.4">CRYPTO &amp; UPI GRAPH</text>
          </>
        )}

        {art === 'dharanidrishti' && (
          <>
            <path d="M40 250 Q170 210 260 225 T460 155 T610 120" stroke="#CBD5E1" strokeOpacity="0.22" strokeWidth="1.4" />
            <path d="M40 280 Q190 240 280 248 T480 185 T610 155" stroke="#D4AF37" strokeOpacity="0.38" strokeWidth="1.4" />
            {[
              { y: 86, w: 200, pos: true, label: 'LITIGATION' },
              { y: 122, w: 150, pos: true, label: 'VALUATION' },
              { y: 158, w: 112, pos: false, label: 'COMPENSATION' },
              { y: 194, w: 86, pos: true, label: 'CLEARANCE' },
            ].map((b, i) => (
              <g key={i}>
                <text x="52" y={b.y + 13} fill="#CBD5E1" fontSize="10" fontFamily="DM Sans, sans-serif" letterSpacing="1.2">{b.label}</text>
                <rect x="176" y={b.y} width={b.w} height="17" rx="2" fill={b.pos ? '#D4AF37' : '#334155'} />
              </g>
            ))}
            <text x="415" y="294" fill="#FFFFFF" fontSize="11" fontFamily="DM Sans, sans-serif" letterSpacing="1.4">SHAP · XGBOOST</text>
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
                  width="10"
                  height={h}
                  rx="2"
                  fill={i % 3 === 0 ? '#D4AF37' : '#CBD5E1'}
                  fillOpacity={i % 3 === 0 ? 0.92 : 0.24}
                />
              );
            })}
            <rect x="52" y="54" width="64" height="64" rx="4" fill="#1E293B" stroke="#334155" />
            <rect x="64" y="66" width="15" height="15" fill="#FFFFFF" fillOpacity="0.88" />
            <rect x="89" y="66" width="15" height="15" fill="#D4AF37" />
            <rect x="64" y="91" width="15" height="15" fill="#D4AF37" />
            <rect x="89" y="91" width="15" height="15" fill="#CBD5E1" fillOpacity="0.35" />
            <text x="52" y="292" fill="#CBD5E1" fontSize="10.5" fontFamily="DM Sans, sans-serif" letterSpacing="1.5">MEET ADD-ON · LIVE Q&amp;A</text>
          </>
        )}

        {art === 'finpulse' && (
          <>
            <path d="M56 260 L145 215 L220 232 L305 162 L390 184 L485 112 L584 90" stroke="#D4AF37" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M56 260 L145 215 L220 232 L305 162 L390 184 L485 112 L584 90 L584 285 L56 285 Z" fill="url(#fpGold)" />
            <defs>
              <linearGradient id="fpGold" x1="0" y1="90" x2="0" y2="285" gradientUnits="userSpaceOnUse">
                <stop stopColor="#D4AF37" stopOpacity="0.28" />
                <stop offset="1" stopColor="#0F172A" stopOpacity="0" />
              </linearGradient>
            </defs>
            <circle cx="485" cy="112" r="6" fill="#FFFFFF" stroke="#D4AF37" strokeWidth="2.4" />
            <text x="56" y="78" fill="#FFFFFF" fontSize="26" fontFamily="Playfair Display, serif" fontWeight="700">INR / Day</text>
            <text x="56" y="102" fill="#D4AF37" fontSize="10.5" fontFamily="DM Sans, sans-serif" letterSpacing="1.4">BURN PACE · UPI · APK</text>
          </>
        )}

        {art === 'originflow' && (
          <>
            <circle cx="320" cy="180" r="108" stroke="#D4AF37" strokeOpacity="0.34" strokeWidth="1.2" strokeDasharray="8 6" />
            <circle cx="320" cy="180" r="62" fill="#1E293B" stroke="#D4AF37" strokeWidth="1.6" />
            <circle cx="320" cy="180" r="13" fill="#D4AF37" />
            {[[320, 72], [428, 180], [320, 288], [212, 180]].map(([x, y], i) => (
              <g key={i}>
                <circle cx={x} cy={y} r="15" fill="#1E293B" stroke="#334155" strokeWidth="1.6" />
                <circle cx={x} cy={y} r="4" fill="#D4AF37" />
              </g>
            ))}
            <text x="48" y="64" fill="#D4AF37" fontSize="10.5" fontFamily="DM Sans, sans-serif" letterSpacing="1.5">KOTLIN · COMPOSE</text>
            <text x="448" y="302" fill="#CBD5E1" fontSize="10.5" fontFamily="DM Sans, sans-serif" letterSpacing="1.5">INTENT-WHEEL</text>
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
                  fill="#1E293B"
                  stroke={i === 2 ? '#D4AF37' : '#334155'}
                  strokeWidth={i === 2 ? 1.8 : 1.2}
                />
                <rect x={80 + i * 106} y={118 + (i % 2) * 26} width="54" height="5" rx="1" fill={i === 2 ? '#D4AF37' : '#FFFFFF'} fillOpacity={i === 2 ? 0.95 : 0.38} />
                <rect x={80 + i * 106} y={138 + (i % 2) * 26} width="42" height="4" rx="1" fill="#CBD5E1" fillOpacity="0.4" />
                <rect x={80 + i * 106} y={152 + (i % 2) * 26} width="50" height="4" rx="1" fill="#CBD5E1" fillOpacity="0.25" />
              </g>
            ))}
            <text x="64" y="302" fill="#CBD5E1" fontSize="10.5" fontFamily="DM Sans, sans-serif" letterSpacing="1.4">ADMIN · HOD · FACULTY · DEO · STUDENT</text>
          </>
        )}
      </svg>

      <span className="font-kicker absolute left-4 top-3.5 z-20 text-[11px]">
        {index}
      </span>
    </div>
  );
}
