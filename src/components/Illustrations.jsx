import React from 'react';

/**
 * Cute pastel lightning bolt brand logo matching the Boredom Buster identity
 */
export function LightningLogo({ className = 'w-8 h-8' }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="bbBoltGrad" x1="12" y1="4" x2="28" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFE873" />
          <stop offset="52%" stopColor="#FFC078" />
          <stop offset="100%" stopColor="#FFA8C5" />
        </linearGradient>
      </defs>
      {/* Tiny sparkles around bolt */}
      <path
        d="M8.5 11.5L9.3 9.2L10.1 11.5L12.4 12.3L10.1 13.1L9.3 15.4L8.5 13.1L6.2 12.3L8.5 11.5Z"
        fill="#FFD45E"
      />
      <circle cx="32.5" cy="11" r="1.6" fill="#A990F6" />
      <circle cx="31" cy="29" r="1.3" fill="#63D2C6" />
      {/* Lightning bolt */}
      <path
        d="M22.8 4.8L10.5 21.6C10 22.3 10.5 23.3 11.4 23.3H18.8L16.8 34.4C16.6 35.4 17.9 35.9 18.6 35.1L30.2 18.8C30.7 18.1 30.2 17.1 29.3 17.1H22.2L24.5 5.6C24.7 4.6 23.4 4.1 22.8 4.8Z"
        fill="url(#bbBoltGrad)"
        stroke="#1E1B3A"
        strokeWidth="2.1"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {/* Highlight */}
      <path
        d="M21 9.5L15 18.5"
        stroke="#FFFDF0"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.85"
      />
    </svg>
  );
}

/**
 * Circular pastel user profile avatar icon
 */
