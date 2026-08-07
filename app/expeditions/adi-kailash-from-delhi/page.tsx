"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Head from 'next/head';
import {
  Calendar, MapPin, Users, ShieldCheck, Check,
  ArrowRight, HeartPulse, FileText, Activity,
  Mountain, Compass, Shield, Info, HelpCircle,
  ChevronLeft, ChevronRight, ChevronDown, Phone,
  Mail, Instagram, Youtube, Globe, BadgeCheck,
  Zap, Clock, Star, MessageCircleQuestion, Thermometer,
  Footprints, Wifi, Utensils, Tent, Camera
} from 'lucide-react';

// ═══════════════════════════════════════════════════════════════
// CMS DATA LAYER — 2026 DELHI OVERLAND ROUTE & KEYWORDS
// ═══════════════════════════════════════════════════════════════
const CMS = {
  // ── SEO & HIGH-VOLUME KEYWORDS ───────────────────────────────
  seo: {
    title: "Adi Kailash Yatra Package from Delhi 2026 | Delhi to Om Parvat Tour",
    description: "Book complete 8-Day Adi Kailash Yatra from Delhi. Direct overland route via Kathgodam & Pithoragarh to Vyas Valley. Includes Inner Line Permits, high-altitude 4x4 fleet, medical oxygen, and native Kumaoni homestays. Secure your 2026 batch seat.",
    keywords: "Adi Kailash Yatra from Delhi, Delhi to Adi Kailash package price 2026, Delhi to Om Parvat tour, Adi Kailash tour package from Delhi, Delhi to Pithoragarh road trip, Kathgodam to Dharchula taxi, Adi Kailash route map from Delhi, Delhi to Dharchula bus service, Chota Kailash yatra cost 2026, Om Parvat view from Nabhidhang, Parvati Kund holy dip, Gunji village homestay, Bheem ki kheti history, Kainchi Dham route from Delhi, Kumaon border line expedition",
    canonical: "https://gotrektravels.com/expeditions/adi-kailash",
    ogImage: "/gallery/adi-kailash-og.jpg",
    twitterHandle: "@GoTrekTravels",
    schema: {
      "@context": "https://schema.org",
      "@type": "TouristTrip",
      "name": "Adi Kailash & Om Parvat Yatra from Delhi 2026",
      "description": "8-Day sacred high-altitude overland expedition from Delhi to Adi Kailash (14,731ft) and Om Parvat via the Kumaon border frontier.",
      "touristType": ["Pilgrimage", "Overland Adventure", "Cultural Tour"],
      "itinerary": { "@type": "ItemList", "numberOfItems": 8 },
      "provider": {
        "@type": "TravelAgency",
        "name": "Gotrek Travels",
        "url": "https://gotrektravels.com",
        "telephone": "+91-7617561066",
        "address": { "@type": "PostalAddress", "addressLocality": "Pithoragarh", "addressRegion": "Uttarakhand", "addressCountry": "IN" }
      },
      "offers": {
        "@type": "Offer",
        "price": "35000",
        "priceCurrency": "INR",
        "availability": "https://schema.org/LimitedAvailability",
        "validFrom": "2026-01-01",
        "validThrough": "2026-10-31"
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "89",
        "bestRating": "5"
      }
    },
    faqSchema: {
      "@context": "https://schema.org",
      "@type": "FAQPage"
    }
  },

  // ── HERO ─────────────────────────────────────────────────────
  hero: {
    eyebrow: "Delhi Overland Series 2026",
    headline: "ADI KAILASH",
    subheadline: "& Om Parvat yatra from Delhi",
    tagline: "14,731ft · Kumaon Border Frontier · Restricted Trans-Himalayan Zone",
    description: "An epic 8-day sacred traverse from the National Capital directly into the high Vyas Valley. Experience Kainchi Dham's stillness, the holy waters of Parvati Kund, and the natural cosmic signature ॐ of Om Parvat. Native 4x4 fleet, guaranteed permits, and zero agents.",
    image: "/gallery/adi-kailash.webp",
    badges: [
      { icon: Activity, text: "Medical-Grade O₂ Support" },
      { icon: MapPin, text: "Kumaon Frontier Zone" },
      { icon: ShieldCheck, text: "ILP + PAP Managed" },
      { icon: Star, text: "4.9 · 89 Reviews" }
    ]
  },

  // ── STATS ────────────────────────────────────────────────────
  stats: [
    { icon: "Compass", label: "Transit Fleet", value: "Native 4×4 Convoy", sub: "Altitude-tuned overland units" },
    { icon: "Mountain", label: "Peak Altitude", value: "14,731 FT", sub: "Chota Kailash Base Summit" },
    { icon: "Shield", label: "Safety Grid", value: "O₂ Saturation Check", sub: "Daily medical tracking" },
    { icon: "Users", label: "Ground Status", value: "100% Native", sub: "Direct Pithoragarh Operations" }
  ],

  // ── BATCHES (2026 SEASON) ────────────────────────────────────
  batches: [
    { id: 1, startDate: new Date(2026, 4, 15), endDate: new Date(2026, 4, 22), label: "May 15 — May 22", status: "Filling Fast" as const, seats: 4, price: "₹35,000" },
    { id: 2, startDate: new Date(2026, 5, 2),  endDate: new Date(2026, 5, 9),  label: "June 02 — June 09", status: "Open" as const,         seats: 12, price: "₹35,000" },
    { id: 3, startDate: new Date(2026, 5, 18), endDate: new Date(2026, 5, 25), label: "June 18 — June 25", status: "Open" as const,         seats: 10, price: "₹35,000" },
    { id: 4, startDate: new Date(2026, 8, 10), endDate: new Date(2026, 8, 17), label: "Sept 10 — Sept 17", status: "Sold Out" as const,     seats: 0,  price: "₹35,000" },
    { id: 5, startDate: new Date(2026, 9, 1),  endDate: new Date(2026, 9, 8),  label: "Oct 01 — Oct 08",  status: "Open" as const,         seats: 14, price: "₹35,000" }
  ],

  // ── 8-DAY DETAILED ITINERARY ─────────────────────────────────
  itinerary: [
    { day: "01", title: "Escape the Plains", loc: "Delhi → Kathgodam / Bhimtal", metric: "280 km", duration: "7h drive",
      desc: "Depart from Delhi early morning. Leave the chaos of the NCR capital behind as you cruise through the plains of UP into the foothills of Kumaon. Check into your mountain transit stay in Bhimtal/Kathgodam for gear checks and group briefing." },
    { day: "02", title: "The Spiritual Ascent", loc: "Kathgodam → Kainchi Dham → Pithoragarh", metric: "200 km", duration: "7h drive",
      desc: "Stop at the world-renowned Kainchi Dham Ashram—the spiritual refuge of Neem Karoli Baba. Seek blessings before stopping at the bell-covered corridors of Chitai Golu Devta Temple. Wind upwards through deep pine valleys into Pithoragarh, the sovereign valley of Eastern Kumaon." },
    { day: "03", title: "Deep into the Mahakali Gorge", loc: "Pithoragarh → Dharchula", metric: "95 km", duration: "4h drive",
      desc: "Navigate down alongside the roaring Mahakali River forming the high-security border between India and Nepal. Arrive at the international border outpost of Dharchula. Submit documents to our desk for the immediate processing of administrative clearances." },
    { day: "04", title: "The Frontier Lockdown & Clearances", loc: "Dharchula — Administrative", metric: "915m", duration: "Full day rest",
      desc: "Mandatory administrative rest phase. Our on-ground team takes care of your Inner Line Permits (ILP) and Protected Area Permits (PAP) at the SDM office, while you clear the mandatory high-altitude physical fitness checkup at the government medical block." },
    { day: "05", title: "The High-Altitude 4x4 Push", loc: "Dharchula → Chhialekh → Gunji", metric: "80 km", duration: "6h 4×4 haul",
      desc: "Climb into our native, high-clearance 4×4 fleet. Cross the dramatic vertical rock features of Hathi Parvat to break out onto the hanging meadows of the Chhialekh Plateau. Cross military checkpoints into Gunji Village, an ancient settlement of the Bhotiya tribe at 10,500ft." },
    { day: "06", title: "The Mirror Lake & Mythological Farmlands", loc: "Gunji → Jolingkong → Adi Kailash Base", metric: "30 km", duration: "4h trek/drive",
      desc: "Push up to Jolingkong to face the sheer west wall of Adi Kailash (14,731ft). Take a holy dip in the crystal waters of Parvati Kund and marvel at Bheem ki Kheti—mysterious stone-terraced crop ridges built in the thin alpine air by the Pandavas during exile." },
    { day: "07", title: "The Cosmic Text", loc: "Gunji → Nabhidhang → Om Parvat → Dharchula", metric: "110 km", duration: "7h descent",
      desc: "Stand at the Nabhidhang border outpost at dawn to look upon the tri-nation frontier. Witness the black rock face of Om Parvat, where snow accumulates perfectly into the sacred syllable ॐ. Descend the valley back to the safety of Dharchula for your completion certificate." },
    { day: "08", title: "Return to the Capital", loc: "Dharchula → Kathgodam → Delhi", metric: "570 km", duration: "14h marathon",
      desc: "An early exit from the mountains. Trace the Kumaon highway back down to the plains, connecting back to Delhi by late evening. Your sacred cross-border Himalayan expedition is officially complete." }
  ],

  // ── INCLUSIONS ───────────────────────────────────────────────
  inclusions: [
    "Complete Border Infrastructure Clearance (ILP + PAP)",
    "Government Medical Board & Fitness Coordination",
    "Native 4×4 Mountain Fleet (Fuel + Border Levies)",
    "Twin-Sharing Himalayan Stays & Alpine Dome Huts",
    "100% Organic Vegetarian Pahadi Meals",
    "High-Altitude Emergency Kit (Oxygen + Oximeters)",
    "Bilingual Pithoragarh Native Mountain Guides",
    "GST & Border Checkpoint Taxes Included"
  ],
  exclusions: [
    "Personal Ride Logistics up to Kathgodam/Delhi starting point",
    "High-Altitude Evacuation Insurance",
    "Personal Thermal Layouts and Technical Trekking Poles",
    "Porter/Mule Charges for Personal Luggage"
  ],

  // ── GEAR ─────────────────────────────────────────────────────
  gear: [
    { cat: "Thermal Insulation", icon: Thermometer, items: ["Down Comfort Parka (-10°C rated)", "Thermal Merino Skin Layers ×2", "Wind-Resistant Outer Hardshell", "Heavy Fleece Layer"] },
    { cat: "Footwear Technicals", icon: Footprints, items: ["High-Ankle Trekking Shells (Waterproof)", "Deep-Lug Grip Microspikes", "Thermolite Heavy Loops ×4 pairs", "Anti-Debris Gaiters"] },
    { cat: "Medical Framework", icon: HeartPulse, items: ["Diamox Course (As directed)", "Personal SpO₂ Tracker Monitor", "Broad-Spectrum Sun Block SPF 50+", "High-Moisture Barrier Creams"] },
    { cat: "Utility Gear", icon: Camera, items: ["30L Lightweight Trail Pack", "UV400 Glare Sunglasses", "Vacuum Steel Flask (1L)", "Tactical Headlamp + Cell Bank"] }
  ],

  // ── COMPLIANCE ───────────────────────────────────────────────
  compliance: {
    docs: [
      { name: "Inner Line Permit (ILP)", note: "Processed at SDM Office Dharchula — Handled by us" },
      { name: "Protected Area Permit (PAP)", note: "Military border validation certificate" },
      { name: "Original Aadhaar Card", note: "Must have identical details + 5 Hardcopies" },
      { name: "Indemnity Bond Document", note: "To be completed at our briefing center" }
    ],
    biometrics: [
      { vital: "Systemic Blood Pressure", threshold: "Strictly below 140/90 mmHg" },
      { vital: "Ambient SpO₂ Target", threshold: "Baseline minimum of 90%" },
      { vital: "Registered MD Fitness Form", threshold: "Certified within 30 days of launch" },
      { vital: "Lab Blood Profile Copy", threshold: "Signed by an authorized facility" }
    ]
  },

  // ── FAQS ──────────────────────────────────────────────────────
 
  faqs: [
    {
      category: "Transit & Overland Logistics",
      icon: "Compass",
      items: [
        {
          q: "How does the route map work from Delhi for the Adi Kailash Yatra?",
          a: "The expedition spans an 8-day route loop. We depart from Delhi across the inner plains to hit the base station at Kathgodam. From there, we navigate upwards into the Kumaon interior through Pithoragarh and onwards to the border hub of Dharchula. Beyond Dharchula, the restricted military terrain requires our specialized native 4x4 fleet."
        },
        {
          q: "Can I bring my own motorcycle or private car directly from Delhi?",
          a: "Private cars and motorcycles from Delhi are permitted only up to the Dharchula security checkpoint. The remaining mountain road across Chhialekh, Gunji, and Nabhidhang is highly rugged, prone to severe tyre wear, and requires strict Inner Line clearance. For security and reliability, travelers transition to our local terrain-tuned 4x4 vehicles at Dharchula."
        },
        {
          q: "Where can I safely park my vehicle or bike in Dharchula or Pithoragarh?",
          a: "We provide secure, gated partnership parking spaces in both Pithoragarh and Dharchula for our overland clients driving down from Delhi or NCR. Your vehicle can remain stationed there for the 4-5 days you spend up in the high-altitude Vyas Valley zone under our care."
        },
        {
          q: "What is the best way to reach the Kathgodam assembly point from Delhi?",
          a: "The most seamless options are the overnight Ranikhet Express or the morning Shatabdi Express directly from New Delhi Railway Station (NDLS) to Kathgodam. Alternatively, many travelers utilize overnight sleeper buses from Anand Vihar ISBT, arriving just in time for our morning 4x4 fleet assembly."
        }
      ]
    },
    {
      category: "Permits & Security Compliance",
      icon: "FileText",
      items: [
        {
          q: "What documentation does a Delhi resident need to submit?",
          a: "You must provide a valid government-issued Aadhaar Card, an MBBS-certified medical fitness report, a verified blood group chart, and recent passport-sized photos. Since we operate directly out of Pithoragarh, our administrative desk processes your paperwork directly at the Dharchula SDM office 15 days prior to deployment to ensure zero checkpoint friction."
        },
        {
          q: "Can OCI cardholders or foreign nationals join the Adi Kailash expedition?",
          a: "Under current border safety protocols issued by the Ministry of Home Affairs, the Inner Line Permit (ILP) and Protected Area Permit (PAP) for the Vyas Valley are strictly restricted to Indian citizens. Foreign nationals and OCI cardholders are currently not permitted past the Dharchula security checks."
        },
        {
          q: "Is a police verification certificate mandatory for the Inner Line Permit?",
          a: "Yes, a basic character validation or police verification clearance is a standard administrative attachment for the ILP process in border frontier zones. Our support team guides you through the online application step-by-step immediately after your batch slot allocation is verified."
        }
      ]
    },
    {
      category: "High Altitude Health & Support",
      icon: "HeartPulse",
      items: [
        {
          q: "How do you manage Acute Mountain Sickness (AMS) on the route?",
          a: "We maintain a rigorous altitude safety protocol. Our convoy units carry medical-grade oxygen sets, diagnostic pulse oximeters, and tactical first-aid gear. We run baseline SpO2 saturation checks every morning and evening at Gunji and Jolingkong, and our native crew is fully trained in rapid-descent emergency triage."
        },
        {
          q: "What happens if the medical board at Dharchula disqualifies me?",
          a: "Passing the physical screening at the Dharchula government medical block is legally non-negotiable for entering the restricted zone. If your vital health markers (such as extreme blood pressure spikes) prevent clearance, we provide a structured partial refund framework or allow you to transfer your seat equity to a future 2026 batch option."
        }
      ]
    },
    {
      category: "Stays & Food Infrastructure",
      icon: "Utensils",
      items: [
        {
          q: "What kind of stays are provided in high border villages like Gunji?",
          a: "In Pithoragarh and Dharchula, we use vetted, clean hospitality properties on a twin-sharing layout. Up in Gunji and Jolingkong, you stay in traditional, weather-fortified Bhotiya tribal homestays and lined alpine dome units. These are clean, rustic, and heavily equipped with insulated sleeping layers designed for sub-zero dips."
        },
        {
          q: "Is the food strictly vegetarian across the Vyas Valley run?",
          a: "Yes. In keeping with the spiritual parameters of the yatra, all meals are 100% pure vegetarian. We serve freshly prepared Kumaoni mountain cuisine—such as organic Gahat Dal, local red rice, Madua rotis, and hot vegetable broths—specifically balanced to assist with thermoregulation and easy digestion at high altitudes."
        }
      ]
    }
  ],

  reviews: { rating: "4.9", count: "89", years: "8+" }
};

