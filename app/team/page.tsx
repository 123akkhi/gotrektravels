"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Compass, MapPinned } from "lucide-react";
import { Bebas_Neue, DM_Serif_Display, Outfit, Cormorant_Garamond } from "next/font/google";

// Self-hosted via next/font — no render-blocking <link>, no re-fetch per page.
const bebasNeue = Bebas_Neue({ subsets: ["latin"], weight: "400", variable: "--font-display" });
const dmSerif = DM_Serif_Display({ subsets: ["latin"], weight: "400", variable: "--font-serif" });
const outfit = Outfit({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], variable: "--font-body" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], variable: "--font-script" });

interface TeamMember {
  id: number;
  name: string;
  role: string;
  image: string;
  description: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 1,
    name: "Deepak Singh Mehta",
    role: "Expedition Lead",
    image: "/team/team2.webp",
    description:
      "Manages high-altitude border permits, local safety checkpoints, and on-ground logistics across the Dharchula frontier.",
  },
  {
    id: 2,
    name: "Pawan Singh Bisht",
    role: "Senior Navigator",
    image: "/team/team1.webp",
    description:
      "Specializes in wilderness safety and tracking pacing across the sacred Vyas Valley circuits.",
  },
  {
    id: 3,
    name: "Vinay Gururani",
    role: "Cultural Specialist",
    image: "/team/team3.webp",
    description:
      "Opens doors to authentic village homestays and manages high-altitude acclimatization walks.",
  },
  {
    id: 4,
    name: "Akshay Kumar",
    role: "Emergency Care Captain",
    image: "/team/team4.webp",
    description:
      "Handles high-altitude oxygen management and tactical safety posts at Jolingkong Base Camp.",
  },
  {
    id: 5,
    name: "Ankita",
    role: "Logistics Coordinator",
    image: "/team/team5.webp",
    description:
      "Commands our local team of mountain 4x4 SUVs across challenging terrain paths.",
  },
  {
    id: 6,
    name: "Neelam",
    role: "Permits & Documentation",
    image: "/team/team6.webp",
    description:
      "Coordinates back-end Inner Line permits and group document clearances from Pithoragarh HQ.",
  },
  {
    id: 7,
    name: "Priyanka",
    role: "Community Stay Manager",
    image: "/team/team7.webp",
    description:
      "Aligns local food safety, mountain kitchen provisions, and organic Kumaoni menu prep.",
  },
  {
    id: 8,
    name: "Ayush Chand",
    role: "Media & Documentation",
    image: "/team/team8.webp",
    description:
      "Documents high-altitude route visibility and captures live visual updates from the trails.",
  },
  {
    id: 9,
    name: "Mukesh Samant",
    role: "Base Camp Supervisor",
    image: "/team/team9.webp",
    description:
      "Handles equipment checks, emergency communication relays, and high-altitude gear distribution.",
  },
  {
    id: 10,
    name: "Mahima",
    role: "Route Scout",
    image: "/team/team10.webp",
    description:
      "Clears early morning trail visibility parameters and monitors real-time weather on the passes.",
  },
];

const TOTAL = TEAM_MEMBERS.length;
const AUTOPLAY_MS = 3200;
const TRANSITION_MS = 600;

const FONTS = {
  display: "var(--font-display)",
  serif: "var(--font-serif)",
  body: "var(--font-body)",
  script: "var(--font-script)",
};

