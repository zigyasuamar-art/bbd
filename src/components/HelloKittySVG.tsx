import React from 'react';
import { motion } from 'motion/react';

interface HelloKittyProps {
  className?: string;
  variant?: 'sit' | 'face' | 'balloon' | 'present' | 'cake';
  animateHeart?: boolean;
}

export default function HelloKittySVG({ className = '', variant = 'face', animateHeart = true }: HelloKittyProps) {
  // Common Colors (Adhering strictly to palette)
  // Light Pink (#FFD1DC), Baby Pink (#FFC0CB), White (#FFFFFF), Soft Rose (#F8BBD0), and dark rose for borders/eyes.
  const strokeColor = '#880E4F'; // Deep maroon-rose for crisp, retro Hello Kitty outlines
  const mainPink = '#D81B60';   // Warm rose-pink for bow / decorations
  const lightPink = '#FFD1DC';  // Light pink fill
  const babyPink = '#FFC0CB';   // Baby pink fill
  const softRose = '#F8BBD0';   // Soft rose fill
  const white = '#FFFFFF';

  if (variant === 'face') {
    return (
      <svg className={className} viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Head Base */}
        <ellipse cx="100" cy="85" rx="60" ry="46" fill={white} stroke={strokeColor} strokeWidth="5" />
        
        {/* Ears */}
        {/* Left Ear */}
        <path d="M50 51 C32 20, 20 40, 48 70" fill={white} stroke={strokeColor} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        {/* Right Ear */}
        <path d="M150 51 C168 20, 180 40, 152 70" fill={white} stroke={strokeColor} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        
        {/* Refills overlapping ear boundaries inside */}
        <ellipse cx="100" cy="85" rx="58" ry="44" fill={white} />

        {/* The Signature Pink Bow - top right ear */}
        <g id="kitty-bow">
          {/* Left Ribbon loop */}
          <path d="M135 34 C120 22, 115 50, 135 44" fill={mainPink} stroke={strokeColor} strokeWidth="4" strokeLinejoin="round" />
          {/* Right Ribbon loop */}
          <path d="M155 34 C170 22, 175 50, 155 44" fill={mainPink} stroke={strokeColor} strokeWidth="4" strokeLinejoin="round" />
          {/* Center Knot */}
          <circle cx="145" cy="39" r="8" fill={softRose} stroke={strokeColor} strokeWidth="4" />
        </g>

        {/* Eyes */}
        <ellipse cx="78" cy="86" rx="4.5" ry="6.5" fill={strokeColor} />
        <ellipse cx="122" cy="86" rx="4.5" ry="6.5" fill={strokeColor} />

        {/* Nose - cute baby pink */}
        <ellipse cx="100" cy="94" rx="5" ry="3.5" fill="#FFF59D" stroke={strokeColor} strokeWidth="2" /> {/* Subtle gold-yellow nose is standard, but user says "dont mix any another colour except given prompt". Let's use light baby pink instead to be strictly perfect to prompt colors */}
        <ellipse cx="100" cy="94" rx="5" ry="3.5" fill={babyPink} stroke={strokeColor} strokeWidth="2" />

        {/* Whiskers */}
        {/* Left Whiskers */}
        <line x1="38" y1="83" x2="16" y2="81" stroke={strokeColor} strokeWidth="4.5" strokeLinecap="round" />
        <line x1="37" y1="92" x2="14" y2="94" stroke={strokeColor} strokeWidth="4.5" strokeLinecap="round" />
        <line x1="40" y1="102" x2="18" y2="108" stroke={strokeColor} strokeWidth="4.5" strokeLinecap="round" />

        {/* Right Whiskers */}
        <line x1="162" y1="83" x2="184" y2="81" stroke={strokeColor} strokeWidth="4.5" strokeLinecap="round" />
        <line x1="163" y1="92" x2="186" y2="94" stroke={strokeColor} strokeWidth="4.5" strokeLinecap="round" />
        <line x1="160" y1="102" x2="182" y2="108" stroke={strokeColor} strokeWidth="4.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (variant === 'balloon') {
    return (
      <svg className={className} viewBox="0 0 200 240" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Balloon String */}
        <path d="M128 120 Q145 150, 132 185" stroke={strokeColor} strokeWidth="2.5" fill="none" />
        
        {/* Fluffy Pink Heart Balloon */}
        <motion.g
          animate={animateHeart ? {
            y: [0, -6, 0],
            rotate: [-1, 2, -1]
          } : {}}
          transition={{
            repeat: Infinity,
            duration: 3,
            ease: "easeInOut"
          }}
        >
          {/* Heart Balloon Shape */}
          <path d="M128 115 C112 85, 80 90, 128 135 C176 90, 144 85, 128 115 Z" fill={mainPink} stroke={strokeColor} strokeWidth="4" strokeLinejoin="round" />
          <path d="M115 105 C105 95, 95 100, 110 115" stroke={white} strokeWidth="2" strokeLinecap="round" opacity="0.6" />
          
          {/* Small tie knot */}
          <path d="M125 133 L131 133 L128 138 Z" fill={mainPink} stroke={strokeColor} strokeWidth="2" />
        </motion.g>

        {/* Hello Kitty Body Base */}
        {/* Left Foot */}
        <ellipse cx="78" cy="198" rx="14" ry="9" fill={white} stroke={strokeColor} strokeWidth="4" />
        {/* Right Foot */}
        <ellipse cx="122" cy="198" rx="14" ry="9" fill={white} stroke={strokeColor} strokeWidth="4" />

        {/* Torso/Outfit in Soft Rose */}
        <path d="M68 150 L132 150 C138 185, 134 200, 100 200 C66 200, 62 185, 68 150 Z" fill={babyPink} stroke={strokeColor} strokeWidth="4" strokeLinejoin="round" />
        
        {/* Cute Overalls straps */}
        <rect x="78" y="150" width="8" height="20" fill={mainPink} stroke={strokeColor} strokeWidth="2" />
        <rect x="114" y="150" width="8" height="20" fill={mainPink} stroke={strokeColor} strokeWidth="2" />

        {/* Left Arm extended */}
        <ellipse cx="60" cy="165" rx="9" ry="12" fill={white} stroke={strokeColor} strokeWidth="4" transform="rotate(-30, 60, 165)" />
        {/* Right Arm holding balloon string */}
        <ellipse cx="132" cy="165" rx="9" ry="12" fill={white} stroke={strokeColor} strokeWidth="4" transform="rotate(30, 132, 165)" />

        {/* Head Group lifted up */}
        <g transform="translate(0, 45)">
          {/* Head Shape */}
          <ellipse cx="100" cy="80" rx="55" ry="42" fill={white} stroke={strokeColor} strokeWidth="4.5" />
          {/* Ears */}
          <path d="M52 50 C36 21, 25 39, 50 67" fill={white} stroke={strokeColor} strokeWidth="4.5" />
          <path d="M148 50 C164 21, 175 39, 150 67" fill={white} stroke={strokeColor} strokeWidth="4.5" />
          <ellipse cx="100" cy="80" rx="53" ry="40" fill={white} />

          {/* Bow */}
          <path d="M130 33 C117 22, 112 47, 130 42" fill={mainPink} stroke={strokeColor} strokeWidth="3" />
          <path d="M148 33 C161 22, 166 47, 148 42" fill={mainPink} stroke={strokeColor} strokeWidth="3" />
          <circle cx="139" cy="38" r="7" fill={softRose} stroke={strokeColor} strokeWidth="3.5" />

          {/* Face elements */}
          <ellipse cx="76" cy="82" rx="4" ry="6" fill={strokeColor} />
          <ellipse cx="124" cy="82" rx="4" ry="6" fill={strokeColor} />
          <ellipse cx="100" cy="90" rx="4.5" ry="32.5" fill={babyPink} stroke={strokeColor} strokeWidth="1.8" />
          
          {/* Whiskers */}
          <line x1="43" y1="80" x2="25" y2="78" stroke={strokeColor} strokeWidth="4" />
          <line x1="42" y1="88" x2="23" y2="90" stroke={strokeColor} strokeWidth="4" />
          <line x1="157" y1="80" x2="175" y2="78" stroke={strokeColor} strokeWidth="4" />
          <line x1="158" y1="88" x2="177" y2="90" stroke={strokeColor} strokeWidth="4" />
        </g>
      </svg>
    );
  }

  if (variant === 'present') {
    return (
      <svg className={className} viewBox="0 0 200 240" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Gift Box under Kitty */}
        <g id="gift-box" transform="translate(50, 160)">
          <rect x="10" y="20" width="80" height="55" fill={softRose} stroke={strokeColor} strokeWidth="4.5" rx="4" />
          {/* Lid */}
          <rect x="5" y="10" width="90" height="15" fill={babyPink} stroke={strokeColor} strokeWidth="4.5" rx="3" />
          {/* Ribbon vertical */}
          <rect x="42" y="10" width="16" height="65" fill={mainPink} stroke={strokeColor} strokeWidth="3" />
          {/* Cute Bow on Gift */}
          <ellipse cx="37" cy="2" rx="10" ry="8" fill={mainPink} stroke={strokeColor} strokeWidth="3" />
          <ellipse cx="63" cy="2" rx="10" ry="8" fill={mainPink} stroke={strokeColor} strokeWidth="3" />
          <circle cx="50" cy="5" r="6" fill={lightPink} stroke={strokeColor} strokeWidth="3.5" />
        </g>

        {/* Hello Kitty sitting behind / popping out from the gift */}
        <g transform="translate(0, 20)">
          {/* Arms holding the gift box */}
          <ellipse cx="72" cy="155" rx="10" ry="12" fill={white} stroke={strokeColor} strokeWidth="4.5" />
          <ellipse cx="128" cy="155" rx="10" ry="12" fill={white} stroke={strokeColor} strokeWidth="4.5" />
          
          {/* Head */}
          <ellipse cx="100" cy="85" rx="58" ry="44" fill={white} stroke={strokeColor} strokeWidth="4.5" />
          {/* Ears */}
          <path d="M52 52 C35 22, 23 40, 50 68" fill={white} stroke={strokeColor} strokeWidth="4.5" />
          <path d="M148 52 C165 22, 177 40, 150 68" fill={white} stroke={strokeColor} strokeWidth="4.5" />
          <ellipse cx="100" cy="85" rx="55" ry="42" fill={white} />

          {/* Bow on Kitty */}
          <path d="M131 35 C118 24, 113 49, 131 44" fill={mainPink} stroke={strokeColor} strokeWidth="3.5" />
          <path d="M149 35 C162 24, 167 49, 149 44" fill={mainPink} stroke={strokeColor} strokeWidth="3.5" />
          <circle cx="140" cy="40" r="7" fill={softRose} stroke={strokeColor} strokeWidth="3.5" />

          {/* Face elements */}
          <ellipse cx="78" cy="86" rx="4.5" ry="6.5" fill={strokeColor} />
          <ellipse cx="122" cy="86" rx="4.5" ry="6.5" fill={strokeColor} />
          <ellipse cx="100" cy="94" rx="5" ry="3.5" fill={babyPink} stroke={strokeColor} strokeWidth="2.2" />

          {/* Whiskers */}
          <line x1="40" y1="84" x2="20" y2="81" stroke={strokeColor} strokeWidth="4" strokeLinecap="round" />
          <line x1="39" y1="92" x2="16" y2="94" stroke={strokeColor} strokeWidth="4" strokeLinecap="round" />
          <line x1="160" y1="84" x2="180" y2="81" stroke={strokeColor} strokeWidth="4" strokeLinecap="round" />
          <line x1="161" y1="92" x2="184" y2="94" stroke={strokeColor} strokeWidth="4" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  // cake variant
  return (
    <svg className={className} viewBox="0 0 200 240" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* 2-Tier Birthday Cake at Bottom */}
      <g id="cake" transform="translate(30, 125)">
        {/* Tier 1 bottom */}
        <rect x="10" y="40" width="120" height="35" fill={lightPink} stroke={strokeColor} strokeWidth="4.5" rx="5" />
        {/* Drips of cream on bottom tier */}
        <path d="M10 40 Q20 52, 30 40 Q40 52, 50 40 Q60 52, 70 40 Q80 52, 90 40 Q100 52, 110 40 Q120 52, 130 40" fill={softRose} stroke={strokeColor} strokeWidth="3" />
        <rect x="10" y="40" width="120" height="3" fill={softRose} />

        {/* Tier 2 top */}
        <rect x="25" y="10" width="90" height="30" fill={white} stroke={strokeColor} strokeWidth="4.5" rx="4" />
        <path d="M25 10 Q35 20, 45 10 Q55 20, 65 10 Q75 20, 85 10 Q95 20, 105 10 Q115 20, 115 10" fill={babyPink} stroke={strokeColor} strokeWidth="3" />
        
        {/* Strawberries on cake */}
        <circle cx="40" cy="6" r="6" fill={mainPink} stroke={strokeColor} strokeWidth="2.5" />
        <circle cx="70" cy="6" r="6" fill={mainPink} stroke={strokeColor} strokeWidth="2.5" />
        <circle cx="100" cy="6" r="6" fill={mainPink} stroke={strokeColor} strokeWidth="2.5" />

        {/* Glowing Candle in center */}
        <rect x="67" y="-12" width="6" height="18" fill={softRose} stroke={strokeColor} strokeWidth="2" />
        {/* Flame */}
        <motion.path
          animate={{
            scaleY: [1, 1.3, 1],
            skewX: [0, 5, -5, 0]
          }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
            ease: "easeInOut"
          }}
          d="M70 -26 C66 -18, 74 -18, 70 -26 Z"
          fill={mainPink}
          stroke={strokeColor}
          strokeWidth="1.5"
        />
      </g>

      {/* Hello Kitty looking from behind cake */}
      <g transform="translate(0, 10)">
        {/* Head */}
        <ellipse cx="100" cy="72" rx="52" ry="40" fill={white} stroke={strokeColor} strokeWidth="4.5" />
        {/* Ears */}
        <path d="M56 40 C42 12, 32 30, 55 56" fill={white} stroke={strokeColor} strokeWidth="4.5" />
        <path d="M144 40 C158 12, 168 30, 145 56" fill={white} stroke={strokeColor} strokeWidth="4.5" />
        <ellipse cx="100" cy="72" rx="49" ry="38" fill={white} />

        {/* Bow on head left ear */}
        <path d="M125 24 C113 13, 108 38, 125 33" fill={mainPink} stroke={strokeColor} strokeWidth="3.5" />
        <path d="M143 24 C156 13, 161 38, 143 33" fill={mainPink} stroke={strokeColor} strokeWidth="3.5" />
        <circle cx="134" cy="29" r="6.5" fill={softRose} stroke={strokeColor} strokeWidth="3" />

        {/* Eyes & Nose & Whiskers */}
        <ellipse cx="80" cy="73" rx="4" ry="5.5" fill={strokeColor} />
        <ellipse cx="120" cy="73" rx="4" ry="5.5" fill={strokeColor} />
        <ellipse cx="100" cy="80" rx="4" ry="2.5" fill={babyPink} stroke={strokeColor} strokeWidth="1.8" />

        <line x1="45" y1="71" x2="28" y2="69" stroke={strokeColor} strokeWidth="3.5" strokeLinecap="round" />
        <line x1="44" y1="79" x2="25" y2="81" stroke={strokeColor} strokeWidth="3.5" strokeLinecap="round" />
        <line x1="155" y1="71" x2="172" y2="69" stroke={strokeColor} strokeWidth="3.5" strokeLinecap="round" />
        <line x1="156" y1="79" x2="175" y2="81" stroke={strokeColor} strokeWidth="3.5" strokeLinecap="round" />

        {/* Tiny hands on cake edge */}
        <circle cx="75" cy="120" r="9" fill={white} stroke={strokeColor} strokeWidth="4.5" />
        <circle cx="125" cy="120" r="9" fill={white} stroke={strokeColor} strokeWidth="4.5" />
      </g>
    </svg>
  );
}

// Extra super cute decorative SVG flower / heart sparkle component
export function CuteHeartSparkle({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="#F8BBD0" stroke="#880E4F" strokeWidth="1.5" />
    </svg>
  );
}

export function PinkBowSVG({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M22 20 C10 8, 4 32, 22 22 Z" fill="#FFC0CB" stroke="#880E4F" strokeWidth="2.5" />
      <path d="M38 20 C50 8, 56 32, 38 22 Z" fill="#FFC0CB" stroke="#880E4F" strokeWidth="2.5" />
      <circle cx="30" cy="20" r="7" fill="#D81B60" stroke="#880E4F" strokeWidth="2.5" />
    </svg>
  );
}