export function ProfileAvatar({ className = 'w-8 h-8' }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="bbAvatarBg" x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E1D6FC" />
          <stop offset="60%" stopColor="#F5DCFA" />
          <stop offset="100%" stopColor="#FFE1D6" />
        </linearGradient>
      </defs>
      <circle cx="18" cy="18" r="16" fill="url(#bbAvatarBg)" stroke="#1E1B3A" strokeWidth="2" />
      <circle cx="18" cy="14" r="5" fill="#FFD3C2" stroke="#1E1B3A" strokeWidth="1.8" />
      <path
        d="M9.2 28.2C10.9 23.9 14.1 21.8 18 21.8C21.9 21.8 25.1 23.9 26.8 28.2"
        fill="#D5C6FA"
        stroke="#1E1B3A"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Cute stacked pastel books icon for the "Dive Into Stories!" heading
 */
export function StackedBooksIcon({ className = 'w-9 h-9' }) {
  return (
    <svg viewBox="0 0 42 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      {/* Top green book */}
      <g transform="rotate(-10 21 12)">
        <rect x="7" y="7" width="28" height="9" rx="2.5" fill="#7CD48B" stroke="#1E1B3A" strokeWidth="1.9" />
        <path d="M10 13H32" stroke="#FFFDF5" strokeWidth="2.5" strokeLinecap="round" />
      </g>
      {/* Middle coral book */}
      <g transform="rotate(4 21 21)">
        <rect x="6" y="16.5" width="30" height="9" rx="2.5" fill="#FF927B" stroke="#1E1B3A" strokeWidth="1.9" />
        <path d="M9 22.5H33" stroke="#FFFDF5" strokeWidth="2.5" strokeLinecap="round" />
      </g>
      {/* Bottom sky-blue book */}
      <rect x="5" y="26" width="31" height="9.5" rx="2.5" fill="#72BEF5" stroke="#1E1B3A" strokeWidth="1.9" />
      <path d="M8.5 32.5H32.5" stroke="#FFFDF5" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Cute mini pastel arcade controller icon for "Mini Game Arcade!" heading
 */
export function ArcadeControllerIcon({ className = 'w-10 h-9' }) {
  return (
    <svg viewBox="0 0 46 38" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path
        d="M14 9H32C38.5 9 43 14.5 43.5 22C44 28.5 40 33 35.5 32.5C32 32 29.5 28 27 26H19C16.5 28 14 32 10.5 32.5C6 33 2 28.5 2.5 22C3 14.5 7.5 9 14 9Z"
        fill="#4A456B"
        stroke="#1E1B3A"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path d="M12.5 14.5V22.5M8.5 18.5H16.5" stroke="#B6E6DF" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="32.5" cy="15.5" r="2.1" fill="#FFD35C" />
      <circle cx="36" cy="19" r="2.1" fill="#FF8C7A" />
      <circle cx="29" cy="19" r="2.1" fill="#7BC8FF" />
      <circle cx="32.5" cy="22.5" r="2.1" fill="#C4B0FF" />
    </svg>
  );
}

/**
 * Cute pastel puzzle piece + lightbulb icon for "Brain Puzzles & Riddles!" heading
 */
export function PuzzleBulbIcon({ className = 'w-14 h-9' }) {
  return (
    <svg viewBox="0 0 64 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      {/* Mint puzzle piece */}
      <path
        d="M8 15H14C14 10 21 10 21 15H27V21C32 21 32 27 27 27V33H8V15Z"
        fill="#82D99B"
        stroke="#1E1B3A"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Glowing lightbulb */}
      <circle cx="48" cy="18" r="14" fill="#FFE680" opacity="0.35" />
      <path
        d="M39 17C39 10 57 10 57 17C57 22 53 25 52 29H44C43 25 39 22 39 17Z"
        fill="#FFE875"
        stroke="#1E1B3A"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <rect x="44" y="29" width="8" height="4.5" rx="2" fill="#B8C0D4" stroke="#1E1B3A" strokeWidth="1.6" />
    </svg>
  );
}

/**
 * Cute mini pastel Sudoku grid + pencil icon for "Classic Sudoku!" heading
 */
export function SudokuHeadingIcon({ className = 'w-16 h-9' }) {
  return (
    <svg viewBox="0 0 72 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      {/* Mini 2x2 grid badge */}
      <rect x="4" y="6" width="28" height="28" rx="6" fill="#DCEBFB" stroke="#1E1B3A" strokeWidth="2" />
      <line x1="18" y1="6" x2="18" y2="34" stroke="#1E1B3A" strokeWidth="1.5" />
      <line x1="4" y1="20" x2="32" y2="20" stroke="#1E1B3A" strokeWidth="1.5" />
      <text x="11" y="17" textAnchor="middle" fill="#1E1B3A" fontSize="9.5" fontWeight="700" fontFamily="Fredoka, sans-serif">1</text>
      <text x="25" y="17" textAnchor="middle" fill="#1E1B3A" fontSize="9.5" fontWeight="700" fontFamily="Fredoka, sans-serif">2</text>
      <text x="11" y="30" textAnchor="middle" fill="#1E1B3A" fontSize="9.5" fontWeight="700" fontFamily="Fredoka, sans-serif">3</text>
      <text x="25" y="30" textAnchor="middle" fill="#1E1B3A" fontSize="9.5" fontWeight="700" fontFamily="Fredoka, sans-serif">4</text>
      {/* Cute pencil */}
      <g transform="translate(50 20) rotate(-32)">
        <rect x="-5" y="-12" width="10" height="20" rx="2" fill="#FFD35C" stroke="#1E1B3A" strokeWidth="1.8" />
        <rect x="-5" y="-16" width="10" height="5" rx="1.5" fill="#FF9EC2" stroke="#1E1B3A" strokeWidth="1.6" />
        <polygon points="-5,8 5,8 0,16" fill="#FFE8C2" stroke="#1E1B3A" strokeWidth="1.6" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

/**
 * Playful sparkle & confetti accents to the left of the hero title
 */
export function SparkleAccentsLeft({ className = 'w-14 h-20' }) {
  return (
    <svg viewBox="0 0 64 84" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      {/* Large yellow star */}
      <path
        d="M36 16L38.8 24.2L47 27L38.8 29.8L36 38L33.2 29.8L25 27L33.2 24.2L36 16Z"
        fill="#FFD457"
      />
      {/* Small pink star */}
      <path
        d="M50 10L51.3 13.7L55 15L51.3 16.3L50 20L48.7 16.3L45 15L48.7 13.7L50 10Z"
        fill="#F8A8C8"
      />
      {/* Mint curved confetti */}
      <path
        d="M17 31C14 35 14 42 18 46"
        stroke="#92E2D8"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Peach curved confetti */}
      <path
        d="M31 59C29 64 24 68 18 68"
        stroke="#FBB1A0"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* Lavender dot */}
      <circle cx="28" cy="46" r="2.8" fill="#C7B2F8" />
      <circle cx="15" cy="57" r="2.2" fill="#FFE082" />
    </svg>
  );
}

/**
 * Playful sparkle & confetti accents to the right of the hero title
 */
export function SparkleAccentsRight({ className = 'w-14 h-20' }) {
  return (
    <svg viewBox="0 0 64 84" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      {/* Teal curved burst */}
      <path
        d="M12 12C17 16 18 23 14 29"
        stroke="#7EDAD0"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Yellow arc */}
      <path
        d="M27 28C33 25 40 26 44 30"
        stroke="#FFD26A"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Coral arc */}
      <path
        d="M22 15L29 10"
        stroke="#FCA696"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Small pink burst */}
      <path
        d="M14 46C20 43 27 44 31 48"
        stroke="#F6AECB"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Small stars & dots */}
      <circle cx="38" cy="43" r="2.5" fill="#C7B2F8" />
      <circle cx="23" cy="60" r="2.6" fill="#FFD457" />
      <circle cx="46" cy="58" r="2.2" fill="#A0E5DB" />
    </svg>
  );
}

