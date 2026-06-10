import React from 'react';
import { motion } from 'motion/react';
import { Heart, Stars, Gift, Sparkles, Smile } from 'lucide-react';
import HelloKittySVG, { PinkBowSVG } from './HelloKittySVG';

interface MemoryCard {
  id: number;
  title: string;
  subtitle: string;
  date: string;
  illustrationType: 'soniya-queen' | 'kitty-balloon' | 'birthday-cake' | 'kitty-present';
  tilt: number;
}

const MEMORIES: MemoryCard[] = [
  {
    id: 1,
    title: "My Princess, Soniya 👑",
    subtitle: "Always shining brightest",
    date: "June 10",
    illustrationType: "soniya-queen",
    tilt: -3
  },
  {
    id: 2,
    title: "Dream Date 🎈",
    subtitle: "Riding on cute clouds",
    date: "Every Day",
    illustrationType: "kitty-balloon",
    tilt: 2
  },
  {
    id: 3,
    title: "The Birthday Chime 🎂",
    subtitle: "Make a wish, my love",
    date: "Soniya's Birthday",
    illustrationType: "birthday-cake",
    tilt: -2
  },
  {
    id: 4,
    title: "Lots of Surprises 🎁",
    subtitle: "Gifts from the heart",
    date: "Today & Forever",
    illustrationType: "kitty-present",
    tilt: 4
  }
];