// ─────────────────────────────────────────────────────────────
// Responsive cards-per-view — fractional so the next card peeks
// in at the edge.
// ─────────────────────────────────────────────────────────────
function useCardsPerView() {
  const [cpv, setCpv] = useState(1.12);
  useEffect(() => {
    const calc = () => {
      const w = window.innerWidth;
      if (w >= 1280) setCpv(4.15);
      else if (w >= 1024) setCpv(3.2);
      else if (w >= 640) setCpv(2.25);
      else setCpv(1.12);
    };
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, []);
  return cpv;
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return reduced;
}

export default function TeamCarousel() {
  const cardsPerView = useCardsPerView();
  const reducedMotion = usePrefersReducedMotion();
  const step = 100 / cardsPerView;
  const cloneCount = Math.ceil(cardsPerView) + 1;
  const slides = [...TEAM_MEMBERS, ...TEAM_MEMBERS.slice(0, cloneCount)];

  const [index, setIndex] = useState(0);
  const [withTransition, setWithTransition] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [dragOffsetPct, setDragOffsetPct] = useState(0);
  const [liveMessage, setLiveMessage] = useState("");

  const trackRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ startX: 0, dragging: false, deltaPct: 0 });

  // Autoplay
  useEffect(() => {
    if (isPaused || reducedMotion) return;
    const t = setInterval(() => setIndex((i) => i + 1), AUTOPLAY_MS);
    return () => clearInterval(t);
  }, [isPaused, reducedMotion]);

  // Seamless loop
  useEffect(() => {
    if (index >= TOTAL) {
      const t = setTimeout(() => {
        setWithTransition(false);
        setIndex(0);
      }, TRANSITION_MS);
      return () => clearTimeout(t);
    }
    if (!withTransition) {
      const raf = requestAnimationFrame(() => setWithTransition(true));
      return () => cancelAnimationFrame(raf);
    }
  }, [index, withTransition]);

  useEffect(() => {
    const active = index % TOTAL;
    setLiveMessage(`${TEAM_MEMBERS[active].name}, ${TEAM_MEMBERS[active].role}, member ${active + 1} of ${TOTAL}`);
  }, [index]);

  const goPrev = useCallback(() => {
    setWithTransition(true);
    setIndex((i) => (i <= 0 ? TOTAL - 1 : i - 1));
  }, []);
  const goNext = useCallback(() => {
    setWithTransition(true);
    setIndex((i) => i + 1);
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    drag.current = { startX: e.clientX, dragging: true, deltaPct: 0 };
    setIsPaused(true);
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!drag.current.dragging || !trackRef.current) return;
    const width = trackRef.current.offsetWidth;
    const deltaPct = ((e.clientX - drag.current.startX) / width) * 100;
    drag.current.deltaPct = deltaPct;
    setDragOffsetPct(deltaPct);
  };
  const endDrag = () => {
    if (!drag.current.dragging) return;
    const deltaPct = drag.current.deltaPct;
    drag.current.dragging = false;
    setDragOffsetPct(0);
    setWithTransition(true);
    if (deltaPct < -7) goNext();
    else if (deltaPct > 7) goPrev();
    setTimeout(() => setIsPaused(false), 1500);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") goPrev();
    if (e.key === "ArrowRight") goNext();
  };

  const currentPct = -(index * step) + dragOffsetPct;
  const activeDot = index % TOTAL;

  return (
    <main
      className={`${bebasNeue.variable} ${dmSerif.variable} ${outfit.variable} ${cormorant.variable} relative min-h-screen py-20 md:py-28 overflow-hidden`}
      style={{ backgroundColor: "#0a120a" }}
    >
      <div className="max-w-7xl mx-auto relative z-10 px-5 md:px-8">
        {/* ==========================================
            HEADER
        ========================================== */}
        <div className="text-center max-w-2xl mx-auto mb-14 md:mb-16">
          <span
            className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.28em] mb-4"
            style={{ color: "#d99a2b", fontFamily: FONTS.body }}
          >
            <Compass size={13} strokeWidth={2} />
            On-Ground Since Pithoragarh
          </span>
          <h1
            className="text-4xl md:text-6xl uppercase tracking-tight mb-4"
            style={{ color: "#F4EFE3", fontFamily: FONTS.display, letterSpacing: "0.01em" }}
          >
            The Crew Behind Every Yatra
          </h1>
          <p
            className="text-sm md:text-base leading-relaxed"
            style={{ color: "#93a191", fontFamily: FONTS.script, fontStyle: "italic" }}
          >
            Ten people, one valley. Every route layout, safety camp, and permit approval
            handled in-house, out of Pithoragarh.
          </p>
        </div>

        {/* ==========================================
            SLIDING TEAM CAROUSEL
        ========================================== */}
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
        >
          <div className="overflow-hidden -mx-3 md:-mx-4">
            <div
              ref={trackRef}
              role="listbox"
              aria-roledescription="carousel"
              aria-label="GoTrek Travels team members"
              tabIndex={0}
              onKeyDown={onKeyDown}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={endDrag}
              onPointerLeave={endDrag}
              className="flex select-none cursor-grab active:cursor-grabbing outline-none focus-visible:ring-2 focus-visible:ring-offset-4 rounded-2xl"
              style={{
                transform: `translateX(${currentPct}%)`,
                transition:
                  withTransition && !reducedMotion
                    ? `transform ${TRANSITION_MS}ms cubic-bezier(0.16,1,0.3,1)`
                    : "none",
                touchAction: "pan-y",
                // @ts-ignore custom ring color
                "--tw-ring-color": "#d99a2b",
                "--tw-ring-offset-color": "#0a120a",
              }}
            >
              {slides.map((member, i) => (
                <div
                  key={`${member.id}-${i}`}
                  style={{ flex: `0 0 ${100 / cardsPerView}%` }}
                  className="px-3 md:px-4"
                >
                  <TeamCard member={member} position={i % TOTAL} active={i % TOTAL === activeDot} />
                </div>
              ))}
            </div>
          </div>

          {/* Live region for screen readers */}
          <div className="sr-only" aria-live="polite">
            {liveMessage}
          </div>

          {/* Arrows — desktop */}
          <button
            onClick={goPrev}
            aria-label="Previous team member"
            className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-11 h-11 rounded-full items-center justify-center border z-20"
            style={{
              backgroundColor: "rgba(15,26,17,0.9)",
              borderColor: "rgba(217,154,43,0.2)",
              color: "#d99a2b",
            }}
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={goNext}
            aria-label="Next team member"
            className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-11 h-11 rounded-full items-center justify-center border z-20"
            style={{
              backgroundColor: "rgba(15,26,17,0.9)",
              borderColor: "rgba(217,154,43,0.2)",
              color: "#d99a2b",
            }}
          >
            <ChevronRight size={18} />
          </button>

          {/* Compact arrows — mobile, sit beside the dots */}
          <div className="flex md:hidden items-center justify-center gap-6 mt-6">
            <button
              onClick={goPrev}
              aria-label="Previous team member"
              className="w-9 h-9 rounded-full flex items-center justify-center border"
              style={{
                backgroundColor: "rgba(15,26,17,0.9)",
                borderColor: "rgba(217,154,43,0.25)",
                color: "#d99a2b",
              }}
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={goNext}
              aria-label="Next team member"
              className="w-9 h-9 rounded-full flex items-center justify-center border"
              style={{
                backgroundColor: "rgba(15,26,17,0.9)",
                borderColor: "rgba(217,154,43,0.25)",
                color: "#d99a2b",
              }}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Progress dots */}
        <div className="hidden md:flex items-center justify-center gap-1 mt-10">
          {TEAM_MEMBERS.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setWithTransition(true);
                setIndex(i);
              }}
              aria-label={`Go to ${TEAM_MEMBERS[i].name}`}
              aria-selected={i === activeDot}
              className="p-2.5 -m-0.5 flex items-center justify-center"
            >
              <span
                className="block h-1.5 rounded-full transition-all duration-300"
                style={{
                  width: i === activeDot ? "28px" : "6px",
                  backgroundColor: i === activeDot ? "#d99a2b" : "rgba(244,239,227,0.15)",
                }}
              />
            </button>
          ))}
        </div>

        <p
          className="text-center text-[10px] uppercase tracking-[0.25em] mt-5"
          style={{ color: "#5b6459", fontFamily: FONTS.body }}
        >
          <span className="md:hidden">Swipe to meet the full crew</span>
          <span className="hidden md:inline">Drag, swipe, or use the arrows to meet the full crew</span>
        </p>
      </div>
    </main>
  );
}

