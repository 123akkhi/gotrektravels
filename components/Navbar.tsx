"use client";
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useSearchParams } from 'next/navigation';
import { useState, useEffect, memo, Suspense } from 'react';
import { ChevronDown, Phone, X, Menu, Sparkles, ArrowRight } from 'lucide-react';

// --- 1. INSTANT PROGRESS BAR COMPONENT ---
const TopLoader = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Show loader on path change
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 500); // Short pulse for perceived speed
    return () => clearTimeout(timer);
  }, [pathname, searchParams]);

  if (!loading) return null;

  return (
    <div className="fixed top-0 left-0 right-0 h-[3px] z-[200] pointer-events-none">
      <div className="h-full bg-yellow-500 shadow-[0_0_10px_#facc15] animate-progress-fast" />
      <style jsx>{`
        @keyframes progress {
          0% { width: 0%; opacity: 1; }
          50% { width: 70%; opacity: 1; }
          100% { width: 100%; opacity: 0; }
        }
        .animate-progress-fast {
          animation: progress 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

// --- 2. OPTIMIZED TICKER ---
const Ticker = memo(() => (
  <div className="w-full bg-slate-900 py-2.5 overflow-hidden border-b border-white/5 select-none z-[120]">
    <div className="flex animate-marquee-fast whitespace-nowrap will-change-transform">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="flex items-center gap-8 md:gap-14 px-4">
          <div className="flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 bg-yellow-400 rounded-full animate-pulse shadow-[0_0_10px_rgba(250,204,21,0.9)]" />
            <span className="text-[9px] md:text-[10px] font-black text-yellow-400 uppercase tracking-[0.2em]">
              2026 Registration Open
            </span>
          </div>
          <span className="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            • Adi Kailash & Om Parvat Permits
          </span>
        </div>
      ))}
    </div>
  </div>
));
Ticker.displayName = "Ticker";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showDestinations, setShowDestinations] = useState(false);
  const [mobileDestOpen, setMobileDestOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 15);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
  }, [isOpen]);

  const destinations = [
    { name: 'Adi Kailash Yatra', href: '/expeditions/adi-kailash', tag: 'Popular' },
    { name: 'Om Parvat Darshan', href: '/expeditions/om-parvat', tag: 'Divine' },
    { name: 'Kailash Mansarovar', href: '/expeditions/kailash-mansarovar', tag: 'Ultimate' },
    { name: 'Darma Valley', href: '/expeditions/darma-valley', tag: 'Gem' },
    { name: 'Khaliya Top', href: '/expeditions/munsyari', tag: 'Top Trek' },
  ];

  return (
    <nav className="fixed w-full top-0 z-[100] font-sans antialiased">
      {/* Loading state must be wrapped in Suspense for Next.js 13+ navigation hooks */}
      <Suspense fallback={null}>
        <TopLoader />
      </Suspense>
      
      <Ticker />

      <div className={`transition-all duration-700 border-b ${
          scrolled 
            ? "bg-white/95 backdrop-blur-2xl border-slate-200 shadow-2xl py-0" 
            : "bg-white/80 backdrop-blur-md border-transparent py-2 md:py-3"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex justify-between items-center h-16 md:h-24">
            
            {/* BRANDING: WORLD CLASS REFINEMENT */}
            <Link href="/" className="flex items-center group">
              <div className="relative h-12 w-12 md:h-20 md:w-20 transition-transform duration-700 group-hover:scale-105 -mr-1.5 md:-mr-2">
                <Image 
                  src="/gallery/logo.png" 
                  alt="Logo" 
                  fill 
                  className="object-contain" 
                  priority 
                />
              </div>

              {/* Separator - Tight and Premium */}
              <div className="h-9 md:h-12 w-[2.5px] bg-yellow-500 rounded-full" />

              <div className="flex flex-col pl-2 md:pl-2.5">
                {/* Reduced size for elegance */}
                <span className="text-xl md:text-[34px] font-[1000] tracking-tighter text-yellow-500 uppercase leading-[0.8]">
                  GOTREK
                </span>
                {/* TRACKING adjusted to 0.54em for perfect T-under-G alignment */}
                <span className="text-[8px] md:text-[11.5px] font-black tracking-[0.54em] text-yellow-600 uppercase leading-none mt-1 md:mt-1.5">
                  TRAVELS
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center space-x-10">
              <Link href="/" className="nav-link">Home</Link>
              <Link href="/about" className="nav-link">About</Link>
              
              <div className="relative group" onMouseEnter={() => setShowDestinations(true)} onMouseLeave={() => setShowDestinations(false)}>
                <button className="nav-link flex items-center gap-1.5 outline-none">
                  Destinations <ChevronDown size={14} className={`transition-transform duration-500 ${showDestinations ? 'rotate-180 text-yellow-500' : ''}`} />
                </button>
                
                <div className={`absolute top-full -left-6 pt-6 transition-all duration-500 ${showDestinations ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
                  <div className="bg-white rounded-[2rem] shadow-[0_20px_60px_rgba(0,0,0,0.1)] border border-slate-100 p-5 w-72">
                    {destinations.map((dest) => (
                      <Link key={dest.name} href={dest.href} className="flex items-center justify-between p-4 rounded-2xl hover:bg-yellow-50 transition-all group/item mb-1 last:mb-0">
                        <span className="text-slate-900 font-black text-[11px] uppercase tracking-wider">{dest.name}</span>
                        <span className="text-[8px] font-black text-yellow-600 bg-yellow-100 px-2 py-1 rounded-md uppercase opacity-0 group-hover/item:opacity-100 transition-opacity">{dest.tag}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <Link href="/gallery" className="nav-link">Blogs</Link>
              <Link href="/contact" className="nav-link">Contact</Link>
              
              <a href="https://wa.me/917248285767" className="bg-slate-950 text-white px-8 py-4 rounded-2xl hover:bg-yellow-500 hover:text-slate-900 transition-all duration-500 font-black text-[10px] uppercase tracking-[0.2em] shadow-xl flex items-center gap-2">
                Book Now <ArrowRight size={14} />
              </a>
            </div>

            {/* Mobile Actions */}
            <div className="flex lg:hidden items-center gap-3">
              <a href="tel:+917248285767" className="p-3 bg-yellow-500 text-slate-900 rounded-2xl active:scale-90 transition-transform shadow-lg">
                <Phone size={18} strokeWidth={2.5} />
              </a>
              <button onClick={() => setIsOpen(!isOpen)} className="p-3 bg-slate-900 text-white rounded-2xl shadow-xl active:scale-90 transition-transform">
                {isOpen ? <X size={20} strokeWidth={2.5} /> : <Menu size={20} strokeWidth={2.5} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Sidebar */}
      <div className={`lg:hidden fixed inset-0 z-[90] transition-all duration-700 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setIsOpen(false)} />
        <div className={`absolute right-0 top-0 h-full w-[85%] max-w-sm bg-white transition-transform duration-700 cubic-bezier(0.16, 1, 0.3, 1) p-10 flex flex-col ${isOpen ? 'translate-x-0 shadow-[-20px_0_40px_rgba(0,0,0,0.1)]' : 'translate-x-full'}`}>
          <div className="mt-20 flex flex-col space-y-3">
            <Link href="/" className="mobile-link" onClick={() => setIsOpen(false)}>Home</Link>
            <Link href="/about" className="mobile-link" onClick={() => setIsOpen(false)}>About</Link>
            
            <button onClick={() => setMobileDestOpen(!mobileDestOpen)} className="w-full flex items-center justify-between mobile-link text-left">
              Destinations <ChevronDown size={22} className={`transition-transform duration-500 ${mobileDestOpen ? 'rotate-180 text-yellow-500' : ''}`} />
            </button>
            
            <div className={`space-y-3 transition-all duration-500 overflow-hidden ${mobileDestOpen ? 'max-h-[400px] opacity-100 py-4' : 'max-h-0 opacity-0'}`}>
              {destinations.map(dest => (
                <Link key={dest.name} href={dest.href} className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100" onClick={() => setIsOpen(false)}>
                  <Sparkles size={16} className="text-yellow-500" />
                  <span className="font-black text-slate-900 text-xs uppercase tracking-widest">{dest.name}</span>
                </Link>
              ))}
            </div>

            <Link href="/gallery" className="mobile-link" onClick={() => setIsOpen(false)}>Gallery</Link>
            <Link href="/contact" className="mobile-link" onClick={() => setIsOpen(false)}>Contact</Link>
          </div>

          <div className="mt-auto mb-10">
             <a href="https://wa.me/917248285767" className="w-full flex items-center justify-center gap-3 bg-slate-950 text-white py-5 rounded-[1.5rem] font-black text-xs uppercase tracking-[0.25em] shadow-2xl active:bg-yellow-500 transition-colors">
               WhatsApp Support
            </a>
          </div>
        </div>
      </div>

      <style jsx>{`
        .nav-link {
          color: #0f172a;
          font-weight: 900;
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          transition: all 0.4s ease;
        }
        .nav-link:hover { color: #facc15; transform: translateY(-1px); }
        .mobile-link {
          color: #0f172a;
          font-weight: 900;
          font-size: 1.6rem;
          text-transform: uppercase;
          letter-spacing: -0.02em;
          padding: 1.25rem 0;
          border-bottom: 1.5px solid #f1f5f9;
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee-fast { animation: marquee 22s linear infinite; }
      `}</style>
    </nav>
  );
};

export default Navbar;