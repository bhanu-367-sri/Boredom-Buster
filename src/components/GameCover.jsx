import React from 'react';

/**
 * Illustrated pastel SVG covers matching the 6 Mini Game Arcade cards
 */
export default function GameCover({ gameId, className = 'w-full h-full' }) {
  switch (gameId) {
    case 'snake':
      return (
        <svg viewBox="0 0 360 164" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
          {/* Dark arcade border framing checkered pastel board */}
          <rect width="360" height="164" fill="#322C54" />
          <clipPath id="snakeBoardClip">
            <rect x="10" y="10" width="340" height="144" rx="10" />
          </clipPath>
          <g clipPath="url(#snakeBoardClip)">
            <rect x="10" y="10" width="340" height="144" fill="#FFF7E8" />
            {/* Soft checkerboard */}
            {Array.from({ length: 6 }).map((_, r) =>
              Array.from({ length: 12 }).map((__, c) =>
                (r + c) % 2 === 0 ? (
                  <rect
                    key={`${r}-${c}`}
                    x={10 + c * 29}
                    y={10 + r * 25}
                    width="29"
                    height="25"
                    fill="#F5E5CB"
                  />
                ) : null
              )
            )}
            {/* Score badge pill */}
            <rect x="262" y="20" width="76" height="22" rx="11" fill="#FFFFFF" opacity="0.92" />
            <text x="300" y="35" textAnchor="middle" fill="#1E1B3A" fontSize="11" fontWeight="700" fontFamily="Fredoka, sans-serif">
              Score: 120
            </text>
            {/* Friendly green snake */}
            <path
              d="M52 108C76 112 88 74 118 76C146 78 148 118 178 112C206 106 206 58 232 56"
              stroke="#489E4A"
              strokeWidth="26"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M52 108C76 112 88 74 118 76C146 78 148 118 178 112C206 106 206 58 232 56"
              stroke="#82D46A"
              strokeWidth="20"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M58 106C80 108 92 78 118 78C144 78 148 112 178 108C202 104 206 64 228 58"
              stroke="#B2EB8C"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
              opacity="0.7"
            />
            {/* Snake head */}
            <ellipse cx="236" cy="55" rx="18" ry="14" fill="#82D46A" stroke="#367B38" strokeWidth="2.4" />
            <circle cx="242" cy="50" r="3.4" fill="#FFFFFF" stroke="#1E1B3A" strokeWidth="1.2" />
            <circle cx="243" cy="50" r="1.4" fill="#1E1B3A" />
            <path d="M254 57L266 56M262 56L267 52M262 56L267 60" stroke="#FF6B6B" strokeWidth="2" strokeLinecap="round" />
            {/* Apples */}
            {[
              [82, 54],
              [286, 82],
              [312, 126],
            ].map(([ax, ay], i) => (
              <g key={i} transform={`translate(${ax} ${ay})`}>
                <path d="M0 -10Q4 -16 8 -14" stroke="#5A9E4D" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                <circle cx="0" cy="0" r="11" fill="#FF6E66" stroke="#A6342F" strokeWidth="1.8" />
                <circle cx="-3.5" cy="-3.5" r="2.8" fill="#FFB3AD" />
              </g>
            ))}
          </g>
        </svg>
      );

    case 'paint':
      return (
        <svg viewBox="0 0 360 164" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
          <rect width="360" height="164" fill="#E3F5F2" />
          {/* Paint splashes */}
          <circle cx="38" cy="40" r="20" fill="#77D4C8" opacity="0.6" />
          <circle cx="316" cy="48" r="22" fill="#FF9FA8" opacity="0.6" />
          <circle cx="272" cy="24" r="12" fill="#FFE07D" opacity="0.7" />
          {/* Tilted white art paper */}
          <g transform="translate(180 84) rotate(-5)">
            <rect x="-92" y="-58" width="184" height="116" rx="10" fill="#FFFFFF" stroke="#C5D9D5" strokeWidth="2" />
            {/* Rainbow arch on paper */}
            <path d="M-56 20A56 56 0 0 1 56 20" stroke="#FF9999" strokeWidth="10" fill="none" />
            <path d="M-46 20A46 46 0 0 1 46 20" stroke="#FFD97D" strokeWidth="10" fill="none" />
            <path d="M-36 20A36 36 0 0 1 36 20" stroke="#8EE0C8" strokeWidth="10" fill="none" />
            <path d="M-26 20A26 26 0 0 1 26 20" stroke="#A6C8FF" strokeWidth="10" fill="none" />
            {/* Cute painted puppy */}
            <circle cx="0" cy="14" r="20" fill="#FFF7EB" stroke="#8C624A" strokeWidth="2" />
            <ellipse cx="-18" cy="10" rx="8" ry="13" fill="#B57A54" stroke="#6E462D" strokeWidth="1.6" />
            <ellipse cx="18" cy="10" rx="8" ry="13" fill="#B57A54" stroke="#6E462D" strokeWidth="1.6" />
            <circle cx="-7" cy="10" r="2.8" fill="#1E1B3A" />
            <circle cx="7" cy="10" r="2.8" fill="#1E1B3A" />
            <ellipse cx="0" cy="18" rx="4" ry="3" fill="#4A3226" />
          </g>
          {/* Wooden palette left */}
          <g transform="translate(56 106) rotate(-14)">
            <ellipse cx="0" cy="0" rx="42" ry="30" fill="#F2C894" stroke="#8E6338" strokeWidth="2.2" />
            <circle cx="-18" cy="-8" r="6" fill="#FF7C6B" />
            <circle cx="0" cy="-16" r="6" fill="#FFD35C" />
            <circle cx="18" cy="-8" r="6" fill="#63D2C6" />
            <circle cx="-14" cy="12" r="6" fill="#A68CF2" />
            <circle cx="14" cy="12" r="7" fill="#E3F5F2" stroke="#8E6338" strokeWidth="1.4" />
          </g>
          {/* Paint brush right */}
          <g transform="translate(268 78) rotate(36)">
            <rect x="-5" y="-44" width="10" height="58" rx="4" fill="#B57B52" stroke="#5E3C24" strokeWidth="1.6" />
            <rect x="-6" y="10" width="12" height="10" rx="2" fill="#D4D9E2" stroke="#5B6170" strokeWidth="1.4" />
            <path d="M-7 20C-8 34 8 34 7 20Z" fill="#FF8C73" stroke="#A63F2B" strokeWidth="1.4" />
          </g>
          {/* Mini watercolor tray bottom-right */}
          <g transform="translate(284 128) rotate(-8)">
            <rect x="-42" y="-18" width="84" height="36" rx="6" fill="#FFFFFF" stroke="#B6C4D2" strokeWidth="2" />
            {[
              [-30, -8, '#FF8C73'], [-10, -8, '#FFD35C'], [10, -8, '#7AD484'], [30, -8, '#6EC5F5'],
              [-30, 8, '#B693F6'], [-10, 8, '#FF9EC2'], [10, 8, '#5CD1C4'], [30, 8, '#FFA86B'],
            ].map(([x, y, c], i) => (
              <rect key={i} x={x - 7} y={y - 6} width="14" height="12" rx="2" fill={c} />
            ))}
          </g>
        </svg>
      );

    case 'combine-dots':
      return (
        <svg viewBox="0 0 360 164" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
          <rect width="360" height="164" fill="#FFFBF0" />
          {/* Soft pastel stars */}
          <circle cx="88" cy="34" r="10" fill="#FFE082" opacity="0.8" />
          <circle cx="298" cy="40" r="8" fill="#B5E6F5" opacity="0.8" />
          {/* Dotted outline of friendly pastel dinosaur */}
          <path
            d="M114 114L130 92L152 68L182 54L214 48L236 62L228 84L210 100L208 128L188 130L184 110L164 112L158 130L138 128L134 112Z"
            fill="#E3F5F2"
            stroke="#5BA8A6"
            strokeWidth="2.8"
            strokeDasharray="6 5"
            strokeLinejoin="round"
          />
          {/* Cute dinosaur spikes & eye */}
          <path d="M138 82L144 64L156 70M158 64L168 48L178 56M184 52L196 38L206 49" stroke="#C9B2F6" strokeWidth="4" fill="#DFD2FC" strokeLinejoin="round" />
          <circle cx="218" cy="60" r="3" fill="#1E1B3A" />
          {/* Numbered dot nodes */}
          {[
            [114, 114, '10'],
            [130, 92, '9'],
            [152, 68, '8'],
            [182, 54, '1'],
            [214, 48, '2'],
            [236, 62, '3'],
            [228, 84, '4'],
            [210, 100, '5'],
            [208, 128, '6'],
            [164, 112, '7'],
          ].map(([dx, dy, n], i) => (
            <g key={i}>
              <circle cx={dx} cy={dy} r="4.5" fill="#1E1B3A" />
              <text x={dx + 8} y={dy - 6} fontSize="10" fontWeight="700" fill="#5A5373" fontFamily="Fredoka, sans-serif">
                {n}
              </text>
            </g>
          ))}
          {/* Colorful pencil */}
          <g transform="translate(274 92) rotate(42)">
            <rect x="-7" y="-26" width="14" height="44" rx="2" fill="#B693F6" stroke="#1E1B3A" strokeWidth="1.6" />
            <rect x="-7" y="-32" width="14" height="8" rx="2" fill="#FF9EC2" stroke="#1E1B3A" strokeWidth="1.6" />
            <polygon points="-7,18 7,18 0,32" fill="#FFE0A3" stroke="#1E1B3A" strokeWidth="1.6" strokeLinejoin="round" />
          </g>
        </svg>
      );

    case 'brick-buster':
      return (
        <svg viewBox="0 0 360 164" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="bbDark" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1D1A3B" />
              <stop offset="100%" stopColor="#352B61" />
            </linearGradient>
          </defs>
          <rect width="360" height="164" fill="url(#bbDark)" />
          {/* Glowing pastel frame */}
          <rect x="12" y="10" width="336" height="144" rx="10" fill="none" stroke="#9B79F2" strokeWidth="2.4" opacity="0.8" />
          {/* Rainbow bricks */}
          {[
            '#7BC8FF', '#8EE6D4', '#C4B0FF', '#FFB3C6', '#FFE07D',
          ].map((rowColor, r) =>
            Array.from({ length: 8 }).map((_, c) => {
              if (r === 4 && (c === 3 || c === 4)) return null;
              return (
                <rect
                  key={`${r}-${c}`}
                  x={26 + c * 39}
                  y={22 + r * 14}
                  width="34"
                  height="10"
                  rx="3"
                  fill={rowColor}
                  opacity="0.95"
                />
              );
            })
          )}
          {/* Bouncing ball trails */}
          <path d="M104 114Q144 92 178 130" stroke="#FF8EB8" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.6" />
          <path d="M178 130Q214 96 238 66" stroke="#FFE37A" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.85" />
          {/* Glowing ball */}
          <circle cx="240" cy="64" r="14" fill="#FFE684" opacity="0.3" />
          <circle cx="240" cy="64" r="7" fill="#FFF7C4" />
          {/* Glowing paddle */}
          <rect x="142" y="132" width="76" height="11" rx="5.5" fill="#7DE5FF" />
          <rect x="150" y="135" width="60" height="5" rx="2.5" fill="#FFFFFF" opacity="0.9" />
        </svg>
      );

    case 'memory-match':
      return (
        <svg viewBox="0 0 360 164" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
          <rect width="360" height="164" fill="#FFF8DC" />
          {/* Turned over pink side cards */}
          <rect x="-12" y="28" width="52" height="72" rx="8" fill="#F9B8CE" stroke="#DE8EA9" strokeWidth="2" transform="rotate(-12 14 64)" />
          <rect x="320" y="42" width="52" height="72" rx="8" fill="#F9B8CE" stroke="#DE8EA9" strokeWidth="2" transform="rotate(14 346 78)" />
          {/* 4x2 grid of cute animal match cards */}
          {[
            [62, 18, '🐱', '#FFE9E0'],
            [126, 18, '🦁', '#FFF3CF'],
            [190, 18, '🐼', '#EEF3F8'],
            [254, 18, '🐱', '#FFE9E0'],
            [62, 86, '🦁', '#FFF3CF'],
            [126, 86, '🐼', '#EEF3F8'],
            [190, 86, '🐼', '#EEF3F8'],
            [254, 86, '🐰', '#F3ECFF'],
          ].map(([cx, cy, emoji, bg], idx) => (
            <g key={idx}>
              <rect x={cx} y={cy} width="52" height="60" rx="9" fill="#FFFFFF" stroke="#E2D7BD" strokeWidth="2" />
              <rect x={cx + 5} y={cy + 5} width="42" height="50" rx="6" fill={bg} />
              <text x={cx + 26} y={cy + 39} textAnchor="middle" fontSize="24">
                {emoji}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'tic-tac-toe':
    default:
      return (
        <svg viewBox="0 0 360 164" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="tttBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1D2240" />
              <stop offset="100%" stopColor="#2B2E58" />
            </linearGradient>
          </defs>
          <rect width="360" height="164" fill="url(#tttBg)" />
          {/* Grid lines */}
          <line x1="154" y1="22" x2="154" y2="142" stroke="#6AC8F5" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
          <line x1="206" y1="22" x2="206" y2="142" stroke="#6AC8F5" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
          <line x1="102" y1="62" x2="258" y2="62" stroke="#6AC8F5" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
          <line x1="102" y1="102" x2="258" y2="102" stroke="#6AC8F5" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
          {/* X marks */}
          {[
            [128, 42],
            [180, 82],
            [232, 82],
            [128, 122],
          ].map(([x, y], i) => (
            <g key={i} stroke="#B89CFF" strokeWidth="5.5" strokeLinecap="round">
              <line x1={x - 11} y1={y - 11} x2={x + 11} y2={y + 11} />
              <line x1={x + 11} y1={y - 11} x2={x - 11} y2={y + 11} />
            </g>
          ))}
          {/* O marks */}
          {[
            [232, 42],
            [128, 82],
            [232, 122],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="12" fill="none" stroke="#FF9DB8" strokeWidth="5.5" />
          ))}
          {/* Winning diagonal glow */}
          <line x1="116" y1="136" x2="244" y2="28" stroke="#FFE07D" strokeWidth="6" strokeLinecap="round" opacity="0.9" />
          <text x="274" y="88" fill="#FFE07D" fontSize="16" fontWeight="700" fontFamily="Fredoka, sans-serif">
            Winner!
          </text>
        </svg>
      );
  }
}
