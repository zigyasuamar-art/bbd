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
  1: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=600&auto=format&fit=crop&q=80", // Flower Princess (Smiling young South Asian girl with flowers)
  2: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=600&auto=format&fit=crop&q=80", // Sweet Birthday Cake (Young South Asian girl with glasses smiling warmly)
  3: "https://images.unsplash.com/photo-1589156280159-27698a70f29e?w=600&auto=format&fit=crop&q=80", // Golden Hour Floral (A beautiful Close-up portrait of South Asian girl with flowers)
  4: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80", // Cute B&W Teddy (A charming black and white picture of a beautiful girl with round glasses)
  5: "https://images.unsplash.com/photo-1516624683217-bf02fc6b6b7c?w=600&auto=format&fit=crop&q=80", // Comfy Pillow Talk (A warm portrait of a smiling girl cozy in bed on a pillow)
  6: "https://images.unsplash.com/photo-1503104834685-7205e8607eb9?w=600&auto=format&fit=crop&q=80", // Pure Happiness (Stunning close-up with a highly radiant, warm smile in golden lighting)
  7: "https://images.unsplash.com/photo-1594744803329-e58b31de215f?w=600&auto=format&fit=crop&q=80"  // Hello Kitty Sweetheart (Close up smiling face, perfect for Kitty filter)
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
  
  // Interactive Upload features are premium owner features controlled by passkey "sonpapdi" or "soniya"
  const [isLocked, setIsLocked] = useState<boolean>(true);
  const [showUnlockModal, setShowUnlockModal] = useState<boolean>(false);
  const [passcodeInput, setPasscodeInput] = useState<string>("");
  const [passcodeError, setPasscodeError] = useState<string>("");

  // Refs and drag and drop states
  const [dragOverImageId, setDragOverImageId] = useState<number | null>(null);
  const [dragOverVideoId, setDragOverVideoId] = useState<number | null>(null);
  const imageInputRefs = useRef<Record<number, HTMLInputElement | null>>({});
  const videoInputRefs = useRef<Record<number, HTMLInputElement | null>>({});

  // Canvas Image Compression before saving to localStorage and IDB
  const compressAndSaveImage = (id: number, file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 600; // Optimal limit to fit in localStorage and IDB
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
    triggerToast("Photo removed. Back to lovely default portrait!");
  };

  const clearVideo = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setVideos(prev => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    deleteFromIDB(`soniya_memory_video_${id}`);
    triggerToast("Video slot cleared. Feel free to upload again.");
  };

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
              onClick={() => {
                if (!isLocked) {
                  imageInputRefs.current[card.id]?.click();
                }
              }}
              onDragOver={(e) => {
                if (!isLocked) {
                  e.preventDefault();
                  setDragOverImageId(card.id);
                }
              }}
              onDragLeave={() => {
                if (!isLocked) {
                  setDragOverImageId(null);
                }
              }}
              onDrop={(e) => {
                if (!isLocked) {
                  e.preventDefault();
                  setDragOverImageId(null);
                  const file = e.dataTransfer.files?.[0];
                  handleImageFileChange(card.id, file);
                }
              }}
              className={`relative bg-white border-2 border-brand-dark p-3 pb-7 rounded-sm shadow-md max-w-[250px] w-full mx-auto flex flex-col justify-between select-none transition-all duration-200 group ${
                isLocked ? "cursor-default" : "cursor-pointer hover:border-brand-deep hover:-translate-y-1 hover:shadow-lg"
              } ${dragOverImageId === card.id ? "border-brand-deep bg-brand-light/30 scale-[1.02]" : ""}`}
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

                    {/* Delete Photo Button when unlocked */}
                    {!isLocked && (
                      <button
                        onClick={(e) => clearImage(card.id, e)}
                        className="absolute top-1 right-1 bg-rose-600 hover:bg-rose-700 text-white p-1 rounded-full shadow-lg cursor-pointer transition-transform duration-150 hover:scale-110 z-30"
                        title="Remove Photo"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    )}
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

                {/* Upload Overlays when Unlocked */}
                {!isLocked && (
                  <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col items-center justify-center text-center p-2 text-white z-20 pointer-events-none">
                    <Upload className="h-6 w-6 mb-1 text-brand-light animate-bounce" />
                    <span className="font-sans text-[9px] font-bold uppercase tracking-wider">
                      {hasImage ? "Change Photo 📸" : "Upload Photo 📸"}
                    </span>
                    <span className="font-sans text-[7px] text-brand-light/80 mt-0.5">
                      Drag & Drop or Click
                    </span>
                  </div>
                )}

                {/* Sparkling corner frame dots */}
                <div className="absolute inset-1 pointer-events-none border border-dashed border-brand-rose/25 rounded" />
              </div>

              {/* Hidden File Input when Unlocked */}
              {!isLocked && (
                <input
                  type="file"
                  accept="image/*"
                  ref={(el) => {
                    imageInputRefs.current[card.id] = el;
                  }}
                  onChange={(e) => handleImageFileChange(card.id, e.target.files?.[0])}
                  className="hidden"
                />
              )}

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
                onDragOver={(e) => {
                  if (!isLocked) {
                    e.preventDefault();
                    setDragOverVideoId(slot.id);
                  }
                }}
                onDragLeave={() => {
                  if (!isLocked) {
                    setDragOverVideoId(null);
                  }
                }}
                onDrop={(e) => {
                  if (!isLocked) {
                    e.preventDefault();
                    setDragOverVideoId(null);
                    const file = e.dataTransfer.files?.[0];
                    handleVideoFileChange(slot.id, file);
                  }
                }}
                className={`relative bg-linear-to-tr ${slot.colorTheme} border-2 border-brand-dark p-4 rounded-xl shadow-sm flex flex-col justify-between items-center text-center transition-all duration-200 group ${
                  dragOverVideoId === slot.id ? "border-brand-deep bg-brand-light/35 scale-[1.01]" : ""
                }`}
              >
                <div className="w-full flex items-center justify-between border-b pb-2 mb-3 border-brand-dark/20">
                  <div className="flex items-center gap-1">
                    <Video className="h-4 w-4 text-brand-deep" />
                    <span className="font-sans text-[10px] font-bold uppercase text-brand-dark tracking-wide">
                      REEL SLOT {slot.id}
                    </span>
                  </div>
                  {!isLocked && hasVideo && (
                    <button
                      onClick={(e) => clearVideo(slot.id, e)}
                      className="text-rose-600 hover:text-rose-800 p-1 rounded-md cursor-pointer transition-colors duration-150"
                      title="Clear Video Slot"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                {/* Video Playback Stage */}
                <div 
                  onClick={() => {
                    if (!isLocked) {
                      videoInputRefs.current[slot.id]?.click();
                    }
                  }}
                  className={`w-full aspect-video bg-black/95 rounded-xl overflow-hidden border-2 border-brand-dark shadow-inner relative flex items-center justify-center ${
                    isLocked ? "" : "cursor-pointer hover:border-brand-deep"
                  }`}
                >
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

                  {/* Upload Overlay when Unlocked */}
                  {!isLocked && (
                    <div className="absolute inset-0 bg-black/55 opacity-0 hover:opacity-100 transition-opacity duration-200 flex flex-col items-center justify-center text-center p-4 text-white z-20">
                      <Upload className="h-7 w-7 mb-1.5 text-brand-light animate-bounce" />
                      <p className="font-sans text-[10px] font-bold uppercase tracking-wider">
                        {hasVideo ? "Change Reel Video 🎞️" : "Upload Reel Video 🎞️"}
                      </p>
                      <p className="font-sans text-[8px] text-brand-light/80 mt-1">
                        Select an MP4/MOV file
                      </p>
                    </div>
                  )}
                </div>

                {/* Hidden File Input when Unlocked */}
                {!isLocked && (
                  <input
                    type="file"
                    accept="video/*"
                    ref={(el) => {
                      videoInputRefs.current[slot.id] = el;
                    }}
                    onChange={(e) => handleVideoFileChange(slot.id, e.target.files?.[0])}
                    className="hidden"
                  />
                )}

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

      {/* Secret Owner Admin Toggle at bottom left or right corner of the scrapbook container */}
      <div className="flex justify-center mt-8">
        {isLocked ? (
          <button
            onClick={() => {
              setPasscodeInput("");
              setPasscodeError("");
              setShowUnlockModal(true);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-white hover:bg-brand-light border-2 border-brand-dark text-[10px] font-bold text-brand-deep font-sans rounded-full shadow-xs cursor-pointer active:scale-95 transition-all text-neutral-600 hover:text-brand-deep"
          >
            <Sparkles className="h-3.5 w-3.5 text-brand-rose animate-spin-slow" />
            <span>Soniya Owner Portal 🔑</span>
          </button>
        ) : (
          <button
            onClick={() => {
              setIsLocked(true);
              triggerToast("🔒 Owner Portal closed. Gallery successfully locked!");
            }}
            className="inline-flex items-center gap-1.5 px-5 py-2 bg-rose-100 hover:bg-rose-200 border-2 border-rose-600 text-[10px] font-bold text-rose-800 font-sans rounded-full shadow-md cursor-pointer active:scale-95 transition-all animate-pulse"
          >
            <span>🔒 Lock Gallery Now</span>
          </button>
        )}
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

      {/* Secret Passcode Drawer Modal */}
      <AnimatePresence>
        {showUnlockModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 font-sans">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white border-4 border-brand-dark rounded-3xl p-6 shadow-2xl max-w-sm w-full relative overflow-hidden"
            >
              {/* Decorative design header */}
              <div className="absolute top-0 left-0 right-0 h-2.5 bg-linear-to-r from-brand-rose via-brand-baby to-brand-peach" />
              
              <div className="text-center mb-6 pt-2">
                <span className="text-3xl">🎀</span>
                <h4 className="text-xl font-bold font-cursive text-brand-dark mt-2">
                  Owner Authentication
                </h4>
                <p className="text-xs text-brand-deep font-medium mt-1 leading-normal text-center">
                  Enter Soniya's favorite nickname (or passkey `"sonpapdi"` / `"soniya"`) to unlock file uploading.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-brand-deep uppercase tracking-wider mb-1.5">
                    Secret Nickname / Passcode
                  </label>
                  <input
                    type="password"
                    placeholder="Hint: It's extremely sweet..."
                    value={passcodeInput}
                    onChange={(e) => {
                      setPasscodeInput(e.target.value);
                      setPasscodeError("");
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        const lowerInput = passcodeInput.trim().toLowerCase();
                        if (lowerInput === "sonpapdi" || lowerInput === "soniya") {
                          setIsLocked(false);
                          setShowUnlockModal(false);
                          triggerToast("🔓 Owner Portal unlocked! Drag-and-drop or click any card Slot to upload your real files.");
                        } else {
                          setPasscodeError("Oops! That's not the correct sweet nickname! Try again! 💕");
                        }
                      }
                    }}
                    className="w-full px-4 py-2 bg-brand-light/20 border-2 border-brand-dark rounded-xl focus:outline-hidden focus:border-brand-rose font-medium text-sm text-brand-dark"
                  />
                  {passcodeError && (
                    <p className="text-[10px] font-bold text-rose-600 mt-1.5">
                      {passcodeError}
                    </p>
                  )}
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => setShowUnlockModal(false)}
                    className="flex-1 py-2 px-4 border-2 border-slate-300 hover:border-slate-400 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold text-xs rounded-xl transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      const lowerInput = passcodeInput.trim().toLowerCase();
                      if (lowerInput === "sonpapdi" || lowerInput === "soniya") {
                        setIsLocked(false);
                        setShowUnlockModal(false);
                        triggerToast("🔓 Owner Portal unlocked! Drag-and-drop or click any card Slot to upload your real files.");
                      } else {
                        setPasscodeError("Oops! That's not the correct sweet nickname! Try again! 💕");
                      }
                    }}
                    className="flex-1 py-2 px-4 bg-brand-rose hover:bg-brand-rose/90 text-white border-2 border-brand-dark font-bold text-xs rounded-xl shadow-xs transition-transform cursor-pointer hover:scale-103 active:scale-97"
                  >
                    Unlock 🔑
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
