"use client";
import React, { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';

// --- PHOTO DATA ---
const images = [
  { url: "/gallery/trek3.jpg", title: "Valley Peaks" },
  { url: "/gallery/trek2.jpg", title: "Snow Line" },
  { url: "/gallery/trek4.jpg", title: "Morning Mist" },
  { url: "/gallery/trek5.jpg", title: "High Pass" },
  { url: "/gallery/trek6.jpg", title: "Sacred Paths" },
  { url: "/gallery/trek7.jpg", title: "Alpine Glow" },
  { url: "/gallery/trek8.jpg", title: "Remote Camp" },
  { url: "/gallery/trek9.jpg", title: "Glacial Blue" },
  { url: "/gallery/trek10.jpg", title: "Cloud Dancer" },
  { url: "/gallery/trek11.jpg", title: "The Summit" },
  // { url: "/gallery/trek12.jpg", title: "Final Descent" },
];

const reelLinks = [
  "https://www.instagram.com/p/DWf5_e_kSnd/",
  "https://www.instagram.com/p/DWYv9tgEXbY/",
  "https://www.instagram.com/p/DWBA2uVEZE5/",
  "https://www.instagram.com/p/DVvnomDkdc6/",
  "https://www.instagram.com/p/DWf5_e_kSnd/",
];

export default function GalleryPage() {
  const [currentIndex, setCurrentIndex] = useState<number | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);

  const getEmbedUrl = (url: string) => {
    const baseUrl = url.split('?')[0]; 
    const cleanUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
    return `${cleanUrl}embed`;
  };

  // --- MOBILE-SMART SCROLL SYNC ---
  const handleManualScroll = () => {
    if (sliderRef.current) {
      const width = sliderRef.current.offsetWidth;
      const newIndex = Math.round(sliderRef.current.scrollLeft / width);
      if (newIndex !== activeSlide) {
        setActiveSlide(newIndex);
      }
    }
  };

  const scrollToSlide = useCallback((index: number) => {
    if (sliderRef.current) {
      const slideWidth = sliderRef.current.offsetWidth;
      sliderRef.current.scrollTo({
        left: slideWidth * index,
        behavior: 'smooth'
      });
      setActiveSlide(index);
    }
  }, [activeSlide]);

  const showNext = useCallback(() => {
    const next = (activeSlide + 1) % images.length;
    if (currentIndex !== null) {
      setCurrentIndex((currentIndex + 1) % images.length);
    } else {
      scrollToSlide(next);
    }
  }, [currentIndex, activeSlide, scrollToSlide]);

  const showPrev = useCallback(() => {
    const prev = (activeSlide - 1 + images.length) % images.length;
    if (currentIndex !== null) {
      setCurrentIndex((currentIndex - 1 + images.length) % images.length);
    } else {
      scrollToSlide(prev);
    }
  }, [currentIndex, activeSlide, scrollToSlide]);

  // --- UNIVERSAL AUTO-PLAY (Mobile + Desktop) ---
  useEffect(() => {
    if (isPaused || currentIndex !== null) return;

    const interval = setInterval(() => {
      showNext();
    }, 5000);

    return () => clearInterval(interval);
  }, [showNext, isPaused, currentIndex]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') showNext();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'Escape') setCurrentIndex(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showNext, showPrev]);

  return (
    <>
      <title>Blogs | Gotrek Travels</title>
      
      <main className={`pt-24 min-h-screen bg-slate-50 transition-colors duration-700 ${currentIndex !== null ? 'overflow-hidden' : ''}`}>
        
        {/* 1. HEADER */}
        <section className="max-w-7xl mx-auto px-6 pt-16 pb-8 text-center">
          <span className="text-amber-600 font-black uppercase tracking-[0.3em] text-[10px] md:text-xs">Visual Archives</span>
          <h1 className="text-5xl md:text-8xl font-black text-slate-900 mb-4 uppercase tracking-tighter">
            The <span className="text-amber-500">Kumaon</span> Files
          </h1>
        </section>

        {/* 2. AUTO-PLAYING IMAGE SLIDER */}
        <section className="max-w-6xl mx-auto px-6 mb-24 relative group">
          <div 
            className="relative overflow-hidden rounded-[2rem] md:rounded-[3.5rem] bg-slate-200 shadow-2xl aspect-[4/5] md:aspect-[16/9]"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={() => setIsPaused(true)} // Mobile Pause
            onTouchEnd={() => setIsPaused(false)}   // Mobile Resume
          >
            <div 
              ref={sliderRef}
              onScroll={handleManualScroll} // Sync dots when user swipes
              className="flex h-full w-full overflow-x-auto snap-x snap-mandatory scrollbar-hide scroll-smooth"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {images.map((img, index) => (
                <div 
                  key={index}
                  className="w-full h-full flex-shrink-0 snap-center snap-always relative cursor-zoom-in"
                  onClick={() => setCurrentIndex(index)}
                >
                  <img 
                    src={img.url} 
                    alt={img.title}
                    className="w-full h-full object-cover"
                    loading={index === 0 ? "eager" : "lazy"}
                  />
                  
                  {/* Progress Line */}
                  {index === activeSlide && !isPaused && (
                    <div className="absolute bottom-0 left-0 h-1.5 bg-amber-500 z-30 animate-growProgress" />
                  )}

                  <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 text-white z-10">
                     <p className="text-[10px] font-black uppercase tracking-[0.3em] opacity-60 mb-1">Entry № {index + 1}</p>
                     <h3 className="text-2xl md:text-4xl font-black uppercase tracking-tighter">{img.title}</h3>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                </div>
              ))}
            </div>

            {/* Nav Arrows (Desktop only) */}
            <button 
                onClick={(e) => { e.stopPropagation(); showPrev(); }}
                className="absolute left-6 top-1/2 -translate-y-1/2 z-20 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-full text-white opacity-0 group-hover:opacity-100 transition-all hover:bg-amber-500 hidden md:block"
            >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M15 19l-7-7 7-7"/></svg>
            </button>
            <button 
                onClick={(e) => { e.stopPropagation(); showNext(); }}
                className="absolute right-6 top-1/2 -translate-y-1/2 z-20 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-full text-white opacity-0 group-hover:opacity-100 transition-all hover:bg-amber-500 hidden md:block"
            >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7"/></svg>
            </button>
          </div>

          {/* Dots Nav */}
          <div className="flex justify-center items-center gap-3 mt-8">
            {images.map((_, i) => (
                <button
                    key={i}
                    onClick={() => scrollToSlide(i)}
                    className={`h-1.5 transition-all duration-500 rounded-full ${
                        i === activeSlide ? "w-12 bg-amber-500" : "w-2 bg-slate-300"
                    }`}
                />
            ))}
          </div>
        </section>

        {/* 3. LIGHTBOX */}
        {currentIndex !== null && (
          <div className="fixed inset-0 z-[200] bg-slate-950/98 backdrop-blur-2xl flex items-center justify-center p-4" onClick={() => setCurrentIndex(null)}>
            <div className="max-w-5xl w-full flex flex-col items-center justify-center" onClick={(e) => e.stopPropagation()}>
              <img 
                src={images[currentIndex].url} 
                className="max-h-[80vh] w-auto rounded-3xl shadow-2xl animate-in zoom-in-95 duration-300" 
              />
              <div className="mt-8 text-center text-white">
                <h4 className="text-2xl font-black uppercase tracking-widest">{images[currentIndex].title}</h4>
                <p className="text-white/30 font-mono text-sm mt-2">{currentIndex + 1} / {images.length}</p>
              </div>
            </div>
          </div>
        )}

        {/* 4. REELS (Vlogs) */}
        <section className="bg-slate-900 py-32 rounded-t-[4rem] md:rounded-t-[6rem]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-20 text-white">
              <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter">Raw <span className="text-amber-500">Vlogs</span></h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {reelLinks.map((link, idx) => (
                <div key={idx} className="aspect-[9/16] rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl bg-slate-800 transition-transform hover:scale-[1.02]">
                  <iframe 
                    title={`Reel ${idx}`} 
                   className="w-full h-full" 
                    src={getEmbedUrl(link)} 
                 // allowTransparency={true} <- Remove this
                    allow="encrypted-media"
                  ></iframe>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. CTA */}
        <section className="py-24 bg-amber-500 text-slate-900 text-center relative overflow-hidden">
          <div className="relative z-10 px-6">
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-8 leading-none">Capture your own <br className="hidden md:block"/> memories</h2>
            <Link href="/booking" className="bg-slate-900 text-white px-10 py-5 md:px-14 md:py-6 rounded-full font-black text-lg md:text-xl hover:bg-white hover:text-slate-900 transition-all inline-block uppercase tracking-widest shadow-2xl active:scale-95">
              Book Your Expedition
            </Link>
          </div>
        </section>
      </main>

      <style jsx global>{`
        @keyframes growProgress {
          from { width: 0%; }
          to { width: 100%; }
        }
        .animate-growProgress {
          animation: growProgress 5s linear forwards;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </>
  );
}