/**
 * Stories card illustration: Open book with coral bookmark & sparkles
 */
export function StoriesIllustration({ className = 'w-28 h-24' }) {
  return (
    <svg viewBox="0 0 128 112" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      {/* Soft pastel circle behind icon */}
      <circle cx="62" cy="58" r="44" fill="#FCE1D6" />
      {/* Sparkle top right */}
      <path
        d="M94 20L96.2 26.2L102.4 28.4L96.2 30.6L94 36.8L91.8 30.6L85.6 28.4L91.8 26.2L94 20Z"
        fill="#FFD15C"
        stroke="#1E1B3A"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="81" cy="22" r="2.2" fill="#FF9980" />
      <circle cx="30" cy="30" r="2" fill="#FFA894" />

      {/* Outer book cover */}
      <path
        d="M18 46C18 42.5 20.8 40 24.3 40H99.7C103.2 40 106 42.5 106 46V83.5C106 86 104 88 101.5 88H22.5C20 88 18 86 18 83.5V46Z"
        fill="#F69E87"
        stroke="#1E1B3A"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Back page stack shadow */}
      <path
        d="M23 41C23 36 39 33 62 39C85 33 101 36 101 41V82C86 78 71 79 62 84C53 79 38 78 23 82V41Z"
        fill="#FFE5DB"
        stroke="#1E1B3A"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      {/* Open white/cream pages */}
      <path
        d="M27 36C39 32 52 34 62 40V80C52 75 39 74 27 77V36Z"
        fill="#FFFBF9"
        stroke="#1E1B3A"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M97 36C85 32 72 34 62 40V80C72 75 85 74 97 77V36Z"
        fill="#FFF7F3"
        stroke="#1E1B3A"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Spine center crease */}
      <path d="M62 40V81" stroke="#1E1B3A" strokeWidth="2.1" strokeLinecap="round" />

      {/* Left page mini illustration block & text lines */}
      <rect x="35" y="45" width="19" height="10" rx="2" fill="#FFD3C3" />
      <path d="M35 61H54" stroke="#E5B7A8" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M35 67H50" stroke="#E5B7A8" strokeWidth="2.4" strokeLinecap="round" />

      {/* Right page text lines */}
      <path d="M70 46H89" stroke="#E5B7A8" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M70 53H89" stroke="#E5B7A8" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M70 60H85" stroke="#E5B7A8" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M70 67H88" stroke="#E5B7A8" strokeWidth="2.4" strokeLinecap="round" />

      {/* Cute coral bookmark ribbon */}
      <path
        d="M73 36V58L77.5 54L82 58V35.5"
        fill="#FF6F59"
        stroke="#1E1B3A"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Mini Games card illustration: Retro pastel game controller with cord & colorful buttons
 */
