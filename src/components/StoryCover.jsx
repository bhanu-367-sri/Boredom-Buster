import React from 'react';

/**
 * Lush layered pastel storybook SVG illustrations (16:7 landscape ratio)
 * unique to each of the 24 short stories.
 */
export default function StoryCover({ coverId, className = 'w-full h-full' }) {
  const renderScene = () => {
    switch (coverId) {
      /* ───────────────── ADVENTURE ───────────────── */
      case 'island':
        return (
          <g>
            <defs>
              <linearGradient id="skyIsland" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#CBEFF8" />
                <stop offset="55%" stopColor="#EAF9F6" />
                <stop offset="100%" stopColor="#FFF6DE" />
              </linearGradient>
              <linearGradient id="seaIsland" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#5EC4CE" />
                <stop offset="100%" stopColor="#3B9FB0" />
              </linearGradient>
            </defs>
            <rect width="360" height="160" fill="url(#skyIsland)" />
            {/* Sun & soft clouds */}
            <circle cx="282" cy="40" r="18" fill="#FFE8A3" opacity="0.9" />
            <path d="M56 38C64 28 84 28 92 38C98 36 108 38 110 44H46C46 40 52 38 56 38Z" fill="#FFFFFF" opacity="0.85" />
            <path d="M180 28C186 21 200 21 206 28C214 27 220 31 220 35H172C173 30 177 28 180 28Z" fill="#FFFFFF" opacity="0.75" />
            {/* Distant green island peak */}
            <path d="M175 104Q208 60 226 52Q240 46 254 68Q274 86 296 104Z" fill="#70B08E" />
            <path d="M226 52Q236 74 252 104H296Q274 86 254 68Q240 46 226 52Z" fill="#5B9778" />
            <ellipse cx="236" cy="103" rx="68" ry="8" fill="#EBD7A0" />
            {/* Ocean */}
            <rect y="103" width="360" height="57" fill="url(#seaIsland)" />
            <path d="M150 116Q185 113 220 116M25 128Q70 124 115 128M235 134Q275 130 318 134" stroke="#B6EEF2" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
            {/* Bamboo raft & sail */}
            <g transform="translate(86 80)">
              {/* Mast & sail */}
              <line x1="36" y1="-28" x2="36" y2="38" stroke="#6E4E37" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M36 -25Q72 -8 66 26H36Z" fill="#FFF7E6" stroke="#B89B74" strokeWidth="1.6" />
              <path d="M36 -20Q58 -4 52 24" stroke="#EED9B3" strokeWidth="1.5" fill="none" />
              {/* Raft logs */}
              <rect x="0" y="34" width="76" height="10" rx="5" fill="#A9744F" stroke="#5E3E29" strokeWidth="1.5" />
              <rect x="6" y="40" width="74" height="8" rx="4" fill="#8E5F3E" stroke="#5E3E29" strokeWidth="1.2" />
              {/* Two tiny adventurers silhouettes */}
              <circle cx="20" cy="16" r="5" fill="#F2B89A" />
              <rect x="15" y="21" width="10" height="14" rx="4" fill="#FF8C69" />
              <circle cx="52" cy="19" r="4.5" fill="#DF9C7B" />
              <rect x="47" y="24" width="10" height="11" rx="4" fill="#45C4B6" />
            </g>
            {/* Framing palm trees left & right */}
            <path d="M-4 160Q18 96 34 38" stroke="#7D543A" strokeWidth="10" strokeLinecap="round" fill="none" />
            <path d="M34 38Q8 26 -6 42M34 38Q26 8 6 10M34 38Q56 14 78 24M34 38Q62 34 74 52" stroke="#4D8F66" strokeWidth="7" strokeLinecap="round" fill="none" />
            <path d="M362 160Q340 94 328 42" stroke="#7D543A" strokeWidth="10" strokeLinecap="round" fill="none" />
            <path d="M328 42Q300 28 286 42M328 42Q310 12 290 16M328 42Q350 18 368 28M328 42Q350 40 366 56" stroke="#4D8F66" strokeWidth="7" strokeLinecap="round" fill="none" />
          </g>
        );

      case 'treehouse':
        return (
          <g>
            <defs>
              <linearGradient id="skyTree" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6E5A9E" />
                <stop offset="50%" stopColor="#C98EB8" />
                <stop offset="100%" stopColor="#FFE1A8" />
              </linearGradient>
            </defs>
            <rect width="360" height="160" fill="url(#skyTree)" />
            {/* Meadow hill */}
            <path d="M0 126Q110 112 220 128T360 122V160H0Z" fill="#5A8F6B" />
            <path d="M0 136Q130 126 260 140T360 132V160H0Z" fill="#467856" />
            {/* Big oak trunk */}
            <path d="M238 148Q248 92 246 40H290Q288 94 306 148Z" fill="#7D533C" />
            <path d="M248 80Q205 64 150 68L146 56Q206 46 250 64Z" fill="#7D533C" />
            <path d="M36 150Q48 90 42 40H78Q74 96 86 150Z" fill="#6F4934" />
            {/* Leafy canopy */}
            <circle cx="52" cy="22" r="52" fill="#4B7B58" />
            <circle cx="118" cy="14" r="46" fill="#5B8F65" />
            <circle cx="204" cy="12" r="52" fill="#4C7D58" />
            <circle cx="288" cy="18" r="58" fill="#3F6E4C" />
            <circle cx="348" cy="24" r="48" fill="#568761" />
            {/* Glowing hanging lanterns */}
            {[
              [84, 62],
              [124, 52],
              [162, 66],
            ].map(([x, y], i) => (
              <g key={i}>
                <line x1={x} y1={y - 24} x2={x} y2={y - 6} stroke="#3B2E4E" strokeWidth="1.4" />
                <circle cx={x} cy={y} r="13" fill="#FFD970" opacity="0.32" />
                <rect x={x - 5} y={y - 6} width="10" height="12" rx="3" fill="#FFE68C" stroke="#6E4E37" strokeWidth="1.2" />
              </g>
            ))}
            {/* Cozy wooden treehouse */}
            <g transform="translate(216 32)">
              <rect x="6" y="28" width="76" height="44" rx="4" fill="#B67B52" stroke="#5E3C26" strokeWidth="2" />
              <polygon points="-2,30 44,2 90,30" fill="#7D4C30" stroke="#4F2E1B" strokeWidth="2" strokeLinejoin="round" />
              {/* Warm glowing window */}
              <rect x="30" y="38" width="22" height="22" rx="3" fill="#FFE896" stroke="#5E3C26" strokeWidth="1.8" />
              <circle cx="41" cy="49" r="24" fill="#FFE17D" opacity="0.22" />
              {/* Ladder */}
              <line x1="22" y1="72" x2="10" y2="112" stroke="#6E482F" strokeWidth="3.5" />
              <line x1="38" y1="72" x2="26" y2="112" stroke="#6E482F" strokeWidth="3.5" />
              {[78, 88, 98, 106].map((ry, idx) => (
                <line key={idx} x1={20 - idx * 3} y1={ry} x2={36 - idx * 3} y2={ry} stroke="#6E482F" strokeWidth="2.5" />
              ))}
            </g>
            {/* Three tiny kids with lanterns */}
            {[
              [124, 114, '#FF9980'],
              [152, 118, '#FFD36B'],
              [180, 115, '#77D6CB'],
            ].map(([x, y, c], idx) => (
              <g key={idx}>
                <circle cx={x} cy={y - 12} r="5.5" fill="#F2BEA0" />
                <rect x={x - 5} y={y - 6} width="10" height="15" rx="4" fill={c} />
                <line x1={x - 3} y1={y + 9} x2={x - 3} y2={y + 18} stroke="#3B2E4E" strokeWidth="2.5" strokeLinecap="round" />
                <line x1={x + 3} y1={y + 9} x2={x + 3} y2={y + 18} stroke="#3B2E4E" strokeWidth="2.5" strokeLinecap="round" />
                <circle cx={x + 8} cy={y} r="7" fill="#FFE484" opacity="0.35" />
                <circle cx={x + 8} cy={y} r="2.8" fill="#FFF3B8" />
              </g>
            ))}
          </g>
        );

      case 'cloudship':
        return (
          <g>
            <defs>
              <linearGradient id="skyCloud" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#9EDAF2" />
                <stop offset="55%" stopColor="#E4F5FC" />
                <stop offset="100%" stopColor="#FFE5D4" />
              </linearGradient>
            </defs>
            <rect width="360" height="160" fill="url(#skyCloud)" />
            {/* Hot air balloons */}
            <g transform="translate(52 38)">
              <ellipse cx="0" cy="0" rx="18" ry="22" fill="#9CE3D8" stroke="#4D8C85" strokeWidth="1.4" />
              <path d="M-8 -18Q0 0 -8 18M8 -18Q0 0 8 18" stroke="#FFFFFF" strokeWidth="2" fill="none" opacity="0.7" />
              <line x1="-5" y1="21" x2="-4" y2="28" stroke="#7A5A42" strokeWidth="1" />
              <line x1="5" y1="21" x2="4" y2="28" stroke="#7A5A42" strokeWidth="1" />
              <rect x="-5" y="28" width="10" height="8" rx="2" fill="#B57B52" />
            </g>
            <g transform="translate(292 64) scale(0.85)">
              <ellipse cx="0" cy="0" rx="18" ry="22" fill="#FFB3A7" stroke="#BA675B" strokeWidth="1.4" />
              <path d="M-6 -19Q0 0 -6 19M6 -19Q0 0 6 19" stroke="#FFF4E8" strokeWidth="2.2" fill="none" opacity="0.8" />
              <rect x="-5" y="27" width="10" height="8" rx="2" fill="#B57B52" />
            </g>
            <g transform="translate(116 74) scale(0.6)">
              <ellipse cx="0" cy="0" rx="18" ry="22" fill="#FFE084" />
              <rect x="-5" y="26" width="10" height="8" rx="2" fill="#B57B52" />
            </g>
            {/* Wooden sky-ship */}
            <g transform="translate(130 56)">
              {/* Sails */}
              <line x1="42" y1="-26" x2="42" y2="48" stroke="#6E4E37" strokeWidth="3.5" />
              <line x1="76" y1="-16" x2="76" y2="48" stroke="#6E4E37" strokeWidth="3" />
              <path d="M18 -18Q44 -26 68 -14Q56 12 66 36Q40 28 16 34Q26 8 18 -18Z" fill="#FFFDF8" stroke="#C7B69E" strokeWidth="1.6" />
              <path d="M58 -10Q80 -16 96 -6Q88 12 96 32Q76 26 58 32Z" fill="#FFF4E6" stroke="#C7B69E" strokeWidth="1.4" />
              {/* Flag */}
              <path d="M42 -26L58 -22L42 -17Z" fill="#FF8C73" />
              {/* Hull */}
              <path d="M0 36H118L102 68H22Z" fill="#A6744E" stroke="#5F3E28" strokeWidth="2" strokeLinejoin="round" />
              <path d="M12 48H110" stroke="#7A5134" strokeWidth="2" />
              <circle cx="38" cy="56" r="3.5" fill="#FFE494" />
              <circle cx="58" cy="56" r="3.5" fill="#FFE494" />
              <circle cx="78" cy="56" r="3.5" fill="#FFE494" />
            </g>
            {/* Fluffy cloud banks */}
            <g fill="#FFFFFF" opacity="0.96">
              <circle cx="24" cy="148" r="38" />
              <circle cx="78" cy="138" r="42" />
              <circle cx="148" cy="150" r="46" />
              <circle cx="222" cy="146" r="44" />
              <circle cx="288" cy="138" r="46" />
              <circle cx="348" cy="146" r="40" />
            </g>
            <g fill="#FFEEDB" opacity="0.55">
              <circle cx="48" cy="160" r="34" />
              <circle cx="192" cy="164" r="38" />
              <circle cx="322" cy="158" r="34" />
            </g>
          </g>
        );

      case 'cave':
        return (
          <g>
            <defs>
              <linearGradient id="caveBg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1E2038" />
                <stop offset="65%" stopColor="#35315A" />
                <stop offset="100%" stopColor="#262542" />
              </linearGradient>
              <radialGradient id="gemGlowL" cx="0.2" cy="0.65" r="0.35">
                <stop offset="0%" stopColor="#C88BFF" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#C88BFF" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="gemGlowR" cx="0.82" cy="0.65" r="0.35">
                <stop offset="0%" stopColor="#6CEAE6" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#6CEAE6" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="360" height="160" fill="url(#caveBg)" />
            <rect width="360" height="160" fill="url(#gemGlowL)" />
            <rect width="360" height="160" fill="url(#gemGlowR)" />
            {/* Stalactites */}
            <path d="M0 0H360V24L334 52L308 20L270 46L238 14L198 40L166 12L124 44L84 18L44 48L0 18Z" fill="#17162B" />
            {/* Rocky ground */}
            <path d="M0 124Q90 112 180 126T360 118V160H0Z" fill="#1E1C36" />
            {/* Shimmering puddle */}
            <ellipse cx="182" cy="142" rx="90" ry="12" fill="#467C9E" opacity="0.45" />
            {/* Glowing purple crystal cluster left */}
            <polygon points="36,138 50,62 74,76 68,142" fill="#C48AFF" stroke="#F0DBFF" strokeWidth="1.2" />
            <polygon points="62,140 84,84 102,94 90,144" fill="#A569EA" stroke="#E4CEFF" strokeWidth="1" />
            <polygon points="20,144 26,96 48,108 42,146" fill="#E6B8FF" />
            {/* Glowing aqua crystal cluster right */}
            <polygon points="282,142 302,60 326,74 314,146" fill="#63E2DF" stroke="#D1FFFE" strokeWidth="1.2" />
            <polygon points="256,144 276,92 292,102 284,146" fill="#45BFB8" stroke="#BDF8F5" strokeWidth="1" />
            <polygon points="318,142 338,94 352,106 340,144" fill="#9AF2EE" />
            {/* Soft flashlight beam */}
            <polygon points="154,104 114,72 134,58" fill="#FFF3A8" opacity="0.2" />
            <polygon points="206,104 246,72 226,58" fill="#FFF3A8" opacity="0.2" />
            {/* Two tiny explorers */}
            <circle cx="160" cy="96" r="5.5" fill="#F2BEA0" />
            <rect x="155" y="102" width="10" height="16" rx="4" fill="#FF9278" />
            <circle cx="200" cy="98" r="5.5" fill="#E2A482" />
            <rect x="195" y="104" width="10" height="15" rx="4" fill="#70D4C8" />
            {/* Floating sparkle dots */}
            <circle cx="122" cy="48" r="2.2" fill="#EED2FF" />
            <circle cx="238" cy="44" r="2.4" fill="#B5FFF9" />
            <circle cx="180" cy="64" r="2" fill="#FFF3A8" />
          </g>
        );

      /* ───────────────── FUN ───────────────── */
      case 'kites':
        return (
          <g>
            <linearGradient id="skyKite" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFD6D1" />
              <stop offset="60%" stopColor="#FFEFE5" />
              <stop offset="100%" stopColor="#FFFCE8" />
            </linearGradient>
            <rect width="360" height="160" fill="url(#skyKite)" />
            {/* Rolling park hills */}
            <path d="M0 120Q90 98 180 118T360 110V160H0Z" fill="#B4E6B8" />
            <path d="M0 132Q130 114 250 134T360 126V160H0Z" fill="#8CD49B" />
            {/* Kite strings */}
            <path d="M78 134Q96 86 108 56M180 136Q178 90 198 48M274 132Q262 96 278 68" stroke="#6E6580" strokeWidth="1.2" fill="none" strokeDasharray="3 2" />
            {/* Peach diamond kite */}
            <g transform="translate(108 52) rotate(-14)">
              <polygon points="0,-24 18,0 0,24 -18,0" fill="#FF8C6B" stroke="#1E1B3A" strokeWidth="1.6" />
              <polygon points="0,-24 18,0 0,0" fill="#FFD16B" />
              <path d="M0 24Q-8 38 6 50Q-6 62 4 74" stroke="#FF8C6B" strokeWidth="2.4" fill="none" strokeLinecap="round" />
            </g>
            {/* Mint star kite */}
            <g transform="translate(198 46) rotate(12)">
              <polygon points="0,-26 20,0 0,26 -20,0" fill="#5FD1C4" stroke="#1E1B3A" strokeWidth="1.6" />
              <polygon points="0,0 20,0 0,26" fill="#C4B0F8" />
              <path d="M0 26Q10 40 -4 52" stroke="#5FD1C4" strokeWidth="2.4" fill="none" strokeLinecap="round" />
            </g>
            {/* Yellow kite */}
            <g transform="translate(278 64) rotate(20)">
              <polygon points="0,-20 15,0 0,20 -15,0" fill="#FFD859" stroke="#1E1B3A" strokeWidth="1.5" />
              <polygon points="-15,0 0,0 0,20" fill="#F99BB8" />
            </g>
            <circle cx="52" cy="36" r="16" fill="#FFF2A8" opacity="0.85" />
          </g>
        );

      case 'pancakes':
        return (
          <g>
            <rect width="360" height="160" fill="#FFEFE6" />
            {/* Cozy warm string lights */}
            <path d="M0 22Q90 48 180 20T360 28" stroke="#6E4E37" strokeWidth="1.6" fill="none" />
            {[46, 108, 174, 240, 306].map((lx, i) => (
              <g key={i}>
                <circle cx={lx} cy={30 + (i % 2 === 0 ? 4 : -4)} r="12" fill="#FFE280" opacity="0.4" />
                <circle cx={lx} cy={30 + (i % 2 === 0 ? 4 : -4)} r="5" fill="#FFF5BA" />
              </g>
            ))}
            {/* Tablecloth */}
            <rect y="114" width="360" height="46" fill="#FDD5C6" />
            {/* Plate */}
            <ellipse cx="180" cy="126" rx="84" ry="18" fill="#FFFFFF" stroke="#E0C3B8" strokeWidth="2" />
            {/* Tall pancake stack */}
            {[114, 100, 86, 72].map((py, idx) => (
              <g key={idx}>
                <ellipse cx="180" cy={py + 6} rx="52" ry="11" fill="#D98B4E" />
                <ellipse cx="180" cy={py} rx="52" ry="11" fill="#F4B26B" stroke="#B86B35" strokeWidth="1.2" />
              </g>
            ))}
            {/* Syrup drip */}
            <path d="M138 72Q180 86 222 72V82Q210 92 200 79Q188 100 176 80Q160 96 150 78Q142 86 138 80Z" fill="#9E5228" />
            {/* Butter pat & berries */}
            <rect x="170" y="60" width="20" height="12" rx="3" fill="#FFE87A" stroke="#D1A62C" strokeWidth="1" />
            <circle cx="156" cy="68" r="5" fill="#5D7AD6" />
            <circle cx="204" cy="66" r="5" fill="#5D7AD6" />
            <circle cx="122" cy="122" r="5" fill="#FF6E6B" />
            <circle cx="242" cy="124" r="5" fill="#FF6E6B" />
          </g>
        );

      case 'bicycles':
        return (
          <g>
            <rect width="360" height="160" fill="#FFF3EC" />
            <rect y="114" width="360" height="46" fill="#E6E1F0" />
            <path d="M0 138H360" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="16 14" />
            {/* Confetti dots & ribbons */}
            {[
              [44, 34, '#FF8C73'],
              [90, 56, '#70D6C9'],
              [140, 26, '#FFD65A'],
              [224, 32, '#B693F6'],
              [278, 52, '#FF8FAB'],
              [318, 28, '#6EC5F5'],
              [66, 82, '#FFD65A'],
              [304, 88, '#70D6C9'],
            ].map(([cx, cy, c], i) => (
              <circle key={i} cx={cx} cy={cy} r="5" fill={c} />
            ))}
            {/* Cute bicycle */}
            <g transform="translate(106 60)">
              <circle cx="26" cy="58" r="24" fill="#FFFFFF" stroke="#1E1B3A" strokeWidth="3.5" />
              <circle cx="26" cy="58" r="6" fill="#FF8C73" />
              <circle cx="122" cy="58" r="24" fill="#FFFFFF" stroke="#1E1B3A" strokeWidth="3.5" />
              <circle cx="122" cy="58" r="6" fill="#63D2C6" />
              <path d="M26 58L58 24H102L74 58ZM102 24L122 58M102 24L96 8H116" stroke="#FF7C5C" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <line x1="48" y1="20" x2="68" y2="20" stroke="#1E1B3A" strokeWidth="5" strokeLinecap="round" />
              {/* Streamers */}
              <path d="M116 8Q136 2 146 14M116 8Q138 14 148 26" stroke="#FFD65A" strokeWidth="3" strokeLinecap="round" fill="none" />
              <path d="M116 8Q132 10 140 20" stroke="#B693F6" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            </g>
          </g>
        );

      case 'bubbles':
        return (
          <g>
            <linearGradient id="skyBub" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFE5EC" />
              <stop offset="55%" stopColor="#E6F8FF" />
              <stop offset="100%" stopColor="#EBFCEB" />
            </linearGradient>
            <rect width="360" height="160" fill="url(#skyBub)" />
            <path d="M0 128Q180 110 360 128V160H0Z" fill="#B5E6B8" />
            {/* Iridescent giant bubbles */}
            {[
              [84, 62, 34, '#FFC2DA'],
              [172, 48, 42, '#9BEAE8'],
              [266, 66, 30, '#D4BBFF'],
              [124, 108, 22, '#FFE694'],
              [224, 104, 26, '#FFBFA8'],
              [312, 38, 16, '#A8E8FF'],
              [40, 102, 18, '#B8F2D6'],
            ].map(([cx, cy, r, c], i) => (
              <g key={i}>
                <circle cx={cx} cy={cy} r={r} fill={c} opacity="0.4" stroke="#FFFFFF" strokeWidth="2.2" />
                <path
                  d={`M ${cx - r * 0.55} ${cy - r * 0.2} A ${r * 0.65} ${r * 0.65} 0 0 1 ${cx - r * 0.1} ${cy - r * 0.6}`}
                  stroke="#FFFFFF"
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.88"
                />
              </g>
            ))}
          </g>
        );

      /* ───────────────── COMEDY ───────────────── */
      case 'mayorcat':
        return (
          <g>
            <rect width="360" height="160" fill="#E6F9E8" />
            {/* Stage curtains */}
            <path d="M0 0H70Q48 70 0 110Z" fill="#8CD49B" />
            <path d="M360 0H290Q312 70 360 110Z" fill="#8CD49B" />
            {/* Confetti pennant banner */}
            <path d="M20 20H340" stroke="#52A366" strokeWidth="2" />
            <polygon points="70,20 90,20 80,40" fill="#FFD66B" />
            <polygon points="116,20 136,20 126,40" fill="#FF927B" />
            <polygon points="224,20 244,20 234,40" fill="#70CFC5" />
            <polygon points="270,20 290,20 280,40" fill="#B99CF6" />
            {/* Cute orange tabby cat behind podium */}
            <g transform="translate(180 68)">
              <polygon points="-28,-8 -32,-38 -6,-20" fill="#F9AE6B" stroke="#1E1B3A" strokeWidth="2" strokeLinejoin="round" />
              <polygon points="28,-8 32,-38 6,-20" fill="#F9AE6B" stroke="#1E1B3A" strokeWidth="2" strokeLinejoin="round" />
              <ellipse cx="0" cy="0" rx="34" ry="27" fill="#FFBE7D" stroke="#1E1B3A" strokeWidth="2.2" />
              {/* Happy sleeping curved eyes */}
              <path d="M-16 -2Q-11 4 -6 -2" stroke="#1E1B3A" strokeWidth="2.2" fill="none" strokeLinecap="round" />
              <path d="M6 -2Q11 4 16 -2" stroke="#1E1B3A" strokeWidth="2.2" fill="none" strokeLinecap="round" />
              <polygon points="-4,5 4,5 0,10" fill="#FF8C94" />
              {/* Tiny red bowtie */}
              <polygon points="-14,22 0,27 -14,32" fill="#FF6E6B" stroke="#1E1B3A" strokeWidth="1.4" />
              <polygon points="14,22 0,27 14,32" fill="#FF6E6B" stroke="#1E1B3A" strokeWidth="1.4" />
              <circle cx="0" cy="27" r="4" fill="#FFD16B" stroke="#1E1B3A" strokeWidth="1.4" />
            </g>
            {/* Podium */}
            <rect x="122" y="96" width="116" height="64" rx="6" fill="#C48F64" stroke="#1E1B3A" strokeWidth="2" />
            <rect x="114" y="92" width="132" height="12" rx="4" fill="#D9A477" stroke="#1E1B3A" strokeWidth="2" />
            <circle cx="180" cy="126" r="14" fill="#FFE694" stroke="#B58A28" strokeWidth="1.6" />
          </g>
        );

      case 'sneaker':
        return (
          <g>
            <rect width="360" height="160" fill="#E9FAED" />
            {/* Checkered library floor */}
            <rect y="114" width="360" height="46" fill="#C9EED0" />
            {/* Sound burst rings */}
            <path d="M242 54Q264 68 250 96M258 46Q288 68 270 108" stroke="#54BF6A" strokeWidth="3.5" strokeLinecap="round" fill="none" />
            <path d="M106 60Q86 78 98 100" stroke="#FFD15C" strokeWidth="3.5" strokeLinecap="round" fill="none" />
            {/* Bright mint squeaky sneaker */}
            <g transform="translate(116 58) rotate(-8)">
              <path
                d="M12 12L48 6L74 34L118 42C128 44 134 52 132 62H6C2 46 6 24 12 12Z"
                fill="#5CD1B8"
                stroke="#1E1B3A"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <rect x="2" y="58" width="132" height="12" rx="6" fill="#FFFFFF" stroke="#1E1B3A" strokeWidth="2.2" />
              <line x1="56" y1="18" x2="66" y2="28" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
              <line x1="68" y1="26" x2="78" y2="35" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
              <line x1="80" y1="32" x2="90" y2="39" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
            </g>
            {/* Playful musical notes */}
            <circle cx="290" cy="48" r="6" fill="#FF8C73" />
            <line x1="295" y1="48" x2="295" y2="24" stroke="#FF8C73" strokeWidth="3" />
            <circle cx="80" cy="38" r="5" fill="#9C6AE8" />
            <line x1="84" y1="38" x2="84" y2="18" stroke="#9C6AE8" strokeWidth="3" />
          </g>
        );

      case 'bakeoff':
        return (
          <g>
            <rect width="360" height="160" fill="#EDFAEC" />
            <rect y="118" width="360" height="42" fill="#FFF0DB" />
            {/* Hilariously wobbly leaning tower cake */}
            <g transform="translate(180 120)">
              <ellipse cx="0" cy="0" rx="74" ry="12" fill="#FFFFFF" stroke="#C8C1D6" strokeWidth="2" />
              <rect x="-46" y="-26" width="92" height="24" rx="8" fill="#FFE08A" stroke="#1E1B3A" strokeWidth="2" />
              <rect x="-34" y="-50" width="76" height="24" rx="8" fill="#C4B0F8" stroke="#1E1B3A" strokeWidth="2" transform="rotate(6 0 -38)" />
              <rect x="-24" y="-74" width="56" height="24" rx="8" fill="#FF9FA8" stroke="#1E1B3A" strokeWidth="2" transform="rotate(-8 0 -62)" />
              {/* Lightning sprinkles & cherry */}
              <circle cx="-4" cy="-82" r="8" fill="#FF5F6D" stroke="#1E1B3A" strokeWidth="1.8" />
            </g>
            {/* Floating salt shaker & sparkles */}
            <g transform="translate(74 62) rotate(-18)">
              <rect x="-12" y="-14" width="24" height="32" rx="6" fill="#FFFFFF" stroke="#1E1B3A" strokeWidth="2" />
              <rect x="-10" y="-22" width="20" height="10" rx="3" fill="#B8D4E8" stroke="#1E1B3A" strokeWidth="2" />
            </g>
            <g transform="translate(284 74) rotate(14)">
              <path d="M0 -18C10 -18 14 -10 14 0H-14C-14 -10 -10 -18 0 -18Z" fill="#FFD16B" stroke="#1E1B3A" strokeWidth="1.8" />
              <rect x="-10" y="0" width="20" height="12" rx="3" fill="#F4A261" stroke="#1E1B3A" strokeWidth="1.8" />
            </g>
          </g>
        );

      case 'parrot':
        return (
          <g>
            <rect width="360" height="160" fill="#E8F9EE" />
            {/* Porch rail */}
            <rect y="114" width="360" height="12" fill="#B88B64" stroke="#1E1B3A" strokeWidth="1.8" />
            {/* Speech bubble */}
            <rect x="196" y="24" width="128" height="44" rx="16" fill="#FFFFFF" stroke="#1E1B3A" strokeWidth="2" />
            <polygon points="214,68 202,82 232,68" fill="#FFFFFF" stroke="#1E1B3A" strokeWidth="2" strokeLinejoin="round" />
            <text x="260" y="51" textAnchor="middle" fill="#1E1B3A" fontSize="13" fontWeight="700" fontFamily="Fredoka, sans-serif">
              BANANA PANTS!
            </text>
            {/* Cheerful green parrot */}
            <g transform="translate(148 76)">
              <path d="M-26 24Q-42 44 -34 62" stroke="#39A96B" strokeWidth="12" strokeLinecap="round" />
              <ellipse cx="0" cy="4" rx="26" ry="34" fill="#63D471" stroke="#1E1B3A" strokeWidth="2.2" />
              <path d="M8 -8Q26 4 14 26" fill="#FFD35C" stroke="#1E1B3A" strokeWidth="1.8" />
              <circle cx="8" cy="-14" r="5" fill="#FFFFFF" stroke="#1E1B3A" strokeWidth="1.4" />
              <circle cx="9.5" cy="-14" r="2.2" fill="#1E1B3A" />
              {/* Beak */}
              <path d="M22 -14Q38 -12 34 2Q26 2 22 -4Z" fill="#FF925E" stroke="#1E1B3A" strokeWidth="2" strokeLinejoin="round" />
              {/* Crest feathers */}
              <path d="M-8 -28Q-14 -42 0 -38M-2 -29Q4 -44 12 -34" stroke="#FF7C5C" strokeWidth="4" strokeLinecap="round" fill="none" />
            </g>
          </g>
        );

      /* ───────────────── MORAL ───────────────── */
      case 'umbrella':
        return (
          <g>
            <linearGradient id="skyUmb" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#DCEBF8" />
              <stop offset="100%" stopColor="#FFF7DF" />
            </linearGradient>
            <rect width="360" height="160" fill="url(#skyUmb)" />
            {/* Soft rain streaks */}
            {[36, 74, 118, 250, 294, 330].map((rx, i) => (
              <line key={i} x1={rx} y1={18 + (i % 3) * 14} x2={rx - 8} y2={42 + (i % 3) * 14} stroke="#82B6DE" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />
            ))}
            {/* Puddle reflection */}
            <ellipse cx="180" cy="144" rx="112" ry="12" fill="#B8DDF2" opacity="0.7" />
            {/* Sunny yellow umbrella */}
            <g transform="translate(180 78)">
              <path d="M-2 0V52C-2 60 -14 60 -14 52" stroke="#6E4E37" strokeWidth="4" fill="none" strokeLinecap="round" />
              <path d="M-76 0C-70 -50 70 -50 76 0Q54 -12 38 0Q18 -12 0 0Q-18 -12 -38 0Q-54 -12 -76 0Z" fill="#FFD659" stroke="#1E1B3A" strokeWidth="2.2" strokeLinejoin="round" />
              <path d="M-38 0Q-20 -42 0 -42Q20 -42 38 0" stroke="#E5A91D" strokeWidth="2" fill="none" />
              <line x1="0" y1="-44" x2="0" y2="-52" stroke="#1E1B3A" strokeWidth="3" strokeLinecap="round" />
            </g>
            {/* Tiny golden sparkle glow */}
            <circle cx="180" cy="68" r="76" fill="#FFE884" opacity="0.16" />
          </g>
        );

      case 'seed':
        return (
          <g>
            <rect width="360" height="160" fill="#FFF7DE" />
            <circle cx="282" cy="40" r="24" fill="#FFE484" opacity="0.8" />
            <rect y="122" width="360" height="38" fill="#FCE5AD" />
            {/* Terracotta pot */}
            <g transform="translate(180 112)">
              <path d="M-38 0H38L28 34H-28Z" fill="#E38B6B" stroke="#1E1B3A" strokeWidth="2.2" strokeLinejoin="round" />
              <rect x="-44" y="-12" width="88" height="14" rx="5" fill="#F09E7E" stroke="#1E1B3A" strokeWidth="2.2" />
              {/* Sprout & blooming peach flower */}
              <path d="M0 -12Q-4 -48 4 -72" stroke="#4D9E63" strokeWidth="5" strokeLinecap="round" fill="none" />
              <ellipse cx="-18" cy="-38" rx="18" ry="8" transform="rotate(-24 -18 -38)" fill="#7AD484" stroke="#1E1B3A" strokeWidth="1.8" />
              <ellipse cx="18" cy="-46" rx="18" ry="8" transform="rotate(22 18 -46)" fill="#7AD484" stroke="#1E1B3A" strokeWidth="1.8" />
              {/* Petals */}
              {[0, 72, 144, 216, 288].map((deg, idx) => (
                <ellipse
                  key={idx}
                  cx="4"
                  cy="-72"
                  rx="10"
                  ry="18"
                  fill="#FFB39C"
                  stroke="#1E1B3A"
                  strokeWidth="1.6"
                  transform={`rotate(${deg} 4 -72) translate(0 -12)`}
                />
              ))}
              <circle cx="4" cy="-72" r="10" fill="#FFD35C" stroke="#1E1B3A" strokeWidth="1.6" />
            </g>
          </g>
        );

      case 'teacup':
        return (
          <g>
            <rect width="360" height="160" fill="#FFF8E6" />
            <rect y="116" width="360" height="44" fill="#F5E1B8" />
            {/* Saucer */}
            <ellipse cx="180" cy="122" rx="76" ry="14" fill="#FFFFFF" stroke="#1E1B3A" strokeWidth="2" />
            {/* Sky blue ceramic teacup with golden kintsugi seam */}
            <g transform="translate(180 86)">
              <path d="M40 -16C66 -16 66 20 38 22" stroke="#1E1B3A" strokeWidth="5.5" fill="none" strokeLinecap="round" />
              <path d="M40 -16C66 -16 66 20 38 22" stroke="#93D2F5" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <path d="M-44 -28H44V2C44 26 24 36 0 36C-24 36 -44 26 -44 2Z" fill="#9BD6F7" stroke="#1E1B3A" strokeWidth="2.2" strokeLinejoin="round" />
              {/* Glowing gold repair seam */}
              <path d="M-12 -28L-4 -8L10 6L2 24L12 34" stroke="#FFD03B" strokeWidth="3.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M-12 -28L-4 -8L10 6L2 24L12 34" stroke="#FFF8CC" strokeWidth="1.4" fill="none" strokeLinecap="round" />
              {/* Warm steam swirls */}
              <path d="M-16 -38Q-24 -52 -12 -64M4 -42Q14 -56 4 -70M22 -38Q16 -50 24 -60" stroke="#D9C398" strokeWidth="2.8" fill="none" strokeLinecap="round" />
            </g>
          </g>
        );

      case 'bridge':
        return (
          <g>
            <rect width="360" height="160" fill="#FFF8E2" />
            {/* Creek water */}
            <path d="M0 112Q180 126 360 112V160H0Z" fill="#8CD6E8" />
            <path d="M40 134Q110 128 180 136T320 134" stroke="#D4F5FC" strokeWidth="3" fill="none" strokeLinecap="round" />
            {/* Rainbow painted arched bridge */}
            <path d="M24 126Q180 28 336 126" stroke="#1E1B3A" strokeWidth="24" fill="none" strokeLinecap="round" />
            <path d="M24 126Q180 28 336 126" stroke="#A2E8D8" strokeWidth="19" fill="none" strokeLinecap="round" strokeDasharray="36 0" />
            <path d="M72 100Q180 42 288 100" stroke="#FFD36B" strokeWidth="19" fill="none" />
            <path d="M126 74Q180 50 234 74" stroke="#FFA696" strokeWidth="19" fill="none" />
            {/* Banks */}
            <ellipse cx="26" cy="126" rx="54" ry="22" fill="#98D69B" />
            <ellipse cx="334" cy="126" rx="54" ry="22" fill="#98D69B" />
            <circle cx="180" cy="40" r="14" fill="#FFE68C" />
          </g>
        );

      /* ───────────────── FANTASY ───────────────── */
      case 'bakery':
        return (
          <g>
            <linearGradient id="skyBak" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#352B6B" />
              <stop offset="65%" stopColor="#6F5AA8" />
              <stop offset="100%" stopColor="#C9A8E8" />
            </linearGradient>
            <rect width="360" height="160" fill="url(#skyBak)" />
            {/* Stars & crescent moon */}
            <circle cx="62" cy="36" r="18" fill="#FFF0A8" />
            <circle cx="70" cy="31" r="15" fill="#46397A" />
            {[
              [120, 26], [248, 22], [306, 40], [160, 42], [290, 74],
            ].map(([sx, sy], i) => (
              <circle key={i} cx={sx} cy={sy} r="2.2" fill="#FFF6C4" />
            ))}
            {/* Cobblestone street */}
            <rect y="128" width="360" height="32" fill="#433866" />
            {/* Tiny lavender bakery shop */}
            <g transform="translate(108 50)">
              <rect x="0" y="18" width="144" height="62" rx="6" fill="#EFE4FF" stroke="#1E1B3A" strokeWidth="2.2" />
              {/* Striped awning */}
              <path d="M-8 22H152L144 38H0Z" fill="#C49BF5" stroke="#1E1B3A" strokeWidth="2" strokeLinejoin="round" />
              {[12, 48, 84, 120].map((ax, i) => (
                <rect key={i} x={ax} y="23" width="18" height="14" fill="#FFFFFF" opacity="0.65" />
              ))}
              {/* Glowing bakery window & croissant */}
              <rect x="18" y="44" width="60" height="28" rx="4" fill="#FFE696" stroke="#1E1B3A" strokeWidth="1.8" />
              <path d="M36 60Q48 48 60 60Q48 56 36 60Z" fill="#D98B4E" />
              {/* Cute arched door */}
              <path d="M96 80V54C96 44 124 44 124 54V80Z" fill="#A67CE2" stroke="#1E1B3A" strokeWidth="2" />
            </g>
          </g>
        );

      case 'dragon':
        return (
          <g>
            <linearGradient id="skyDrag" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#EFE5FF" />
              <stop offset="100%" stopColor="#FFF0F8" />
            </linearGradient>
            <rect width="360" height="160" fill="url(#skyDrag)" />
            {/* Sparkling paper stars */}
            {[
              [66, 46, '#FFD65A'],
              [288, 42, '#70D6C9'],
              [306, 98, '#FFB0C8'],
              [78, 112, '#B693F6'],
            ].map(([sx, sy, c], i) => (
              <circle key={i} cx={sx} cy={sy} r="5" fill={c} />
            ))}
            {/* Charming origami lavender dragon */}
            <g transform="translate(180 82)">
              {/* Geometric folded wings */}
              <polygon points="-10,-6 -76,-42 -58,10" fill="#D8C2FC" stroke="#1E1B3A" strokeWidth="2" strokeLinejoin="round" />
              <polygon points="-10,-6 -48,-46 -22,-8" fill="#EFE4FF" stroke="#1E1B3A" strokeWidth="1.8" strokeLinejoin="round" />
              <polygon points="10,-6 74,-38 56,12" fill="#B99CF6" stroke="#1E1B3A" strokeWidth="2" strokeLinejoin="round" />
              {/* Folded body & tail */}
              <polygon points="-18,16 18,16 0,-26" fill="#C7AEFA" stroke="#1E1B3A" strokeWidth="2" strokeLinejoin="round" />
              <polygon points="0,-26 32,-16 14,-2" fill="#A57EF0" stroke="#1E1B3A" strokeWidth="2" strokeLinejoin="round" />
              <polygon points="-18,16 -46,42 -6,34" fill="#A57EF0" stroke="#1E1B3A" strokeWidth="2" strokeLinejoin="round" />
              {/* Tiny cute eye & confetti sneeze */}
              <circle cx="16" cy="-16" r="2.2" fill="#1E1B3A" />
              <path d="M36 -14L50 -20M40 -8L56 -4" stroke="#FFD15C" strokeWidth="2.8" strokeLinecap="round" />
            </g>
          </g>
        );

      case 'rainclock':
        return (
          <g>
            <linearGradient id="skyClk" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#DDD5FF" />
              <stop offset="100%" stopColor="#E6F5FF" />
            </linearGradient>
            <rect width="360" height="160" fill="url(#skyClk)" />
            {/* Frozen floating crystal raindrops */}
            {[
              [48, 44], [84, 96], [108, 34], [254, 42], [286, 102], [318, 56], [62, 128], [298, 134],
            ].map(([dx, dy], i) => (
              <path
                key={i}
                d={`M${dx} ${dy - 10}Q${dx + 8} ${dy} ${dx} ${dy + 8}Q${dx - 8} ${dy} ${dx} ${dy - 10}Z`}
                fill="#FFFFFF"
                stroke="#7EC8E8"
                strokeWidth="1.6"
              />
            ))}
            {/* Silver ornate pocket clock */}
            <g transform="translate(180 84)">
              <circle cx="0" cy="-54" r="9" fill="none" stroke="#1E1B3A" strokeWidth="3.5" />
              <circle cx="0" cy="0" r="46" fill="#C4B5F4" stroke="#1E1B3A" strokeWidth="2.6" />
              <circle cx="0" cy="0" r="36" fill="#FFFFFF" stroke="#1E1B3A" strokeWidth="2" />
              <line x1="0" y1="0" x2="0" y2="-22" stroke="#1E1B3A" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="0" y1="0" x2="18" y2="10" stroke="#9C6AE8" strokeWidth="3.2" strokeLinecap="round" />
              <circle cx="0" cy="0" r="4" fill="#FFD15C" stroke="#1E1B3A" strokeWidth="1.5" />
            </g>
          </g>
        );

      case 'lanternwood':
        return (
          <g>
            <linearGradient id="skyLan" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#463E7A" />
              <stop offset="65%" stopColor="#856EB8" />
              <stop offset="100%" stopColor="#BFECE6" />
            </linearGradient>
            <rect width="360" height="160" fill="url(#skyLan)" />
            {/* Soft mossy silhouettes */}
            <path d="M0 100Q90 78 180 96T360 88V126H0Z" fill="#54568C" />
            {/* Glowing brook */}
            <path d="M0 118Q120 110 240 124T360 118V160H0Z" fill="#77B9D4" />
            {/* Floating glowing paper boat lanterns */}
            {[
              [82, 128, '#FFE394'],
              [172, 136, '#FFB9D2'],
              [262, 126, '#A9F5E4'],
            ].map(([bx, by, c], i) => (
              <g key={i} transform={`translate(${bx} ${by})`}>
                <circle cx="0" cy="-12" r="20" fill={c} opacity="0.35" />
                <polygon points="-20,0 20,0 12,10 -12,10" fill="#FFFDF8" stroke="#4D456E" strokeWidth="1.4" />
                <rect x="-8" y="-16" width="16" height="16" rx="4" fill={c} stroke="#5B4D75" strokeWidth="1.3" />
              </g>
            ))}
          </g>
        );

      /* ───────────────── MYSTERY ───────────────── */
      case 'bell':
        return (
          <g>
            <rect width="360" height="160" fill="#EAF4FF" />
            {/* Maple branch */}
            <path d="M0 40Q140 58 290 22" stroke="#7A563C" strokeWidth="9" strokeLinecap="round" fill="none" />
            {/* Cute golden brass bell */}
            <g transform="translate(132 76)">
              <circle cx="0" cy="-24" r="7" fill="#FFD15C" stroke="#1E1B3A" strokeWidth="2" />
              <path d="M-24 22C-24 -16 24 -16 24 22L32 34H-32Z" fill="#FFD66B" stroke="#1E1B3A" strokeWidth="2.4" strokeLinejoin="round" />
              <circle cx="0" cy="36" r="7" fill="#D49A1D" stroke="#1E1B3A" strokeWidth="2" />
            </g>
            {/* Magnifying glass focusing on blue feather clue */}
            <g transform="translate(232 82) rotate(-18)">
              <line x1="20" y1="22" x2="46" y2="48" stroke="#6E4E37" strokeWidth="9" strokeLinecap="round" />
              <circle cx="0" cy="0" r="30" fill="#FFFFFF" opacity="0.7" stroke="#1E1B3A" strokeWidth="4" />
              <path d="M-14 10Q0 -16 14 -10Q6 8 -14 10Z" fill="#5B9FEF" stroke="#1E1B3A" strokeWidth="1.4" />
            </g>
          </g>
        );

      case 'attic':
        return (
          <g>
            <rect width="360" height="160" fill="#DFEEFA" />
            {/* Attic round window with sunlit beam */}
            <polygon points="180,58 92,160 268,160" fill="#FFF6C4" opacity="0.55" />
            <circle cx="180" cy="56" r="36" fill="#CBE6FF" stroke="#5B789E" strokeWidth="5" />
            <line x1="180" y1="20" x2="180" y2="92" stroke="#5B789E" strokeWidth="3.5" />
            <line x1="144" y1="56" x2="216" y2="56" stroke="#5B789E" strokeWidth="3.5" />
            {/* Wooden floorboards */}
            <rect y="128" width="360" height="32" fill="#C49A74" />
            {/* Tiny mystery footprints */}
            {[
              [106, 144],
              [142, 138],
              [180, 144],
              [218, 138],
              [256, 142],
            ].map(([fx, fy], i) => (
              <g key={i} transform={`translate(${fx} ${fy})`}>
                <circle cx="0" cy="0" r="4" fill="#FFFFFF" opacity="0.85" />
                <circle cx="-5" cy="-6" r="2" fill="#FFFFFF" opacity="0.85" />
                <circle cx="0" cy="-8" r="2" fill="#FFFFFF" opacity="0.85" />
                <circle cx="5" cy="-6" r="2" fill="#FFFFFF" opacity="0.85" />
              </g>
            ))}
          </g>
        );

      case 'library':
        return (
          <g>
            <rect width="360" height="160" fill="#EBF3FF" />
            {/* Colorful mystery book spines shelf */}
            <rect x="24" y="124" width="312" height="12" rx="4" fill="#8C6E58" />
            {[
              [42, 62, 22, '#F58C7D'],
              [68, 48, 26, '#5B9FEF'],
              [98, 56, 20, '#FFD36B'],
              [122, 42, 28, '#9C6AE8'],
              [154, 52, 24, '#5EC4B8'],
              [206, 46, 26, '#FF9E8A'],
              [236, 56, 24, '#6DA9F2'],
              [264, 44, 28, '#C4B0F8'],
              [296, 58, 22, '#FFE07D'],
            ].map(([bx, by, bw, c], i) => (
              <rect
                key={i}
                x={bx}
                y={by}
                width={bw}
                height={124 - by}
                rx="3"
                fill={c}
                stroke="#1E1B3A"
                strokeWidth="1.8"
              />
            ))}
            {/* Peeking glowing teal bookmark */}
            <path d="M182 32H198V96L190 86L182 96Z" fill="#3FC0B4" stroke="#1E1B3A" strokeWidth="1.8" />
            <circle cx="190" cy="48" r="3" fill="#FFFFFF" />
          </g>
        );

      case 'envelope':
      default:
        return (
          <g>
            <rect width="360" height="160" fill="#E8F4FF" />
            {/* Dotted treasure trail */}
            <path d="M22 126Q86 58 148 92T336 42" stroke="#5B9FEF" strokeWidth="3" strokeDasharray="6 6" fill="none" strokeLinecap="round" />
            {/* Tulips corners */}
            <circle cx="48" cy="128" r="10" fill="#FFB3C6" />
            <circle cx="312" cy="122" r="10" fill="#FFB3C6" />
            {/* Sky blue wax-sealed envelope */}
            <g transform="translate(180 84) rotate(-5)">
              <rect x="-66" y="-40" width="132" height="80" rx="8" fill="#B6DCFF" stroke="#1E1B3A" strokeWidth="2.4" />
              <path d="M-64 -38L0 10L64 -38" fill="#D9EEFF" stroke="#1E1B3A" strokeWidth="2.2" strokeLinejoin="round" />
              <circle cx="0" cy="8" r="14" fill="#FF7C7C" stroke="#1E1B3A" strokeWidth="2" />
              <circle cx="0" cy="8" r="6" fill="none" stroke="#FFF2CC" strokeWidth="1.8" />
            </g>
          </g>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 360 160"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {renderScene()}
    </svg>
  );
}
