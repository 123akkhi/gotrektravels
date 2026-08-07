"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Compass, ChevronRight, PhoneCall, Star, Users, Car, Check,
  ChevronDown, MessageSquare, Gem, Sparkles, Info, HelpCircle,
  XCircle, BedDouble, Home, X, ZoomIn, ChevronLeft,
} from "lucide-react";

// ─────────────────────────────────────────────────────────────
// BRAND TOKENS
// ─────────────────────────────────────────────────────────────
const FOREST = "#0a120a";
const FOREST_CARD = "#101a12";
const FOREST_BORDER = "rgba(244,239,227,0.08)";
const FOREST_BORDER_SOFT = "rgba(244,239,227,0.05)";
const GOLD = "#d99a2b";
const GOLD_SOFT = "#C49A4A";
const GOLD_DARK = "#a8791f";
const IVORY = "#F4EFE3";
const IVORY_WARM = "#F1ECDF";
const IVORY_CARD = "#FDFBF5";
const SAGE = "#93a191";
const SAGE_DIM = "#5b6459";
const SAGE_FAINT = "#7a8378";

// ─────────────────────────────────────────────────────────────
// AMBIENT BACKGROUND — topo contour texture + gold glow, reused
// across dark sections for a cohesive, non-flat background.
// ─────────────────────────────────────────────────────────────
function AmbientBackground({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const stroke = variant === "dark" ? GOLD : GOLD_SOFT;
  const opacity = variant === "dark" ? 0.045 : 0.05;
  return (
    <>
      <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ opacity }} aria-hidden="true">
        <defs>
          <pattern id={`topo-${variant}-${Math.random().toString(36).slice(2, 7)}`} width="220" height="220" patternUnits="userSpaceOnUse">
            <path d="M0 110 Q 55 40 110 110 T 220 110" fill="none" stroke={stroke} strokeWidth="1" />
            <path d="M-20 60 Q 55 130 130 60 T 260 60" fill="none" stroke={stroke} strokeWidth="1" />
            <path d="M-20 170 Q 55 240 130 170 T 260 170" fill="none" stroke={stroke} strokeWidth="1" />
          </pattern>
        </defs>
      </svg>
    </>
  );
}