export function MiniGamesIllustration({ className = 'w-28 h-24' }) {
  return (
    <svg viewBox="0 0 128 112" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      {/* Soft pastel circle behind icon */}
      <circle cx="64" cy="59" r="44" fill="#D0F2EC" />

      {/* Playful motion lines top right */}
      <path d="M98 25L103 19" stroke="#5CCAC0" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M105 32L112 29" stroke="#FF927B" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M106 41L112 42" stroke="#FFD15C" strokeWidth="2.6" strokeLinecap="round" />

      {/* Controller cord */}
      <path
        d="M64 41C64 31 59 27 65 21C71 15 80 18 82 10"
        stroke="#1E1B3A"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {/* Subtle cord inner tint */}
      <path
        d="M64 41C64 31 59 27 65 21C71 15 80 18 82 10"
        stroke="#70CFC5"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeDasharray="1 0"
        opacity="0.6"
      />

      {/* Controller body */}
      <path
        d="M41 41H87C99 41 107 52 109 67C111 81 103 90 95 89C88 88 83 80 78 76H50C45 80 40 88 33 89C25 90 17 81 19 67C21 52 29 41 41 41Z"
        fill="#FFFFFF"
        stroke="#1E1B3A"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Soft inner shading bottom */}
      <path
        d="M22.5 74C25 83 31 86.5 34.5 86C40 85 45 77 49 73H79C83 77 88 85 93.5 86C97 86.5 103 83 105.5 74"
        fill="#E5F8F6"
        opacity="0.9"
      />

      {/* Left D-pad */}
      <path
        d="M36 53H43V59H49V66H43V72H36V66H30V59H36V53Z"
        fill="#F4B28C"
        stroke="#1E1B3A"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Center start/select pills */}
      <rect x="55" y="61" width="7" height="3.6" rx="1.8" fill="#89CBC6" stroke="#1E1B3A" strokeWidth="1.2" />
      <rect x="66" y="61" width="7" height="3.6" rx="1.8" fill="#89CBC6" stroke="#1E1B3A" strokeWidth="1.2" />

      {/* Right colorful action buttons */}
      <circle cx="88" cy="54" r="4.4" fill="#FFD35C" stroke="#1E1B3A" strokeWidth="1.8" />
      <circle cx="96" cy="62" r="4.4" fill="#FF8C7A" stroke="#1E1B3A" strokeWidth="1.8" />
      <circle cx="80" cy="62" r="4.4" fill="#77CFE8" stroke="#1E1B3A" strokeWidth="1.8" />
      <circle cx="88" cy="70" r="4.4" fill="#A990F4" stroke="#1E1B3A" strokeWidth="1.8" />

      {/* Tiny sparkle */}
      <circle cx="24" cy="39" r="2.2" fill="#8DE2D8" />
      <circle cx="96" cy="34" r="1.9" fill="#FFD15C" />
    </svg>
  );
}

/**
 * Puzzles card illustration: 4 interlocking colorful pastel jigsaw puzzle pieces
 */
export function PuzzlesIllustration({ className = 'w-28 h-24' }) {
  return (
    <svg viewBox="0 0 128 112" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      {/* Soft pastel circle behind icon */}
      <circle cx="64" cy="57" r="44" fill="#E4D9FB" />

      {/* Tiny sparkles around puzzle */}
      <path
        d="M96 22L97.6 26.4L102 28L97.6 29.6L96 34L94.4 29.6L90 28L94.4 26.4L96 22Z"
        fill="#FFFFFF"
      />
      <circle cx="29" cy="27" r="2.5" fill="#C4B0F6" />
      <circle cx="101" cy="74" r="2.3" fill="#B59DF4" />
      <circle cx="31" cy="85" r="2" fill="#F9B5CD" />

      <g transform="rotate(-8 64 57)">
        {/* Top-left piece (Yellow) */}
        <path
          d="M34 30H50C50 25 58 25 58 30H64V44C69 44 69 52 64 52V60H48C48 65 40 65 40 60H34V30Z"
          fill="#FFE07D"
          stroke="#1E1B3A"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Top-right piece (Coral Pink) */}
        <path
          d="M64 30H94V46C99 46 99 54 94 54V60H80C80 55 72 55 72 60H64V52C69 52 69 44 64 44V30Z"
          fill="#F99AA0"
          stroke="#1E1B3A"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Bottom-left piece (Mint Teal) */}
        <path
          d="M34 60H40C40 65 48 65 48 60H64V74C59 74 59 82 64 82V90H34V74C29 74 29 66 34 66V60Z"
          fill="#8AE0D6"
          stroke="#1E1B3A"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Bottom-right piece (Lavender Purple) */}
        <path
          d="M64 60H72C72 55 80 55 80 60H94V90H78C78 95 70 95 70 90H64V82C59 82 59 74 64 74V60Z"
          fill="#B693F6"
          stroke="#1E1B3A"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Soft white inner highlight strokes for playful polish */}
        <path d="M40 36H46" stroke="#FFF9E0" strokeWidth="2.2" strokeLinecap="round" opacity="0.8" />
        <path d="M71 36H84" stroke="#FFD6D9" strokeWidth="2.2" strokeLinecap="round" opacity="0.8" />
        <path d="M40 67V76" stroke="#CCF7F2" strokeWidth="2.2" strokeLinecap="round" opacity="0.8" />
        <path d="M84 67V79" stroke="#DECFFD" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
      </g>
    </svg>
  );
}

