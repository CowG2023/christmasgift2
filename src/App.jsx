import React, { useState, useEffect, useRef } from 'react';
import { Heart, Volume2, VolumeX, X, Image as ImageIcon, ChevronLeft, ChevronRight } from 'lucide-react';

// --- Custom SVG Components ---

const SantaIllustration = () => (
  <svg viewBox="0 0 200 200" className="w-64 h-64 md:w-80 md:h-80 drop-shadow-2xl">
    <circle cx="100" cy="130" r="60" fill="#C0392B" />
    <rect x="50" y="120" width="100" height="15" fill="#2C3E50" />
    <rect x="90" y="118" width="20" height="19" fill="#F1C40F" rx="2" />
    <circle cx="100" cy="80" r="35" fill="#F5CBA7" />
    <path d="M 70 90 Q 100 150 130 90" fill="#ECF0F1" stroke="#ECF0F1" strokeWidth="15" strokeLinecap="round" />
    <path d="M 65 70 Q 100 10 135 70" fill="#C0392B" />
    <circle cx="135" cy="70" r="10" fill="#ECF0F1" />
    <circle cx="100" cy="40" r="12" fill="#ECF0F1" />
    <circle cx="90" cy="75" r="3" fill="#2C3E50" />
    <circle cx="110" cy="75" r="3" fill="#2C3E50" />
    <circle cx="100" cy="85" r="4" fill="#E74C3C" opacity="0.6" />
    <path d="M 95 90 Q 100 95 105 90" fill="none" stroke="#2C3E50" strokeWidth="1" />
  </svg>
);