// ─────────────────────────────────────────────────────────────
// TEAM CARD
// ─────────────────────────────────────────────────────────────
function TeamCard({
  member,
  position,
  active,
}: {
  member: TeamMember;
  position: number;
  active: boolean;
}) {
  return (
    <div
      role="option"
      aria-selected={active}
      className="group relative h-full rounded-2xl overflow-hidden border transition-transform duration-300 hover:-translate-y-1"
      style={{
        borderColor: "rgba(244,239,227,0.08)",
        backgroundColor: "rgba(15,26,17,0.5)",
      }}
    >
      <div className="relative aspect-[4/5] overflow-hidden" style={{ backgroundColor: "#0f1a10" }}>
        <img
          src={member.image}
          alt={member.name}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover opacity-90 md:group-hover:opacity-100 transition-opacity duration-300"
        />

        {/* Legibility gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, #0a120a 0%, rgba(10,18,10,0.35) 45%, transparent 75%)",
          }}
        />

        {/* Field-roster numbering */}
        <span
          className="absolute top-4 left-4 text-[10px] font-semibold tracking-[0.2em]"
          style={{ color: "rgba(217,154,43,0.85)", fontFamily: FONTS.body }}
        >
          {String(position + 1).padStart(2, "0")}
          <span style={{ color: "rgba(244,239,227,0.3)" }}> / {String(TOTAL).padStart(2, "0")}</span>
        </span>

        {/* Route marker icon */}
        <span
          className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          style={{ color: "#d99a2b" }}
        >
          <MapPinned size={14} strokeWidth={2} />
        </span>

        {/* Name, role, reveal-on-hover description */}
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <h3
            className="text-xl mb-0.5"
            style={{ color: "#F4EFE3", fontFamily: FONTS.serif }}
          >
            {member.name}
          </h3>
          <p
            className="text-[10px] uppercase tracking-[0.18em] font-medium mb-2"
            style={{ color: "#d99a2b", fontFamily: FONTS.body }}
          >
            {member.role}
          </p>
          <div className="overflow-hidden max-h-24 md:max-h-0 md:group-hover:max-h-24 transition-[max-height] duration-300 ease-out">
            <p
              className="text-[12px] leading-relaxed opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-200"
              style={{ color: "#c8cfc4", fontFamily: FONTS.body }}
            >
              {member.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}