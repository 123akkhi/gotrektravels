import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { dhams } from "./data";
import HeroSlider from "./Heroslider";

export const metadata: Metadata = {
  title: "Char Dham Yatra Packages 2026 | Yamunotri, Gangotri, Kedarnath, Badrinath | GoTrek Travels",
  description:
    "Complete Char Dham Yatra guide — Yamunotri, Gangotri, Kedarnath and Badrinath. Itinerary, best time to visit, distances, packing list, permits and booking with GoTrek Travels, Pithoragarh.",
  keywords: [
    "Char Dham Yatra",
    "Yamunotri temple",
    "Gangotri temple",
    "Kedarnath temple",
    "Badrinath temple",
    "Char Dham Yatra package",
    "Uttarakhand pilgrimage",
    "Char Dham itinerary",
    "GoTrek Travels",
  ],
  alternates: {
    canonical: "https://gotrektravels.com/char-dham",
  },
  openGraph: {
    title: "Char Dham Yatra Packages | GoTrek Travels",
    description:
      "Plan your Char Dham Yatra to Yamunotri, Gangotri, Kedarnath and Badrinath with a complete route guide, itinerary, and booking support.",
    url: "https://gotrektravels.com/char-dham/chardham/",
    siteName: "GoTrek Travels",
    images: [
      {
        // was /char-dham/chardham/kedarnath.jpg — the image now lives at
        // public/chardham/kedarnath.jpg, so the public URL drops the
        // /char-dham segment entirely.
        url: "https://gotrektravels.com/chardham/kedarnath.webp",
        width: 1200,
        height: 800,
        alt: "Kedarnath temple in the Garhwal Himalayas",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Char Dham Yatra Packages | GoTrek Travels",
    description:
      "Complete guide to the Char Dham Yatra — Yamunotri, Gangotri, Kedarnath, Badrinath.",
    images: ["https://gotrektravels.com/chardham/kedarnath.webp"],
  },
};

const itinerary = [
  {
    day: "Day 1",
    title: "Haridwar / Dehradun to Barkot",
    detail:
      "Arrival and drive to Barkot (~215 km, 7-8 hrs) via Mussoorie/Chamba. Overnight stay in Barkot.",
  },
  {
    day: "Day 2",
    title: "Barkot to Yamunotri to Barkot",
    detail:
      "Drive to Janki Chatti, trek/pony to Yamunotri temple, darshan, return trek and drive back to Barkot.",
  },
  {
    day: "Day 3",
    title: "Barkot to Uttarkashi",
    detail: "Drive to Uttarkashi (~100 km, 4 hrs), visit Vishwanath Temple. Overnight stay.",
  },
  {
    day: "Day 4",
    title: "Uttarkashi to Gangotri to Uttarkashi",
    detail:
      "Drive to Gangotri (~100 km), temple darshan, optional visit to the riverbank ghats, return to Uttarkashi.",
  },
  {
    day: "Day 5",
    title: "Uttarkashi to Guptkashi",
    detail: "Long drive to Guptkashi (~220 km, 8-9 hrs) via Rudraprayag. Overnight stay.",
  },
  {
    day: "Day 6",
    title: "Guptkashi to Kedarnath",
    detail:
      "Drive to Sonprayag/Gaurikund, trek (or helicopter) to Kedarnath, temple darshan, overnight stay near the shrine.",
  },
  {
    day: "Day 7",
    title: "Kedarnath to Pipalkoti",
    detail:
      "Early darshan, trek/helicopter back to Gaurikund, drive to Pipalkoti (~180 km) via Rudraprayag. Overnight stay.",
  },
  {
    day: "Day 8",
    title: "Pipalkoti to Badrinath to Joshimath",
    detail:
      "Drive to Badrinath (~70 km), temple darshan, visit Mana village, drive back to Joshimath for overnight stay.",
  },
  {
    day: "Day 9",
    title: "Joshimath to Rishikesh / Haridwar",
    detail: "Return drive (~275 km, 9-10 hrs) to Rishikesh or Haridwar. Tour concludes.",
  },
];

const bestTime = [
  {
    period: "May - June",
    note: "Pleasant weather, all four dhams accessible. Peak season with the heaviest crowds.",
  },
  {
    period: "July - August",
    note: "Monsoon season. Landslide-prone stretches, especially Gangotri and Kedarnath routes. Travel with caution and buffer days.",
  },
  {
    period: "September - October (up to Diwali)",
    note: "Clear skies, thinner crowds, good visibility. Considered the best window after the peak season.",
  },
  {
    period: "November - April",
    note: "Portals close for winter (typically late Oct/early Nov, dates fixed each year by temple committees). Yatra not operational.",
  },
];

const distances = [
  { from: "Haridwar / Rishikesh", to: "Barkot (Yamunotri base)", distance: "~215 km", time: "7-8 hrs" },
  { from: "Barkot", to: "Uttarkashi (Gangotri base)", distance: "~100 km", time: "3-4 hrs" },
  { from: "Uttarkashi", to: "Guptkashi (Kedarnath base)", distance: "~220 km", time: "8-9 hrs" },
  { from: "Guptkashi", to: "Badrinath", distance: "~200 km", time: "7-8 hrs" },
  { from: "Badrinath", to: "Rishikesh / Haridwar", distance: "~295 km", time: "9-10 hrs" },
];

const packingList = [
  "Heavy woollens, thermals, and a windproof/waterproof jacket — temperatures can drop near freezing even in May-June",
  "Comfortable, broken-in trekking shoes with good grip for Yamunotri and Kedarnath treks",
  "Rain poncho or umbrella, especially for July-September travel",
  "Walking stick or trekking pole for the Kedarnath and Yamunotri routes",
  "Personal medication, a basic first-aid kit, and any doctor-prescribed altitude sickness medicine",
  "Sunscreen, sunglasses, and a cap — UV exposure is high at altitude",
  "Power bank, as charging points are limited near the shrines",
  "Photocopies of ID proof and the Char Dham registration confirmation",
];

const healthTips = [
  "Kedarnath (3,583 m) and Yamunotri (3,293 m) both carry a real risk of Acute Mountain Sickness (AMS). Ascend gradually and avoid overexertion on the first day.",
  "Stay well hydrated and avoid alcohol or heavy meals the night before a trek day.",
  "Pilgrims with heart conditions, high blood pressure, or respiratory issues should carry a doctor's fitness certificate and consult before undertaking the Kedarnath or Yamunotri treks.",
  "Elderly travelers or those unable to trek can use pony, palki (palanquin), doli, or helicopter services at Yamunotri and Kedarnath.",
  "If experiencing headache, nausea, or breathlessness at altitude, stop ascending, rest, and inform your guide or trek leader immediately.",
];

const faqs = [
  {
    q: "What is the correct order to visit the Char Dham?",
    a: "The traditional sequence is Yamunotri, Gangotri, Kedarnath, and Badrinath, moving from west to east across Uttarakhand. Most road itineraries follow this order to minimize backtracking.",
  },
  {
    q: "Is registration mandatory for the Char Dham Yatra?",
    a: "Yes. Online registration through the Uttarakhand Tourism portal or the Tourist Care Uttarakhand app is mandatory for all pilgrims before starting the yatra, along with a biometric health ID at designated checkpoints.",
  },
  {
    q: "Can Kedarnath and Badrinath be done by helicopter?",
    a: "Yes. Helicopter services operate for Kedarnath from Phata, Sersi, and Guptkashi. Badrinath is fully motorable and does not require a helicopter or trek.",
  },
  {
    q: "How many days does the full Char Dham Yatra take?",
    a: "A road-based yatra covering all four dhams typically takes 9-12 days depending on the starting point, weather, and rest days built in for high-altitude acclimatization.",
  },
  {
    q: "What documents are required?",
    a: "A valid government photo ID, the online Char Dham registration confirmation, and for elderly or high-risk travelers, a recent medical fitness certificate are recommended.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Char Dham Yatra",
  description:
    "The four sacred Himalayan shrines of the Char Dham Yatra: Yamunotri, Gangotri, Kedarnath and Badrinath.",
  itemListElement: dhams.map((d, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "TouristAttraction",
      name: d.name,
      description: d.significance,
      image: `https://gotrektravels.com${d.image}`,
      url: `https://gotrektravels.com/char-dham/${d.slug}`,
      address: {
        "@type": "PostalAddress",
        addressRegion: "Uttarakhand",
        addressLocality: d.district,
        addressCountry: "IN",
      },
    },
  })),
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.a,
    },
  })),
};

