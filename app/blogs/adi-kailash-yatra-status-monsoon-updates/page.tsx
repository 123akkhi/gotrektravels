import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

// ---------------------------------------------------------------------------
// Adi Kailash Yatra 2026 — Monsoon Status Page
// Balanced version: brings back the styled hero + marquee + detail cards,
// but keeps everything else (timeline, FAQ) as plain content for fast load.
// No client JS, no animation libraries — marquee is a single CSS keyframe,
// hero uses next/image with priority so there's no layout shift or lag.
// ⚠️ Verify status/date/number against SDM Dharchula or KMVN before publishing.
// ---------------------------------------------------------------------------

const SITE_URL = "https://gotrektravels.com";
const PAGE_PATH = "../char-dham-yatra-route-registration-advisory";
const OG_IMAGE = "/gallery/adi-kailash2.webp";

export const metadata: Metadata = {
  title: "Adi Kailash Yatra 2026 Status: Monsoon Suspension & Reopening Update",
  description:
    "Adi Kailash & Om Parvat Yatra 2026 live status: ILP suspended for monsoon by SDM Dharchula, 52,441+ pilgrims completed so far, expected reopening in mid-September. Updated by GoTrek Travels, Pithoragarh.",
  keywords: [
    "Adi Kailash Yatra 2026",
    "Om Parvat Yatra status",
    "Adi Kailash monsoon suspension",
    "Dharchula ILP status",
    "Adi Kailash reopening date",
    "Chhota Kailash Yatra 2026",
  ],
  alternates: { canonical: `${SITE_URL}${PAGE_PATH}` },
  openGraph: {
    title: "Adi Kailash Yatra 2026 — Latest Monsoon Status",
    description:
      "Live update: ILP issuance suspended by SDM Dharchula. Expected reopening mid-September 2026.",
    url: `${SITE_URL}${PAGE_PATH}`,
    siteName: "GoTrek Travels",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Adi Kailash peak, Uttarakhand" }],
    locale: "en_IN",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Adi Kailash Yatra 2026 — Latest Monsoon Status",
    description: "ILP suspended by SDM Dharchula. Expected reopening mid-September 2026.",
    images: [OG_IMAGE],
  },
};

const STATUS = {
  tag: "Monsoon Update",
  updated: "Last checked: July 2026",
  headline: "Adi Kailash Yatra 2026",
  sub: "Live Status: ILP Issuance Suspended",
  ticker:
    "🚩 Inner Line Permits for Adi Kailash & Om Parvat currently on hold — SDM Dharchula to announce reopening post-monsoon  •  Expected resumption: mid-September 2026  •  Call GoTrek Travels for real-time updates: +91 72482 85767  •  ",
  detail1: {
    label: "Current Status",
    value: "ILP issuance paused",
    note: "Suspended by the SDM office, Dharchula, until further orders — a routine monsoon-season precaution due to landslide risk on the Dharchula–Gunji–Jolingkong stretch.",
  },
  detail2: {
    label: "Season So Far",
    value: "52,441+ pilgrims",
    note: "Completed the yatra in the first two months since the season opened on May 1, 2026.",
  },
};

const TIMELINE = [
  { phase: "May – Late June", state: "Open", note: "Season opens once BRO clears snow from Gunji–Jolingkong. Peak clarity, fresh routes." },
  { phase: "July – August", state: "Suspended (current)", note: "ILP issuance paused for monsoon. Landslide-prone stretch closed as a safety precaution." },
  { phase: "Mid-September – October", state: "Reopens", note: "Post-monsoon clarity returns; SDM Dharchula issues fresh ILPs once roads are cleared." },
  { phase: "November – April", state: "Closed", note: "Heavy snowfall shuts the route until the following season." },
];

