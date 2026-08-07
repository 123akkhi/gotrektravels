"use client";

import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useSearchParams } from 'next/navigation';
import { useState, useEffect, useRef, memo, Suspense } from 'react';
import {
  ChevronDown, Phone, X, Menu,
  ArrowRight, Briefcase, MapPin, ArrowUpRight,
  Mountain, Star, Shield,
} from 'lucide-react';

// ─────────────────────────────────────────────────────────────
// DESIGN TOKENS
// One place to tune the brand system. Everything below reads
// from here so spacing/color stay consistent across the bar,
// the dropdown, and the mobile drawer.
// ─────────────────────────────────────────────────────────────
const T = {
  ink:      '#1C1710',   // primary text
  inkSoft:  '#5B4F3C',   // secondary text
  inkFaint: '#9C8E74',   // tertiary / meta text
  cream:    '#FFFCF6',   // bar background
  creamDeep:'#FBF6EA',   // panel background
  paper:    '#FFFDF9',   // drawer background
  gold:     '#F0A63D',   // brand primary
  goldDeep: '#C9791E',   // brand primary, pressed/hover
  goldFaint:'rgba(240,166,61,0.12)',
  line:     'rgba(28,23,16,0.08)',
  lineGold: 'rgba(240,166,61,0.22)',
  pine:     '#3F6650',   // secondary accent — forest
  rust:     '#B2461D',   // secondary accent — clay
  sky:      '#3E6E9E',   // secondary accent — sky
  plum:     '#7B5AA6',   // secondary accent — dusk
};

// ─────────────────────────────────────────────────────────────
// TOP PROGRESS LOADER
// ─────────────────────────────────────────────────────────────
const TopLoader = () => {
  const pathname     = usePathname();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 650);
    return () => clearTimeout(t);
  }, [pathname, searchParams]);

  if (!loading) return null;

  return (
    <div
      style={{
        position: 'fixed', top: 0, left: 0, right: 0,
        height: '2px', zIndex: 400,
        pointerEvents: 'none', overflow: 'hidden',
      }}
    >
      <div style={{
        height: '100%',
        background: `linear-gradient(90deg,transparent,${T.gold},#fff8e0,${T.gold},transparent)`,
        boxShadow: `0 0 14px rgba(240,166,61,0.9)`,
        animation: 'gtLoaderSlide 0.65s cubic-bezier(0.4,0,0.2,1) forwards',
      }} />
    </div>
  );
};

// ─────────────────────────────────────────────────────────────
// TICKER — a dashed "route line" with a travelling waypoint dot,
// standing in for the usual pulse-dot bullet. It's the one motif
// that recurs through the bar, the panel, and the drawer header.
// ─────────────────────────────────────────────────────────────
const RouteMark = () => (
  <span
    aria-hidden
    style={{
      position: 'relative', display: 'inline-flex', alignItems: 'center',
      width: '22px', height: '8px', flexShrink: 0,
    }}
  >
    <span style={{
      position: 'absolute', left: 0, right: 0, top: '50%',
      height: '1px', transform: 'translateY(-50%)',
      backgroundImage: `repeating-linear-gradient(90deg, ${T.gold} 0 3px, transparent 3px 6px)`,
      opacity: 0.55,
    }} />
    <span style={{
      position: 'absolute', width: '5px', height: '5px', borderRadius: '50%',
      background: T.gold, boxShadow: `0 0 7px rgba(240,166,61,0.95)`,
      animation: 'gtWaypoint 2.6s ease-in-out infinite',
    }} />
  </span>
);

