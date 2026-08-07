"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Head from 'next/head';
import {
  Mountain, Users, ShieldCheck, MapPin, Wind,
  ArrowRight, Star, Coffee, BedDouble, HeartPulse,
  Waves, ThermometerSnowflake, Shovel, Shirt,
  Utensils, FileText, Stethoscope, Check,
  Calendar, ChevronLeft, ChevronRight, Compass, Timer, TreePine
} from 'lucide-react';

// ============================================================
// CMS DATA — edit this object to update all page content
// ============================================================
const PAGE_DATA = {
  meta: {
    title: "Panchachuli Base Camp Trek 2026 | Darma Valley Expedition | GoTrek",
    description: "7-day offbeat trek to Panchachuli Base Camp in Darma Valley, Uttarakhand. Explore the Rung tribal culture, Meola Glacier, and Indo-Tibetan frontier. Small group departures from May–October 2026. ₹25,000/person.",
    keywords: "Panchachuli Base Camp Trek 2026, Darma Valley trek, Rung tribe, Meola Glacier, Dharchula trek, Uttarakhand offbeat, Inner Line Permit trek, GoTrek",
    canonical: "https://www.gotrek.in/darma-valley",
    ogImage: "/gallery/darma-valley.jpg",
  },
  hero: {
    badge: "Offbeat Kumaon Series",
    heading: "DARMA",
    subheading: "Valley",
    tagline: "A 7-day high-altitude odyssey into the heart of the Panchachuli range — the last frontier of Kumaon.",
  },
  stats: [
    { label: "Trek Grade",    value: "Moderate",  icon: "Mountain" },
    { label: "Peak Altitude", value: "4,260M",    icon: "Wind" },
    { label: "Community",     value: "Rung Tribe", icon: "Users" },
    { label: "Season",        value: "May — Oct", icon: "Star" },
  ],
  overview: {
    heading: "The Last Frontier of Kumaon",
    body1: "Tucked away in the easternmost corner of Uttarakhand, the Darma Valley is a geographical masterpiece where the Dhauliganga River carves a path between the colossal Himalayas and the borders of Tibet and Nepal. This is the ancestral home of the Rung people — one of India's most isolated Himalayan communities.",
    body2: "Unlike commercial trails, Darma offers a raw, unfiltered encounter with nature. From the coniferous forests of Dharchula to the stark, glacial moraines of Panchachuli Base Camp, five jagged peaks pierce the sky at over 6,000 meters — sacred, wild, and entirely yours.",
  },
  batches: [
    { id: 1, startDate: "2026-05-10", endDate: "2026-05-16", label: "May 10 — May 16",  status: "Filling Fast", seats: 4  },
    { id: 2, startDate: "2026-06-07", endDate: "2026-06-13", label: "June 07 — June 13", status: "Open",         seats: 14 },
    { id: 3, startDate: "2026-07-05", endDate: "2026-07-11", label: "July 05 — July 11", status: "Open",         seats: 12 },
    { id: 4, startDate: "2026-08-02", endDate: "2026-08-08", label: "Aug 02 — Aug 08",   status: "Limited",      seats: 3  },
    { id: 5, startDate: "2026-09-06", endDate: "2026-09-12", label: "Sept 06 — Sept 12", status: "Open",         seats: 10 },
    { id: 6, startDate: "2026-10-04", endDate: "2026-10-10", label: "Oct 04 — Oct 10",   status: "Open",         seats: 14 },
  ],
  pricing: {
    amount: "₹25,000",
    label: "Per Traveler • Local Direct",
    includes: ["All-Terrain 4x4 Support", "Dantu Village Homestays", "Inner Line Permits", "Local Rung Guides"],
  },
  itinerary: [
    { day: 1, title: "The Kumaon Traverse",      subtitle: "Kathgodam to Pithoragarh", alt: "1,814m", desc: "A 190km drive through ancient pine forests and the temple architecture of Jageshwar. We settle into the 'Little Kashmir' of the East.", highlight: "Gateway to the High Himalayas" },
    { day: 2, title: "The Kali River Gorge",     subtitle: "Pithoragarh to Dharchula",   alt: "915m",   desc: "Descend into the dramatic valley of the Kali River, tracing the border of Nepal. Today we finalize the Inner Line Permits.", highlight: "Border Culture Immersion" },
    { day: 3, title: "Road to the Last Frontier",subtitle: "Dharchula to Dantu",          alt: "2,680m", desc: "A rugged 4x4 journey through the Dhauliganga gorge. Witness the landscape transform from lush green to high-altitude alpine.", highlight: "Deep Gorge Landscapes" },
    { day: 4, title: "Heart of the Rung",        subtitle: "Dantu & Dugtu Exploration",   alt: "2,900m", desc: "A day for acclimatization and cultural immersion. Stay in traditional stone-carved homestays in the most beautiful villages of the valley.", highlight: "Rung Heritage Sites" },
    { day: 5, title: "The Five Peaks Apex",      subtitle: "Panchachuli Base Camp Trek",  alt: "4,260m", desc: "A 4km moderate hike to the Meola Glacier. Stand at the zero point of the five legendary peaks where the Pandavas cooked their last meal.", highlight: "13,970 ft Elevation" },
    { day: 6, title: "Forbidden Valley Walk",    subtitle: "Tidang & Go Exploration",     alt: "3,100m", desc: "Explore the last outposts of India. Visit Tidang and witness the ancient weaving arts still practiced by the valley's elders.", highlight: "Indo-Tibetan Frontier" },
    { day: 7, title: "Return to Dharchula",      subtitle: "The Scenic Descent",          alt: "915m",   desc: "Trace your steps back through the valley, stopping at hidden glacial waterfalls and high-altitude meadows for final photos.", highlight: "Expedition Wrap-up" },
  ],
  essentials: [
    { title: "Rung Meal Plan",   items: ["Local Satvik Diet", "Salt-Butter Tea (Jya)", "Buckwheat Pancakes", "Organic Himalayan Dal"], icon: "Utensils" },
    { title: "Layering Guide",   items: ["3-Layer System", "Thermal Base Layer", "Heavy Down Jacket", "Gore-Tex Shell"],              icon: "Shirt" },
    { title: "Medical Protocol", items: ["Physical Fitness", "MBBS Medical Form", "Blood Group Report", "Oxygen Saturation"],         icon: "Stethoscope" },
    { title: "Border Permits",   items: ["Inner Line Permit", "Aadhar Card Copy", "4 Passport Photos", "Police Verification"],        icon: "FileText" },
  ],
  highlights: [
    { icon: "BedDouble",  title: "Dantu Stone-Houses",  body: "Stay in traditional Rung architecture — homes built with hand-carved stone and wood, designed for the high-altitude chill." },
    { icon: "Coffee",     title: "Rung Gastronomy",      body: "Taste the valley's soul through salt-butter tea (Jya) and organic honey harvested from the Meola cliffs." },
    { icon: "HeartPulse", title: "Glacial Safety",       body: "Proximity to the Meola Glacier requires expertise. Our guides carry oxygen reserves for all Base Camp attempts." },
  ],
  faq: [
    { q: "Is Darma Valley suitable for beginners?", a: "Darma Valley is graded Moderate. Participants should be able to walk 8–12km daily and have basic fitness. No prior trek experience required." },
    { q: "What permits are needed for the trek?", a: "An Inner Line Permit (ILP) is mandatory as Darma lies in a restricted border zone. We handle all permit processing at Dharchula on Day 2." },
    { q: "What is the best season for Panchachuli Base Camp?", a: "May–June and September–October offer the clearest glacier views. July–August is monsoon-affected but the valley remains lush and vibrant." },
    { q: "Are the Rung villages open to tourists?", a: "Yes. The Rung people warmly welcome respectful visitors. Our local guides ensure culturally sensitive interactions and direct community benefit." },
    { q: "What wildlife can I expect in Darma Valley?", a: "The valley is home to snow leopards, Himalayan tahr, musk deer, and over 200 bird species including the endangered Himalayan monal." },
    { q: "What is included in the ₹25,000 package?", a: "All-terrain 4x4 transport, Rung homestays, all meals, Inner Line Permits, and licensed local guides. Flights and personal gear are excluded." },
  ],
  schema: {
    "@context": "https://schema.org/",
    "@type": "TouristTrip",
    "name": "Panchachuli Base Camp Trek — Darma Valley Expedition 2026",
    "description": "7-day offbeat trek to Panchachuli Base Camp in the Darma Valley, Uttarakhand. Explore Rung tribal culture, Meola Glacier, and India's Indo-Tibetan frontier.",
    "touristType": ["Adventure Traveler", "Cultural Traveler", "Pilgrim"],
    "itinerary": [],
    "offers": {
      "@type": "Offer",
      "priceCurrency": "INR",
      "price": "25000",
      "availability": "https://schema.org/InStock",
      "validFrom": "2026-01-01",
    },
    "provider": {
      "@type": "LocalBusiness",
      "name": "GoTrek Travels",
      "address": { "@type": "PostalAddress", "addressLocality": "Pithoragarh", "addressRegion": "Uttarakhand", "addressCountry": "IN" },
      "areaServed": "Kumaon Himalayas",
    },
  },
};

