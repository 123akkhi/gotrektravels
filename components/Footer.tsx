"use client";
import React, { useEffect, useRef, useState, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  CheckCircle2, ExternalLink, Play, Pause, Instagram, ArrowRight,
  Volume2, VolumeX, ChevronLeft, ChevronRight,
} from 'lucide-react';

/* ============================================================================
   PERFORMANCE CHANGES FROM THE PREVIOUS VERSION
   ----------------------------------------------------------------------------
   1. Removed the requestAnimationFrame progress-ring loop entirely. It was
      running a rAF tick indefinitely while any image slide was showing,
      writing to the DOM every frame. Replaced with a single setTimeout per
      slide and a plain dot/bar indicator driven by activeIdx state — updates
      once per slide change instead of ~60x/second.
   2. Removed the scroll-reveal system (.footer-reveal IntersectionObserver +
      opacity/transform CSS transition on every section). Content renders
      directly — no observer wiring, no scroll-triggered paint.
   3. Removed the circle-wipe-in clip-path animation that played on every
      slide change — clip-path animations are a layout/paint cost for a
      purely decorative transition.
   4. Kept backdrop-blur removed (was already dropped last pass) and hover
      states reduced to 1-2 properties instead of stacked
      bg/border/color/translate/scale/shadow.
   5. Everything else — video autoplay, swipe, keyboard nav, mute toggle,
      horizontal scroller — is unchanged.
============================================================================ */

type Accreditation = {
  name: string;
  logo: string;
  code: string;
  status: string;
  href?: string;
  external?: boolean;
};

const ACCREDITATIONS: Accreditation[] = [
  { name: 'Uttarakhand Tourism', logo: '/gallery/uttarakhand.jpg', code: 'UTTR/PITHORAGARH/04-2026/450066', status: 'Recognized' },
  { name: 'MSME India', logo: '/gallery/msme.webp', code: 'UDYAM-UK-09-0011014', status: 'Govt. Regd' },
  { name: 'Nidhi Portal', logo: '/gallery/nidhi.webp', code: 'EUK000366', status: 'Verified' },
  { name: 'Tripadvisor', logo: '/gallery/trip-advisor.webp', code: "Traveller's Choice", status: 'View Profile', href: 'https://www.tripadvisor.in/Attraction_Review-g1209426-d34516540-Reviews-Gotrek_Travels-Pithoragarh_Pithoragarh_District_Uttarakhand.html', external: true },
  { name: 'GST Verified', logo: '/gallery/gst-verified.webp', code: '05CEQPB8319P1ZX', status: 'Active' },
];

type Highlight = {
  type: 'reel' | 'image';
  thumbnail: string;
  label: string;
  stats: string;
  href?: string;
  videoUrl?: string;
};

const JOURNEY_HIGHLIGHTS: Highlight[] = [
  { type: 'reel', thumbnail: '/gallery/kailash-mansarovar.webp', label: 'Adi Kailash Journey', stats: 'Watch Reel', videoUrl: '/gallery/reel1.mp4' },
  { type: 'reel', thumbnail: '/gallery/kailash-mansarovar.webp', label: 'Highlighting Journey', stats: 'Watch Reel', videoUrl: '/gallery/reel2.mp4' },
  { type: 'reel', thumbnail: '/gallery/adi-kailash-route.webp', label: 'captured Journey', stats: 'Watch Reel', videoUrl: '/gallery/reel4.mp4' },
  { type: 'reel', thumbnail: '/gallery/adi-kailash-journey.webp', label: 'memorable Journey', stats: 'Watch Reel', videoUrl: '/gallery/reel5.mp4' },
  { type: 'image', thumbnail: '/gallery/adi-kailash2.webp', label: 'Pithoragarh Departure', stats: 'View Post', href: 'https://www.instagram.com/gotrek.travels/' },
  { type: 'image', thumbnail: '/gallery/adi-kailash7.webp', label: 'journey to Adi Kailash', stats: 'View Post', href: 'https://www.instagram.com/gotrek.travels/' },
];

type GroupMemory = { src: string; label: string };

