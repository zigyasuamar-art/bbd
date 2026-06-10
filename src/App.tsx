import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Stars, Gift, Music, Calendar, Sparkles, AlertCircle, RefreshCw } from 'lucide-react';
import AudioPlayer, { playCuteSuccessMelody, playPopSound } from './components/AudioPlayer';
import Confetti from './components/Confetti';
import HelloKittySVG, { PinkBowSVG } from './components/HelloKittySVG';
import SurpriseLetter from './components/SurpriseLetter';
import PolaroidGallery from './components/PolaroidGallery';

type ScreenState = 'ask' | 'envelope' | 'celebration';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenState>('ask');
  const [confettiTrigger, setConfettiTrigger] = useState(false);
  const [musicTrigger, setMusicTrigger] = useState(false);
  const [hasBlownCandle, setHasBlownCandle] = useState(false);
  
  // "No 😝" button run-away properties
  const [noBtnState, setNoBtnState] = useState({
    x: 0,
    y: 0,
    escapes: 0
  });

  const escapeMessages = [
    "No 😝",
    "Wait, think again! 🥺",
    "Are you sure? 😜",
    "Nice try! 😘",
    "Over here! 😂",
    "Can't touch this! 💖",
    "Give up and click Yes! 💞",
    "I am inevitable! 👑",
    "Soniya, just say YES! 🥰"
  ];

  const handleEscapeNoButton = (e: React.MouseEvent | React.TouchEvent) => {
    // Prevent default click or double triggering on touch screens
    e.preventDefault();
    playPopSound();

    const maxDelta = 140; // pixel escape range
    // Generate a secure delta that is guaranteed to jump far enough away
    const randomSignX = Math.random() > 0.5 ? 1 : -1;
    const randomSignY = Math.random() > 0.5 ? 1 : -1;
    const newX = (Math.random() * 80 + 80) * randomSignX;
    const newY = (Math.random() * 80 + 80) * randomSignY;

    // Boundary locks: do not let it fly out of common container sight (keep within 160px bounds)
    setNoBtnState(prev => ({
      x: Math.abs(prev.x + newX) > 200 ? newX * 0.5 : prev.x + newX,
      y: Math.abs(prev.y + newY) > 160 ? newY * 0.5 : prev.y + newY,
      escapes: prev.escapes + 1
    }));
  };

  const handleYesClick = () => {
    playCuteSuccessMelody();
    setConfettiTrigger(true);
    // Automatically trigger synthesized romantic melody arpeggios
    setMusicTrigger(true);
    setCurrentScreen('envelope');

    // Reset confetti trigger after short period so it can be re-triggered
    setTimeout(() => {
      setConfettiTrigger(false);
    }, 2000);
  };

  const handleEnvelopeOpened = () => {
    setCurrentScreen('celebration');
    setConfettiTrigger(true);
    setTimeout(() => {
      setConfettiTrigger(false);
    }, 2000);
  };

  const resetSurprise = () => {
    playPopSound();
    setCurrentScreen('ask');
    setNoBtnState({ x: 0, y: 0, escapes: 0 });
    setHasBlownCandle(false);
    // Keep music playing once toggled, or reset it. Let's keep it playing.
  };

  return (
    <div
      id="surprise-root-container"
      className="min-h-screen bg-linear-to-b from-brand-light via-white to-brand-rose text-brand-dark overflow-x-hidden font-sans relative pb-16 selection:bg-brand-rose selection:text-white"
    >
      {/* Interactive Dreamy Synthesizer Music Player */}
      <AudioPlayer autoPlayTrigger={musicTrigger} />

      {/* Performant Floating Hearts and Confetti Exploder */}
      <Confetti triggerBurst={confettiTrigger} continuousFloat={true} />

      {/* Soft background decor stars and bows relative to viewports */}
      <div className="absolute top-24 left-4 md:left-12 opacity-30 select-none pointer-events-none animate-bounce" style={{ animationDuration: '4s' }}>
        <HelloKittySVG variant="face" className="h-[70px] w-[70px]" />
      </div>
      <div className="absolute top-36 right-4 md:right-16 opacity-30 select-none pointer-events-none animation-delay-500 animate-pulse">
        <PinkBowSVG className="h-12 w-20" />
      </div>
      <div className="absolute bottom-24 left-6 md:left-20 opacity-20 select-none pointer-events-none animate-bounce" style={{ animationDuration: '5s' }}>
        <PinkBowSVG className="h-10 w-16" />
      </div>
      <div className="absolute bottom-40 right-6 md:right-24 opacity-20 select-none pointer-events-none animate-pulse">
        <HelloKittySVG variant="face" className="h-[60px] w-[60px]" />
      </div>

      {/* Top Banner Ribbon */}
      <div id="top-title-ribbon" className="w-full bg-white/70 border-b-2 border-brand-rose py-3 px-4 backdrop-blur-md flex items-center justify-center gap-2 relative z-40 shadow-xs">
        <Heart className="h-4 w-4 fill-brand-deep text-brand-deep animate-ping" />
        <span className="font-handwritten text-lg font-bold text-brand-dark tracking-wide">
          Soniya's Birthday Surprise Website ✨
        </span>
        <Heart className="h-4 w-4 fill-brand-deep text-brand-deep animate-ping" />
      </div>

      <main className="container mx-auto px-4 max-w-4xl relative z-20 pt-8">
        <AnimatePresence mode="wait">
          
          {/* STAGE 1: ASK SCREEN */}
          {currentScreen === 'ask' && (
            <motion.div
              key="ask-screen"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center justify-center min-h-[75vh]"
            >
              {/* Giant Cute Hello Kitty Mascot Greeting */}
              <motion.div
                animate={{
                  y: [0, -10, 0],
                  scale: [1, 1.02, 1]
                }}
                transition={{
                  repeat: Infinity,
                  duration: 4,
                  ease: "easeInOut"
                }}
                className="w-48 h-48 md:w-56 md:h-56 mb-6 select-none drop-shadow-md"
              >
                <HelloKittySVG variant="balloon" />
              </motion.div>

              {/* Main Proposal Call to Action */}
              <div className="text-center max-w-lg bg-white/85 p-8 border-4 border-brand-dark rounded-3xl shadow-xl backdrop-blur-xs">
                {/* Decorative bow wrapper */}
                <div className="flex justify-center -mt-14 mb-4">
                  <motion.div whileHover={{ rotate: [-6, 6, -6] }}>
                    <PinkBowSVG className="h-14 w-20 drop-shadow-sm" />
                  </motion.div>
                </div>

                <h1 className="text-4xl md:text-6xl font-cursive font-bold text-brand-dark mb-4 tracking-wider leading-tight">
                  Do You Love Me? ❤️
                </h1>
                
                <p className="font-handwritten text-xl text-brand-deep mb-8 font-semibold">
                  A special surprise is waiting just for my princess, Soniya! ✨
                </p>

                {/* Proposal Buttons Stage */}
                <div
                  id="ask-buttons-container"
                  className="flex flex-row items-center justify-center gap-12 sm:gap-16 min-h-[160px] w-full relative"
                >
                  {/* YES BUTTON CONTAINER BLOCK - Left Side */}
                  <div className="w-1/2 flex justify-end pr-2 sm:pr-4">
                    <motion.button
                      id="yes-btn-proposal"
                      onClick={handleYesClick}
                      whileHover={{ scale: 1.15, rotate: 1 }}
                      whileTap={{ scale: 0.95 }}
                      className="z-10 px-6 py-3.5 sm:px-8 sm:py-4 bg-brand-deep hover:bg-brand-dark text-white font-sans text-base sm:text-lg font-bold rounded-full shadow-lg border-2 border-brand-dark cursor-pointer flex items-center justify-center gap-2 transform transition-colors tracking-wide"
                    >
                      <span>Yes 💖</span>
                    </motion.button>
                  </div>

                  {/* NO BUTTON CONTAINER BLOCK - Right Side */}
                  <div className="w-1/2 flex justify-start pl-2 sm:pl-4 relative h-[70px]">
                    <motion.button
                      id="no-btn-proposal"
                      onMouseEnter={handleEscapeNoButton}
                      onTouchStart={handleEscapeNoButton}
                      animate={{
                        x: noBtnState.x,
                        y: noBtnState.y
                      }}
                      transition={{ type: 'spring', damping: 12, stiffness: 220 }}
                      className="absolute left-2 sm:left-4 top-2 z-20 px-5 py-3 bg-white text-brand-dark font-sans text-xs sm:text-sm font-semibold rounded-full shadow-md border-2 border-brand-dark cursor-default select-none focus:outline-none whitespace-nowrap"
                    >
                      <span>
                        {noBtnState.escapes < escapeMessages.length 
                          ? escapeMessages[noBtnState.escapes] 
                          : escapeMessages[escapeMessages.length - 1]}
                      </span>
                    </motion.button>
                  </div>
                </div>

                {/* Playful counters */}
                {noBtnState.escapes > 0 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-xs font-bold font-sans text-brand-dark/60 mt-4 tracking-widest uppercase"
                  >
                    💗 Runaway Escapes: {noBtnState.escapes} / 9 💗
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}

          {/* STAGE 2: ENVELOPE OPENING STAGE */}
          {currentScreen === 'envelope' && (
            <motion.div
              key="envelope-screen"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center justify-center min-h-[75vh]"
            >
              <div className="w-full max-w-md bg-white/70 border-2 border-brand-rose p-4 md:p-6 rounded-3xl shadow-xl backdrop-blur-xs">
                <SurpriseLetter onOpened={handleEnvelopeOpened} />
              </div>
            </motion.div>
          )}

          {/* STAGE 3: THE HEARTFELT CELEBRATION */}
          {currentScreen === 'celebration' && (
            <motion.div
              key="celebration-screen"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="flex flex-col items-center space-y-12"
            >
              
              {/* Floating Headline */}
              <div className="text-center relative py-6">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', delay: 0.2 }}
                  className="inline-block"
                >
                  <PinkBowSVG className="h-10 w-16 mx-auto mb-2 animate-bounce" />
                </motion.div>

                {/* Glowing Birthday Greeting heading */}
                <h2 className="text-4xl md:text-7xl font-cursive font-bold text-brand-dark drop-shadow-md leading-tight text-center tracking-wide">
                  Happy Birthday <br className="sm:hidden" />
                  My Love, Soniya ❤️🎂
                </h2>
                
                <p className="font-handwritten text-xl md:text-2xl text-brand-deep font-bold mt-3 animate-pulse">
                  🌸 Celebrating the most beautiful soul 🌸
                </p>
              </div>

              {/* The Grand Birthday Greeting Card / Letter */}
              <div className="w-full">
                {/* Embedded letter component which reveals word-by-word */}
                <SurpriseLetter onOpened={() => {}} />
              </div>

              {/* Spectacular Polaroid Memories scrapbooking grid */}
              <div className="w-full pt-6">
                <PolaroidGallery />
              </div>

              {/* Extra Interactive feature: The Hello Kitty Candle Blowing Simulator */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="w-full max-w-lg bg-white border-4 border-brand-dark p-6 rounded-3xl shadow-xl flex flex-col items-center text-center relative overflow-hidden"
              >
                <div className="absolute top-2 left-2 text-brand-rose opacity-20">
                  <Heart className="h-12 w-12 fill-current" />
                </div>
                
                <span className="block px-3 py-1 rounded-full border border-brand-rose bg-brand-light/40 text-[10px] font-bold text-brand-deep font-sans uppercase mb-4">
                  Bake & Blow Game 🍰
                </span>

                <h4 className="text-2xl font-cursive font-bold text-brand-dark mb-2">
                  Make a Birthday Wish, Soniya! 💫
                </h4>
                
                <p className="font-handwritten text-base text-brand-deep mb-6 max-w-xs leading-tight">
                  Click the glowing candle below to blow it out and make your secret romantic dream come true!
                </p>

                {/* Vector Hello Kitty Cake blow section */}
                <div className="w-48 h-48 cursor-pointer select-none relative mb-4" onClick={() => {
                  playCuteSuccessMelody();
                  setHasBlownCandle(!hasBlownCandle);
                  setConfettiTrigger(true);
                  setTimeout(() => setConfettiTrigger(false), 2000);
                }}>
                  {hasBlownCandle ? (
                    // Blown out state
                    <div className="relative h-full w-full opacity-90 grayscale-[10%]">
                      <HelloKittySVG variant="cake" className="h-full w-full" />
                      {/* Black puff representing smoke */}
                      <motion.div
                        initial={{ opacity: 1, y: 40, scale: 0.5 }}
                        animate={{ opacity: 0, y: -20, scale: 1.5 }}
                        className="absolute left-[88px] top-[95px] text-brand-dark/20 font-bold font-sans text-xs"
                      >
                        🫧 Wish Made! 🫧
                      </motion.div>
                    </div>
                  ) : (
                    // Glowing candle state
                    <div className="relative h-full w-full animate-pulse">
                      <HelloKittySVG variant="cake" className="h-full w-full" />
                      <div className="absolute top-[80px] left-[78px] text-brand-deep animate-ping text-[10px] uppercase font-bold">
                        Blow! 🌬️
                      </div>
                    </div>
                  )}
                </div>

                <AnimatePresence>
                  {hasBlownCandle && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-brand-rose/40 border border-brand-rose p-3.5 rounded-2xl text-xs font-sans text-brand-dark font-medium max-w-xs mt-2"
                    >
                      👑 <strong className="text-brand-deep">Soniya's dream is registered in my heart!</strong> May you always remain healthy, smiling, and showered in Hello Kitty stickers. I love you! 💕
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* FINAL SCREEN: IMMERSIVE STATEMENTS */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="w-full max-w-xl bg-white border-4 border-brand-dark rounded-3xl p-8 text-center shadow-xl relative"
              >
                {/* Sparkle effects radiating from final box */}
                <div className="absolute -top-6 -left-6 text-brand-deep animate-bounce">
                  <Sparkles className="h-8 w-8 fill-current" />
                </div>
                <div className="absolute -bottom-6 -right-6 text-brand-deep animate-bounce" style={{ animationDelay: '1s' }}>
                  <Sparkles className="h-8 w-8 fill-current" />
                </div>

                <div className="flex justify-center mb-4">
                  <HelloKittySVG variant="sit" className="h-28 w-28 animate-pulse" />
                </div>

                {/* Ultimate declaration message */}
                <h3 className="text-3xl md:text-5xl font-cursive font-bold text-brand-dark mb-4 drop-shadow-sm animate-pulse">
                  I Love You Forever, Soniya ❤️
                </h3>

                <p className="font-handwritten text-xl text-brand-deep max-w-md mx-auto leading-relaxed mb-8">
                  From sunrise to sunset, across every star in the warm evening sky—my heart belongs only to you. You are my princess, now and for all eternity.
                </p>

                {/* Replay action selector */}
                <div id="replay-button-region" className="flex flex-col items-center justify-center pt-2">
                  <motion.button
                    id="replay-surprise-button"
                    onClick={resetSurprise}
                    whileHover={{ scale: 1.1, rotate: -1 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-3.5 bg-[#FFFFFF] hover:bg-brand-light text-brand-dark border-2 border-brand-dark rounded-full shadow-md font-sans text-xs font-bold tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer transition-all duration-200"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    <span>Replay the Surprise 💕</span>
                  </motion.button>
                </div>
              </motion.div>

            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Sweet Footer Copyright bar */}
      <footer className="w-full text-center mt-20 text-[10px] font-bold font-sans text-brand-rose tracking-widest uppercase">
        © {new Date().getFullYear()} Crafted with Love for Soniya 🎀
      </footer>
    </div>
  );
}