const FAQS = [
  {
    q: "Why is the Adi Kailash Yatra suspended right now?",
    a: "The SDM office in Dharchula has paused fresh Inner Line Permit (ILP) issuance during the monsoon months as a safety measure — the Dharchula–Gunji–Jolingkong stretch is prone to landslides and road blockages in heavy rain.",
  },
  {
    q: "When will the Adi Kailash Yatra 2026 reopen?",
    a: "Based on past seasons, the yatra typically resumes in mid-September once monsoon rains ease and BRO clears the roads. An official date will come from the SDM Dharchula office — check with GoTrek Travels for the latest confirmed update.",
  },
  {
    q: "Can I still register or book for later in the season?",
    a: "Yes. You can pre-register and book your slot now for September–October departures; GoTrek Travels handles ILP paperwork once permits reopen, so your yatra is ready to go the moment the route clears.",
  },
  {
    q: "Is Om Parvat also affected by this suspension?",
    a: "Yes — Om Parvat is on the same permit and route as Adi Kailash, so the current ILP suspension applies to both.",
  },
];
const WHATSAPP_NUMBER = "917248285767"; // +91 72482 85767, no leading + or spaces for wa.me links

const PACKAGE = {
  title: "Adi Kailash Yatra 2026",
  meta: "Delhi/Kathgodam departure · Full itinerary, permits & stays",
  src: "/gallery/adi-kailash3.webp",
  href: "/expeditions/adi-kailash/", // ⚠️ point this at your real AdiKailashPage.tsx route
  whatsappText: "Hi, I'd like to know more about the Adi Kailash Yatra 2026 package.",
};