/**
 * Sudoku card illustration: Rounded 3x3 pastel logic grid with crisp numbers
 */
export function SudokuIllustration({ className = 'w-28 h-24' }) {
  return (
    <svg viewBox="0 0 128 112" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      {/* Soft pastel circle behind icon */}
      <circle cx="64" cy="57" r="44" fill="#FDF0BA" />

      {/* Outer shadow card */}
      <rect x="29" y="24" width="70" height="70" rx="10" fill="#F2D980" opacity="0.45" />

      {/* Main grid frame */}
      <rect
        x="27"
        y="21"
        width="72"
        height="72"
        rx="10"
        fill="#FFFFFF"
        stroke="#1E1B3A"
        strokeWidth="2.6"
      />

      {/* Colored cells clipped cleanly inside rounded corners */}
      <clipPath id="sudokuClip">
        <rect x="28.3" y="22.3" width="69.4" height="69.4" rx="8.8" />
      </clipPath>
      <g clipPath="url(#sudokuClip)">
        {/* Top-left: Teal */}
        <rect x="27" y="21" width="24" height="24" fill="#99DFD7" />
        {/* Top-middle: Soft Lavender */}
        <rect x="51" y="21" width="24" height="24" fill="#FFFFFF" />
        {/* Top-right: Warm Yellow */}
        <rect x="75" y="21" width="24" height="24" fill="#FFE082" />
        {/* Middle-center: Soft Yellow */}
        <rect x="51" y="45" width="24" height="24" fill="#FFF2B3" />
        {/* Bottom-left: Warm Yellow */}
        <rect x="27" y="69" width="24" height="24" fill="#FFE082" />
        {/* Bottom-right: Coral Peach */}
        <rect x="75" y="69" width="24" height="24" fill="#FBB4A5" />
      </g>

      {/* Grid lines */}
      <path d="M51 21V93" stroke="#1E1B3A" strokeWidth="2.1" />
      <path d="M75 21V93" stroke="#1E1B3A" strokeWidth="2.1" />
      <path d="M27 45H99" stroke="#1E1B3A" strokeWidth="2.1" />
      <path d="M27 69H99" stroke="#1E1B3A" strokeWidth="2.1" />

      {/* Crisp numbers */}
      <text
        x="39"
        y="39"
        textAnchor="middle"
        fill="#1E1B3A"
        fontSize="16.5"
        fontWeight="700"
        fontFamily="Fredoka, Nunito, sans-serif"
      >
        3
      </text>
      <text
        x="63"
        y="39"
        textAnchor="middle"
        fill="#1E1B3A"
        fontSize="16.5"
        fontWeight="700"
        fontFamily="Fredoka, Nunito, sans-serif"
      >
        7
      </text>
      <text
        x="63"
        y="63"
        textAnchor="middle"
        fill="#1E1B3A"
        fontSize="16.5"
        fontWeight="700"
        fontFamily="Fredoka, Nunito, sans-serif"
      >
        5
      </text>
      <text
        x="87"
        y="87"
        textAnchor="middle"
        fill="#1E1B3A"
        fontSize="16.5"
        fontWeight="700"
        fontFamily="Fredoka, Nunito, sans-serif"
      >
        8
      </text>

      {/* Tiny sparkle accents */}
      <circle cx="106" cy="28" r="2.2" fill="#FFD15C" />
      <circle cx="19" cy="40" r="2" fill="#F9BE8B" />
    </svg>
  );
}