const Ticker = memo(() => {
  const items = [
    { text: '2026 Yatra Open — Adi Kailash & Om Parvat', color: T.gold,     weight: 700, mark: true },
    { text: 'Plastic-Free · KMVN Approved Expeditions',   color: T.pine,    weight: 600, mark: false },
    { text: 'Chhota Kailash · Om Symbol · Parvati Sarovar · Jolingkong · Nabhidhang', color: T.inkFaint, weight: 500, mark: false },
    { text: 'ILP + ITBP Managed · 4.9 ★ Google · 4,200+ Pilgrims', color: T.goldDeep, weight: 600, mark: false },
    { text: 'Kailash Mansarovar · Darma Valley · Khaliya Top · Char Dham 2026', color: T.inkFaint, weight: 500, mark: false },
  ];

  return (
    <div style={{
      width: '100%', overflow: 'hidden',
      background: '#17151b',
      borderBottom: `1px solid rgba(240,166,61,0.14)`,
      padding: '7px 0',
    }}>
      <div className="gt-ticker-inner" style={{ display: 'flex', whiteSpace: 'nowrap' }}>
        {[...Array(5)].map((_, rep) => (
          <div key={rep} style={{ display: 'flex', alignItems: 'center', gap: '30px', padding: '0 20px', flexShrink: 0 }}>
            {items.map((item, j) => (
              <span key={j} style={{ display: 'inline-flex', alignItems: 'center', gap: '9px' }}>
                {item.mark && <RouteMark />}
                <span style={{
                  fontFamily: "'Instrument Sans', sans-serif",
                  fontSize: '9px',
                  fontWeight: item.weight,
                  letterSpacing: '0.26em',
                  textTransform: 'uppercase',
                  color: item.color,
                }}>
                  {item.text}
                </span>
                {j < items.length - 1 && (
                  <span style={{ color: 'rgba(240,166,61,0.22)', fontSize: '8px', fontWeight: 900, marginLeft: '9px' }}>◆</span>
                )}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
});
Ticker.displayName = 'Ticker';

// ─────────────────────────────────────────────────────────────
// DESTINATIONS DATA
// ─────────────────────────────────────────────────────────────
const DESTINATIONS = [
  {
    name: 'Adi Kailash Yatra 2026',
    sub:  'Chhota Kailash · Parvati Sarovar · Gauri Kund',
    loc:  'Pithoragarh → Jolingkong',
    tag:  'Most Popular',
    tagColor: T.gold,
    href: '/expeditions/adi-kailash',
    emoji: '🏔️',
  },
  {
    name: 'Om Parvat Darshan',
    sub:  'Natural OM Symbol in Snow · Sunrise Darshan',
    loc:  'Dharchula → Nabhidhang',
    tag:  'Divine',
    tagColor: T.plum,
    href: '/expeditions/om-parvat',
    emoji: '🕉️',
  },
  {
    name: 'Char Dham Yatra 2026',
    sub:  'Yamunotri · Gangotri · Kedarnath · Badrinath',
    loc:  'Rishikesh → Garhwal Himalayas',
    tag:  'Sacred',
    tagColor: T.gold,
    href: '/char-dham/',
    emoji: '🛕',
  },
  {
    name: 'Kailash Mansarovar Yatra',
    sub:  'Mt. Kailash Parikrama · Holy Lake Mansarovar',
    loc:  'Tibet Border · Lipulekh Pass',
    tag:  'Ultimate',
    tagColor: T.rust,
    href: '/expeditions/kailash-mansarovar',
    emoji: '⛰️',
  },
  {
    name: 'Darma Valley Expedition',
    sub:  'Panchachuli Peaks · Tribal Villages',
    loc:  'Kumaon Himalayas',
    tag:  'Hidden Gem',
    tagColor: T.pine,
    href: '/expeditions/darma-valley',
    emoji: '🌿',
  },
  {
    name: 'Khaliya Top Trek',
    sub:  'Panoramic Himalayan Views · All Levels',
    loc:  'Munsyari · Kumaon',
    tag:  'Trek',
    tagColor: T.sky,
    href: '/expeditions/munsyari',
    emoji: '🥾',
  },
  {
    name: 'Aerial Kailash Mansarovar',
    sub:  'Helicopter Darshan · 3 Days · Ex-Lucknow',
    loc:  'Lucknow ↔ Lucknow',
    tag:  'Aerial',
    tagColor: T.goldDeep,
    href: '/expeditions/aerial-kailash-mansarovar',
    emoji: '🚁',
  },
];
const NAV_LINKS = [
  { label: 'Home',         href: '/' },
  { label: 'About',        href: '/about' },
  { label: 'Our Team', href: '/team' },
  { label: 'Contact',      href: '/booking' },
  { label: 'Blogs',      href: '/blogs' },
];

// ─────────────────────────────────────────────────────────────
// MAIN NAVBAR
// ─────────────────────────────────────────────────────────────
export default function Navbar() {
  const pathname = usePathname();

  const [scrolled,       setScrolled]       = useState(false);
  const [drawerOpen,     setDrawerOpen]     = useState(false);
  const [dropOpen,       setDropOpen]       = useState(false);
  const [mobileDestOpen, setMobileDestOpen] = useState(false);
  const [hoveredDest,    setHoveredDest]    = useState<number | null>(null);

  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // scroll shadow
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', fn, { passive: true });
    fn();
    return () => window.removeEventListener('scroll', fn);
  }, []);

  // lock body scroll when drawer open
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [drawerOpen]);

  // close drawer / dropdown on route change
  useEffect(() => { setDrawerOpen(false); setDropOpen(false); }, [pathname]);

  // close dropdown on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setDropOpen(false); setDrawerOpen(false); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const openDrop  = () => { if (closeTimer.current) clearTimeout(closeTimer.current); setDropOpen(true); };
  const closeDrop = () => { closeTimer.current = setTimeout(() => setDropOpen(false), 180); };
  const isActive  = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  const NAV_H     = scrolled ? 64 : 76; // compacts on scroll for a tighter desktop bar
  const LOGO_SIZE = scrolled ? 40 : 46;

  return (
    <>
      {/* ══════════════════════════════════════════
          GLOBAL KEYFRAMES + UTILITY CLASSES
      ══════════════════════════════════════════ */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Instrument+Sans:wght@400;500;600;700;800&family=DM+Serif+Display:ital@0;1&display=swap');

        @media (prefers-reduced-motion: reduce) {
          .gt-ticker-inner, [style*="animation"] { animation-duration: 0.001ms !important; animation-iteration-count: 1 !important; }
        }

        .gt-ticker-inner { animation: gtTickerScroll 46s linear infinite; }
        @keyframes gtTickerScroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-20%); }
        }

        @keyframes gtWaypoint {
          0%   { transform: translateX(0);    opacity: 1; }
          45%  { transform: translateX(14px); opacity: 0.35; }
          46%  { transform: translateX(-14px); opacity: 0; }
          55%  { transform: translateX(-14px); opacity: 0.35; }
          100% { transform: translateX(0);    opacity: 1; }
        }

        @keyframes gtLoaderSlide {
          0%   { transform:translateX(-100%); opacity:1; }
          75%  { transform:translateX(0);     opacity:1; }
          100% { transform:translateX(0);     opacity:0; }
        }

        @keyframes gtDropIn {
          from { opacity:0; transform:translateY(-8px) scale(0.98); }
          to   { opacity:1; transform:translateY(0) scale(1); }
        }

        @keyframes gtDrawerIn {
          from { transform:translateX(100%); opacity:0; }
          to   { transform:translateX(0);    opacity:1; }
        }
        @keyframes gtOverlayIn {
          from { opacity:0; }
          to   { opacity:1; }
        }

        @keyframes gtShimmer {
          0%   { transform:translateX(-120%) skewX(-20deg); }
          100% { transform:translateX(220%)  skewX(-20deg); }
        }
        .gt-cta { position:relative; overflow:hidden; }
        .gt-cta::after {
          content:'';
          position:absolute; top:0; left:0;
          width:40%; height:100%;
          background:rgba(255,255,255,0.2);
          transform:translateX(-120%) skewX(-20deg);
        }
        .gt-cta:hover::after { animation: gtShimmer 0.6s ease forwards; }

        .gt-nav-link {
          font-family:'Instrument Sans',sans-serif;
          font-size:clamp(11.5px, 0.85vw + 6px, 13px); font-weight:700;
          text-transform:uppercase; letter-spacing:0.15em;
          color:${T.ink};
          position:relative; padding:6px 1px;
          transition:color 0.22s ease;
          white-space:nowrap;
          text-decoration:none;
          border-radius: 4px;
        }
        .gt-nav-link::after {
          content:'';
          position:absolute; bottom:2px; left:0;
          width:0; height:1.5px;
          background:${T.gold};
          transition:width 0.3s cubic-bezier(0.4,0,0.2,1);
        }
        .gt-nav-link:hover        { color:${T.gold}; }
        .gt-nav-link:hover::after { width:100%; }
        .gt-nav-link.active        { color:${T.goldDeep}; }
        .gt-nav-link.active::after { width:100%; }

        /* Visible keyboard focus everywhere in the nav */
        .gt-focusable:focus-visible {
          outline: 2px solid ${T.gold};
          outline-offset: 3px;
          border-radius: 6px;
        }
      `}</style>

      <nav style={{ position:'fixed', top:0, left:0, width:'100%', zIndex:200, fontFamily:"'Instrument Sans',sans-serif" }}>

        <Suspense fallback={null}><TopLoader /></Suspense>

        <Ticker />

        {/* ══════════════════════════════════════════
            MAIN BAR
        ══════════════════════════════════════════ */}
        <div style={{
          background: scrolled ? 'rgba(255,252,246,0.98)' : 'rgba(255,252,246,0.92)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          borderBottom: scrolled ? `1px solid ${T.lineGold}` : `1px solid rgba(240,166,61,0.08)`,
          boxShadow: scrolled
            ? '0 2px 32px rgba(20,16,8,0.08), 0 1px 0 rgba(240,166,61,0.1)'
            : 'none',
          transition: 'all 0.45s cubic-bezier(0.4,0,0.2,1)',
        }}>
          <div style={{ maxWidth:'1400px', margin:'0 auto', padding:'0 clamp(20px, 3vw, 40px)' }}>
            <div style={{
              display:'flex', alignItems:'center',
              justifyContent:'space-between',
              height:`${NAV_H}px`,
              gap: '24px',
              transition:'height 0.35s cubic-bezier(0.4,0,0.2,1)',
            }}>

              {/* ── LOGO ─────────────────────────────── */}
              <Link
                href="/"
                className="gt-focusable"
                style={{ display:'flex', alignItems:'center', gap:'13px', textDecoration:'none', flexShrink:0 }}
              >
                <div
                  style={{
                    position:'relative', width:`${LOGO_SIZE}px`, height:`${LOGO_SIZE}px`, flexShrink:0,
                    transition:'width 0.35s cubic-bezier(0.4,0,0.2,1), height 0.35s cubic-bezier(0.4,0,0.2,1), transform 0.5s cubic-bezier(0.34,1.56,0.64,1)',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.transform='scale(1.08) rotate(-3deg)')}
                  onMouseLeave={e => (e.currentTarget.style.transform='scale(1) rotate(0deg)')}
                >
                  <Image
                    src="/gallery/logo.png"
                    alt="GoTrek Travels — Adi Kailash Yatra Pithoragarh Uttarakhand"
                    fill
                    className="object-contain"
                    priority
                  />
                </div>

                <div style={{
                  width:'1.5px', alignSelf:'stretch', margin:'6px 0',
                  background:`linear-gradient(to bottom,transparent,${T.gold},transparent)`,
                  opacity:.6,
                }} />

                <div style={{ display:'flex', flexDirection:'column', lineHeight:1, justifyContent:'center' }}>
                  <span style={{
                    fontFamily:"'Bebas Neue',sans-serif",
                    fontSize:'23px', letterSpacing:'0.07em',
                    color:T.gold, lineHeight:1,
                  }}>
                    GOTREK
                  </span>
                  <span style={{
                    fontFamily:"'Instrument Sans',sans-serif",
                    fontSize:'6.5px', fontWeight:700,
                    letterSpacing:'0.5em', textTransform:'uppercase',
                    color:T.goldDeep, lineHeight:1, marginTop:'4px',
                  }}>
                    TRAVELS
                  </span>
                </div>
              </Link>

              {/* ── DESKTOP LINKS ─────────────────────── */}
              <div style={{ display:'none', alignItems:'center', gap:'clamp(16px, 1.4vw, 26px)', flex:1, justifyContent:'center' }} className="lg:!flex">

                {NAV_LINKS.map(({ label, href }) => (
                  <Link
                    key={href}
                    href={href}
                    className={`gt-nav-link gt-focusable${isActive(href) ? ' active' : ''}`}
                  >
                    {label}
                  </Link>
                ))}

                {/* Expeditions dropdown trigger */}
                <div
                  style={{ position:'relative' }}
                  onMouseEnter={openDrop}
                  onMouseLeave={closeDrop}
                >
                  <button
                    className={`gt-nav-link gt-focusable${dropOpen ? ' active' : ''}`}
                    aria-expanded={dropOpen}
                    aria-haspopup="true"
                    onClick={() => setDropOpen(v => !v)}
                    style={{
                      background:'none', border:'none', cursor:'pointer',
                      display:'flex', alignItems:'center', gap:'5px',
                    }}
                  >
                    Expeditions
                    <ChevronDown size={12} style={{
                      transition:'transform 0.35s cubic-bezier(0.4,0,0.2,1)',
                      transform: dropOpen ? 'rotate(180deg)' : 'rotate(0)',
                    }} />
                  </button>

                  {/* ── DROPDOWN — two-column desktop mega-menu ──── */}
                  {dropOpen && (
                    <div
                      role="menu"
                      style={{
                        position:'absolute', top:'calc(100% + 20px)',
                        left:'50%', transform:'translateX(-50%)',
                        width:'min(680px, calc(100vw - 48px))', zIndex:300,
                      }}
                      onMouseEnter={openDrop}
                      onMouseLeave={closeDrop}
                    >
                      <div style={{
                        position:'absolute', top:'-6px', left:'50%',
                        transform:'translateX(-50%) rotate(45deg)',
                        width:'12px', height:'12px',
                        background:T.creamDeep,
                        border:`1px solid ${T.lineGold}`,
                        borderRight:'none', borderBottom:'none',
                        zIndex:1,
                      }} />

                      <div style={{
                        background:T.creamDeep,
                        border:`1px solid ${T.lineGold}`,
                        borderRadius:'20px',
                        boxShadow:'0 28px 70px rgba(20,16,8,0.16), 0 6px 20px rgba(20,16,8,0.08)',
                        padding:'16px',
                        animation:'gtDropIn 0.24s cubic-bezier(0.16,1,0.3,1) forwards',
                        overflow:'hidden',
                      }}>

                        {/* Season header — serif italic signature line */}
                        <div style={{
                          display:'flex', alignItems:'center', justifyContent:'space-between', gap:'9px',
                          padding:'6px 8px 14px',
                          borderBottom:`1px solid ${T.line}`,
                          marginBottom:'12px',
                        }}>
                          <div style={{ display:'flex', alignItems:'center', gap:'9px' }}>
                            <RouteMark />
                            <span style={{
                              fontFamily:"'DM Serif Display',serif",
                              fontStyle:'italic', fontSize:'13px',
                              color:T.goldDeep, letterSpacing:'0.01em',
                            }}>
                              2026 season · May 8 – Oct 31 · all permits included
                            </span>
                          </div>
                          <span style={{
                            fontFamily:"'Instrument Sans',sans-serif",
                            fontSize:'8px', fontWeight:800,
                            letterSpacing:'0.18em', textTransform:'uppercase',
                            color:T.inkFaint, flexShrink:0, whiteSpace:'nowrap',
                          }}>
                            6 expeditions
                          </span>
                        </div>

                        {/* Destination cards — 2-column grid on desktop */}
                        <div style={{
                          display:'grid',
                          gridTemplateColumns:'repeat(2, minmax(0, 1fr))',
                          gap:'6px',
                        }}>
                          {DESTINATIONS.map((d, i) => (
                            <Link
                              key={d.href}
                              href={d.href}
                              role="menuitem"
                              className="gt-focusable"
                              style={{ textDecoration:'none' }}
                              onMouseEnter={() => setHoveredDest(i)}
                              onMouseLeave={() => setHoveredDest(null)}
                            >
                              <div style={{
                                display:'flex', alignItems:'flex-start', gap:'11px',
                                padding:'12px', borderRadius:'13px', height:'100%',
                                background: hoveredDest === i ? T.goldFaint : 'transparent',
                                border: `1px solid ${hoveredDest === i ? T.lineGold : 'transparent'}`,
                                transform: hoveredDest === i ? 'translateY(-2px)' : 'translateY(0)',
                                boxShadow: hoveredDest === i ? '0 10px 24px rgba(20,16,8,0.08)' : 'none',
                                transition:'background 0.18s, transform 0.22s cubic-bezier(0.4,0,0.2,1), box-shadow 0.22s, border-color 0.18s',
                                cursor:'pointer',
                              }}>
                                <span style={{
                                  width:'32px', height:'32px', flexShrink:0,
                                  borderRadius:'9px',
                                  background: d.tagColor + '17',
                                  display:'flex', alignItems:'center', justifyContent:'center',
                                  fontSize:'15px', lineHeight:1,
                                  marginTop:'1px',
                                }}>
                                  {d.emoji}
                                </span>

                                <div style={{ flex:1, minWidth:0 }}>
                                  <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:'6px' }}>
                                    <p style={{
                                      fontFamily:"'Instrument Sans',sans-serif",
                                      fontSize:'12px', fontWeight:700,
                                      letterSpacing:'0.02em',
                                      color: hoveredDest === i ? T.ink : T.inkSoft,
                                      lineHeight:1.25,
                                      transition:'color 0.18s',
                                      margin:0,
                                    }}>
                                      {d.name}
                                    </p>
                                    <span style={{
                                      fontFamily:"'Instrument Sans',sans-serif",
                                      fontSize:'7px', fontWeight:800,
                                      letterSpacing:'0.14em', textTransform:'uppercase',
                                      color: d.tagColor,
                                      background: d.tagColor + '18',
                                      padding:'2.5px 6px', borderRadius:'5px',
                                      flexShrink:0, whiteSpace:'nowrap',
                                    }}>
                                      {d.tag}
                                    </span>
                                  </div>
                                  <p style={{
                                    fontFamily:"'Instrument Sans',sans-serif",
                                    fontSize:'9px', color:T.inkFaint,
                                    margin:'3px 0 0', lineHeight:1.35,
                                  }}>
                                    {d.sub}
                                  </p>
                                  <p style={{
                                    fontFamily:"'Instrument Sans',sans-serif",
                                    fontSize:'8.5px',
                                    color: hoveredDest === i ? T.goldDeep : T.inkFaint,
                                    margin:'4px 0 0',
                                    display:'flex', alignItems:'center', gap:'4px',
                                    transition:'color 0.18s',
                                  }}>
                                    <MapPin size={8} style={{ flexShrink:0 }} />
                                    {d.loc}
                                  </p>
                                </div>
                              </div>
                            </Link>
                          ))}
                        </div>

                        <div style={{
                          borderTop:`1px solid ${T.line}`,
                          margin:'12px 4px 2px', paddingTop:'11px',
                        }}>
                          
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Careers badge */}
                <Link href="/career" className="gt-nav-link gt-focusable" style={{ display:'flex', alignItems:'center', gap:'8px' }}>
                  Careers
                  <span style={{
                    fontFamily:"'Instrument Sans',sans-serif",
                    fontSize:'7px', fontWeight:800,
                    letterSpacing:'0.16em', textTransform:'uppercase',
                    background:T.gold, color:'#1a1408',
                    padding:'3px 7px', borderRadius:'5px',
                  }}>
                    Hiring
                  </span>
                </Link>
              </div>

              {/* ── DESKTOP CTA GROUP ─────────────────── */}
              <div style={{ display:'none', alignItems:'center', gap:'10px', flexShrink:0 }} className="lg:!flex">

                <a
                  href="tel:+917248285767"
                  className="gt-focusable"
                  style={{
                    display:'flex', alignItems:'center', gap:'8px',
                    fontFamily:"'Instrument Sans',sans-serif",
                    fontSize:'11px', fontWeight:600,
                    color:T.inkSoft, letterSpacing:'0.04em',
                    padding:'11px 16px',
                    border:`1px solid ${T.lineGold}`,
                    borderRadius:'10px',
                    background:'rgba(240,166,61,0.05)',
                    textDecoration:'none',
                    transition:'all 0.25s ease',
                    whiteSpace:'nowrap',
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.borderColor = 'rgba(240,166,61,0.55)';
                    el.style.color = T.goldDeep;
                    el.style.background = 'rgba(240,166,61,0.1)';
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.borderColor = T.lineGold;
                    el.style.color = T.inkSoft;
                    el.style.background = 'rgba(240,166,61,0.05)';
                  }}
                >
                  <Phone size={13} style={{ color:T.gold, flexShrink:0 }} />
                  +91 72482 85767
                </a>

                <a
                  href="https://wa.me/917248285767?text=Namaste%20GoTrekTravels!%20I%20want%20to%20book%20Adi%20Kailash%20%26%20Om%20Parvat%20Yatra%202026."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gt-cta gt-focusable"
                  style={{
                    display:'flex', alignItems:'center', gap:'8px',
                    fontFamily:"'Instrument Sans',sans-serif",
                    fontSize:'11px', fontWeight:800,
                    letterSpacing:'0.16em', textTransform:'uppercase',
                    color:'#1a1408',
                    background:`linear-gradient(135deg,${T.gold},${T.goldDeep})`,
                    padding:'11px 22px',
                    borderRadius:'10px',
                    boxShadow:'0 4px 20px rgba(240,166,61,0.4)',
                    textDecoration:'none',
                    transition:'all 0.3s ease',
                    whiteSpace:'nowrap',
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.boxShadow = '0 8px 32px rgba(240,166,61,0.55)';
                    el.style.transform = 'translateY(-1px)';
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.boxShadow = '0 4px 20px rgba(240,166,61,0.4)';
                    el.style.transform = 'translateY(0)';
                  }}
                >
                  Book Yatra 2026
                  <ArrowUpRight size={13} />
                </a>
              </div>

              {/* ── MOBILE ACTIONS ────────────────────── */}
              <div style={{ display:'flex', alignItems:'center', gap:'10px', flexShrink:0 }} className="lg:!hidden">
                <a
                  href="tel:+917248285767"
                  aria-label="Call GoTrek Travels"
                  className="gt-focusable"
                  style={{
                    padding:'11px',
                    background:'rgba(240,166,61,0.1)',
                    border:`1px solid ${T.lineGold}`,
                    borderRadius:'10px', color:T.gold,
                    display:'flex', alignItems:'center',
                  }}
                >
                  <Phone size={16} strokeWidth={2} />
                </a>
                <button
                  onClick={() => setDrawerOpen(!drawerOpen)}
                  aria-label={drawerOpen ? 'Close menu' : 'Open menu'}
                  aria-expanded={drawerOpen}
                  className="gt-focusable"
                  style={{
                    padding:'11px',
                    background: drawerOpen ? T.gold : T.ink,
                    borderRadius:'10px',
                    color: drawerOpen ? T.ink : T.gold,
                    display:'flex', alignItems:'center',
                    border:'none', cursor:'pointer',
                    transition:'all 0.25s ease',
                  }}
                >
                  {drawerOpen
                    ? <X    size={18} strokeWidth={2.2} />
                    : <Menu size={18} strokeWidth={2.2} />
                  }
                </button>
              </div>

            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════════
            MOBILE DRAWER
        ══════════════════════════════════════════ */}
        {drawerOpen && (
          <>
            <div
              onClick={() => setDrawerOpen(false)}
              style={{
                position:'fixed', inset:0,
                background:'rgba(8,7,4,0.68)',
                backdropFilter:'blur(6px)',
                WebkitBackdropFilter:'blur(6px)',
                zIndex:299,
                animation:'gtOverlayIn 0.3s ease forwards',
              }}
            />

            <div style={{
              position:'fixed', top:0, right:0,
              width:'min(84vw, 380px)',
              height:'100dvh',
              background:T.paper,
              zIndex:300,
              display:'flex', flexDirection:'column',
              animation:'gtDrawerIn 0.4s cubic-bezier(0.16,1,0.3,1) forwards',
              boxShadow:'-24px 0 70px rgba(0,0,0,0.25)',
              overflowY:'auto',
              WebkitOverflowScrolling:'touch',
            }}>

              {/* Drawer header */}
              <div style={{
                display:'flex', alignItems:'center', justifyContent:'space-between',
                padding:'20px 22px',
                borderBottom:`1px solid ${T.lineGold}`,
                flexShrink:0,
              }}>
                <Link href="/" onClick={() => setDrawerOpen(false)}
                  style={{ display:'flex', alignItems:'center', gap:'11px', textDecoration:'none' }}>
                  <div style={{ position:'relative', width:'38px', height:'38px', flexShrink:0 }}>
                    <Image src="/gallery/logo.png" alt="GoTrek Travels" fill className="object-contain" />
                  </div>
                  <div style={{ display:'flex', flexDirection:'column', lineHeight:1 }}>
                    <span style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:'20px', letterSpacing:'0.07em', color:T.gold, lineHeight:1 }}>GOTREK</span>
                    <span style={{ fontFamily:"'Instrument Sans',sans-serif", fontSize:'6px', fontWeight:700, letterSpacing:'0.48em', color:T.goldDeep, lineHeight:1, marginTop:'3px', textTransform:'uppercase' }}>TRAVELS</span>
                  </div>
                </Link>
                <button
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close menu"
                  className="gt-focusable"
                  style={{
                    padding:'9px',
                    border:`1px solid ${T.lineGold}`,
                    borderRadius:'10px', background:'transparent',
                    cursor:'pointer', color:T.inkFaint,
                    display:'flex', alignItems:'center',
                  }}
                >
                  <X size={16} strokeWidth={2} />
                </button>
              </div>

              {/* Season pill */}
              <div style={{
                margin:'16px 20px 0',
                padding:'11px 14px',
                borderRadius:'12px',
                background:'rgba(240,166,61,0.07)',
                border:`1px solid ${T.lineGold}`,
                display:'flex', alignItems:'center', gap:'10px', flexShrink:0,
              }}>
                <RouteMark />
                <span style={{
                  fontFamily:"'DM Serif Display',serif",
                  fontStyle:'italic', fontSize:'11.5px',
                  color:T.goldDeep, lineHeight:1.4,
                }}>
                  2026 open · Adi Kailash · Om Parvat · Kailash Mansarovar
                </span>
              </div>

              {/* Nav links */}
              <div style={{ flex:1, padding:'10px 20px 16px', overflowY:'auto' }}>

                {NAV_LINKS.map(({ label, href }) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setDrawerOpen(false)}
                    className="gt-focusable"
                    style={{
                      display:'flex', alignItems:'center', justifyContent:'space-between',
                      fontFamily:"'Instrument Sans',sans-serif",
                      fontSize:'13.5px', fontWeight:700,
                      textTransform:'uppercase', letterSpacing:'0.12em',
                      color: isActive(href) ? T.goldDeep : T.ink,
                      padding:'18px 0',
                      borderBottom:`1px solid ${T.line}`,
                      textDecoration:'none',
                      transition:'color 0.2s',
                    }}
                  >
                    {label}
                    <ArrowRight size={14} style={{ color:T.gold, opacity:.55 }} />
                  </Link>
                ))}

                {/* Expeditions accordion */}
                <button
                  onClick={() => setMobileDestOpen(!mobileDestOpen)}
                  aria-expanded={mobileDestOpen}
                  className="gt-focusable"
                  style={{
                    display:'flex', alignItems:'center', justifyContent:'space-between',
                    fontFamily:"'Instrument Sans',sans-serif",
                    fontSize:'13.5px', fontWeight:700,
                    textTransform:'uppercase', letterSpacing:'0.12em',
                    color: mobileDestOpen ? T.goldDeep : T.ink,
                    padding:'18px 0',
                    borderBottom:`1px solid ${T.line}`,
                    background:'none', border:'none', cursor:'pointer', width:'100%',
                    transition:'color 0.2s',
                  }}
                >
                  <span>Expeditions</span>
                  <ChevronDown size={15} style={{
                    color:T.gold,
                    transition:'transform 0.35s cubic-bezier(0.4,0,0.2,1)',
                    transform: mobileDestOpen ? 'rotate(180deg)' : 'rotate(0)',
                  }} />
                </button>

                <div style={{
                  overflow:'hidden',
                  maxHeight: mobileDestOpen ? '640px' : '0',
                  opacity: mobileDestOpen ? 1 : 0,
                  transition:'max-height 0.45s cubic-bezier(0.4,0,0.2,1), opacity 0.3s ease',
                }}>
                  <div style={{
                    background:'rgba(240,166,61,0.045)',
                    border:`1px solid ${T.lineGold}`,
                    borderRadius:'14px',
                    padding:'8px', margin:'12px 0',
                  }}>
                    {DESTINATIONS.map((d) => (
                      <Link
                        key={d.href}
                        href={d.href}
                        onClick={() => setDrawerOpen(false)}
                        className="gt-focusable"
                        style={{ textDecoration:'none', display: 'block' }}
                      >
                        <div style={{
                          display:'flex', alignItems:'flex-start', gap:'11px',
                          padding:'11px 12px', borderRadius:'11px',
                          transition:'background 0.18s',
                          cursor:'pointer',
                        }}
                          onMouseEnter={e => ((e.currentTarget as HTMLDivElement).style.background = 'rgba(240,166,61,0.09)')}
                          onMouseLeave={e => ((e.currentTarget as HTMLDivElement).style.background = 'transparent')}
                        >
                          <span style={{
                            width:'32px', height:'32px', flexShrink:0, marginTop:'1px',
                            borderRadius:'9px', background: d.tagColor + '17',
                            display:'flex', alignItems:'center', justifyContent:'center',
                            fontSize:'15px', lineHeight:1,
                          }}>
                            {d.emoji}
                          </span>
                          <div style={{ minWidth: 0 }}>
                            <div style={{ display:'flex', alignItems:'center', gap:'8px', flexWrap:'wrap' }}>
                              <p style={{
                                fontFamily:"'Instrument Sans',sans-serif",
                                fontSize:'12.5px', fontWeight:700,
                                color:T.ink, letterSpacing:'0.03em',
                                lineHeight:1.25, margin:0,
                              }}>
                                {d.name}
                              </p>
                              <span style={{
                                fontFamily:"'Instrument Sans',sans-serif",
                                fontSize:'7px', fontWeight:800,
                                letterSpacing:'0.14em', textTransform:'uppercase',
                                color: d.tagColor, background: d.tagColor + '18',
                                padding:'2px 6px', borderRadius:'4px',
                              }}>
                                {d.tag}
                              </span>
                            </div>
                            <p style={{
                              fontFamily:"'Instrument Sans',sans-serif",
                              fontSize:'9px', color:T.inkFaint,
                              margin:'4px 0 0',
                              display:'flex', alignItems:'center', gap:'4px',
                            }}>
                              <MapPin size={8} style={{ flexShrink:0 }} />{d.loc}
                            </p>
                            <p style={{
                              fontFamily:"'Instrument Sans',sans-serif",
                              fontSize:'8.5px', color:T.inkFaint,
                              margin:'2px 0 0', opacity: 0.85,
                            }}>
                              {d.sub}
                            </p>
                          </div>
                        </div>
                      </Link>
                    ))}
                   
                  </div>
                </div>

                {/* Careers */}
                <Link
                  href="/career"
                  onClick={() => setDrawerOpen(false)}
                  className="gt-focusable"
                  style={{
                    display:'flex', alignItems:'center', justifyContent:'space-between',
                    fontFamily:"'Instrument Sans',sans-serif",
                    fontSize:'13.5px', fontWeight:700,
                    textTransform:'uppercase', letterSpacing:'0.12em',
                    color:T.ink, padding:'18px 0',
                    borderBottom:`1px solid ${T.line}`,
                    textDecoration:'none', transition:'color 0.2s',
                  }}
                >
                  <div style={{ display:'flex', alignItems:'center', gap:'10px' }}>
                    Careers
                    <span style={{
                      fontFamily:"'Instrument Sans',sans-serif",
                      fontSize:'7px', fontWeight:800,
                      letterSpacing:'0.18em', textTransform:'uppercase',
                      background:T.gold, color:'#1a1408',
                      padding:'3px 7px', borderRadius:'5px',
                    }}>Hiring</span>
                  </div>
                  <Briefcase size={14} style={{ color:T.gold, opacity:.7 }} />
                </Link>
              </div>

              {/* Drawer footer CTAs */}
              <div style={{
                padding:'20px 20px 30px',
                borderTop:`1px solid ${T.lineGold}`,
                flexShrink:0, display:'flex', flexDirection:'column', gap:'11px',
              }}>

                <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:'16px', flexWrap:'wrap', marginBottom:'2px' }}>
                  {[
                    { icon: <Shield   size={11} style={{ color:T.gold }} />, label:'KMVN Approved' },
                    { icon: <Star     size={11} fill={T.gold} style={{ color:T.gold }} />, label:'4.9★ Google' },
                    { icon: <Mountain size={11} style={{ color:T.gold }} />, label:'4,200+ Pilgrims' },
                  ].map(item => (
                    <div key={item.label} style={{ display:'flex', alignItems:'center', gap:'5px' }}>
                      {item.icon}
                      <span style={{
                        fontFamily:"'Instrument Sans',sans-serif",
                        fontSize:'8px', fontWeight:800,
                        letterSpacing:'0.13em', textTransform:'uppercase',
                        color:T.inkSoft,
                      }}>{item.label}</span>
                    </div>
                  ))}
                </div>

                <a
                  href="https://wa.me/917248285767?text=Namaste%20GoTrekTravels!%20I%20want%20to%20book%20Adi%20Kailash%20%26%20Om%20Parvat%20Yatra%202026."
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setDrawerOpen(false)}
                  className="gt-cta gt-focusable"
                  style={{
                    display:'flex', alignItems:'center',
                    justifyContent:'center', gap:'9px',
                    background:`linear-gradient(135deg,${T.gold},${T.goldDeep})`,
                    color:'#1a1408', padding:'16px',
                    borderRadius:'12px',
                    fontFamily:"'Instrument Sans',sans-serif",
                    fontSize:'11.5px', fontWeight:800,
                    letterSpacing:'0.18em', textTransform:'uppercase',
                    textDecoration:'none',
                    boxShadow:'0 8px 26px rgba(240,166,61,0.4)',
                  }}
                >
                  Book Adi Kailash Yatra 2026
                  <ArrowUpRight size={15} />
                </a>

                <a
                  href="tel:+917248285767"
                  className="gt-focusable"
                  style={{
                    display:'flex', alignItems:'center',
                    justifyContent:'center', gap:'8px',
                    border:`1px solid ${T.lineGold}`,
                    color:T.inkSoft, padding:'14px',
                    borderRadius:'12px', background:'transparent',
                    fontFamily:"'Instrument Sans',sans-serif",
                    fontSize:'12px', fontWeight:700,
                    letterSpacing:'0.05em',
                    textDecoration:'none',
                  }}
                >
                  <Phone size={14} style={{ color:T.gold, flexShrink:0 }} />
                  +91 72482 85767
                </a>

                <p style={{
                  fontFamily:"'Instrument Sans',sans-serif",
                  fontSize:'8px', textAlign:'center',
                  color:T.inkFaint, letterSpacing:'0.17em',
                  textTransform:'uppercase', lineHeight:1.6,
                  margin: 0,
                }}>
                  Pithoragarh, Uttarakhand · KMVN Approved · IMF Certified
                </p>
              </div>
            </div>
          </>
        )}
      </nav>
    </>
  );
}