export default function PolaroidGallery() {
  // Color palette constraint check: Light Pink (#FFD1DC), Baby Pink (#FFC0CB), White (#FFFFFF), Soft Rose (#F8BBD0), deep dark rose (#880E4F).

  return (
    <div id="polaroid-scrapbook-gallery" className="w-full max-w-5xl mx-auto py-12 px-4">
      {/* Gallery Header */}
      <div className="text-center mb-12">
        <span className="inline-block px-3 py-1 rounded-full border border-brand-rose bg-white text-xs font-bold text-brand-deep font-sans tracking-wide uppercase mb-3">
          Soniya's Polaroid Scrapbook 🌸
        </span>
        <h3 className="text-3xl md:text-5xl font-cursive font-bold text-brand-dark mb-4 drop-shadow-sm">
          Beautiful Slices of Joy ❤️
        </h3>
        <p className="font-handwritten text-lg md:text-xl text-brand-deep max-w-[420px] mx-auto text-center leading-relaxed">
          Stitched with sweet ribbons, pink bows, Hello Kitty hugs, and endless memories.
        </p>
      </div>

      {/* Grid wrapper */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {MEMORIES.map((card, idx) => {
          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{
                delay: idx * 0.15,
                type: 'spring',
                stiffness: 100,
                damping: 15
              }}
              whileHover={{
                scale: 1.05,
                rotate: card.tilt * 0.5,
                y: -10,
                transition: { duration: 0.2 }
              }}
              className="relative bg-white border-2 border-brand-dark p-4 pb-8 rounded-sm shadow-lg max-w-[260px] mx-auto flex flex-col justify-between"
              style={{ rotate: `${card.tilt}deg` }}
            >
              {/* Cute Washi Scrapbook Tape over the top of the polaroid */}
              <div
                className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 bg-brand-light/70 border border-brand-rose/50 rounded shadow-sm z-20 backdrop-blur-xs flex items-center justify-center font-sans text-[8px] font-bold text-brand-dark opacity-90 tracking-widest uppercase"
                style={{ rotate: `${idx % 2 === 0 ? 2 : -2}deg` }}
              >
                🎀 Sweet 🎀
              </div>

              {/* Photo Stage (Pastel inner box containing custom illustrations) */}
              <div className="relative w-full aspect-square bg-[#FFF9FA] border border-brand-rose/50 rounded overflow-hidden flex items-center justify-center p-3 mb-4 select-none">
                
                {/* Embedded custom SVGs or Illustrations */}
                {card.illustrationType === 'soniya-queen' && (
                  <div className="relative w-full h-full flex flex-col items-center justify-center">
                    {/* Handdrawn Beautiful Princess Heart Portrait */}
                    <svg className="w-full h-full" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="42" fill="#FFE5EC" stroke="#880E4F" strokeWidth="2" strokeDasharray="3,3" />
                      
                      {/* Heart crown */}
                      <path d="M38 32 L44 38 L50 28 L56 38 L62 32 L58 44 L42 44 Z" fill="#F8BBD0" stroke="#880E4F" strokeWidth="2" />
                      
                      {/* Girl face abstract silhouette with cute long dark locks */}
                      <path d="M42 47 C32 47, 30 75, 42 85 C45 80, 48 85, 50 82 C52 85, 55 80, 58 85 C70 75, 68 47, 58 47" fill="#880E4F" opacity="0.15" />
                      <path d="M40 46 C32 46, 28 65, 34 82 C38 65, 42 55, 46 55 C50 55, 54 55, 58 55 C62 55, 66 65, 70 82 C76 65, 72 46, 64 46 Z" fill="#880E4F" />
                      
                      <ellipse cx="50" cy="62" rx="14" ry="16" fill="#FFFFFF" stroke="#880E4F" strokeWidth="2" />
                      {/* Closed eyes of princess sleeping */}
                      <path d="M43 62 Q46 64, 47 62" stroke="#880E4F" strokeWidth="1.5" fill="none" />
                      <path d="M53 62 Q54 64, 57 62" stroke="#880E4F" strokeWidth="1.5" fill="none" />
                      {/* Soft blushing cheeks */}
                      <circle cx="43" cy="66" r="2.5" fill="#FFC0CB" />
                      <circle cx="57" cy="66" r="2.5" fill="#FFC0CB" />
                      
                    </svg>
                    {/* Blinking stars */}
                    <motion.div
                      animate={{ opacity: [0.2, 1, 0.2] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                      className="absolute top-2 right-4 text-brand-deep"
                    >
                      <Sparkles className="h-4 w-4 fill-current" />
                    </motion.div>
                  </div>
                )}

                {card.illustrationType === 'kitty-balloon' && (
                  <div className="w-full h-full flex items-center justify-center p-2">
                    <HelloKittySVG variant="balloon" className="h-full w-full" />
                  </div>
                )}

                {card.illustrationType === 'birthday-cake' && (
                  <div className="w-full h-full flex items-center justify-center p-2">
                    <HelloKittySVG variant="cake" className="h-full w-full" />
                  </div>
                )}

                {card.illustrationType === 'kitty-present' && (
                  <div className="w-full h-full flex items-center justify-center p-2">
                    <HelloKittySVG variant="present" className="h-full w-full" />
                  </div>
                )}

                {/* Sparkling dots on layout border */}
                <div className="absolute inset-1 pointer-events-none border-2 border-dashed border-brand-rose/20 rounded" />
              </div>

              {/* Title & Romantic Subtitles (Polaroid writing style) */}
              <div className="text-center font-handwritten select-none">
                <h4 className="text-xl font-bold text-brand-dark mb-1 tracking-wide line-clamp-1 leading-tight">
                  {card.title}
                </h4>
                <p className="text-sm text-brand-deep italic font-medium leading-none mb-3">
                  "{card.subtitle}"
                </p>
                
                {/* Date stamp styled custom marker */}
                <div className="flex items-center justify-center gap-1.5 mt-2 pt-2 border-t border-brand-light/80">
                  <div className="h-1.5 w-1.5 rounded-full bg-brand-deep animate-ping" />
                  <span className="font-sans text-[9px] uppercase tracking-widest font-bold text-brand-rose">
                    {card.date}
                  </span>
                </div>
              </div>

              {/* Little cute corner stamp */}
              <div className="absolute bottom-2 right-2 text-brand-rose opacity-40">
                <Heart className="h-3 w-3 fill-current" />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Floating Sparkles decorative visual overlay */}
      <div id="sparkle-row" className="flex justify-center gap-6 mt-8 text-brand-rose">
        <Stars className="h-5 w-5 animate-spin text-brand-deep" style={{ animationDuration: '6s' }} />
        <Smile className="h-5 w-5 animate-pulse" />
        <Heart className="h-5 w-5 fill-current text-brand-baby" />
        <Smile className="h-5 w-5 animate-pulse" />
        <Stars className="h-5 w-5 animate-spin text-brand-deep" style={{ animationDuration: '8s' }} />
      </div>
    </div>
  );
}
