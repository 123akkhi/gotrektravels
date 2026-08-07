import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Star, Clock } from "lucide-react";

// ============================================================================
// /destinations — top-level hub page listing every GoTrekTravels expedition.
// ----------------------------------------------------------------------------
// Each card links OUT to that destination's own dedicated page (the
// existing /expeditions/[slug] pages you've already built or will build).
// This page itself stays simple and self-contained on purpose — no shared
// data.ts dependency — so it can never break if another page's data file
// changes shape.
//
// Images: each destination points to /gallery/<slug>.webp as a placeholder
// path. Drop your real photo at that exact filename in /public/gallery/
// and it'll pick up automatically — no code changes needed.
// ============================================================================

const SITE_URL = "https://gotrektravels.com";

const destinations = [
  {
    slug: "adi-kailash",
    name: "Adi Kailash & Om Parvat Yatra (Standard Package , (Premium Package)",
    tagline: "Chhota Kailash — the abode of Shiva you can touch",
    image: "/gallery/adi-kailash-peak.webp",
    altitude: "14,731 ft",
    duration: "7 Days",
    price: 38000,
    rating: 4.9,
    href: "/expeditions/adi-kailash",
  },
  {
    slug: "om-parvat",
    name: "Om Parvat Darshan",
    tagline: "The sacred ॐ formed naturally in snow",
    image: "/gallery/om-parvat1.webp",
    altitude: "4,246 m",
    duration: "6 Days",
    price: 38000,
    rating: 4.8,
    href: "/expeditions/om-parvat",
  },
  {
    slug: "kailash-mansarovar",
    name: "Kailash Mansarovar Yatra",
    tagline: "The 14-day odyssey to the center of the universe",
    image: "/gallery/mansarovar.jpg",
    altitude: "18,600 ft",
    duration: "14 Days",
    price: 250000,
    rating: 4.9,
    href: "/expeditions/kailash-mansarovar",
  },
  {
    slug: "darma-valley",
    name: "Darma Valley Expedition",
    tagline: "Untouched alpine villages of the Kumaon frontier",
    image: "/gallery/Darma-Valley.webp",
    altitude: "11,500 ft",
    duration: "8 Days",
    price: 28000,
    rating: 4.8,
    href: "/expeditions/darma-valley",
  },
  {
    slug: "khaliya-top",
    name: "Khaliya Top & Munsyari",
    tagline: "Panchachuli views from the Kumaon's best ridge trek",
    image: "/gallery/khaliya-top.jpg",
    altitude: "11,800 ft",
    duration: "5 Days",
    price: 18000,
    rating: 4.7,
    href: "/expeditions/munsyari",
  },
  // {
  //   slug: "char-dham",
  //   name: "Char Dham Yatra",
  //   tagline: "Yamunotri, Gangotri, Kedarnath & Badrinath",
  //   image: "/gallery/char-dham.webp",
  //   altitude: "Varies",
  //   duration: "10 Days",
  //   price: 45000,
  //   rating: 4.8,
  //   href: "/expeditions/char-dham",
  // },
] as const;

// ============================================================================
// SEO METADATA
// ============================================================================
export const metadata: Metadata = {
  title: "Himalayan Expeditions & Yatra Packages 2026 | GoTrekTravels",
  description:
    "Explore all GoTrekTravels Himalayan pilgrimage and trekking packages for 2026 — Adi Kailash, Om Parvat, Kailash Mansarovar, Darma Valley, Khaliya Top, and Char Dham. KMVN-approved, native Pithoragarh operator.",
  alternates: {
    canonical: `${SITE_URL}/destinations/`,
  },
  openGraph: {
    title: "Himalayan Expeditions & Yatra Packages 2026 | GoTrekTravels",
    description:
      "All Himalayan pilgrimage and trekking destinations from GoTrekTravels — Adi Kailash, Om Parvat, Kailash Mansarovar, Darma Valley, Khaliya Top, and Char Dham.",
    url: `${SITE_URL}/destinations/`,
    siteName: "GoTrekTravels",
    images: [
      {
        url: `${SITE_URL}/gallery/adi-kailash-peak.webp`,
        width: 1200,
        height: 630,
        alt: "GoTrekTravels Himalayan expedition destinations",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
};

// ============================================================================
// JSON-LD — ItemList of all destinations, each as a TouristTrip with price.
// ============================================================================
function buildJsonLd() {
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "GoTrekTravels Himalayan Expeditions 2026",
    itemListElement: destinations.map((dest, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "TouristTrip",
        name: dest.name,
        description: dest.tagline,
        url: `${SITE_URL}${dest.href}/`,
        offers: {
          "@type": "Offer",
          price: dest.price,
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
        },
      },
    })),
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Destinations", item: `${SITE_URL}/destinations/` },
    ],
  };

  return [itemList, breadcrumb];
}