// Status styles
const STATUS: { [key: string]: { color: string; bg: string; label: string } } = {
  "Open":         { color: "#3b82f6", bg: "rgba(59,130,246,0.1)",   label: "Open"         },
  "Filling Fast": { color: "#f59e0b", bg: "rgba(245,158,11,0.12)",  label: "Filling Fast" },
  "Limited":      { color: "#ef4444", bg: "rgba(239,68,68,0.1)",    label: "Limited"      },
  "Sold Out":     { color: "#64748b", bg: "rgba(100,116,139,0.1)",  label: "Sold Out"     },
};

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DAYS_S  = ["S","M","T","W","T","F","S"];

function parseBatch(b: typeof PAGE_DATA.batches[number]) {
  const [sy,sm,sd] = b.startDate.split('-').map(Number);
  const [ey,em,ed] = b.endDate.split('-').map(Number);
  return { ...b, startDate: new Date(sy, sm-1, sd), endDate: new Date(ey, em-1, ed) };
}

export default function DarmaValleyPage() {
  const batches = PAGE_DATA.batches.map(parseBatch);

  const [month, setMonth] = useState(4); // May
  const [year,  setYear]  = useState(2026);
  const [sel,   setSel]   = useState<typeof batches[number] | null>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('reveal-active'); }),
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll('.reveal-up,.reveal-scale,.reveal-left,.reveal-right').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Calendar helpers
  function prevMonth() { if (month===0){setMonth(11);setYear(y=>y-1);}else setMonth(m=>m-1); }
  function nextMonth() { if (month===11){setMonth(0);setYear(y=>y+1);}else setMonth(m=>m+1); }
  function daysIn(y: number,m: number)  { return new Date(y,m+1,0).getDate(); }
  function firstDay(y: number,m: number){ return new Date(y,m,1).getDay(); }
  function batchForDate(d: number | Date){ return batches.find(b=>d>=b.startDate&&d<=b.endDate); }
  function isStart(d: Date){ return batches.find(b=>b.startDate.toDateString()===d.toDateString()); }

  const cells = [];
  for(let i=0;i<firstDay(year,month);i++) cells.push(null);
  for(let d=1;d<=daysIn(year,month);d++) cells.push(new Date(year,month,d));

  const schemaWithItinerary = {
    ...PAGE_DATA.schema,
    itinerary: PAGE_DATA.itinerary.map(s=>({ "@type":"ItemList","name":`Day ${s.day}: ${s.title}`,"description":s.desc })),
    breadcrumb: {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {"@type":"ListItem","position":1,"name":"Home","item":"https://www.gotrek.in"},
        {"@type":"ListItem","position":2,"name":"Treks","item":"https://www.gotrek.in/treks"},
        {"@type":"ListItem","position":3,"name":"Darma Valley Trek"},
      ]
    }
  };

  return (
    <>
      {/* ── SEO HEAD ── */}
      <Head>
        <title>{PAGE_DATA.meta.title}</title>
        <meta name="description" content={PAGE_DATA.meta.description} />
        <meta name="keywords"    content={PAGE_DATA.meta.keywords} />
        <link rel="canonical"    href={PAGE_DATA.meta.canonical} />
        <meta property="og:title"       content={PAGE_DATA.meta.title} />
        <meta property="og:description" content={PAGE_DATA.meta.description} />
        <meta property="og:image"       content={PAGE_DATA.meta.ogImage} />
        <meta property="og:type"        content="website" />
        <meta name="twitter:card"        content="summary_large_image" />
        <meta name="twitter:title"       content={PAGE_DATA.meta.title} />
        <meta name="twitter:description" content={PAGE_DATA.meta.description} />
        <meta name="twitter:image"       content={PAGE_DATA.meta.ogImage} />
        <meta name="robots" content="index, follow" />
      </Head>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaWithItinerary) }} />

      <main className="bg-[#0a0c0f] font-sans antialiased overflow-x-hidden text-slate-100 selection:bg-blue-600 selection:text-white">

        {/* ── 1. HERO ── */}
        <section className="relative h-screen max-h-[900px] flex items-end pb-16 md:pb-24 px-6 overflow-hidden">
          <Image src="/gallery/darma-valley.jpg" alt="Panchachuli Peaks Darma Valley Uttarakhand"
            fill priority className="object-cover opacity-50 animate-slow-zoom" />
          {/* layered gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0c0f] via-[#0a0c0f]/30 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0c0f]/60 to-transparent z-10" />
          {/* grain texture */}
          <div className="absolute inset-0 z-10 opacity-[0.03]" style={{backgroundImage:'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")'}} />

          <div className="relative max-w-6xl mx-auto w-full z-20 reveal-up">
            {/* badge */}
            <div className="inline-flex items-center gap-2.5 border border-blue-500/30 bg-blue-500/10 backdrop-blur-sm px-4 py-1.5 rounded-full mb-8">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-blue-400" />
              </span>
              <span className="text-blue-300 font-black uppercase tracking-[0.35em] text-[9px]">{PAGE_DATA.hero.badge}</span>
            </div>

            {/* headline */}
            <h1 className="text-[clamp(3.5rem,12vw,8rem)] font-[1000] text-white uppercase tracking-[-0.04em] leading-[0.82] mb-3">
              {PAGE_DATA.hero.heading}
            </h1>
            <h2 className="text-[clamp(2rem,7vw,5.5rem)] font-light italic text-blue-400 leading-none tracking-tight mb-8"
                style={{fontFamily:"'Georgia', serif"}}>
              {PAGE_DATA.hero.subheading}
            </h2>
            <p className="text-slate-300 text-base md:text-lg max-w-xl font-medium leading-relaxed mb-10 opacity-80">
              {PAGE_DATA.hero.tagline}
            </p>

            {/* quick chips */}
            <div className="flex flex-wrap gap-3">
              {PAGE_DATA.stats.map((s,i) => (
                <div key={i} className="flex items-center gap-2 bg-white/5 border border-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                  <span className="text-blue-400 text-[10px] font-black uppercase tracking-widest">{s.label}</span>
                  <span className="text-white text-[10px] font-black uppercase">{s.value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 2. STATS BAR ── */}
        <section className="bg-[#0d1117] border-y border-white/5 py-8">
          <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-0 reveal-scale">
            {PAGE_DATA.stats.map((s,i) => (
              <div key={i} className={`px-8 py-2 ${i<3?'border-r border-white/5':''}`}>
                <p className="text-[8px] font-black uppercase tracking-[0.3em] text-blue-500 mb-1">{s.label}</p>
                <p className="text-xl md:text-2xl font-[1000] text-white tracking-tighter">{s.value}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── 3. OVERVIEW ── */}
        <section className="py-24 md:py-32 bg-[#0a0c0f]">
          <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-12 gap-16 items-start">
            <div className="lg:col-span-4 reveal-left">
              <div className="flex items-center gap-3 mb-6">
                <span className="h-px w-10 bg-blue-500" />
                <span className="text-[9px] font-black uppercase tracking-[0.4em] text-blue-500">The Region</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-[1000] text-white uppercase tracking-tighter leading-[0.9]">
                {PAGE_DATA.overview.heading.split(' ').map((w,i,a) =>
                  i===a.length-1
                    ? <span key={i}><span className="text-blue-400 italic font-light" style={{fontFamily:"'Georgia',serif"}}> {w}</span></span>
                    : <span key={i}>{w} </span>
                )}
              </h2>
            </div>
            <div className="lg:col-span-8 reveal-right space-y-6">
              <p className="text-slate-300 text-base md:text-lg font-medium leading-relaxed">{PAGE_DATA.overview.body1}</p>
              <p className="text-slate-500 text-sm leading-relaxed">{PAGE_DATA.overview.body2}</p>
              {/* altitude badge */}
              <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 px-5 py-3 rounded-xl">
                <Mountain size={14} className="text-blue-400" />
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-300">Panchachuli Base Camp · 4,260M · Meola Glacier</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── 4. HIGHLIGHTS TRIO ── */}
        <section className="py-16 bg-[#0d1117] border-y border-white/5">
          <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-px bg-white/5">
            {[
              { icon: BedDouble,  title: "Dantu Stone-Houses",  body: "Stay in traditional Rung architecture — homes built with hand-carved stone and wood, designed for the high-altitude chill." },
              { icon: Coffee,     title: "Rung Gastronomy",      body: "Taste the valley's soul through salt-butter tea (Jya) and organic honey harvested from the Meola cliffs." },
              { icon: HeartPulse, title: "Glacial Safety",       body: "Proximity to the Meola Glacier requires expertise. Our guides carry oxygen reserves for all Base Camp attempts." },
            ].map((h,i) => (
              <div key={i} className="reveal-up group bg-[#0d1117] hover:bg-[#111820] transition-colors duration-500 p-10 md:p-12">
                <div className="w-10 h-10 rounded-2xl bg-blue-600/20 border border-blue-500/20 flex items-center justify-center mb-8">
                  <h.icon size={18} className="text-blue-400" />
                </div>
                <h3 className="text-sm font-[1000] text-white uppercase tracking-tighter mb-3">{h.title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed group-hover:text-slate-400 transition-colors">{h.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── 5. BATCH CALENDAR ── */}
        <section className="py-20 bg-[#0a0c0f]">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-10 reveal-up">
              <div className="flex items-center gap-3 mb-3">
                <Calendar size={13} className="text-blue-500" />
                <span className="text-[9px] font-black uppercase tracking-[0.5em] text-blue-500">2026 Departures</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-[1000] text-white uppercase tracking-tighter">Batch Availability</h2>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">Select a departure window to view details & reserve</p>
            </div>

            <div className="grid lg:grid-cols-12 gap-8 reveal-up">

              {/* COMPACT CALENDAR */}
              <div className="lg:col-span-5">
                <div className="bg-[#0d1117] border border-white/8 rounded-2xl overflow-hidden max-w-xs">
                  {/* Header */}
                  <div className="flex items-center justify-between px-4 py-3 bg-[#111820] border-b border-white/5">
                    <button onClick={prevMonth} className="p-1.5 hover:bg-white/10 rounded-lg transition-colors">
                      <ChevronLeft size={13} className="text-slate-400" />
                    </button>
                    <div className="text-center">
                      <p className="text-[7px] font-black uppercase tracking-[0.6em] text-blue-500">{year}</p>
                      <p className="text-sm font-[1000] text-white uppercase">{MONTHS[month]}</p>
                    </div>
                    <button onClick={nextMonth} className="p-1.5 hover:bg-white/10 rounded-lg transition-colors">
                      <ChevronRight size={13} className="text-slate-400" />
                    </button>
                  </div>

                  {/* Day labels */}
                  <div className="grid grid-cols-7 border-b border-white/5">
                    {DAYS_S.map((d,i) => (
                      <div key={i} className="py-2 text-center">
                        <span className="text-[7px] font-black text-slate-600">{d}</span>
                      </div>
                    ))}
                  </div>

                  {/* Grid */}
                  <div className="grid grid-cols-7">
                    {cells.map((date, idx) => {
                      if (!date) return <div key={`e-${idx}`} className="border-b border-r border-white/5 min-h-[34px]" />;
                      const batch = batchForDate(date);
                      const start = isStart(date);
                      const active = sel && batch && batch.id === sel.id;
                      const isPast = date < new Date();
                      const cfg = batch ? STATUS[batch.status] : null;
                      return (
                        <div
                          key={idx}
                          onClick={() => batch && !isPast ? setSel(batch) : null}
                          className={`relative border-b border-r border-white/5 min-h-[34px] flex flex-col items-center justify-center gap-0.5 p-1
                            ${batch && !isPast ? 'cursor-pointer hover:brightness-125' : ''}
                            ${active ? 'ring-2 ring-inset ring-blue-500 z-10' : ''}
                            transition-all duration-150`}
                          style={{ background: batch && !isPast && cfg ? cfg.bg : 'transparent' }}
                        >
                          <span className={`text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full
                            ${isPast ? 'text-slate-700' : batch ? 'text-white' : 'text-slate-400'}
                            ${start && !isPast ? 'bg-blue-600 text-white' : ''}`}>
                            {date.getDate()}
                          </span>
                          {batch && cfg && !start && !isPast && (
                            <div className="w-1 h-1 rounded-full" style={{ background: cfg.color }} />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Legend */}
                  <div className="flex flex-wrap gap-3 px-4 py-2.5 border-t border-white/5 bg-[#111820]">
                    {Object.entries(STATUS).map(([s,c]) => (
                      <div key={s} className="flex items-center gap-1">
                        <div className="w-1.5 h-1.5 rounded-full" style={{ background: c.color }} />
                        <span className="text-[7px] font-black uppercase text-slate-600">{s}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* BATCH LIST */}
              <div className="lg:col-span-7 space-y-2">
                <p className="text-[8px] font-black uppercase tracking-[0.5em] text-slate-600 mb-4">All Departures 2026</p>
                {batches.map(batch => {
                  const cfg = STATUS[batch.status];
                  const active = sel?.id === batch.id;
                  return (
                    <button
                      key={batch.id}
                      onClick={() => setSel(active ? null : batch)}
                      className={`w-full text-left px-4 py-3 border rounded-xl flex items-center justify-between transition-all duration-200
                        ${active ? 'border-blue-500/50 bg-blue-500/10' : 'border-white/8 bg-[#0d1117] hover:border-white/15'}
                        ${batch.status==='Sold Out' ? 'opacity-40' : ''}`}
                    >
                      <div>
                        <p className="text-[11px] font-[1000] text-white uppercase tracking-wider">{batch.label}</p>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <Users size={7} className="text-slate-600" />
                          <span className="text-[8px] font-bold text-slate-600 uppercase">
                            {batch.seats > 0 ? `${batch.seats} seats left` : 'Full'}
                          </span>
                        </div>
                      </div>
                      <span className="text-[8px] font-black uppercase px-2.5 py-1 rounded-lg flex-shrink-0"
                        style={{ color: cfg.color, background: cfg.bg }}>
                        {batch.status}
                      </span>
                    </button>
                  );
                })}

                {/* Selected detail */}
                {sel && (
                  <div className="mt-3 p-5 bg-[#111820] border border-white/8 rounded-2xl">
                    <p className="text-[8px] font-black uppercase tracking-[0.5em] text-blue-500 mb-2">Selected Departure</p>
                    <p className="text-base font-[1000] text-white uppercase tracking-tight">{sel.label}</p>
                    <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest mb-4">7 Days · Darma Valley, Kumaon</p>
                    <div className="flex items-baseline gap-2 mb-4 pb-4 border-b border-white/8">
                      <span className="text-2xl font-[1000] text-white">{PAGE_DATA.pricing.amount}</span>
                      <span className="text-[9px] text-slate-500 font-bold uppercase">/ Person</span>
                    </div>
                    {sel.status !== 'Sold Out' ? (
                      <Link href="/booking" className="flex items-center justify-center w-full bg-blue-600 text-white py-3 rounded-xl font-black text-[9px] uppercase tracking-[0.3em] hover:bg-blue-500 transition-all">
                        Reserve This Batch <ArrowRight size={11} className="ml-2" />
                      </Link>
                    ) : (
                      <div className="flex items-center justify-center w-full bg-white/5 text-slate-600 py-3 rounded-xl font-black text-[9px] uppercase tracking-[0.3em] cursor-not-allowed">
                        Batch Full — Join Waitlist
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ── 6. ESSENTIALS GRID ── */}
        <section className="py-20 bg-[#0d1117] border-y border-white/5">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12 reveal-up">
              <span className="text-[9px] font-black uppercase tracking-[0.4em] text-blue-500">Expedition Essentials</span>
              <h2 className="text-2xl md:text-4xl font-[1000] text-white uppercase tracking-tighter mt-2">Tactical Support</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { title: "Rung Meal Plan",   items: ["Local Satvik Diet","Salt-Butter Tea (Jya)","Buckwheat Pancakes","Organic Himalayan Dal"], Icon: Utensils },
                { title: "Layering Guide",   items: ["3-Layer System","Thermal Base Layer","Heavy Down Jacket","Gore-Tex Shell"],               Icon: Shirt },
                { title: "Medical Protocol", items: ["Physical Fitness","MBBS Medical Form","Blood Group Report","Oxygen Saturation"],          Icon: Stethoscope },
                { title: "Border Permits",   items: ["Inner Line Permit","Aadhar Card Copy","4 Passport Photos","Police Verification"],         Icon: FileText },
              ].map((box,i) => (
                <div key={i} className="reveal-up bg-[#0a0c0f] p-6 rounded-2xl border border-white/8 hover:border-blue-500/20 transition-colors">
                  <div className="w-8 h-8 rounded-xl bg-blue-600/15 flex items-center justify-center mb-5">
                    <box.Icon size={15} className="text-blue-400" />
                  </div>
                  <h3 className="text-[8px] font-black uppercase tracking-[0.3em] text-slate-500 mb-4">{box.title}</h3>
                  <ul className="space-y-2">
                    {box.items.map((li,idx) => (
                      <li key={idx} className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-tight">
                        <Check size={9} className="text-blue-500 shrink-0" /> {li}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 7. ITINERARY + PRICE ── */}
        <section className="max-w-6xl mx-auto px-6 py-20 md:py-28 grid lg:grid-cols-12 gap-16">
          {/* Itinerary */}
          <div className="lg:col-span-8 order-2 lg:order-1 reveal-left">
            <div className="mb-12">
              <span className="text-[9px] font-black uppercase tracking-[0.4em] text-blue-500">Day by Day</span>
              <h2 className="text-3xl md:text-5xl font-[1000] text-white uppercase tracking-tighter leading-none mt-2">
                Expedition <span className="text-blue-400 italic font-light" style={{fontFamily:"'Georgia',serif"}}>Timeline</span>
              </h2>
            </div>
            <div className="space-y-3">
              {PAGE_DATA.itinerary.map((step) => (
                <article key={step.day} className="group relative pl-8 pb-6 border-l border-white/8 last:border-0 reveal-up">
                  <div className="absolute -left-[4.5px] top-1 w-2 h-2 rounded-full bg-[#0a0c0f] border-2 border-white/20 group-hover:border-blue-500 transition-colors duration-500" />
                  <div className="bg-[#0d1117] border border-white/5 hover:border-blue-500/20 p-6 md:p-8 rounded-2xl transition-all duration-500 group-hover:bg-[#111820]">
                    <div className="flex flex-wrap items-center gap-2 mb-4">
                      <span className="bg-blue-600/20 text-blue-400 border border-blue-500/20 px-2.5 py-0.5 rounded-md text-[8px] font-black uppercase tracking-widest">
                        Day {String(step.day).padStart(2,'0')}
                      </span>
                      <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{step.subtitle}</span>
                      <span className="ml-auto text-[8px] font-black text-slate-600 border border-white/8 px-2 py-0.5 rounded">{step.alt}</span>
                    </div>
                    <h4 className="text-base md:text-xl font-[1000] text-white uppercase tracking-tighter mb-2">{step.title}</h4>
                    <p className="text-slate-500 text-xs leading-relaxed mb-4">{step.desc}</p>
                    <div className="inline-flex items-center gap-2 text-[9px] font-black text-white/60 uppercase tracking-widest bg-white/5 border border-white/8 px-3 py-1.5 rounded-lg">
                      <MapPin size={9} className="text-blue-400" /> {step.highlight}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Sticky Sidebar */}
          <aside className="lg:col-span-4 order-1 lg:order-2">
            <div className="lg:sticky lg:top-24 space-y-5 reveal-right">
              {/* Price Card */}
              <div className="bg-[#0d1117] border border-white/8 p-8 rounded-2xl relative overflow-hidden">
                <div className="absolute -top-16 -right-16 w-48 h-48 bg-blue-600/10 rounded-full blur-[60px] pointer-events-none" />
                <div className="relative z-10">
                  <p className="text-[8px] font-black uppercase tracking-[0.5em] text-blue-500 mb-6 text-center">2026 Investment</p>
                  <div className="text-center mb-8">
                    <span className="text-4xl font-[1000] text-white tracking-tighter">{PAGE_DATA.pricing.amount}</span>
                    <p className="text-slate-600 text-[9px] font-black uppercase tracking-widest mt-1">{PAGE_DATA.pricing.label}</p>
                  </div>
                  <div className="space-y-3 mb-8 pt-6 border-t border-white/5">
                    {PAGE_DATA.pricing.includes.map((item,i) => (
                      <div key={i} className="flex items-center gap-3 text-slate-400">
                        <Check size={11} className="text-blue-500 shrink-0" />
                        <span className="text-[9px] font-black uppercase tracking-widest">{item}</span>
                      </div>
                    ))}
                  </div>
                  <Link href="/booking" className="flex items-center justify-center gap-2 w-full bg-blue-600 text-white py-4 rounded-xl font-black text-[9px] uppercase tracking-[0.3em] hover:bg-blue-500 transition-all duration-300">
                    Check Availability <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
              {/* Quote card */}
              <div className="bg-blue-600 p-7 rounded-2xl">
                <TreePine size={18} className="mb-4 text-blue-200" />
                <p className="text-blue-100 text-sm font-black uppercase tracking-tight italic leading-snug">
                  "GoTrek is owned by locals from Pithoragarh. We don't just visit the valley — we belong to it."
                </p>
              </div>
            </div>
          </aside>
        </section>

        {/* ── 8. FAQ (SEO) ── */}
        <section className="py-20 bg-[#0d1117] border-t border-white/5">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-12 reveal-up">
              <span className="text-[9px] font-black uppercase tracking-[0.5em] text-blue-500">Common Questions</span>
              <h2 className="text-2xl md:text-3xl font-[1000] text-white uppercase tracking-tighter mt-2">Frequently Asked</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {PAGE_DATA.faq.map((f,i) => (
                <div key={i} className="reveal-up bg-[#0a0c0f] border border-white/8 hover:border-blue-500/20 p-6 rounded-2xl transition-colors">
                  <p className="text-[11px] font-[1000] text-white uppercase tracking-tight mb-2">{f.q}</p>
                  <p className="text-[12px] text-slate-500 leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 9. FINAL CTA ── */}
        <section className="py-28 md:py-36 text-center relative overflow-hidden bg-[#0a0c0f]">
          {/* giant background mountain icon */}
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
            <Mountain size={700} className="text-blue-400 shrink-0" strokeWidth={0.4} />
          </div>
          {/* glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

          <div className="relative z-10 px-6 reveal-scale">
            <span className="text-[9px] font-black uppercase tracking-[0.5em] text-blue-500 mb-6 block">The Last Frontier Awaits</span>
            <h2 className="text-4xl md:text-7xl font-[1000] text-white uppercase tracking-tighter mb-4 leading-[0.85]">
              Stand Beneath
            </h2>
            <h3 className="text-4xl md:text-7xl font-light italic text-blue-400 mb-12 leading-[0.85]"
                style={{fontFamily:"'Georgia',serif"}}>
              The Apex
            </h3>
            <Link href="/booking"
              className="inline-flex items-center gap-3 bg-blue-600 text-white px-10 py-5 rounded-full font-black text-[10px] uppercase tracking-[0.4em] hover:bg-white hover:text-slate-950 transition-all duration-500">
              Secure My 2026 Batch <ArrowRight size={15} />
            </Link>
          </div>
        </section>

      </main>

      <style jsx global>{`
        @keyframes slow-zoom { 0%{transform:scale(1)} 100%{transform:scale(1.08)} }
        .animate-slow-zoom { animation: slow-zoom 28s ease-in-out infinite alternate; }
        .reveal-up    { opacity:0; transform:translateY(28px); transition:all 0.85s cubic-bezier(0.16,1,0.3,1); }
        .reveal-left  { opacity:0; transform:translateX(-28px); transition:all 0.85s cubic-bezier(0.16,1,0.3,1); }
        .reveal-right { opacity:0; transform:translateX(28px); transition:all 0.85s cubic-bezier(0.16,1,0.3,1); }
        .reveal-scale { opacity:0; transform:scale(0.97); transition:all 1s cubic-bezier(0.16,1,0.3,1); }
        .reveal-active { opacity:1; transform:translate(0) scale(1); }
      `}</style>
    </>
  );
}