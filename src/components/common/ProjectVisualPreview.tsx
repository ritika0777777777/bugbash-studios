import { ProjectCaseStudy } from '../../data/projects';

export function ProjectVisualPreview({
  project,
  compact = false,
}: {
  project: ProjectCaseStudy;
  compact?: boolean;
}) {
  return (
    <div
      className={`relative w-full overflow-hidden bg-[#0D0D0D] ${
        compact ? 'aspect-[16/10]' : 'aspect-[16/10]'
      }`}
    >
      {/* Ambient architectural background */}
      <div
        className="absolute inset-0 opacity-90 transition-transform duration-700 ease-out group-hover:scale-105"
        style={{
          background:
            'radial-gradient(circle at 72% 28%, rgba(214,180,106,0.16) 0%, rgba(25,25,25,0.68) 42%, rgba(9,9,9,1) 82%)',
        }}
      />
      <div className="architectural-grid absolute inset-0 opacity-45" />

      {/* Bespoke Art-Directed SVG Composition per project */}
      {project.accentType === 'horology-atelier' && (
        <svg
          viewBox="0 0 640 400"
          className="relative z-10 h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="goldHorology" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E6CC8E" />
              <stop offset="50%" stopColor="#D6B46A" />
              <stop offset="100%" stopColor="#7A612E" />
            </linearGradient>
          </defs>
          <circle cx="320" cy="200" r="134" fill="none" stroke="rgba(214,180,106,0.22)" strokeWidth="1" />
          <circle cx="320" cy="200" r="108" fill="#111111" stroke="url(#goldHorology)" strokeWidth="2.5" />
          <circle cx="320" cy="200" r="92" fill="none" stroke="rgba(216,216,216,0.25)" strokeWidth="0.75" strokeDasharray="3 6" />
          <circle cx="320" cy="200" r="38" fill="none" stroke="#D6B46A" strokeWidth="1.25" />
          <line x1="320" y1="200" x2="320" y2="124" stroke="#F5F0E6" strokeWidth="2" strokeLinecap="round" />
          <line x1="320" y1="200" x2="378" y2="232" stroke="#D6B46A" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="320" cy="200" r="5" fill="#D6B46A" />
          <text x="320" y="156" textAnchor="middle" fill="#A6A6A6" fontSize="9" letterSpacing="4" fontFamily="Manrope">
            TOURBILLON CAL. 09
          </text>
          <rect x="44" y="38" width="154" height="28" rx="2" fill="rgba(25,25,25,0.88)" stroke="rgba(214,180,106,0.28)" />
          <text x="121" y="56" textAnchor="middle" fill="#D6B46A" fontSize="9" letterSpacing="2.4" fontFamily="Manrope">
            REAL-TIME WEBGL
          </text>
        </svg>
      )}

      {project.accentType === 'gold-vault' && (
        <svg
          viewBox="0 0 640 400"
          className="relative z-10 h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
          aria-hidden="true"
        >
          <rect x="64" y="58" width="512" height="284" rx="10" fill="#121212" stroke="rgba(214,180,106,0.28)" />
          <line x1="64" y1="104" x2="576" y2="104" stroke="rgba(214,180,106,0.16)" />
          <circle cx="94" cy="81" r="4" fill="#D6B46A" />
          <circle cx="110" cy="81" r="4" fill="#444444" />
          <circle cx="126" cy="81" r="4" fill="#333333" />
          <text x="150" y="85" fill="#A6A6A6" fontSize="10" letterSpacing="2.5" fontFamily="Manrope">
            MERIDIAN LP TERMINAL · ENCRYPTED
          </text>
          <rect x="92" y="128" width="144" height="72" rx="6" fill="#191919" stroke="rgba(214,180,106,0.22)" />
          <text x="108" y="152" fill="#A6A6A6" fontSize="9" letterSpacing="1.5">AUM ALLOCATION</text>
          <text x="108" y="182" fill="#F5F0E6" fontSize="22" fontWeight="600" fontFamily="Space Grotesk">₹1,480 Cr</text>
          <rect x="252" y="128" width="296" height="184" rx="6" fill="#151515" stroke="rgba(214,180,106,0.18)" />
          <path
            d="M 274 274 C 316 268, 340 228, 380 232 C 422 236, 452 178, 526 160"
            fill="none"
            stroke="#D6B46A"
            strokeWidth="2.5"
          />
          <path
            d="M 274 288 C 324 280, 360 258, 405 260 C 446 262, 480 225, 526 212"
            fill="none"
            stroke="#D8D8D8"
            strokeOpacity="0.38"
            strokeWidth="1.5"
          />
          <rect x="92" y="216" width="144" height="96" rx="6" fill="#191919" stroke="rgba(214,180,106,0.18)" />
          <text x="108" y="242" fill="#D6B46A" fontSize="10" letterSpacing="1.5">NET IRR</text>
          <text x="108" y="276" fill="#F5F0E6" fontSize="24" fontWeight="600" fontFamily="Space Grotesk">+28.4%</text>
        </svg>
      )}

      {project.accentType === 'kinetic-sphere' && (
        <svg
          viewBox="0 0 640 400"
          className="relative z-10 h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
          aria-hidden="true"
        >
          <ellipse cx="320" cy="200" rx="178" ry="62" transform="rotate(-18 320 200)" fill="none" stroke="rgba(214,180,106,0.45)" strokeWidth="1.2" />
          <ellipse cx="320" cy="200" rx="178" ry="62" transform="rotate(24 320 200)" fill="none" stroke="rgba(216,216,216,0.3)" strokeWidth="1" />
          <ellipse cx="320" cy="200" rx="126" ry="126" fill="none" stroke="rgba(214,180,106,0.22)" strokeDasharray="4 8" />
          <polygon points="320,126 384,200 320,274 256,200" fill="#151515" stroke="#D6B46A" strokeWidth="1.8" />
          <circle cx="486" cy="142" r="5" fill="#D6B46A" />
          <circle cx="156" cy="252" r="4" fill="#D8D8D8" />
          <circle cx="388" cy="296" r="4" fill="#D6B46A" />
          <text x="320" y="348" textAnchor="middle" fill="#A6A6A6" fontSize="10" letterSpacing="4" fontFamily="Manrope">
            28 GLOBAL EDGE CLUSTERS · 11ms P99
          </text>
        </svg>
      )}

      {project.accentType === 'monolith-grid' && (
        <svg
          viewBox="0 0 640 400"
          className="relative z-10 h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
          aria-hidden="true"
        >
          <rect x="88" y="54" width="196" height="292" rx="4" fill="#151515" stroke="rgba(214,180,106,0.35)" />
          <rect x="108" y="76" width="156" height="196" fill="#0B0B0B" stroke="rgba(216,216,216,0.16)" />
          <path d="M186 112 L222 216 L150 216 Z" fill="none" stroke="#D6B46A" strokeWidth="1.5" />
          <text x="108" y="302" fill="#F5F0E6" fontSize="13" fontFamily="Space Grotesk">NOIR SILK COAT</text>
          <text x="108" y="324" fill="#D6B46A" fontSize="11" fontFamily="Manrope">₹1,45,000 · BESPOKE</text>
          <rect x="314" y="84" width="238" height="232" rx="4" fill="#121212" stroke="rgba(214,180,106,0.22)" />
          <text x="342" y="132" fill="#A6A6A6" fontSize="10" letterSpacing="3">MAISON VESPERA</text>
          <text x="342" y="170" fill="#F5F0E6" fontSize="22" fontFamily="Space Grotesk">AUTUMN / WINTER</text>
          <line x1="342" y1="196" x2="480" y2="196" stroke="rgba(214,180,106,0.35)" />
          <rect x="342" y="226" width="152" height="36" rx="2" fill="#D6B46A" />
          <text x="418" y="248" textAnchor="middle" fill="#090909" fontSize="10" fontWeight="700" letterSpacing="2">
            PRIVATE FITTING
          </text>
        </svg>
      )}

      {project.accentType === 'sovereign-portal' && (
        <svg
          viewBox="0 0 640 400"
          className="relative z-10 h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
          aria-hidden="true"
        >
          <path d="M 96 276 Q 320 96 544 176" fill="none" stroke="#D6B46A" strokeWidth="2" strokeDasharray="5 5" />
          <circle cx="96" cy="276" r="6" fill="#D6B46A" />
          <circle cx="544" cy="176" r="6" fill="#F5F0E6" />
          <text x="96" y="308" fill="#F5F0E6" fontSize="11" letterSpacing="2" fontFamily="Manrope">BOM · MUMBAI</text>
          <text x="454" y="152" fill="#D6B46A" fontSize="11" letterSpacing="2" fontFamily="Manrope">GVA · GENEVA</text>
          <rect x="176" y="224" width="288" height="92" rx="6" fill="#151515" stroke="rgba(214,180,106,0.3)" />
          <text x="200" y="256" fill="#A6A6A6" fontSize="9" letterSpacing="2.5">GULFSTREAM G650ER · READY</text>
          <text x="200" y="286" fill="#F5F0E6" fontSize="18" fontFamily="Space Grotesk">FLIGHT TIME 08H 40M</text>
        </svg>
      )}

      {project.accentType === 'neural-console' && (
        <svg
          viewBox="0 0 640 400"
          className="relative z-10 h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
          aria-hidden="true"
        >
          <rect x="76" y="64" width="488" height="272" rx="8" fill="#121212" stroke="rgba(214,180,106,0.24)" />
          {[0, 1, 2, 3].map((row) => (
            <g key={row}>
              <rect
                x="104"
                y={104 + row * 52}
                width="432"
                height="38"
                rx="4"
                fill="#191919"
                stroke={row === 1 ? 'rgba(214,180,106,0.48)' : 'rgba(216,216,216,0.1)'}
              />
              <circle cx="126" cy={123 + row * 52} r="4" fill={row === 1 ? '#D6B46A' : '#D8D8D8'} />
              <rect x="148" y={118 + row * 52} width="160" height="8" rx="2" fill="rgba(245,240,230,0.28)" />
              <rect x="444" y={116 + row * 52} width="72" height="14" rx="2" fill={row === 1 ? 'rgba(214,180,106,0.22)' : 'rgba(255,255,255,0.06)'} />
            </g>
          ))}
        </svg>
      )}

      {/* Subtle corner badge */}
      <div className="absolute bottom-4 left-4 z-20 flex items-center gap-2 rounded-full border border-[rgba(214,180,106,0.26)] bg-[#090909]/80 px-3 py-1 backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-[#D6B46A]" />
        <span className="font-manrope text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F5F0E6]">
          {project.category}
        </span>
      </div>
    </div>
  );
}
