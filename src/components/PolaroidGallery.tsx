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

export default function PolaroidGallery() {
  const [images, setImages] = useState<Record<number, string>>({});
  const [videos, setVideos] = useState<Record<number, string>>({});
  const [dragOverImageId, setDragOverImageId] = useState<number | null>(null);
  const [dragOverVideoId, setDragOverVideoId] = useState<number | null>(null);
  const [showHelperToast, setShowHelperToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [isLocked, setIsLocked] = useState<boolean>(true);
  const [secretClickCount, setSecretClickCount] = useState<number>(0);
  const [showUnlockModal, setShowUnlockModal] = useState<boolean>(false);
  const [passcodeInput, setPasscodeInput] = useState<string>("");
  const [passcodeError, setPasscodeError] = useState<string>("");

  const imageInputRefs = useRef<Record<number, HTMLInputElement | null>>({});
  const videoInputRefs = useRef<Record<number, HTMLInputElement | null>>({});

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

    // Start absolutely locked so no upload buttons show by default
    setIsLocked(true);
  }, []);

  const handleTitleClick = () => {
    setSecretClickCount(prev => {
      const next = prev + 1;
      if (next >= 5) {
        setPasscodeInput("");
        setPasscodeError("");
        setShowUnlockModal(true);
        triggerToast("🔑 Owner Access Console: Tap Soniya's nickname to upload/unlock files! ✨");
        return 0; // reset
      }
      return next;
    });
  };

  const handleVerifyUnlock = () => {
    const clean = passcodeInput.trim().toLowerCase();
    if (clean === 'sonpapdi') {
      setIsLocked(false);
      setShowUnlockModal(false);
      setPasscodeInput("");
      setPasscodeError("");
      triggerToast("👑 Owner Portal Unlocked! Tap any card/video to upload. 🥳");
    } else {
      setPasscodeError("❌ Inappropriate keys. Please try Soniya's special sweet nickname!");
    }
  };

  // Display a custom temporary floating toast
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setShowHelperToast(true);
    setTimeout(() => {
      setShowHelperToast(false);
    }, 4000);
  };

  // Canvas Image Compression before saving to localStorage and IDB
  const compressAndSaveImage = (id: number, file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 500; // Limit image bounds to save quota
        let width = img.width;
        let height = img.height;

        if (width > MAX_WIDTH) {
          height = Math.round((height * MAX_WIDTH) / width);
          width = MAX_WIDTH;
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          // Compress to JPEG with 0.65 quality
          const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.65);
          
          setImages(prev => ({ ...prev, [id]: compressedDataUrl }));
          try {
            localStorage.setItem(`soniya_memory_photo_${id}`, compressedDataUrl);
          } catch (err) {
            console.warn("Storage quota limit reached for localStorage", err);
          }

          saveToIDB(`soniya_memory_photo_idb_${id}`, compressedDataUrl)
            .then(() => {
              triggerToast(`Photo added successfully to "${MEMORIES.find(m => m.id === id)?.title}"!`);
            })
            .catch((err) => {
              console.error("IDB save error", err);
              triggerToast("Photo saved locally in current session!");
            });
        }
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleImageFileChange = (id: number, file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      triggerToast("Oops! Please upload an image file (e.g., JPG, PNG).");
      return;
    }
    compressAndSaveImage(id, file);
  };

  const handleVideoFileChange = (id: number, file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('video/')) {
      triggerToast("Oops! Please upload a video file (e.g., MP4, MOV).");
      return;
    }

    saveBlobToIDB(`soniya_memory_video_${id}`, file)
      .then(() => {
        const videoUrl = URL.createObjectURL(file);
        setVideos(prev => ({ ...prev, [id]: videoUrl }));
        triggerToast(`Soniya's video saved perfectly in IndexedDB Slot ${id}! Play it now! 🍿`);
      })
      .catch((err) => {
        console.error("Failed to save video to IDB", err);
        const videoUrl = URL.createObjectURL(file);
        setVideos(prev => ({ ...prev, [id]: videoUrl }));
        triggerToast("Video loaded! (Saved in-memory only)");
      });
  };

  const clearImage = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setImages(prev => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    localStorage.removeItem(`soniya_memory_photo_${id}`);
    deleteFromIDB(`soniya_memory_photo_idb_${id}`);
    triggerToast("Photo removed. Back to lovely illustration!");
  };

  const clearVideo = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setVideos(prev => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    deleteFromIDB(`soniya_memory_video_${id}`);
    triggerToast("Video slot cleared. Feel free to re-upload anytime.");
  };

  return (
    <div id="polaroid-scrapbook-gallery" className="w-full max-w-5xl mx-auto py-12 px-2 sm:px-4">
      {/* Gallery Header */}
      <div className="text-center mb-10">
        <span className="inline-block px-3 py-1 rounded-full border-2 border-brand-dark bg-white text-[10px] font-bold text-brand-deep font-sans tracking-widest uppercase mb-3 shadow-xs">
          Interactive Scrapbook 🌸
        </span>
        
        {/* Hidden 5-click bypass on Title */}
        <h3 
          onClick={handleTitleClick}
          className="text-3xl md:text-5xl font-cursive font-bold text-brand-dark mb-4 drop-shadow-sm select-none cursor-default active:scale-98 transition-transform inline-block px-4 py-1 rounded-xl hover:bg-brand-rose/5"
          title="Soniya's Personal Gallery"
        >
          Soniya's Personal Gallery ❤️
        </h3>
        
        {/* Secret Developer/Owner Portal Bar */}
        {!isLocked && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-8 p-5 bg-amber-50 border-3 border-dashed border-amber-500 rounded-3xl max-w-xl mx-auto text-center shadow-md animate-pulse"
          >
            <div className="flex items-center justify-center gap-2 mb-2">
              <Sparkles className="h-4 w-4 text-amber-600" />
              <span className="font-sans text-[11px] font-bold text-amber-800 uppercase tracking-widest">
                👑 ACTIVE OWNER PORTAL UNLOCKED 👑
              </span>
              <Sparkles className="h-4 w-4 text-amber-600" />
            </div>
            <p className="font-sans text-xs text-amber-700 font-semibold mb-3">
              You can now click any card or video slot below to upload your personal photos and videos! They will save persistently in your browser's IndexedDB.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setIsLocked(true);
                triggerToast("🔒 Owner Portal closed. Gallery locked and secured successfully!");
              }}
              className="px-5 py-2 bg-amber-600 hover:bg-amber-700 text-white font-sans text-xs font-bold rounded-full border-2 border-brand-dark cursor-pointer shadow-md transition-colors"
            >
              🔒 Complete Uploads & LOCK NOW
            </motion.button>
          </motion.div>
        )}

        <p className="font-handwritten text-lg md:text-xl text-brand-deep max-w-lg mx-auto text-center leading-relaxed">
          Sweet visual chronicles of our lovely princess, Soniya!
          <strong className="block text-brand-dark mt-2.5 text-xs font-sans bg-brand-light/40 py-2 px-4 rounded-2xl border border-dashed border-brand-rose">
            {isLocked 
              ? "🔒 Gallery is permanently protected to keep your sweet moments safe!"
              : "👉 Tap on any card or box below to upload the matching photo/video of Soniya!"
            }
          </strong>
        </p>
      </div>

      {/* Grid of Polaroid Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 gap-y-10 mb-16">
        {MEMORIES.map((card, idx) => {
          const hasImage = !!images[card.id];
          const isDragging = dragOverImageId === card.id;

          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 35, scale: 0.93 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.08, type: 'spring', stiffness: 90, damping: 14 }}
              className={`relative bg-white border-2 border-brand-dark p-3 pb-7 rounded-sm shadow-md max-w-[250px] w-full mx-auto flex flex-col justify-between select-none transition-all duration-200 ${
                isLocked ? 'cursor-default' : 'cursor-pointer hover:border-brand-deep hover:scale-[1.01]'
              } ${
                isDragging && !isLocked ? 'bg-brand-light/40 border-dashed scale-102 border-brand-deep' : ''
              }`}
              style={{ rotate: `${card.tilt}deg` }}
              onClick={() => {
                if (isLocked) {
                  triggerToast("💖 Soniya's precious memory card is beautifully protected! ✨");
                  return;
                }
                imageInputRefs.current[card.id]?.click();
              }}
              onDragOver={(e) => {
                e.preventDefault();
                if (!isLocked) {
                  setDragOverImageId(card.id);
                }
              }}
              onDragLeave={() => setDragOverImageId(null)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOverImageId(null);
                if (isLocked) {
                  return;
                }
                const file = e.dataTransfer.files?.[0];
                handleImageFileChange(card.id, file);
              }}
            >
              {/* Invisible file input */}
              <input
                type="file"
                ref={el => { imageInputRefs.current[card.id] = el }}
                accept="image/*"
                className="hidden"
                disabled={isLocked}
                onChange={(e) => handleImageFileChange(card.id, e.target.files?.[0])}
              />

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
                  // User Uploaded Real Image
                  <div className="relative w-full h-full overflow-hidden rounded-xs">
                    <img
                      src={images[card.id]}
                      alt={card.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover select-none transition-transform duration-300 group-hover:scale-105"
                    />

                    {/* Quick Delete overlay button */}
                    {!isLocked && (
                      <button
                        onClick={(e) => clearImage(card.id, e)}
                        title="Delete photo"
                        className="absolute top-1.5 right-1.5 h-6 w-6 bg-white/90 border border-brand-dark text-brand-dark rounded-full flex items-center justify-center cursor-pointer shadow-xs hover:bg-brand-rose hover:text-white transition-colors"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    )}
                    
                    {/* Real Image Tag Overlay */}
                    <div className="absolute bottom-1 left-1 bg-brand-deep/80 text-white font-sans text-[7px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded-sm">
                      Soniya Real 💖
                    </div>
                  </div>
                ) : (
                  // Custom Vector Placeholder explaining the visual
                  <div className="relative w-full h-full flex flex-col items-center justify-center text-center p-2">
                    {/* High-fidelity Hand-drawn Cute Theme SVG Graphics */}
                    {card.illustrationType === 'flower-crown' && (
                      <div className="w-16 h-16 flex items-center justify-center text-brand-deep opacity-80">
                        <HelloKittySVG variant="face" className="w-14 h-14" />
                      </div>
                    )}
                    {card.illustrationType === 'birthday-cake' && (
                      <HelloKittySVG variant="cake" className="w-16 h-16" />
                    )}
                    {card.illustrationType === 'floral-vibes' && (
                      <div className="w-16 h-16 flex items-center justify-center">
                        <svg viewBox="0 0 100 100" className="w-14 h-14 fill-brand-rose stroke-brand-dark" strokeWidth="2">
                          <circle cx="50" cy="50" r="16" fill="#FFF2F4"/>
                          <circle cx="34" cy="50" r="12"/>
                          <circle cx="66" cy="50" r="12"/>
                          <circle cx="50" cy="34" r="12"/>
                          <circle cx="50" cy="66" r="12"/>
                          <circle cx="50" cy="50" r="8" fill="#F8BBD0"/>
                        </svg>
                      </div>
                    )}
                    {card.illustrationType === 'teddy-filter' && (
                      <div className="w-16 h-16 flex items-center justify-center text-amber-800">
                        <svg viewBox="0 0 100 100" className="w-14 h-14" fill="#E4C1F9" stroke="#880E4F" strokeWidth="3">
                          <circle cx="30" cy="35" r="14" />
                          <circle cx="70" cy="35" r="14" />
                          <circle cx="50" cy="55" r="28" />
                          <circle cx="38" cy="52" r="3" fill="#000" />
                          <circle cx="62" cy="52" r="3" fill="#000" />
                          <ellipse cx="50" cy="62" rx="6" ry="4" fill="#F8BBD0" />
                        </svg>
                      </div>
                    )}
                    {card.illustrationType === 'pillow-talk' && (
                      <div className="w-16 h-16 flex items-center justify-center">
                        <svg viewBox="0 0 100 100" className="w-14 h-14" fill="#FFC0CB" stroke="#880E4F" strokeWidth="3">
                          <rect x="15" y="25" width="70" height="50" rx="10" />
                          <path d="M15 50 Q50 35, 85 50" fill="none" />
                          <Heart className="h-6 w-6 text-brand-deep fill-current absolute top-[44%] left-[36%]" />
                        </svg>
                      </div>
                    )}
                    {card.illustrationType === 'golden-hair' && (
                      <div className="w-16 h-16 flex items-center justify-center">
                        <Sparkles className="h-10 w-10 text-yellow-500 fill-current animate-pulse" />
                      </div>
                    )}
                    {card.illustrationType === 'pink-bow' && (
                      <div className="w-16 h-16 flex items-center justify-center">
                        <PinkBowSVG className="w-14 h-10" />
                      </div>
                    )}

                    <div className="mt-1 flex flex-col items-center">
                      <span className="text-[9px] font-bold font-sans text-brand-deep uppercase tracking-widest mt-1">
                        Placeholder Illustration
                      </span>
                      <p className="text-[8px] text-brand-dark/60 font-semibold px-2 leading-tight mt-1 truncate max-w-[120px]">
                        {card.description}
                      </p>
                      
                      {/* Upload Guide Button tag */}
                      {!isLocked ? (
                        <span className="mt-2 inline-flex items-center gap-1 px-1.5 py-0.5 bg-brand-light border border-brand-rose rounded-full text-[8px] font-bold text-brand-deep tracking-wide group-hover:bg-brand-rose group-hover:text-white transition-colors">
                          <Upload className="h-2 w-2" />
                          <span>Upload Photo 📸</span>
                        </span>
                      ) : (
                        <span className="mt-2 inline-flex items-center gap-1 px-1.5 py-0.5 bg-gray-100 border border-gray-300 rounded-full text-[8px] font-bold text-gray-400 tracking-wide">
                          <span>🔒 Memories Protected</span>
                        </span>
                      )}
                    </div>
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
            const hasVideo = !!videos[slot.id];
            const isDragging = dragOverVideoId === slot.id;

            return (
              <div 
                key={slot.id}
                className={`relative bg-linear-to-tr ${slot.colorTheme} border-2 border-brand-dark p-4 rounded-xl shadow-sm flex flex-col justify-between items-center text-center transition-all duration-200 ${
                  isDragging && !isLocked ? 'bg-orange-100/50 border-dashed scale-102 border-brand-deep' : 'hover:scale-[1.01]'
                }`}
                onDragOver={(e) => {
                  e.preventDefault();
                  if (!isLocked) {
                    setDragOverVideoId(slot.id);
                  }
                }}
                onDragLeave={() => setDragOverVideoId(null)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragOverVideoId(null);
                  if (isLocked) {
                    return;
                  }
                  const file = e.dataTransfer.files?.[0];
                  handleVideoFileChange(slot.id, file);
                }}
              >
                <input
                  type="file"
                  id={`video-upload-input-${slot.id}`}
                  accept="video/*"
                  className="hidden"
                  disabled={isLocked}
                  onChange={(e) => handleVideoFileChange(slot.id, e.target.files?.[0])}
                />

                <div className="w-full flex items-center justify-between border-b pb-2 mb-3 border-brand-dark/20">
                  <div className="flex items-center gap-1">
                    <Video className="h-4 w-4 text-brand-deep" />
                    <span className="font-sans text-[10px] font-bold uppercase text-brand-dark tracking-wide">
                      REEL SLOT {slot.id}
                    </span>
                  </div>
                  {hasVideo && !isLocked && (
                    <button
                      onClick={(e) => clearVideo(slot.id, e)}
                      title="Clear Video"
                      className="px-2 py-0.5 bg-white border border-brand-dark text-brand-dark hover:bg-brand-rose hover:text-white rounded-md text-[8px] font-bold font-sans cursor-pointer transition-colors flex items-center gap-1"
                    >
                      <Trash2 className="h-2 w-2" />
                      <span>Reset</span>
                    </button>
                  )}
                </div>

                {/* Video Playback Stage */}
                <div className="w-full aspect-video bg-black/95 rounded-xl overflow-hidden border-2 border-brand-dark shadow-inner relative flex items-center justify-center">
                  {hasVideo ? (
                    <video 
                      src={videos[slot.id]} 
                      controls 
                      className="w-full h-full object-contain rounded-lg"
                      playsInline
                    />
                  ) : (
                    <div 
                      className="absolute inset-0 flex flex-col items-center justify-center p-4 select-none"
                      onClick={() => {
                        if (isLocked) {
                          triggerToast("🍿 Soniya's personal vlogs are locked to remain secure! ✨");
                          return;
                        }
                        document.getElementById(`video-upload-input-${slot.id}`)?.click();
                      }}
                    >
                      <motion.div
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ repeat: Infinity, duration: 3 }}
                        className="h-12 w-12 rounded-full bg-white/90 shadow border-2 border-brand-dark flex items-center justify-center text-brand-deep mb-3"
                      >
                        <Play className="h-5 w-5 fill-current ml-0.5" />
                      </motion.div>

                      <p className="font-sans text-xs font-bold text-white tracking-wide uppercase">
                        {isLocked ? "🎥 Reel Protected" : "Drag or Upload Soniya's Video"}
                      </p>
                      <p className="font-sans text-[9px] text-white/70 px-4 mt-1 leading-tight line-clamp-2">
                        {slot.description}
                      </p>
                      
                      {!isLocked ? (
                        <span className="mt-4 px-3 py-1 bg-brand-rose border-2 border-brand-dark text-white rounded-full font-sans text-[9px] font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-md">
                          <Upload className="h-2.5 w-2.5" /> 
                          <span>Choose Video File</span>
                        </span>
                      ) : (
                        <span className="mt-4 px-3 py-1 bg-neutral-900/80 border border-neutral-700 text-gray-400 rounded-full font-sans text-[9px] font-bold uppercase tracking-wider flex items-center gap-1">
                          <span>🔒 Live Stream Secured</span>
                        </span>
                      )}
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

      {/* custom Unlock password modal */}
      <AnimatePresence>
        {showUnlockModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white border-4 border-brand-dark rounded-3xl p-6 max-w-sm w-full shadow-2xl relative text-center"
            >
              {/* Close Button */}
              <button
                onClick={() => setShowUnlockModal(false)}
                className="absolute top-4 right-4 h-7 w-7 rounded-full border border-brand-dark bg-white hover:bg-brand-light text-brand-dark font-sans text-xs font-bold cursor-pointer flex items-center justify-center"
              >
                ✕
              </button>

              <div className="w-12 h-12 mx-auto bg-brand-light border-2 border-brand-dark rounded-full flex items-center justify-center text-brand-deep mb-3 animate-bounce">
                <Gift className="h-6 w-6" />
              </div>

              <h4 className="text-xl font-cursive font-bold text-brand-dark mb-1">
                Unlock Soniya's Gallery
              </h4>
              <p className="font-handwritten text-sm text-brand-deep mb-4 leading-normal">
                Enter her cute nickname in bracket (hint: starts with "son...") to prove you have keys to her heart! 💖
              </p>

              <div className="space-y-3">
                <input
                  type="password"
                  placeholder="Enter secret nickname..."
                  value={passcodeInput}
                  onChange={(e) => {
                    setPasscodeInput(e.target.value);
                    setPasscodeError("");
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleVerifyUnlock();
                    }
                  }}
                  className="w-full px-4 py-2 border-2 border-brand-dark rounded-full text-center text-brand-dark font-sans text-sm focus:outline-none focus:ring-2 focus:ring-brand-rose bg-[#FFF9FA]"
                />

                {passcodeError && (
                  <p className="text-[11px] font-sans font-bold text-brand-rose">
                    {passcodeError}
                  </p>
                )}

                <div className="flex gap-2 justify-center pt-2">
                  <button
                    onClick={() => setShowUnlockModal(false)}
                    className="px-4 py-2 border-2 border-brand-dark bg-white hover:bg-brand-light text-brand-dark font-sans text-xs font-bold rounded-full cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleVerifyUnlock}
                    className="px-5 py-2 border-2 border-brand-dark bg-brand-deep hover:bg-brand-dark text-white font-sans text-xs font-bold rounded-full cursor-pointer shadow-md"
                  >
                    Unlock Memories ✨
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