const STATUS_CFG = {
  "Open":         { color: "#10b981", bg: "rgba(16,185,129,0.1)",  text: "#10b981",  ring: "#10b981" },
  "Filling Fast": { color: "#f59e0b", bg: "rgba(245,158,11,0.12)", text: "#f59e0b",  ring: "#f59e0b" },
  "Sold Out":     { color: "#64748b", bg: "rgba(100,116,139,0.1)", text: "#64748b",  ring: "#64748b" }
};
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DAYS_SHORT = ["Su","Mo","Tu","We","Th","Fr","Sa"];

// ═══════════════════════════════════════════════════════════════
// MAIN RENDER COMPONENT
// ═══════════════════════════════════════════════════════════════
export default function AdiKailashPage() {
  const [currentMonth, setCurrentMonth] = useState(4);
  const [currentYear, setCurrentYear]   = useState(2026);
  const [selectedBatch, setSelectedBatch] = useState<typeof CMS.batches[0] | null>(null);
  const [hoveredDate, setHoveredDate] = useState<Date | null>(null);
  const [openFaq, setOpenFaq] = useState<string | null>("0-0");
  const [activeCategory, setActiveCategory] = useState(0);

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('rv'); }),
      { threshold: 0.07, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll('.ru,.rl,.rr,.rs').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const daysInMonth  = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDay     = new Date(currentYear, currentMonth, 1).getDay();

  const calCells: (Date | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => new Date(currentYear, currentMonth, i + 1))
  ];

  const prevMonth = () => currentMonth === 0 ? (setCurrentMonth(11), setCurrentYear(y => y - 1)) : setCurrentMonth(m => m - 1);
  const nextMonth = () => currentMonth === 11 ? (setCurrentMonth(0), setCurrentYear(y => y + 1)) : setCurrentMonth(m => m + 1);

  const faqMainEntity = CMS.faqs.flatMap(cat =>
    cat.items.map(faq => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": { "@type": "Answer", "text": faq.a }
    }))
  );

  return (
    <>
      <Head>
        <title>{CMS.seo.title}</title>
        <meta name="description" content={CMS.seo.description} />
        <meta name="keywords" content={CMS.seo.keywords} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={CMS.seo.canonical} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={CMS.seo.title} />
        <meta property="og:description" content={CMS.seo.description} />
        <meta property="og:image" content={CMS.seo.ogImage} />
        <meta property="og:url" content={CMS.seo.canonical} />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(CMS.seo.schema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ ...CMS.seo.faqSchema, mainEntity: faqMainEntity }) }} />
      </Head>

      <main className="bg-[#F7F4EF] font-sans antialiased text-slate-900 selection:bg-amber-400 selection:text-slate-950 overflow-x-hidden">
        
        {/* HERO */}
        <section className="relative min-h-[90vh] flex items-end pb-20 px-6 overflow-hidden bg-slate-950" aria-label="Hero Container">
          <Image
            src={CMS.hero.image}
            alt="Adi Kailash overland mountain ridge tracking from Delhi to Pithoragarh"
            fill priority className="object-cover opacity-35"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/70 via-transparent to-transparent z-10" />

          <div className="absolute top-8 right-8 z-30 flex flex-col items-end gap-2">
            <div className="flex items-center gap-2 bg-amber-500/15 border border-amber-500/30 backdrop-blur-sm px-4 py-2 rounded-full">
              <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
              <span className="text-amber-300 text-[10px] font-black uppercase tracking-widest">2026 Direct Booking</span>
            </div>
          </div>

          <div className="relative max-w-7xl mx-auto w-full z-20 ru">
            <div className="flex items-center gap-4 mb-8">
              <span className="h-px w-14 bg-amber-500" />
              <span className="text-amber-400 font-black uppercase tracking-[0.5em] text-[10px]">{CMS.hero.eyebrow}</span>
            </div>
            <h1 className="font-black text-white uppercase tracking-tight leading-[0.82] mb-4" style={{ fontSize: "clamp(3.5rem, 12vw, 9rem)" }}>
              {CMS.hero.headline}
            </h1>
            <p className="text-white/25 font-light italic tracking-normal mb-8 leading-none" style={{ fontSize: "clamp(1.8rem, 6vw, 4.5rem)" }}>
              {CMS.hero.subheadline}
            </p>
            <p className="text-amber-400/80 text-xs font-black uppercase tracking-[0.3em] mb-8">{CMS.hero.tagline}</p>

            <div className="flex flex-col md:flex-row gap-6 items-start">
              <p className="text-slate-300 text-base md:text-lg max-w-lg font-medium border-l-4 border-amber-500 pl-5 leading-relaxed">
                {CMS.hero.description}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <Link href="/booking" className="flex items-center gap-3 bg-amber-500 text-slate-950 px-7 py-4 rounded-full font-black text-xs uppercase tracking-widest hover:bg-white transition-all duration-300 group">
                  Book 2026 Batch <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <a href="#calendar" className="flex items-center gap-3 bg-white/5 border border-white/20 text-white px-7 py-4 rounded-full font-black text-xs uppercase tracking-widest hover:bg-white/10 transition-all">
                  <Calendar size={14} /> View Dates
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* STATS BAR */}
        <section className="bg-slate-950 border-y border-white/5">
          <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/5">
            {CMS.stats.map((s, i) => (
              <div key={i} className="p-8 md:p-10 rs group">
                <p className="text-[9px] font-black uppercase tracking-[0.35em] text-amber-500/70 mb-2">{s.label}</p>
                <p className="text-xl md:text-2xl font-black text-white mb-1 group-hover:text-amber-400 transition-colors">{s.value}</p>
                <p className="text-[10px] text-slate-600 font-medium">{s.sub}</p>
              </div>
            ))}
          </div>
        </section>

        {/* OVERVIEW CONTENT */}
        <section className="max-w-7xl mx-auto px-6 py-24 md:py-36" aria-labelledby="about-heading">
          <div className="grid md:grid-cols-12 gap-16 items-start">
            <div className="md:col-span-4 rl">
              <div className="flex items-center gap-3 mb-6">
                <Info size={13} className="text-amber-600" />
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Expedition Core</span>
              </div>
              <h2 id="about-heading" className="text-3xl md:text-4xl font-black uppercase tracking-tight leading-[0.9] text-slate-900 mb-6">
                The Himalayan<br />Overland Link
              </h2>
              <div className="grid grid-cols-2 gap-4 mt-8">
                {[
                  { label: "Route Run", value: "~1,200 km" },
                  { label: "Duration", value: "8 Full Days" },
                  { label: "Target High", value: "14,731 ft" },
                  { label: "Group Split", value: "Max 14 Seats" }
                ].map((m, i) => (
                  <div key={i} className="bg-white border border-slate-100 p-4 rounded-2xl shadow-sm">
                    <p className="text-[9px] font-black uppercase tracking-widest text-amber-600 mb-1">{m.label}</p>
                    <p className="text-sm font-black text-slate-900">{m.value}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="md:col-span-8 rr">
              <p className="text-slate-600 text-base md:text-lg leading-relaxed mb-6 font-medium">
                Our **Adi Kailash Yatra from Delhi 2026** bypasses external brokers to deliver an uncompromised, native-managed overland circuit. Transitioning from the highway speed of the plains to the challenging paths of the inner Kumaon frontier, this layout blends rugged logistics with sacred discovery.
              </p>
              <p className="text-slate-500 text-base leading-relaxed">
                Every detail of the Vyas Valley boundary is managed by local drivers and guides who navigate the high-altitude terrain daily. From securing restricted permits at the Dharchula desk to coordinating backup support across mountain checkpoints, your safety and logistical footprint are structurally sound.
              </p>
            </div>
          </div>
        </section>

        {/* VISUAL GEOGRAPHY HOOKS */}
        <section className="bg-white py-24 px-6 border-t border-slate-100" aria-label="Visual Geography">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-3 mb-12 ru">
              <Compass size={13} className="text-amber-600" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Strictly on the Route: Isolated Landmarks</span>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              
              {/* POINT 1: KAINCHI DHAM */}
              <div className="rl flex flex-col bg-[#F7F4EF]/30 p-6 rounded-3xl border border-slate-100/50">
                <div className="relative w-full h-52 bg-slate-100 rounded-2xl overflow-hidden shadow-sm">
                  <Image 
                    src="/temples/kainchi.jpg" 
                    alt="Kainchi Dham Ashram Neem Karoli Baba route from Delhi" 
                    fill className="object-cover"
                  />
                </div>
                <h3 className="text-lg font-black uppercase mt-5 mb-2 text-slate-900">
                  <span className="text-amber-600 font-mono text-xs mr-1">01/</span> Kainchi Dham
                </h3>
                <p className="text-slate-600 text-xs md:text-sm leading-relaxed font-medium">
                  The primary spiritual stopover as you break away from the plains of Delhi. This quiet valley ashram of Neem Karoli Baba provides a calm moment of reflection before the high-altitude mountain climb begins.
                </p>
              </div>

              {/* POINT 2: DHARCHULA BORDER POST */}
              <div className="ru flex flex-col bg-[#F7F4EF]/30 p-6 rounded-3xl border border-slate-100/50">
                <div className="relative w-full h-52 bg-slate-100 rounded-2xl overflow-hidden shadow-sm">
                  <Image 
                    src="/gallery/dharchula-checkpoint.webp" 
                    alt="Dharchula border town administrative checkpoint Uttarakhand" 
                    fill className="object-cover"
                  />
                </div>
                <h3 className="text-lg font-black uppercase mt-5 mb-2 text-slate-900">
                  <span className="text-amber-600 font-mono text-xs mr-1">02/</span> Dharchula Checkpoint
                </h3>
                <p className="text-slate-600 text-xs md:text-sm leading-relaxed font-medium">
                  The final administrative gateway located along the roaring Mahakali River. This international border town serves as our base for processing mandatory physical fitness verifications and handling Inner Line Permits.
                </p>
              </div>

              {/* POINT 3: GUNJI VILLAGE */}
              <div className="rr flex flex-col bg-[#F7F4EF]/30 p-6 rounded-3xl border border-slate-100/50">
                <div className="relative w-full h-52 bg-slate-100 rounded-2xl overflow-hidden shadow-sm">
                  <Image 
                    src="/gallery/gunji-village.webp" 
                    alt="Gunji Village high altitude base camp Vyas Valley" 
                    fill className="object-cover"
                  />
                </div>
                <h3 className="text-lg font-black uppercase mt-5 mb-2 text-slate-900">
                  <span className="text-amber-600 font-mono text-xs mr-1">03/</span> Gunji Frontier Station
                </h3>
                <p className="text-slate-600 text-xs md:text-sm leading-relaxed font-medium">
                  Sitting high at 10,500 feet where the Kuthi and Kali rivers meet. Gunji provides a rugged base of traditional timber-framed Bhotiya homestays, ideal for necessary acclimatization nights.
                </p>
              </div>

              {/* POINT 4: OM PARVAT & NABHIDHANG */}
              <div className="rl flex flex-col bg-[#F7F4EF]/30 p-6 rounded-3xl border border-slate-100/50">
                <div className="relative w-full h-52 bg-slate-100 rounded-2xl overflow-hidden shadow-sm">
                  <Image 
                    src="/gallery/om-parvat1.webp" 
                    alt="Om Parvat mountain peak viewpoint Nabhidhang" 
                    fill className="object-cover"
                  />
                </div>
                <h3 className="text-lg font-black uppercase mt-5 mb-2 text-slate-900">
                  <span className="text-amber-600 font-mono text-xs mr-1">04/</span> Om Parvat (Nabhidhang)
                </h3>
                <p className="text-slate-600 text-xs md:text-sm leading-relaxed font-medium">
                  Viewed directly from the high security outpost at Nabhidhang. When snow settles into the natural fractures of this black rock mountain massif, it reveals the ancient cosmic symbol **ॐ** with striking accuracy.
                </p>
              </div>

              {/* POINT 5: KUTTI VILLAGE */}
              <div className="ru flex flex-col bg-[#F7F4EF]/30 p-6 rounded-3xl border border-slate-100/50">
                <div className="relative w-full h-52 bg-slate-100 rounded-2xl overflow-hidden shadow-sm">
                  <Image 
                    src="/gallery/kutti-village.webp" 
                    alt="Kutti Village historic stone homes route to Adi Kailash" 
                    fill className="object-cover"
                  />
                </div>
                <h3 className="text-lg font-black uppercase mt-5 mb-2 text-slate-900">
                  <span className="text-amber-600 font-mono text-xs mr-1">05/</span> Kutti Village
                </h3>
                <p className="text-slate-600 text-xs md:text-sm leading-relaxed font-medium">
                  The final inhabited community along the trail to the summit base. Known for its traditional stone-crafted homes and rich history tied directly to the Pandavas' legendary paths through the high terrain.
                </p>
              </div>

              {/* POINT 6: BHEEM KI KHETI */}
              <div className="rr flex flex-col bg-[#F7F4EF]/30 p-6 rounded-3xl border border-slate-100/50">
                <div className="relative w-full h-52 bg-slate-100 rounded-2xl overflow-hidden shadow-sm">
                  <Image 
                    src="/gallery/bheem-ki-kheti.webp" 
                    alt="Bheem ki Kheti ancient agricultural stone terraces" 
                    fill className="object-cover"
                  />
                </div>
                <h3 className="text-lg font-black uppercase mt-5 mb-2 text-slate-900">
                  <span className="text-amber-600 font-mono text-xs mr-1">06/</span> Bheem Ki Kheti
                </h3>
                <p className="text-slate-600 text-xs md:text-sm leading-relaxed font-medium">
                  Located along the valley floor just past Kutti. These distinct, giant stone-lined agricultural ridges are preserved perfectly in the thin air, marking historic mountain terracing efforts.
                </p>
              </div>

              {/* POINT 7: JOLLINGKONG CAMP */}
              <div className="rl flex flex-col bg-[#F7F4EF]/30 p-6 rounded-3xl border border-slate-100/50 lg:col-span-1">
                <div className="relative w-full h-52 bg-slate-100 rounded-2xl overflow-hidden shadow-sm">
                  <Image 
                    src="/gallery/jyolikong.webp" 
                    alt="Jollingkong base camp alternative dome huts" 
                    fill className="object-cover"
                  />
                </div>
                <h3 className="text-lg font-black uppercase mt-5 mb-2 text-slate-900">
                  <span className="text-amber-600 font-mono text-xs mr-1">07/</span> Jollingkong Base
                </h3>
                <p className="text-slate-600 text-xs md:text-sm leading-relaxed font-medium">
                  The primary high-altitude staging area located at 14,000+ feet. This final active outpost sits directly beneath the impressive west face of the main Adi Kailash peak.
                </p>
              </div>

              {/* POINT 8: PARVATI SAROVAR */}
              <div className="ru flex flex-col bg-[#F7F4EF]/30 p-6 rounded-3xl border border-slate-100/50 lg:col-span-1">
                <div className="relative w-full h-52 bg-slate-100 rounded-2xl overflow-hidden shadow-sm">
                  <Image 
                    src="/gallery/parvati-sarovar.webp" 
                    alt="Parvati Sarovar alpine lake base of Adi Kailash" 
                    fill className="object-cover"
                  />
                </div>
                <h3 className="text-lg font-black uppercase mt-5 mb-2 text-slate-900">
                  <span className="text-amber-600 font-mono text-xs mr-1">08/</span> Parvati Sarovar
                </h3>
                <p className="text-slate-600 text-xs md:text-sm leading-relaxed font-medium">
                  A pure, still alpine lake located near the base camp temple. It offers a pristine water surface that mirrors the towering snow geometry of Chota Kailash above it.
                </p>
              </div>

              {/* POINT 9: GAURI KUND */}
              <div className="rr flex flex-col bg-[#F7F4EF]/30 p-6 rounded-3xl border border-slate-100/50 lg:col-span-1">
                <div className="relative w-full h-52 bg-slate-100 rounded-2xl overflow-hidden shadow-sm">
                  <Image 
                    src="/gallery/gaurikund.webp" 
                    alt="Gauri Kund holy high altitude pond at Adi Kailash foot" 
                    fill className="object-cover"
                  />
                </div>
                <h3 className="text-lg font-black uppercase mt-5 mb-2 text-slate-900">
                  <span className="text-amber-600 font-mono text-xs mr-1">09/</span> Gauri Kund
                </h3>
                <p className="text-slate-600 text-xs md:text-sm leading-relaxed font-medium">
                  A high-altitude, glacial water body situated at the immediate base of the mountain massif. Surrounded by permanent snowfields, it marks the literal geographic end of the approach route.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* TIMELINE ITINERARY */}
        <section className="max-w-7xl mx-auto px-6 py-24 md:py-36" aria-label="Expedition Timeline">
          <div className="flex items-center gap-3 mb-16 ru">
            <Clock size={13} className="text-amber-600" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">The 8-Day Run Sequence</span>
          </div>
          <div className="relative border-l-2 border-slate-200 pl-6 ml-4 space-y-16">
            {CMS.itinerary.map((step, idx) => (
              <div key={idx} className="relative ru group">
                <div className="absolute -left-[35px] top-1 bg-amber-500 text-slate-950 font-black text-[10px] w-6 h-6 rounded-full flex items-center justify-center border-4 border-[#F7F4EF] shadow-sm">
                  {step.day}
                </div>
                <div className="grid md:grid-cols-4 gap-4 items-start">
                  <div>
                    <h4 className="font-black text-slate-900 text-lg uppercase leading-tight group-hover:text-amber-600 transition-colors">{step.title}</h4>
                    <p className="text-xs text-slate-400 font-bold mt-1 flex items-center gap-1"><MapPin size={10}/> {step.loc}</p>
                    <p className="text-[10px] text-amber-600 font-black tracking-wider uppercase mt-1">{step.metric} · {step.duration}</p>
                  </div>
                  <div className="md:col-span-3">
                    <p className="text-slate-600 text-sm md:text-base leading-relaxed font-medium">{step.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* INTERACTIVE CALENDAR */}
        <section id="calendar" className="bg-slate-950 text-white py-24 md:py-36 px-6 border-t border-white/5" aria-label="Interactive Booking Module">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-16 items-start">
            <div className="lg:col-span-5 rl">
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-amber-500 mb-4 block">Deployment Matrix</span>
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight leading-[0.9] mb-6">Select Your 2026 Batch</h2>
              <p className="text-slate-400 text-sm md:text-base leading-relaxed mb-8 font-medium">
                To manage security and border compliance, batches are restricted to 14 slots each. Use the map interface below to isolate open deployment dates.
              </p>
              
              <div className="space-y-3">
                {CMS.batches.map((b) => (
                  <button 
                    key={b.id} 
                    disabled={b.status === "Sold Out"}
                    onClick={() => setSelectedBatch(b)}
                    className={`w-full text-left p-5 rounded-2xl border transition-all flex items-center justify-between ${selectedBatch?.id === b.id ? 'border-amber-500 bg-amber-500/10' : 'border-white/10 bg-white/5 hover:bg-white/10'}`}
                  >
                    <div>
                      <p className="font-black text-sm uppercase text-white">{b.label}</p>
                      <p className="text-[10px] text-slate-400 mt-1">{b.seats} Seats Available</p>
                    </div>
                    <div className="text-right">
                      <span className="text-[9px] font-black uppercase px-2 py-1 rounded-md tracking-wider block mb-1" style={{ backgroundColor: STATUS_CFG[b.status].bg, color: STATUS_CFG[b.status].text }}>
                        {b.status}
                      </span>
                      <p className="text-xs font-black text-amber-400">{b.price}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* CALENDAR RENDERING ACCELERATOR */}
            <div className="lg:col-span-7 rr bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-sm">
              <div className="flex items-center justify-between mb-8">
                <h3 className="font-black text-sm uppercase tracking-widest">{MONTHS[currentMonth]} {currentYear}</h3>
                <div className="flex gap-2">
                  <button onClick={prevMonth} className="p-2 border border-white/10 rounded-xl hover:bg-white/5"><ChevronLeft size={16}/></button>
                  <button onClick={nextMonth} className="p-2 border border-white/10 rounded-xl hover:bg-white/5"><ChevronRight size={16}/></button>
                </div>
              </div>
              <div className="grid grid-cols-7 gap-2 text-center text-xs font-black text-slate-500 mb-4">
                {DAYS_SHORT.map((d, i) => <div key={i}>{d}</div>)}
              </div>
              <div className="grid grid-cols-7 gap-2">
                {calCells.map((date, idx) => {
                  if (!date) return <div key={idx} className="aspect-square" />;
                  const matched = CMS.batches.find(b => date >= b.startDate && date <= b.endDate);
                  const isStartBound = CMS.batches.find(b => date.toDateString() === b.startDate.toDateString());
                  const isEndBound = CMS.batches.find(b => date.toDateString() === b.endDate.toDateString());
                  
                  return (
                    <div 
                      key={idx}
                      className={`aspect-square flex flex-col items-center justify-center text-xs font-bold rounded-xl relative transition-all ${matched ? 'bg-amber-500 text-slate-950 font-black' : 'text-white/60 hover:bg-white/5'}`}
                    >
                      {date.getDate()}
                      {isStartBound && <span className="absolute bottom-1 w-1 h-1 bg-slate-950 rounded-full"/>}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* FAQS COMPONENT */}
        <section className="max-w-4xl mx-auto px-6 py-24 md:py-36" aria-label="FAQ Block">
          <div className="text-center mb-16 ru">
            <MessageCircleQuestion size={24} className="mx-auto text-amber-600 mb-4" />
            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight">FAQ Breakdown</h2>
          </div>
          <div className="space-y-4">
            {CMS.faqs.flatMap((cat, catIdx) => 
              cat.items.map((item, itemIdx) => {
                const key = `${catIdx}-${itemIdx}`;
                return (
                  <div key={key} className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm transition-all ru">
                    <button 
                      onClick={() => setOpenFaq(openFaq === key ? null : key)}
                      className="w-full text-left p-6 font-black text-sm md:text-base text-slate-900 flex justify-between items-center group"
                    >
                      <span className="pr-4 uppercase tracking-tight">{item.q}</span>
                      <ChevronDown size={16} className={`shrink-0 transition-transform ${openFaq === key ? 'rotate-180' : ''}`} />
                    </button>
                    {openFaq === key && (
                      <div className="px-6 pb-6 text-slate-500 text-sm md:text-base leading-relaxed font-medium border-t border-slate-50/50 pt-4">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </section>
      </main>
    </>
  );
}