export default function CharDhamPage() {
  return (
    <main className="bg-[#FBF9F4] text-[#161f16]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero slider */}
      <header className="bg-[#0a120a] text-[#FBF9F4]">
        <HeroSlider dhams={dhams} />
      </header>

      <div className="mx-auto max-w-4xl px-4 py-12">
        {/* Overview */}
        <section className="mb-14">
          <h2 className="mb-3 text-2xl font-bold text-[#0a120a]">Overview</h2>
          <div className="h-1 w-12 rounded-full bg-[#D4A94A] mb-4" />
          <p className="text-[#3c463c] leading-relaxed">
            Char Dham literally means &quot;four abodes.&quot; Each shrine is
            dedicated to a different deity and sits at a different elevation
            in the Garhwal Himalayas, in Uttarakhand. Pilgrims typically
            travel the circuit by road, combining short treks or pony/palki
            rides for the two temples not directly connected by motorable
            roads — Yamunotri and Kedarnath. The portals of all four shrines
            are opened and closed on dates fixed annually by the respective
            temple committees, usually between late April/early May and
            October/November.
          </p>
        </section>

        {/* History & Origins */}
        <section className="mb-14">
          <h2 className="mb-1 text-2xl font-bold text-[#0a120a]">
            History &amp; Origins of the Char Dham Yatra
          </h2>
          <div className="h-1 w-12 rounded-full bg-[#D4A94A] mb-4" />
          <p className="text-[#3c463c] leading-relaxed">
            The term &quot;Char Dham&quot; in its Himalayan sense (distinct
            from the all-India Char Dham of Puri, Rameswaram, Dwarka, and
            Badrinath) refers specifically to this four-shrine circuit within
            Uttarakhand, also called the Chota Char Dham to distinguish it
            from the pan-India pilgrimage. Devotion to these sites long
            predates organized tourism — local communities in Uttarkashi,
            Rudraprayag, and Chamoli districts have maintained ritual
            worship at these shrines for centuries, with several of the
            current temple structures traced to renovations by Garhwal
            kings, Gorkha commanders, and the royal family of Jaipur between
            the 18th and 19th centuries.
          </p>
          <p className="mt-4 text-[#3c463c] leading-relaxed">
            Adi Shankaracharya, the 8th-9th century philosopher credited with
            reviving several major pilgrimage sites across India, is closely
            associated with both Kedarnath and Badrinath — tradition holds
            he rediscovered the Badrinath idol and later attained samadhi at
            Kedarnath. Today the Char Dham Yatra draws lakhs of pilgrims each
            season, with the Uttarakhand government formalizing online
            registration and health screening in recent years to manage
            crowd volumes and improve safety along the routes.
          </p>
        </section>

        {/* The four dhams */}
        <section className="mb-14">
          <h2 className="mb-1 text-2xl font-bold text-[#0a120a]">
            The Four Dhams
          </h2>
          <div className="h-1 w-12 rounded-full bg-[#D4A94A] mb-6" />
          <div className="space-y-8">
            {dhams.map((d) => (
              <article
                key={d.name}
                className="group overflow-hidden rounded-2xl border border-[#e4ddc9] bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:border-[#D4A94A]/60"
              >
                <div className="relative h-56 w-full overflow-hidden sm:h-64">
                  <Image
                    src={d.image}
                    alt={d.imageAlt}
                    fill
                    sizes="(min-width: 768px) 700px, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a120a]/70 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-4 rounded-full bg-[#D4A94A] px-3 py-1 text-xs font-semibold text-[#0a120a]">
                    {d.order}
                  </span>
                </div>

                <div className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xl font-bold text-[#0a120a]">
                    {d.name}
                  </h3>
                </div>
                <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2 text-sm sm:grid-cols-3">
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wide text-[#D4A94A]">
                      Deity
                    </dt>
                    <dd className="text-[#3c463c]">{d.deity}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wide text-[#D4A94A]">
                      Elevation
                    </dt>
                    <dd className="text-[#3c463c]">{d.elevation}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wide text-[#D4A94A]">
                      District
                    </dt>
                    <dd className="text-[#3c463c]">{d.district}</dd>
                  </div>
                </dl>

                <p className="mt-4 text-[#3c463c] leading-relaxed">
                  {d.significance}
                </p>

                <p className="mt-3 text-[#3c463c]">
                  <span className="font-semibold text-[#0a120a]">
                    How to reach:{" "}
                  </span>
                  {d.access}
                </p>

                <div className="mt-4">
                  <p className="font-semibold text-[#0a120a]">Highlights</p>
                  <ul className="mt-1 list-disc pl-5 text-[#3c463c] space-y-0.5">
                    {d.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <p className="mb-3 font-semibold text-[#0a120a]">
                    More About {d.name}
                  </p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border border-[#e4ddc9] bg-[#FBF9F4] p-3 transition-colors duration-200 hover:bg-[#F5EFDD]">
                      <p className="text-xs font-medium uppercase tracking-wide text-[#8a7a4a]">
                        Trek Distance
                      </p>
                      <p className="mt-1 text-sm text-[#3c463c]">
                        {d.facts.trekDistance}
                      </p>
                    </div>
                    <div className="rounded-lg border border-[#e4ddc9] bg-[#FBF9F4] p-3 transition-colors duration-200 hover:bg-[#F5EFDD]">
                      <p className="text-xs font-medium uppercase tracking-wide text-[#8a7a4a]">
                        Trek Difficulty
                      </p>
                      <p className="mt-1 text-sm text-[#3c463c]">
                        {d.facts.trekDifficulty}
                      </p>
                    </div>
                    <div className="rounded-lg border border-[#e4ddc9] bg-[#FBF9F4] p-3 transition-colors duration-200 hover:bg-[#F5EFDD]">
                      <p className="text-xs font-medium uppercase tracking-wide text-[#8a7a4a]">
                        Nearest Railway
                      </p>
                      <p className="mt-1 text-sm text-[#3c463c]">
                        {d.facts.nearestRailway}
                      </p>
                    </div>
                    <div className="rounded-lg border border-[#e4ddc9] bg-[#FBF9F4] p-3 transition-colors duration-200 hover:bg-[#F5EFDD]">
                      <p className="text-xs font-medium uppercase tracking-wide text-[#8a7a4a]">
                        Nearest Airport
                      </p>
                      <p className="mt-1 text-sm text-[#3c463c]">
                        {d.facts.nearestAirport}
                      </p>
                    </div>
                    <div className="rounded-lg border border-[#e4ddc9] bg-[#FBF9F4] p-3 transition-colors duration-200 hover:bg-[#F5EFDD]">
                      <p className="text-xs font-medium uppercase tracking-wide text-[#8a7a4a]">
                        Portal Open/Close
                      </p>
                      <p className="mt-1 text-sm text-[#3c463c]">
                        {d.facts.openingClosing}
                      </p>
                    </div>
                    <div className="rounded-lg border border-[#e4ddc9] bg-[#FBF9F4] p-3 transition-colors duration-200 hover:bg-[#F5EFDD]">
                      <p className="text-xs font-medium uppercase tracking-wide text-[#8a7a4a]">
                        Ideal Duration
                      </p>
                      <p className="mt-1 text-sm text-[#3c463c]">
                        {d.facts.idealDuration}
                      </p>
                    </div>
                    <div className="rounded-lg border border-[#e4ddc9] bg-[#FBF9F4] p-3 transition-colors duration-200 hover:bg-[#F5EFDD] sm:col-span-2">
                      <p className="text-xs font-medium uppercase tracking-wide text-[#8a7a4a]">
                        Temple Architecture
                      </p>
                      <p className="mt-1 text-sm text-[#3c463c]">
                        {d.facts.templeArchitecture}
                      </p>
                    </div>
                    <div className="rounded-lg border border-[#e4ddc9] bg-[#FBF9F4] p-3 transition-colors duration-200 hover:bg-[#F5EFDD] sm:col-span-2">
                      <p className="text-xs font-medium uppercase tracking-wide text-[#8a7a4a]">
                        Legend
                      </p>
                      <p className="mt-1 text-sm text-[#3c463c]">
                        {d.facts.legend}
                      </p>
                    </div>
                  </div>

                  <Link
                    href={`/char-dham/${d.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#0a120a] px-5 py-2.5 text-sm font-semibold text-[#FBF9F4] transition-colors duration-200 hover:bg-[#1a2a1a] group-hover:bg-[#D4A94A] group-hover:text-[#0a120a]"
                  >
                    Know More about {d.name}
                    <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                      →
                    </span>
                  </Link>
                </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Itinerary */}
        <section className="mb-14">
          <h2 className="mb-1 text-2xl font-bold text-[#0a120a]">
            Sample 9-Day Itinerary
          </h2>
          <div className="h-1 w-12 rounded-full bg-[#D4A94A] mb-6" />
          <ol className="space-y-4">
            {itinerary.map((day) => (
              <li
                key={day.day}
                className="rounded-lg border-l-4 border-[#D4A94A] bg-white px-4 py-3 shadow-sm transition-shadow duration-200 hover:shadow-md"
              >
                <p className="text-sm font-semibold text-[#D4A94A]">
                  {day.day}
                </p>
                <p className="font-semibold text-[#0a120a]">{day.title}</p>
                <p className="text-[#3c463c]">{day.detail}</p>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-[#6b6b5f]">
            Itinerary can be shortened by using helicopter services for
            Kedarnath, or extended with additional acclimatization/rest days,
            especially for elderly travelers or large groups.
          </p>
        </section>

        {/* Best time to visit */}
        <section className="mb-14">
          <h2 className="mb-1 text-2xl font-bold text-[#0a120a]">
            Best Time to Visit
          </h2>
          <div className="h-1 w-12 rounded-full bg-[#D4A94A] mb-6" />
          <div className="overflow-hidden rounded-xl border border-[#e4ddc9] bg-white">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="bg-[#0a120a] text-[#FBF9F4]">
                  <th className="py-3 px-4 font-semibold">Period</th>
                  <th className="py-3 px-4 font-semibold">Notes</th>
                </tr>
              </thead>
              <tbody>
                {bestTime.map((row, i) => (
                  <tr
                    key={row.period}
                    className={`transition-colors duration-150 hover:bg-[#F5EFDD] ${
                      i % 2 === 0 ? "bg-white" : "bg-[#FBF9F4]"
                    }`}
                  >
                    <td className="py-3 px-4 align-top font-semibold text-[#0a120a] whitespace-nowrap">
                      {row.period}
                    </td>
                    <td className="py-3 px-4 text-[#3c463c]">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Distances between dhams */}
        <section className="mb-14">
          <h2 className="mb-1 text-2xl font-bold text-[#0a120a]">
            Distances Between Stops
          </h2>
          <div className="h-1 w-12 rounded-full bg-[#D4A94A] mb-6" />
          <div className="overflow-hidden rounded-xl border border-[#e4ddc9] bg-white">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="bg-[#0a120a] text-[#FBF9F4]">
                  <th className="py-3 px-4 font-semibold">From</th>
                  <th className="py-3 px-4 font-semibold">To</th>
                  <th className="py-3 px-4 font-semibold">Distance</th>
                  <th className="py-3 px-4 font-semibold">Drive Time</th>
                </tr>
              </thead>
              <tbody>
                {distances.map((row, i) => (
                  <tr
                    key={`${row.from}-${row.to}`}
                    className={`transition-colors duration-150 hover:bg-[#F5EFDD] ${
                      i % 2 === 0 ? "bg-white" : "bg-[#FBF9F4]"
                    }`}
                  >
                    <td className="py-3 px-4 align-top text-[#3c463c]">
                      {row.from}
                    </td>
                    <td className="py-3 px-4 align-top text-[#3c463c]">
                      {row.to}
                    </td>
                    <td className="py-3 px-4 align-top whitespace-nowrap font-semibold text-[#0a120a]">
                      {row.distance}
                    </td>
                    <td className="py-3 px-4 align-top whitespace-nowrap text-[#3c463c]">
                      {row.time}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-[#6b6b5f]">
            Drive times are approximate and can vary significantly with
            weather, road repair work (common after the monsoon), and traffic
            during peak season.
          </p>
        </section>

        {/* Packing list */}
        <section className="mb-14">
          <h2 className="mb-1 text-2xl font-bold text-[#0a120a]">
            What to Pack
          </h2>
          <div className="h-1 w-12 rounded-full bg-[#D4A94A] mb-6" />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {packingList.map((item) => (
              <div
                key={item}
                className="rounded-lg border border-[#e4ddc9] bg-white p-3 text-sm text-[#3c463c] shadow-sm transition-shadow duration-200 hover:shadow-md"
              >
                {item}
              </div>
            ))}
          </div>
        </section>

        {/* Health & altitude tips */}
        <section className="mb-14">
          <h2 className="mb-1 text-2xl font-bold text-[#0a120a]">
            Health &amp; Altitude Tips
          </h2>
          <div className="h-1 w-12 rounded-full bg-[#D4A94A] mb-6" />
          <ul className="space-y-3">
            {healthTips.map((tip) => (
              <li
                key={tip}
                className="rounded-lg border-l-4 border-[#D4A94A] bg-white px-4 py-3 text-[#3c463c] shadow-sm"
              >
                {tip}
              </li>
            ))}
          </ul>
        </section>

        {/* Registration / permits */}
        <section className="mb-14">
          <h2 className="mb-1 text-2xl font-bold text-[#0a120a]">
            Registration &amp; Permits
          </h2>
          <div className="h-1 w-12 rounded-full bg-[#D4A94A] mb-4" />
          <p className="text-[#3c463c] leading-relaxed">
            Every pilgrim must complete online Char Dham registration through
            the Uttarakhand Tourism Department before starting the yatra.
            This can be done via the official Uttarakhand Tourism website or
            the Tourist Care Uttarakhand mobile app. Carry a printed or
            digital copy of the registration confirmation along with a valid
            photo ID, as these are checked at multiple points along the
            route. GoTrek Travels handles registration on behalf of pilgrims
            as part of all Char Dham packages.
          </p>
        </section>

        {/* FAQ */}
        <section className="mb-14">
          <h2 className="mb-1 text-2xl font-bold text-[#0a120a]">
            Frequently Asked Questions
          </h2>
          <div className="h-1 w-12 rounded-full bg-[#D4A94A] mb-6" />
          <div className="space-y-4">
            {faqs.map((f) => (
              <div
                key={f.q}
                className="rounded-lg border border-[#e4ddc9] bg-white p-4 shadow-sm"
              >
                <p className="font-semibold text-[#0a120a]">{f.q}</p>
                <p className="mt-1 text-[#3c463c]">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact / CTA */}
        <section className="rounded-2xl bg-[#0a120a] p-8 text-[#FBF9F4]">
          <h2 className="mb-2 text-xl font-bold">
            Plan Your Char Dham Yatra with GoTrek Travels
          </h2>
          <p className="text-[#c9d4c9]">
            GoTrek Travels is a KMVN-approved operator based in Pithoragarh,
            Uttarakhand, offering guided Char Dham packages with transport,
            stay, and registration handled end to end.
          </p>
          <div className="mt-5 flex flex-wrap gap-3 text-sm">
            <a
              href="tel:+917248285767"
              className="rounded-full bg-[#D4A94A] px-5 py-2.5 font-semibold text-[#0a120a] transition-colors duration-200 hover:bg-[#e6bf63]"
            >
              Call: +91 72482 85767
            </a>
            <a
              href="mailto:mail@gotrektravels.com"
              className="rounded-full border border-[#c9d4c9]/40 px-5 py-2.5 font-semibold transition-colors duration-200 hover:bg-white/10"
            >
              Email: mail@gotrektravels.com
            </a>
            <Link
              href="/contact"
              className="rounded-full border border-[#c9d4c9]/40 px-5 py-2.5 font-semibold transition-colors duration-200 hover:bg-white/10"
            >
              Contact Page
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}