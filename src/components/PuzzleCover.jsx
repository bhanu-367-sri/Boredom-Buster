import React from 'react';

/**
 * Illustrated pastel SVG covers matching the 6 Brain Puzzles & Riddles cards
 */
export default function PuzzleCover({ puzzleId, className = 'w-full h-full' }) {
  switch (puzzleId) {
    case 'daily-riddles':
      return (
        <svg viewBox="0 0 360 164" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ridBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFE6DC" />
              <stop offset="50%" stopColor="#FFF5F0" />
              <stop offset="100%" stopColor="#FCE7F3" />
            </linearGradient>
          </defs>
          <rect width="360" height="164" fill="url(#ridBg)" />
          {/* Glowing lightbulb */}
          <circle cx="76" cy="74" r="38" fill="#FFE680" opacity="0.35" />
          <path d="M56 68C56 50 96 50 96 68C96 80 88 86 86 96H66C64 86 56 80 56 68Z" fill="#FFE873" stroke="#1E1B3A" strokeWidth="2.4" strokeLinejoin="round" />
          <rect x="66" y="96" width="20" height="10" rx="3" fill="#B8C0D4" stroke="#1E1B3A" strokeWidth="2" />
          <path d="M76 34V24M44 48L36 42M108 48L116 42" stroke="#F5B229" strokeWidth="3" strokeLinecap="round" />
          {/* Speech bubble with riddle */}
          <rect x="122" y="42" width="122" height="72" rx="18" fill="#FFFFFF" stroke="#E5D6DF" strokeWidth="2" />
          <polygon points="122,74 108,82 124,90" fill="#FFFFFF" />
          <text x="183" y="68" textAnchor="middle" fill="#1E1B3A" fontSize="11.5" fontWeight="700" fontFamily="Nunito, sans-serif">
            I have keys but
          </text>
          <text x="183" y="84" textAnchor="middle" fill="#1E1B3A" fontSize="11.5" fontWeight="700" fontFamily="Nunito, sans-serif">
            no locks.
          </text>
          <text x="183" y="100" textAnchor="middle" fill="#5E37A6" fontSize="11" fontWeight="800" fontFamily="Nunito, sans-serif">
            What am I? 🔑
          </text>
          {/* Parchment scroll with question mark */}
          <g transform="translate(284 82) rotate(10)">
            <rect x="-28" y="-36" width="56" height="72" rx="8" fill="#F5D3A8" stroke="#8E6338" strokeWidth="2" />
            <rect x="-34" y="-42" width="68" height="12" rx="6" fill="#E3B37B" stroke="#8E6338" strokeWidth="2" />
            <rect x="-34" y="30" width="68" height="12" rx="6" fill="#E3B37B" stroke="#8E6338" strokeWidth="2" />
            <text x="0" y="14" textAnchor="middle" fill="#9E5E1E" fontSize="34" fontWeight="700" fontFamily="Fredoka, sans-serif">
              ?
            </text>
          </g>
          {/* Floating colorful question marks */}
          <text x="252" y="38" fill="#D9534F" fontSize="22" fontWeight="700" fontFamily="Fredoka, sans-serif" transform="rotate(-12 252 38)">?</text>
          <text x="322" y="138" fill="#9B6BE8" fontSize="20" fontWeight="700" fontFamily="Fredoka, sans-serif" transform="rotate(14 322 138)">?</text>
        </svg>
      );

    case 'jigsaw-puzzles':
      return (
        <svg viewBox="0 0 360 164" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
          <rect width="360" height="164" fill="#FFF7DC" />
          {/* Loose stray puzzle pieces */}
          <rect x="34" y="88" width="38" height="38" rx="7" fill="#A5D89B" stroke="#538A4C" strokeWidth="2" transform="rotate(-16 53 107)" />
          <rect x="292" y="68" width="38" height="38" rx="7" fill="#8CC5A8" stroke="#457D63" strokeWidth="2" transform="rotate(18 311 87)" />
          {/* Centered autumn fox puzzle frame */}
          <g transform="translate(88 18)">
            <rect width="184" height="128" rx="12" fill="#F2DEC4" stroke="#8E6444" strokeWidth="2.5" />
            <clipPath id="jigFoxClip">
              <rect x="2" y="2" width="180" height="124" rx="10" />
            </clipPath>
            <g clipPath="url(#jigFoxClip)">
              {/* Autumn trees backdrop */}
              <rect width="184" height="128" fill="#F9E5B4" />
              <circle cx="28" cy="36" r="42" fill="#E68A5C" />
              <circle cx="158" cy="30" r="46" fill="#F0B85A" />
              <rect y="94" width="184" height="36" fill="#8CB87A" />
              <rect x="22" y="50" width="14" height="58" fill="#7D543A" />
              <rect x="148" y="46" width="14" height="62" fill="#7D543A" />
              {/* Cute autumn fox */}
              <g transform="translate(92 84)">
                <ellipse cx="18" cy="12" rx="20" ry="9" transform="rotate(-18 18 12)" fill="#F2854B" stroke="#1E1B3A" strokeWidth="1.6" />
                <ellipse cx="0" cy="8" rx="16" ry="14" fill="#F2854B" stroke="#1E1B3A" strokeWidth="1.6" />
                <ellipse cx="-14" cy="-12" rx="17" ry="14" fill="#FF9457" stroke="#1E1B3A" strokeWidth="1.8" />
                <polygon points="-28,-18 -26,-36 -12,-24" fill="#FF9457" stroke="#1E1B3A" strokeWidth="1.6" strokeLinejoin="round" />
                <polygon points="-4,-22 4,-36 6,-18" fill="#FF9457" stroke="#1E1B3A" strokeWidth="1.6" strokeLinejoin="round" />
                <ellipse cx="-14" cy="-4" rx="11" ry="6" fill="#FFF7EB" />
                <circle cx="-19" cy="-12" r="2.2" fill="#1E1B3A" />
                <circle cx="-9" cy="-12" r="2.2" fill="#1E1B3A" />
                <circle cx="-14" cy="-6" r="2.8" fill="#1E1B3A" />
              </g>
              {/* Jigsaw grid overlay lines */}
              <path d="M62 0V128M124 0V128M0 64H184" stroke="#6E4E37" strokeWidth="1.6" opacity="0.55" />
            </g>
          </g>
          {/* Top-right floating puzzle piece */}
          <rect x="268" y="16" width="32" height="32" rx="6" fill="#F7B267" stroke="#9C5F27" strokeWidth="1.8" transform="rotate(-12 284 32)" />
        </svg>
      );

    case 'word-search':
      return (
        <svg viewBox="0 0 360 164" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
          <rect width="360" height="164" fill="#EAF8FA" />
          {/* Word search board */}
          <rect x="92" y="14" width="176" height="136" rx="12" fill="#FFFFFF" stroke="#CFDCE0" strokeWidth="2" />
          {/* Highlighted word bands */}
          <rect x="148" y="42" width="98" height="16" rx="8" fill="#CBE7FF" />
          <rect x="114" y="61" width="118" height="16" rx="8" fill="#FFEAA0" />
          <rect x="102" y="96" width="118" height="16" rx="8" fill="#E4D9FB" />
          {/* Crisp sample letters */}
          {[
            'P A C B V N I T',
            'Q R R B R A I N',
            'P P U Z Z L E E',
            'V A R D Z L F G',
            'R I D D L E E S',
            'U N F L L N K M',
            'F U N D E R L G',
          ].map((row, idx) => (
            <text
              key={idx}
              x="180"
              y={34 + idx * 18.2}
              textAnchor="middle"
              fill="#1E1B3A"
              fontSize="11.5"
              fontWeight="700"
              letterSpacing="1.8"
              fontFamily="Nunito, monospace"
            >
              {row}
            </text>
          ))}
          {/* Pencil top-right */}
          <g transform="translate(274 44) rotate(42)">
            <rect x="-6" y="-22" width="12" height="36" rx="2" fill="#FFD35C" stroke="#1E1B3A" strokeWidth="1.6" />
            <rect x="-6" y="-28" width="12" height="8" rx="2" fill="#FF9EC2" stroke="#1E1B3A" strokeWidth="1.6" />
            <polygon points="-6,14 6,14 0,26" fill="#FFE8C2" stroke="#1E1B3A" strokeWidth="1.6" strokeLinejoin="round" />
          </g>
          {/* Magnifying glass bottom-right */}
          <g transform="translate(262 110) rotate(-32)">
            <line x1="0" y1="22" x2="0" y2="44" stroke="#6E4E37" strokeWidth="7" strokeLinecap="round" />
            <circle cx="0" cy="0" r="21" fill="#FFFFFF" opacity="0.55" stroke="#5A6382" strokeWidth="4" />
          </g>
        </svg>
      );

    case 'logic-grid':
      return (
        <svg viewBox="0 0 360 164" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
          <rect width="360" height="164" fill="#F2EDFC" />
          {/* Cute gears */}
          <circle cx="72" cy="112" r="20" fill="#CFC6E8" stroke="#8C80AD" strokeWidth="3" strokeDasharray="6 4" />
          <circle cx="294" cy="48" r="18" fill="#CFC6E8" stroke="#8C80AD" strokeWidth="3" strokeDasharray="6 4" />
          {/* Deduction matrix */}
          <rect x="116" y="22" width="146" height="122" rx="10" fill="#FFFFFF" stroke="#BDB2DA" strokeWidth="2" />
          {/* Grid lines */}
          {[148, 178, 208, 238].map((lx) => (
            <line key={lx} x1={lx} y1="22" x2={lx} y2="144" stroke="#DDD6F0" strokeWidth="1.6" />
          ))}
          {[54, 84, 114].map((ly) => (
            <line key={ly} x1="116" y1={ly} x2="262" y2={ly} stroke="#DDD6F0" strokeWidth="1.6" />
          ))}
          {/* Top icons */}
          <text x="163" y="43" textAnchor="middle" fontSize="14">🐱</text>
          <text x="193" y="43" textAnchor="middle" fontSize="14">💧</text>
          <text x="223" y="43" textAnchor="middle" fontSize="14">🐥</text>
          <text x="250" y="43" textAnchor="middle" fontSize="14">🐶</text>
          {/* Left row icons */}
          <text x="132" y="73" textAnchor="middle" fontSize="14">👧</text>
          <text x="132" y="103" textAnchor="middle" fontSize="14">👦</text>
          <text x="132" y="133" textAnchor="middle" fontSize="14">👩</text>
          {/* Green checkmarks & question marks */}
          <text x="163" y="75" textAnchor="middle" fill="#45BE86" fontSize="16" fontWeight="800">✓</text>
          <text x="223" y="75" textAnchor="middle" fill="#45BE86" fontSize="16" fontWeight="800">✓</text>
          <text x="193" y="105" textAnchor="middle" fill="#45BE86" fontSize="16" fontWeight="800">✓</text>
          <text x="163" y="135" textAnchor="middle" fill="#45BE86" fontSize="16" fontWeight="800">✓</text>
          <text x="250" y="105" textAnchor="middle" fill="#7D729E" fontSize="15" fontWeight="800">?</text>
          <text x="223" y="135" textAnchor="middle" fill="#7D729E" fontSize="15" fontWeight="800">?</text>
          {/* Clue speech card */}
          <rect x="38" y="46" width="56" height="36" rx="8" fill="#FFFFFF" stroke="#CFC6E8" strokeWidth="1.8" />
          <text x="58" y="70" textAnchor="middle" fill="#6F6592" fontSize="18" fontWeight="800">?</text>
        </svg>
      );

    case 'maze-escape':
      return (
        <svg viewBox="0 0 360 164" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="mazeBg" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#CBEFDE" />
              <stop offset="50%" stopColor="#EBF5FF" />
              <stop offset="100%" stopColor="#D6CCFA" />
            </linearGradient>
          </defs>
          <rect width="360" height="164" fill="url(#mazeBg)" />
          {/* Labyrinth box */}
          <rect x="92" y="18" width="176" height="128" rx="12" fill="#E3F2F8" stroke="#75A9B8" strokeWidth="4" />
          {/* Winding maze walls */}
          <path
            d="M92 52H144M172 18V66H122M206 42H268M124 88H212V114H154M240 68V122H192M92 118H134"
            stroke="#7FA8BD"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          {/* Solution arrow path */}
          <path
            d="M84 36H156V82H228V60H284"
            stroke="#FF9E6B"
            strokeWidth="4"
            strokeDasharray="6 4"
            fill="none"
            strokeLinecap="round"
          />
          {/* Cute explorer left */}
          <g transform="translate(46 92)">
            <circle cx="0" cy="-14" r="10" fill="#F2BEA0" stroke="#1E1B3A" strokeWidth="1.8" />
            <path d="M-12 -18Q0 -28 12 -18Z" fill="#C9A277" stroke="#1E1B3A" strokeWidth="1.6" />
            <rect x="-8" y="-4" width="16" height="24" rx="6" fill="#77B58C" stroke="#1E1B3A" strokeWidth="1.8" />
          </g>
          {/* Golden trophy right */}
          <g transform="translate(310 62)">
            <circle cx="0" cy="0" r="24" fill="#FFE684" opacity="0.45" />
            <path d="M-14 -14H14V0C14 10 -14 10 -14 0Z" fill="#FFD15C" stroke="#A67414" strokeWidth="2" />
            <rect x="-4" y="8" width="8" height="10" fill="#FFD15C" stroke="#A67414" strokeWidth="1.6" />
            <rect x="-12" y="18" width="24" height="6" rx="2" fill="#E6AF24" stroke="#A67414" strokeWidth="1.6" />
          </g>
        </svg>
      );

    case 'matchstick-teasers':
    default:
      return (
        <svg viewBox="0 0 360 164" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
          <rect width="360" height="164" fill="#FFF9EA" />
          {/* Prompt pill */}
          <rect x="64" y="14" width="232" height="28" rx="14" fill="#FFFFFF" stroke="#EADFB8" strokeWidth="1.8" />
          <text x="180" y="32" textAnchor="middle" fill="#1E1B3A" fontSize="11.5" fontWeight="700" fontFamily="Nunito, sans-serif">
            Move 1 matchstick to fix the equation!
          </text>
          {/* Drawn wooden matchsticks: 6 + 4 = 4 */}
          <g transform="translate(46 58)">
            {/* Digit 6 */}
            <rect x="0" y="0" width="38" height="7" rx="3.5" fill="#E0A86E" stroke="#8C592C" strokeWidth="1.2" />
            <circle cx="38" cy="3.5" r="5" fill="#E05A47" />
            <rect x="0" y="7" width="7" height="32" rx="3.5" fill="#E0A86E" stroke="#8C592C" strokeWidth="1.2" />
            <rect x="0" y="39" width="38" height="7" rx="3.5" fill="#E0A86E" stroke="#8C592C" strokeWidth="1.2" />
            <rect x="0" y="46" width="7" height="32" rx="3.5" fill="#E0A86E" stroke="#8C592C" strokeWidth="1.2" />
            <rect x="33" y="46" width="7" height="32" rx="3.5" fill="#E0A86E" stroke="#8C592C" strokeWidth="1.2" />
            <rect x="0" y="76" width="38" height="7" rx="3.5" fill="#E0A86E" stroke="#8C592C" strokeWidth="1.2" />
            {/* Plus sign */}
            <rect x="58" y="39" width="34" height="7" rx="3.5" fill="#E0A86E" stroke="#8C592C" strokeWidth="1.2" />
            <rect x="72" y="25" width="7" height="34" rx="3.5" fill="#E0A86E" stroke="#8C592C" strokeWidth="1.2" />
            {/* Digit 4 */}
            <rect x="110" y="7" width="7" height="32" rx="3.5" fill="#E0A86E" stroke="#8C592C" strokeWidth="1.2" />
            <rect x="110" y="39" width="38" height="7" rx="3.5" fill="#E0A86E" stroke="#8C592C" strokeWidth="1.2" />
            <rect x="142" y="7" width="7" height="32" rx="3.5" fill="#E0A86E" stroke="#8C592C" strokeWidth="1.2" />
            <rect x="142" y="46" width="7" height="32" rx="3.5" fill="#E0A86E" stroke="#8C592C" strokeWidth="1.2" />
            {/* Equals */}
            <rect x="170" y="32" width="30" height="7" rx="3.5" fill="#E0A86E" stroke="#8C592C" strokeWidth="1.2" />
            <rect x="170" y="48" width="30" height="7" rx="3.5" fill="#E0A86E" stroke="#8C592C" strokeWidth="1.2" />
            {/* Digit 4 */}
            <rect x="218" y="7" width="7" height="32" rx="3.5" fill="#E0A86E" stroke="#8C592C" strokeWidth="1.2" />
            <rect x="218" y="39" width="38" height="7" rx="3.5" fill="#E0A86E" stroke="#8C592C" strokeWidth="1.2" />
            <rect x="250" y="7" width="7" height="32" rx="3.5" fill="#E0A86E" stroke="#8C592C" strokeWidth="1.2" />
            <rect x="250" y="46" width="7" height="32" rx="3.5" fill="#E0A86E" stroke="#8C592C" strokeWidth="1.2" />
          </g>
        </svg>
      );
  }
}
