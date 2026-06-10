import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, Sparkles, Smile, Upload, Video, Play, Pause, 
  Tv, Camera, Trash2, Maximize2, Gift, RefreshCw 
} from 'lucide-react';
import HelloKittySVG, { PinkBowSVG } from './HelloKittySVG';

interface MemoryCard {
  id: number;
  title: string;
  subtitle: string;
  date: string;
  description: string;
  illustrationType: 'flower-crown' | 'birthday-cake' | 'floral-vibes' | 'teddy-filter' | 'pillow-talk' | 'golden-hair' | 'pink-bow';
  tilt: number;
}

const MEMORIES: MemoryCard[] = [
  {
    id: 1,
    title: "Flower Princess 🌸",
    subtitle: "Smiling like a beautiful dream",
    date: "A Precious Day",
    description: "Wearing a red-and-black plaid collar school uniform shirt, posing with a cute yellow flower crown filter overlay.",
    illustrationType: "flower-crown",
    tilt: -3
  },
  {
    id: 2,
    title: "Sweet Birthday Cake 🎂",
    subtitle: "Making of a sweet wish!",
    date: "June 10",
    description: "Holding a gorgeous blue birthday cake with butterflies and candles, smiling through those cute round glasses.",
    illustrationType: "birthday-cake",
    tilt: 2
  },
  {
    id: 3,
    title: "Golden Hour Floral 🌷",
    subtitle: "Shining brighter than the sun",
    date: "Always Beautiful",
    description: "Looking stunning in a beautiful dark floral print top, with wavy dark locks framing that adorable face.",
    illustrationType: "floral-vibes",
    tilt: -2
  },
  {
    id: 4,
    title: "Cute B&W Teddy 🧸",
    subtitle: "Playful pouts and fuzzy ears",
    date: "Cozy Afternoons",
    description: "Playing with those cute round glasses in black & white, showing the adorable floating bear ears filter.",
    illustrationType: "teddy-filter",
    tilt: 4
  },
  {
    id: 5,
    title: "Comfy Pillow Talk 🛏️",
    subtitle: "Sweeter than candy canes",
    date: "Lazy Sundays",
    description: "Lying down on a cozy pillow, looking right at the camera with glasses and a soft, adorable smile.",
    illustrationType: "pillow-talk",
    tilt: -4
  },
  {
    id: 6,
    title: "Pure Happiness ✨",
    subtitle: "The magical golden sparkle",
    date: "Forever Gold",
    description: "Touching gorgeous silky locks, smiling warmly, wearing a delicate golden bracelet on the wrist.",
    illustrationType: "golden-hair",
    tilt: 3
  },
  {
    id: 7,
    title: "Hello Kitty Sweetheart 🎀",
    subtitle: "Our cute pink mascot's twin!",
    date: "Sweetest Sonpapdi",
    description: "Smiling brightly with a super cute pink Hello Kitty bow filter shining on top of that beautiful head.",
    illustrationType: "pink-bow",
    tilt: -1
  }
];

interface VideoCard {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  colorTheme: string;
}

const VIDEO_SLOTS: VideoCard[] = [
  {
    id: 1,
    title: "sonpapdi ke biceps 💪💖",
    subtitle: "Showcasing those strong & cute moves",
    description: "Our strong cheerleader showing off her incredible energy and biceps!",
    colorTheme: "from-brand-rose/10 to-brand-light/30"
  },
  {
    id: 2,
    title: "hayeeee sonaaa 😍✨",
    subtitle: "Simply heart-melting & gorgeous",
    description: "An absolutely stunning preview that leaves me gasping 'hayeeee sonaaa' every time!",
    colorTheme: "from-brand-light/30 to-brand-baby/20"
  }
];

// Simple self-contained IndexedDB loader for videos and high quality photos
const DB_NAME = 'SoniyaMemoriesDB';
const STORE_NAME = 'media';

