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
// CMS DATA LAYER — swap with Sanity / Strapi / Contentful fetch
// ═══════════════════════════════════════════════════════════════
const CMS = {

  // ── SEO ──────────────────────────────────────────────────────
  // KEYWORDS UPDATED: Trending 2026 high-volume terms added:
  // Panch Kailash, Parvati Sarovar, Gauri Kund, Shiva Kailash,
  // Jonglingkong Peak, Lipulekh Pass, Kuti village, Vyas Valley
  // Ravana penance Adi Kailash, Panch Kailash India, Om symbol snow
  // Adi Kailash registration 2026, Adi Kailash cost 2026, ex Delhi
  // Chhota Kailash yatra, Adi Kailash helicopter, Nabhidhang Om Parvat
  seo: {
    title: "Adi Kailash & Om Parvat Yatra 2026 | 7-Day Panch Kailash Expedition – GoTrek Travels Pithoragarh",
    description: "Book Adi Kailash Yatra 2026 from Pithoragarh, Kathgodam or Delhi. 7-day Panch Kailash circuit to Chota Kailash (Jonglingkong Peak, 14,731ft) + Om Parvat ॐ darshan via Lipulekh Pass. All-inclusive ₹35,000. ILP + PAP permits, O₂ support, Parvati Sarovar holy dip, Kainchi Dham & Chitai Golu Devta. Uttarakhand native operator since 2018.",
    keywords: [
      // ── Primary high-volume ──
      "Adi Kailash Yatra 2026",
      "Om Parvat Yatra 2026",
      "Chota Kailash Yatra 2026",
      "Chhota Kailash trek 2026",
      "Adi Kailash Om Parvat package 2026",
      "Panch Kailash Yatra 2026",
      // ── Destination specifics ──
      "Jonglingkong Peak Uttarakhand",
      "Parvati Sarovar darshan",
      "Gauri Kund Adi Kailash",
      "Nabhidhang Om Parvat viewpoint",
      "Lipulekh Pass yatra",
      "Vyas Valley expedition",
      "Kuti village trek Pithoragarh",
      "Gunji village trek",
      "Om symbol snow mountain India",
      // ── Spiritual intent ──
      "Shiva Kailash India",
      "Baba Kailash pilgrimage",
      "Ravana penance Adi Kailash",
      "Kainchi Dham Neem Karoli Baba tour",
      "Chitai Golu Devta temple Pithoragarh",
      "Panch Kailash India darshan",
      "sacred Himalaya pilgrimage 2026",
      "Lord Shiva meditation spot Kumaon",
      // ── Route / ex-city intent ──
      "Adi Kailash Yatra ex Delhi 2026",
      "Adi Kailash Yatra ex Kathgodam",
      "Adi Kailash Yatra from Pithoragarh",
      "Adi Kailash Yatra from Haldwani",
      "Adi Kailash tour ex Dharchula",
      "Adi Kailash Yatra route via Dharchula",
      // ── Commercial intent ──
      "Adi Kailash Yatra cost 2026",
      "Adi Kailash package price 2026",
      "Adi Kailash registration 2026",
      "Adi Kailash Yatra booking 2026",
      "Adi Kailash Yatra all inclusive package",
      "Adi Kailash group tour 2026",
      // ── Permit / logistics ──
      "Inner Line Permit Dharchula 2026",
      "Protected Area Permit Om Parvat",
      "ILP PAP Adi Kailash",
      "Adi Kailash permit process",
      "SDM Dharchula permit",
      // ── High altitude / health ──
      "high altitude pilgrimage Uttarakhand 2026",
      "Kumaon Himalaya border trek India",
      "oxygen support high altitude Kumaon",
      "AMS prevention Adi Kailash",
      // ── Competitor capture / comparisons ──
      "Adi Kailash vs Kailash Mansarovar",
      "accessible Kailash India no trek",
      "Adi Kailash without trekking",
      "Adi Kailash 4x4 vehicle yatra",
      // ── Local / trust signals ──
      "GoTrek Travels Pithoragarh",
      "native Pithoragarh travel company",
      "Uttarakhand MSME registered travel agency"
    ].join(", "),
    canonical: "https://gotrektravels.com/adi-kailash-om-parvat-yatra-2026",
    ogImage: "/gallery/adi-kailash-og.jpg",
    twitterHandle: "@GoTrekTravels",
    // ── STRUCTURED DATA ──────────────────────────────────────
    schema: {
      "@context": "https://schema.org",
      "@type": "TouristTrip",
      "name": "Adi Kailash & Om Parvat Yatra 2026 — Panch Kailash Circuit",
      "alternateName": ["Chota Kailash Yatra", "Chhota Kailash Tour", "Jonglingkong Peak Pilgrimage"],
      "description": "7-Day all-inclusive Panch Kailash sacred circuit: Adi Kailash (Chota Kailash / Jonglingkong Peak, 14,731ft), Om Parvat ॐ darshan via Lipulekh Pass, Parvati Sarovar holy dip, Kainchi Dham — operated by GoTrek Travels, native Pithoragarh agency since 2018.",
      "touristType": ["Religious", "Adventure", "Cultural", "Pilgrimage", "Spiritual"],
      "itinerary": { "@type": "ItemList", "numberOfItems": 7 },
      "startDate": "2026-05-15",
      "endDate": "2026-10-07",
      "provider": {
        "@type": "TravelAgency",
        "name": "GoTrek Travels",
        "alternateName": "Gotrek Travels Pithoragarh",
        "url": "https://gotrektravels.com",
        "telephone": "+91-7248285767",
        "email": "mail@gotrektravels.com",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Pithoragarh",
          "addressRegion": "Uttarakhand",
          "postalCode": "262501",
          "addressCountry": "IN"
        },
        "areaServed": ["Pithoragarh", "Dharchula", "Kumaon", "Uttarakhand"],
        "sameAs": [
          "https://www.instagram.com/gotrektravels",
          "https://www.youtube.com/@gotrektravels"
        ]
      },
      "offers": {
        "@type": "Offer",
        "price": "35000",
        "priceCurrency": "INR",
        "availability": "https://schema.org/LimitedAvailability",
        "validFrom": "2026-01-01",
        "validThrough": "2026-10-31",
        "url": "https://gotrektravels.com/booking",
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "89",
        "bestRating": "5"
      },
      "keywords": "Adi Kailash Yatra 2026, Om Parvat darshan, Panch Kailash, Chota Kailash, Jonglingkong Peak, Parvati Sarovar, Lipulekh Pass, Vyas Valley, Pithoragarh pilgrimage"
    },
    faqSchema: {
      "@context": "https://schema.org",
      "@type": "FAQPage"
    },
    // ── LOCAL BUSINESS ────────────────────────────────────────
    localBusinessSchema: {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "name": "GoTrek Travels",
      "image": "https://gotrektravels.com/gallery/adi-kailash-og.jpg",
      "url": "https://gotrektravels.com",
      "telephone": "+91-7248285767",
      "email": "mail@gotrektravels.com",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Pithoragarh",
        "addressLocality": "Pithoragarh",
        "addressRegion": "Uttarakhand",
        "postalCode": "262501",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "29.5823",
        "longitude": "80.2180"
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
        "opens": "08:00",
        "closes": "20:00"
      },
      "priceRange": "₹₹",
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "89"
      }
    }
  },

  // ── HERO ─────────────────────────────────────────────────────
  hero: {
    eyebrow: "Panch Kailash Expedition Series 2026",
    headline: "ADI KAILASH",
    subheadline: "Yatra Package 2026 | Om Parvat Tour",
    tagline: "14,731ft · CHOTA KAILASH (JONGLINGKONG PEAK) · EX KATHGODAM, HALDWANI & DELHI",
    description: "Book our all-inclusive 7-day Adi Kailash and Om Parvat Yatra package — the full Panch Kailash circuit — starting from Kathgodam, Haldwani, or Delhi. Sacred stopovers at Kainchi Dham and Chitai Golu Devta. Holy dip at Parvati Sarovar (Gauri Kund). Om symbol darshan at Nabhidhang via Lipulekh Pass. Fully managed ILP + PAP, native 4×4 fleet, medical-grade O₂.",
    image: "/gallery/adi-kailash.webp",
    badges: [
      { icon: "Activity", text: "Medical-Grade O₂ Support" },
      { icon: "MapPin", text: "Kumaon Frontier Zone" },
      { icon: "ShieldCheck", text: "ILP + PAP Managed" },
      { icon: "Star", text: "4.9 · 89 Reviews" }
    ]
  },

  // ── STATS ────────────────────────────────────────────────────
  stats: [
    { icon: "Compass", label: "Route", value: "Panch Kailash", sub: "Full sacred circuit" },
    { icon: "Mountain", label: "Peak Altitude", value: "14,731 FT", sub: "Jonglingkong / Chota Kailash" },
    { icon: "Shield", label: "Safety", value: "O₂ Monitored", sub: "Full expedition support" },
    { icon: "Users", label: "Operator", value: "Native Only", sub: "No third-party agents" }
  ],

  // ── BATCHES ──────────────────────────────────────────────────
  batches: [
    { id: 1, startDate: new Date(2026, 4, 15), endDate: new Date(2026, 4, 21), label: "May 15 — May 21", status: "Filling Fast" as const, seats: 4, price: "₹35,000" },
    { id: 2, startDate: new Date(2026, 5, 2),  endDate: new Date(2026, 5, 8),  label: "June 02 — June 08", status: "Open" as const,         seats: 12, price: "₹35,000" },
    { id: 3, startDate: new Date(2026, 5, 18), endDate: new Date(2026, 5, 24), label: "June 18 — June 24", status: "Open" as const,         seats: 10, price: "₹35,000" },
    { id: 4, startDate: new Date(2026, 8, 10), endDate: new Date(2026, 8, 16), label: "Sept 10 — Sept 16", status: "Sold Out" as const,     seats: 0,  price: "₹35,000" },
    { id: 5, startDate: new Date(2026, 9, 1),  endDate: new Date(2026, 9, 7),  label: "Oct 01 — Oct 07",  status: "Open" as const,         seats: 14, price: "₹35,000" }
  ],

  // ── ITINERARY ────────────────────────────────────────────────
  // Updated with trending location keywords: Parvati Sarovar, Gauri Kund,
  // Jonglingkong Peak, Lipulekh Pass, Kuti village, Ravana legend, Panch Kailash
  itinerary: [
    { day: "01", title: "The Sacred Gateways", loc: "Kathgodam → Pithoragarh", metric: "1,645m", duration: "8h drive",
      desc: "Begin at Kainchi Dham — the world-renowned ashram of Neem Karoli Baba (Maharajji), a spiritual sanctuary that inspired Steve Jobs, Mark Zuckerberg, and Julia Roberts. Enroute darshan at Chitai Golu Devta Temple, Pithoragarh — famed for its forest of thousands of prayer bells. We offer our own bell for safe passage into the Panch Kailash zone." },
    { day: "02", title: "Frontier Corridor", loc: "Pithoragarh → Dharchula", metric: "915m", duration: "4h drive",
      desc: "Navigate the emerald Mahakali River gorge along the sensitive India-Nepal border — gateway to the Kumaon Himalayan frontier. A landscape of military checkpoints, hanging bridges, and ancient trade routes once walked by Tibetan salt merchants. ILP + PAP permit briefing and document verification by our team." },
    { day: "03", title: "Permit Clearance Day", loc: "Dharchula — Administrative", metric: "Legal", duration: "Full day",
      desc: "Mandatory SDM (Sub-Divisional Magistrate) Inner Line Permit processing, high-altitude MBBS medical screening, and biometric registration at the border checkpoint. GoTrek Travels has 8 years of direct relationships with Dharchula SDM authorities — your permits are never delayed." },
    { day: "04", title: "Vyas Wilderness", loc: "Dharchula → Gunji via Budhi & Gala", metric: "3,200m", duration: "7h 4×4",
      desc: "The most dramatic drive in the Kumaon Himalayas. Through Budhi, Gala, and the Chhialekh plateau — a hanging meadow above glacial canyons. First sighting of permanent Himalayan snow. Overnight in Gunji village, an ancient Bhotiya tribal settlement in the storied Vyas Valley — named after Maharishi Ved Vyas who is said to have meditated here while composing the Mahabharata." },
    { day: "05", title: "The Sacred Apex — Parvati Sarovar & Jonglingkong", loc: "Gunji → Adi Kailash (Jonglingkong Peak) → Jolingkong", metric: "4,491m", duration: "5h",
      desc: "The spiritual climax of the Panch Kailash circuit. Drive and short walk to the base of Adi Kailash — also called Chota Kailash, Shiva Kailash, and Jonglingkong Peak. This is where Ravana, the great devotee of Mahadev, performed penance to gain divine power. Take a holy dip in Parvati Sarovar (Gauri Kund), the glacial lake where Adi Kailash is reflected mirror-clear. Sunrise puja at the ancient Shiva temple." },
    { day: "06", title: "Divine Signature — Om Symbol Darshan", loc: "Nabhidhang — Om Parvat via Lipulekh Pass", metric: "4,246m", duration: "Full day",
      desc: "At dawn, drive to Nabhidhang (near the Lipulekh Pass trijunction — India–Nepal–Tibet border) to witness Om Parvat (5,570m): a tri-nation frontier peak where winter snow permanently forms the sacred syllable ॐ on the black rock face. Best darshan between 6–8 AM before clouds build. Binoculars provided. The most photographed natural Om symbol in India." },
    { day: "07", title: "Expedition Close", loc: "Return → Dharchula", metric: "Descent", duration: "8h",
      desc: "Final descent through the Vyas Valley. Closing ceremony, traditional Kumaoni cultural briefing, and certificate of completion at Dharchula. Journey back toward Kathgodam / Delhi the following day — carrying the darshan of the Panch Kailash." }
  ],

  // ── INCLUSIONS ───────────────────────────────────────────────
  inclusions: [
    "All Border Permits (ILP + PAP)",
    "Medical Clearances & Doctor Screening",
    "Native 4×4 Fleet (Altitude-tuned)",
    "All Accommodation (Homestay + Alpine)",
    "All Meals (Vegetarian Pahadi cuisine)",
    "Oxygen Cylinders + Pulse Oximeters",
    "Expert Native Guides (Bilingual)",
    "GST & All Government Levies"
  ],
  exclusions: [
    "Personal Trekking Gear",
    "Travel Insurance (Recommended)",
    "Personal Medical Prescriptions",
    "Expenses at personal discretion"
  ],

  // ── GEAR ─────────────────────────────────────────────────────
  gear: [
    { cat: "Thermal Layering", icon: "Thermometer", items: ["-10°C Grade Down Jacket", "Merino Wool Base Layers ×2", "Windproof Technical Shell", "Fleece Mid-layer"] },
    { cat: "Footwear & Grip", icon: "Footprints", items: ["Waterproof High-ankle Boots", "Micro-spikes (Seasonal)", "Woolen Expedition Socks ×4", "Gaiters"] },
    { cat: "Personal Med-Kit", icon: "HeartPulse", items: ["Diamox (Consult Doctor)", "Portable SpO₂ Oximeter", "Sun Protection SPF 50+", "Lip Balm + Hand Cream"] },
    { cat: "Technical Utility", icon: "Camera", items: ["30L Daypack + Raincover", "UV-Protection Sunglasses", "Insulated Water Flask (1L)", "Headlamp + Extra Batteries"] }
  ],

  // ── COMPLIANCE ───────────────────────────────────────────────
  compliance: {
    docs: [
      { name: "Inner Line Permit (ILP)", note: "Issued via SDM Dharchula — We process it" },
      { name: "Protected Area Permit (PAP)", note: "Border zone / Lipulekh Pass requirement" },
      { name: "Valid Aadhaar Card", note: "Original + 4 photocopies" },
      { name: "Signed Liability Affidavit", note: "Provided on Day 1" }
    ],
    biometrics: [
      { vital: "Blood Pressure", threshold: "Below 140/90 mmHg" },
      { vital: "SpO₂ Saturation", threshold: "Min 90% at base altitude" },
      { vital: "MBBS Fitness Certificate", threshold: "Not older than 30 days" },
      { vital: "Blood Group Report", threshold: "Any certified lab" }
    ]
  },

  // ── FAQ ──────────────────────────────────────────────────────
  // Updated: Panch Kailash context, Parvati Sarovar, Gauri Kund,
  // Jonglingkong Peak, Lipulekh Pass, Ravana legend added throughout
  faqs: [
    {
      category: "Permits & Documentation",
      icon: "FileText",
      items: [
        {
          q: "What permits are needed for Adi Kailash Yatra 2026?",
          a: "Two permits are mandatory: the Inner Line Permit (ILP) and the Protected Area Permit (PAP). Both are issued at the Sub-Divisional Magistrate (SDM) office in Dharchula, Uttarakhand — the gateway to the Panch Kailash zone. As a Pithoragarh-native agency, GoTrek Travels processes all permits directly. Submit your documents 15 working days before departure. We have never had a batch delayed due to permits in 8 seasons."
        },
        {
          q: "Is a passport required for Indian citizens doing Adi Kailash Yatra?",
          a: "No — Indian citizens need only a valid Aadhaar Card. However, since Adi Kailash (Jonglingkong Peak) and Om Parvat near Lipulekh Pass fall within a sensitive tri-nation zone (India–Nepal–Tibet), the ILP + PAP are non-negotiable. Foreign nationals are currently prohibited from this restricted zone under Indian law, regardless of visa type."
        },
        {
          q: "How early should documents be submitted before the yatra?",
          a: "At least 15 working days before your departure. Required documents: Aadhaar Card, 4 passport photos, blood group certificate, and MBBS fitness certificate. This gives our Dharchula team sufficient time to process both permits and resolve any SDM office queries without rush."
        }
      ]
    },
    {
      category: "Health & Altitude",
      icon: "HeartPulse",
      items: [
        {
          q: "How dangerous is the altitude on the Adi Kailash route?",
          a: "The expedition reaches 14,731ft (4,491m) at Adi Kailash — Jonglingkong Peak — and 13,944ft (4,246m) at Nabhidhang for Om Parvat darshan near Lipulekh Pass. The ascent is vehicle-based (no technical trekking), which reduces physical exertion. However, the rapid altitude gain from ~500m to 4,491m over 5 days demands a healthy cardiovascular system. Acute Mountain Sickness (AMS) is real here. Our convoy carries portable oxygen, Diamox, and a trained first-responder at all times."
        },
        {
          q: "What is the minimum fitness level required for Adi Kailash 2026?",
          a: "You should comfortably walk 4–5km on uneven terrain without breathlessness at sea level, and handle 6–8 hours in a 4×4 over rough mountain roads. No mountaineering experience is required. Recommended 4-week conditioning: daily 45-minute brisk walks, stair climbs (8–10 floors), and deep breathing exercises. Those with uncontrolled hypertension, recent cardiac procedures, or active spinal disc issues must consult their doctor before booking."
        },
        {
          q: "Do I need to take Diamox before starting the yatra?",
          a: "Diamox (acetazolamide) is a prescription altitude medication — consult your physician at least 2 weeks before departure. It prevents AMS but has side effects including tingling, frequent urination, and altered taste. Many pilgrims complete the Panch Kailash circuit without it through proper hydration, rest, and gradual acclimatisation. We carry it on every batch as emergency backup."
        },
        {
          q: "What happens if someone gets Acute Mountain Sickness (AMS) mid-route?",
          a: "We follow a strict 'never ascend with symptoms' protocol. If any participant shows SpO₂ below 85%, persistent headache, or vomiting, we initiate immediate descent using our dedicated 4×4. Portable oxygen is administered en route. The nearest equipped hospital is at Dharchula (~4 hours from Gunji). Our guides are trained in high-altitude triage and we carry a satellite emergency communicator for remote coordination."
        }
      ]
    },
    {
      category: "Booking & Pricing",
      icon: "ShieldCheck",
      items: [
        {
          q: "What does the ₹35,000 Adi Kailash & Om Parvat package include?",
          a: "The all-inclusive fare covers: return surface transport from Kathgodam (AC vehicle + high-altitude 4×4), all accommodation (twin-sharing homestays + alpine huts/tents at Jolingkong), all vegetarian meals across 7 days, ILP + PAP permit fees, MBBS screening coordination, experienced bilingual native guides, oxygen cylinders and pulse oximeters, and GST. Exclusions: personal trekking gear, travel insurance, personal medications, and discretionary expenses."
        },
        {
          q: "What is the batch size limit for the Panch Kailash circuit?",
          a: "Each batch is strictly capped at 12–14 pilgrims. Two factors drive this: Indian regulations for restricted border-zone civilian groups near Lipulekh Pass, and the physical capacity of our 4×4 convoy. Smaller batches also mean faster SDM permit processing, tighter medical monitoring, and a deeply personal spiritual experience — not a mass tourism rush."
        },
        {
          q: "What is the advance payment and cancellation policy?",
          a: "A 30% advance (₹10,500) secures your seat. Remaining 70% is due 15 days before departure. Cancellation 30+ days prior: full refund minus ₹1,500 processing fee. 15–29 days prior: 50% refund. Under 15 days: no refund (permits and logistics costs already committed). We strongly recommend travel insurance for unforeseen medical or personal cancellations."
        }
      ]
    },
    {
      category: "The Experience",
      icon: "Mountain",
      items: [
        {
          q: "What is the best season for Adi Kailash & Om Parvat Yatra 2026?",
          a: "Two windows: May–June (post-winter snow melt, wildflowers in bloom, OM formation clearly visible on Om Parvat, stable roads from Dharchula to Jonglingkong) and September–October (post-monsoon clarity, golden meadow hues, best photographic conditions for Parvati Sarovar reflection). July–August is monsoon season — the Gunji–Jolingkong road becomes dangerous due to landslides. December–April sees heavy snowfall blocking the route entirely."
        },
        {
          q: "Can we touch the base of Adi Kailash and take a dip in Parvati Sarovar?",
          a: "Yes — and this is what makes Adi Kailash spiritually unique within the Panch Kailash. Unlike Tibetan Mount Kailash which requires an expensive international journey, Adi Kailash (Jonglingkong Peak) is fully accessible to Indian pilgrims. You can walk to the very base, perform puja at the Shiva temple, and take a holy dip in Parvati Sarovar (Gauri Kund) — the glacial lake where the peak reflects perfectly. One of the most sacred moments on this route."
        },
        {
          q: "Is there mobile network connectivity on the Adi Kailash route?",
          a: "BSNL has partial coverage up to Dharchula. All private networks (Jio, Airtel, Vi) lose signal after Pithoragarh and may occasionally show 1-bar roaming beyond Gunji. We carry a satellite communication device for emergency coordination. Inform your family you will be off-grid for 3–4 days between Days 3–6. Many pilgrims find this digital detox spiritually amplifying."
        },
        {
          q: "What kind of food is served? Is it vegetarian?",
          a: "All meals are 100% vegetarian in accordance with the yatra's spiritual protocol. We serve traditional Pahadi (Kumaoni mountain) cuisine — Gahat Dal, red rice, aloo gutke, ragi rotis, seasonal local vegetables. At altitude camps near Jonglingkong, we serve hot soups, khichdi, and fortified dals for easy digestion at 4,491m."
        },
        {
          q: "What accommodation can we expect on the Panch Kailash expedition?",
          a: "Days 1–2 (Pithoragarh): clean guesthouses/hotels, twin-sharing. Days 3–4 (Dharchula): native homestays with warm bedding. Day 4 (Gunji): traditional Bhotiya tribal homestays in the Vyas Valley. Day 5 (Jolingkong near Jonglingkong Peak): weather-fortified alpine fibre huts or insulated tents rated -10°C. All accommodation is clean, safe, and personally vetted by our native team."
        },
        {
          q: "What is the significance of Kainchi Dham in this Adi Kailash Yatra?",
          a: "Kainchi Dham — the ashram of Neem Karoli Baba (Maharajji) — is the deliberate spiritual opening of our Panch Kailash circuit. Steve Jobs visited in 1974; Mark Zuckerberg sought guidance here; Julia Roberts found her faith here. Beginning the Adi Kailash Yatra at Kainchi Dham creates a mindset shift from traveller to pilgrim — an intention-setting that transforms the entire journey to Jonglingkong and Om Parvat."
        },
        {
          q: "What is the mythological and spiritual significance of Adi Kailash?",
          a: "Adi Kailash — also known as Chota Kailash, Shiva Kailash, Baba Kailash, and Jonglingkong Peak — is the second most significant peak among the Panch Kailash (the five Kailash peaks accessible within India). Hindu scriptures describe it as the preferred meditation spot of Lord Shiva. The demon king Ravana, one of Shiva's greatest devotees, is said to have performed intense penance here, winning divine strength. A glimpse of this peak is believed to wash away the sins of a lifetime."
        }
      ]
    }
  ],

  // ── REVIEWS SUMMARY ──────────────────────────────────────────
  reviews: { rating: "4.9", count: "89", years: "8+" }
};