const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function AdiKailashStatusPage() {
  return (
    <main className="min-h-screen bg-[#0a120a] text-[#f4ead9]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />

      {/* Hero — single image, priority-loaded, no layout shift */}
      <section className="relative h-[48vh] min-h-[320px] w-full">
        <Image
          src="/gallery/adi-kailash2.webp"
          alt="Adi Kailash peak (Chhota Kailash), Pithoragarh, Uttarakhand — view from Jolingkong"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a120a] via-[#0a120a]/50 to-transparent" />
        <div className="relative z-10 flex h-full flex-col justify-end px-6 pb-8 md:px-14 md:pb-10">
          <span className="mb-2 inline-block w-fit rounded-full border border-[#d4af6a]/40 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-[#d4af6a]">
            {STATUS.tag} · {STATUS.updated}
          </span>
          <h1 className="text-4xl font-bold leading-tight tracking-wide md:text-6xl">
            {STATUS.headline}
          </h1>
          <p className="mt-1 text-lg text-[#d4af6a] md:text-xl">{STATUS.sub}</p>
        </div>
      </section>

      {/* Sliding status ticker — one CSS keyframe, GPU-only transform, no JS */}
      <div className="overflow-hidden border-y border-[#d4af6a]/25 bg-[#10190f] py-2">
        <div className="flex w-max whitespace-nowrap">
          <div className="marquee-track flex shrink-0 items-center text-sm tracking-wide text-[#f4ead9]/90">
            <span className="px-4">{STATUS.ticker}</span>
            <span className="px-4" aria-hidden="true">
              {STATUS.ticker}
            </span>
          </div>
        </div>
      </div>

      {/* Two detail cards */}
      <section className="grid grid-cols-1 gap-4 px-6 py-8 md:grid-cols-2 md:gap-6 md:px-14 md:py-12">
        {[STATUS.detail1, STATUS.detail2].map((d) => (
          <div key={d.label} className="rounded-xl border border-[#d4af6a]/20 bg-[#0f1a0e] p-5 md:p-6">
            <p className="text-xs uppercase tracking-[0.18em] text-[#d4af6a]/80">{d.label}</p>
            <p className="mt-1 text-2xl text-[#f4ead9]">{d.value}</p>
            <p className="mt-2 text-sm leading-relaxed text-[#f4ead9]/75">{d.note}</p>
          </div>
        ))}
      </section>

      {/* Everything below stays plain text — content-heavy, no extra markup weight */}
      <section className="px-6 pb-10 md:px-14">
        <div className="max-w-3xl">
          <h2 className="text-2xl font-semibold text-[#d4af6a]">What&apos;s Happening on the Route</h2>
          <p className="mt-3 leading-relaxed text-[#f4ead9]/85">
            The Adi Kailash and Om Parvat Yatra 2026 opened on May 1 from Dharchula,
            Pithoragarh, and drew over 52,000 pilgrims in its first two months. With
            monsoon rains now active across the Kumaon Himalayas, the SDM office has
            paused fresh Inner Line Permit issuance as a precaution — the high-altitude
            stretch between Dharchula, Gunji, and Jolingkong is prone to landslides and
            road blockages during July–August.
          </p>
          <p className="mt-3 leading-relaxed text-[#f4ead9]/85">
            This is a routine seasonal pause, not a cancellation. In past years the
            route has reopened by mid-September once rains ease and road-clearing work
            finishes, running through to late October. GoTrek Travels tracks the SDM
            Dharchula and KMVN notices daily and updates this page as soon as new
            permits are announced.
          </p>
        </div>
      </section>

      <section className="px-6 pb-10 md:px-14">
        <h2 className="text-2xl font-semibold">2026 Season Timeline</h2>
        <ul className="mt-3 max-w-3xl space-y-3">
          {TIMELINE.map((t) => (
            <li key={t.phase}>
              <span className="font-medium text-[#f4ead9]">{t.phase} — {t.state}.</span>{" "}
              <span className="text-[#f4ead9]/70">{t.note}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="px-6 pb-10 md:px-14">
        <h2 className="text-2xl font-semibold">Frequently Asked Questions</h2>
        <div className="mt-3 max-w-3xl space-y-4">
          {FAQS.map((f) => (
            <div key={f.q}>
              <p className="font-medium text-[#f4ead9]">{f.q}</p>
              <p className="text-[#f4ead9]/70">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 pb-12 md:px-14">
        <p className="max-w-3xl border-t border-[#d4af6a]/20 pt-6 text-[#f4ead9]/85">
          Planning for September–October? Pre-register now and GoTrek Travels will
          handle ILP paperwork the moment permits reopen. Call{" "}
          <a href="tel:+917248285767" className="text-[#d4af6a] underline">
            +91 72482 85767
          </a>
          .
        </p>
      </section>

      <section className="px-6 pb-12 md:px-14">
              <h2 className="text-2xl font-semibold">Adi Kailash Yatra 2026 Package</h2>
              <div className="mt-4 max-w-sm">
                <div className="overflow-hidden rounded-xl border border-[#d4af6a]/20 bg-[#0f1a0e]">
                  <Link href={PACKAGE.href} className="block">
                    <div className="relative aspect-[4/3]">
                      <Image
                        src={PACKAGE.src}
                        alt={PACKAGE.title}
                        fill
                        loading="lazy"
                        sizes="(max-width: 640px) 100vw, 384px"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <p className="font-medium text-[#f4ead9]">{PACKAGE.title}</p>
                      <p className="mt-1 text-sm text-[#f4ead9]/70">{PACKAGE.meta}</p>
                    </div>
                  </Link>
      
                  <div className="flex gap-2 p-4 pt-0">
                    <Link
                      href={PACKAGE.href}
                      className="flex-1 rounded-full border border-[#d4af6a]/50 py-2 text-center text-sm font-medium text-[#d4af6a]"
                    >
                      View Package
                    </Link>
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(PACKAGE.whatsappText)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] py-2 text-sm font-medium text-[#0a120a]"
                    >
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.29-1.39a9.9 9.9 0 0 0 4.75 1.21h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.85 9.85 0 0 0 12.04 2Zm5.8 14.14c-.24.68-1.4 1.3-1.93 1.38-.5.08-1.12.11-1.8-.11-.42-.13-.95-.31-1.64-.6-2.88-1.24-4.76-4.15-4.9-4.34-.14-.19-1.17-1.56-1.17-2.97 0-1.42.74-2.11 1-2.4.26-.29.57-.36.76-.36.19 0 .38 0 .55.01.18.01.41-.07.64.49.24.58.81 2 .88 2.14.07.14.12.31.02.5-.09.19-.14.31-.28.48-.14.17-.29.37-.42.5-.14.14-.28.29-.12.57.16.29.71 1.17 1.52 1.9 1.05.94 1.93 1.23 2.21 1.37.28.14.45.12.61-.07.17-.19.7-.82.89-1.1.19-.29.38-.24.63-.14.26.09 1.65.78 1.93.92.28.14.47.21.53.33.07.12.07.68-.17 1.36Z" />
                      </svg>
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </section>

      <style>{`
        @keyframes marquee-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-track {
          animation: marquee-scroll 42s linear infinite;
          will-change: transform;
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee-track { animation: none; }
        }
      `}</style>
    </main>
  );
}