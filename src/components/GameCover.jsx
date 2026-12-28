import React from 'react';

/**
 * Illustrated pastel SVG covers for the 6 Mini Game Arcade cards
 */
export default function GameCover({ gameId, className = 'w-full h-full' }) {
  switch (gameId) {
    case 'whack-a-mole':
      return (
        <svg viewBox="0 0 360 164" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
          <rect width="360" height="164" fill="#E8F9EC" />
          <path d="M0 78Q180 62 360 78V164H0Z" fill="#B5E5B8" />
          {/* Three garden holes */}
          {[
            [86, 126],
            [180, 114],
            [274, 128],
          ].map(([hx, hy], i) => (
            <ellipse key={i} cx={hx} cy={hy} rx="42" ry="15" fill="#7D543A" stroke="#533422" strokeWidth="2.2" />
          ))}
          {/* Cute popping mole center */}
          <g transform="translate(180 86)">
            <rect x="-26" y="-22" width="52" height="50" rx="26" fill="#C48F64" stroke="#533422" strokeWidth="2.4" />
            <circle cx="-9" cy="-4" r="3.4" fill="#1E1B3A" />
            <circle cx="9" cy="-4" r="3.4" fill="#1E1B3A" />
            <ellipse cx="0" cy="4" rx="8" ry="5.5" fill="#FF9FA8" stroke="#533422" strokeWidth="1.5" />
            <circle cx="-17" cy="6" r="4" fill="#FFA8B5" opacity="0.7" />
            <circle cx="17" cy="6" r="4" fill="#FFA8B5" opacity="0.7" />
          </g>
          {/* Peeking mole right */}
          <g transform="translate(274 112)">
            <rect x="-20" y="-12" width="40" height="28" rx="18" fill="#B57E54" stroke="#533422" strokeWidth="2" />
            <circle cx="-7" cy="0" r="2.6" fill="#1E1B3A" />
            <circle cx="7" cy="0" r="2.6" fill="#1E1B3A" />
          </g>
          {/* Soft toy mallet top-left */}
          <g transform="translate(116 48) rotate(-28)">
            <rect x="-4" y="6" width="8" height="36" rx="4" fill="#F2C894" stroke="#6E462D" strokeWidth="1.6" />
            <rect x="-22" y="-12" width="44" height="22" rx="8" fill="#FF8C73" stroke="#8C3626" strokeWidth="2" />
          </g>
          {/* Sparkles */}
          <circle cx="238" cy="44" r="5" fill="#FFD35C" />
          <circle cx="64" cy="42" r="4" fill="#FFFFFF" opacity="0.9" />
          {/* Score badge */}
          <rect x="266" y="16" width="76" height="22" rx="11" fill="#FFFFFF" opacity="0.92" />
          <text x="304" y="31" textAnchor="middle" fill="#1E1B3A" fontSize="11" fontWeight="700" fontFamily="Fredoka, sans-serif">
            30s Timer
          </text>
        </svg>
      );

    case '2048':
      return (
        <svg viewBox="0 0 360 164" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
          <rect width="360" height="164" fill="#FFF8E2" />
          {/* Outer 4x2 playful tile board */}
          <rect x="86" y="16" width="188" height="132" rx="14" fill="#E8DCC4" stroke="#D1C2A4" strokeWidth="2" />
          {[
            [98, 28, '#FFF5E0', '#6E5A42', '2'],
            [142, 28, '#FFE2B3', '#6E4E24', '4'],
            [186, 28, '#FFC294', '#FFFFFF', '8'],
            [230, 28, '#FF9E8A', '#FFFFFF', '16'],
            [98, 72, '#E5D8FC', '#4A2F8C', '64'],
            [142, 72, '#B6E6DF', '#156C63', '256'],
            [186, 72, '#FFE07D', '#6E4D08', '512'],
            [230, 72, '#9B6BE8', '#FFFFFF', '1024'],
          ].map(([x, y, bg, fg, label], idx) => (
            <g key={idx}>
              <rect x={x} y={y} width="38" height="38" rx="8" fill={bg} />
              <text
                x={x + 19}
                y={y + 24}
                textAnchor="middle"
                fill={fg}
                fontSize={label.length > 3 ? '11' : label.length > 2 ? '13' : '15'}
                fontWeight="800"
                fontFamily="Fredoka, sans-serif"
              >
                {label}
              </text>
            </g>
          ))}
          {/* Highlighted 2048 banner pill */}
          <rect x="132" y="116" width="96" height="24" rx="8" fill="#FFC84A" stroke="#1E1B3A" strokeWidth="1.6" />
          <text x="180" y="133" textAnchor="middle" fill="#1E1B3A" fontSize="13" fontWeight="800" fontFamily="Fredoka, sans-serif">
            2048!
          </text>
        </svg>
      );

    case 'endless-jump':
      return (
        <svg viewBox="0 0 360 164" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="dinoSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D7F6EE" />
              <stop offset="100%" stopColor="#FFF9E6" />
            </linearGradient>
          </defs>
          <rect width="360" height="164" fill="url(#dinoSky)" />
          {/* Sun & clouds */}
          <circle cx="294" cy="36" r="16" fill="#FFE07D" />
          <path d="M52 44C60 32 82 32 90 44C98 42 106 46 106 52H44C44 46 48 44 52 44Z" fill="#FFFFFF" />
          <path d="M196 34C202 25 218 25 224 34C230 33 236 36 236 41H190C190 36 193 34 196 34Z" fill="#FFFFFF" opacity="0.9" />
          {/* Ground line */}
          <rect y="124" width="360" height="40" fill="#B6E6CA" />
          <line x1="0" y1="124" x2="360" y2="124" stroke="#368E68" strokeWidth="3" />
          {/* Jumping cute pastel dino */}
          <g transform="translate(106 62)">
            <path d="M-24 34Q-34 24 -28 18L-12 24Z" fill="#45BE86" stroke="#1E1B3A" strokeWidth="2" strokeLinejoin="round" />
            <rect x="-14" y="10" width="34" height="28" rx="12" fill="#52CF95" stroke="#1E1B3A" strokeWidth="2.2" />
            <rect x="4" y="-8" width="28" height="24" rx="8" fill="#52CF95" stroke="#1E1B3A" strokeWidth="2.2" />
            <circle cx="20" cy="1" r="3" fill="#FFFFFF" />
            <circle cx="21" cy="1" r="1.4" fill="#1E1B3A" />
            <rect x="-8" y="34" width="7" height="10" rx="3" fill="#3BA875" stroke="#1E1B3A" strokeWidth="1.6" />
            <rect x="8" y="32" width="7" height="10" rx="3" fill="#3BA875" stroke="#1E1B3A" strokeWidth="1.6" />
          </g>
          {/* Cute motion jump arc */}
          <path d="M62 114Q92 98 112 104" stroke="#368E68" strokeWidth="2.4" strokeDasharray="5 4" fill="none" strokeLinecap="round" />
          {/* Cacti obstacles */}
          <g transform="translate(232 90)">
            <rect x="-7" y="0" width="14" height="34" rx="6" fill="#68BA7B" stroke="#1E1B3A" strokeWidth="1.8" />
            <path d="M-7 16H-14V8" stroke="#68BA7B" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M7 12H14V6" stroke="#68BA7B" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </g>
          <g transform="translate(304 100)">
            <rect x="-6" y="0" width="12" height="24" rx="5" fill="#68BA7B" stroke="#1E1B3A" strokeWidth="1.8" />
          </g>
        </svg>
      );

    case 'simon-says':
      return (
        <svg viewBox="0 0 360 164" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
          <rect width="360" height="164" fill="#F2EDFF" />
          {/* 4 glowing pastel Simon quadrants inside circular ring */}
          <g transform="translate(180 82)">
            <circle cx="0" cy="0" r="64" fill="#1E1B3A" />
            {/* Top-left Mint */}
            <path d="M-56 -4A56 56 0 0 1 -4 -56V-4Z" fill="#5EDBC4" />
            {/* Top-right Coral */}
            <path d="M4 -56A56 56 0 0 1 56 -4H4Z" fill="#FF8E7A" />
            {/* Bottom-left Yellow */}
            <path d="M-4 56A56 56 0 0 1 -56 4H-4Z" fill="#FFE073" />
            {/* Bottom-right Lavender */}
            <path d="M56 4A56 56 0 0 1 4 56V4Z" fill="#B593FA" />
            {/* Center button */}
            <circle cx="0" cy="0" r="22" fill="#FFFFFF" stroke="#1E1B3A" strokeWidth="4" />
            <text x="0" y="5" textAnchor="middle" fill="#1E1B3A" fontSize="11" fontWeight="800" fontFamily="Fredoka, sans-serif">
              PLAY
            </text>
          </g>
          {/* Floating sparkle dots */}
          <circle cx="88" cy="44" r="6" fill="#5EDBC4" opacity="0.7" />
          <circle cx="272" cy="42" r="7" fill="#FF8E7A" opacity="0.7" />
          <circle cx="96" cy="126" r="6" fill="#FFE073" opacity="0.8" />
          <circle cx="268" cy="122" r="5" fill="#B593FA" opacity="0.8" />
        </svg>
      );

    case 'rps':
      return (
        <svg viewBox="0 0 360 164" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
          <rect width="360" height="164" fill="#ECF5FF" />
          {/* Three rounded pastel discs */}
          {[
            [82, 84, '#FFD6C9', '✊', 'Rock'],
            [180, 74, '#D6F5E7', '✋', 'Paper'],
            [278, 84, '#E8DCFC', '✌️', 'Scissors'],
          ].map(([cx, cy, bg, emoji, label], idx) => (
            <g key={idx}>
              <circle cx={cx} cy={cy} r="38" fill={bg} stroke="#1E1B3A" strokeWidth="2.2" />
              <text x={cx} y={cy + 10} textAnchor="middle" fontSize="30">
                {emoji}
              </text>
              <text x={cx} y={cy + 58} textAnchor="middle" fill="#1E1B3A" fontSize="11.5" fontWeight="800" fontFamily="Fredoka, sans-serif">
                {label}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'reaction-test':
    default:
      return (
        <svg viewBox="0 0 360 164" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
          <rect width="360" height="164" fill="#E8FAF2" />
          {/* Speed rings */}
          <circle cx="180" cy="82" r="68" fill="#B4EED6" opacity="0.45" />
          <circle cx="180" cy="82" r="50" fill="#7CE0B8" opacity="0.6" />
          <circle cx="180" cy="82" r="34" fill="#32C48D" stroke="#1E1B3A" strokeWidth="2.4" />
          {/* Lightning bolt */}
          <path
            d="M184 58L166 86H179L175 106L195 78H182L184 58Z"
            fill="#FFE873"
            stroke="#1E1B3A"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Milliseconds pill */}
          <rect x="240" y="24" width="90" height="26" rx="13" fill="#FFFFFF" stroke="#B6E5CE" strokeWidth="1.8" />
          <text x="285" y="41" textAnchor="middle" fill="#146D64" fontSize="12" fontWeight="800" fontFamily="Fredoka, sans-serif">
            218 ms!
          </text>
        </svg>
      );
  }
}