// ═══════════════════════════════════════════════════════════════
// STATIC CONFIG
// ═══════════════════════════════════════════════════════════════
const STATUS_CFG = {
  "Open":         { color: "#10b981", bg: "rgba(16,185,129,0.1)",  text: "#10b981",  ring: "#10b981" },
  "Filling Fast": { color: "#f59e0b", bg: "rgba(245,158,11,0.12)", text: "#f59e0b",  ring: "#f59e0b" },
  "Sold Out":     { color: "#64748b", bg: "rgba(100,116,139,0.1)", text: "#64748b",  ring: "#64748b" }
};
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DAYS_SHORT = ["Su","Mo","Tu","We","Th","Fr","Sa"];

// ═══════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════════════════════
export default function AdiKailashPage() {
  const [currentMonth, setCurrentMonth] = useState(4);
  const [currentYear, setCurrentYear]   = useState(2026);
  const [selectedBatch, setSelectedBatch] = useState<typeof CMS.batches[0] | null>(null);
  const [hoveredDate, setHoveredDate] = useState<Date | null>(null);
  const [openFaq, setOpenFaq] = useState<string | null>("0-0");
  const [activeCategory, setActiveCategory] = useState(0);

  // Scroll reveal
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('rv'); }),
      { threshold: 0.07, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll('.ru,.rl,.rr,.rs').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  // Calendar helpers
  const daysInMonth  = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDay     = new Date(currentYear, currentMonth, 1).getDay();

  const getBatch = (d: Date) => CMS.batches.find(b => d >= b.startDate && d <= b.endDate);
  const isStart  = (d: Date) => CMS.batches.find(b =>
    d.getFullYear() === b.startDate.getFullYear() &&
    d.getMonth()    === b.startDate.getMonth() &&
    d.getDate()     === b.startDate.getDate()
  );
  const isEnd = (d: Date) => CMS.batches.find(b =>
    d.getFullYear() === b.endDate.getFullYear() &&
    d.getMonth()    === b.endDate.getMonth() &&
    d.getDate()     === b.endDate.getDate()
  );

  const calCells: (Date | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => new Date(currentYear, currentMonth, i + 1))
  ];

  const prevMonth = () => currentMonth === 0 ? (setCurrentMonth(11), setCurrentYear(y => y - 1)) : setCurrentMonth(m => m - 1);
  const nextMonth = () => currentMonth === 11 ? (setCurrentMonth(0), setCurrentYear(y => y + 1)) : setCurrentMonth(m => m + 1);

  const today = new Date();

  // Build FAQ schema mainEntity
  const faqMainEntity = CMS.faqs.flatMap(cat =>
    cat.items.map(faq => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": { "@type": "Answer", "text": faq.a }
    }))
  );

  return (
    <>
      {/* ── SEO HEAD ──────────────────────────────────────────── */}
      {/*
        ╔══════════════════════════════════════════════════════════╗
        ║  CROSS-PLATFORM META OPTIMISATION                       ║
        ║  iOS · Android · Windows · PWA · Social OG              ║
        ╚══════════════════════════════════════════════════════════╝
      */}
      <Head>
        {/* ── Core ── */}
        <title>{CMS.seo.title}</title>
        <meta name="description" content={CMS.seo.description} />
        <meta name="keywords" content={CMS.seo.keywords} />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <meta name="author" content="GoTrek Travels, Pithoragarh, Uttarakhand" />
        <meta name="copyright" content="GoTrek Travels 2026" />
        <meta name="language" content="English" />
        <meta name="revisit-after" content="7 days" />
        <link rel="canonical" href={CMS.seo.canonical} />

        {/* ── Viewport (mobile-first, prevents iOS text inflation) ── */}
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, maximum-scale=5" />

        {/* ── iOS (Apple) ── */}
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="GoTrek Travels" />
        <link rel="apple-touch-icon" sizes="180x180" href="/icons/apple-touch-icon.png" />
        <link rel="apple-touch-icon" sizes="152x152" href="/icons/apple-touch-icon-152x152.png" />
        <link rel="apple-touch-icon" sizes="120x120" href="/icons/apple-touch-icon-120x120.png" />
        {/* iOS Safari address-bar colour — matches dark hero */}
        <meta name="theme-color" media="(prefers-color-scheme: dark)"  content="#0f172a" />
        <meta name="theme-color" media="(prefers-color-scheme: light)" content="#f59e0b" />

        {/* ── Android (Chrome) ── */}
        {/* theme-color for Android Chrome toolbar — amber brand */}
        <meta name="theme-color" content="#f59e0b" />
        {/* mobile-web-app-capable enables Add to Home Screen on Android */}
        <meta name="mobile-web-app-capable" content="yes" />
        <link rel="manifest" href="/manifest.json" />

        {/* ── Windows (Edge / IE Tiles) ── */}
        <meta name="msapplication-TileColor" content="#0f172a" />
        <meta name="msapplication-TileImage" content="/icons/mstile-144x144.png" />
        <meta name="msapplication-navbutton-color" content="#f59e0b" />
        <meta name="msapplication-starturl" content={CMS.seo.canonical} />
        <meta name="msapplication-config" content="/browserconfig.xml" />

        {/* ── Favicons (multi-resolution) ── */}
        <link rel="icon" type="image/png" sizes="32x32" href="/icons/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/icons/favicon-16x16.png" />
        <link rel="shortcut icon" href="/favicon.ico" />

        {/* ── Open Graph (Facebook / WhatsApp / LinkedIn) ── */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content={CMS.seo.title} />
        <meta property="og:description" content={CMS.seo.description} />
        <meta property="og:image" content={`https://gotrektravels.com${CMS.seo.ogImage}`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Adi Kailash Chota Kailash peak darshan Pithoragarh Uttarakhand 2026" />
        <meta property="og:url" content={CMS.seo.canonical} />
        <meta property="og:locale" content="en_IN" />
        <meta property="og:locale:alternate" content="hi_IN" />
        <meta property="og:site_name" content="GoTrek Travels" />

        {/* ── Twitter / X Card ── */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content={CMS.seo.twitterHandle} />
        <meta name="twitter:creator" content={CMS.seo.twitterHandle} />
        <meta name="twitter:title" content={CMS.seo.title} />
        <meta name="twitter:description" content={CMS.seo.description} />
        <meta name="twitter:image" content={`https://gotrektravels.com${CMS.seo.ogImage}`} />
        <meta name="twitter:image:alt" content="Adi Kailash Om Parvat Yatra 2026 GoTrek Travels" />

        {/* ── Geo / Local SEO ── */}
        <meta name="geo.region" content="IN-UT" />
        <meta name="geo.placename" content="Pithoragarh, Uttarakhand, India" />
        <meta name="geo.position" content="29.5823;80.2180" />
        <meta name="ICBM" content="29.5823, 80.2180" />

        {/* ── Performance hints ── */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="dns-prefetch" href="//www.google-analytics.com" />

        {/* ── JSON-LD: TouristTrip ── */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(CMS.seo.schema) }} />

        {/* ── JSON-LD: FAQPage ── */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ ...CMS.seo.faqSchema, mainEntity: faqMainEntity }) }} />

        {/* ── JSON-LD: LocalBusiness ── */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(CMS.seo.localBusinessSchema) }} />

        {/* ── JSON-LD: BreadcrumbList ── */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://gotrektravels.com" },
            { "@type": "ListItem", "position": 2, "name": "Yatra Packages", "item": "https://gotrektravels.com/yatra" },
            { "@type": "ListItem", "position": 3, "name": "Adi Kailash & Om Parvat 2026", "item": CMS.seo.canonical }
          ]
        })}} />
      </Head>

      <main className="bg-[#F7F4EF] font-sans antialiased text-slate-900 selection:bg-amber-400 selection:text-slate-950 overflow-x-hidden">

        {/* ════════════════════════════════════════
            1. HERO
        ════════════════════════════════════════ */}
        <section className="relative min-h-[90vh] flex items-end pb-20 px-6 overflow-hidden bg-slate-950" aria-label="Adi Kailash Om Parvat Panch Kailash Yatra 2026 Hero">
          <Image
            src={CMS.hero.image}
            alt="Adi Kailash Chota Kailash Jonglingkong Peak at 14731ft in Pithoragarh Uttarakhand Kumaon Himalayas"
            fill priority className="object-cover opacity-35"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/70 via-transparent to-transparent z-10" />

          {/* Top-right trust pills */}
          <div className="absolute top-8 right-8 z-30 flex flex-col items-end gap-2">
            <div className="flex items-center gap-2 bg-amber-500/15 border border-amber-500/30 backdrop-blur-sm px-4 py-2 rounded-full">
              <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
              <span className="text-amber-300 text-[10px] font-black uppercase tracking-widest">2026 Registration Open</span>
            </div>
            <div className="flex items-center gap-2 bg-white/5 border border-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
              <Star size={10} className="text-amber-400 fill-amber-400" />
              <span className="text-white/70 text-[10px] font-bold">{CMS.reviews.rating} · {CMS.reviews.count} Reviews · {CMS.reviews.years} Years</span>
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
            <p className="text-white/25 font-light italic tracking-normal mb-8 leading-none" style={{ fontSize: "clamp(2rem, 7vw, 5.5rem)" }}>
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

            {/* Hero badges */}
            <div className="flex flex-wrap gap-3 mt-10">
              {[
                { icon: Activity, text: "Medical-Grade O₂ Support" },
                { icon: MapPin, text: "Kumaon Frontier Zone" },
                { icon: ShieldCheck, text: "ILP + PAP Managed" },
                { icon: BadgeCheck, text: "Govt. MSME Registered" }
              ].map((badge, i) => (
                <div key={i} className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full backdrop-blur-sm">
                  <badge.icon size={11} className="text-amber-500" />
                  <span className="text-white/60 font-bold uppercase tracking-[0.15em] text-[9px]">{badge.text}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════
            2. STATS BAR
        ════════════════════════════════════════ */}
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

        {/* ════════════════════════════════════════
            3. ABOUT
        ════════════════════════════════════════ */}
        <section className="max-w-7xl mx-auto px-6 py-24 md:py-36" aria-labelledby="about-heading">
          <div className="grid md:grid-cols-12 gap-16 items-start">
            <div className="md:col-span-4 rl">
              <div className="flex items-center gap-3 mb-6">
                <Info size={13} className="text-amber-600" />
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Expedition Overview</span>
              </div>
              <h2 id="about-heading" className="text-3xl md:text-4xl font-black uppercase tracking-tight leading-[0.9] text-slate-900 mb-6">
                Panch Kailash<br />Sacred Circuit
              </h2>
              <div className="grid grid-cols-2 gap-4 mt-8">
                {[
                  { label: "Distance", value: "~480 km" },
                  { label: "Duration", value: "7 Days" },
                  { label: "Max Altitude", value: "14,731 ft" },
                  { label: "Batch Size", value: "Max 14" }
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
                The <strong>Adi Kailash Yatra 2026</strong> is a complete <strong>Panch Kailash sacred circuit</strong> deep in the Kumaon Himalayas. The journey begins at <strong>Kainchi Dham</strong> (Neem Karoli Baba ashram) and the ancient bell-forest of <strong>Chitai Golu Devta</strong>, before ascending through the Vyas Valley — named after Maharishi Ved Vyas — to the storied Bhotiya settlement of <strong>Gunji village</strong>.
              </p>
              <p className="text-slate-500 text-base leading-relaxed mb-8">
                At 14,731ft, <strong>Adi Kailash (Jonglingkong Peak / Chota Kailash)</strong> is the second most sacred among the Panch Kailash. Here, where Ravana performed penance and Shiva meditated, pilgrims take a holy dip in <strong>Parvati Sarovar (Gauri Kund)</strong> and perform puja at the base. The route continues to <strong>Om Parvat</strong> near the Lipulekh Pass, where snow permanently forms the sacred ॐ on the rock face at the India–Nepal–Tibet trijunction.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { icon: Zap, title: "Panch Kailash Circuit", desc: "Kainchi Dham → Parvati Sarovar → Jonglingkong Peak → Om Parvat Lipulekh — one expedition." },
                  { icon: ShieldCheck, title: "Native Permits", desc: "8 years of direct SDM Dharchula relationships. ILP + PAP processed without third parties." },
                  { icon: HeartPulse, title: "Medical Protocol", desc: "O₂ cylinders, SpO₂ monitors, Diamox, MBBS-coordinated triage on every batch." }
                ].map((c, i) => (
                  <div key={i} className="p-5 bg-white rounded-2xl border border-slate-100 hover:border-amber-200 hover:shadow-md transition-all duration-300">
                    <c.icon size={18} className="text-amber-600 mb-3" />
                    <h4 className="font-black text-xs text-slate-900 uppercase tracking-wide mb-1">{c.title}</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">{c.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════
            4. BATCH CALENDAR
        ════════════════════════════════════════ */}
        <section id="calendar" className="bg-white border-y border-slate-100 py-20" aria-labelledby="calendar-heading">
          <div className="max-w-7xl mx-auto px-6">
            <div className="mb-12 ru">
              <div className="flex items-center gap-3 mb-3">
                <Calendar size={13} className="text-amber-600" />
                <span className="text-[10px] font-black uppercase tracking-[0.45em] text-amber-600">2026 Schedule</span>
              </div>
              <h2 id="calendar-heading" className="text-3xl md:text-5xl font-black text-slate-900 uppercase tracking-tight mb-2">
                Batch <span className="text-amber-600">Availability</span>
              </h2>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Select a batch on the calendar or list to reserve your slot</p>
            </div>

            <div className="grid lg:grid-cols-12 gap-10 ru">

              {/* ── CALENDAR WIDGET ── */}
              <div className="lg:col-span-5">
                <div className="bg-slate-950 rounded-3xl overflow-hidden shadow-2xl">
                  {/* Month Nav */}
                  <div className="flex items-center justify-between px-6 py-5 border-b border-white/5">
                    <button onClick={prevMonth} className="w-9 h-9 flex items-center justify-center rounded-full bg-white/5 hover:bg-amber-500 transition-colors group">
                      <ChevronLeft size={14} className="text-white/60 group-hover:text-slate-950" />
                    </button>
                    <div className="text-center">
                      <p className="text-[9px] font-black uppercase tracking-[0.5em] text-amber-500 mb-0.5">{currentYear}</p>
                      <p className="text-lg font-black text-white uppercase tracking-tight">{MONTHS[currentMonth]}</p>
                    </div>
                    <button onClick={nextMonth} className="w-9 h-9 flex items-center justify-center rounded-full bg-white/5 hover:bg-amber-500 transition-colors group">
                      <ChevronRight size={14} className="text-white/60 group-hover:text-slate-950" />
                    </button>
                  </div>

                  {/* Day headers */}
                  <div className="grid grid-cols-7 px-3 pt-4 pb-2">
                    {DAYS_SHORT.map(d => (
                      <div key={d} className="text-center">
                        <span className="text-[8px] font-black uppercase tracking-widest text-white/20">{d}</span>
                      </div>
                    ))}
                  </div>

                  {/* Grid */}
                  <div className="grid grid-cols-7 gap-0.5 px-3 pb-4">
                    {calCells.map((date, idx) => {
                      if (!date) return <div key={`e-${idx}`} className="aspect-square" />;
                      const batch = getBatch(date);
                      const bStart = isStart(date);
                      const bEnd = isEnd(date);
                      const isPast = date < today;
                      const isSelected = selectedBatch && batch?.id === selectedBatch.id;
                      const isHovered = hoveredDate && batch && getBatch(hoveredDate)?.id === batch.id;
                      const cfg = batch ? STATUS_CFG[batch.status] : null;
                      const isToday = date.toDateString() === today.toDateString();

                      return (
                        <button
                          key={idx}
                          disabled={!batch || isPast || batch.status === 'Sold Out'}
                          onClick={() => batch && !isPast ? setSelectedBatch(batch) : null}
                          onMouseEnter={() => setHoveredDate(date)}
                          onMouseLeave={() => setHoveredDate(null)}
                          className={`
                            aspect-square flex flex-col items-center justify-center rounded-xl relative transition-all duration-200
                            ${batch && !isPast && batch.status !== 'Sold Out' ? 'cursor-pointer' : 'cursor-default'}
                          `}
                          style={{
                            background: isSelected
                              ? cfg?.color
                              : isHovered && batch && !isPast
                                ? `${cfg?.color}30`
                                : batch && !isPast
                                  ? `${cfg?.color}12`
                                  : 'transparent',
                            outline: isSelected ? `2px solid ${cfg?.color}` : 'none',
                            outlineOffset: '2px'
                          }}
                        >
                          <span className={`text-[11px] font-black transition-colors
                            ${isPast ? 'text-white/15' :
                              isSelected ? 'text-slate-950' :
                              batch ? 'text-white' : 'text-white/40'}`}>
                            {date.getDate()}
                          </span>
                          {isToday && !batch && (
                            <div className="absolute bottom-1 w-1 h-1 bg-amber-500 rounded-full" />
                          )}
                          {bStart && !isPast && (
                            <div className="absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full" style={{ background: cfg?.color }} />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Legend */}
                  <div className="flex flex-wrap gap-5 px-6 py-4 border-t border-white/5 bg-white/3">
                    {Object.entries(STATUS_CFG).map(([status, cfg]) => (
                      <div key={status} className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full" style={{ background: cfg.color }} />
                        <span className="text-[8px] font-black uppercase tracking-widest text-white/30">{status}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Hovering batch preview */}
                {hoveredDate && getBatch(hoveredDate) && !selectedBatch && (
                  <div className="mt-3 px-4 py-3 bg-white border border-slate-100 rounded-2xl shadow-sm flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-black text-slate-900 uppercase tracking-wide">{getBatch(hoveredDate)!.label}</p>
                      <p className="text-[9px] text-slate-400 font-bold">{getBatch(hoveredDate)!.seats} seats · {getBatch(hoveredDate)!.price}</p>
                    </div>
                    <span className="text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full"
                      style={{ color: STATUS_CFG[getBatch(hoveredDate)!.status].text, background: STATUS_CFG[getBatch(hoveredDate)!.status].bg }}>
                      {getBatch(hoveredDate)!.status}
                    </span>
                  </div>
                )}
              </div>

              {/* ── BATCH LIST + SELECTED PANEL ── */}
              <div className="lg:col-span-7 space-y-3">
                <p className="text-[9px] font-black uppercase tracking-[0.4em] text-slate-400 mb-5">All 2026 Departures</p>
                {CMS.batches.map(batch => {
                  const cfg = STATUS_CFG[batch.status];
                  const isActive = selectedBatch?.id === batch.id;
                  return (
                    <button
                      key={batch.id}
                      onClick={() => setSelectedBatch(isActive ? null : batch)}
                      className={`w-full text-left px-6 py-5 border rounded-2xl transition-all duration-300 flex items-center justify-between group
                        ${isActive ? 'border-amber-400 bg-amber-50 shadow-md' : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm'}
                        ${batch.status === 'Sold Out' ? 'opacity-50' : ''}`}
                    >
                      <div className="flex items-center gap-5">
                        <div className={`w-3 h-3 rounded-full shrink-0`} style={{ background: cfg.color }} />
                        <div>
                          <p className="text-sm font-black uppercase tracking-tight text-slate-950">{batch.label}</p>
                          <div className="flex items-center gap-3 mt-1">
                            <span className="text-[9px] font-bold text-slate-400 flex items-center gap-1">
                              <Users size={8} /> {batch.seats > 0 ? `${batch.seats} seats left` : 'Full'}
                            </span>
                            <span className="text-[9px] font-bold text-slate-400 flex items-center gap-1">
                              <Clock size={8} /> 7 Days · {batch.price} / person
                            </span>
                          </div>
                        </div>
                      </div>
                      <span className="text-[9px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full shrink-0"
                        style={{ color: cfg.text, background: cfg.bg }}>
                        {batch.status}
                      </span>
                    </button>
                  );
                })}

                {/* Selected Batch Detail Panel */}
                {selectedBatch && (
                  <div className="mt-4 p-8 bg-slate-950 rounded-3xl text-white shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/5 rounded-full -translate-y-1/3 translate-x-1/3 pointer-events-none" />
                    <div className="relative z-10">
                      <p className="text-[9px] font-black uppercase tracking-[0.45em] text-amber-500 mb-3">Selected Departure</p>
                      <h3 className="text-2xl font-black uppercase tracking-tight mb-1">{selectedBatch.label}</h3>
                      <p className="text-[10px] text-white/30 font-bold uppercase tracking-widest mb-6">7 Days · Panch Kailash Circuit · 14,731ft</p>
                      <div className="grid grid-cols-3 gap-4 mb-6 pb-6 border-b border-white/10">
                        <div>
                          <p className="text-[8px] text-white/30 uppercase tracking-widest font-bold mb-1">Price</p>
                          <p className="text-xl font-black">{selectedBatch.price}</p>
                        </div>
                        <div>
                          <p className="text-[8px] text-white/30 uppercase tracking-widest font-bold mb-1">Seats</p>
                          <p className="text-xl font-black">{selectedBatch.seats > 0 ? selectedBatch.seats : 'Full'}</p>
                        </div>
                        <div>
                          <p className="text-[8px] text-white/30 uppercase tracking-widest font-bold mb-1">Status</p>
                          <p className="text-xl font-black" style={{ color: STATUS_CFG[selectedBatch.status].color }}>{selectedBatch.status}</p>
                        </div>
                      </div>
                      {selectedBatch.status !== 'Sold Out' ? (
                        <Link href="/booking"
                          className="flex items-center justify-center gap-3 w-full bg-amber-500 text-slate-950 py-4 rounded-full font-black text-xs uppercase tracking-widest hover:bg-white transition-all duration-300 group">
                          Reserve This Batch <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                      ) : (
                        <div className="flex items-center justify-center w-full bg-white/5 text-white/20 py-4 rounded-full font-black text-xs uppercase tracking-widest cursor-not-allowed">
                          Batch Fully Booked
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════
            5. ITINERARY + PRICING SIDEBAR
        ════════════════════════════════════════ */}
        <section className="max-w-7xl mx-auto px-6 py-24 md:py-32 grid lg:grid-cols-12 gap-20 border-t border-slate-100" aria-labelledby="itinerary-heading">
          <div className="lg:col-span-8">
            <div className="mb-14 rl">
              <p className="text-[10px] font-black uppercase tracking-[0.4em] text-amber-600 mb-4">7-Day Panch Kailash Sacred Traverse</p>
              <h2 id="itinerary-heading" className="text-3xl md:text-5xl font-black text-slate-900 uppercase tracking-tight">Expedition Protocol</h2>
            </div>
            <div className="relative">
              {CMS.itinerary.map((item, i) => (
                <article key={item.day} className="ru group relative pl-14 pb-10 last:pb-0">
                  {i < CMS.itinerary.length - 1 && (
                    <div className="absolute left-[18px] top-8 bottom-0 w-px bg-gradient-to-b from-amber-500/60 to-amber-100/20" />
                  )}
                  <div className="absolute left-0 top-1 w-9 h-9 rounded-full bg-white border-2 border-amber-500 flex items-center justify-center shadow-md z-10">
                    <span className="text-[9px] font-black text-amber-600">{item.day}</span>
                  </div>
                  <div className="bg-white p-8 rounded-3xl border border-slate-100 hover:border-amber-200 hover:shadow-lg transition-all duration-300">
                    <div className="flex flex-wrap gap-3 mb-3">
                      <span className="text-[9px] font-black uppercase tracking-widest text-amber-600">{item.loc}</span>
                      <span className="text-[9px] font-bold text-slate-400 flex items-center gap-1">
                        <Clock size={8} /> {item.duration}
                      </span>
                    </div>
                    <h3 className="text-lg font-black uppercase tracking-tight text-slate-950 mb-3">{item.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed mb-4">{item.desc}</p>
                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 border border-slate-200 px-3 py-1.5 rounded-full bg-slate-50">
                      {item.metric}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-6 rr">
              {/* Pricing card */}
              <div className="bg-slate-950 p-10 rounded-3xl text-white shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-amber-500/5 rounded-full -translate-y-1/3 translate-x-1/3" />
                <div className="relative z-10">
                  <p className="text-[9px] font-black uppercase tracking-[0.45em] text-amber-500 mb-6">All-Inclusive Fare</p>
                  <div className="flex items-baseline gap-2 mb-8">
                    <span className="text-5xl font-black tracking-tight">₹35,000</span>
                    <span className="text-white/30 text-[10px] font-bold uppercase">/ Person</span>
                  </div>
                  <div className="space-y-3 mb-8">
                    {CMS.inclusions.map((feat, i) => (
                      <div key={i} className="flex items-center gap-3 pb-3 border-b border-white/5 last:border-0 last:pb-0">
                        <Check size={11} className="text-amber-500 shrink-0" />
                        <span className="text-[10px] font-bold uppercase tracking-wide text-white/50">{feat}</span>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-2 mb-8 pt-4 border-t border-white/5">
                    {CMS.exclusions.map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="w-3 h-px bg-slate-600 shrink-0" />
                        <span className="text-[10px] font-bold uppercase tracking-wide text-white/20">{item}</span>
                      </div>
                    ))}
                  </div>
                  <Link href="/booking" className="flex items-center justify-center gap-3 w-full bg-amber-500 text-slate-950 py-5 rounded-full font-black text-xs uppercase tracking-widest hover:bg-white transition-all duration-300 group">
                    Reserve 2026 Slot <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>

              {/* Contact mini-card — REAL GOTREK DETAILS */}
              <div className="bg-amber-50 border border-amber-200 p-5 rounded-2xl flex items-center justify-between">
                <div>
                  <p className="text-xs font-black text-slate-900 uppercase tracking-wide">Questions?</p>
                  <p className="text-xs text-slate-500 mt-0.5">Pithoragarh office · 2h response</p>
                </div>
                <div className="flex items-center gap-2">
                  <a href="tel:+917248285767" aria-label="Call GoTrek Travels Pithoragarh" className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-amber-500 group transition-colors">
                    <Phone size={15} className="text-slate-700 group-hover:text-white transition-colors" />
                  </a>
                  <a href="mailto:mail@gotrektravels.com" aria-label="Email GoTrek Travels" className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-amber-500 group transition-colors">
                    <Mail size={15} className="text-slate-700 group-hover:text-white transition-colors" />
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </section>

        {/* ════════════════════════════════════════
            6. COMPLIANCE & MEDICAL
        ════════════════════════════════════════ */}
        <section className="bg-white border-y border-slate-100 py-20" aria-labelledby="compliance-heading">
          <div className="max-w-7xl mx-auto px-6">
            <div className="ru mb-12">
              <p className="text-[10px] font-black uppercase tracking-[0.4em] text-amber-600 mb-3">Mandatory Before Departure</p>
              <h2 id="compliance-heading" className="text-3xl md:text-4xl font-black text-slate-900 uppercase tracking-tight">Compliance Requirements</h2>
            </div>
            <div className="grid lg:grid-cols-2 gap-12">
              <div className="rl">
                <h4 className="text-[11px] font-black uppercase tracking-widest text-slate-950 mb-6 flex items-center gap-2">
                  <FileText size={13} className="text-amber-600" /> Administrative Documents
                </h4>
                <div className="space-y-3">
                  {CMS.compliance.docs.map((row, i) => (
                    <div key={i} className="flex justify-between items-start py-4 border-b border-slate-100 last:border-0">
                      <div>
                        <p className="text-xs font-black text-slate-900 uppercase tracking-tight">{row.name}</p>
                        <p className="text-xs text-slate-400 font-medium mt-0.5">{row.note}</p>
                      </div>
                      <ShieldCheck size={13} className="text-amber-500 shrink-0 ml-4 mt-0.5" />
                    </div>
                  ))}
                </div>
              </div>
              <div className="rr">
                <h4 className="text-[11px] font-black uppercase tracking-widest text-slate-950 mb-6 flex items-center gap-2">
                  <HeartPulse size={13} className="text-amber-600" /> Biometric Checklist
                </h4>
                <div className="space-y-3">
                  {CMS.compliance.biometrics.map((row, i) => (
                    <div key={i} className="flex justify-between items-start py-4 border-b border-slate-100 last:border-0">
                      <div>
                        <p className="text-xs font-black text-slate-900 uppercase tracking-tight">{row.vital}</p>
                        <p className="text-xs text-slate-400 font-medium mt-0.5">{row.threshold}</p>
                      </div>
                      <Check size={13} className="text-emerald-500 shrink-0 ml-4 mt-0.5" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════
            7. GEAR LIST
        ════════════════════════════════════════ */}
        <section className="max-w-7xl mx-auto px-6 py-24 border-t border-slate-100" aria-labelledby="gear-heading">
          <div className="grid lg:grid-cols-12 gap-16">
            <div className="lg:col-span-4 rl">
              <p className="text-[10px] font-black uppercase tracking-[0.4em] text-amber-600 mb-5 flex items-center gap-2">
                <Mountain size={12} /> Equipment Protocol
              </p>
              <h2 id="gear-heading" className="text-3xl md:text-4xl font-black text-slate-900 uppercase tracking-tight leading-none mb-6">
                Alpine<br />Essentials
              </h2>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest leading-loose">
                Standard 2026 technical requirements for the Panch Kailash frontier zone above 4,000m.
              </p>
            </div>
            <div className="lg:col-span-8 grid md:grid-cols-2 gap-8 rr">
              {CMS.gear.map((group, i) => (
                <div key={i} className="p-6 bg-white rounded-2xl border border-slate-100 hover:border-amber-200 hover:shadow-md transition-all duration-300">
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-900 border-l-2 border-amber-500 pl-3 mb-4">{group.cat}</p>
                  <ul className="space-y-2">
                    {group.items.map((item, idx) => (
                      <li key={idx} className="text-xs font-medium text-slate-500 flex items-center gap-2">
                        <span className="h-1 w-1 bg-amber-400 rounded-full shrink-0" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════
            8. FAQ — WORLD-CLASS ACCORDION
        ════════════════════════════════════════ */}
        <section className="bg-white border-t border-slate-100 py-24 md:py-32" aria-labelledby="faq-heading">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-12 gap-16 items-start">

              {/* Left sticky panel */}
              <div className="lg:col-span-4 ru lg:sticky lg:top-28">
                <div className="flex items-center gap-3 mb-5">
                  <HelpCircle size={13} className="text-amber-600" />
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Intelligence Briefing</span>
                </div>
                <h2 id="faq-heading" className="text-4xl md:text-5xl font-black text-slate-900 uppercase tracking-tight leading-[0.9] mb-4">
                  Common<br />
                  <em className="font-serif not-italic text-amber-600 lowercase tracking-normal text-5xl md:text-6xl">Queries</em>
                </h2>
                <p className="text-slate-500 font-medium text-sm leading-relaxed mb-10">
                  8 years of Panch Kailash expeditions. Every question pilgrims ask before their first Himalayan darshan — answered in full.
                </p>

                {/* Category tabs */}
                <div className="flex flex-col gap-2 mb-10">
                  {CMS.faqs.map((cat, i) => (
                    <button
                      key={i}
                      onClick={() => { setActiveCategory(i); setOpenFaq(null); }}
                      className={`flex items-center gap-3 px-5 py-3.5 rounded-2xl text-left transition-all duration-300
                        ${activeCategory === i ? 'bg-amber-500 text-slate-950' : 'bg-slate-50 text-slate-600 hover:bg-amber-50 hover:text-amber-700'}`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${activeCategory === i ? 'bg-slate-950' : 'bg-amber-400'}`} />
                      <span className="text-xs font-black uppercase tracking-widest">{cat.category}</span>
                      <span className={`ml-auto text-[10px] font-bold px-2 py-0.5 rounded-full
                        ${activeCategory === i ? 'bg-amber-600/25 text-slate-950' : 'bg-slate-200 text-slate-500'}`}>
                        {cat.items.length}
                      </span>
                    </button>
                  ))}
                </div>

                {/* CTA card — REAL GOTREK CONTACT */}
                <div className="p-6 bg-slate-950 rounded-3xl">
                  <MessageCircleQuestion className="text-amber-500 mb-4" size={24} />
                  <p className="text-white font-black text-sm mb-1">Need a custom answer?</p>
                  <p className="text-slate-500 text-xs mb-5 leading-relaxed">Our Pithoragarh team responds within 2 hours on WhatsApp or call.</p>
                  <a href="tel:+917248285767"
                    className="flex items-center justify-center gap-2 w-full bg-amber-500 text-slate-950 py-3 rounded-full font-black text-xs uppercase tracking-widest hover:bg-white transition-all">
                    <Phone size={12} /> +91 72482 85767
                  </a>
                </div>
              </div>

              {/* Accordion */}
              <div className="lg:col-span-8 ru space-y-3">
                {CMS.faqs[activeCategory].items.map((faq, i) => {
                  const key = `${activeCategory}-${i}`;
                  const isOpen = openFaq === key;
                  return (
                    <div
                      key={key}
                      className={`rounded-3xl border overflow-hidden transition-all duration-500
                        ${isOpen ? 'border-amber-300 bg-amber-50 shadow-lg shadow-amber-50' : 'border-slate-100 bg-slate-50 hover:border-slate-200 hover:bg-white'}`}
                    >
                      <button
                        onClick={() => setOpenFaq(isOpen ? null : key)}
                        className="w-full flex items-start justify-between gap-6 p-7 text-left group"
                        aria-expanded={isOpen}
                      >
                        <div className="flex items-start gap-5">
                          <span className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-black transition-colors
                            ${isOpen ? 'bg-amber-500 text-slate-950' : 'bg-white border border-slate-200 text-slate-400'}`}>
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <h3 className={`font-black text-sm md:text-base leading-snug transition-colors pt-1
                            ${isOpen ? 'text-slate-900' : 'text-slate-700 group-hover:text-slate-900'}`}>
                            {faq.q}
                          </h3>
                        </div>
                        <span className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300
                          ${isOpen ? 'bg-amber-500 rotate-180' : 'bg-white border border-slate-200'}`}>
                          <ChevronDown size={15} className={isOpen ? 'text-slate-950' : 'text-slate-400'} />
                        </span>
                      </button>
                      <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-[700px] opacity-100' : 'max-h-0 opacity-0'}`}>
                        <div className="px-7 pb-7 pl-20">
                          <div className="w-full h-px bg-amber-200 mb-5" />
                          <p className="text-slate-600 text-sm leading-relaxed">{faq.a}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}

                {/* Bottom nav */}
                <div className="flex items-center justify-between pt-4 px-2">
                  <p className="text-xs text-slate-400 font-medium">
                    {CMS.faqs[activeCategory].items.length} questions · <span className="text-amber-600 font-bold">{CMS.faqs[activeCategory].category}</span>
                  </p>
                  {activeCategory < CMS.faqs.length - 1 && (
                    <button
                      onClick={() => { setActiveCategory(activeCategory + 1); setOpenFaq(null); }}
                      className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-amber-600 hover:text-amber-700 transition-colors"
                    >
                      Next: {CMS.faqs[activeCategory + 1].category} <ChevronRight size={13} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════
            9. FINAL CTA
        ════════════════════════════════════════ */}
        <section className="relative py-28 bg-slate-950 overflow-hidden" aria-label="Book Adi Kailash Panch Kailash Yatra 2026">
          <Image src={CMS.hero.image} fill className="object-cover opacity-15" alt="Adi Kailash Om Parvat Panch Kailash yatra booking 2026" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-slate-950" />
          <div className="relative z-10 max-w-4xl mx-auto px-6 text-center ru">
            <p className="text-amber-400 font-black uppercase tracking-[0.4em] text-[10px] mb-8">Limited to 14 Pilgrims Per Batch</p>
            <h2 className="font-black text-white uppercase tracking-tight leading-[0.85] mb-8" style={{ fontSize: "clamp(3rem, 10vw, 7rem)" }}>
              Answer the<br />
              <span className="text-amber-400 font-serif italic lowercase tracking-normal" style={{ fontSize: "clamp(3.5rem, 11vw, 8rem)" }}>Sacred Call</span>
            </h2>
            <p className="text-slate-400 text-lg max-w-xl mx-auto mb-12 font-medium leading-relaxed">
              2026 Panch Kailash batches are filling. Kainchi Dham → Parvati Sarovar → Jonglingkong Peak → Om Parvat ॐ — one expedition, one lifetime. Reserve your seat before the Himalayas close.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/booking" className="flex items-center justify-center gap-3 bg-amber-500 text-slate-950 px-10 py-5 rounded-full font-black text-sm uppercase tracking-widest hover:bg-white transition-all group">
                Reserve 2026 Seat <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <a href="tel:+917248285767" className="flex items-center justify-center gap-3 bg-white/5 border border-white/20 text-white px-10 py-5 rounded-full font-black text-sm uppercase tracking-widest hover:bg-white/10 transition-all">
                <Phone size={16} /> +91 72482 85767
              </a>
            </div>
            {/* Email CTA — real address */}
            <p className="mt-6 text-slate-600 text-xs font-bold">
              Or email: <a href="mailto:mail@gotrektravels.com" className="text-amber-500 hover:text-amber-400 transition-colors">mail@gotrektravels.com</a>
            </p>
            <div className="flex items-center justify-center gap-6 mt-10">
              <a href="https://www.instagram.com/gotrektravels" target="_blank" rel="noopener noreferrer" aria-label="GoTrek Travels Instagram" className="text-slate-600 hover:text-amber-500 transition-colors"><Instagram size={20} /></a>
              <a href="https://www.youtube.com/@gotrektravels" target="_blank" rel="noopener noreferrer" aria-label="GoTrek Travels YouTube" className="text-slate-600 hover:text-amber-500 transition-colors"><Youtube size={20} /></a>
              <a href="https://gotrektravels.com" aria-label="GoTrek Travels website" className="text-slate-600 hover:text-amber-500 transition-colors"><Globe size={20} /></a>
            </div>
          </div>
        </section>

        {/* STICKY MOBILE CTA */}
        <div className="md:hidden fixed bottom-6 left-4 right-4 z-[100]">
          <Link href="/booking" className="flex items-center justify-between bg-slate-950 text-white pl-7 pr-2 py-2 rounded-full shadow-2xl border border-white/10">
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">Reserve 2026 Batch</span>
            <div className="bg-amber-500 text-slate-950 p-4 rounded-full"><ArrowRight size={16} /></div>
          </Link>
        </div>

      </main>

      <style jsx global>{`
        /* ── Reveal ── */
        .ru  { opacity:0; transform:translateY(40px);  transition: opacity .85s cubic-bezier(.16,1,.3,1), transform .85s cubic-bezier(.16,1,.3,1); }
        .rl  { opacity:0; transform:translateX(-40px); transition: opacity .85s cubic-bezier(.16,1,.3,1), transform .85s cubic-bezier(.16,1,.3,1); }
        .rr  { opacity:0; transform:translateX(40px);  transition: opacity .85s cubic-bezier(.16,1,.3,1), transform .85s cubic-bezier(.16,1,.3,1); }
        .rs  { opacity:0; transform:scale(.94);        transition: opacity 1s   cubic-bezier(.16,1,.3,1), transform 1s   cubic-bezier(.16,1,.3,1); }
        .rv  { opacity:1 !important; transform:translate(0) scale(1) !important; }

        /* ── Scroll ── */
        html { scroll-behavior:smooth; }
        ::-webkit-scrollbar { width:4px; }
        ::-webkit-scrollbar-track { background:#0f172a; }
        ::-webkit-scrollbar-thumb { background:#d97706; border-radius:2px; }

        /* ── iOS safe-area insets (notch / Dynamic Island) ── */
        body {
          padding-left: env(safe-area-inset-left);
          padding-right: env(safe-area-inset-right);
          padding-bottom: env(safe-area-inset-bottom);
        }

        /* ── Android: prevent font scaling ── */
        html {
          -webkit-text-size-adjust: 100%;
          text-size-adjust: 100%;
        }

        /* ── Windows: remove tap highlight ── */
        * {
          -ms-touch-action: manipulation;
          touch-action: manipulation;
          -webkit-tap-highlight-color: transparent;
        }

        /* ── Touch targets: min 44px on mobile (Apple HIG / Google Material) ── */
        @media (max-width: 768px) {
          button, a {
            min-height: 44px;
            min-width: 44px;
          }
        }

        /* ── Hero zoom ── */
        @keyframes slow-zoom { 0%{transform:scale(1)} 100%{transform:scale(1.08)} }
        .animate-slow-zoom { animation:slow-zoom 28s ease-in-out infinite alternate; }

        /* ── Prevent sticky mobile CTA overlap on iOS Safari bottom bar ── */
        .md\\:hidden.fixed.bottom-6 {
          bottom: calc(1.5rem + env(safe-area-inset-bottom));
        }
      `}</style>
    </>
  );
}