"use client";
import { useState, useEffect, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import ExpeditionsSection from "../components/components/Expeditionssection";
import WhyChooseUs from "../components/WhyChooseUs";
import ElfsightReviews from "../components/components/ElfsightReviews";
import {
  X, CheckCircle2, ArrowRight, Loader2, Landmark, Sparkles,
  Map, Star, ChevronDown, Phone, Mail,
  Shield, Award, Clock, Users,
  ShieldCheck
} from "lucide-react";

// ─────────────────────────────────────────────────────────────
// TOP BAR — static, no marquee/animation, no blur
// ─────────────────────────────────────────────────────────────
const TopBar = () => (
  <div className="w-full bg-slate-950 border-b border-slate-800">
    <div className="max-w-7xl mx-auto px-6 py-2 flex flex-wrap items-center gap-x-4 gap-y-1">
      <span className="text-[9px] font-black text-white uppercase tracking-[0.25em]">
        2026 Bookings Open — Adi Kailash Yatra
      </span>
      <span className="text-[9px] font-semibold text-slate-500 uppercase tracking-[0.18em]">
        Inner Line Permit · KMVN Approved · Pithoragarh Expert Guides
      </span>
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────
// STAT CARD
// ─────────────────────────────────────────────────────────────
const StatCard = ({
  num,
  label,
  icon,
}: {
  num: string;
  label: string;
  icon: ReactNode;
}) => (
  <div className="flex flex-col items-center gap-2 px-6 py-5 rounded-2xl border border-white/10 bg-white/[0.04]">
    <div className="text-amber-500 mb-1">{icon}</div>
    <span className="text-3xl md:text-4xl font-black text-white tracking-tighter">{num}</span>
    <span className="text-[9px] font-black text-slate-400 uppercase tracking-[0.22em] text-center leading-tight">
      {label}
    </span>
  </div>
);

// ─────────────────────────────────────────────────────────────
// MAIN PAGE
// ─────────────────────────────────────────────────────────────
export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [showPopup, setShowPopup] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const WHATSAPP_NUMBER = "917248285767";

  // One-time slide-in for section text — fires once per element as it
  // enters view, then disconnects. Not continuous, so it doesn't carry
  // the cost of the marquees/animations removed earlier.
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('.reveal-slide');
    if (!els.length) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-slide-active');
          obs.unobserve(entry.target);
        }
      }),
      { threshold: 0.15 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  // Auto-open the offer popup once, after a short delay. No localStorage
  // check, no entrance animation — just a plain timer so it still shows
  // up on load without adding paint/JS cost.
  useEffect(() => {
    const t = setTimeout(() => setShowPopup(true), 3000);
    return () => clearTimeout(t);
  }, []);

  // ── DATA ────────────────────────────────────────────────────
  const slides = [
    {
      title: "Adi Kailash",
      subtitle: "Chhota Kailash — Abode of Lord Shiva in Vyas Valley",
      tag: "Most Sacred in India · Opens May 8, 2026",
      image: "/gallery/adi-kailash7.webp",
    },
    {
      title: "Om Parvat",
      subtitle: "The Divine 'ॐ' Carved in Snow by Nature Itself",
      tag: "Witness the Sacred OM Symbol",
      image: "/gallery/Om-parvat.webp",
    },
    {
      title: "Darma Valley",
      subtitle: "Panchachuli Peaks · Untouched Himalayan Wilderness",
      tag: "Hidden Gem of Kumaon",
      image: "/gallery/Darma-Valley.webp",
    },
  ];

  const expeditions = [
    {
      title: "Adi Kailash Yatra Package",
      location: "Pithoragarh, Uttarakhand",
      duration: "5D-4N",
      price: "38,000/ 28000",
      slug: "adi-kailash",
      image: "/gallery/group-memory-05.webp",
    },
    {
      title: "Adi Kailash From Kathgodam",
      location: "Kathgodam → Dharchula → Gunji",
      duration: "5D-4N",
      price: "25,000",
      slug: "adi-kailash-yatra-from-haldwani",
      image: "/gallery/group-memory-09.webp",
    },
    {
      title: "Adi Kailash From Delhi",
      location: "Delhi → Pithoragarh → Gunji",
      duration: "5D-4N",
      price: "35,000",
      slug: "adi-kailash-from-delhi",
      image: "/gallery/group-memory-03.webp",
    },
    {
      title: "Om Parvat Darshan",
      location: "Dharchula · Nabhidhang",
      duration: "5D-4N",
      price: "35,000",
      slug: "om-parvat",
      image: "/gallery/group-memory-01.webp",
    },
    {
      title: "Kailash Mansarovar",
      location: "Tibet Border · Lipulekh Pass",
      duration: "14D-13N",
      price: "2,50,000",
      slug: "kailash-mansarovar",
      image: "/gallery/mansarovar.jpg",
    },
    {
      title: "Darma Valley",
      location: "Kumaon Himalayas · Panchachuli",
      duration: "4D-2N",
      price: "25,000",
      slug: "darma-valley",
      image: "/gallery/Darma-Valley.webp",
    },
    {
      title: "Khaliya Top Trek",
      location: "Munsyari · Kumaon",
      duration: "4D-2N",
      price: "17,000",
      slug: "munsyari",
      image: "/gallery/khaliya-top.jpg",
    },
    {
      title: "Aerial Kailash Mansarovar",
      location: "Lucknow → Lucknow",
      duration: "3D-2N",
      price: "70,001",
      slug: "aerial-kailash-mansarovar",
      image: "/gallery/mansarovar.jpg",
    },
  ];

  const adiKailashTiers = [
    {
      key: "standard",
      slug: "adi-kailash-yatra-standard",
      label: "Standard Yatra Package",
      tagline: "Budget-Friendly Circuit",
      price: "28,000",
      priceNote: "Per Person · Ex Delhi",
      featured: false,
      features: [
        "Delhi Direct Departure",
        "Clean & Hygienic Homestays",
        "Adi Kailash · Om Parvat · Parvati Sarovar Darshan",
        "Inner Line Permit Fully Managed",
        "Dedicated Tour Coordinator",
      ],
    },
    {
      key: "premium",
      slug: "adi-kailash-spiritual-expedition-premium",
      label: "Premium Spiritual Expedition",
      tagline: "All-Inclusive Luxury",
      price: "38,000",
      priceNote: "Per Person · Kathgodam Pickup",
      featured: true,
      features: [
        "Premium SUV — Scorpio / Isuzu",
        "Premium Hotel + Wooden Cottage Stays",
        "Female Trek Leader + Photography Crew",
        "Priority Oxygen & Medical Support",
        "Jageshwar · Patal Bhuvaneshwar · Kainchi Dham",
      ],
    },
  ];

  const faqs = [
    {
      q: "01. When does Adi Kailash Yatra 2026 open — and what is the best month?",
      a: "The KMVN officially opens the Adi Kailash & Om Parvat Yatra from May 8, 2026. The first phase runs until June 10. The best window is late May–June for snow and alpine flora, and September–October for crystal-clear views of Chhota Kailash peak. We avoid July–August due to monsoon landslide risk on the Dharchula–Gunji road.",
    },
    {
      q: "02. How does GoTrek handle the Inner Line Permit (ILP)?",
      a: "We manage the entire ILP liaison on your behalf via the Dharchula SDM office — processing it 15 days before your arrival. You provide: Aadhar Card, 4 passport-size photos, and a Police Verification Certificate (or valid Passport). We handle all ITBP checkpoint submissions for Gunji, Nabi, and Napalchu.",
    },
    {
      q: "03. Is Adi Kailash reachable by vehicle, or do I need to trek?",
      a: "Yes — a major upgrade! A motorable road now reaches Jolingkong (the Adi Kailash base camp) and Nabhidhang (the Om Parvat viewing point). We use high-clearance 4×4 Bolero or Force Traveler vehicles. However, the altitude exceeds 14,000 ft, so 2 weeks of light cardio prep is strongly advised to handle AMS.",
    },
    {
      q: "04. What sacred sites are covered on the Adi Kailash & Om Parvat circuit?",
      a: "The full circuit includes: Parvati Sarovar (the holy lake reflecting Chhota Kailash), Gauri Kund, Kunti Parvat, Pandav Fort, Vyas Cave, and the Om Parvat viewing sunrise at Nabhidhang. We also incorporate Jageshwar Dham, Patal Bhuvaneshwar, and Chitai Golu Devta en route from Pithoragarh.",
    },
    {
      q: "05. What Medical Fitness certificate is required for ITBP checkpoints?",
      a: "A certificate from a registered MBBS doctor confirming fitness for high-altitude travel above 5,000 metres is mandatory. It must explicitly mention Blood Pressure readings and Respiratory health. This is required at every ITBP checkpoint — from Dharchula through Gunji to Nabi.",
    },
    {
      q: "06. How is GoTrekTravels different from KMVN's own packages?",
      a: "KMVN manages the official route and infrastructure. GoTrekTravels is a native Pithoragarh operator providing private, customized yatras — with IMF-certified guides, 4×4 vehicles, satellite phones, oxygen cylinders, better accommodation, and 24/7 personal support that KMVN group tours simply cannot match.",
    },
    {
      q: "07. What is the Om Parvat OM darshan experience like?",
      a: "We depart from Nabi/Napalchu camp before dawn to reach Nabhidhang at sunrise. At 3,600 metres, the sacred OM (ॐ) formed by permanent snow deposition on the rock face of Om Parvat becomes clearly visible. This geographical miracle — untouched by human hands — is considered one of the most profound spiritual sights in the Himalayas.",
    },
    {
      q: "08. Will phones and internet work in Gunji, Nabi, and Jolingkong?",
      a: "BSNL is the only network in the inner valleys, though it remains patchy. Most villages (Gunji, Nabi, Napalchu) now have satellite Wi-Fi PCOs where you can WhatsApp or call family. Our guides carry a satellite phone for emergency communication beyond all network zones.",
    },
    {
      q: "09. What is the emergency protocol for Acute Mountain Sickness (AMS)?",
      a: "All GoTrek guides are trained in AMS recognition and treatment. Every vehicle carries a Gamow bag, supplemental oxygen, and a first-aid kit. We have direct emergency tie-ups with the ITBP Medical Camp at Gunji and the nearest Army hospital. Rapid descent and evacuation protocols are pre-planned for every trip.",
    },
    {
      q: "10. What is the cancellation policy for weather or government disruptions?",
      a: "If the yatra is blocked before commencement by government orders, natural disaster, or KMVN closure — we offer a full credit transferable to the next available 2026 batch at no penalty. For disruptions mid-trip, we provide a transparent pro-rata refund based on services utilized. Force majeure is handled with zero hidden charges.",
    },
  ];

  const sacredTemples = [
    {
      name: "Kainchi Dham",
      deity: "Neem Karoli Baba Ashram",
      image: "/temples/kainchi.jpg",
      desc: "The world-famous ashram in Bhowali that inspired Steve Jobs, Mark Zuckerberg, and Julia Roberts. A mandatory spiritual stop before entering the Himalayas.",
      icon: <Sparkles size={18} />,
      slug: "kainchi-dham",
    },
    {
      name: "Chitai Golu Devta",
      deity: "God of Justice · Almora",
      image: "/temples/chitai.jpg",
      desc: "The temple of ten thousand bells — pilgrims tie bells to seek justice and divine protection before crossing ITBP checkposts into the inner Himalayan valleys.",
      icon: <CheckCircle2 size={18} />,
      slug: "chitai-golu-devta",
    },
    {
      name: "Jageshwar Dham",
      deity: "Lord Shiva · Jyotirlinga",
      image: "/temples/jageshwar.jpg",
      desc: "124 ancient stone temples inside a dense Deodar cedar forest — considered one of the 12 Jyotirlingas. The spiritual heart of Kumaon and a must-visit on every Adi Kailash circuit.",
      icon: <Landmark size={18} />,
      slug: "jageshwar-dham",
    },
    {
      name: "Patal Bhuvaneshwar",
      deity: "Cave Temple · Lord Shiva",
      image: "/temples/patal.jpg",
      desc: "A limestone cave temple near Gangolihat where 33 crore deities are believed to reside. Ancient scriptures say Adi Shankaracharya himself discovered this subterranean marvel.",
      icon: <Map size={18} />,
      slug: "patal-bhuvaneshwar",
    },
  ];

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const fd = new FormData(e.currentTarget);
    const msg = `*New Inquiry — GoTrek Travels 2026*%0A%0A*Name:* ${fd.get("fullName")}%0A*WhatsApp:* ${fd.get("phone")}%0A*Destination:* ${fd.get("destination")}%0A*Travellers:* ${fd.get("travellers")}%0A*Month:* ${fd.get("month")}%0A%0A_Please share the 2026 PDF itinerary, permit checklist, and pricing._`;
    setIsSubmitting(false);
    setFormSubmitted(true);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
  };

  // ────────────────────────────────────────────────────────────
  // RENDER
  // ────────────────────────────────────────────────────────────
  return (
    <main className="min-h-screen bg-white">

      {/* ── JSON-LD SEO Schema ─────────────────────────────── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "TravelAgency",
            name: "GoTrek Travels",
            url: "https://www.gotrektravels.com",
            telephone: "+91-72482-85767",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Roadways Workshop Road",
              addressLocality: "Pithoragarh",
              addressRegion: "Uttarakhand",
              postalCode: "262501",
              addressCountry: "IN",
            },
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "1000",
            },
            description:
              "Expert-guided Adi Kailash Om Parvat Yatra 2026, Kailash Mansarovar, Chhota Kailash, Darma Valley and Khaliya Top trek packages from Pithoragarh, Uttarakhand. KMVN approved, IMF-certified Kumaoni guides. Inner Line Permit managed.",
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Himalayan Pilgrimage Packages 2026",
            },
            sameAs: [
              "https://www.instagram.com/gotrek.travels/",
              "https://www.facebook.com/people/GoTrekTravels/61579709714457/",
            ],
          }),
        }}
      />

      <TopBar />

      {/* ════════════════════════════════════
          POPUP MODAL — button-triggered only, no blur/animation
      ════════════════════════════════════ */}
      {showPopup && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80" onClick={() => setShowPopup(false)} />
          <div className="relative w-full max-w-lg rounded-2xl bg-white overflow-hidden">
            <button
              onClick={() => setShowPopup(false)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full text-slate-400 hover:text-slate-900 hover:bg-slate-100"
            >
              <X size={22} strokeWidth={2.5} />
            </button>

            <div className="p-8">
              {!formSubmitted ? (
                <div>
                  <span className="text-[9px] font-black uppercase tracking-[0.35em] text-amber-500">
                    Exclusive Early-Bird Offer
                  </span>
                  <h2 className="font-black text-slate-900 uppercase tracking-tight text-3xl mb-1 mt-2">
                    Save Up to <span className="text-amber-500">₹5,000</span>
                  </h2>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight mb-5">
                    Lock the lowest price for Adi Kailash Yatra 2026
                  </p>

                  <form className="space-y-3" onSubmit={handleFormSubmit}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        required
                        name="fullName"
                        type="text"
                        placeholder="Your Name"
                        autoComplete="name"
                        className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl px-4 py-3 text-sm font-semibold focus:border-amber-500 outline-none"
                        style={{ fontSize: "16px" }}
                      />
                      <input
                        required
                        name="phone"
                        type="tel"
                        placeholder="+91 7248285767"
                        autoComplete="tel"
                        inputMode="tel"
                        className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl px-4 py-3 text-sm font-semibold focus:border-amber-500 outline-none"
                        style={{ fontSize: "16px" }}
                      />
                    </div>

                    <select
                      name="destination"
                      className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl px-4 py-3 text-sm font-semibold focus:border-amber-500 outline-none"
                      style={{ fontSize: "16px" }}
                    >
                      <option value="Adi Kailash & Om Parvat">Adi Kailash & Om Parvat — Chhota Kailash</option>
                      <option value="Kailash Mansarovar Yatra">Kailash Mansarovar Yatra 2026</option>
                      <option value="Aerial Kailash Mansarovar">Aerial Kailash Mansarovar</option>
                      <option value="Darma Valley">Darma Valley & Panchachuli</option>
                      <option value="Khaliya Top Trek">Khaliya Top — Munsyari</option>
                    </select>

                    <button
                      disabled={isSubmitting}
                      type="submit"
                      className="w-full py-4 rounded-xl font-black text-[10px] uppercase tracking-[0.3em] flex items-center justify-center gap-3 bg-slate-900 text-white disabled:opacity-70"
                    >
                      {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Claim My Discount <ArrowRight size={14} /></>}
                    </button>
                    <p className="text-[9px] text-center text-slate-400 font-bold uppercase tracking-widest">
                      No Credit Card Required • Instant WhatsApp Confirmation
                    </p>
                  </form>
                </div>
              ) : (
                <div className="flex flex-col items-center text-center py-8">
                  <CheckCircle2 className="w-10 h-10 text-green-500 mb-4" />
                  <h2 className="font-black text-slate-900 uppercase tracking-tight text-3xl mb-3">Offer Locked!</h2>
                  <p className="text-slate-500 font-medium text-sm mb-6 max-w-[260px]">
                    Check WhatsApp for your discount code, 2026 itinerary & permit checklist.
                  </p>
                  <button
                    onClick={() => setShowPopup(false)}
                    className="px-8 py-4 rounded-xl font-black text-[10px] uppercase tracking-widest bg-slate-900 text-white"
                  >
                    Back to Website
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ════════════════════════════════════
          HERO — static, single active slide, no crossfade/scale
      ════════════════════════════════════ */}
      <section className="relative h-screen w-full flex items-center bg-[#070a0f]">
        <div className="absolute inset-0">
          <Image
            src={slides[currentSlide].image}
            alt={slides[currentSlide].title}
            fill
            priority
            className="object-cover object-[center_30%]"
            sizes="100vw"
            quality={75}
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(105deg, rgba(5,7,10,0.88) 0%, rgba(3,4,5,0.5) 40%, rgba(5,7,10,0.15) 70%, transparent 100%), linear-gradient(to top, rgba(5,7,10,0.9) 0%, transparent 45%)",
            }}
          />
        </div>

        <div className="absolute inset-0 z-30 flex flex-col items-start justify-center px-6 md:px-20 lg:px-28">
          <div className="max-w-4xl mt-28 md:mt-20">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-[2px] w-8 md:w-12 rounded-full bg-amber-500" />
              <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.35em] px-3 py-1.5 rounded-full border border-amber-500/30 text-amber-400 bg-amber-500/10">
                {slides[currentSlide]?.tag}
              </span>
            </div>

            <h1 className="text-[clamp(3.5rem,10vw,9rem)] font-black uppercase tracking-tighter leading-[0.87] mb-4 text-white">
              {slides[currentSlide]?.title}
            </h1>

            <p className="text-base md:text-xl text-amber-100/80 font-serif italic mb-6 pl-4 md:pl-5 border-l-2 border-amber-500/50">
              {slides[currentSlide]?.subtitle}
            </p>

            <div className="flex flex-row items-center gap-3 mb-10">
              <Link
                href="/booking"
                className="px-6 py-3.5 md:px-9 md:py-4 rounded-xl font-black text-[10px] md:text-[11px] uppercase tracking-wider text-slate-950 bg-amber-500 flex items-center gap-2"
              >
                Book Yatra 2026 <ArrowRight size={13} />
              </Link>
              <Link
                href="/destinations"
                className="px-6 py-3.5 md:px-9 md:py-4 rounded-xl font-black text-[10px] md:text-[11px] uppercase tracking-wider text-white border border-white/18 bg-white/[0.06]"
              >
                View All Packages
              </Link>
            </div>

            <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl border border-white/10 bg-black/50">
              <div className="flex gap-0.5 text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={11} fill="currentColor" />
                ))}
              </div>
              <span className="text-[9px] font-black text-amber-300 uppercase tracking-widest">
                1,000+ यात्रियों का भरोसा
              </span>
              <span className="text-white/20 text-xs">|</span>
              <span className="text-[9px] font-black text-white uppercase tracking-wider">
                4.9 Google Rating
              </span>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-1.5 rounded-full ${i === currentSlide ? "w-10 bg-amber-500" : "w-2.5 bg-white/25"}`}
            />
          ))}
        </div>
      </section>

      {/* ════════════════════════════════════
          ADI KAILASH — STANDARD vs PREMIUM
      ════════════════════════════════════ */}
      <section className="relative bg-slate-950 py-24 md:py-32" id="adi-kailash-packages">
        <div className="max-w-6xl mx-auto px-6">
          <div className="reveal-slide text-center max-w-2xl mx-auto mb-20">
            <div className="flex items-center justify-center gap-3 mb-5">
              <span className="h-px w-8 bg-amber-500 inline-block" />
              <span className="text-[10px] font-black uppercase tracking-[0.35em] text-amber-500">
                Adi Kailash Yatra 2026 · Choose Your Tier
              </span>
              <span className="h-px w-8 bg-amber-500 inline-block" />
            </div>

            <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tight leading-[0.95] mb-6">
              Standard <em className="not-italic font-serif text-amber-400 lowercase font-light mx-1">or</em> Premium
            </h2>

            <p className="text-slate-400 font-medium text-sm md:text-base leading-relaxed max-w-lg mx-auto">
              Same sacred circuit — Adi Kailash, Om Parvat &amp; Parvati Sarovar — tailored perfectly to your travel style.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch">
            {adiKailashTiers.map((tier) => (
              <div
                key={tier.key}
                className={`relative rounded-[2.5rem] p-8 md:p-12 flex flex-col justify-between border ${
                  tier.featured
                    ? "bg-neutral-900 border-amber-500/30"
                    : "bg-neutral-900/40 border-white/[0.04]"
                }`}
              >
                {tier.featured && (
                  <div className="absolute -top-3.5 right-10 px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest bg-amber-500 text-slate-950 flex items-center gap-1.5">
                    <Sparkles size={11} className="fill-current" /> Recommended Option
                  </div>
                )}

                <div>
                  <span
                    className={`inline-block text-[9px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full mb-6 ${
                      tier.featured
                        ? "text-amber-400 bg-amber-500/10 border border-amber-500/20"
                        : "text-slate-400 bg-white/[0.03] border border-white/[0.05]"
                    }`}
                  >
                    {tier.tagline}
                  </span>

                  <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white mb-2">
                    {tier.label}
                  </h3>

                  <div className="flex items-baseline gap-2.5 my-6 pb-6 border-b border-white/[0.05]">
                    <span className={`text-4xl md:text-5xl font-black tracking-tighter ${tier.featured ? "text-amber-400" : "text-white"}`}>
                      ₹{tier.price}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                      {tier.priceNote}
                    </span>
                  </div>

                  <div className="space-y-4 mb-12">
                    {tier.features.map((f) => (
                      <div key={f} className="flex items-start gap-3">
                        {tier.featured ? (
                          <ShieldCheck size={16} className="mt-0.5 flex-shrink-0 text-amber-400" />
                        ) : (
                          <CheckCircle2 size={16} className="mt-0.5 flex-shrink-0 text-amber-500" />
                        )}
                        <span className={`text-sm font-medium leading-snug ${tier.featured ? "text-slate-200" : "text-slate-400"}`}>
                          {f}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  href="/expeditions/adi-kailash"
                  className={`flex items-center justify-center gap-2.5 w-full py-4 rounded-xl font-black text-xs uppercase tracking-widest ${
                    tier.featured
                      ? "text-slate-950 bg-amber-500"
                      : "text-white bg-white/[0.04] border border-white/[0.08]"
                  }`}
                >
                  Configure {tier.featured ? "Premium" : "Standard"} Experience
                  <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════
          STATS STRIP
      ════════════════════════════════════ */}
      <div className="bg-[#0f172a]">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard num="15+" label="Years in Kumaon Himalayas" icon={<Clock size={18} />} />
            <StatCard num="4,200+" label="Pilgrims Served" icon={<Users size={18} />} />
            <StatCard num="98%" label="Yatra Success Rate" icon={<Shield size={18} />} />
            <StatCard num="4.9★" label="Google Rating" icon={<Star size={18} />} />
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════
          EXPEDITIONS GRID
      ════════════════════════════════════ */}
      <div className="p-6">
        <ExpeditionsSection expeditions={expeditions} />
      </div>

      {/* ════════════════════════════════════
          WHY CHOOSE US
      ════════════════════════════════════ */}
      <WhyChooseUs />

      {/* ════════════════════════════════════
          SACRED TEMPLES
      ════════════════════════════════════ */}
      <section className="py-20 md:py-28 bg-slate-950" id="temples">
        <div className="max-w-6xl mx-auto px-6">
          <div className="reveal-slide max-w-2xl mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-500">
              The Sacred Kumaon Circuit
            </p>
            <h2 className="mt-2 text-3xl md:text-5xl font-bold text-white">
              Temples of Kumaon
            </h2>
            <p className="mt-3 text-sm md:text-base text-slate-400 leading-relaxed">
              Every Adi Kailash Yatra passes through ancient sacred sites on the route
              from Pithoragarh. We build these temples into your itinerary as part of
              a full Kumaon pilgrimage circuit.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {sacredTemples.map((temple, i) => (
              <Link
                href={`/${temple.slug}`}
                key={i}
                className="block rounded-2xl border border-slate-800 bg-slate-900/40 overflow-hidden"
              >
                <div className="relative h-44 w-full bg-slate-950">
                  <Image
                    src={temple.image}
                    alt={temple.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover"
                  />
                  <div className="absolute bottom-3 left-3 flex h-9 w-9 items-center justify-center rounded-lg bg-slate-950/80 border border-white/10 text-amber-400">
                    {temple.icon}
                  </div>
                </div>

                <div className="p-4">
                  <h3 className="text-base font-semibold text-white">
                    {temple.name}
                  </h3>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-wide text-amber-500/80">
                    {temple.deity}
                  </p>
                  <p className="mt-2 text-xs text-slate-400 leading-relaxed line-clamp-3">
                    {temple.desc}
                  </p>
                  <div className="mt-4 flex items-center gap-1.5 text-xs font-medium text-amber-500">
                    Explore
                    <ArrowRight size={12} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════
          GOOGLE REVIEWS
      ════════════════════════════════════ */}
      <section className="py-12 bg-slate-900">
        <ElfsightReviews />
      </section>

      {/* ════════════════════════════════════
          ENQUIRY FORM
      ════════════════════════════════════ */}
      <section className="py-20 md:py-28 bg-slate-950" id="enquiry">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="reveal-slide">
              <p className="text-xs font-semibold uppercase tracking-widest text-amber-500">
                Plan Your Yatra 2026
              </p>
              <h2 className="mt-3 text-3xl md:text-5xl font-bold text-white leading-tight">
                Planning Adi Kailash, Om Parvat or Kailash Mansarovar in 2026?
              </h2>
              <p className="mt-4 text-slate-400 text-sm md:text-base leading-relaxed">
                Our native Kumaoni specialists — based in Pithoragarh — will design
                your complete Chhota Kailash yatra itinerary covering Jolingkong,
                Parvati Sarovar, Gauri Kund, and Om Parvat darshan at Nabhidhang
                within 2 hours, free of charge.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  { icon: <CheckCircle2 size={16} />, text: "Full Inner Line Permit (ILP) + ITBP checkpoint clearance handled" },
                  { icon: <Shield size={16} />, text: "Parvati Sarovar · Gauri Kund · Jolingkong · Nabhidhang — all covered" },
                  { icon: <Award size={16} />, text: "KMVN Approved · Govt. of India Licensed · IMF-Certified Guides" },
                  { icon: <Clock size={16} />, text: "Satellite phone support at all ITBP checkposts — Gunji, Nabi, Napalchu" },
                ].map((pt, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="mt-0.5 text-amber-500">{pt.icon}</span>
                    <p className="text-sm text-slate-300 leading-relaxed">{pt.text}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-6 text-sm">
                <a href="tel:+917248285767" className="flex items-center gap-2 text-slate-400">
                  <Phone size={14} className="text-amber-500" />
                  +91 72482 85767
                </a>
                <a href="mailto:mail@gotrektravels.com" className="flex items-center gap-2 text-slate-400">
                  <Mail size={14} className="text-amber-500" />
                  mail@gotrektravels.com
                </a>
              </div>
            </div>

            <div className="rounded-2xl bg-white p-6 md:p-8">
              <div className="flex items-center gap-2">
                <div className="flex gap-0.5 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} fill="currentColor" />
                  ))}
                </div>
                <span className="text-xs font-medium text-slate-500">
                  4.9/5 · 1,000+ verified reviews
                </span>
              </div>
              <h3 className="mt-2 text-xl font-bold text-slate-900">Get My Free Yatra Plan</h3>
              <p className="mt-1 pb-5 mb-5 text-xs text-slate-400 border-b border-slate-100">
                Adi Kailash · Om Parvat · Kailash Mansarovar — expert calls back in 2 hrs
              </p>

              <form className="space-y-4" onSubmit={handleFormSubmit}>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-500">Full Name *</label>
                    <input
                      required
                      name="fullName"
                      type="text"
                      placeholder="Your Name"
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-500">WhatsApp *</label>
                    <input
                      required
                      name="phone"
                      type="tel"
                      placeholder="+91 7248285767"
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-500">Destination *</label>
                  <select
                    name="destination"
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none"
                  >
                    <option value="Adi Kailash & Om Parvat">Adi Kailash & Om Parvat — Chhota Kailash (Top Choice)</option>
                    <option value="Kailash Mansarovar Yatra">Kailash Mansarovar Yatra 2026</option>
                    <option value="Aerial Kailash Mansarovar">Aerial Kailash Mansarovar Darshan</option>
                    <option value="Darma Valley">Darma Valley & Panchachuli</option>
                    <option value="Khaliya Top Trek">Khaliya Top Trek — Munsyari</option>
                    <option value="Char Dham Yatra">Char Dham Yatra 2026</option>
                    <option value="Other">Not Sure Yet — Help Me Decide</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-500">No. of Travellers</label>
                    <select
                      name="travellers"
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none"
                    >
                      <option>1–2</option>
                      <option>3–5</option>
                      <option>6–10</option>
                      <option>11–20</option>
                      <option>20+</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-500">Preferred Month</label>
                    <select
                      name="month"
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none"
                    >
                      <option>May 2026</option>
                      <option>June 2026</option>
                      <option>Sep 2026</option>
                      <option>Oct 2026</option>
                    </select>
                  </div>
                </div>

                <button
                  disabled={isSubmitting}
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 py-3 text-sm font-semibold text-white disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      Send My Free Itinerary
                      <ArrowRight size={14} />
                    </>
                  )}
                </button>
                <p className="text-center text-xs text-slate-400">
                  🔒 Your details are 100% safe. We never share data.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════
          FAQ
      ════════════════════════════════════ */}
      <section className="py-20 md:py-28 bg-white" id="faq">
        <div className="max-w-3xl mx-auto px-6">
          <div className="reveal-slide text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="h-px w-10 bg-amber-500 inline-block" />
              <span className="text-[9px] font-black uppercase tracking-[0.35em] text-amber-500">
                Adi Kailash · Om Parvat · Kailash Mansarovar
              </span>
              <span className="h-px w-10 bg-amber-500 inline-block" />
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 uppercase tracking-tighter">
              Yatra <span className="text-amber-500">FAQ</span>
            </h2>
            <div className="w-14 h-2 rounded-full mx-auto mt-5 bg-amber-500" />
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`rounded-2xl border-2 overflow-hidden ${
                  openFaq === index ? "border-amber-500" : "border-slate-100"
                }`}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-5 md:p-6 text-left gap-4"
                  style={{ background: openFaq === index ? "#fffbeb" : "#fff" }}
                >
                  <span className="font-black text-slate-900 uppercase tracking-tight text-sm md:text-[15px] leading-tight">
                    {faq.q}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      openFaq === index ? "bg-amber-500" : "bg-slate-100"
                    }`}
                  >
                    <ArrowRight
                      size={14}
                      className={openFaq === index ? "text-white rotate-90" : "text-slate-500"}
                    />
                  </div>
                </button>
                {openFaq === index && (
                  <div className="px-5 md:px-6 pb-6 text-slate-600 font-medium text-sm leading-relaxed" style={{ background: "#fffbeb" }}>
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════
          FINAL CTA
      ════════════════════════════════════ */}
      <section className="relative py-24 md:py-32 text-center bg-[#050709]">
        <div className="reveal-slide relative z-10 max-w-4xl mx-auto px-6">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="h-px w-12 bg-amber-500 inline-block" />
            <span className="text-[9px] font-black uppercase tracking-[0.4em] text-amber-400">
              Begin Your Sacred Himalayan Journey
            </span>
            <span className="h-px w-12 bg-amber-500 inline-block" />
          </div>
          <h2 className="text-4xl md:text-7xl font-black text-white uppercase tracking-tighter leading-[0.88] mb-6">
            Ready for Your<br />
            <em className="not-italic font-serif text-amber-500 lowercase tracking-normal text-5xl md:text-8xl">
              Adi Kailash
            </em>{" "}
            Yatra?
          </h2>
          <p className="text-slate-400 text-base md:text-lg font-medium max-w-xl mx-auto mb-10 leading-relaxed">
            4,200+ pilgrims have witnessed the sacred OM of Om Parvat and the Parvati Sarovar reflection of Chhota Kailash with GoTrek Travels. Season 2026 opens May 8 — permits are limited.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/booking"
              className="flex items-center gap-3 px-10 py-5 rounded-full font-black text-sm uppercase tracking-widest text-slate-950 bg-amber-500"
            >
              Reserve My 2026 Slot <ArrowRight size={16} />
            </Link>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Namaste%20GoTrekTravels!%20I%20want%20to%20book%20Adi%20Kailash%20%26%20Om%20Parvat%20Yatra%202026.`}
              target="_blank"
              rel="nofollow noreferrer"
              className="flex items-center gap-3 px-10 py-5 rounded-full font-black text-sm uppercase tracking-widest text-white border border-white/15 bg-white/[0.06]"
            >
              💬 WhatsApp Us
            </a>
          </div>

          <div className="flex items-center justify-center gap-6 mt-12 flex-wrap">
            {[
              "🏛️ KMVN Approved",
              "🎖️ IMF Certified",
              "🌿 IATO Member",
              "⭐ 4.9★ Google Rating",
            ].map((b) => (
              <span key={b} className="text-[9px] font-black uppercase tracking-widest text-slate-500">
                {b}
              </span>
            ))}
          </div>
        </div>
      </section>

      <style jsx global>{`
        .reveal-slide {
          opacity: 0;
          transform: translateX(-24px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }
        .reveal-slide-active {
          opacity: 1;
          transform: none;
        }
        @media (prefers-reduced-motion: reduce) {
          .reveal-slide { opacity: 1; transform: none; transition: none; }
        }
      `}</style>
    </main>
  );
}