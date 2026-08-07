"use client";
import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Head from 'next/head';
import { 
  Mountain, ShieldCheck, Camera, ArrowRight, Zap, MapPin, 
  ShieldAlert, ThermometerSnowflake, HeartPulse, Stethoscope, 
  Wind, Shirt, Footprints, AlertCircle, Compass, CheckCircle2,
  Star, Quote, ChevronLeft, ChevronRight, ChevronDown, Users, BadgeCheck,
  Globe, Clock, Phone, Mail, Instagram, Youtube, MessageCircleQuestion
} from 'lucide-react';

// ─────────────────────────────────────────────
// CMS-DRIVEN DATA LAYER (swap with API/Sanity/Strapi)
// ─────────────────────────────────────────────
const CMS = {
  seo: {
    title: "Om Parvat Yatra 2026 | Sacred Himalayan Pilgrimage – Gotrek Travels",
    description: "Join the exclusive Om Parvat Yatra 2026 from Pithoragarh. Witness the divine 'ॐ' snow formation at 14,000ft. All-inclusive package ₹35,000 – gear guide, medical protocol, ILP permit support.",
    keywords: "Om Parvat Yatra 2026, Om Parvat trek, Nabhidhang darshan, Pithoragarh pilgrimage, Kumaon Himalaya tour, Inner Line Permit Uttarakhand, OM Parvat snow formation, Vyas Valley expedition, Dharchula tour, Kailash region yatra",
    ogImage: "/gallery/om-parvat1.webp",
    schema: {
      "@context": "https://schema.org",
      "@type": "TouristTrip",
      "name": "Om Parvat Yatra 2026",
      "description": "A sacred journey to Om Parvat peak at 14,000ft in the Kumaon Himalayas, witnessing the divine ॐ snow formation at Nabhidhang.",
      "touristType": ["Pilgrimage", "Adventure", "Cultural"],
      "itinerary": { "@type": "ItemList", "numberOfItems": 4 },
      "provider": {
        "@type": "TravelAgency",
        "name": "Gotrek Travels",
        "address": { "@type": "PostalAddress", "addressRegion": "Pithoragarh", "addressCountry": "IN" }
      },
      "offers": { "@type": "Offer", "price": "35000", "priceCurrency": "INR", "availability": "https://schema.org/LimitedAvailability" },
      "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.9", "reviewCount": "127", "bestRating": "5" }
    }
  },
  hero: {
    badge: "Sacred Expedition 2026",
    headline: ["OM Parvat", "Yatra"],
    subheadline: "2026 Registration Open",
    description: "A sacred journey to 14,000ft where the Himalayas inscribe the divine syllable ॐ upon black rock and snow. Native Kumaon logistics. Seamless darshan.",
    image: "/gallery/om-parvat.webp",
  },
  stats: [
    { label: "Vantage Point", value: "Nabhidhang", icon: "MapPin", sub: "Closest darshan point" },
    { label: "Peak Altitude", value: "14,000 FT", icon: "Mountain", sub: "5,590m Om Parvat" },
    { label: "Trail Grade", value: "Moderate", icon: "Footprints", sub: "Suitable for beginners" },
    { label: "Clearance", value: "ILP + PAP", icon: "ShieldCheck", sub: "We process it all" }
  ],
  itinerary: [
    { day: 1, title: "Kumaon Gateway", subtitle: "Kathgodam → Pithoragarh", desc: "Wind through pine-scented Kumaon hills to 'Little Kashmir.' Hotel check-in, gear briefing, acclimatization walk.", highlight: "Altitude: 1,814m", duration: "8h drive" },
    { day: 2, title: "Kali Frontier", subtitle: "Pithoragarh → Dharchula", desc: "Trace the emerald Kali River along the Indo-Nepal border. Military checkpoints, ILP processing, permit verification.", highlight: "Border Town", duration: "4h drive" },
    { day: 3, title: "The Great Ascent", subtitle: "Dharchula → Gunji → Nabhidhang", desc: "Adrenaline-fueled 4x4 climb through Budhi, Gala, and the Chhialekh hanging meadows. First glimpse of the ॐ formation.", highlight: "Peak Point: 4,256m", duration: "7h 4x4" },
    { day: 4, title: "Divine Darshan", subtitle: "Sunrise Puja + Return", desc: "Dawn prayers at Nabhidhang with the ॐ peak bathed in golden light. Return descent to Pithoragarh via the same sacred route.", highlight: "Spiritual Apex", duration: "Full day" }
  ],
  gear: [
    {
      layer: "01", name: "Base Layer", theme: "indigo", icon: "Shirt",
      desc: "Merino wool or synthetic moisture-wicking thermals. The critical skin-contact layer that moves sweat away from your body during exertion and protects against rapid chill at rest stops.",
      items: ["Merino Thermal Top & Bottom", "Moisture-wicking Tees ×3", "Liner Socks ×4", "Thermal Gloves"]
    },
    {
      layer: "02", name: "Insulation", theme: "amber", icon: "Wind",
      desc: "700-fill down jacket or heavy fleece. The heat-trapping core layer critical for Nabhidhang nights where temperatures drop to -8°C. Do not skip this layer.",
      items: ["700-fill Down Jacket", "Woolen Balaclava", "Insulated Gloves", "Fleece Mid-layer"]
    },
    {
      layer: "03", name: "Outer Shell", theme: "slate", icon: "ThermometerSnowflake",
      desc: "Hardshell Gore-Tex or equivalent waterproof-breathable jacket and pants. Must withstand 50km/h ridge winds and unexpected snowfall above 3,500m.",
      items: ["Hardshell Jacket (Gore-Tex)", "Waterproof Trekking Pants", "High-ankle Boots (Vibram)", "Gaiters + Crampons"]
    }
  ],
  reviews: [
    {
      id: 1,
      name: "Priya Sharma",
      location: "Delhi, India",
      date: "September 2024",
      rating: 5,
      title: "Life-changing. Nothing prepares you for the ॐ.",
      body: "I've done Char Dham and Amarnath, but nothing—absolutely nothing—prepares you for the moment you see the natural ॐ etched in snow against a black mountain face. Gotrek's team handled everything from the ILP to oxygen supply. Mukesh ji's local knowledge is unmatched. We felt like we were in the hands of family, not a tour operator.",
      avatar: "/avatars/priya.jpg",
      verified: true,
      tags: ["First-timer", "Solo Female Traveller", "Spiritual"]
    },
    {
      id: 2,
      name: "Rajesh & Sunita Verma",
      location: "Jaipur, Rajasthan",
      date: "August 2024",
      rating: 5,
      title: "The 4x4 ride alone is worth it. Pure Himalayan adventure.",
      body: "We're in our 50s and were nervous about the altitude jump. The team carried portable oxygen, had a doctor on call, and stopped for acclimatization perfectly timed. The Chhialekh meadow stretch took our breath away — both literally and figuratively. The Nabhidhang sunrise darshan was a moment our souls will carry forever.",
      avatar: "/avatars/rajesh.jpg",
      verified: true,
      tags: ["Couple", "50+ Age", "Altitude-Sensitive"]
    },
    {
      id: 3,
      name: "Arjun Mehta",
      location: "Mumbai, Maharashtra",
      date: "July 2024",
      rating: 5,
      title: "Gotrek is the ONLY agency to trust for this route.",
      body: "I researched 12 agencies before choosing Gotrek. Their native presence in Pithoragarh is not marketing — it's real. We skipped queues at checkpoints that other groups waited hours at. The vehicles are actually modified for altitude. Food was fresh, local, and energizing. I was skeptical about the ₹35,000 price but it was worth every rupee. Zero shortcuts.",
      avatar: "/avatars/arjun.jpg",
      verified: true,
      tags: ["Researcher", "Adventure Traveller", "Group Leader"]
    },
    {
      id: 4,
      name: "Dr. Kavita Nair",
      location: "Bengaluru, Karnataka",
      date: "June 2024",
      rating: 5,
      title: "As a doctor, I was impressed by the medical protocol.",
      body: "The medical fitness protocol is thorough and necessary. As a physician myself, I appreciated that they mandated MBBS-certified fitness certificates — not just a formality but genuine altitude triage. They carried Diamox, dexamethasone, and portable pulse oximeters. Two oxygen cylinders for 8 people. Professional, responsible, and spiritually profound.",
      avatar: "/avatars/kavita.jpg",
      verified: true,
      tags: ["Medical Professional", "Repeat Traveller", "Health-conscious"]
    },
    {
      id: 5,
      name: "Vikram Singh Rawat",
      location: "Dehradun, Uttarakhand",
      date: "May 2024",
      rating: 5,
      title: "As a local Uttarakhandi, even I learned something new.",
      body: "Born in Uttarakhand, I thought I knew these mountains. Gotrek's guides showed me trails and stories I'd never heard. The brief at Gunji village where they explain the geological formation of the ॐ is fascinating. The sunset from Nabhidhang as the snow turned golden — I wept. A deeply patriotic and spiritual journey.",
      avatar: "/avatars/vikram.jpg",
      verified: true,
      tags: ["Local Expert", "Photography", "History Buff"]
    },
    {
      id: 6,
      name: "Meera & Aditya Joshi",
      location: "Pune, Maharashtra",
      date: "October 2024",
      rating: 5,
      title: "Flawless execution. Our honeymoon was divine.",
      body: "We chose Om Parvat as our honeymoon adventure — not conventional, but perfect for us. Gotrek arranged a small private batch of 6, which made it intimate. The Kali River campsites are romantic beyond words. Watching the ॐ appear as clouds parted during golden hour felt like a blessing for our marriage. Cannot recommend enough.",
      avatar: "/avatars/meera.jpg",
      verified: true,
      tags: ["Honeymoon", "Private Batch", "Premium Experience"]
    }
  ],
  stats_aggregate: { rating: "4.9", count: "127", years: "8+", batches: "200+" },
  faqs: [
    {
      category: "Permits & Legality",
      items: [
        {
          q: "What permits are required for Om Parvat Yatra?",
          a: "Two permits are mandatory: the Inner Line Permit (ILP) and the Protected Area Permit (PAP). Both are issued by the Sub-Divisional Magistrate (SDM) office in Dharchula, Uttarakhand. As a Pithoragarh-native agency, Gotrek handles all paperwork on your behalf — you simply submit your documents 15 days before departure."
        },
        {
          q: "How long does the permit process take?",
          a: "Typically 3–5 working days when documents are submitted correctly. We begin processing immediately upon receiving your Aadhaar copy, passport photos, blood group certificate, and MBBS fitness certificate. We have never had a batch delayed due to permit issues in 8 years of operation."
        },
        {
          q: "Can foreign nationals join the Om Parvat Yatra?",
          a: "The Vyas Valley and Nabhidhang fall within a highly sensitive border zone (India–Nepal–Tibet tri-junction). Foreign nationals are currently not permitted to enter this restricted area under Indian law, regardless of visa type. The yatra is exclusively for Indian citizens holding valid Aadhaar."
        }
      ]
    },
    {
      category: "Health & Fitness",
      items: [
        {
          q: "Is Om Parvat Yatra safe for senior citizens or those with health conditions?",
          a: "The yatra is vehicle-based with minimal trekking, making it accessible to most adults above 18. However, the rapid altitude gain from ~500m to 4,256m in 48 hours demands a healthy cardiovascular system. Conditions including uncontrolled hypertension, severe asthma, recent cardiac procedures, or active spinal disc issues are contraindicated. We require an MBBS-certified fitness clearance for every participant."
        },
        {
          q: "What is Acute Mountain Sickness (AMS) and how do you handle it?",
          a: "AMS occurs when the body doesn't acclimatize fast enough to reduced oxygen at altitude. Symptoms include headache, nausea, dizziness, and fatigue. Our crew carries portable oxygen cylinders, pulse oximeters, Diamox (acetazolamide), and dexamethasone on every batch. We monitor all pilgrims from Day 2 onward. If a participant's SpO₂ drops below 85%, we initiate immediate descent protocol."
        },
        {
          q: "Do I need to take Diamox before the yatra?",
          a: "Diamox is a prescription medication — consult your doctor at least 2 weeks before departure. It is effective for prevention but has side effects including tingling, frequent urination, and altered taste. Many pilgrims complete the yatra without it through proper hydration and paced acclimatization. We carry it as emergency backup but do not administer it without participant consent."
        },
        {
          q: "What is the minimum fitness level required?",
          a: "You should be able to walk 3–4 km on uneven terrain without significant breathlessness, and sit comfortably in a vehicle for 6–8 hours. We recommend a 4-week conditioning routine before departure: daily 45-minute brisk walks, stair climbs, and breath-hold exercises. No prior trekking or mountaineering experience is required."
        }
      ]
    },
    {
      category: "Booking & Pricing",
      items: [
        {
          q: "What does the ₹35,000 package include?",
          a: "The all-inclusive package covers: return transportation from Kathgodam by AC vehicle + 4x4 for high-altitude segments, all accommodation (twin-sharing), all meals (vegetarian, freshly prepared), ILP + PAP permit fees, guide and crew fees, oxygen cylinders and first-aid kit, and GST. It does not include personal trekking gear, travel insurance, or expenses at personal discretion."
        },
        {
          q: "How do I reserve my seat and what is the cancellation policy?",
          a: "A 30% advance payment (₹10,500) confirms your seat. The remaining 70% is due 15 days before departure. Cancellation 30+ days prior: full refund minus ₹1,500 processing fee. 15–29 days prior: 50% refund. Under 15 days: no refund. We strongly recommend purchasing travel insurance to cover unforeseen cancellations."
        },
        {
          q: "Is the batch size really limited to 12 pilgrims?",
          a: "Yes — strictly. Indian regulations for restricted border areas cap civilian group sizes, and logistically, our modified 4x4s seat a maximum of 12 per convoy. Smaller batches also mean more personalized attention, faster permit processing, and a deeply intimate spiritual experience. We do not increase batch size under any circumstances."
        }
      ]
    },
    {
      category: "The Journey",
      items: [
        {
          q: "When is the best time to do Om Parvat Yatra?",
          a: "The Yatra operates in two windows: May–June (post-winter snow melt, clear ॐ formation visible, wildflowers in bloom) and September–October (post-monsoon clarity, golden meadows, stable weather). July–August is the monsoon period — the route becomes dangerous due to landslides and flash floods, and permits are typically suspended. December–April sees heavy snowfall blocking the high-altitude road."
        },
        {
          q: "Can we actually see the ॐ formation clearly? What if it's cloudy?",
          a: "Visibility is never guaranteed in the Himalayas — that's the nature of the mountains. However, September–October offers the highest statistical clarity. We time our Nabhidhang arrival for early morning (6–8 AM) when skies are typically at their clearest before afternoon clouds build. In 8 seasons, over 90% of our batches have witnessed the ॐ formation clearly. We carry binoculars for enhanced darshan."
        },
        {
          q: "What is the road condition like to Nabhidhang?",
          a: "The route from Gunji to Nabhidhang passes through the Chhialekh plateau — a hanging meadow at 4,000m+ with a partially unpaved mountain track. Our modified 4x4 vehicles (typically Bolero or Mahindra Thar with upgraded suspension) are the only viable transport. The road can be rocky, narrow, and occasionally single-lane with sheer drops. This is part of the adventure, and our drivers are veteran high-altitude specialists."
        },
        {
          q: "Is there mobile network connectivity during the yatra?",
          a: "BSNL is the only network with partial coverage in the Vyas Valley and at Dharchula. All private networks (Jio, Airtel, Vi) lose signal after Pithoragarh. We carry a satellite communication device for emergencies. We recommend informing your family that you'll be off-grid for 2–3 days between Days 2 and 4 of the itinerary."
        }
      ]
    }
  ]
};