function getIDBStore(mode: IDBTransactionMode): Promise<{ store: IDBObjectStore, transaction: IDBTransaction }> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => {
      const db = request.result;
      const transaction = db.transaction(STORE_NAME, mode);
      const store = transaction.objectStore(STORE_NAME);
      resolve({ store, transaction });
    };
    request.onerror = () => reject(request.error);
  });
}

function saveToIDB(key: string, data: string): Promise<void> {
  return getIDBStore('readwrite').then(({ store }) => {
    return new Promise((resolve, reject) => {
      const req = store.put(data, key);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  });
}

function getFromIDB(key: string): Promise<string | null> {
  return getIDBStore('readonly').then(({ store }) => {
    return new Promise<string | null>((resolve, reject) => {
      const req = store.get(key);
      req.onsuccess = () => resolve((req.result as string) || null);
      req.onerror = () => reject(req.error);
    });
  }).catch(() => null);
}

function deleteFromIDB(key: string): Promise<void> {
  return getIDBStore('readwrite').then(({ store }) => {
    return new Promise<void>((resolve, reject) => {
      const req = store.delete(key);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  });
}

function saveBlobToIDB(key: string, blob: Blob): Promise<void> {
  return getIDBStore('readwrite').then(({ store }) => {
    return new Promise<void>((resolve, reject) => {
      const req = store.put(blob, key);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  });
}

function getBlobFromIDB(key: string): Promise<Blob | null> {
  return getIDBStore('readonly').then(({ store }) => {
    return new Promise<Blob | null>((resolve, reject) => {
      const req = store.get(key);
      req.onsuccess = () => resolve((req.result as Blob) || null);
      req.onerror = () => reject(req.error);
    });
  }).catch(() => null);
}

const FALLBACK_IMAGES: Record<number, string> = {
  1: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&auto=format&fit=crop&q=80", // Flower Princess
  2: "https://images.unsplash.com/photo-1581403341630-a6e0b9d2d257?w=600&auto=format&fit=crop&q=80", // Sweet Birthday Cake
  3: "https://images.unsplash.com/photo-1614085750266-905e8bfa1689?w=600&auto=format&fit=crop&q=80", // Golden Hour Floral
  4: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=600&auto=format&fit=crop&q=80", // Cute B&W Teddy
  5: "https://images.unsplash.com/photo-1516624683217-bf02fc6b6b7c?w=600&auto=format&fit=crop&q=80", // Comfy Pillow Talk
  6: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&auto=format&fit=crop&q=80", // Pure Happiness
  7: "https://images.unsplash.com/photo-1619194617062-5a61b9c6a049?w=600&auto=format&fit=crop&q=80"  // Hello Kitty Sweetheart
};

const FALLBACK_VIDEOS: Record<number, string> = {
  1: "https://assets.mixkit.co/videos/preview/mixkit-young-woman-with-flowers-in-her-hair-4614-large.mp4",
  2: "https://assets.mixkit.co/videos/preview/mixkit-curious-woman-with-glasses-looking-at-camera-40131-large.mp4"
};

export default function PolaroidGallery() {
  const [images, setImages] = useState<Record<number, string>>({});
  const [videos, setVideos] = useState<Record<number, string>>({});
  const [showHelperToast, setShowHelperToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const isLocked = true;

  // Load saved images & videos from localStorage & IndexedDB on mount
  useEffect(() => {
    const loadedImages: Record<number, string> = {};
    // Load from localStorage
    MEMORIES.forEach(m => {
      const saved = localStorage.getItem(`soniya_memory_photo_${m.id}`);
      if (saved) {
        loadedImages[m.id] = saved;
      }
    });

    // Load from IndexedDB as backup/higher capacity
    Promise.all(
      MEMORIES.map(m =>
        getFromIDB(`soniya_memory_photo_idb_${m.id}`).then(idbSaved => {
          if (idbSaved) {
            loadedImages[m.id] = idbSaved;
          }
        })
      )
    ).then(() => {
      setImages({ ...loadedImages });
    });

    // Load videos from IndexedDB persistently
    const loadedVideos: Record<number, string> = {};
    Promise.all(
      VIDEO_SLOTS.map(v =>
        getBlobFromIDB(`soniya_memory_video_${v.id}`).then(blob => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            loadedVideos[v.id] = url;
          }
        })
      )
    ).then(() => {
      setVideos(loadedVideos);
    });
  }, []);

  // Display a custom temporary floating toast
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setShowHelperToast(true);
    setTimeout(() => {
      setShowHelperToast(false);
    }, 4000);
  };

  return (
    <div id="polaroid-scrapbook-gallery" className="w-full max-w-5xl mx-auto py-12 px-2 sm:px-4">
      {/* Gallery Header */}
      <div className="text-center mb-10">
        <span className="inline-block px-3 py-1 rounded-full border-2 border-brand-dark bg-white text-[10px] font-bold text-brand-deep font-sans tracking-widest uppercase mb-3 shadow-xs">
          Interactive Scrapbook 🌸
        </span>
        
        {/* Static secured title */}
        <h3 
          className="text-3xl md:text-5xl font-cursive font-bold text-brand-dark mb-4 drop-shadow-sm select-none cursor-default inline-block px-4 py-1 rounded-xl"
          title="Soniya's Personal Gallery"
        >
          Soniya's Personal Gallery ❤️
        </h3>

        <p className="font-handwritten text-lg md:text-xl text-brand-deep max-w-lg mx-auto text-center leading-relaxed">
          Sweet visual chronicles of our lovely princess, Soniya!
          <strong className="block text-brand-dark mt-2.5 text-xs font-sans bg-brand-light/40 py-2 px-4 rounded-2xl border border-dashed border-brand-rose">
            🔒 Gallery is permanently protected to keep your sweet moments safe!
          </strong>
        </p>
      </div>

      {/* Grid of Polaroid Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 gap-y-10 mb-16">
        {MEMORIES.map((card, idx) => {
          const currentImage = images[card.id] || FALLBACK_IMAGES[card.id];
          const hasImage = !!currentImage;

          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 35, scale: 0.93 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.08, type: 'spring', stiffness: 90, damping: 14 }}
              className="relative bg-white border-2 border-brand-dark p-3 pb-7 rounded-sm shadow-md max-w-[250px] w-full mx-auto flex flex-col justify-between select-none transition-all duration-200 cursor-default hover:border-brand-deep group"
              style={{ rotate: `${card.tilt}deg` }}
            >
              {/* Tape decor */}
              <div
                className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-20 h-6 bg-brand-light/90 border border-brand-rose/60 rounded shadow-xs z-20 flex items-center justify-center font-sans text-[8px] font-bold text-brand-dark opacity-90 tracking-widest uppercase pointer-events-none"
                style={{ rotate: `${idx % 2 === 0 ? 1.5 : -1.5}deg` }}
              >
                🎀 Sweet 🎀
              </div>

              {/* Photo Box Area */}
              <div className="relative w-full aspect-square bg-[#FEFBFB] border border-brand-rose/40 rounded overflow-hidden flex items-center justify-center p-2 mb-3">
                {hasImage ? (
                  // Real Image (Either customized or beautiful fallback)
                  <div className="relative w-full h-full overflow-hidden rounded-xs">
                    <img
                      src={currentImage}
                      alt={card.title}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover select-none transition-transform duration-300 group-hover:scale-105 ${
                        card.illustrationType === 'teddy-filter' ? 'grayscale contrast-110' : ''
                      }`}
                    />

                    {/* Highly polished filter overlays directly on top of the portrait photo */}
                    {card.illustrationType === 'flower-crown' && (
                      <div className="absolute top-1 left-0 right-0 flex justify-center pointer-events-none drop-shadow">
                        <span className="text-base animate-bounce" style={{ animationDuration: '3.5s' }}>🌸👑🌸</span>
                      </div>
                    )}
                    {card.illustrationType === 'birthday-cake' && (
                      <div className="absolute inset-0 pointer-events-none">
                        <div className="absolute bottom-2 right-2 bg-white/95 border border-brand-rose px-1.5 py-0.5 rounded-md text-[9px] font-bold text-brand-deep flex items-center gap-0.5 shadow-xs animate-pulse">
                          <span>🎂 Wish ✨</span>
                        </div>
                        <div className="absolute top-1.5 right-1.5 text-base animate-bounce" style={{ animationDuration: '4s' }}>🦋</div>
                      </div>
                    )}
                    {card.illustrationType === 'floral-vibes' && (
                      <div className="absolute inset-0 pointer-events-none flex items-end justify-center pb-2">
                        <span className="bg-brand-rose/40 text-[8px] uppercase tracking-widest text-[#880E4F] font-bold px-1.5 py-0.5 rounded backdrop-blur-[1px]">🌷 Floral Vibes</span>
                      </div>
                    )}
                    {card.illustrationType === 'teddy-filter' && (
                      <div className="absolute inset-0 pointer-events-none">
                        <div className="absolute -top-1 left-2.5 text-base drop-shadow-sm filter hue-rotate-15">🧸</div>
                        <div className="absolute -top-1 right-2.5 text-base drop-shadow-sm filter hue-rotate-15">🧸</div>
                      </div>
                    )}
                    {card.illustrationType === 'pillow-talk' && (
                      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                        <Heart className="h-4 w-4 text-brand-rose fill-brand-rose animate-pulse" />
                      </div>
                    )}
                    {card.illustrationType === 'golden-hair' && (
                      <div className="absolute inset-0 pointer-events-none">
                        <Sparkles className="h-5 w-5 text-yellow-400 fill-current absolute top-2 right-2 animate-pulse" style={{ animationDuration: '2.5s' }} />
                        <Sparkles className="h-4 w-4 text-yellow-400 fill-current absolute bottom-2 left-2 animate-ping" />
                      </div>
                    )}
                    {card.illustrationType === 'pink-bow' && (
                      <div className="absolute -top-1.5 -right-1 pointer-events-none scale-75 drop-shadow">
                        <PinkBowSVG className="w-10 h-8 text-brand-rose" />
                      </div>
                    )}

                    {/* Real Image Tag Overlay */}
                    <div className="absolute bottom-1 left-1 bg-brand-deep/80 text-white font-sans text-[7px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded-sm">
                      Soniya Real 💖
                    </div>
                  </div>
                ) : (
                  // Custom Vector Placeholder
                  <div className="relative w-full h-full flex flex-col items-center justify-center text-center p-2">
                    <Sparkles className="h-6 w-6 text-brand-rose animate-bounce" />
                    <span className="text-[9px] font-bold font-sans text-brand-deep uppercase tracking-widest mt-1">
                      Happy Memory
                    </span>
                  </div>
                )}

                {/* Sparkling corner frame dots */}
                <div className="absolute inset-1 pointer-events-none border border-dashed border-brand-rose/25 rounded" />
              </div>

              {/* Title & Romantic Subtitles (Polaroid handwritten style) */}
              <div className="text-center font-handwritten select-none">
                <h4 className="text-base font-bold text-brand-dark mb-1 tracking-wide line-clamp-1 leading-tight">
                  {card.title}
                </h4>
                <p className="text-xs text-brand-deep italic font-medium leading-none mb-3">
                  "{card.subtitle}"
                </p>
                
                {/* Date stamp styled custom marker */}
                <div className="flex items-center justify-center gap-1.5 mt-2 pt-2 border-t border-brand-light/80">
                  <div className="h-1 w-1 rounded-full bg-brand-deep animate-ping" />
                  <span className="font-sans text-[8px] uppercase tracking-widest font-bold text-brand-rose">
                    {card.date}
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Decorative Wave Bar */}
      <div className="w-full flex justify-center py-4 mb-4">
        <PinkBowSVG className="h-8 w-12 text-brand-deep" />
      </div>

      {/* NEW section: Video Galleries */}
      <div id="vlogs-section" className="w-full bg-white border-4 border-brand-dark rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        {/* Floating background heart decor */}
        <div className="absolute bottom-2 left-2 text-brand-rose opacity-10">
          <Heart className="h-16 w-16 fill-current" />
        </div>
        
        {/* Gallery Header */}
        <div className="text-center mb-8 relative">
          <span className="inline-block px-3 py-1 rounded-full border border-brand-dark bg-brand-rose/15 text-[10px] font-bold text-brand-deep font-sans tracking-widest uppercase mb-3">
            Soniya's Live Chronicles 📽️
          </span>
          <h4 className="text-2xl md:text-3xl font-cursive font-bold text-brand-dark leading-none">
            Sweetest Diary Videos! ✨
          </h4>
          <p className="font-handwritten text-base text-brand-deep max-w-sm mx-auto leading-relaxed mt-2">
            These beautiful and magical custom video diaries of Soniya are locked and playing continuously!
          </p>
        </div>

        {/* Video Slots Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10 w-full max-w-4xl mx-auto">
          {VIDEO_SLOTS.map((slot) => {
            const currentVideo = videos[slot.id] || FALLBACK_VIDEOS[slot.id];
            const hasVideo = !!currentVideo;

            return (
              <div 
                key={slot.id}
                className={`relative bg-linear-to-tr ${slot.colorTheme} border-2 border-brand-dark p-4 rounded-xl shadow-sm flex flex-col justify-between items-center text-center transition-all duration-200 hover:scale-[1.01]`}
              >
                <div className="w-full flex items-center justify-between border-b pb-2 mb-3 border-brand-dark/20">
                  <div className="flex items-center gap-1">
                    <Video className="h-4 w-4 text-brand-deep" />
                    <span className="font-sans text-[10px] font-bold uppercase text-brand-dark tracking-wide">
                      REEL SLOT {slot.id}
                    </span>
                  </div>
                </div>

                {/* Video Playback Stage */}
                <div className="w-full aspect-video bg-black/95 rounded-xl overflow-hidden border-2 border-brand-dark shadow-inner relative flex items-center justify-center">
                  {hasVideo ? (
                    <video 
                      src={currentVideo} 
                      controls 
                      className="w-full h-full object-contain rounded-lg"
                      playsInline
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-4 select-none">
                      <motion.div
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ repeat: Infinity, duration: 3 }}
                        className="h-12 w-12 rounded-full bg-white/90 shadow border-2 border-brand-dark flex items-center justify-center text-brand-deep mb-3"
                      >
                        <Play className="h-5 w-5 fill-current ml-0.5" />
                      </motion.div>

                      <p className="font-sans text-xs font-bold text-white tracking-wide uppercase">
                        🎥 Reel Protected
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-3">
                  <h5 className="font-handwritten text-lg font-bold text-brand-dark leading-tight">
                    {slot.title}
                  </h5>
                  <p className="text-xs text-brand-deep italic mt-0.5 font-medium">
                    "{slot.subtitle}"
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating Sparkles footer row */}
      <div id="sparkle-row" className="flex justify-center gap-6 mt-10 text-brand-rose select-none">
        <Smile className="h-5 w-5 animate-pulse" />
        <Heart className="h-5 w-5 fill-current text-brand-baby" />
        <Smile className="h-5 w-5 animate-pulse" />
      </div>

      {/* Floating Animated Toast Helper Message */}
      <AnimatePresence>
        {showHelperToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3.5 bg-brand-dark border-3 border-brand-rose text-white rounded-2xl shadow-2xl flex items-center gap-3 w-xs font-sans text-xs font-bold font-medium"
          >
            <div className="h-2 w-2 rounded-full bg-brand-rose animate-ping shrink-0" />
            <p className="leading-snug">{toastMessage}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