const ReindeerIllustration = ({ delay = '0s' }) => (
  <svg
    viewBox="0 0 100 100"
    className="w-32 h-32 md:w-40 md:h-40 drop-shadow-xl"
    style={{ animation: `float 4s ease-in-out infinite ${delay}` }}
  >
    <ellipse cx="50" cy="65" rx="25" ry="20" fill="#8D6E63" />
    <rect x="35" y="75" width="6" height="15" fill="#6D4C41" rx="3" />
    <rect x="58" y="75" width="6" height="15" fill="#6D4C41" rx="3" />
    <circle cx="50" cy="40" r="18" fill="#A1887F" />
    <circle cx="50" cy="45" r="5" fill="#C0392B" />
    <circle cx="44" cy="38" r="2" fill="#3E2723" />
    <circle cx="56" cy="38" r="2" fill="#3E2723" />
    <path d="M 40 30 L 30 15 M 35 22 L 25 22" stroke="#5D4037" strokeWidth="3" strokeLinecap="round" />
    <path d="M 60 30 L 70 15 M 65 22 L 75 22" stroke="#5D4037" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

const GiftBox = ({ onClick }) => (
  <svg
    viewBox="0 0 100 100"
    className="w-32 h-32 md:w-48 md:h-48 cursor-pointer gift-box drop-shadow-[0_0_15px_rgba(255,215,0,0.5)]"
    onClick={onClick}
  >
    <rect x="20" y="30" width="60" height="50" fill="#C0392B" rx="4" />
    <rect x="15" y="25" width="70" height="15" fill="#A93226" rx="2" />
    <rect x="45" y="25" width="10" height="55" fill="#F1C40F" />
    <path d="M 50 25 C 30 5 30 35 50 25 Z" fill="#F1C40F" />
    <path d="M 50 25 C 70 5 70 35 50 25 Z" fill="#F1C40F" />
    <circle cx="50" cy="25" r="4" fill="#F39C12" />
  </svg>
);

// --- 📸 ADD YOUR PHOTOS HERE 📸 ---
const MEMORIES = [
  {
    image: 'https://i.ibb.co/kgcjQ2Cp/photo-2025-12-24-09-41-33.jpg',
    note: 'Seeing you here feels like Christmas itself. You make every season warmer for me 🎄❤️',
  },
  {
    image: 'https://i.ibb.co/35t3FBH1/photo-2025-12-24-09-41-32.jpg',
    note: 'My favorite place will always be right here, holding your hand 🤍',
  },
  {
    image: 'https://i.ibb.co/dw3QmjPL/photo-2025-12-24-09-41-31.jpg',
    note: 'Even the quiet moments with you feel safe and perfect.',
  },
  {
    image: 'https://i.ibb.co/1tLCTcC9/photo-2025-12-24-09-41-30.jpg',
    note: 'Every little version of you is beautiful to me, every angle, every moment.',
  },
  {
    image: 'https://i.ibb.co/xKPFHjnL/photo-2025-12-24-09-41-29.jpg',
    note: 'Walking beside you makes even ordinary days feel special.',
  },
  {
    image: 'https://i.ibb.co/3ypwBbQd/photo-2025-12-24-09-41-28.jpg',
    note: 'No matter where we go, I’m happiest when I’m walking with you.',
  },
  {
    image: 'https://i.ibb.co/wfMrF6b/photo-2025-12-24-09-41-27.jpg',
    note: 'Watching you here felt like watching a dream, calm, magical, and glowing.',
  },
  {
    image: 'https://i.ibb.co/JfXs23k/photo-2025-12-24-09-41-26.jpg',
    note: 'I love how effortlessly beautiful you are, even when you think no one’s looking.',
  },
  {
    image: 'https://i.ibb.co/1tRQgf5m/photo-2025-12-24-09-41-24.jpg',
    note: 'This moment reminds me how soft, cute, and comforting you are to me.',
  },
  {
    image: 'https://i.ibb.co/B29nm62J/photo-2025-12-24-09-41-22.jpg',
    note: 'Thank you for being my home, my comfort, and my love.',
  },
];

// --- Components ---

const Snowfall = () => {
  const [flakes, setFlakes] = useState([]);

  useEffect(() => {
    const createFlake = (id) => ({
      id,
      left: Math.random() * 100 + 'vw',
      size: Math.random() * 6 + 4 + 'px',
      duration: Math.random() * 5 + 5 + 's',
      delay: Math.random() * 5 + 's',
    });
    const newFlakes = Array.from({ length: 50 }).map((_, i) => createFlake(i));
    setFlakes(newFlakes);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {flakes.map((flake) => (
        <div
          key={flake.id}
          className="snowflake"
          style={{
            left: flake.left,
            width: flake.size,
            height: flake.size,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
          }}
        />
      ))}
    </div>
  );
};

const Page1 = ({ onNext }) => (
  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center animate-fade-in relative z-20">
    <div className="absolute inset-0 bg-radial-gradient from-red-500/10 to-transparent pointer-events-none"></div>
    <h1 className="font-christmas text-5xl md:text-7xl mb-12 text-red-100 leading-tight drop-shadow-lg">
      Happy Christmas <br />
      <span className="text-4xl md:text-6xl text-white">to my most special person ❤️</span>
    </h1>
    <button
      onClick={onNext}
      className="group relative px-8 py-4 bg-red-700 text-white rounded-full text-xl md:text-2xl font-christmas shadow-[0_0_20px_rgba(185,28,28,0.5)] hover:shadow-[0_0_30px_rgba(185,28,28,0.8)] transition-all transform hover:scale-105 flex items-center gap-2"
    >
      <span className="relative z-10 flex items-center gap-2">
        Press Me <Heart size={20} fill="currentColor" />
      </span>
      <div className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
    </button>
  </div>
);

const Page2 = ({ onNext }) => (
  <div className="w-full h-full flex flex-col items-center justify-center relative animate-fade-in z-20">
    <div className="relative w-full max-w-4xl h-[80vh] flex flex-col items-center justify-end md:justify-center pb-12">
      <div className="absolute top-10 left-10 w-24 h-24 rounded-full bg-yellow-100 blur-[2px] shadow-[0_0_60px_rgba(255,255,200,0.6)] opacity-80"></div>
      <div className="flex items-end justify-center gap-4 md:gap-12 mb-8">
        <div className="relative top-4 hidden md:block">
          <ReindeerIllustration delay="0s" />
        </div>
        <div className="z-10">
          <SantaIllustration />
        </div>
        <div className="relative top-4 hidden md:block">
          <ReindeerIllustration delay="2s" />
        </div>
      </div>
      <div className="mb-8 bg-white text-slate-900 p-4 rounded-2xl rounded-bl-none max-w-xs md:max-w-md shadow-lg transform -translate-y-4 font-hand text-xl animate-pulse">
        <p>Ho Ho Ho! I have a special delivery for you...</p>
      </div>
      <div className="mt-4 flex flex-col items-center gap-4">
        <GiftBox onClick={onNext} />
        <span className="text-yellow-100 font-hand text-lg opacity-80 animate-bounce">Tap the gift!</span>
      </div>
    </div>
  </div>
);

const Page3 = ({ memoriesData }) => {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const touchStartX = useRef(null);
  const touchDeltaX = useRef(0);

  const [showSwipeHint, setShowSwipeHint] = useState(false);
  const [dragX, setDragX] = useState(0);

  const openAt = (idx) => {
    setSelectedIndex(idx);

    // First-time swipe hint (stored locally)
    try {
      const key = 'xmas_memories_swipe_hint_shown';
      const already = window?.localStorage?.getItem(key);
      if (!already) {
        setShowSwipeHint(true);
        window?.localStorage?.setItem(key, '1');
        window.setTimeout(() => setShowSwipeHint(false), 2200);
      }
    } catch {
      // ignore (private mode / blocked storage)
    }
  };
  const close = () => setSelectedIndex(null);
  const hasSelection = selectedIndex !== null;
  const selectedMemory = hasSelection ? memoriesData[selectedIndex] : null;

  const prev = () => {
    if (!hasSelection) return;
    setSelectedIndex((i) => (i - 1 + memoriesData.length) % memoriesData.length);
  };

  const next = () => {
    if (!hasSelection) return;
    setSelectedIndex((i) => (i + 1) % memoriesData.length);
  };

  useEffect(() => {
    if (!hasSelection) return;

    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };

    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [hasSelection, memoriesData.length]);

  const onTouchStart = (e) => {
    touchStartX.current = e.touches?.[0]?.clientX ?? null;
    touchDeltaX.current = 0;
  };

  const onTouchMove = (e) => {
    if (touchStartX.current == null) return;
    const x = e.touches?.[0]?.clientX ?? 0;
    touchDeltaX.current = x - touchStartX.current;
    setDragX(touchDeltaX.current);
  };

  const onTouchEnd = () => {
    const dx = touchDeltaX.current;
    touchStartX.current = null;
    touchDeltaX.current = 0;
    setDragX(0);

    if (Math.abs(dx) < 40) return;
    if (dx > 0) prev();
    else next();
  };

  // Initial position generation with collision avoidance
  const [memories] = useState(() => {
    const generatedPositions = [];

    // Keep cards away from the title area and bottom navigation (mobile-perfect)
    const isMobile = typeof window !== 'undefined' ? window.innerWidth < 640 : true;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
    const headerSafePx = isMobile ? 170 : 150;
    const footerSafePx = isMobile ? 140 : 110;

    const topMin = Math.min(40, Math.round((headerSafePx / vh) * 100) + 8);
    const topMax = Math.max(topMin + 10, 100 - Math.round((footerSafePx / vh) * 100) - 6);

    const leftMin = isMobile ? 3 : 2;
    const leftMax = isMobile ? 88 : 83;
    const isTooClose = (top, left) => {
      for (let pos of generatedPositions) {
        const dist = Math.hypot(pos.top - top, pos.left - left);
        if (dist < 22) return true;
      }
      return false;
    };

    return memoriesData.map((item, index) => {
      let top, left, attempts = 0;
      do {
        left = Math.floor(Math.random() * (leftMax - leftMin)) + leftMin;
        top = Math.floor(Math.random() * (topMax - topMin)) + topMin;
        attempts++;
      } while (isTooClose(top, left) && attempts < 50);

      generatedPositions.push({ top, left });

      return {
        id: index,
        ...item,
        left: left + '%',
        top: top + '%',
        rotation: Math.random() * 30 - 15 + 'deg',
        delay: -(Math.random() * 15) + 's',
        scale: Math.random() * 0.25 + 0.9,
        floatAmp: Math.floor(Math.random() * 10 + 12),
        drift: Math.floor(Math.random() * 18 - 9),
        duration: Math.random() * 10 + 14 + 's',
        color: ['#FFCDD2', '#C8E6C9', '#BBDEFB', '#FFF9C4', '#E1BEE7'][index % 5],
      };
    });
  });

  return (
    <div className="w-full h-full relative overflow-hidden animate-fade-in">
      <div className="absolute top-6 w-full text-center z-30 pointer-events-none">
        <h2 className="font-christmas text-4xl text-white drop-shadow-md">Our Memories</h2>
        <p className="font-hand text-white/80 text-lg">Tap a card to read a note...</p>
      </div>

      <div className="w-full h-full relative">
        {memories.map((memory) => (
          <button
            key={memory.id}
            onClick={() => openAt(memory.id)}
            className="absolute floating-item hover:z-40 transition-transform duration-300 hover:scale-110 cursor-pointer shadow-xl"
            style={{
              left: memory.left,
              top: memory.top,
              '--rotation': memory.rotation,
              animationDelay: memory.delay,
              animationDuration: memory.duration,
              transform: `scale(${memory.scale})`,
              '--float': memory.floatAmp,
              '--drift': memory.drift + 'px',
            }}
          >
            <div className="bg-white p-3 pb-8 w-32 md:w-40 transform rotate-2 shadow-lg rounded-sm">
              <div
                className="w-full h-24 md:h-32 bg-cover bg-center bg-gray-200 mb-2 relative overflow-hidden"
                style={{ backgroundColor: memory.image ? 'white' : memory.color }}
              >
                {memory.image ? (
                  <img
                    src={memory.image}
                    alt="Special Moment"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.parentElement.style.backgroundColor = memory.color;
                    }}
                  />
                ) : (
                  <div className="absolute inset-0 opacity-20 flex items-center justify-center">
                    <Heart size={24} color="black" />
                  </div>
                )}
              </div>
              <div className="h-2 w-full bg-gray-100 rounded-full"></div>
            </div>
          </button>
        ))}
      </div>

      {hasSelection && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={close}
          ></div>

          <div
            className="bg-white p-4 sm:p-6 rounded-2xl shadow-2xl w-[92vw] sm:w-full max-w-md relative transform scale-100 animate-fade-in"
            style={{ transform: hasSelection ? `translateX(${Math.max(-40, Math.min(40, dragX * 0.25))}px)` : undefined }}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
          >
            <button
              onClick={close}
              className="absolute -top-3 -right-3 bg-red-600 text-white rounded-full p-2 hover:bg-red-700 shadow-md"
            >
              <X size={20} />
            </button>

            <div className="w-full aspect-[4/3] rounded-xl mb-5 relative overflow-hidden flex items-center justify-center shadow-inner bg-gray-100">
              {showSwipeHint && (
                <div className="absolute inset-0 z-10 flex items-end justify-center pb-3 pointer-events-none">
                  <div className="px-4 py-2 rounded-full bg-black/60 text-white font-hand text-lg backdrop-blur-sm border border-white/20 animate-swipe-hint">
                    Swipe ◀︎ ▶︎
                  </div>
                </div>
              )}
              {selectedMemory?.image ? (
                <img
                  src={selectedMemory.image}
                  alt="Sweet Memory"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML =
                      '<div class="text-gray-400 flex flex-col items-center"><span style="font-size: 2rem">🖼️</span><p class="text-sm mt-2">Image unavailable</p></div>';
                  }}
                />
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-gray-400">
                  <ImageIcon size={48} className="mb-2 opacity-50" />
                  <p className="font-hand text-center px-4 opacity-50">(Add Photo {selectedMemory.id + 1} to code)</p>
                </div>
              )}
            </div>

            <div className="font-hand text-2xl text-slate-800 text-center leading-relaxed px-1">"{selectedMemory?.note}"</div>

            <div className="mt-4 flex items-center justify-between gap-3">
              <button
                onClick={prev}
                className="px-4 py-2 rounded-full bg-slate-900 text-white/90 hover:text-white transition border border-slate-800 shadow"
                aria-label="Previous memory"
              >
                ‹ Prev
              </button>
              <div className="text-slate-500 font-hand text-lg">
                {selectedIndex + 1} / {memoriesData.length} (swipe)
              </div>
              <button
                onClick={next}
                className="px-4 py-2 rounded-full bg-slate-900 text-white/90 hover:text-white transition border border-slate-800 shadow"
                aria-label="Next memory"
              >
                Next ›
              </button>
            </div>

            <div className="mt-4 flex justify-center text-red-400">
              <Heart fill="currentColor" size={24} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default function App() {
  const [page, setPage] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.volume = 0.5;
        audioRef.current.play().catch(() => console.log('Audio play blocked until interaction'));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const advancePage = (newPage) => {
    // Try to start music on the first interaction
    if (page === 1 && !isPlaying && audioRef.current) {
      audioRef.current.volume = 0.5;
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => console.log('Audio play blocked until interaction'));
    }
    setPage(newPage);
  };

  return (
    <div
      className="w-full min-h-screen relative bg-gradient-to-b from-slate-900 to-slate-800 text-white overflow-hidden"
      style={{ height: '100svh' }}
    >
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Mountains+of+Christmas:wght@400;700&family=Patrick+Hand&display=swap');
          body { font-family: 'Patrick Hand', cursive; }
          .font-christmas { font-family: 'Mountains of Christmas', serif; }
          .font-hand { font-family: 'Patrick Hand', cursive; }
          .snowflake { position: absolute; top: -10px; background: white; border-radius: 50%; opacity: 0.8; pointer-events: none; animation: fall linear infinite; }
          @keyframes fall { 0% { transform: translateY(-10vh) translateX(0px); opacity: 0; } 10% { opacity: 1; } 100% { transform: translateY(110vh) translateX(20px); opacity: 0.3; } }
          @keyframes float {
            0%, 100% {
              transform: translate3d(0, 0, 0) rotate(var(--rotation));
              filter: drop-shadow(0 10px 18px rgba(0,0,0,0.25));
            }
            50% {
              transform: translate3d(var(--drift), calc(var(--float) * -1px), 0) rotate(var(--rotation));
              filter: drop-shadow(0 14px 22px rgba(0,0,0,0.28));
            }
          }
          .floating-item {
            animation: float 16s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
            will-change: transform;
            transform: translateZ(0);
          }
          @keyframes swipe-hint {
            0%, 100% { transform: translateX(0); opacity: 0.85; }
            50% { transform: translateX(10px); opacity: 1; }
          }
          .animate-swipe-hint { animation: swipe-hint 1.1s ease-in-out infinite; }
          @media (prefers-reduced-motion: reduce) {
            .floating-item, .snowflake, .gift-box:hover, .animate-swipe-hint { animation: none !important; }
          }
          @keyframes gentle-bounce { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } }
          .gift-box:hover { animation: gentle-bounce 1s infinite; }
          @keyframes fade-in { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
          .animate-fade-in { animation: fade-in 0.8s ease-out forwards; }
        `}
      </style>

      {/* Audio Element */}
      <audio ref={audioRef} id="bg-music" loop>
        <source src="https://drive.google.com/uc?export=download&id=1HVIb-SwpAer3A1hhFmde3jtYhl8fAzsG" type="audio/mpeg" />
      </audio>

      <Snowfall />

      {/* Music Toggle */}
      <button
        onClick={toggleMusic}
        className="fixed top-4 right-4 z-50 p-3 bg-white/10 backdrop-blur-md rounded-full hover:bg-white/20 transition-all border border-white/20 text-yellow-100"
      >
        {isPlaying ? <Volume2 size={24} /> : <VolumeX size={24} />}
      </button>

      <main className="w-full h-full relative">
        {page === 1 && <Page1 onNext={() => advancePage(2)} />}
        {page === 2 && <Page2 onNext={() => advancePage(3)} />}
        {page === 3 && <Page3 memoriesData={MEMORIES} />}
      </main>

      {/* Navigation Controls */}
      <div className="fixed bottom-6 left-0 right-0 z-50 flex justify-between px-6 pointer-events-none">
        {page > 1 ? (
          <button
            onClick={() => setPage((p) => p - 1)}
            className="pointer-events-auto p-3 bg-white/10 backdrop-blur-md rounded-full hover:bg-white/20 transition-all border border-white/20 text-white shadow-lg"
            aria-label="Previous Page"
          >
            <ChevronLeft size={24} />
          </button>
        ) : (
          <div />
        )}

        {page === 2 ? (
          <button
            onClick={() => setPage((p) => p + 1)}
            className="pointer-events-auto p-3 bg-white/10 backdrop-blur-md rounded-full hover:bg-white/20 transition-all border border-white/20 text-white shadow-lg"
            aria-label="Next Page"
          >
            <ChevronRight size={24} />
          </button>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
}