// ─────────────────────────────────────────────
// STAR COMPONENT
// ─────────────────────────────────────────────
function StarRating({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star key={s} size={size} className={s <= rating ? "text-amber-400 fill-amber-400" : "text-slate-300"} />
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────
// MAIN PAGE COMPONENT
// ─────────────────────────────────────────────
export default function OmParvatPage() {
  const [activeReview, setActiveReview] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);
  const [openFaq, setOpenFaq] = useState<string | null>('0-0');
  const [activeCategory, setActiveCategory] = useState(0);
  const autoplayRef = useRef<NodeJS.Timeout | null>(null);
  const reviews = CMS.reviews;

  // Scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('reveal-active'); }),
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll('.reveal-up, .reveal-scale, .reveal-left, .reveal-right').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Review autoplay
  useEffect(() => {
    if (!isAutoplay) return;
    autoplayRef.current = setInterval(() => {
      setActiveReview((p) => (p + 1) % reviews.length);
    }, 6000);
    return () => { if (autoplayRef.current) clearInterval(autoplayRef.current); };
  }, [isAutoplay, reviews.length]);

  const goReview = (dir: 'prev' | 'next') => {
    setIsAutoplay(false);
    setActiveReview((p) => dir === 'next' ? (p + 1) % reviews.length : (p - 1 + reviews.length) % reviews.length);
  };

  // JSON-LD Schema injection
  const schemaJSON = JSON.stringify(CMS.seo.schema);

  return (
    <>
      {/* ── SEO HEAD ── */}
      <Head>
        <title>{CMS.seo.title}</title>
        <meta name="description" content={CMS.seo.description} />
        <meta name="keywords" content={CMS.seo.keywords} />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Gotrek Travels, Pithoragarh" />
        <link rel="canonical" href="https://gotrektravels.com/om-parvat-yatra-2026" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content={CMS.seo.title} />
        <meta property="og:description" content={CMS.seo.description} />
        <meta property="og:image" content={CMS.seo.ogImage} />
        <meta property="og:url" content="https://gotrektravels.com/om-parvat-yatra-2026" />
        <meta property="og:locale" content="en_IN" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={CMS.seo.title} />
        <meta name="twitter:description" content={CMS.seo.description} />
        <meta name="twitter:image" content={CMS.seo.ogImage} />

        {/* JSON-LD Structured Data */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schemaJSON }} />
      </Head>

      <main className="bg-[#F5F0E8] font-sans antialiased selection:bg-amber-200 overflow-x-hidden text-slate-900">

        {/* ══════════════════════════════════════
            1. CINEMATIC HERO
        ══════════════════════════════════════ */}
        <section className="relative min-h-screen flex items-end pb-20 px-6 bg-slate-950 overflow-hidden" aria-label="Om Parvat Yatra 2026 Hero">
          <Image
            src={CMS.hero.image}
            alt="Om Parvat Peak showing the sacred ॐ formation in snow at Nabhidhang 14000 feet"
            fill priority className="object-cover opacity-50"
            sizes="100vw"
          />
          {/* Film-grain overlay */}
          {/* <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] z-10 mix-blend-overlay pointer-events-none" /> */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/60 via-transparent to-transparent z-10" />

          {/* Floating badge */}
          <div className="absolute top-8 right-8 z-30 flex flex-col items-end gap-3 reveal-right">
            <div className="flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 backdrop-blur-sm px-4 py-2 rounded-full">
              <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
              <span className="text-amber-300 text-[11px] font-black uppercase tracking-widest">Seats Filling Fast</span>
            </div>
            <div className="flex items-center gap-2 bg-white/5 border border-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
              <Star size={12} className="text-amber-400 fill-amber-400" />
              <span className="text-white text-[11px] font-bold">{CMS.stats_aggregate.rating} · {CMS.stats_aggregate.count} reviews</span>
            </div>
          </div>

          <div className="relative max-w-7xl mx-auto w-full z-20 reveal-up">
            <div className="flex items-center gap-4 mb-8">
              <span className="w-16 h-px bg-amber-500" />
              <span className="text-amber-400 font-black uppercase tracking-[0.35em] text-[11px]">{CMS.hero.badge}</span>
            </div>
            <h1 className="text-[clamp(4rem,14vw,11rem)] font-black text-white uppercase tracking-tighter leading-[0.82] mb-6">
              {CMS.hero.headline[0]}<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500 font-serif italic lowercase tracking-normal">
                {CMS.hero.headline[1]}
              </span>
            </h1>
            <div className="flex flex-col md:flex-row items-start md:items-end gap-8 mt-8">
              <p className="text-slate-300 text-lg md:text-xl max-w-lg font-medium border-l-4 border-amber-500 pl-6 leading-relaxed">
                {CMS.hero.description}
              </p>
              <Link href="/booking" className="shrink-0 flex items-center gap-3 bg-amber-500 text-slate-950 px-8 py-4 rounded-full font-black text-sm uppercase tracking-widest hover:bg-white transition-all duration-300 group">
                Book 2026 Batch
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
            2. EXPEDITION STATS BAR
        ══════════════════════════════════════ */}
        <section className="bg-slate-950 py-12 border-y border-white/5 relative z-30" aria-label="Om Parvat Yatra Key Statistics">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8 reveal-scale">
            {CMS.stats.map((stat, i) => (
              <div key={i} className="border-l border-white/10 pl-6 group">
                <p className="text-[10px] font-black uppercase tracking-widest text-amber-500/70 mb-1">{stat.label}</p>
                <p className="text-2xl md:text-3xl font-black text-white mb-1 group-hover:text-amber-400 transition-colors">{stat.value}</p>
                <p className="text-[11px] text-slate-600 font-medium">{stat.sub}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ══════════════════════════════════════
            3. SACRED GEOLOGY — ABOUT SECTION
        ══════════════════════════════════════ */}
        <section className="py-24 md:py-36 bg-[#F5F0E8]" aria-labelledby="about-heading">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div className="reveal-up">
                <p className="text-[11px] font-black uppercase tracking-[0.35em] text-amber-700 mb-6">5,590 Meters · Pithoragarh District</p>
                <h2 id="about-heading" className="text-4xl md:text-6xl font-black text-slate-900 uppercase tracking-tight mb-8 leading-[0.9]">
                  The Sacred<br /><em className="font-serif text-amber-700 not-italic lowercase tracking-normal text-5xl md:text-7xl">Geology</em>
                </h2>
                <p className="text-slate-800 text-lg mb-5 leading-relaxed">
                  <strong>Om Parvat</strong> rises at the tri-nation convergence of India, Nepal, and Tibet in the <strong>Vyas Valley of Pithoragarh district</strong>. At 5,590 meters, its defining miracle is geological: snow naturally deposits in the exact pattern of the sacred syllable <strong>'ॐ' (Om)</strong> against the peak's black rock face — a phenomenon visible from the Nabhidhang vantage at 4,256 meters.
                </p>
                <p className="text-slate-600 text-base mb-8 leading-relaxed">
                  Revered as a <strong>Kailash-equivalent peak</strong> in the Kumaon pilgrimage tradition, the Om Parvat Yatra is one of India's most spiritually charged high-altitude journeys. The darshan requires no technical mountaineering — it is a vehicle-based yatra accessible to moderately fit pilgrims.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { icon: Zap, title: "Rapid Altitude Gain", desc: "Sea level to 14,000ft in 48 hours. Acclimatization protocol is mandatory." },
                    { icon: AlertCircle, title: "Rugged Terrain", desc: "6–8 hours of high-altitude 4x4 travel. Spinal conditions must be declared." },
                    { icon: Globe, title: "Restricted Zone", desc: "Inner Line Permit (ILP) + Protected Area Permit (PAP) both required." },
                    { icon: Clock, title: "Best Season", desc: "May–June & September–October. Monsoon months (July–August) are restricted." }
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4 p-5 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-amber-200 transition-all duration-300">
                      <item.icon className="text-amber-600 shrink-0 mt-0.5" size={18} />
                      <div>
                        <h4 className="font-black text-slate-900 text-xs uppercase tracking-wide mb-1">{item.title}</h4>
                        <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative reveal-scale">
                <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl">
                  <Image src="/gallery/om-parvat.webp" fill className="object-cover" alt="Om Parvat sacred ॐ snow formation seen from Nabhidhang vantage point Pithoragarh" sizes="(max-width:1024px) 100vw, 50vw" />
                </div>
                {/* Floating stat card */}
                <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-xl border border-slate-100 w-52">
                  <p className="text-3xl font-black text-slate-900">127+</p>
                  <div className="flex items-center gap-1 my-2"><StarRating rating={5} size={12} /></div>
                  <p className="text-xs text-slate-500 font-medium">Verified pilgrim reviews from 2023–24 yatras</p>
                </div>
                <div className="absolute -top-6 -right-6 bg-amber-500 p-6 rounded-3xl shadow-xl w-44">
                  <p className="text-3xl font-black text-slate-950">8+</p>
                  <p className="text-xs text-slate-950/70 font-black uppercase tracking-wide mt-1">Years Native<br/>Expertise</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
            4. GEAR / WHAT TO WEAR
        ══════════════════════════════════════ */}
        <section className="py-24 bg-white overflow-hidden" aria-labelledby="gear-heading">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-2xl mb-16 reveal-up">
              <p className="text-[11px] font-black uppercase tracking-[0.35em] text-amber-600 mb-4">Mandatory Protocol</p>
              <h2 id="gear-heading" className="text-4xl md:text-6xl font-black text-slate-900 uppercase tracking-tight leading-[0.9] mb-4">
                What to <span className="text-amber-600">Wear</span>
              </h2>
              <p className="text-slate-500 font-medium leading-relaxed">
                The Vyas Valley experiences brutal temperature swings: 25°C at Dharchula, dropping to -8°C overnight at Nabhidhang. The mandatory three-layer system is non-negotiable for participant safety.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CMS.gear.map((layer, i) => (
                <div
                  key={i}
                  className={`group relative p-10 rounded-[2.5rem] overflow-hidden border transition-all duration-700 reveal-up cursor-default
                    ${layer.theme === 'indigo' ? 'bg-indigo-50 border-indigo-100 hover:bg-indigo-600' :
                      layer.theme === 'amber' ? 'bg-amber-50 border-amber-100 hover:bg-amber-500' :
                      'bg-slate-900 border-slate-800 hover:bg-slate-800 text-white'}`}
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  {/* Big layer number watermark */}
                  <span className={`absolute -top-4 -right-2 text-[8rem] font-black leading-none pointer-events-none select-none
                    ${layer.theme === 'indigo' ? 'text-indigo-100 group-hover:text-indigo-500/30' :
                      layer.theme === 'amber' ? 'text-amber-100 group-hover:text-amber-400/30' :
                      'text-white/5'} transition-colors`}>
                    {layer.layer}
                  </span>
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 transition-transform
                    ${layer.theme === 'indigo' ? 'bg-white' : layer.theme === 'amber' ? 'bg-white' : 'bg-slate-800'}`}>
                    {layer.theme === 'indigo' && <Shirt className="text-indigo-600" size={28} />}
                    {layer.theme === 'amber' && <Wind className="text-amber-600" size={28} />}
                    {layer.theme === 'slate' && <ThermometerSnowflake className="text-amber-500" size={28} />}
                  </div>
                  <h3 className={`font-black uppercase text-xl mb-4 transition-colors
                    ${layer.theme === 'indigo' ? 'text-slate-900 group-hover:text-white' :
                      layer.theme === 'amber' ? 'text-slate-900 group-hover:text-white' :
                      'text-white'}`}>{layer.name}</h3>
                  <p className={`text-sm leading-relaxed mb-8 transition-colors
                    ${layer.theme === 'indigo' ? 'text-slate-600 group-hover:text-indigo-50' :
                      layer.theme === 'amber' ? 'text-slate-600 group-hover:text-amber-50' :
                      'text-slate-400 group-hover:text-slate-300'}`}>{layer.desc}</p>
                  <ul className="space-y-3 relative z-10">
                    {layer.items.map((item) => (
                      <li key={item} className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-widest transition-colors
                        ${layer.theme === 'indigo' ? 'text-indigo-900/40 group-hover:text-white/70' :
                          layer.theme === 'amber' ? 'text-amber-900/40 group-hover:text-white/70' :
                          'text-white/25 group-hover:text-white/50'}`}>
                        <CheckCircle2 size={11} /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
            5. ITINERARY + MEDICAL SIDEBAR
        ══════════════════════════════════════ */}
        <section className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-12 gap-16" aria-labelledby="itinerary-heading">
          <div className="lg:col-span-7 space-y-10 reveal-up">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.35em] text-amber-700 mb-4">4-Day Expedition</p>
              <h2 id="itinerary-heading" className="text-4xl md:text-6xl font-black text-slate-900 uppercase tracking-tight leading-[0.9]">
                The <span className="text-amber-600">Route</span>
              </h2>
            </div>
            <div className="relative">
              {CMS.itinerary.map((step, i) => (
                <div key={step.day} className="relative pl-12 pb-8 last:pb-0">
                  {/* Vertical line */}
                  {i < CMS.itinerary.length - 1 && (
                    <div className="absolute left-[18px] top-8 bottom-0 w-px bg-gradient-to-b from-amber-500 to-amber-100" />
                  )}
                  {/* Dot */}
                  <div className="absolute left-0 top-1 w-9 h-9 rounded-full bg-white border-2 border-amber-500 flex items-center justify-center z-10 shadow-md">
                    <span className="text-[10px] font-black text-amber-600">{step.day}</span>
                  </div>
                  <div className="bg-white p-8 rounded-3xl border border-slate-100 hover:border-amber-200 hover:shadow-lg transition-all duration-300">
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <span className="text-[10px] font-black bg-amber-100 text-amber-700 px-3 py-1 rounded-full uppercase tracking-widest">Day 0{step.day}</span>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                        <Clock size={10} /> {step.duration}
                      </span>
                    </div>
                    <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight mb-1">{step.title}</h3>
                    <p className="text-xs font-bold text-amber-600 uppercase tracking-widest mb-3">{step.subtitle}</p>
                    <p className="text-sm text-slate-500 leading-relaxed mb-4">{step.desc}</p>
                    <div className="text-[10px] font-black text-amber-900 uppercase tracking-widest flex items-center gap-2">
                      <Zap size={12} className="text-amber-500" /> {step.highlight}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="sticky top-24 space-y-6 reveal-scale">
              {/* MEDICAL PROTOCOL */}
              <div className="bg-slate-950 p-10 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/5 rounded-full -translate-y-1/2 translate-x-1/2" />
                <HeartPulse className="text-amber-500 mb-6 relative z-10" size={36} />
                <h4 className="text-xl font-black uppercase mb-2 tracking-tight relative z-10">Medical Protocol</h4>
                <p className="text-slate-500 text-xs mb-8 relative z-10">All participants must comply with Uttarakhand DM regulations for high-altitude pilgrimage.</p>
                <div className="space-y-5 relative z-10">
                  {[
                    { icon: Stethoscope, text: "MBBS Fitness Certificate mandatory for ILP/PAP processing at SDM office." },
                    { icon: ShieldAlert, text: "Portable oxygen cylinders and pulse oximeters carried throughout. Diamox available." },
                    { icon: HeartPulse, text: "Emergency evacuation plan active at all times. Nearest hospital: Dharchula." }
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4 pb-5 border-b border-white/5 last:border-0 last:pb-0">
                      <item.icon className="text-amber-500 shrink-0 mt-0.5" size={16} />
                      <p className="text-xs text-slate-400 leading-relaxed">{item.text}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-8 pt-8 border-t border-white/10 relative z-10">
                  <div className="flex justify-between items-baseline mb-2">
                    <span className="text-4xl font-black tracking-tighter">₹35,000</span>
                    <span className="text-[10px] text-slate-500 uppercase font-bold">Per Person</span>
                  </div>
                  <p className="text-slate-600 text-xs mb-6">All-inclusive: transport, accommodation, meals, permits, oxygen, guide.</p>
                  <Link href="/booking" className="flex items-center justify-center gap-3 w-full bg-amber-500 text-slate-950 py-5 rounded-full font-black text-xs uppercase tracking-widest hover:bg-white transition-all group">
                    Reserve 2026 Slot <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>

              {/* DOCUMENT CHECKLIST */}
              <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
                <h4 className="font-black text-slate-900 uppercase text-xs tracking-widest mb-6 flex items-center gap-2">
                  <ShieldCheck size={14} className="text-amber-600" /> Required Documents
                </h4>
                <ul className="space-y-4">
                  {[
                    ["Original Aadhaar Card", "All participants"],
                    ["4 Passport-size Photos", "White background"],
                    ["Police Verification", "From home district"],
                    ["Blood Group Certificate", "MBBS certified"],
                    ["MBBS Fitness Certificate", "Not older than 30 days"],
                    ["Travel Insurance", "Highly recommended"]
                  ].map(([doc, note], i) => (
                    <li key={i} className="flex justify-between items-center py-2 border-b border-slate-50 last:border-0">
                      <div>
                        <p className="text-xs font-bold text-slate-800 uppercase tracking-wide">{doc}</p>
                        <p className="text-[10px] text-slate-400">{note}</p>
                      </div>
                      <CheckCircle2 size={14} className="text-amber-500 shrink-0 ml-3" />
                    </li>
                  ))}
                </ul>
              </div>

              {/* CONTACT CTA */}
              <div className="bg-amber-50 border border-amber-200 p-6 rounded-2xl flex items-center justify-between">
                <div>
                  <p className="text-xs font-black text-slate-900 uppercase tracking-wide">Quick Query?</p>
                  <p className="text-xs text-slate-500 mt-1">Our Pithoragarh team responds within 2 hours</p>
                </div>
                <div className="flex items-center gap-3">
                  <a href="tel:+917248285767" className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-amber-500 group transition-colors">
                    <Phone size={16} className="text-slate-700 group-hover:text-white transition-colors" />
                  </a>
                  <a href="mailto:hello@gotrektravels.com" className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-amber-500 group transition-colors">
                    <Mail size={16} className="text-slate-700 group-hover:text-white transition-colors" />
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </section>

        {/* ══════════════════════════════════════
            6. WORLD-CLASS REVIEWS SECTION
        ══════════════════════════════════════ */}
        <section className="py-24 bg-slate-950 overflow-hidden relative" aria-labelledby="reviews-heading">
          {/* Background decorative element */}
          <div className="absolute inset-0 opacity-5 pointer-events-none">
            <div className="absolute top-0 left-0 text-[30rem] font-black text-white leading-none select-none -translate-x-1/4 -translate-y-1/4">ॐ</div>
          </div>

          <div className="max-w-7xl mx-auto px-6 relative z-10">
            {/* Section Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 reveal-up gap-8">
              <div>
                <p className="text-[11px] font-black uppercase tracking-[0.35em] text-amber-500 mb-4">
                  Verified Pilgrim Stories
                </p>
                <h2 id="reviews-heading" className="text-4xl md:text-6xl font-black text-white uppercase tracking-tight leading-[0.9]">
                  127+ Sacred<br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500 font-serif italic lowercase tracking-normal text-5xl md:text-7xl">Journeys</span>
                </h2>
              </div>
              {/* Aggregate Rating */}
              <div className="bg-white/5 border border-white/10 backdrop-blur-sm p-6 rounded-3xl text-right min-w-[200px]">
                <div className="flex items-center justify-end gap-2 mb-2">
                  <StarRating rating={5} size={16} />
                </div>
                <p className="text-5xl font-black text-white mb-1">{CMS.stats_aggregate.rating}</p>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">{CMS.stats_aggregate.count} Verified Reviews</p>
                <div className="mt-4 space-y-1">
                  {[5, 4, 3].map((star, i) => (
                    <div key={star} className="flex items-center gap-2">
                      <span className="text-[10px] text-slate-600 font-bold w-2">{star}</span>
                      <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-amber-500 rounded-full transition-all duration-1000"
                          style={{ width: i === 0 ? '94%' : i === 1 ? '5%' : '1%' }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Main featured review */}
            <div className="relative mb-8 reveal-up">
              <div className="relative bg-gradient-to-br from-white/8 to-white/4 border border-white/10 rounded-[3rem] p-10 md:p-14 overflow-hidden">
                {/* Decorative quote mark */}
                <Quote className="absolute top-8 right-8 text-amber-500/20" size={80} />

                {/* Reviewer info */}
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  <div className="shrink-0">
                    <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center text-2xl font-black text-white shadow-xl">
                      {reviews[activeReview].name.charAt(0)}
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-4 mb-4">
                      <StarRating rating={reviews[activeReview].rating} size={16} />
                      {reviews[activeReview].verified && (
                        <span className="flex items-center gap-1 text-emerald-400 text-[11px] font-black uppercase tracking-widest">
                          <BadgeCheck size={13} /> Verified Pilgrim
                        </span>
                      )}
                      <span className="text-slate-600 text-[11px] font-bold">{reviews[activeReview].date}</span>
                    </div>
                    <h3 className="text-white font-black text-xl md:text-2xl leading-tight mb-4">"{reviews[activeReview].title}"</h3>
                    <p className="text-slate-400 leading-relaxed text-base mb-6">{reviews[activeReview].body}</p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {reviews[activeReview].tags.map((tag) => (
                        <span key={tag} className="text-[10px] font-black uppercase tracking-widest bg-white/5 border border-white/10 text-slate-400 px-3 py-1 rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-3">
                      <div>
                        <p className="text-white font-black text-sm">{reviews[activeReview].name}</p>
                        <p className="text-slate-500 text-xs flex items-center gap-1"><MapPin size={10} /> {reviews[activeReview].location}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Review navigation + dots */}
            <div className="flex items-center justify-between mb-10">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => goReview('prev')}
                  className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-amber-500 hover:border-amber-500 transition-all group"
                  aria-label="Previous review"
                >
                  <ChevronLeft size={18} className="text-white" />
                </button>
                <button
                  onClick={() => goReview('next')}
                  className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-amber-500 hover:border-amber-500 transition-all group"
                  aria-label="Next review"
                >
                  <ChevronRight size={18} className="text-white" />
                </button>
              </div>
              <div className="flex items-center gap-2">
                {reviews.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => { setIsAutoplay(false); setActiveReview(i); }}
                    className={`rounded-full transition-all duration-500 ${i === activeReview ? 'w-8 h-2 bg-amber-500' : 'w-2 h-2 bg-white/20 hover:bg-white/40'}`}
                    aria-label={`Go to review ${i + 1}`}
                  />
                ))}
              </div>
              <span className="text-slate-600 text-xs font-bold">
                {String(activeReview + 1).padStart(2, '0')} / {String(reviews.length).padStart(2, '0')}
              </span>
            </div>

            {/* Review grid thumbnails */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              {reviews.map((r, i) => (
                <button
                  key={r.id}
                  onClick={() => { setIsAutoplay(false); setActiveReview(i); }}
                  className={`p-4 rounded-2xl border text-left transition-all duration-300 group
                    ${i === activeReview
                      ? 'bg-amber-500 border-amber-500'
                      : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'}`}
                >
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm font-black mb-3
                    ${i === activeReview ? 'bg-amber-600 text-white' : 'bg-white/10 text-white'}`}>
                    {r.name.charAt(0)}
                  </div>
                  <p className={`text-[11px] font-black leading-tight mb-1 ${i === activeReview ? 'text-slate-950' : 'text-white'}`}>
                    {r.name.split(' ')[0]}
                  </p>
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={8} className={i === activeReview ? 'fill-amber-800 text-amber-800' : 'fill-amber-400 text-amber-400'} />
                    ))}
                  </div>
                </button>
              ))}
            </div>

            {/* Trust signals */}
            <div className="mt-16 pt-12 border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-8 reveal-up">
              {[
                { icon: BadgeCheck, label: "100% Verified", sub: "All reviews are from real bookings" },
                { icon: Users, label: "127+ Reviews", sub: "Across 2022–2024 yatra seasons" },
                { icon: Star, label: "4.9 / 5.0", sub: "Average pilgrim satisfaction score" },
                { icon: ShieldCheck, label: "Govt. Registered", sub: "MSME & UP Tourism certified" }
              ].map((item, i) => (
                <div key={i} className="text-center">
                  <item.icon className="text-amber-500 mx-auto mb-3" size={24} />
                  <p className="text-white font-black text-sm mb-1">{item.label}</p>
                  <p className="text-slate-600 text-xs">{item.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
            7. NATIVE ADVANTAGE
        ══════════════════════════════════════ */}
        <section className="bg-[#F5F0E8] py-24" aria-labelledby="native-heading">
          <div className="max-w-5xl mx-auto px-6 text-center reveal-up">
            <p className="text-[11px] font-black uppercase tracking-[0.35em] text-amber-700 mb-6">Why Gotrek Travels</p>
            <h2 id="native-heading" className="text-4xl md:text-7xl font-black text-slate-900 uppercase tracking-tight mb-8 leading-[0.9]">
              Native <em className="font-serif text-amber-700 not-italic lowercase tracking-normal">Logistics</em>
            </h2>
            <p className="text-slate-600 text-lg md:text-xl max-w-2xl mx-auto mb-16 font-medium leading-relaxed">
              The only agency with direct operational roots in <strong>Pithoragarh</strong>. We process your security clearances locally — no third-party intermediaries, no hidden delays, no surprises at checkpoints.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { icon: Compass, title: "Border Mastery", desc: "Direct Inner Line Permit + Protected Area Permit processing at the SDM office, Dharchula. We know the officers. Your permit is never delayed.", badge: "ILP + PAP" },
                { icon: Zap, title: "Modified Fleet", desc: "Our 4x4 vehicles are professionally tuned for high-altitude, low-oxygen conditions. Suspension upgraded for Chhialekh hanging meadow terrain.", badge: "Custom 4x4" },
                { icon: HeartPulse, title: "Medical Readiness", desc: "Portable oxygen cylinders, pulse oximeters, Diamox, and a trained first-responder accompany every batch. Safety is not optional here.", badge: "O₂ Equipped" },
                { icon: Mountain, title: "Local Intelligence", desc: "Our guides were born in these valleys. They know the micro-weather, the shortcuts, the prayer timings, and the stories the mountains hold.", badge: "Native Guides" }
              ].map((item, i) => (
                <div key={i} className="group p-10 bg-white rounded-[2.5rem] border border-slate-100 text-left hover:border-amber-300 hover:shadow-xl transition-all duration-500">
                  <div className="flex justify-between items-start mb-6">
                    <item.icon className="text-amber-600" size={32} />
                    <span className="text-[10px] font-black uppercase tracking-widest bg-amber-100 text-amber-700 px-3 py-1 rounded-full">{item.badge}</span>
                  </div>
                  <h4 className="text-white font-black uppercase text-lg mb-3 text-slate-900">{item.title}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>


        {/* ══════════════════════════════════════
            8. FAQ SECTION
        ══════════════════════════════════════ */}
        <section className="py-24 md:py-32 bg-white" aria-labelledby="faq-heading">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": CMS.faqs.flatMap((cat: any) =>
                  cat.items.map((faq: any) => ({
                    "@type": "Question",
                    "name": faq.q,
                    "acceptedAnswer": { "@type": "Answer", "text": faq.a }
                  }))
                )
              })
            }}
          />
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
              {/* Left sticky column */}
              <div className="lg:col-span-4 reveal-up lg:sticky lg:top-28">
                <p className="text-[11px] font-black uppercase tracking-[0.35em] text-amber-600 mb-5">Everything You Need to Know</p>
                <h2 id="faq-heading" className="text-4xl md:text-6xl font-black text-slate-900 uppercase tracking-tight leading-[0.88] mb-6">
                  Frequent<br />
                  <em className="font-serif text-amber-600 not-italic lowercase tracking-normal text-5xl md:text-7xl">Questions</em>
                </h2>
                <p className="text-slate-500 font-medium leading-relaxed mb-10">
                  8 years of Om Parvat Yatras. These are the questions every pilgrim asks before their first darshan.
                </p>
                <div className="flex flex-col gap-2 mb-10">
                  {CMS.faqs.map((cat: any, i: number) => (
                    <button
                      key={i}
                      onClick={() => { setActiveCategory(i); setOpenFaq(null); }}
                      className={`flex items-center gap-3 px-5 py-3.5 rounded-2xl text-left transition-all duration-300
                        ${activeCategory === i ? "bg-amber-500 text-slate-950" : "bg-slate-50 text-slate-600 hover:bg-amber-50 hover:text-amber-700"}`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full shrink-0 transition-colors ${activeCategory === i ? "bg-slate-950" : "bg-amber-400"}`} />
                      <span className="text-xs font-black uppercase tracking-widest">{cat.category}</span>
                      <span className={`ml-auto text-[10px] font-bold px-2 py-0.5 rounded-full transition-colors
                        ${activeCategory === i ? "bg-amber-600/30 text-slate-950" : "bg-slate-200 text-slate-500"}`}>{cat.items.length}</span>
                    </button>
                  ))}
                </div>
                <div className="p-6 bg-slate-950 rounded-3xl">
                  <MessageCircleQuestion className="text-amber-500 mb-4" size={24} />
                  <p className="text-white font-black text-sm mb-1">Still have questions?</p>
                  <p className="text-slate-500 text-xs mb-5 leading-relaxed">Our Pithoragarh team answers within 2 hours on call or WhatsApp.</p>
                  <a href="tel:+917248285767" className="flex items-center justify-center gap-2 w-full bg-amber-500 text-slate-950 py-3 rounded-full font-black text-xs uppercase tracking-widest hover:bg-white transition-all">
                    <Phone size={13} /> Call Us Now
                  </a>
                </div>
              </div>

              {/* Right accordion */}
              <div className="lg:col-span-8 reveal-up space-y-3">
                {CMS.faqs[activeCategory].items.map((faq: any, i: number) => {
                  const key = `${activeCategory}-${i}`;
                  const isOpen = openFaq === key;
                  return (
                    <div
                      key={key}
                      className={`rounded-3xl border overflow-hidden transition-all duration-500
                        ${isOpen ? "border-amber-300 bg-amber-50 shadow-lg shadow-amber-100" : "border-slate-100 bg-slate-50 hover:border-slate-200 hover:bg-white"}`}
                    >
                      <button
                        onClick={() => setOpenFaq(isOpen ? null : key)}
                        className="w-full flex items-start justify-between gap-6 p-7 text-left group"
                        aria-expanded={isOpen}
                      >
                        <div className="flex items-start gap-5">
                          <span className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-black transition-colors
                            ${isOpen ? "bg-amber-500 text-slate-950" : "bg-white border border-slate-200 text-slate-400"}`}>
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <h3 className={`font-black text-base leading-snug transition-colors pt-0.5
                            ${isOpen ? "text-slate-900" : "text-slate-700 group-hover:text-slate-900"}`}>{faq.q}</h3>
                        </div>
                        <span className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300
                          ${isOpen ? "bg-amber-500 rotate-180" : "bg-white border border-slate-200"}`}>
                          <ChevronDown size={16} className={isOpen ? "text-slate-950" : "text-slate-400"} />
                        </span>
                      </button>
                      <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"}`}>
                        <div className="px-7 pb-7 pl-20">
                          <div className="w-full h-px bg-amber-200 mb-5" />
                          <p className="text-slate-600 text-sm leading-relaxed">{faq.a}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
                <div className="flex items-center justify-between pt-4 px-2">
                  <p className="text-xs text-slate-400 font-medium">
                    Showing {CMS.faqs[activeCategory].items.length} questions in <span className="text-amber-600 font-bold">{CMS.faqs[activeCategory].category}</span>
                  </p>
                  {activeCategory < CMS.faqs.length - 1 && (
                    <button
                      onClick={() => { setActiveCategory(activeCategory + 1); setOpenFaq(null); }}
                      className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-amber-600 hover:text-amber-700 transition-colors"
                    >
                      Next: {CMS.faqs[activeCategory + 1].category} <ChevronRight size={14} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
            8. FINAL CTA — FULL BLEED
        ══════════════════════════════════════ */}
        <section className="relative py-32 bg-slate-950 overflow-hidden" aria-label="Book Om Parvat Yatra 2026">
          <Image src={CMS.hero.image} fill className="object-cover opacity-20" alt="Om Parvat Yatra booking call to action" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-slate-950" />
          <div className="relative z-10 max-w-4xl mx-auto px-6 text-center reveal-up">
            <p className="text-amber-400 font-black uppercase tracking-[0.35em] text-[11px] mb-8">Limited Batch Size · 2026</p>
            <h2 className="text-5xl md:text-8xl font-black text-white uppercase tracking-tight leading-[0.85] mb-8">
              Answer the<br /><span className="text-amber-400 font-serif italic lowercase tracking-normal text-6xl md:text-9xl">Sacred Call</span>
            </h2>
            <p className="text-slate-400 text-lg max-w-xl mx-auto mb-12 font-medium">
              Each batch is capped at 12 pilgrims. 2026 slots are filling. Reserve your place before the mountains close for winter.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/booking" className="flex items-center justify-center gap-3 bg-amber-500 text-slate-950 px-10 py-5 rounded-full font-black text-sm uppercase tracking-widest hover:bg-white transition-all group">
                Reserve 2026 Seat <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <a href="tel:+917248285767" className="flex items-center justify-center gap-3 bg-white/5 border border-white/20 text-white px-10 py-5 rounded-full font-black text-sm uppercase tracking-widest hover:bg-white/10 transition-all">
                <Phone size={16} /> Call Pithoragarh Office
              </a>
            </div>
            <div className="flex items-center justify-center gap-6 mt-10">
              <a href="#" className="text-slate-600 hover:text-amber-500 transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-slate-600 hover:text-amber-500 transition-colors"><Youtube size={20} /></a>
              <a href="#" className="text-slate-600 hover:text-amber-500 transition-colors"><Globe size={20} /></a>
            </div>
          </div>
        </section>
      </main>

      <style jsx global>{`
        /* ── Reveal Animations ── */
        .reveal-up { opacity: 0; transform: translateY(50px); transition: opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1), transform 0.9s cubic-bezier(0.16, 1, 0.3, 1); }
        .reveal-scale { opacity: 0; transform: scale(0.93); transition: opacity 1.1s cubic-bezier(0.16, 1, 0.3, 1), transform 1.1s cubic-bezier(0.16, 1, 0.3, 1); }
        .reveal-left { opacity: 0; transform: translateX(-50px); transition: opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1), transform 0.9s cubic-bezier(0.16, 1, 0.3, 1); }
        .reveal-right { opacity: 0; transform: translateX(50px); transition: opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1), transform 0.9s cubic-bezier(0.16, 1, 0.3, 1); }
        .reveal-active { opacity: 1 !important; transform: translate(0) scale(1) !important; }

        /* ── Typography tweaks ── */
        em { font-style: italic; }

        /* ── Smooth scroll ── */
        html { scroll-behavior: smooth; }

        /* ── Scrollbar ── */
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0f172a; }
        ::-webkit-scrollbar-thumb { background: #d97706; border-radius: 2px; }
      `}</style>
    </>
  );
}