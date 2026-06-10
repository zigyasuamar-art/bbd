import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Heart } from 'lucide-react';
import HelloKittySVG, { PinkBowSVG } from './HelloKittySVG';
import { playCuteSuccessMelody, playPopSound } from './AudioPlayer';

interface SurpriseLetterProps {
  onOpened: () => void;
}

export default function SurpriseLetter({ onOpened }: SurpriseLetterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);

  // We strictly adhere to the requested color palette:
  // Light Pink (#FFD1DC), Baby Pink (#FFC0CB), White (#FFFFFF), Soft Rose (#F8BBD0), deep dark rose (#880E4F).
  
  const handleOpenEnvelope = () => {
    if (isOpen) return;
    setIsOpen(true);
    playPopSound();
    
    // Play a delightful ascending musical melody after flap opens
    setTimeout(() => {
      setIsRevealed(true);
      playCuteSuccessMelody();
      onOpened(); // trigger confetti and gallery reveal in App.tsx
    }, 1200);
  };

  const letterText = `My beautiful Soniya, ❤️

Happy Birthday to the love of my life, my absolute favorite person, and my sweetest dream come true! 🎂🌸

From the moment you entered my life, you turned my world into a paradise of pink, filled with love and laughter. Your sweet smile, your kind eyes, and your beautiful soul make me fall in love with you more and more every single day. 

You are my Hello Kitty helper, my daily bundle of joy, and my safe haven. Having you by my side is the greatest blessing I could ever ask for. On your special day, I wish you endless happiness, beautiful miracles, and that all your dreams fly high like balloons.

I promise to hold your hand through every season of life, to dry your tears, and to keep you smiling forever.

Happy Birthday, My Love, My Wife, My Everything! 💖

With all my heart, I love you forever and always. 💕`;

  return (
    <div id="envelope-ceremony-section" className="flex flex-col items-center justify-center min-h-[450px] py-6 px-4">
      <AnimatePresence mode="wait">
        {!isRevealed ? (
          <motion.div
            key="envelope-view"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8, y: -20 }}
            transition={{ type: 'spring', damping: 20 }}
            className="flex flex-col items-center select-none cursor-pointer"
            onClick={handleOpenEnvelope}
          >
            {/* Instruction Label */}
            <motion.h2
              animate={{ y: [0, -5, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="text-2xl md:text-3xl font-cursive font-bold text-brand-dark mb-8 text-center drop-shadow-sm tracking-wide"
            >
              Open Your Special Birthday Letter 💌
            </motion.h2>

            {/* Tactile 3D Envelope */}
            <div id="birthday-envelope" className="relative w-[320px] h-[220px] md:w-[380px] md:h-[250px] bg-brand-rose border-4 border-brand-dark rounded-xl shadow-xl transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
              
              {/* Back Background flap cover */}
              <div id="envelope-inner" className="absolute inset-0 bg-brand-light rounded-lg overflow-hidden flex items-center justify-center">
                {/* Cute internal design decoration */}
                <div className="text-brand-rose opacity-40 select-none pointer-events-none p-4">
                  <Heart className="h-24 w-24 fill-current animate-pulse" />
                </div>
              </div>

              {/* Envelope flap */}
              <motion.div
                id="envelope-flap"
                initial={{ transformOrigin: 'top center', rotateX: 0 }}
                animate={isOpen ? { rotateX: 180, zIndex: 0 } : {}}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="absolute top-0 inset-x-0 h-1/2 bg-brand-rose border-b-2 border-brand-dark rounded-t-lg z-20 flex justify-center items-start"
                style={{ backfaceVisibility: 'hidden' }}
              >
                {/* Triangular shadow look */}
                <div className="w-0 h-0 border-l-[156px] border-l-transparent border-r-[156px] border-r-transparent border-t-[106px] border-t-white/10 md:border-l-[186px] md:border-r-[186px] md:border-t-[122px]" />
                
                {/* Hello Kitty head standard logo on the center of the flap */}
                <div className="absolute top-1/4">
                  <HelloKittySVG variant="face" className="h-12 w-12" />
                </div>
              </motion.div>

              {/* Inside paper (visible sliding out) */}
              <motion.div
                id="envelope-paper-slide"
                initial={{ y: 0, scale: 0.95, zIndex: 10 }}
                animate={isOpen ? { y: -120, scale: 1.05, zIndex: 25 } : {}}
                transition={{ delay: 0.6, duration: 0.8, type: 'spring', damping: 15 }}
                className="absolute inset-x-4 top-4 h-[180px] bg-white border-2 border-brand-dark rounded-md shadow-md p-4 flex flex-col items-center justify-center text-center"
              >
                <div className="flex flex-col items-center">
                  <PinkBowSVG className="h-8 w-12 mb-2" />
                  <p className="font-handwritten text-lg font-bold text-brand-dark tracking-wide animate-pulse">
                    Sweetest Words Inside...
                  </p>
                  <p className="font-sans text-xs text-brand-deep mt-1">
                    For Soniya, My Queen 👑
                  </p>
                </div>
              </motion.div>

              {/* Front Sides of envelope */}
              <div id="envelope-front-flaps" className="absolute inset-0 z-20 pointer-events-none">
                {/* Left diagonal cover */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path d="M0,100 L45,50 L0,0 Z" fill="#FFC0CB" stroke="#880E4F" strokeWidth="1" />
                </svg>
                {/* Right diagonal cover */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path d="M100,100 L55,50 L100,0 Z" fill="#FFC0CB" stroke="#880E4F" strokeWidth="1" />
                </svg>
                {/* Bottom overlap cover */}
                <svg className="absolute inset-y-1/3 inset-x-0 w-full h-2/3" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path d="M0,100 L50,15 L100,100 Z" fill="#FFD1DC" stroke="#880E4F" strokeWidth="1" />
                </svg>
              </div>

              {/* Glowing Heart Sticker / Lock Seal */}
              <motion.div
                id="envelope-seal"
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30"
                animate={isOpen ? { scale: 0, opacity: 0 } : { scale: 1, opacity: 1 }}
                whileHover={{ scale: 1.15 }}
                transition={{ duration: 0.3 }}
              >
                <div className="relative flex items-center justify-center bg-white p-2.5 rounded-full border-4 border-brand-dark shadow-md">
                  <Heart className="h-8 w-8 text-brand-deep fill-brand-deep animate-beat cursor-pointer" />
                  {/* Whispering helper */}
                  <span className="absolute -bottom-8 bg-brand-dark text-white font-sans text-[9px] px-2 py-0.5 rounded-full font-bold whitespace-nowrap tracking-widest uppercase">
                    Click Me 💕
                  </span>
                </div>
              </motion.div>

              {/* Cute Hello Kitty stamps on corners of envelope */}
              <div className="absolute bottom-2 left-2 z-20 opacity-80 scale-75">
                <div className="h-6 w-6 bg-white border border-brand-rose text-brand-dark p-0.5 rounded font-sans text-[7px] text-center font-bold">
                  SONIYA
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          /* The Letter is Opened and Shown in Full Screen Magnificently */
          <motion.div
            key="letter-revealed"
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', damping: 25 }}
            className="w-full max-w-2xl bg-white border-4 border-brand-dark rounded-3xl p-6 md:p-10 shadow-2xl relative overflow-hidden"
          >
            {/* Elegant Background watermarks */}
            <div className="absolute -top-16 -right-16 text-brand-light opacity-15">
              <Heart className="h-64 w-64 fill-current" />
            </div>
            <div className="absolute -bottom-16 -left-16 text-brand-light opacity-15">
              <Heart className="h-64 w-64 fill-current" />
            </div>

            {/* Custom Hello Kitty Header on the Letter */}
            <div className="flex justify-between items-center border-b-2 border-dashed border-brand-rose pb-4 mb-6">
              <HelloKittySVG variant="face" className="h-14 w-14" />
              <div className="text-right">
                <span className="block font-cursive text-3xl font-bold text-brand-dark tracking-wide">
                  My Forever Love
                </span>
                <span className="block font-sans text-xs text-brand-deep italic">
                  Soniya's Special Day ✨
                </span>
              </div>
            </div>

            {/* Letter Body - beautiful multi-line typewriter staggered effect */}
            <div id="heartfelt-letter-body" className="relative z-10">
              <p className="font-handwritten text-xl md:text-2xl text-brand-dark leading-relaxed whitespace-pre-line text-left">
                {letterText.split(' ').map((word, index) => {
                  return (
                    <motion.span
                      key={index}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: index * 0.04,
                        duration: 0.4
                      }}
                      className="inline-block mr-1.5"
                    >
                      {word}
                    </motion.span>
                  );
                })}
              </p>
            </div>

            {/* Cute bottom decoration */}
            <div className="flex justify-between items-center mt-8 pt-4 border-t-2 border-dashed border-brand-rose">
              <motion.div
                animate={{ rotate: [-5, 5, -5] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                className="scale-90"
              >
                <PinkBowSVG className="h-10 w-16" />
              </motion.div>
              <div className="text-center font-handwritten text-lg font-bold text-brand-deep flex items-center gap-1">
                <span>With Love Always</span>
                <Heart className="h-4 w-4 fill-brand-deep text-brand-deep animate-ping" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