const GROUP_MEMORIES: GroupMemory[] = [
  { src: '/group photos/group-memory-01.webp', label: 'Group Memory 01' },
  { src: '/group photos/group-memory-02.webp', label: 'Group Memory 02' },
  { src: '/group photos/group-memory-03.webp', label: 'Group Memory 03' },
  { src: '/group photos/group-memory-04.webp', label: 'Group Memory 04' },
  { src: '/group photos/group-memory-05.webp', label: 'Group Memory 05' },
  { src: '/group photos/group-memory-06.webp', label: 'Group Memory 06' },
  { src: '/group photos/group-memory-07.webp', label: 'Group Memory 07' },
  { src: '/group photos/group-memory-08.webp', label: 'Group Memory 08' },
  { src: '/group photos/group-memory-09.webp', label: 'Group Memory 09' },
  { src: '/group photos/group-memory-10.webp', label: 'Group Memory 10' },
  { src: '/group photos/group-memory-11.webp', label: 'Group Memory 11' },
  { src: '/group photos/group-memory-12.webp', label: 'Group Memory 12' },
  { src: '/group photos/group-memory-13.webp', label: 'Group Memory 13' },
];

const IMAGE_SLIDE_DURATION_MS = 5000;

function Footer() {
  const currentYear = new Date().getFullYear();

  const [activeIdx, setActiveIdx] = useState(0);
  const [soundOn, setSoundOn] = useState(false);
  const [stageVisible, setStageVisible] = useState(false);
  // Videos never autoplay — this starts false whenever a video slide is
  // active, and only flips true from a user tapping the play button.
  const [isPlaying, setIsPlaying] = useState(!JOURNEY_HIGHLIGHTS[0].videoUrl);

  const videoRef = useRef<HTMLVideoElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const memoriesScrollRef = useRef<HTMLDivElement>(null);

  // Only decode/play video while the stage is actually on screen — video
  // decoding competes with the scroll compositor, so a video that keeps
  // playing while scrolled out of view is a common cause of scroll jank.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setStageVisible(entry.isIntersecting),
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    // Playback only ever happens because isPlaying was set true by a
    // user tapping play — never automatically.
    if (stageVisible && isPlaying) {
      vid.muted = !soundOn;
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [stageVisible, isPlaying, soundOn]);

  const scrollMemories = (dir: 'prev' | 'next') => {
    const el = memoriesScrollRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('[data-memory-card]');
    const step = card ? card.offsetWidth + 20 : 260;
    el.scrollBy({ left: dir === 'next' ? step : -step, behavior: 'smooth' });
  };

  const activeItem = JOURNEY_HIGHLIGHTS[activeIdx];
  const total = JOURNEY_HIGHLIGHTS.length;

  const goTo = useCallback((idx: number) => {
    const next = ((idx % total) + total) % total;
    const nextItem = JOURNEY_HIGHLIGHTS[next];
    setActiveIdx(next);
    // Image slides keep auto-advancing; video slides land paused on
    // their poster frame and wait for a tap.
    setIsPlaying(!nextItem.videoUrl);
  }, [total]);

  const goNext = useCallback(() => goTo(activeIdx + 1), [activeIdx, goTo]);
  const goPrev = useCallback(() => goTo(activeIdx - 1), [activeIdx, goTo]);

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsPlaying((p) => !p);
  };

  // Reset video position on an actual slide change only — resuming from
  // pause or scrolling back into view is handled by the effect above
  // without touching currentTime.
  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (activeItem.videoUrl) {
      const vid = videoRef.current;
      if (vid) vid.currentTime = 0;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIdx]);

  // Image slideshow timer — separate from video handling so toggling
  // play/pause mid-slide doesn't reset video position, but does
  // correctly re-schedule (or cancel) the image auto-advance.
  useEffect(() => {
    if (activeItem.videoUrl) return;
    if (timerRef.current) clearTimeout(timerRef.current);
    if (isPlaying && stageVisible) {
      timerRef.current = setTimeout(goNext, IMAGE_SLIDE_DURATION_MS);
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIdx, isPlaying, stageVisible]);

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const vid = videoRef.current;
    if (!vid) return;
    const nextMuted = !vid.muted;
    vid.muted = nextMuted;
    setSoundOn(!nextMuted);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) goNext();
    else goPrev();
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goNext, goPrev]);

  return (
    <>
      <style dangerouslySetInnerHTML={{
        __html: `
        .memories-scroll {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .memories-scroll::-webkit-scrollbar { display: none; }
      ` }} />

      {/* ============================================================
          1. JOURNEY HIGHLIGHTS
          ============================================================ */}
      <section className="relative bg-slate-950 pt-20 pb-14 border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-amber-500 text-xs font-semibold uppercase tracking-widest block mb-1">
              #GoTrekExpeditions
            </span>
            <h3 className="text-white text-2xl md:text-3xl font-bold">
              Highlights From Our Journeys
            </h3>
          </div>
          <Link
            href="https://www.instagram.com/gotrek.travels/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/60 hover:text-amber-500 text-xs font-semibold uppercase tracking-widest flex items-center gap-2 transition-colors self-start md:self-auto"
          >
            <Instagram className="w-4 h-4" /> Follow Live Updates
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        {/* Avatar row — plain dot indicator instead of an SVG progress ring */}
        <div className="max-w-6xl mx-auto px-6 mb-8 flex items-center justify-center gap-4 md:gap-6">
          {JOURNEY_HIGHLIGHTS.map((item, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={item.label}
                onClick={() => goTo(idx)}
                aria-label={`Jump to ${item.label}`}
                className="relative w-12 h-12 md:w-14 md:h-14 flex items-center justify-center"
              >
                <div
                  className={`relative w-full h-full rounded-full overflow-hidden border-2 ${
                    isActive ? "opacity-100 border-amber-500" : "opacity-60 border-slate-950"
                  }`}
                >
                  <Image src={item.thumbnail} alt={item.label} fill className="object-cover" sizes="56px" loading={idx === 0 ? undefined : "lazy"} />
                  {item.videoUrl && (
                    <div className="absolute inset-0 bg-slate-950/30 flex items-center justify-center">
                      <Play className="w-3 h-3 text-white fill-white" />
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Center stage */}
        <div className="relative max-w-sm mx-auto px-6">
          <div className="relative" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
            <button
              onClick={goPrev}
              aria-label="Previous reel"
              className="absolute -left-2 md:-left-12 top-1/2 -translate-y-1/2 z-30 w-8 h-8 rounded-full bg-white/5 border border-white/10 text-white/60 flex items-center justify-center hover:text-amber-500 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={goNext}
              aria-label="Next reel"
              className="absolute -right-2 md:-right-12 top-1/2 -translate-y-1/2 z-30 w-8 h-8 rounded-full bg-white/5 border border-white/10 text-white/60 flex items-center justify-center hover:text-amber-500 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <div ref={stageRef} className="relative w-full aspect-[9/14] rounded-3xl overflow-hidden border border-white/10 bg-slate-900">
              {activeItem.videoUrl ? (
                stageVisible ? (
                  <video
                    ref={videoRef}
                    key={activeItem.videoUrl}
                    poster={activeItem.thumbnail}
                    playsInline
                    preload="none"
                    onEnded={goNext}
                    className="absolute inset-0 w-full h-full object-cover"
                  >
                    <source src={activeItem.videoUrl} type="video/mp4" />
                  </video>
                ) : (
                  // Not mounted until the stage scrolls into view — the
                  // video file (and even its poster fetch) is skipped
                  // entirely until then, just the thumbnail shows.
                  <Image
                    src={activeItem.thumbnail}
                    alt={activeItem.label}
                    fill
                    loading="lazy"
                    className="object-cover"
                    sizes="384px"
                  />
                )
              ) : (
                <Image
                  src={activeItem.thumbnail}
                  alt={activeItem.label}
                  fill
                  loading="lazy"
                  className="object-cover"
                  sizes="384px"
                />
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-slate-950/30 pointer-events-none" />

              <button
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause" : "Play"}
                className="absolute top-4 left-4 z-30 w-9 h-9 rounded-full bg-slate-950/85 border border-white/10 text-white flex items-center justify-center hover:bg-amber-500 hover:text-slate-950 transition-colors"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
              </button>

              {activeItem.videoUrl && !isPlaying && (
                <button
                  onClick={togglePlay}
                  aria-label="Play video"
                  className="absolute inset-0 z-20 flex items-center justify-center bg-slate-950/30"
                >
                  <span className="w-14 h-14 rounded-full bg-white/95 flex items-center justify-center">
                    <Play className="w-5 h-5 text-slate-950 fill-current ml-0.5" />
                  </span>
                </button>
              )}

              {activeItem.videoUrl && (
                <button
                  onClick={toggleMute}
                  aria-label={soundOn ? "Mute" : "Unmute"}
                  className="absolute top-4 right-4 z-30 w-9 h-9 rounded-full bg-slate-950/85 border border-white/10 text-white flex items-center justify-center hover:bg-amber-500 hover:text-slate-950 transition-colors"
                >
                  {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                </button>
              )}

              {!activeItem.videoUrl && activeItem.href && (
                <a
                  href={activeItem.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  aria-label="View on Instagram"
                  className="absolute top-4 right-4 z-30 w-9 h-9 rounded-full bg-slate-950/85 border border-white/10 text-white flex items-center justify-center hover:bg-amber-500 hover:text-slate-950 transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              )}

              <div className="absolute bottom-5 left-5 right-16 z-20 space-y-1">
                <p className="text-amber-400 text-[10px] uppercase tracking-widest">{activeItem.stats}</p>
                <h4 className="text-white text-sm font-bold leading-tight">{activeItem.label}</h4>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-1.5 mt-4">
            {JOURNEY_HIGHLIGHTS.map((_, idx) => (
              <span
                key={idx}
                className={`h-1.5 rounded-full ${idx === activeIdx ? "w-6 bg-amber-500" : "w-1.5 bg-white/20"}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          1B. GROUP TOUR MEMORIES
          ============================================================ */}
      <section className="relative bg-slate-950 pt-14 pb-16 border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 text-center mb-8">
          <span className="inline-block text-amber-400 text-[10px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full border border-amber-500/25 bg-amber-500/10 mb-4">
            Journey Memories
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-white">
            Our Previous <span className="text-amber-400">Group Tour Pictures</span>
          </h2>
          <p className="mt-3 text-sm text-slate-400 max-w-xl mx-auto">
            Memorable moments from real GoTrek group departures across mountains and spiritual destinations.
          </p>
        </div>

        <div className="relative max-w-7xl mx-auto">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-16 z-10" style={{ background: "linear-gradient(to right, #020617, transparent)" }} />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-16 z-10" style={{ background: "linear-gradient(to left, #020617, transparent)" }} />

          <div ref={memoriesScrollRef} className="memories-scroll flex gap-4 overflow-x-auto snap-x snap-mandatory px-6 sm:px-10">
            {GROUP_MEMORIES.map((memory, i) => (
              <div
                key={memory.label}
                data-memory-card
                className="relative shrink-0 w-[200px] sm:w-[240px] aspect-[3/4] rounded-xl overflow-hidden border border-white/10 bg-slate-900 snap-start"
              >
                <Image
                  src={memory.src}
                  alt={`${memory.label} — GoTrek Travels group departure`}
                  fill
                  sizes="(max-width: 640px) 200px, 240px"
                  className="object-cover"
                  loading={i === 0 ? undefined : "lazy"}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-[10px] font-semibold uppercase tracking-wide text-white px-2.5 py-1 rounded-full bg-slate-950/85">
                  {memory.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-center gap-3 mt-6">
          <button onClick={() => scrollMemories('prev')} aria-label="Scroll group photos left" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 text-white/60 flex items-center justify-center hover:text-amber-500 transition-colors">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button onClick={() => scrollMemories('next')} aria-label="Scroll group photos right" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 text-white/60 flex items-center justify-center hover:text-amber-500 transition-colors">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* ============================================================
          2. ACCREDITATIONS & PARTNERS
          ============================================================ */}
      <section className="relative bg-slate-50 py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold">
              <span className="text-slate-800">Our </span>
              <span className="text-amber-600">Recognitions &amp; Partners</span>
            </h2>
            <p className="mt-3 text-sm text-slate-500">
              Recognized by trusted institutions and partnered with leading travel platforms
              to deliver safe, reliable pilgrimage journeys.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {ACCREDITATIONS.map((item) => {
              const CardInner = (
                <div
                  className="h-full bg-white border border-slate-100 rounded-xl px-4 py-6 flex flex-col items-center text-center gap-2.5"
                >
                  <div className="relative h-9 w-full flex items-center justify-center">
                    <Image src={item.logo} alt={`${item.name} — GoTrek Travels accreditation`} fill className="object-contain" sizes="110px" loading="lazy" />
                  </div>
                  <h3 className="text-sm font-semibold text-slate-800">{item.name}</h3>
                  <span className="text-xs font-mono text-amber-700 bg-amber-50 rounded-full px-2.5 py-1">
                    {item.code}
                  </span>
                  <span className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    {item.external ? <ExternalLink className="w-3 h-3 text-amber-500" /> : <CheckCircle2 className="w-3 h-3 text-emerald-500" />}
                    {item.status}
                  </span>
                </div>
              );

              return item.href ? (
                <Link key={item.name} href={item.href} target={item.external ? '_blank' : undefined} rel={item.external ? 'noopener noreferrer' : undefined} aria-label={`${item.name} profile`}>
                  {CardInner}
                </Link>
              ) : (
                <div key={item.name}>{CardInner}</div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          3. MAIN FOOTER
          ============================================================ */}
      <footer className="bg-slate-950 text-white pb-8 border-t border-slate-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "TravelAgency",
              name: "GoTrek Travels",
              url: "https://gotrektravels.com",
              telephone: "+917248285767",
              email: "mail@gotrektravels.com",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Roadways Workshop Road, Opp. Joshi Bhawan, Chandrabhaga",
                addressLocality: "Pithoragarh",
                postalCode: "262501",
                addressRegion: "Uttarakhand",
                addressCountry: "IN",
              },
              sameAs: [
                "https://www.instagram.com/gotrek.travels/",
                "https://www.facebook.com/people/GoTrekTravels/61579709714457/",
              ],
            }),
          }} />

        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pt-10">
          <div className="flex flex-col items-start">
            <Link href="/" className="flex items-center gap-3">
              <div className="relative h-11 w-11">
                <Image src="/gallery/logo.png" alt="GoTrek Travels Logo" fill className="object-contain" />
              </div>
              <div className="flex flex-col leading-none border-l-2 border-amber-500/30 pl-3">
                <span className="text-lg font-black tracking-tight text-amber-500 uppercase">GOTREK</span>
                <span className="text-[7.5px] font-bold tracking-[0.5em] text-amber-500 uppercase mt-1">TRAVELS</span>
              </div>
            </Link>
            <p className="mt-5 text-slate-400 text-sm leading-relaxed max-w-xs">
              The native heartbeat of Kumaon expeditions. We bridge the gap between human spirit and the high-altitude silence of the Himalayas.
            </p>
          </div>

          <div className="sm:pl-4">
            <h4 className="font-semibold text-[10px] uppercase tracking-widest mb-5 text-amber-500/80">Destinations</h4>
            <ul className="space-y-2.5 text-slate-400 text-xs uppercase tracking-wide font-medium">
              <li><Link href="/expeditions/adi-kailash" className="hover:text-amber-500 transition-colors">Adi Kailash</Link></li>
              <li><Link href="/expeditions/om-parvat" className="hover:text-amber-500 transition-colors">Om Parvat</Link></li>
              <li><Link href="/expeditions/kailash-mansarovar" className="hover:text-amber-500 transition-colors">Mansarovar</Link></li>
              <li><Link href="/expeditions/darma-valley" className="hover:text-amber-500 transition-colors">Darma Valley</Link></li>
            </ul>
          </div>

          <div className="sm:pl-4">
            <h4 className="font-semibold text-[10px] uppercase tracking-widest mb-5 text-amber-500/80">Navigation</h4>
            <ul className="space-y-2.5 text-slate-400 text-xs uppercase tracking-wide font-medium">
              <li><Link href="/about" className="hover:text-white transition-colors">Our Story</Link></li>
              <li><Link href='/gallery' className="hover:text-white transition-colors">Journal/Blog</Link></li>
              <li><Link href="/booking" className="hover:text-white transition-colors">Contact Hub</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms And Conditions</Link></li>
            </ul>
          </div>

          <div className="bg-white/5 p-5 rounded-2xl border border-white/5">
            <h4 className="font-semibold text-[10px] uppercase tracking-widest mb-4 text-amber-500">Basecamp Office</h4>
            <ul className="space-y-3.5 text-slate-300 text-xs">
              <li className="flex items-start gap-3">
                <span className="text-amber-500">📍</span>
                <span className="leading-relaxed">Roadways Workshop Road, Opp. Joshi Bhawan, Chandrabhaga, Pithoragarh, Uttarakhand 262501</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-amber-500">📞</span>
                <a href="tel:+917248285767" className="hover:text-amber-500 transition-colors">+91 72482 85767</a>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-amber-500">✉️</span>
                <a href="mailto:mail@gotrektravels.com" className="hover:text-amber-500 transition-colors">mail@gotrektravels.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-6 mt-12 pt-6 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start gap-1">
            <p className="text-slate-600 text-[10px] font-semibold uppercase tracking-widest">
              © {currentYear} GOTREK TRAVELS — PITHORAGARH
            </p>
            <p className="text-[9px] text-slate-700 font-medium uppercase tracking-wide italic">Sacred Trails. Native Guides.</p>
          </div>

          <div className="flex gap-3 items-center">
            <Link href="https://www.instagram.com/gotrek.travels/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-10 h-10 flex items-center justify-center bg-white/5 border border-white/5 rounded-xl text-slate-500 transition-colors hover:bg-amber-500/10 hover:text-amber-500">
              <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 fill-current">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </Link>
            <Link href="https://www.facebook.com/people/GoTrekTravels/61579709714457/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-10 h-10 flex items-center justify-center bg-white/5 border border-white/5 rounded-xl text-slate-500 transition-colors hover:bg-amber-500/10 hover:text-amber-500">
              <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 fill-current">
                <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
              </svg>
            </Link>
            <Link href="https://www.youtube.com/@gotrektravels" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="w-10 h-10 flex items-center justify-center bg-white/5 border border-white/5 rounded-xl text-slate-500 transition-colors hover:bg-amber-500/10 hover:text-amber-500">
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;