// ─────────────────────────────────────────────────────────────
// ANIMATION HOOK — slide-in on viewport entry
// ─────────────────────────────────────────────────────────────
function useReveal(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

function Reveal({
  children,
  delay = 0,
  direction = "up",
  className = "",
  style,
}: {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "left" | "right" | "fade";
  className?: string;
  style?: React.CSSProperties;
}) {
  const { ref, visible } = useReveal();
  const translate =
    direction === "up"    ? "translateY(32px)" :
    direction === "left"  ? "translateX(-32px)" :
    direction === "right" ? "translateX(32px)"  : "translateY(0)";

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translate(0)" : translate,
        transition: `opacity 0.75s cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 0.75s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
        willChange: "opacity, transform",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// LIGHTBOX
// ─────────────────────────────────────────────────────────────
type LightboxImage = { src: string; alt: string };

function Lightbox({
  images,
  startIndex,
  onClose,
}: {
  images: LightboxImage[];
  startIndex: number;
  onClose: () => void;
}) {
  const [idx, setIdx] = useState(startIndex);
  const total = images.length;

  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setIdx((p) => (p + 1) % total);
      if (e.key === "ArrowLeft")  setIdx((p) => (p - 1 + total) % total);
    };
    window.addEventListener("keydown", fn);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", fn); document.body.style.overflow = ""; };
  }, [onClose, total]);

  const img = images[idx];
  if (!img) return null;

  return (
    <div
      className="fixed inset-0 z-[500] flex items-center justify-center"
      style={{ background: "rgba(5,8,5,0.95)" }}
      onClick={onClose}
    >
      <button
        className="absolute top-4 right-4 z-10 p-3 rounded-full text-white"
        style={{ background: "rgba(20,26,18,0.4)", border: "1px solid rgba(255,255,255,0.2)" }}
        onClick={onClose}
        aria-label="Close"
      >
        <X size={22} strokeWidth={2} />
      </button>

      <div
        className="absolute top-4 left-1/2 -translate-x-1/2 text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full"
        style={{ background: "rgba(255,255,255,0.1)" }}
      >
        {idx + 1} / {total}
      </div>

      {total > 1 && (
        <button
          className="absolute left-3 md:left-6 p-3 rounded-full text-white z-10"
          style={{ background: "rgba(20,26,18,0.4)", border: "1px solid rgba(255,255,255,0.2)" }}
          onClick={(e) => { e.stopPropagation(); setIdx((p) => (p - 1 + total) % total); }}
          aria-label="Previous"
        >
          <ChevronLeft size={22} />
        </button>
      )}

      <div
        className="relative w-full max-w-4xl mx-4 md:mx-16"
        style={{ maxHeight: "85vh", aspectRatio: "16/9" }}
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={img.src}
          alt={img.alt}
          fill
          sizes="(max-width: 768px) 100vw, 80vw"
          className="object-contain"
          priority
        />
      </div>

      {total > 1 && (
        <button
          className="absolute right-3 md:right-6 p-3 rounded-full text-white z-10"
          style={{ background: "rgba(20,26,18,0.4)", border: "1px solid rgba(255,255,255,0.2)" }}
          onClick={(e) => { e.stopPropagation(); setIdx((p) => (p + 1) % total); }}
          aria-label="Next"
        >
          <ChevronRight size={22} />
        </button>
      )}

      {total > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={(e) => { e.stopPropagation(); setIdx(i); }}
              style={{
                width: i === idx ? "28px" : "8px",
                height: "8px",
                borderRadius: "4px",
                background: i === idx ? GOLD : "rgba(255,255,255,0.3)",
                transition: "all 0.3s",
                border: "none",
                cursor: "pointer",
              }}
              aria-label={`Go to image ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// ACCOMMODATION CARD — with lightbox
// ─────────────────────────────────────────────────────────────
type StayImage = { src: string; alt: string };
type Stay = { name: string; location: string; sharing: string; desc: string; tags: string[]; images: StayImage[] };

function AccommodationCard({ stay, premium = false, delay = 0 }: { stay: Stay; premium?: boolean; delay?: number }) {
  const [lightbox, setLightbox] = useState<{ open: boolean; idx: number }>({ open: false, idx: 0 });

  return (
    <>
      <Reveal delay={delay}>
        <div
          className="group rounded-2xl overflow-hidden hover:-translate-y-1"
          style={{
            backgroundColor: premium ? FOREST_CARD : "rgba(244,239,227,0.02)",
            border: premium ? "2px solid rgba(217,154,43,0.25)" : `1px solid ${FOREST_BORDER_SOFT}`,
            boxShadow: premium ? "0 20px 40px rgba(217,154,43,0.05)" : "none",
            transition: "all 0.35s cubic-bezier(0.22,1,0.36,1)",
          }}
        >
          <div className="grid grid-cols-3 gap-[2px] p-[2px]">
            {stay.images.map((img, i) => (
              <button
                key={i}
                className="relative h-20 sm:h-28 overflow-hidden rounded-md sm:rounded-lg cursor-zoom-in group/thumb"
                style={{ backgroundColor: FOREST_CARD }}
                onClick={() => setLightbox({ open: true, idx: i })}
                aria-label={`View ${stay.name} image ${i + 1}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 33vw, 16vw"
                  className="object-cover opacity-75 group-hover/thumb:opacity-100 group-hover/thumb:scale-110 transition-all duration-500"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/thumb:opacity-100 transition-opacity duration-200"
                  style={{ background: "rgba(0,0,0,0.35)" }}>
                  <ZoomIn size={16} className="text-white drop-shadow-lg" />
                </div>
              </button>
            ))}
          </div>

          <div className="p-4 sm:p-5 space-y-2.5">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h4 className="font-black text-xs sm:text-sm uppercase tracking-tight truncate" style={{ color: IVORY }}>{stay.name}</h4>
                <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest mt-0.5" style={{ color: premium ? "rgba(217,154,43,0.75)" : SAGE_DIM }}>
                  📍 {stay.location}
                </p>
              </div>
              <span
                className="text-[8px] sm:text-[9px] font-black uppercase tracking-wider px-2 py-1 rounded whitespace-nowrap shrink-0"
                style={{
                  color: premium ? GOLD : SAGE,
                  backgroundColor: premium ? "rgba(217,154,43,0.1)" : "rgba(244,239,227,0.05)",
                  border: `1px solid ${premium ? "rgba(217,154,43,0.2)" : FOREST_BORDER}`,
                }}
              >
                {stay.sharing}
              </span>
            </div>
            <p className="text-[11px] sm:text-xs font-light leading-relaxed" style={{ color: SAGE }}>{stay.desc}</p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {stay.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[8px] sm:text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full"
                  style={{
                    color: premium ? "rgba(217,154,43,0.65)" : SAGE_DIM,
                    backgroundColor: premium ? "rgba(217,154,43,0.05)" : "rgba(244,239,227,0.02)",
                    border: `1px solid ${premium ? "rgba(217,154,43,0.15)" : FOREST_BORDER_SOFT}`,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      {lightbox.open && (
        <Lightbox
          images={stay.images}
          startIndex={lightbox.idx}
          onClose={() => setLightbox({ open: false, idx: 0 })}
        />
      )}
    </>
  );
}

// ─────────────────────────────────────────────────────────────
// DATA (unchanged)
// ─────────────────────────────────────────────────────────────
const COMPARISON_FEATURES = [
  { icon: "🕉️", label: "Sacred Sites Covered", standard: "Adi Kailash, Om Parvat & Parvati Sarovar", premium: "Adi Kailash, Om Parvat, Parvati Sarovar + Patal Bhuvaneshwar, Jageshwar Dham & Kainchi Dham" },
  { icon: "🚙", label: "Transportation", standard: "Tempo Traveller / Bolero / Shared Vehicle", premium: "Scorpio / Isuzu / Premium SUV" },
  { icon: "🏨", label: "Accommodation", standard: "Clean & Hygienic Homestays", premium: "Premium Hotels + Wooden Cottages" },
  { icon: "🛏️", label: "Room Sharing", standard: "Triple / Quad Sharing", premium: "Double Sharing" },
  { icon: "🍽️", label: "Meals", standard: "Breakfast & Dinner", premium: "Breakfast & Dinner" },
  { icon: "🧑‍💼", label: "Tour Coordinator", standard: "Basic Group Support", premium: "Dedicated Coordinator Throughout" },
  { icon: "👩", label: "Female Trek Leader", standard: "Not Included", premium: "Included" },
  { icon: "📸", label: "Photography Assistance", standard: "Not Included", premium: "Dedicated Photography Boy" },
  { icon: "🎤", label: "Daily Briefing Sessions", standard: "Not Included", premium: "Included" },
  { icon: "🩺", label: "Oxygen Support", standard: "Basic Availability", premium: "Priority Support Available" },
  { icon: "👥", label: "Group Size", standard: "Larger Group", premium: "Limited Group Size" },
  { icon: "🤝", label: "Personal Assistance", standard: "Standard", premium: "Personalized" },
  { icon: "🏕️", label: "Stay Experience", standard: "Comfortable & Practical", premium: "Premium & Scenic" },
  { icon: "🎯", label: "Best For", standard: "Budget Travelers", premium: "Families, Couples, Senior Citizens & Comfort Seekers" },
];

const PREMIUM_ITINERARY = [
  { day: "Day 1", route: "Kathgodam / Haldwani → Pithoragarh", bullets: ["Warm welcome by GoTrek Travels team", "Scenic drive through the Kumaon Himalayas", "Evening Yatra Briefing & Route Orientation"], stayIcon: "🏨", stay: "Premium Hotel, Pithoragarh (Double Sharing)" },
  { day: "Day 2", route: "Pithoragarh → Dharchula → Nabi Village", bullets: ["Journey through the Kali River Valley", "Arrival at Nabi Village — Traditional Wooden Cottage"], stayIcon: "🏡", stay: "Wooden Homestay/Cottage, Nabi Village (Double Sharing)" },
  { day: "Day 3", route: "Adi Kailash & Parvati Sarovar Darshan", bullets: ["Early morning departure to Jolingkong", "Divine darshan of Adi Kailash & Parvati Sarovar", "Photography at iconic viewpoints"], stayIcon: "🏡", stay: "Nabi Village / Gunji" },
  { day: "Day 4", route: "Om Parvat Darshan → Pithoragarh", bullets: ["Early morning Om Parvat darshan at Nabhidhang", "Return through the majestic Himalayan landscapes"], stayIcon: "🏨", stay: "Premium Hotel, Pithoragarh" },
  { day: "Day 5", route: "Patal Bhuvaneshwar Darshan", bullets: ["Visit the mystical cave temple of Patal Bhuvaneshwar", "Explore its spiritual and mythological significance"], stayIcon: "🏨", stay: "Pithoragarh" },
  { day: "Day 6", route: "Jageshwar Dham → Chitai Golu Devta → Kainchi Dham → Departure", bullets: ["Seek blessings at Uttarakhand's most revered temples", "Departure with unforgettable memories and divine blessings"], stayIcon: null, stay: null },
];

const STANDARD_ITINERARY = [
  { day: "Day 1", route: "Delhi → Pithoragarh", bullets: ["Warm welcome by GoTrek Travels team", "Scenic drive through Kumaon Himalayas", "Settling in before the yatra begins"], stayIcon: "🏡", stay: "Clean & Hygienic Homestay, Pithoragarh (Triple/Quad Sharing)" },
  { day: "Day 2", route: "Pithoragarh → Dharchula → Nabi Village", bullets: ["Journey through the beautiful Kali River Valley", "Arrival at Nabi Village"], stayIcon: "🏡", stay: "Comfortable Local Homestay (Triple/Quad Sharing)" },
  { day: "Day 3", route: "Adi Kailash & Parvati Sarovar Darshan", bullets: ["Early morning departure to Jolingkong", "Divine darshan of Adi Kailash & Parvati Sarovar"], stayIcon: "🏡", stay: "Nabi Village / Gunji" },
  { day: "Day 4", route: "Om Parvat Darshan → Pithoragarh", bullets: ["Early morning Om Parvat darshan", "Return through majestic Himalayan landscapes"], stayIcon: "🏡", stay: "Pithoragarh" },
  { day: "Day 5", route: "Buffer Day & Rest in Pithoragarh", bullets: ["Acclimatization & buffer day for weather/road delays", "Optional local sightseeing in Pithoragarh", "Rest after high-altitude darshan days"], stayIcon: "🏡", stay: "Pithoragarh" },
  { day: "Day 6", route: "Return From Pithoragarh → Delhi", bullets: ["Depart from Pithoragarh after local heritage sightseeing"], stayIcon: null, stay: null },
];

const PREMIUM_INCLUSIONS = [
  { icon: "🚙", text: "Comfortable SUV Transportation (Scorpio / Isuzu / Similar)" },
  { icon: "🏨", text: "Premium Hotel Accommodation in Pithoragarh (Double Sharing)" },
  { icon: "🏡", text: "Authentic Wooden Homestay/Cottage in Nabi Village (Double Sharing)" },
  { icon: "🍽️", text: "Daily Breakfast & Dinner" },
  { icon: "👩", text: "Female Trek Leader Throughout the Journey" },
  { icon: "🧑‍💼", text: "Dedicated Tour Coordinator Throughout" },
  { icon: "📸", text: "Dedicated Photography Boy for Photos, Reels & Memories" },
  { icon: "🎤", text: "Daily Briefing & Route Orientation Sessions" },
  { icon: "📋", text: "Inner Line Permit (ILP) Assistance" },
  { icon: "🩺", text: "Basic Medical Kit & Priority Oxygen Support" },
  { icon: "🚧", text: "Toll Tax, Parking, Driver Allowance & Fuel Charges" },
  { icon: "🔱", text: "Extended Temple Circuit: Patal Bhuvaneshwar, Jageshwar Dham & Kainchi Dham" },
];

const STANDARD_INCLUSIONS = [
  { icon: "🚙", text: "Tempo Traveller / Bolero / Shared Vehicle Transportation" },
  { icon: "🏡", text: "Clean & Hygienic Homestay Accommodation Throughout" },
  { icon: "🛏️", text: "Triple / Quad Sharing Rooms" },
  { icon: "🍽️", text: "Daily Breakfast & Dinner" },
  { icon: "🧑‍💼", text: "Basic Group Tour Coordinator Support" },
  { icon: "📋", text: "Inner Line Permit (ILP) Assistance" },
  { icon: "🩺", text: "Basic Medical Kit & Oxygen Availability" },
  { icon: "🚧", text: "Toll Tax, Parking, Driver Allowance & Fuel Charges" },
  { icon: "🕉️", text: "Core Darshan: Adi Kailash, Om Parvat & Parvati Sarovar" },
];

const PACKAGE_EXCLUSIONS = [
  "Lunch", "Personal Expenses", "Travel Insurance",
  "Expenses due to weather, road blockages, landslides, or natural calamities",
  "Anything not mentioned under inclusions",
];

const WHY_PREMIUM = [
  "Small Group Experience", "Comfortable SUV Travel Throughout",
  "Female Trek Leader for Enhanced Comfort", "Dedicated Tour Coordinator",
  "Photography Boy for Photos & Reels", "Authentic Himalayan Wooden Cottage",
  "Premium Stays on Double Sharing", "Medical Kit & Priority Oxygen",
  "Personalized Service & Hassle-Free Travel",
  "Extended Temple Circuit — Patal Bhuvaneshwar, Jageshwar Dham & Kainchi Dham",
];

const WHY_STANDARD = [
  "Budget-Friendly Core Circuit", "Comfortable Group Travel",
  "Clean & Hygienic Homestay Experience", "Tour Coordinator Support",
  "Full Darshan: Adi Kailash, Om Parvat & Parvati Sarovar",
  "Medical Kit & Oxygen Availability", "Reliable & Hassle-Free Travel",
];

const WHO_FOR = [
  { icon: "👨‍👩‍👧‍👦", text: "Families looking for a comfortable and well-managed pilgrimage" },
  { icon: "💑",       text: "Couples seeking a spiritual and scenic Himalayan experience" },
  { icon: "🧑‍🤝‍🧑", text: "Friends & Small Groups wanting a hassle-free adventure" },
  { icon: "🧘",       text: "Spiritual Seekers — divine energy of Adi Kailash & Om Parvat" },
  { icon: "👩",       text: "Solo Female Travelers with a dedicated Female Trek Leader" },
  { icon: "👴👵",     text: "Senior Citizens seeking comfort, guidance & medical support" },
  { icon: "📸",       text: "Content Creators & Photographers capturing Himalayan beauty" },
];

const PLACES = [
  { icon: "🏔️", name: "Adi Kailash", tier: "Both", desc: "Revered Himalayan massif rising over the Vyas Valley.", img: "/gallery/adi-kailash.webp", alt: "Adi Kailash mountain peak, Vyas Valley, Uttarakhand" },
  { icon: "🕉️", name: "Om Parvat", tier: "Both", desc: "Natural snow accumulation forming the sacred syllable ॐ.", img: "/gallery/om-parvat1.webp", alt: "Om Parvat snow formation, sacred OM symbol" },
  { icon: "🌊", name: "Parvati Sarovar", tier: "Both", desc: "High-altitude holy lake at the base of Jolingkong.", img: "/gallery/parvati-sarovar.webp", alt: "Parvati Sarovar holy lake at Jolingkong" },
  { icon: "🔱", name: "Patal Bhuvaneshwar", tier: "Premium", desc: "Limestone cave temple with ancient Puranic significance.", img: "/temples/patal-bhuvaneshwar.webp", alt: "Patal Bhuvaneshwar cave temple" },
  { icon: "🙏", name: "Jageshwar Dham", tier: "Premium", desc: "124 ancient stone temples in a deep Deodar cedar forest.", img: "/temples/jageshwar.jpg", alt: "Jageshwar Dham temple cluster" },
  { icon: "🌸", name: "Kainchi Dham", tier: "Premium", desc: "Peaceful ashram of Baba Neem Karoli near Bhowali.", img: "/temples/kainchi-dham-2.webp", alt: "Kainchi Dham ashram of Neem Karoli Baba" },
];

const FAQS = [
  { q: "What is the cost of Adi Kailash Yatra 2026?", a: "GoTrek Travels offers two packages: Standard Yatra at ₹28,000 per person and Premium Spiritual Expedition at ₹38,000 per person. Both include stays, meals, permits, and ground transport." },
  { q: "What is included in the Adi Kailash & Om Parvat package?", a: "Standard covers the core circuit — Adi Kailash, Om Parvat, Parvati Sarovar — with transit, homestay accommodation, breakfast & dinner, ILP processing, and tour coordinator. Premium adds the extended temple circuit (Patal Bhuvaneshwar, Jageshwar Dham, Kainchi Dham), upgraded SUV, premium hotel & wooden cottage on double sharing, female trek leader, photography support, and priority oxygen." },
  { q: "Is an Inner Line Permit required for Adi Kailash and Om Parvat?", a: "Yes. The Vyas Valley falls within a restricted ILP zone near the Indo-Tibet border. GoTrek handles all ILP documentation and ITBP checkpost clearances at Dharchula for confirmed bookings." },
  { q: "What is the best time to visit Adi Kailash and Om Parvat?", a: "The ideal window is May–June and September to mid-October, when roads to Jolingkong and Nabhidhang are clear and Om Parvat visibility is at its best." },
  { q: "How many days does the Adi Kailash Yatra take?", a: "Both packages run as a 6-day / 5-night circuit. Standard has a buffer day in Pithoragarh before returning. Premium uses those days to cover Patal Bhuvaneshwar, Jageshwar Dham, and Kainchi Dham." },
  { q: "What is the difference between Premium and Standard packages?", a: "Standard covers the core Adi Kailash, Om Parvat & Parvati Sarovar darshan. Premium includes the same circuit plus the extended temple circuit, dedicated SUV, premium hotels on double sharing, female trek leader, photography crew, daily briefings, and priority oxygen." },
  { q: "Is the yatra suitable for senior citizens and solo female travelers?", a: "Yes. The route to Adi Kailash is largely motorable. The Premium package is specifically configured for senior citizens (priority oxygen, double-sharing comfort) and solo female travelers (dedicated female trek leader on-ground)." },
  { q: "Which hotels are used in Pithoragarh?", a: "Standard: Hotel Gold Petal, Hotel Shresth, or Maa Bhagwati Hotel (triple/quad sharing). Premium: Hotel Satkar, Green Hills Hotel, or Pine Resort (double sharing), subject to seasonal availability." },
  { q: "Where do we stay in Gunji?", a: "Standard: Atithi Homestay, Kuber Homestay, or Laxmi Homestay (triple/quad sharing). Premium: CP Residency, Nabi Hills Homestay, or traditional Wooden Homestay in Nabi Village (double sharing)." },
  { q: "Is double-sharing accommodation available?", a: "Yes — exclusively in the Premium Expedition. All Premium stays include double-sharing rooms. Solo travelers are paired with same-gender co-travelers; private-room supplement available on request." },
];

const STANDARD_PITHORAGARH: Stay[] = [
  { name: "Hotel Gold Petal", location: "Pithoragarh", sharing: "Triple / Quad Sharing", desc: "Centrally located hotel offering clean, comfortable rooms and easy access to Pithoragarh main market — reliable base before and after the yatra.", tags: ["Breakfast & Dinner", "Central Location", "Clean Rooms"], images: [{ src: "/gold petals/gold-petal-1.webp", alt: "Hotel Gold Petal exterior, Pithoragarh" }, { src: "/gold petals/gold-petal-2.webp", alt: "Hotel Gold Petal room interior" }, { src: "/gold petals/gold-petal-3.webp", alt: "Hotel Gold Petal mountain view" }] },
  { name: "Hotel Shrest", location: "Pithoragarh", sharing: "Triple / Quad Sharing", desc: "An elevated property with panoramic Pithoragarh views, offering warm hospitality and comfortable rooms for the Standard tier.", tags: ["Panoramic Views", "Warm Hospitality", "Mountain Setting"], images: [{ src: "/hotel shresth/hotel-shresth1.webp", alt: "Hotel Shrest exterior, Pithoragarh" }, { src: "/hotel shresth/hotel-shresth2.webp", alt: "Hotel Shrest room interior" }, { src: "/hotel shresth/hotel-shresth3.webp", alt: "Hotel Shrest valley view" }] },
  { name: "Maa Bhagwati Hotel", location: "Pithoragarh", sharing: "Triple / Quad Sharing", desc: "Budget-friendly Pithoragarh stay with warm service and comfortable multi-sharing rooms, well suited to the Standard Yatra Package.", tags: ["Budget Friendly", "Warm Service", "Mountain Views"], images: [{ src: "/maa bhagwati/maa-bhagwati-1.webp", alt: "Maa Bhagwati Hotel exterior" }, { src: "/maa bhagwati/maa-bhagwati-2.webp", alt: "Maa Bhagwati Hotel room" }, ] },
];

const STANDARD_GUNJI: Stay[] = [
  { name: "Atithi Homestay", location: "Gunji", sharing: "Triple / Quad Sharing", desc: "A welcoming high-altitude homestay in Gunji — the last major halt before Adi Kailash and Om Parvat darshan.", tags: ["High Altitude Base", "Home-Cooked Meals", "Village Setting"], images: [{ src: "/atithi homestay/atithi-homestay1.jpg", alt: "Atithi Homestay exterior, Gunji" }, { src: "/atithi homestay/atithi-homestay2.jpg", alt: "Atithi Homestay room interior" }, { src: "/atithi homestay/atithi-homestay3.jpg", alt: "Atithi Homestay mountain view" }] },
  { name: "Ishwar Homestay", location: "Gunji", sharing: "Triple / Quad Sharing", desc: "Cosy rooms and hearty meals in the heart of Gunji, run by a local Kumaoni family with generations of mountain hospitality.", tags: ["Local Family Run", "Hearty Meals", "Border Village"], images: [{ src: "/ishwar/ishwar-1.jpg", alt: "Ishwar Homestay exterior, Gunji" }, { src: "/ishwar/ishwar-2.jpg", alt: "Ishwar Homestay room" }, { src: "/ishwar/ishwar-3.jpg", alt: "Ishwar Homestay Kali river view" }] },
  { name: "Kuber Homestay", location: "Gunji", sharing: "Triple / Quad Sharing", desc: "Comfortable acclimatization stay near the Kali River, positioned for an early departure to Jolingkong and Om Parvat.", tags: ["Riverside Setting", "Early Darshan Access", "Basic Amenities"], images: [{ src: "/kuber homestay/kuber-homestay1.jpg", alt: "Kuber Homestay exterior, Gunji" }, { src: "/kuber homestay/kuber-homestay2.jpg", alt: "Kuber Homestay interior" }, { src: "/kuber homestay/kuber-homestay3.jpg", alt: "Kuber Homestay river view" }] },
  
];

const PREMIUM_PITHORAGARH: Stay[] = [
  { name: "Hotel Satkar", location: "Pithoragarh", sharing: "Double Sharing", desc: "Well-appointed Pithoragarh hotel with double-sharing rooms, attentive service, and comfortable base for Premium Expedition briefings.", tags: ["Double Rooms", "Evening Briefings", "Premium Comfort"], images: [{ src: "/premium/pithoragarh/satkar-1.jpg", alt: "Hotel Satkar exterior, Pithoragarh" }, { src: "/premium/pithoragarh/satkar-2.jpg", alt: "Hotel Satkar room interior" }, { src: "/premium/pithoragarh/satkar-3.jpg", alt: "Hotel Satkar city view" }] },
  { name: "Green Hills Hotel", location: "Pithoragarh", sharing: "Double Sharing", desc: "Sweeping views over the Kumaon hills with spacious double rooms and a peaceful stay for Premium Yatris.", tags: ["Hill Views", "Spacious Rooms", "Peaceful Location"], images: [{ src: "/green hills/green-hills-1.webp", alt: "Green Hills Hotel exterior" }, { src: "/green hills/green-hills-2.webp", alt: "Green Hills Hotel room" }, { src: "/green hills/green-hills-3.webp", alt: "Green Hills Hotel view" }] },
  { name: "Pine Resort", location: "Pithoragarh", sharing: "Double Sharing", desc: "A welcoming high-altitude stay in Gunji — the last major halt before Adi Kailash and Om Parvat darshan on the Premium tier.", tags: ["High Altitude Base", "Home-Cooked Meals", "Village Setting"], images: [{ src: "/pine resort/pine-resort1.jpg", alt: "Pine Resort exterior, Gunji" }, { src: "/pine resort/pine-resort2.jpg", alt: "Pine Resort room interior" }, { src: "/pine resort/pine-resort3.jpg", alt: "Pine Resort mountain view" }] },
];

const PREMIUM_NABI: Stay[] = [
  { name: "CP Residency", location: "Gunji", sharing: "Double Sharing", desc: "Comfortable double-sharing residency in Gunji with priority oxygen support, close to the Jolingkong route for the Premium Expedition.", tags: ["Double Sharing", "Oxygen Support", "Close to Jolingkong"], images: [{ src: "/cp residency/cp-residency1.jpg", alt: "CP Residency exterior, Gunji" }, { src: "/cp residency/cp-residency2.jpg", alt: "CP Residency room interior" },] },
  { name: "Nabi Hills Homestay", location: "Nabi Village", sharing: "Double Sharing", desc: "Elevated homestay with panoramic views over Nabi Village, warm hospitality, and double-sharing rooms for the Premium tier.", tags: ["Panoramic Views", "Warm Hospitality", "Double Sharing"], images: [{ src: "/nabi homestay/nabi-homestay1.jpg", alt: "Nabi Hills Homestay exterior" }, { src: "/nabi homestay/nabi-homestay2.jpg", alt: "Nabi Hills Homestay room" }, { src: "/nabi homestay/nabi-homestay3.jpg", alt: "Nabi Hills Homestay valley view" }] },
  { name: "Wooden Homestay", location: "Nabi Village", sharing: "Double Sharing", desc: "Authentic traditional Kumaoni wooden cottage in Nabi Village — rustic charm with double-sharing comfort before the Adi Kailash darshan.", tags: ["Traditional Wooden Cottage", "Authentic Kumaoni", "Double Sharing"], images: [{ src: "/Homestay/wooden-homestay-1.jpg", alt: "Wooden Homestay exterior, Nabi Village" }, { src: "/Homestay/wooden-homestay-2.jpg", alt: "Wooden Homestay room interior" }, { src: "/Homestay/wooden-homestay-3.jpg", alt: "Wooden Homestay mountain view" }] },
];

// ─────────────────────────────────────────────────────────────
// MAIN PAGE
// ─────────────────────────────────────────────────────────────
export default function AdiKailashPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <main className="min-h-screen antialiased selection:bg-[#d99a2b] selection:text-[#0a120a]" style={{ backgroundColor: FOREST, color: IVORY }}>

      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Outfit:wght@300;400;500;600;700;800&display=swap"
      />

      <style jsx global>{`
        html { scroll-behavior: smooth; scroll-padding-top: 90px; }
        * { -webkit-font-smoothing: antialiased; }
      `}</style>

      {/* ══════════════════════════════
          BREADCRUMB
      ══════════════════════════════ */}
      <Reveal>
        <nav aria-label="Breadcrumb" className="px-4 pt-24 md:pt-28 max-w-6xl mx-auto">
          <ol className="flex items-center flex-wrap gap-1.5 text-[10px] uppercase tracking-wider font-semibold" style={{ color: SAGE_FAINT }}>
            <li><Link href="/" className="transition-colors" style={{ color: "inherit" }}>Home</Link></li>
            <li><ChevronRight className="w-3 h-3" /></li>
            <li><Link href="/destinations" className="transition-colors" style={{ color: "inherit" }}>Destinations</Link></li>
            <li><ChevronRight className="w-3 h-3" /></li>
            <li style={{ color: "#c8cfc4" }}>Adi Kailash &amp; Om Parvat Yatra</li>
          </ol>
        </nav>
      </Reveal>

      {/* ══════════════════════════════
          HERO
      ══════════════════════════════ */}
      <section className="relative min-h-[92vh] flex items-end justify-center px-4 overflow-hidden mt-4" style={{ borderBottom: `1px solid ${FOREST_BORDER_SOFT}` }}>
        <div className="absolute inset-0" style={{ background: "rgba(10,18,10,0.2)", zIndex: 1 }} />
        <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${FOREST} 0%, rgba(10,18,10,0.5) 45%, transparent 100%)`, zIndex: 1 }} />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full blur-[140px] pointer-events-none" style={{ backgroundColor: "rgba(217,154,43,0.08)", zIndex: 1 }} />
        <Image src="/gallery/adi-kailash4.webp" alt="Adi Kailash peak and Om Parvat snow formation, Jolingkong, Vyas Valley, Uttarakhand" fill priority className="object-cover opacity-90" sizes="100vw" />

        <div className="relative z-20 max-w-5xl mx-auto text-center space-y-6 pb-16 w-full">
          <Reveal direction="up">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mx-auto mb-2"
              style={{ background: "rgba(217,154,43,0.1)", border: "1px solid rgba(217,154,43,0.3)", color: GOLD }}>
              <Compass className="w-3.5 h-3.5" /> KMVN-Approved Uttarakhand Tour Operator
            </div>
          </Reveal>

          <Reveal direction="up" delay={100}>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight leading-none drop-shadow-2xl" style={{ color: IVORY }}>
              Adi Kailash{" "}
              <span className="text-transparent bg-clip-text" style={{ backgroundImage: `linear-gradient(90deg,${GOLD},${GOLD_SOFT})` }}>
                &amp; Om Parvat
              </span>
              <br />Yatra 2026
            </h1>
          </Reveal>

          <Reveal direction="up" delay={180}>
            <p className="text-base sm:text-lg max-w-3xl mx-auto font-light leading-relaxed" style={{ color: "#dfe4dc" }}>
              🌟 Comfort · Spirituality · Adventure · Personalized Support 🌟<br className="hidden sm:block" />
              India's Chhota Kailash via GoTrek Travels' direct-operated 2026 itineraries. Choose Standard for the core Adi Kailash, Om Parvat &amp; Parvati Sarovar darshan, or Premium for the same plus Patal Bhuvaneshwar, Jageshwar Dham &amp; Kainchi Dham.
            </p>
          </Reveal>

          <Reveal direction="up" delay={240}>
            <div className="flex items-center justify-center gap-6 pt-2">
              <div className="flex items-center gap-1.5 font-bold text-sm" style={{ color: GOLD }}>
                {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5" style={{ fill: GOLD, color: GOLD }} />)}
                <span style={{ color: IVORY }} className="ml-1">4.9 / 5</span>
              </div>
              <div className="w-px h-4" style={{ backgroundColor: "rgba(244,239,227,0.15)" }} />
              <div className="flex items-center gap-2 font-semibold text-xs uppercase tracking-wider" style={{ color: "#c8cfc4" }}>
                <Users className="w-3.5 h-3.5" style={{ color: GOLD }} /> 500+ Happy Yatris
              </div>
            </div>
          </Reveal>

          <Reveal direction="up" delay={300}>
            <div className="flex flex-wrap gap-3 items-center justify-center pt-4 max-w-md sm:max-w-lg mx-auto">
              <Link href="#compare-chart"
                className="w-full sm:w-auto px-8 py-4 font-bold text-xs uppercase tracking-widest rounded-xl transition-all shadow-xl"
                style={{ background: `linear-gradient(135deg,${GOLD},${GOLD_DARK})`, boxShadow: "0 8px 30px rgba(217,154,43,0.35)", color: FOREST }}
              >
                Compare 2026 Packages
              </Link>
              <a href="https://wa.me/917248285767"
                className="w-full sm:w-auto px-6 py-4 font-bold text-xs uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-2"
                style={{ background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.28)", color: "#34d399" }}
              >
                <MessageSquare className="w-4 h-4" /> WhatsApp Enquiry
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══════════════════════════════
          COMPARISON — dark forest
      ══════════════════════════════ */}
      <section className="relative py-20 md:py-28 px-4 max-w-6xl mx-auto overflow-hidden" id="compare-chart">
        <AmbientBackground variant="dark" />
        <Reveal className="relative text-center max-w-3xl mx-auto mb-14 space-y-2">
          <span className="text-xs font-black uppercase tracking-widest" style={{ color: GOLD }}>Side-by-Side Specifications</span>
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight" style={{ color: IVORY }}>Adi Kailash Yatra Package Price 2026</h2>
          <p className="font-light text-sm" style={{ color: SAGE }}>Standard covers core darshan. Premium adds vehicle, stay, crew upgrades &amp; extended temple circuit.</p>
        </Reveal>

        <div className="relative grid md:grid-cols-2 gap-6 mb-14">
          <Reveal direction="left">
            <div className="rounded-2xl p-6 md:p-8 flex flex-col justify-between h-full" style={{ backgroundColor: "rgba(244,239,227,0.02)", border: `1px solid ${FOREST_BORDER}` }}>
              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded" style={{ color: SAGE, backgroundColor: "rgba(244,239,227,0.05)", border: `1px solid ${FOREST_BORDER}` }}>Budget-Friendly Circuit</span>
                <h3 className="text-2xl font-black uppercase tracking-tight mt-3" style={{ color: IVORY }}>Standard Yatra Package</h3>
                <p className="text-2xl font-black pt-2" style={{ color: IVORY }}>₹28,000 <span className="text-[10px] font-mono uppercase" style={{ color: SAGE }}>Per Person</span></p>
                <p className="text-xs font-light pt-1" style={{ color: SAGE }}>Adi Kailash · Om Parvat · Parvati Sarovar</p>
              </div>
              <a href="https://wa.me/917248285767?text=Hi%20GoTrek,%20I'm%20interested%20in%20the%20Standard%20Adi%20Kailash%20Package"
                className="mt-6 block w-full py-3.5 text-center font-bold text-xs uppercase tracking-widest rounded-xl transition-all"
                style={{ border: `1px solid ${FOREST_BORDER}`, color: IVORY, backgroundColor: "rgba(244,239,227,0.04)" }}>
                Book Standard — ₹28,000
              </a>
            </div>
          </Reveal>
          <Reveal direction="right">
            <div className="rounded-2xl p-6 md:p-8 flex flex-col justify-between relative h-full" style={{ backgroundColor: FOREST_CARD, border: `2px solid ${GOLD}`, boxShadow: "0 20px 45px rgba(217,154,43,0.06)" }}>
              <div className="absolute top-4 right-4 text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md flex items-center gap-1"
                style={{ background: GOLD, color: FOREST }}>
                <Sparkles className="w-3 h-3" /> Most Appreciated
              </div>
              <div className="space-y-2">
                <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded" style={{ color: GOLD, backgroundColor: "rgba(217,154,43,0.1)", border: "1px solid rgba(217,154,43,0.2)" }}>All-Inclusive Luxury</span>
                <h3 className="text-2xl font-black uppercase tracking-tight mt-3" style={{ color: IVORY }}>Premium Expedition</h3>
                <p className="text-2xl font-black pt-2" style={{ color: GOLD }}>₹38,000 <span className="text-[10px] font-mono uppercase" style={{ color: "#c8cfc4" }}>Per Person</span></p>
                <p className="text-xs font-light pt-1" style={{ color: "#c8cfc4" }}>Core Circuit + Patal Bhuvaneshwar · Jageshwar Dham · Kainchi Dham</p>
              </div>
              <a href="https://wa.me/917248285767?text=Hi%20GoTrek,%20I'm%20interested%20in%20the%20Premium%20Adi%20Kailash%20Expedition"
                className="mt-6 block w-full py-3.5 text-center font-bold text-xs uppercase tracking-widest rounded-xl transition-all shadow-xl hover:opacity-90"
                style={{ background: GOLD, boxShadow: "0 8px 30px rgba(217,154,43,0.2)", color: FOREST }}>
                Book Premium — ₹38,000
              </a>
            </div>
          </Reveal>
        </div>

        {/* Mobile comparison cards */}
        <div className="relative space-y-3 md:hidden">
          {COMPARISON_FEATURES.map((row, idx) => (
            <Reveal key={idx} delay={idx * 30}>
              <div className="rounded-xl p-4" style={{ backgroundColor: "rgba(244,239,227,0.02)", border: `1px solid ${FOREST_BORDER_SOFT}` }}>
                <p className="text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 mb-3" style={{ color: SAGE }}>
                  <span className="text-base">{row.icon}</span> {row.label}
                </p>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div><p className="text-[9px] uppercase font-bold mb-1" style={{ color: SAGE_DIM }}>Standard</p><p className="font-light leading-snug" style={{ color: "#c8cfc4" }}>{row.standard}</p></div>
                  <div className="pl-3" style={{ borderLeft: `1px solid ${FOREST_BORDER_SOFT}` }}><p className="text-[9px] uppercase font-bold mb-1" style={{ color: GOLD }}>Premium</p><p className="font-medium leading-snug" style={{ color: IVORY }}>{row.premium}</p></div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Desktop comparison table */}
        <Reveal className="relative overflow-x-auto rounded-xl hidden md:block" style={{ border: `1px solid ${FOREST_BORDER}`, backgroundColor: "rgba(0,0,0,0.15)" }}>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-[10px] uppercase tracking-widest font-black" style={{ borderBottom: `1px solid ${FOREST_BORDER}`, backgroundColor: "rgba(244,239,227,0.02)", color: SAGE }}>
                <th scope="col" className="p-4 w-1/4">Feature</th>
                <th scope="col" className="p-4">Standard (₹28,000)</th>
                <th scope="col" className="p-4" style={{ color: GOLD }}>Premium (₹38,000)</th>
              </tr>
            </thead>
            <tbody className="text-xs font-light" style={{ color: "#c8cfc4" }}>
              {COMPARISON_FEATURES.map((row, idx) => (
                <tr key={idx} style={{ borderTop: `1px solid ${FOREST_BORDER_SOFT}` }}>
                  <th scope="row" className="p-4 font-bold uppercase text-[10px] tracking-wider text-left" style={{ color: SAGE }}>
                    <span className="text-base mr-1.5">{row.icon}</span>{row.label}
                  </th>
                  <td className="p-4" style={{ color: SAGE }}>{row.standard}</td>
                  <td className="p-4 font-medium" style={{ color: IVORY, background: "rgba(217,154,43,0.03)" }}>{row.premium}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </section>

      {/* ══════════════════════════════
          INCLUSIONS & EXCLUSIONS — warm ivory panel
      ══════════════════════════════ */}
      <section className="relative py-20 md:py-28 px-4 overflow-hidden" style={{ backgroundColor: IVORY_WARM, borderTop: `1px solid ${FOREST_BORDER_SOFT}`, borderBottom: `1px solid rgba(10,18,10,0.06)` }} id="inclusions">
        <AmbientBackground variant="light" />
        <div className="relative max-w-6xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-black uppercase tracking-widest" style={{ color: GOLD_SOFT }}>What's Included</span>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight" style={{ color: FOREST }}>✅ Package Inclusions</h2>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-6 mb-10">
            <Reveal direction="left">
              <div className="rounded-2xl p-6 md:p-8 space-y-4" style={{ backgroundColor: IVORY_CARD, border: "1px solid rgba(10,18,10,0.07)" }}>
                <h3 className="text-lg font-black uppercase tracking-tight flex items-center gap-2" style={{ color: FOREST }}><Car className="w-4 h-4" style={{ color: SAGE_DIM }} /> Standard Package</h3>
                <ul className="space-y-3">
                  {STANDARD_INCLUSIONS.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm" style={{ color: "#3a423a" }}>
                      <span className="text-lg leading-none">{item.icon}</span>
                      <span className="font-light leading-relaxed">{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal direction="right">
              <div className="rounded-2xl p-6 md:p-8 space-y-4" style={{ backgroundColor: IVORY_CARD, border: `2px solid rgba(217,154,43,0.35)` }}>
                <h3 className="text-lg font-black uppercase tracking-tight flex items-center gap-2" style={{ color: GOLD_SOFT }}><Gem className="w-4 h-4" style={{ color: GOLD }} /> Premium Package</h3>
                <ul className="space-y-3">
                  {PREMIUM_INCLUSIONS.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm" style={{ color: FOREST }}>
                      <span className="text-lg leading-none">{item.icon}</span>
                      <span className="font-light leading-relaxed">{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
          <Reveal>
            <div className="rounded-2xl p-6 md:p-8 max-w-3xl mx-auto" style={{ backgroundColor: IVORY_CARD, border: "1px solid rgba(10,18,10,0.07)" }}>
              <h3 className="text-base font-black uppercase tracking-tight flex items-center gap-2 mb-4" style={{ color: FOREST }}>
                <XCircle className="w-4 h-4" style={{ color: "#c0392b" }} /> ❌ Package Exclusions
                <span className="text-[10px] font-normal uppercase" style={{ color: SAGE_DIM }}>(Both)</span>
              </h3>
              <ul className="grid sm:grid-cols-2 gap-2">
                {PACKAGE_EXCLUSIONS.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs font-light" style={{ color: "#5b6459" }}>
                    <XCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: "rgba(192,57,43,0.7)" }} /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══════════════════════════════
          ACCOMMODATION — dark forest, photo heavy
      ══════════════════════════════ */}
      <section className="relative py-20 md:py-28 px-4 overflow-hidden" style={{ borderBottom: `1px solid ${FOREST_BORDER_SOFT}` }} id="accommodation">
        <div className="absolute top-1/3 left-0 w-[500px] h-[400px] rounded-full blur-[150px] pointer-events-none" style={{ backgroundColor: "rgba(217,154,43,0.04)" }} />
        <div className="relative max-w-6xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-black uppercase tracking-widest" style={{ color: GOLD }}>Hotels &amp; Homestays — Adi Kailash Yatra 2026</span>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight flex items-center justify-center gap-3" style={{ color: IVORY }}>
              🏡 Where You'll Stay
            </h2>
            <p className="font-light text-sm" style={{ color: SAGE }}>
              Real, named hotels &amp; homestays in Pithoragarh and Gunji.{" "}
              <span className="font-semibold" style={{ color: GOLD }}>Tap any image to view full size.</span>
            </p>
          </Reveal>

          <div className="mb-16">
            <Reveal>
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px flex-1" style={{ backgroundColor: FOREST_BORDER }} />
                <span className="flex items-center gap-2 text-[9px] sm:text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full" style={{ color: SAGE, backgroundColor: FOREST_CARD, border: `1px solid ${FOREST_BORDER}` }}>
                  <Home className="w-3.5 h-3.5" /> Standard Package Stays
                </span>
                <div className="h-px flex-1" style={{ backgroundColor: FOREST_BORDER }} />
              </div>
            </Reveal>

            <Reveal className="mb-6">
              <h3 className="text-[10px] font-black uppercase tracking-widest mb-4 flex items-center gap-2" style={{ color: SAGE }}>
                <span>📍</span> Pithoragarh Hotels — Standard (Triple / Quad Sharing)
              </h3>
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-10">
              {STANDARD_PITHORAGARH.map((stay, i) => (
                <AccommodationCard key={stay.name} stay={stay} delay={i * 80} />
              ))}
            </div>

            <Reveal className="mb-4">
              <h3 className="text-[10px] font-black uppercase tracking-widest flex items-center gap-2" style={{ color: SAGE }}>
                <span>📍</span> Gunji Homestays — Standard (Triple / Quad Sharing)
              </h3>
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {STANDARD_GUNJI.map((stay, i) => (
                <AccommodationCard key={stay.name} stay={stay} delay={i * 80} />
              ))}
            </div>
          </div>

          <div>
            <Reveal>
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px flex-1" style={{ background: "rgba(217,154,43,0.2)" }} />
                <span className="flex items-center gap-2 text-[9px] sm:text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full"
                  style={{ background: "rgba(217,154,43,0.07)", border: "1px solid rgba(217,154,43,0.2)", color: GOLD }}>
                  <Gem className="w-3.5 h-3.5" /> Premium Package Stays
                </span>
                <div className="h-px flex-1" style={{ background: "rgba(217,154,43,0.2)" }} />
              </div>
            </Reveal>

            <Reveal className="mb-4">
              <h3 className="text-[10px] font-black uppercase tracking-widest mb-4 flex items-center gap-2" style={{ color: "rgba(217,154,43,0.7)" }}>
                <span>📍</span> Pithoragarh Hotels — Premium (Double Sharing)
              </h3>
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-10">
              {PREMIUM_PITHORAGARH.map((stay, i) => (
                <AccommodationCard key={stay.name} stay={stay} premium delay={i * 80} />
              ))}
            </div>

            <Reveal className="mb-4">
              <h3 className="text-[10px] font-black uppercase tracking-widest flex items-center gap-2" style={{ color: "rgba(217,154,43,0.7)" }}>
                <span>📍</span> Gunji &amp; Nabi Village Stays — Premium (Double Sharing)
              </h3>
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-6">
              {PREMIUM_NABI.map((stay, i) => (
                <AccommodationCard key={stay.name} stay={stay} premium delay={i * 80} />
              ))}
            </div>

            <Reveal>
              <div className="flex items-start gap-3 p-4 rounded-xl" style={{ background: "rgba(217,154,43,0.05)", border: "1px solid rgba(217,154,43,0.15)" }}>
                <BedDouble className="w-4 h-4 shrink-0 mt-0.5" style={{ color: GOLD }} />
                <p className="text-xs font-light leading-relaxed" style={{ color: SAGE }}>
                  <strong className="font-semibold" style={{ color: "#c8cfc4" }}>Premium note:</strong> All Premium stays are on double sharing. Solo travelers are paired with same-gender co-travelers; private-room supplement available on request.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════
          WEATHER GUIDE — warm ivory panel
      ══════════════════════════════ */}
      <section className="relative py-20 md:py-28 px-4 overflow-hidden" style={{ backgroundColor: IVORY_WARM, borderBottom: `1px solid rgba(10,18,10,0.06)` }} id="weather">
        <AmbientBackground variant="light" />
        <div className="relative max-w-6xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-black uppercase tracking-widest" style={{ color: GOLD_SOFT }}>Climate Reference</span>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight" style={{ color: FOREST }}>🌡️ Weather & Temperature Guide</h2>
            <p className="font-light text-sm" style={{ color: "#5b6459" }}>
              Yatra season: <strong style={{ color: FOREST }}>May to mid-October.</strong> Plan around monsoon (July–August) for best Om Parvat visibility.
            </p>
          </Reveal>

          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12">
            {/* Pithoragarh */}
            <Reveal direction="left">
              <div className="space-y-4">
                <div className="flex items-center gap-3 pb-3" style={{ borderBottom: "1px solid rgba(10,18,10,0.08)" }}>
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ backgroundColor: IVORY_CARD }}>📍</div>
                  <div>
                    <h3 className="text-sm font-black uppercase" style={{ color: FOREST }}>Pithoragarh</h3>
                    <p className="text-[10px] uppercase font-bold tracking-widest" style={{ color: SAGE_DIM }}>Altitude: 1,814 m · Yatra Base Town</p>
                  </div>
                </div>
                <div className="space-y-2">
                  {[
                    { m: "Jan", mn: -2, mx: 12, cond: "Snow possible",    s: null },
                    { m: "Feb", mn: -1, mx: 13, cond: "Cold & clear",     s: null },
                    { m: "Mar", mn:  4, mx: 18, cond: "Pleasant",          s: null },
                    { m: "Apr", mn:  9, mx: 22, cond: "Warm & sunny",      s: null },
                    { m: "May", mn: 13, mx: 26, cond: "Yatra opens",       s: "open" },
                    { m: "Jun", mn: 15, mx: 28, cond: "Peak season",       s: "open" },
                    { m: "Jul", mn: 14, mx: 24, cond: "Monsoon rain",      s: "caution" },
                    { m: "Aug", mn: 13, mx: 23, cond: "Heavy rain",        s: "caution" },
                    { m: "Sep", mn: 11, mx: 22, cond: "Post-monsoon",      s: "open" },
                    { m: "Oct", mn:  7, mx: 19, cond: "Clear & crisp",     s: "open" },
                    { m: "Nov", mn:  2, mx: 14, cond: "Getting cold",      s: null },
                    { m: "Dec", mn: -1, mx: 10, cond: "Cold / Snow",       s: null },
                  ].map((r) => (
                    <div key={r.m} className="flex flex-wrap items-center gap-x-3 gap-y-1 px-3 py-2.5 rounded-xl"
                      style={{
                        background: r.s === "open" ? "rgba(217,154,43,0.08)" : r.s === "caution" ? "rgba(100,116,139,0.06)" : IVORY_CARD,
                        border: `1px solid ${r.s === "open" ? "rgba(217,154,43,0.25)" : r.s === "caution" ? "rgba(100,116,139,0.2)" : "rgba(10,18,10,0.06)"}`,
                      }}>
                      <span className="text-[10px] font-black uppercase tracking-widest w-7 shrink-0" style={{ color: SAGE_DIM }}>{r.m}</span>
                      <div className="flex-1 min-w-[48px] h-2 rounded-full overflow-hidden" style={{ background: "rgba(10,18,10,0.08)" }}>
                        <div className="h-full rounded-full" style={{ marginLeft: `${Math.max(0, (r.mn + 10) / 45 * 100)}%`, width: `${(r.mx - r.mn) / 45 * 100}%`, background: r.s === "open" ? GOLD : r.s === "caution" ? "#64748b" : "#3b82f6", opacity: 0.75 }} />
                      </div>
                      <span className="text-[11px] font-black" style={{ color: "#3b6bd6" }}>{r.mn}°</span>
                      <span className="text-[9px]" style={{ color: SAGE_DIM }}>–</span>
                      <span className="text-[11px] font-black" style={{ color: GOLD_SOFT }}>{r.mx}°C</span>
                      {r.s === "open"    && <span className="text-[8px] font-black uppercase px-1.5 py-0.5 rounded" style={{ color: GOLD_SOFT, background: "rgba(217,154,43,0.12)", border: "1px solid rgba(217,154,43,0.25)" }}>✓ Yatra</span>}
                      {r.s === "caution" && <span className="text-[8px] font-black uppercase px-1.5 py-0.5 rounded" style={{ color: "#64748b", background: "rgba(100,116,139,0.1)", border: "1px solid rgba(100,116,139,0.2)" }}>⚠ Rain</span>}
                      <span className="text-[9px] font-bold basis-full pl-10 sm:pl-0 sm:basis-auto sm:ml-auto sm:text-right" style={{ color: SAGE_DIM }}>{r.cond}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Adi Kailash */}
            <Reveal direction="right">
              <div className="space-y-4">
                <div className="flex items-center gap-3 pb-3" style={{ borderBottom: "1px solid rgba(10,18,10,0.08)" }}>
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ backgroundColor: IVORY_CARD }}>🏔️</div>
                  <div>
                    <h3 className="text-sm font-black uppercase" style={{ color: FOREST }}>Adi Kailash / Jolingkong</h3>
                    <p className="text-[10px] uppercase font-bold tracking-widest" style={{ color: SAGE_DIM }}>Altitude: 5,945 m · Sacred Summit Zone</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 rounded-xl" style={{ background: "rgba(59,107,214,0.06)", border: "1px solid rgba(59,107,214,0.15)" }}>
                  <span className="text-lg">❄️</span>
                  <p className="text-xs font-light leading-relaxed" style={{ color: "#4a524a" }}>At 5,945 m, Jolingkong is <strong style={{ color: FOREST }}>snowbound from November to April</strong>. Route opens once ITBP clears the Vyas Valley road, typically <strong style={{ color: FOREST }}>early to mid-May</strong>.</p>
                </div>
                <div className="space-y-2">
                  {[
                    { m: "Jan–Apr", mn: -25, mx: -5,  cond: "Route closed · Heavy snow",     s: "closed" },
                    { m: "May",     mn:  -8, mx:  5,  cond: "Route opens · Cold nights",      s: "open" },
                    { m: "Jun",     mn:  -3, mx: 10,  cond: "Best visibility · Clear skies",  s: "best" },
                    { m: "Jul",     mn:   0, mx:  8,  cond: "Monsoon risk · Rain & mist",     s: "caution" },
                    { m: "Aug",     mn:   0, mx:  7,  cond: "Reduced visibility",             s: "caution" },
                    { m: "Sep",     mn:  -5, mx:  8,  cond: "Post-monsoon · Clear & crisp",   s: "best" },
                    { m: "Oct",     mn: -12, mx:  3,  cond: "Season closing · Early snow",    s: "open" },
                    { m: "Nov–Dec", mn: -25, mx: -8,  cond: "Route closed · Snow",            s: "closed" },
                  ].map((r) => (
                    <div key={r.m} className={`flex flex-wrap items-center gap-x-3 gap-y-1 px-3 py-2.5 rounded-xl ${r.s === "closed" ? "opacity-50" : ""}`}
                      style={{
                        background: r.s === "best" ? "rgba(217,154,43,0.1)" : r.s === "open" ? "rgba(217,154,43,0.05)" : r.s === "caution" ? "rgba(100,116,139,0.06)" : IVORY_CARD,
                        border: `1px solid ${r.s === "best" ? "rgba(217,154,43,0.3)" : r.s === "open" ? "rgba(217,154,43,0.15)" : r.s === "caution" ? "rgba(100,116,139,0.2)" : "rgba(10,18,10,0.06)"}`,
                      }}>
                      <span className="text-[10px] font-black uppercase tracking-widest w-14 shrink-0" style={{ color: SAGE_DIM }}>{r.m}</span>
                      <span className="text-[11px] font-black" style={{ color: "#3b6bd6" }}>{r.mn}°</span>
                      <span className="text-[9px]" style={{ color: SAGE_DIM }}>–</span>
                      <span className="text-[11px] font-black" style={{ color: GOLD_SOFT }}>{r.mx}°C</span>
                      {r.s === "best"    && <span className="text-[8px] font-black uppercase px-1.5 py-0.5 rounded" style={{ color: GOLD_SOFT, background: "rgba(217,154,43,0.14)", border: "1px solid rgba(217,154,43,0.3)" }}>★ Best</span>}
                      {r.s === "open"    && <span className="text-[8px] font-black uppercase px-1.5 py-0.5 rounded" style={{ color: GOLD_SOFT, background: "rgba(217,154,43,0.1)", border: "1px solid rgba(217,154,43,0.2)" }}>✓ Open</span>}
                      {r.s === "caution" && <span className="text-[8px] font-black uppercase px-1.5 py-0.5 rounded" style={{ color: "#64748b", background: "rgba(100,116,139,0.1)", border: "1px solid rgba(100,116,139,0.2)" }}>⚠ Rain</span>}
                      {r.s === "closed"  && <span className="text-[8px] font-black uppercase px-1.5 py-0.5 rounded" style={{ color: SAGE_DIM, background: "rgba(10,18,10,0.04)", border: "1px solid rgba(10,18,10,0.08)" }}>✕ Closed</span>}
                      <span className="text-[9px] font-bold basis-full pl-14 sm:pl-0 sm:basis-auto sm:ml-auto sm:text-right" style={{ color: SAGE_DIM }}>{r.cond}</span>
                    </div>
                  ))}
                </div>

                <div className="p-5 rounded-xl space-y-3" style={{ backgroundColor: IVORY_CARD, border: "1px solid rgba(10,18,10,0.07)" }}>
                  <p className="text-[10px] font-black uppercase tracking-widest" style={{ color: GOLD_SOFT }}>🎒 Essential Packing Checklist</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {["Thermal inner layers","Down jacket (-10°C rated)","Waterproof trekking pants","Woollen socks × 4 pairs","Gloves & balaclava","UV-protection sunglasses","Rain poncho / jacket","Trekking boots (ankle support)"].map((item) => (
                      <div key={item} className="flex items-center gap-2 text-xs font-light" style={{ color: "#4a524a" }}>
                        <Check className="w-3 h-3 shrink-0" style={{ color: GOLD }} /> {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="mt-10 grid sm:grid-cols-3 gap-4">
            {[
              { emoji: "⭐", period: "May – June", label: "Best Time", desc: "Clear skies, road fully open, Om Parvat snow formation at its sharpest. Most popular batch dates." },
              { emoji: "⚠️", period: "July – August", label: "Monsoon Season", desc: "Route open but expect rain, mist, and occasional landslide delays. Om Parvat visibility reduced." },
              { emoji: "🍂", period: "Sep – Oct", label: "Post-Monsoon Pick", desc: "Crystal-clear skies post rains. Fewer crowds, excellent visibility, vibrant autumn landscapes." },
            ].map((item, i) => (
              <Reveal key={item.period} delay={i * 80}>
                <div className="rounded-2xl p-5 space-y-2" style={{ backgroundColor: IVORY_CARD, border: "1px solid rgba(10,18,10,0.07)" }}>
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{item.emoji}</span>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest" style={{ color: GOLD_SOFT }}>{item.label}</p>
                      <p className="text-sm font-black" style={{ color: FOREST }}>{item.period}</p>
                    </div>
                  </div>
                  <p className="text-xs font-light leading-relaxed" style={{ color: "#5b6459" }}>{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════
          PLACES COVERED — dark forest
      ══════════════════════════════ */}
      <section className="relative py-20 md:py-28 px-4 overflow-hidden" id="destinations">
        <AmbientBackground variant="dark" />
        <div className="relative max-w-6xl mx-auto">
          <Reveal className="text-center max-w-3xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-black uppercase tracking-widest" style={{ color: GOLD }}>Sacred Geography</span>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight" style={{ color: IVORY }}>🕉️ Places Covered</h2>
            <p className="font-light text-sm" style={{ color: SAGE }}>First three in both packages. Premium adds the extended temple circuit.</p>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PLACES.map((item, i) => (
              <Reveal key={item.name} delay={i * 70}>
                <div className="rounded-xl overflow-hidden group hover:-translate-y-1" style={{ backgroundColor: "rgba(244,239,227,0.02)", border: `1px solid ${FOREST_BORDER_SOFT}`, transition: "all 0.35s cubic-bezier(0.22,1,0.36,1)" }}>
                  <div className="h-40 relative overflow-hidden" style={{ backgroundColor: FOREST_CARD }}>
                    <Image src={item.img} alt={item.alt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover opacity-40 group-hover:scale-105 group-hover:opacity-60 transition-all duration-500" />
                    <div className="absolute top-3 left-3 px-2 py-0.5 rounded text-[9px] uppercase font-bold"
                      style={{
                        color: item.tier === "Premium" ? GOLD : SAGE,
                        border: `1px solid ${item.tier === "Premium" ? "rgba(217,154,43,0.3)" : FOREST_BORDER}`,
                        background: item.tier === "Premium" ? "rgba(217,154,43,0.1)" : "rgba(10,18,10,0.8)",
                      }}>
                      {item.tier === "Premium" ? "Premium Only" : "Both Packages"}
                    </div>
                  </div>
                  <div className="p-4 space-y-1">
                    <h3 className="font-black text-base uppercase tracking-tight flex items-center gap-2" style={{ color: IVORY }}>
                      <span className="text-xl">{item.icon}</span> {item.name}
                    </h3>
                    <p className="text-xs font-light leading-relaxed" style={{ color: SAGE }}>{item.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════
          ITINERARY — dark forest
      ══════════════════════════════ */}
      <section className="py-20 md:py-28 px-4 max-w-5xl mx-auto" id="itineraries">
        <Reveal className="text-center mb-12 space-y-2">
          <span className="text-xs font-black uppercase tracking-widest" style={{ color: GOLD }}>Day-by-Day Progression</span>
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight" style={{ color: IVORY }}>🗓️ Day-Wise Itinerary</h2>
          <p className="font-light text-sm" style={{ color: SAGE }}>6 Days / 5 Nights on both tiers — Days 1–4 share the same core circuit, then routes diverge.</p>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div>
            <Reveal direction="left">
              <div className="flex items-center gap-2 pb-2 mb-5" style={{ borderBottom: `1px solid ${FOREST_BORDER}` }}>
                <Car className="w-5 h-5" style={{ color: SAGE }} />
                <h3 className="text-lg font-black uppercase tracking-tight" style={{ color: SAGE }}>Standard Yatra</h3>
              </div>
            </Reveal>
            <ol className="space-y-3">
              {STANDARD_ITINERARY.map((step, idx) => (
                <Reveal key={idx} direction="left" delay={idx * 60}>
                  <li className="p-4 rounded-xl space-y-2.5 group" style={{ backgroundColor: "rgba(244,239,227,0.02)", border: `1px solid ${FOREST_BORDER_SOFT}` }}>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono font-black px-2 py-0.5 rounded" style={{ backgroundColor: FOREST_CARD, color: "#c8cfc4", border: `1px solid ${FOREST_BORDER}` }}>{step.day}</span>
                      <h4 className="text-xs sm:text-sm font-black uppercase tracking-tight flex items-center gap-1.5" style={{ color: "#c8cfc4" }}>
                        📍 {step.route}
                      </h4>
                    </div>
                    <ul className="space-y-1 pl-1">
                      {step.bullets.map((b, bi) => (
                        <li key={bi} className="text-xs font-light leading-relaxed flex items-start gap-2" style={{ color: SAGE }}>
                          <span style={{ color: SAGE_DIM }} className="mt-0.5">•</span> {b}
                        </li>
                      ))}
                    </ul>
                    {step.stay && (
                      <p className="text-xs font-medium pt-1 flex items-center gap-1.5" style={{ color: "#c8cfc4" }}>
                        <span>{step.stayIcon}</span> {step.stay}
                      </p>
                    )}
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>

          <div>
            <Reveal direction="right">
              <div className="flex items-center gap-2 pb-2 mb-5" style={{ borderBottom: `1px solid ${FOREST_BORDER}` }}>
                <Gem className="w-5 h-5" style={{ color: GOLD }} />
                <h3 className="text-lg font-black uppercase tracking-tight" style={{ color: IVORY }}>Premium Expedition</h3>
              </div>
            </Reveal>
            <ol className="space-y-3">
              {PREMIUM_ITINERARY.map((step, idx) => (
                <Reveal key={idx} direction="right" delay={idx * 60}>
                  <li className="p-4 rounded-xl space-y-2.5 group" style={{ backgroundColor: FOREST_CARD, border: `1px solid ${FOREST_BORDER}` }}>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono font-black px-2 py-0.5 rounded" style={{ background: GOLD, color: FOREST }}>{step.day}</span>
                      <h4 className="text-xs sm:text-sm font-black uppercase tracking-tight flex items-center gap-1.5" style={{ color: IVORY }}>
                        📍 {step.route}
                      </h4>
                    </div>
                    <ul className="space-y-1 pl-1">
                      {step.bullets.map((b, bi) => (
                        <li key={bi} className="text-xs font-light leading-relaxed flex items-start gap-2" style={{ color: SAGE }}>
                          <span className="mt-0.5" style={{ color: "rgba(217,154,43,0.6)" }}>•</span> {b}
                        </li>
                      ))}
                    </ul>
                    {step.stay && (
                      <p className="text-xs font-medium pt-1 flex items-center gap-1.5" style={{ color: "#e8e2d3" }}>
                        <span>{step.stayIcon}</span> {step.stay}
                      </p>
                    )}
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════
          WHO IS THIS FOR + WHY CHOOSE — warm ivory panel
      ══════════════════════════════ */}
      <section className="relative py-20 md:py-28 px-4 overflow-hidden" style={{ backgroundColor: IVORY_WARM, borderTop: `1px solid rgba(10,18,10,0.06)`, borderBottom: `1px solid ${FOREST_BORDER_SOFT}` }} id="target-groups">
        <AmbientBackground variant="light" />
        <div className="relative max-w-6xl mx-auto space-y-16">
          <div>
            <Reveal className="text-center max-w-2xl mx-auto mb-10 space-y-2">
              <span className="text-xs font-black uppercase tracking-widest" style={{ color: GOLD_SOFT }}>Intelligent Allocation</span>
              <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight" style={{ color: FOREST }}>🎯 Who Is This Package For?</h2>
            </Reveal>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {WHO_FOR.map((item, idx) => (
                <Reveal key={idx} delay={idx * 60}>
                  <div className="rounded-xl p-4 flex items-start gap-3" style={{ backgroundColor: IVORY_CARD, border: "1px solid rgba(10,18,10,0.07)" }}>
                    <span className="text-xl leading-none">{item.icon}</span>
                    <p className="text-xs font-light leading-relaxed" style={{ color: "#3a423a" }}>{item.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div>
            <Reveal className="text-center max-w-2xl mx-auto mb-10 space-y-2">
              <span className="text-xs font-black uppercase tracking-widest" style={{ color: GOLD_SOFT }}>The GoTrek Difference</span>
              <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight" style={{ color: FOREST }}>🌟 Why Choose This Package?</h2>
            </Reveal>
            <div className="grid md:grid-cols-2 gap-6">
              <Reveal direction="left">
                <div className="p-6 rounded-2xl space-y-3" style={{ backgroundColor: IVORY_CARD, border: "1px solid rgba(10,18,10,0.07)" }}>
                  <h3 className="text-base font-black uppercase flex items-center gap-2 mb-2" style={{ color: FOREST }}>
                    <Info className="w-4 h-4" style={{ color: SAGE_DIM }} /> Standard Package
                  </h3>
                  {WHY_STANDARD.map((item, idx) => (
                    <p key={idx} className="text-xs font-light leading-relaxed flex items-start gap-2" style={{ color: "#5b6459" }}>
                      <span>✨</span> {item}
                    </p>
                  ))}
                </div>
              </Reveal>
              <Reveal direction="right">
                <div className="rounded-2xl p-6 space-y-3" style={{ backgroundColor: IVORY_CARD, border: "1px solid rgba(217,154,43,0.35)" }}>
                  <h3 className="text-base font-black uppercase flex items-center gap-2 mb-2" style={{ color: GOLD_SOFT }}>
                    <Sparkles className="w-4 h-4" style={{ color: GOLD }} /> Premium Package
                  </h3>
                  {WHY_PREMIUM.map((item, idx) => (
                    <p key={idx} className="text-xs font-light leading-relaxed flex items-start gap-2" style={{ color: FOREST }}>
                      <span>✨</span> {item}
                    </p>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════
          FAQ — dark forest
      ══════════════════════════════ */}
      <section className="py-20 md:py-28 px-4 max-w-4xl mx-auto" id="faq">
        <Reveal className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-xs font-black uppercase tracking-widest" style={{ color: GOLD }}>Common Questions</span>
          <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight flex items-center justify-center gap-2" style={{ color: IVORY }}>
            <HelpCircle className="w-7 h-7" style={{ color: GOLD }} /> Adi Kailash Yatra FAQs
          </h2>
        </Reveal>
        <div className="space-y-3">
          {FAQS.map((item, idx) => (
            <Reveal key={idx} delay={idx * 40}>
              <div
                className="rounded-xl transition-all duration-300 overflow-hidden"
                style={{
                  border: `1px solid ${openFaq === idx ? "rgba(217,154,43,0.4)" : FOREST_BORDER_SOFT}`,
                  background: openFaq === idx ? "rgba(217,154,43,0.03)" : "rgba(244,239,227,0.015)",
                }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 p-5 text-left cursor-pointer"
                >
                  <span className="text-sm font-bold leading-snug" style={{ color: IVORY }}>{item.q}</span>
                  <ChevronDown
                    className="w-4 h-4 shrink-0 transition-transform duration-300"
                    style={{ color: GOLD, transform: openFaq === idx ? "rotate(180deg)" : "rotate(0)" }}
                  />
                </button>
                <div style={{
                  maxHeight: openFaq === idx ? "300px" : "0",
                  opacity: openFaq === idx ? 1 : 0,
                  overflow: "hidden",
                  transition: "max-height 0.4s cubic-bezier(0.22,1,0.36,1), opacity 0.3s ease",
                }}>
                  <p className="px-5 pb-5 text-xs font-light leading-relaxed" style={{ color: SAGE }}>{item.a}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════
          INTERNAL LINKS
      ══════════════════════════════ */}
      <section className="py-12 px-4 max-w-6xl mx-auto" style={{ borderTop: `1px solid ${FOREST_BORDER_SOFT}` }} id="related">
        <Reveal>
          <h2 className="text-xs font-black uppercase tracking-widest mb-5" style={{ color: GOLD }}>Explore More</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { label: "Book This Yatra", href: "/booking?trip=adi-kailash" },
              { label: "Browse Destinations", href: "/destinations" },
            ].map((link) => (
              <Link key={link.href} href={link.href}
                className="p-4 rounded-xl transition-all text-xs font-semibold uppercase tracking-wide flex items-center justify-between"
                style={{ backgroundColor: "rgba(244,239,227,0.02)", border: `1px solid ${FOREST_BORDER_SOFT}`, color: "#c8cfc4" }}>
                {link.label} <ChevronRight className="w-3.5 h-3.5 shrink-0" />
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ══════════════════════════════
          FINAL CTA
      ══════════════════════════════ */}
      <section className="py-28 md:py-36 px-4 text-center relative overflow-hidden">
        <Image src="/gallery/adi-kailash4.webp" alt="" fill aria-hidden="true" className="object-cover opacity-10" sizes="100vw" />
        <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at center, rgba(217,154,43,0.06), transparent 70%)` }} />
        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <Reveal direction="up">
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight leading-none" style={{ color: IVORY }}>
              Begin Your Sacred Himalayan Journey
            </h2>
          </Reveal>
          <Reveal direction="up" delay={100}>
            <p className="text-xs sm:text-sm max-w-xl mx-auto font-light leading-relaxed" style={{ color: SAGE }}>
              Batch sizes for the 2026 Adi Kailash &amp; Om Parvat Yatra are strictly regulated under ITBP checkpost quotas. Reserve your slot today with GoTrek Travels — KMVN Approved, IMF Certified.
            </p>
          </Reveal>
          <Reveal direction="up" delay={180}>
            <div className="flex flex-wrap gap-3 items-center justify-center pt-4 max-w-md mx-auto">
              <a href="tel:+917248285767"
                className="w-full sm:w-auto px-6 py-4 font-black text-xs uppercase tracking-widest rounded-xl flex items-center justify-center gap-2 shadow-xl transition-all hover:opacity-90"
                style={{ background: `linear-gradient(135deg,${GOLD},${GOLD_DARK})`, boxShadow: "0 8px 30px rgba(217,154,43,0.3)", color: FOREST }}>
                <PhoneCall className="w-4 h-4" /> +91 72482 85767
              </a>
              <a href="mailto:mail@gotrektravels.com"
                className="w-full sm:w-auto px-6 py-4 font-black text-xs uppercase tracking-widest rounded-xl flex items-center justify-center gap-2 transition-all"
                style={{ backgroundColor: FOREST_CARD, border: `1px solid ${FOREST_BORDER}`, color: IVORY }}>
                Email Operations
              </a>
            </div>
          </Reveal>
          <Reveal delay={260}>
            <p className="pt-4 text-[10px] font-mono tracking-widest uppercase" style={{ color: SAGE_DIM }}>
              Uttarakhand Tourism Approved · UDYAM-UK-090011014 · GST: 05ASRPT8405H1Z9
            </p>
          </Reveal>
        </div>
      </section>

      {/* ══════════════════════════════
          MOBILE STICKY BAR
      ══════════════════════════════ */}
      <div className="fixed bottom-0 inset-x-0 z-50 py-3 px-4 flex items-center justify-between md:hidden shadow-2xl"
        style={{ background: "rgba(10,18,10,0.96)", backdropFilter: "blur(14px)", borderTop: `1px solid ${FOREST_BORDER}` }}>
        <div>
          <p className="text-[8px] font-mono font-bold uppercase tracking-wider" style={{ color: SAGE_DIM }}>Adi Kailash Yatra 2026</p>
          <p className="text-xs font-black" style={{ color: GOLD }}>From ₹28,000 per person</p>
        </div>
        <div className="flex gap-2">
          <a href="tel:+917248285767" aria-label="Call GoTrek Travels"
            className="p-2.5 rounded-lg flex items-center"
            style={{ backgroundColor: FOREST_CARD, border: `1px solid ${FOREST_BORDER}`, color: IVORY }}>
            <PhoneCall className="w-4 h-4" />
          </a>
          <a href="https://wa.me/917248285767?text=Hi%20GoTrek%2C%20I%20want%20to%20book%20Adi%20Kailash%20%26%20Om%20Parvat%20Yatra%202026"
            className="px-4 py-2.5 text-white font-black text-[10px] uppercase tracking-widest rounded-lg flex items-center gap-1 transition-all"
            style={{ background: "#16a34a" }}>
            WhatsApp
          </a>
        </div>
      </div>

    </main>
  );
}