// ============================================================================
// PAGE (default export — this is the actual React Component Next.js needs)
// ============================================================================
export default function DestinationsPage() {
  const jsonLdBlocks = buildJsonLd();

  return (
    <>
      {jsonLdBlocks.map((block, i) => (
        <script
          key={i}
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(block) }}
        />
      ))}

      <main className="bg-white font-sans antialiased">
        {/* ================================================================
            HERO
        ================================================================ */}
        <section className="relative py-28 md:py-36 px-6 bg-[#0a120a] overflow-hidden">
          <div className="absolute inset-0 opacity-30">
            <Image
              src="/gallery/adi-kailash-peak.webp"
              alt="Himalayan peaks"
              fill
              priority
              className="object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a120a] via-[#0a120a]/60 to-transparent" />

          <div className="relative max-w-7xl mx-auto z-10 text-center">
            <p className="text-amber-400 text-xs font-black uppercase tracking-[0.3em] mb-4">
              2026 Season Now Open
            </p>
            <h1 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tight leading-tight mb-6">
              Our Himalayan <span className="text-amber-500 italic font-serif lowercase">Expeditions</span>
            </h1>
            <p className="text-slate-300 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              Every sacred route we run from our native Pithoragarh base — pick your destination to
              see the full itinerary, pricing, and 2026 departure dates.
            </p>
          </div>
        </section>

        {/* ================================================================
            DESTINATION CARDS GRID
        ================================================================ */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {destinations.map((dest) => (
                <Link
                  key={dest.slug}
                  href={dest.href}
                  className="group rounded-[2rem] overflow-hidden border border-slate-100 hover:border-amber-200 hover:shadow-xl transition-all bg-white"
                >
                  <div className="relative h-56">
                    <Image
                      src={dest.image}
                      alt={dest.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <div className="absolute top-4 left-4 flex items-center gap-1.5 bg-white/90 backdrop-blur px-3 py-1.5 rounded-full text-[10px] font-black uppercase text-[#0a120a]">
                      <Star size={11} className="fill-amber-500 text-amber-500" /> {dest.rating}
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <p className="text-white font-black text-lg leading-tight mb-1">
                        {dest.name}
                      </p>
                      <p className="text-white/80 text-xs">{dest.tagline}</p>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-4 text-[11px] text-slate-400 font-bold uppercase mb-4">
                      <span className="flex items-center gap-1">
                        <MapPin size={12} /> {dest.altitude}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={12} /> {dest.duration}
                      </span>
                    </div>

                    <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                      <div>
                        <span className="text-[10px] text-slate-400 font-bold uppercase block">
                          Starting from
                        </span>
                        <span className="text-xl font-black text-[#0a120a]">
                          ₹{dest.price.toLocaleString("en-IN")}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-black text-amber-700 uppercase group-hover:gap-2 transition-all">
                        Explore <ArrowRight size={14} />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            BOTTOM CTA
        ================================================================ */}
        <section className="py-16 md:py-24 text-center bg-slate-50">
          <div className="max-w-2xl mx-auto px-6">
            <h2 className="text-2xl md:text-4xl font-black text-[#0a120a] uppercase tracking-tight mb-4">
              Not Sure Which <span className="text-amber-700">Yatra</span> Fits You?
            </h2>
            <p className="text-slate-500 text-sm mb-8">
              Tell our Pithoragarh team your dates and fitness level — we'll recommend the right
              route.
            </p>
            <Link
              href="/contact/"
              className="inline-flex items-center gap-2 bg-[#0a120a] text-white px-8 py-4 rounded-full font-black text-xs uppercase tracking-widest hover:bg-amber-600 transition-all"
            >
              Talk to Our Team <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}