// app/blog/char-dham-yatra/page.tsx
// Char Dham Yatra — in-depth guide article
// Follows GoTrek Travels design system: forest green #0a120a, saffron-gold accents,
// Bebas Neue / DM Serif Display / Outfit / Cormorant Garamond, topographic texture.
// Drop into your blog route; swap the inline Navbar/Footer placeholders for your
// existing site-wide components.

import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

// ---------------------------------------------------------------------------
// SEO
// ---------------------------------------------------------------------------

export const metadata: Metadata = {
  title:
    "Char Dham Yatra 2026 Guide: Yamunotri, Gangotri, Kedarnath & Badrinath | GoTrek Travels",
  description:
    "A complete, in-depth Char Dham Yatra guide — mythology, temple history, trek distances, best time to visit, registration & biometric permits, route from Haridwar, and how to plan the pilgrimage safely with a local Pithoragarh operator.",
  keywords: [
    "Char Dham Yatra 2026",
    "Char Dham Yatra registration",
    "Char Dham Yatra package",
    "Char Dham Yatra package from Delhi",
    "Char Dham Yatra package from Haridwar",
    "Char Dham helicopter package cost",
    "Kedarnath Yatra 2026",
    "Badrinath Yatra 2026",
    "Gangotri Yamunotri",
    "Chota Char Dham Yatra",
    "Char Dham Yatra biometric registration",
    "Char Dham Yatra opening date 2026",
    "best time for Char Dham Yatra",
    "Char Dham Yatra itinerary 10 days",
    "Kedarnath trek distance",
    "Char Dham Yatra for senior citizens",
    "Uttarakhand pilgrimage",
    "Tourist Care Uttarakhand app",
  ],
  openGraph: {
    title: "Char Dham Yatra 2026: The Complete Pilgrim's Guide",
    description:
      "Everything you need to know before you go — history, route, altitude, weather windows, and permits for Yamunotri, Gangotri, Kedarnath and Badrinath.",
    url: "https://gotrektravels.com/blog/char-dham-yatra",
    type: "article",
    images: [
      {
        url: "https://gotrektravels.com/og/char-dham-yatra.jpg",
        width: 1200,
        height: 630,
        alt: "Kedarnath Temple at dawn with snow-capped peaks",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Char Dham Yatra 2026: The Complete Pilgrim's Guide",
    description:
      "History, route, altitude, weather windows, and permits for the four sacred dhams — Yamunotri, Gangotri, Kedarnath, Badrinath.",
  },
  alternates: {
    canonical: "https://gotrektravels.com/blog/char-dham-yatra",
  },
};

// ---------------------------------------------------------------------------
// Structured content data — keeps the article maintainable & feeds JSON-LD
// ---------------------------------------------------------------------------

type Dham = {
  id: string;
  order: string;
  name: string;
  deity: string;
  river: string;
  altitude: string;
  district: string;
  distanceFromRishikesh: string;
  trekDistance: string;
  openingEra: string;
  legend: string;
  architecture: string;
  ritual: string;
  bestPhoto: string;
};

const dhams: Dham[] = [
  {
    id: "yamunotri",
    order: "First",
    name: "Yamunotri",
    deity: "Goddess Yamuna",
    river: "Yamuna",
    altitude: "3,293 m",
    district: "Uttarkashi",
    distanceFromRishikesh: "~210 km (drive to Janki Chatti/Hanuman Chatti)",
    trekDistance: "5–6 km one-way trek (or mule/palki/helicopter) from Janki Chatti",
    openingEra: "Akshaya Tritiya, late April",
    legend:
      "Yamuna is worshipped as the daughter of the sun god Surya and the twin sister of Yama, the god of death. According to tradition, bathing in her waters at their source spares a pilgrim an untimely death — which is one reason Yamunotri is visited first: almost as an act of humility before the harder legs of the journey begin.",
    architecture:
      "The trek itself is short by Himalayan standards — 5 to 6 kilometres one-way from Janki Chatti, walkable in a few hours, though mule, palki, and helicopter options exist for those who need them. The present shrine is a fairly modest stone structure, rebuilt in the 19th century by Maharani Gularia of Jaipur after earlier temples were destroyed by avalanches and earthquakes — a pattern that repeats at nearly every dham in this circuit, since these valleys sit on some of the most seismically and glacially active terrain in the Himalaya.",
    ritual:
      "Beside the temple, the Surya Kund hot spring does something unusual: pilgrims wrap rice and potatoes in cloth and lower them into the boiling water, then eat the cooked prasad — food quite literally prepared by the mountain — as part of the ritual. The custom of bathing in the Surya Kund before entering the temple is nearly universal among visiting pilgrims.",
    bestPhoto:
      "The final kilometre, where the trail hugs a cliff above the Yamuna gorge with the temple roof just visible through rising spring mist.",
  },
  {
    id: "gangotri",
    order: "Second",
    name: "Gangotri",
    deity: "Goddess Ganga",
    river: "Bhagirathi (the true source stream of the Ganga)",
    altitude: "3,100 m",
    district: "Uttarkashi",
    distanceFromRishikesh: "~250 km, motorable road directly to the temple town",
    trekDistance: "No trek required to the temple itself (Gaumukh glacier trek is a separate 18 km extension)",
    openingEra: "Akshaya Tritiya, late April",
    legend:
      "The story of Ganga's descent to earth is one of the great narrative arcs in Hindu mythology. King Bhagiratha performed centuries of penance to bring the celestial river down from the heavens, hoping her waters would purify the ashes of his ancestors, who had been cursed to remain unliberated. The problem was one of force: a river falling directly from the sky would have shattered the ground on impact. Shiva agreed to intervene, catching Ganga's full descent in his matted locks and releasing her gradually, channel by channel, so her power reached the earth without destroying it. The rock beside the temple — Bhagirath Shila — marks where the king is said to have completed his penance.",
    architecture:
      "Unlike Yamunotri, no trek is required here — the road runs directly into the temple town. The white temple with its distinctive pointed spire, built in the early 19th century by the Gorkha commander Amar Singh Thapa, sits right beside the Bhagirathi's rapids; the sound of the river is constant throughout the complex. A short distance away, submerged stone steps mark where Shivling, a rock formation said to be Shiva's own lingam, becomes visible only when the winter water level drops low enough.",
    ritual:
      "Pilgrims collect Gangajal here — water considered the purest anywhere along the river's 2,500-kilometre course to the Bay of Bengal — often sealing it in copper vessels to carry home and keep for years. A separate, much longer trek from Gangotri leads 18 kilometres further up the valley to Gaumukh, the glacial snout where the Bhagirathi physically emerges from ice; this is distinct from the temple visit and isn't part of the standard Char Dham itinerary.",
    bestPhoto:
      "Bhagirath Shila at golden hour, with the temple spire framed against the first deodar-forested ridgeline of the Gangotri range.",
  },
  {
    id: "kedarnath",
    order: "Third",
    name: "Kedarnath",
    deity: "Lord Shiva (as Kedarnath, one of the twelve Jyotirlingas)",
    river: "Mandakini",
    altitude: "3,583 m",
    district: "Rudraprayag",
    distanceFromRishikesh: "~215 km drive to Sonprayag/Gaurikund, then trek",
    trekDistance: "16–18 km one-way trek from Gaurikund (or pony/palki/helicopter)",
    openingEra: "Akshaya Tritiya, late April/early May",
    legend:
      "Kedarnath carries the circuit's most demanding trek and its most dramatic mythology. Local tradition holds that the Pandavas, seeking Shiva's forgiveness after the bloodshed of the Kurukshetra war, pursued him into these mountains. Shiva, unwilling to grant an audience, took the form of a bull and attempted to escape by diving into the ground, leaving behind a hump-shaped rock — the same irregular form worshipped as the Jyotirlinga today. Centuries later, in the 8th century CE, the philosopher-saint Adi Shankaracharya is credited with rediscovering and formally re-establishing the shrine; a samadhi believed to be his own stands directly behind the temple.",
    architecture:
      "The temple itself is a massive structure of grey stone, built to withstand extreme mountain weather — and it has. During the catastrophic Uttarakhand floods of 2013, when a glacial lake outburst sent a wall of water and debris through the valley and devastated the town around it, the temple survived almost entirely untouched. A large boulder that lodged directly behind the structure during the flood is widely credited with splitting the debris flow and diverting it around the sanctum — an event many pilgrims now regard as further proof of the site's sanctity.",
    ritual:
      "The trek to Kedarnath runs 16 to 18 kilometres one-way from Gaurikund, climbing steadily to just under 3,600 metres, and is by far the most physically demanding leg of the entire circuit. Pony, palki, and helicopter services all operate along the route, though helicopter seats in peak season routinely sell out months ahead of travel. Inside the complex, pilgrims circle the temple and touch the irregular Jyotirlinga form; many also stop at the nearby Bhairavnath temple, dedicated to the deity considered the valley's guardian once the main shrine closes for winter.",
    bestPhoto:
      "The classic frame — temple in the foreground, Kedarnath peak (6,940 m) rising directly behind it, best caught in the clear light just after sunrise before afternoon cloud builds.",
  },
  {
    id: "badrinath",
    order: "Fourth",
    name: "Badrinath",
    deity: "Lord Vishnu (as Badrinarayan)",
    river: "Alaknanda",
    altitude: "3,133 m",
    district: "Chamoli",
    distanceFromRishikesh: "~295 km, motorable road directly to the temple town",
    trekDistance: "No trek required — temple sits beside the main road",
    openingEra: "Akshaya Tritiya, late April/early May",
    legend:
      "The story behind Badrinath's name is a quieter one than Kedarnath's, but no less central to the pilgrimage. Vishnu is said to have meditated at this spot for millennia, so deeply absorbed that he failed to notice an approaching Himalayan winter. His consort Lakshmi took the form of a badri — a jujube or Indian plum tree — and stood over him, using her branches to shield him from snow and hail. The site's name, from 'Badri-van' or 'forest of berries', commemorates her protection.",
    architecture:
      "Like Gangotri, no trek is required — the road runs directly to the temple town. The shrine's bright conical spire and colourfully painted facade, repainted before every seasonal opening, sit beside the naturally hot Tapt Kund springs, where pilgrims traditionally bathe before entering for darshan. The current structure dates largely to an 18th-century rebuilding project undertaken by a Garhwal king, following damage to earlier versions from glacial and seismic activity — the same recurring hazard that shaped the history of every shrine on this circuit.",
    ritual:
      "One detail surprises many first-time visitors: the temple's head priest, the Rawal, is traditionally a Nambudiri Brahmin brought from Kerala, a tradition said to trace back to Adi Shankaracharya himself and maintained without interruption for over a thousand years. Across the Alaknanda river from the main complex, the Sheshnetra viewpoint offers the best single photograph of the pilgrimage's final stop — the entire temple complex lined up against the twin peaks of Nar and Narayan.",
    bestPhoto:
      "Across the Alaknanda from the Sheshnetra viewpoint, where the entire temple complex and the twin peaks of Nar-Narayan line up in a single frame.",
  },
];

const faqs = [
  {
    q: "What is the correct order to do the Char Dham Yatra?",
    a: "The traditional clockwise sequence is Yamunotri, then Gangotri, then Kedarnath, then Badrinath. This follows the geography of the drive out from Rishikesh or Haridwar rather than any specific scriptural requirement, and it's the order almost every operator's itinerary is built around, since it minimises backtracking across the different Garhwal valleys.",
  },
  {
    q: "Is registration mandatory, and how does biometric registration work?",
    a: "Yes. Every pilgrim must register online in advance through the official Uttarakhand Char Dham portal or the Tourist Care Uttarakhand app, and complete biometric verification in person at a designated counter — typically in Haridwar, Rishikesh, or at district checkposts — before proceeding to the higher-altitude base points. A printed registration slip and valid photo ID are required at checkpoints throughout the route; vehicles and pilgrims without them are routinely turned back.",
  },
  {
    q: "What is the best time of year for the Char Dham Yatra?",
    a: "The shrines open around Akshaya Tritiya, typically in late April, and close around Bhai Dooj in November, with Badrinath sometimes remaining open a few days longer than the others. Late May through June, and September through mid-October, are generally the most reliable travel windows. The monsoon months of July and August bring a meaningfully higher risk of landslides on the Kedarnath and Badrinath routes in particular, and are best avoided outright or approached with a flexible, padded itinerary.",
  },
  {
    q: "How physically demanding is the yatra?",
    a: "Gangotri and Badrinath require no walking — the road reaches both temples directly. Yamunotri involves a short, manageable 5 to 6 kilometre trek on a paved path. Kedarnath is the clear outlier and the most demanding leg of the journey — 16 to 18 kilometres one-way on a steep mountain trail, climbing above 3,500 metres. Pony, palki, and helicopter services are all available for pilgrims unable to walk the full distance, though helicopter seating in peak season should be booked well in advance.",
  },
  {
    q: "Can the Char Dham Yatra be done in one trip, and how many days does it take?",
    a: "Yes. A complete circuit from Haridwar or Rishikesh and back typically takes 10 to 12 days, allowing time for altitude acclimatisation, travel between valleys, and a weather buffer. Compressed 8-day itineraries exist but leave little margin if roads are blocked, which is common during the high season.",
  },
  {
    q: "How much does a Char Dham Yatra package cost from Delhi?",
    a: "Road-based packages from Delhi typically range from roughly ₹22,000 to ₹85,000 per person depending on vehicle type, hotel category, and trip length, while helicopter-inclusive packages generally start well above ₹1,50,000 per person. Costs vary by season, group size, and how much of the Kedarnath trek is covered by pony, palki, or helicopter versus on foot — always ask for a written cost breakdown before booking.",
  },
  {
    q: "Is helicopter service available for Kedarnath and Badrinath?",
    a: "Yes. Helicopter services operate for Kedarnath (from Phata, Sersi, or Guptkashi) and can be combined with Badrinath in same-day or overnight two-dham packages, which are popular with senior citizens and pilgrims short on time. Seats sell out months in advance during peak season, so booking early is strongly recommended.",
  },
];

// ---------------------------------------------------------------------------
// Reusable bits (self-contained so this file can be dropped in standalone —
// swap for your shared components if you already have Reveal/FAQ elsewhere)
// ---------------------------------------------------------------------------

function SectionHeading({
  kicker,
  title,
  className = "",
}: {
  kicker: string;
  title: string;
  className?: string;
}) {
  return (
    <div className={`mb-10 ${className}`}>
      <span className="font-outfit text-xs tracking-[0.3em] uppercase text-[#c9a646]">
        {kicker}
      </span>
      <h2 className="font-bebas text-4xl md:text-5xl tracking-wide text-[#f5f1e6] mt-2">
        {title}
      </h2>
    </div>
  );
}

function DhamCard({ dham }: { dham: Dham }) {
  return (
    <article
      id={dham.id}
      className="scroll-mt-28 rounded-2xl border border-[#c9a646]/20 bg-[#0f1a10] p-6 md:p-10 mb-14"
    >
      <div className="flex flex-wrap items-baseline gap-3 mb-4">
        <span className="font-outfit text-xs tracking-[0.25em] uppercase text-[#c9a646]/80">
          {dham.order} Dham
        </span>
        <h3 className="font-serif-display text-3xl md:text-4xl text-[#f5f1e6]">
          {dham.name}
        </h3>
      </div>

      <p className="font-cormorant text-lg md:text-xl leading-relaxed text-[#e7e2d2]/90 italic mb-6">
        {dham.legend}
      </p>

      <div className="grid sm:grid-cols-2 gap-x-8 gap-y-3 font-outfit text-sm text-[#e7e2d2]/80 mb-6 border-t border-[#c9a646]/15 pt-6">
        <p><span className="text-[#c9a646]">Presiding deity — </span>{dham.deity}</p>
        <p><span className="text-[#c9a646]">Sacred river — </span>{dham.river}</p>
        <p><span className="text-[#c9a646]">Altitude — </span>{dham.altitude}</p>
        <p><span className="text-[#c9a646]">District — </span>{dham.district}</p>
        <p><span className="text-[#c9a646]">From Rishikesh — </span>{dham.distanceFromRishikesh}</p>
        <p><span className="text-[#c9a646]">Trek — </span>{dham.trekDistance}</p>
      </div>

      <div className="space-y-4">
        <div>
          <h4 className="font-outfit text-xs tracking-[0.2em] uppercase text-[#c9a646]/80 mb-1">
            Temple &amp; Architecture
          </h4>
          <p className="font-outfit text-[15px] leading-relaxed text-[#e7e2d2]/85">
            {dham.architecture}
          </p>
        </div>
        <div>
          <h4 className="font-outfit text-xs tracking-[0.2em] uppercase text-[#c9a646]/80 mb-1">
            Ritual for Pilgrims
          </h4>
          <p className="font-outfit text-[15px] leading-relaxed text-[#e7e2d2]/85">
            {dham.ritual}
          </p>
        </div>
        <div>
          <h4 className="font-outfit text-xs tracking-[0.2em] uppercase text-[#c9a646]/80 mb-1">
            For the Photographers
          </h4>
          <p className="font-outfit text-[15px] leading-relaxed text-[#e7e2d2]/85">
            {dham.bestPhoto}
          </p>
        </div>
      </div>
    </article>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function CharDhamYatraArticle() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Char Dham Yatra 2026 Guide: Yamunotri, Gangotri, Kedarnath & Badrinath",
    description:
      "A complete Char Dham Yatra guide covering mythology, temple history, trek distances, best travel windows, registration and permits.",
    author: { "@type": "Organization", name: "GoTrek Travels" },
    publisher: {
      "@type": "Organization",
      name: "GoTrek Travels",
      logo: {
        "@type": "ImageObject",
        url: "https://gotrektravels.com/logo.png",
      },
    },
    mainEntityOfPage: "https://gotrektravels.com/blog/char-dham-yatra",
    image: "https://gotrektravels.com/og/char-dham-yatra.jpg",
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <main className="bg-[#0a120a] text-[#f5f1e6] relative overflow-hidden">
      {/* topographic texture layer — reuse your existing site-wide SVG/pattern */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.06] bg-[url('/textures/topo.svg')] bg-repeat"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* ---------------------------------------------------------------- */}
      {/* Hero                                                              */}
      {/* ---------------------------------------------------------------- */}
      <section className="relative px-6 md:px-12 pt-28 pb-20 max-w-5xl mx-auto text-center">
        <span className="font-outfit text-xs tracking-[0.35em] uppercase text-[#c9a646]">
          GoTrek Travels Journal
        </span>
        <h1 className="font-bebas text-5xl md:text-7xl leading-[0.95] tracking-wide mt-4 mb-6">
          THE CHAR DHAM YATRA
          <br />
          <span className="text-[#c9a646]">A Pilgrim&apos;s Complete Guide</span>
        </h1>
        <p className="font-cormorant text-xl md:text-2xl italic text-[#e7e2d2]/85 max-w-2xl mx-auto leading-relaxed">
          Four shrines, four rivers, one circuit through the Garhwal Himalaya —
          the story, the route, and everything you need to know before you go.
        </p>
        <div className="flex flex-wrap justify-center gap-4 mt-8 font-outfit text-sm text-[#e7e2d2]/70">
          <span>12 min read</span>
          <span aria-hidden>•</span>
          <span>Updated for the 2026 season</span>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Intro / what & why                                                */}
      {/* ---------------------------------------------------------------- */}
      <section className="px-6 md:px-12 max-w-3xl mx-auto pb-16">
        <p className="font-outfit text-base md:text-lg leading-8 text-[#e7e2d2]/90 mb-6">
          The Char Dham — literally &ldquo;the four abodes&rdquo; — is the
          name given to four Himalayan shrines tucked into the folds of
          Uttarakhand&apos;s Garhwal region: Yamunotri, Gangotri, Kedarnath,
          and Badrinath. Together they mark the source, real or symbolic, of
          two of India&apos;s most sacred rivers — the Yamuna and the Ganga —
          and honour Shiva and Vishnu at the very edge of habitable altitude
          in the Himalaya.
        </p>
        <p className="font-outfit text-base md:text-lg leading-8 text-[#e7e2d2]/90 mb-6">
          It&apos;s worth clearing up a common confusion early. This circuit
          is often called the &ldquo;Chota Char Dham&rdquo; (the
          &ldquo;small&rdquo; Char Dham) to distinguish it from the all-India
          Char Dham established by the 8th-century philosopher-saint Adi
          Shankaracharya — Badrinath in the north, Puri in the east, Dwarka
          in the west, and Rameswaram in the south. Badrinath is the one site
          shared by both. The Garhwal circuit is a regional pilgrimage in its
          own right, but it draws far more annual footfall than any of the
          four cardinal dhams individually, simply because all four shrines
          sit within a few hundred kilometres of each other and can be
          completed in a single, if demanding, journey.
        </p>
        <p className="font-outfit text-base md:text-lg leading-8 text-[#e7e2d2]/90">
          What makes this circuit distinct is geography as much as theology.
          Each dham sits at the head of its own valley, at the literal or
          figurative source of a river, reachable only by a specific,
          unchanging combination of mountain road and footpath. The order in
          which pilgrims visit them — Yamunotri first, Badrinath last —
          isn&apos;t scripturally mandated, but it follows the shape of the
          land so closely that almost nobody does it any other way.
        </p>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* The four dhams                                                    */}
      {/* ---------------------------------------------------------------- */}
      <section className="px-6 md:px-12 max-w-4xl mx-auto pb-8">
        <SectionHeading kicker="The Circuit" title="The Four Dhams" />
        {dhams.map((dham) => (
          <DhamCard key={dham.id} dham={dham} />
        ))}
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Route & itinerary                                                 */}
      {/* ---------------------------------------------------------------- */}
      <section className="px-6 md:px-12 max-w-4xl mx-auto pb-20">
        <SectionHeading kicker="Planning" title="Route & Suggested Itinerary" />
        <p className="font-outfit text-base leading-8 text-[#e7e2d2]/90 mb-8">
          Most pilgrims begin from Haridwar or Rishikesh, the last major
          towns before the road climbs into the Garhwal hills. A complete
          circuit typically takes 10 to 12 days, including time to
          acclimatise to altitude and a buffer day for the weather delays and
          road closures that are common during peak season. Compressed 8-day
          versions exist, but they leave almost no margin if a landslide
          closes a road for even half a day — a frequent enough occurrence
          that experienced operators build slack into the schedule
          deliberately.
        </p>

        <div className="overflow-x-auto rounded-xl border border-[#c9a646]/20">
          <table className="w-full text-left font-outfit text-sm">
            <thead className="bg-[#0f1a10] text-[#c9a646]">
              <tr>
                <th className="px-4 py-3">Day</th>
                <th className="px-4 py-3">Leg</th>
                <th className="px-4 py-3">Notes</th>
              </tr>
            </thead>
            <tbody className="text-[#e7e2d2]/85">
              <tr className="border-t border-[#c9a646]/10">
                <td className="px-4 py-3">1</td>
                <td className="px-4 py-3">Haridwar/Rishikesh → Barkot</td>
                <td className="px-4 py-3">Overnight stop before Yamunotri</td>
              </tr>
              <tr className="border-t border-[#c9a646]/10">
                <td className="px-4 py-3">2</td>
                <td className="px-4 py-3">Barkot → Janki Chatti → Yamunotri → Barkot</td>
                <td className="px-4 py-3">5–6 km trek each way</td>
              </tr>
              <tr className="border-t border-[#c9a646]/10">
                <td className="px-4 py-3">3</td>
                <td className="px-4 py-3">Barkot → Uttarkashi</td>
                <td className="px-4 py-3">En route stop at Kuthnaur/Dharasu</td>
              </tr>
              <tr className="border-t border-[#c9a646]/10">
                <td className="px-4 py-3">4</td>
                <td className="px-4 py-3">Uttarkashi → Gangotri → Uttarkashi</td>
                <td className="px-4 py-3">No trek — road to temple gate</td>
              </tr>
              <tr className="border-t border-[#c9a646]/10">
                <td className="px-4 py-3">5–6</td>
                <td className="px-4 py-3">Uttarkashi → Guptkashi/Sonprayag → Gaurikund → Kedarnath</td>
                <td className="px-4 py-3">16–18 km trek; the demanding leg</td>
              </tr>
              <tr className="border-t border-[#c9a646]/10">
                <td className="px-4 py-3">7</td>
                <td className="px-4 py-3">Kedarnath → Gaurikund → Guptkashi/Rudraprayag</td>
                <td className="px-4 py-3">Descent day; rest recommended</td>
              </tr>
              <tr className="border-t border-[#c9a646]/10">
                <td className="px-4 py-3">8–9</td>
                <td className="px-4 py-3">Rudraprayag → Badrinath → Rudraprayag/Srinagar</td>
                <td className="px-4 py-3">No trek — road to temple gate</td>
              </tr>
              <tr className="border-t border-[#c9a646]/10">
                <td className="px-4 py-3">10</td>
                <td className="px-4 py-3">Return to Haridwar/Rishikesh</td>
                <td className="px-4 py-3">Buffer day recommended before this leg</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Practical notes                                                   */}
      {/* ---------------------------------------------------------------- */}
      <section className="px-6 md:px-12 max-w-4xl mx-auto pb-20 grid md:grid-cols-3 gap-6">
        <div className="rounded-xl border border-[#c9a646]/20 p-6 bg-[#0f1a10]">
          <h3 className="font-serif-display text-xl text-[#c9a646] mb-2">
            Best Time for Char Dham Yatra
          </h3>
          <p className="font-outfit text-sm leading-6 text-[#e7e2d2]/85">
            Late May–June and September–mid-October are the most reliable
            windows. Monsoon (July–August) brings landslide risk on the
            Kedarnath and Badrinath routes.
          </p>
        </div>
        <div className="rounded-xl border border-[#c9a646]/20 p-6 bg-[#0f1a10]">
          <h3 className="font-serif-display text-xl text-[#c9a646] mb-2">
            Char Dham Yatra Registration &amp; Biometric Verification
          </h3>
          <p className="font-outfit text-sm leading-6 text-[#e7e2d2]/85">
            Mandatory biometric registration via the official Uttarakhand
            Char Dham portal or Tourist Care Uttarakhand app before travel —
            carry a printed slip and photo ID at every checkpoint.
          </p>
        </div>
        <div className="rounded-xl border border-[#c9a646]/20 p-6 bg-[#0f1a10]">
          <h3 className="font-serif-display text-xl text-[#c9a646] mb-2">
            Kedarnath Trek Distance &amp; Altitude
          </h3>
          <p className="font-outfit text-sm leading-6 text-[#e7e2d2]/85">
            Kedarnath (3,583 m) is the highest and most physically demanding
            leg. Build in acclimatisation and don&apos;t skip the Gaurikund
            rest stop.
          </p>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* FAQ — visible accordion + sr-only static HTML for crawlers        */}
      {/* ---------------------------------------------------------------- */}
      <section className="px-6 md:px-12 max-w-3xl mx-auto pb-24">
        <SectionHeading kicker="Know Before You Go" title="Frequently Asked Questions" />

        {/* Static, always-crawlable content for SEO regardless of JS/accordion state */}
        <div className="sr-only">
          {faqs.map((f) => (
            <div key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </div>

        {/* Visible interactive accordion */}
        <div className="space-y-3" aria-hidden="false">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="group rounded-xl border border-[#c9a646]/20 bg-[#0f1a10] px-5 py-4 open:pb-5"
            >
              <summary className="font-outfit text-[15px] md:text-base text-[#f5f1e6] cursor-pointer list-none flex justify-between items-center gap-4">
                {f.q}
                <span className="text-[#c9a646] group-open:rotate-45 transition-transform text-xl leading-none">
                  +
                </span>
              </summary>
              <p className="font-outfit text-sm leading-6 text-[#e7e2d2]/80 mt-3">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Char Dham Packages grid — image card, View Package + WhatsApp CTA */}
      {/* ---------------------------------------------------------------- */}
      <section className="px-6 md:px-12 max-w-5xl mx-auto pb-24">
        <SectionHeading
          kicker="Book The Yatra"
          title="Char Dham Yatra Packages"
        />
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-[#c9a646]/20 bg-[#0f1a10] overflow-hidden">
            <div className="relative w-full aspect-[4/3]">
              <Image
                src="/gallery/chardham.jpg"
                alt="Char Dham Yatra Standard package — pilgrims at a Himalayan shrine"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-6">
              <h3 className="font-serif-display text-xl text-[#f5f1e6] mb-2">
                Char Dham Yatra 2026
              </h3>
              <p className="font-outfit text-sm leading-6 text-[#e7e2d2]/75 mb-5">
                Delhi/Haridwar departure · Yamunotri, Gangotri, Kedarnath &amp;
                Badrinath · Full itinerary, permits &amp; stays
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/char-dham"
                  className="px-5 py-2.5 rounded-full border border-[#c9a646]/50 text-[#f5f1e6] font-outfit text-sm font-semibold tracking-wide hover:bg-[#c9a646]/10 transition"
                >
                  View Package
                </Link>
                <a
                  href="https://wa.me/917248285767?text=Hi%2C%20I%27m%20interested%20in%20the%20Char%20Dham%20Yatra%202026%20package"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] text-[#0a120a] font-outfit text-sm font-semibold tracking-wide hover:opacity-90 transition"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#0a120a]">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                    <path d="M12.004 2.003c-5.514 0-9.997 4.483-9.997 9.997 0 1.762.462 3.479 1.34 4.997L2 22l5.116-1.334a9.96 9.96 0 0 0 4.888 1.247h.004c5.514 0 9.997-4.483 9.997-9.997 0-2.67-1.04-5.18-2.929-7.07a9.935 9.935 0 0 0-7.072-2.923zm5.842 15.839a8.293 8.293 0 0 1-5.842 2.418h-.003a8.29 8.29 0 0 1-4.226-1.157l-.303-.18-3.037.792.811-2.96-.198-.304a8.284 8.284 0 0 1-1.269-4.412c0-4.581 3.73-8.31 8.316-8.31a8.26 8.26 0 0 1 5.878 2.435 8.26 8.26 0 0 1 2.432 5.878 8.293 8.293 0 0 1-2.559 5.8z" />
                  </svg>
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#c9a646]/20 bg-[#0f1a10] overflow-hidden">
            <div className="relative w-full aspect-[4/3]">
              <Image
                src="/gallery/chardham.jpg"
                alt="Char Dham Yatra Premium Spiritual Expedition package"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-6">
              <h3 className="font-serif-display text-xl text-[#f5f1e6] mb-2">
                Premium Spiritual Expedition
              </h3>
              <p className="font-outfit text-sm leading-6 text-[#e7e2d2]/75 mb-5">
                Kathgodam/Haldwani departure · SUV transport, premium
                stays &amp; helicopter option for Kedarnath
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/char-dham"
                  className="px-5 py-2.5 rounded-full border border-[#c9a646]/50 text-[#f5f1e6] font-outfit text-sm font-semibold tracking-wide hover:bg-[#c9a646]/10 transition"
                >
                  View Package
                </Link>
                <a
                  href="https://wa.me/917248285767?text=Hi%2C%20I%27m%20interested%20in%20the%20Premium%20Spiritual%20Expedition%20package"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] text-[#0a120a] font-outfit text-sm font-semibold tracking-wide hover:opacity-90 transition"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#0a120a]">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                    <path d="M12.004 2.003c-5.514 0-9.997 4.483-9.997 9.997 0 1.762.462 3.479 1.34 4.997L2 22l5.116-1.334a9.96 9.96 0 0 0 4.888 1.247h.004c5.514 0 9.997-4.483 9.997-9.997 0-2.67-1.04-5.18-2.929-7.07a9.935 9.935 0 0 0-7.072-2.923zm5.842 15.839a8.293 8.293 0 0 1-5.842 2.418h-.003a8.29 8.29 0 0 1-4.226-1.157l-.303-.18-3.037.792.811-2.96-.198-.304a8.284 8.284 0 0 1-1.269-4.412c0-4.581 3.73-8.31 8.316-8.31a8.26 8.26 0 0 1 5.878 2.435 8.26 8.26 0 0 1 2.432 5.878 8.293 8.293 0 0 1-2.559 5.8z" />
                  </svg>
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Booking CTA                                                       */}
      {/* ---------------------------------------------------------------- */}
      <section className="px-6 md:px-12 pb-28 text-center">
        <div className="max-w-2xl mx-auto rounded-2xl border border-[#c9a646]/30 bg-gradient-to-b from-[#0f1a10] to-[#0a120a] p-10">
          <h2 className="font-bebas text-3xl md:text-4xl tracking-wide mb-3">
            PLAN YOUR CHAR DHAM YATRA WITH GOTREK
          </h2>
          <p className="font-outfit text-sm md:text-base text-[#e7e2d2]/85 mb-6">
            Locally based in Pithoragarh, KMVN-approved, and built around
            Delhi and Kathgodam/Haldwani departures with vetted stays at
            every stop of the circuit.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/expeditions/char-dham"
              className="px-6 py-3 rounded-full bg-[#c9a646] text-[#0a120a] font-outfit text-sm font-semibold tracking-wide hover:opacity-90 transition"
            >
              View Char Dham Packages
            </Link>
            <a
              href="https://wa.me/917248285767"
              className="px-6 py-3 rounded-full border border-[#c9a646]/50 text-[#f5f1e6] font-outfit text-sm font-semibold tracking-wide hover:bg-[#c9a646]/10 transition"
            >
              WhatsApp an Expert
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}