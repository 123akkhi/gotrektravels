"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent, ReactNode } from "react";
import { Playfair_Display, Inter } from "next/font/google";

// ---------------------------------------------------------------------------
// Fonts — placeholders chosen to match the reference design (serif display
// headings + clean sans body). TODO(dev): swap for the site's real fonts.
// next/font works fine inside a client component, but note: this file can't
// export `metadata` because it's a client component (needed for the FAQ
// accordion + form state). Add a small server-only layout.tsx next to this
// file if you need page <title>/description for SEO.
// ---------------------------------------------------------------------------
const heading = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

// ---------------------------------------------------------------------------
// TODO(dev): replace with the real Gotrek Travels WhatsApp Business number,
// digits only, country code first (no + or spaces).
// ---------------------------------------------------------------------------
const GOTREK_WHATSAPP_NUMBER = "919999999999";
const DEFAULT_PARTNER_MESSAGE =
  "Hi Gotrek Travels, I'd like to explore a B2B partnership.";

function buildWhatsAppLink(message: string, number: string = GOTREK_WHATSAPP_NUMBER) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

type PartnerFormData = {
  companyName: string;
  contactPerson: string;
  whatsappNumber: string;
  city: string;
  businessType: string;
  monthlyVolume: string;
};

function buildPartnerEnquiryMessage(data: PartnerFormData) {
  return [
    "Hi Gotrek Travels, I'd like to explore a B2B partnership.",
    "",
    `Company / Agency: ${data.companyName || "-"}`,
    `Contact Person: ${data.contactPerson || "-"}`,
    `WhatsApp Number: ${data.whatsappNumber || "-"}`,
    `City: ${data.city || "-"}`,
    `Business Type: ${data.businessType || "-"}`,
    `Expected Monthly Volume: ${data.monthlyVolume || "-"}`,
  ].join("\n");
}

// ---------------------------------------------------------------------------
// Static content
// ---------------------------------------------------------------------------
const PARTNER_TYPES = [
  {
    title: "Travel Agents & Tour Operators",
    description:
      "Pan-India agents sending FIT or group clients for Adi Kailash, Om Parvat & Kumaon circuits.",
    tag: "COMMISSION PER BOOKING",
  },
  {
    title: "Corporate Travel Desks",
    description:
      "Offsites, incentive trips and leadership yatras for teams, with custom group itineraries.",
    tag: "BULK GROUP RATES",
  },
  {
    title: "Hotels & Homestays",
    description:
      "Kumaon–Garhwal properties looking for steady referral flow through our yatra season.",
    tag: "REFERRAL TIE-UP",
  },
  {
    title: "Creators & Influencers",
    description:
      "Content partners covering the yatra in exchange for hosted trips or commission-based collabs.",
    tag: "BARTER / COMMISSION",
  },
];

const BENEFITS = [
  {
    number: "01",
    title: "Real commission slabs",
    description:
      "Clear, upfront commission per confirmed booking — no ambiguity, paid on schedule.",
  },
  {
    number: "02",
    title: "Priority allocation",
    description:
      "Guaranteed seats in peak-season departures for your clients, even in high-demand batches.",
  },
  {
    number: "03",
    title: "Co-branded itineraries",
    description:
      "Your agency's name alongside ours on client-facing itinerary PDFs and quotations.",
  },
  {
    number: "04",
    title: "One point of contact",
    description:
      "A dedicated relationship manager for bookings, changes and on-ground support — no call centre runaround.",
  },
];

const TIERS = [
  {
    volume: "1–5 travellers",
    commission: "8%",
    advance: "Advance ₹3,000/person, balance before arrival",
    perk: "Standard rate card, WhatsApp support",
  },
  {
    volume: "6–15 travellers",
    commission: "10%",
    advance: "Advance ₹3,000/person, balance before arrival",
    perk: "Priority seat allocation, co-branded itinerary",
  },
  {
    volume: "16–30 travellers",
    commission: "12%",
    advance: "Flexible advance, negotiable on confirmation",
    perk: "Dedicated relationship manager, custom quote",
  },
  {
    volume: "30+ travellers",
    commission: "Custom",
    advance: "Discussed per season & route",
    perk: "Fully negotiated group contract",
  },
];

const PRICING_NOTES = [
  "Elite & Comfort category packages both eligible — rate varies by category chosen.",
  "Off-season and repeat-partner rates are typically better than peak-season first bookings.",
  "Corporate and hotel tie-ups are quoted separately from per-booking commission slabs.",
];

const STEPS = [
  {
    number: "01",
    title: "Reach out",
    description:
      "Message us on WhatsApp or fill the form with your business type and expected volume.",
  },
  {
    number: "02",
    title: "Get your rate sheet",
    description:
      "We share category-wise pricing (Elite / Comfort) and your commission slab based on volume.",
  },
  {
    number: "03",
    title: "Send your first client",
    description:
      "Share client details, we handle itinerary, ILP, permits and ground logistics from there.",
  },
  {
    number: "04",
    title: "Get paid on schedule",
    description:
      "Commission released per agreed terms once the booking is confirmed and travelled.",
  },
];

// NOTE(dev/content): Only the first FAQ answer was visible in the design reference
// screenshots. The rest are drafted placeholders — confirm before shipping.
const FAQS = [
  {
    question: "Is there a minimum group size to start?",
    answer:
      "No. We work with single travellers upwards — your commission slab simply improves as your monthly volume grows.",
  },
  {
    question: "Can rates be customized for a specific route or date?",
    answer:
      "[Placeholder — confirm with Gotrek] Yes, rates can flex for specific routes or departure dates, particularly for off-season batches or repeat partners. Share the specifics on WhatsApp for a tailored quote.",
  },
  {
    question: "Do you offer co-branded itineraries for agencies?",
    answer:
      "[Placeholder — confirm with Gotrek] Yes — your agency's name can appear alongside ours on client-facing itinerary PDFs and quotations once you're set up as a partner.",
  },
  {
    question: "How and when is commission paid?",
    answer:
      "[Placeholder — confirm with Gotrek] Commission is released per your agreed terms once the booking is confirmed and the client has travelled. Exact schedule and mode are shared on your rate sheet.",
  },
  {
    question: "What documents do clients need to travel?",
    answer:
      "[Placeholder — confirm with Gotrek] Clients typically need a valid photo ID for the Inner Line Permit (ILP) and a basic medical fitness check-up; we assist with both once a booking is confirmed.",
  },
];

const TRUST_BADGES = [
  {
    title: "UTDB Approved",
    description: "Licensed Himalayan pilgrimage & adventure operator",
  },
  {
    title: "Pithoragarh Based",
    description: "On-ground team at the trailhead, not a city desk",
  },
  {
    title: "4×4 Ground Support",
    description: "ILP assistance, medical check-up help, local logistics",
  },
  {
    title: "Since 2026",
    description: "GST & UDYAM registered Himalayan travel company",
  },
];

const BUSINESS_TYPES = [
  "Travel Agent",
  "Tour Operator",
  "Corporate Travel Desk",
  "Hotel / Homestay",
  "Creator / Influencer",
  "Other",
];

const MONTHLY_VOLUMES = [
  "1–5 travellers",
  "6–15 travellers",
  "16–30 travellers",
  "30+ travellers",
];

const initialFormState: PartnerFormData = {
  companyName: "",
  contactPerson: "",
  whatsappNumber: "",
  city: "",
  businessType: "",
  monthlyVolume: "",
};

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export default function PartnerWithUsPage() {
  return (
    <div className={`${heading.variable} ${bodyFont.variable}`}>
      {/* Inline global styles — colors, fonts, and the .input class used by
          the form. TODO(dev): if the real site already has a globals.css
          with @tailwind directives, move this block there instead of
          shipping a <style> tag in production. */}
      <style jsx global>{`
        :root {
          --color-navy: #1a2b4c;
          --color-saffron: #e07a1f;
          --color-teal: #0e6e6e;
          --color-gold: #c9a227;
          --color-cream: #f5efe6;
        }
        .bg-navy { background-color: var(--color-navy); }
        .bg-saffron { background-color: var(--color-saffron); }
        .bg-teal { background-color: var(--color-teal); }
        .bg-gold { background-color: var(--color-gold); }
        .bg-cream { background-color: var(--color-cream); }
        .text-navy { color: var(--color-navy); }
        .text-saffron { color: var(--color-saffron); }
        .text-teal { color: var(--color-teal); }
        .text-gold { color: var(--color-gold); }
        .text-cream { color: var(--color-cream); }
        .text-cream\/60 { color: rgb(245 239 230 / 0.6); }
        .text-cream\/70 { color: rgb(245 239 230 / 0.7); }
        .text-cream\/80 { color: rgb(245 239 230 / 0.8); }
        .border-navy { border-color: var(--color-navy); }
        .border-saffron { border-color: var(--color-saffron); }
        .border-teal { border-color: var(--color-teal); }
        .border-gold { border-color: var(--color-gold); }
        .border-cream\/15 { border-color: rgb(245 239 230 / 0.15); }
        .border-cream\/40 { border-color: rgb(245 239 230 / 0.4); }
        .border-teal\/40 { border-color: rgb(14 110 110 / 0.4); }
        .divide-cream\/15 > :not([hidden]) ~ :not([hidden]) {
          border-color: rgb(245 239 230 / 0.15);
        }
        .divide-teal\/20 > :not([hidden]) ~ :not([hidden]) {
          border-color: rgb(14 110 110 / 0.2);
        }
        .hover\:bg-cream\/10:hover { background-color: rgb(245 239 230 / 0.1); }
        .font-serif { font-family: var(--font-heading), Georgia, serif; }
        body {
          font-family: var(--font-body), system-ui, sans-serif;
          background-color: var(--color-cream);
        }
        .input {
          width: 100%;
          border: 1px solid #d6d3d1;
          background-color: #f5efe6;
          padding: 0.75rem 1rem;
          color: var(--color-navy);
        }
        .input::placeholder { color: #a8a29e; }
        .input:focus {
          outline: none;
          border-color: var(--color-teal);
          box-shadow: 0 0 0 1px var(--color-teal);
        }
      `}</style>

      {/* TODO(dev): replace this placeholder header with the site's real
          <SiteNav /> component so this page matches the rest of the site. */}
      <header className="border-b border-stone-200 bg-cream">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="/" className="font-serif text-lg text-navy">
            Gotrek Travels
          </a>
          <nav className="hidden gap-8 text-sm font-semibold text-navy md:flex">
            <a href="/packages">Packages</a>
            <a href="/blog">Journal</a>
            <a href="/partner-with-us">Partner With Us</a>
            <a href="/contact">Contact</a>
          </nav>
        </div>
      </header>

    <main>
      {/* ---------------- Hero ---------------- */}
      <section className="bg-navy text-cream">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <div className="mb-10 flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-saffron text-xl font-serif text-navy">
              G
            </div>
            <div>
              <p className="text-sm font-semibold tracking-wide text-cream">
                GOTREK TRAVELS
              </p>
              <p className="text-xs uppercase tracking-wider text-cream/60">
                UTDB Approved · Pithoragarh, Uttarakhand
              </p>
            </div>
          </div>

          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.15em] text-saffron">
            B2B Partnerships
          </p>

          <h1 className="max-w-3xl font-serif text-4xl leading-tight md:text-6xl">
            Bring your clients to the{" "}
            <span className="italic text-saffron">Himalayas</span>, we&apos;ll
            handle the trail.
          </h1>

          <p className="mt-6 max-w-2xl text-lg text-cream/80">
            Travel agents, corporate desks, hotels and creators — partner
            with Gotrek Travels for Adi Kailash, Om Parvat and Kumaon
            Himalayan journeys, backed by local ground handling and
            UTDB-approved operations.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href={buildWhatsAppLink(DEFAULT_PARTNER_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded bg-saffron px-6 py-4 font-semibold text-navy transition hover:brightness-95"
            >
              <span aria-hidden>📞</span> Partner With Us on WhatsApp
            </a>
            <a
              href="#partner-form"
              className="inline-flex items-center justify-center rounded border border-cream/40 px-6 py-4 font-semibold text-cream transition hover:bg-cream/10"
            >
              Fill the Partner Form
            </a>
          </div>

          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-2 text-xs text-cream/60">
            <p>
              <span className="font-semibold text-cream/80">UTDB</span>{" "}
              UTTR/PITHORAGARH/04-2026/450066
            </p>
            <p>
              <span className="font-semibold text-cream/80">GST</span>{" "}
              05CEQPB8319P1ZX
            </p>
            <p>
              <span className="font-semibold text-cream/80">UDYAM</span>{" "}
              Registered
            </p>
          </div>
        </div>
      </section>

      {/* ---------------- Who can partner ---------------- */}
      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.15em] text-stone-500">
            Who Can Partner
          </p>
          <h2 className="max-w-2xl font-serif text-3xl text-navy md:text-5xl">
            Four ways to join the trail
          </h2>
          <p className="mt-6 max-w-2xl text-lg text-stone-600">
            Wherever you sit in the travel chain — sending clients, hosting
            them, or telling their story — there&apos;s a partnership built
            for you.
          </p>

          <div className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-2">
            {PARTNER_TYPES.map((type) => (
              <div key={type.title}>
                <span
                  className="mb-4 inline-block h-4 w-4 rounded-full border-2 border-gold"
                  aria-hidden
                />
                <h3 className="font-serif text-2xl text-navy">
                  {type.title}
                </h3>
                <p className="mt-3 text-stone-600">{type.description}</p>
                <p className="mt-4 text-sm font-semibold tracking-wide text-teal">
                  {type.tag}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Why Gotrek ---------------- */}
      <section className="bg-navy text-cream">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.15em] text-gold">
            Why Gotrek
          </p>
          <h2 className="max-w-2xl font-serif text-3xl md:text-5xl">
            What partners get on the ground
          </h2>

          <div className="mt-14 grid gap-x-10 gap-y-10 md:grid-cols-2">
            {BENEFITS.map((benefit) => (
              <div key={benefit.number} className="border-t border-cream/15 pt-6">
                <p className="font-serif text-2xl text-saffron">
                  {benefit.number}
                </p>
                <h3 className="mt-3 text-xl font-semibold">{benefit.title}</h3>
                <p className="mt-3 text-cream/70">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Pricing ---------------- */}
      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.15em] text-stone-500">
            Pricing
          </p>
          <h2 className="max-w-2xl font-serif text-3xl text-navy md:text-5xl">
            Flexible B2B rates, not fixed slabs
          </h2>
          <p className="mt-6 max-w-2xl text-lg text-stone-600">
            Your rate depends on how much you send us, the season, and the
            route — not a one-size card. Higher volume and off-peak
            departures unlock better terms. Final rate sheet shared after
            your first call.
          </p>

          <div className="mt-12 overflow-hidden rounded border border-stone-200">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-navy text-cream">
                  <th className="px-6 py-4 text-sm font-semibold uppercase tracking-wide">
                    Monthly Volume
                  </th>
                  <th className="px-6 py-4 text-sm font-semibold uppercase tracking-wide">
                    Indicative Commission
                  </th>
                  <th className="hidden px-6 py-4 text-sm font-semibold uppercase tracking-wide md:table-cell">
                    Terms
                  </th>
                  <th className="hidden px-6 py-4 text-sm font-semibold uppercase tracking-wide md:table-cell">
                    What&apos;s included
                  </th>
                </tr>
              </thead>
              <tbody>
                {TIERS.map((tier, i) => (
                  <tr
                    key={tier.volume}
                    className={i !== TIERS.length - 1 ? "border-b border-stone-200" : ""}
                  >
                    <td className="px-6 py-5 align-top font-semibold text-navy">
                      {tier.volume}
                    </td>
                    <td className="px-6 py-5 align-top font-serif text-2xl text-saffron">
                      {tier.commission}
                    </td>
                    <td className="px-6 py-5 align-top text-stone-600 md:table-cell">
                      {tier.advance}
                    </td>
                    <td className="px-6 py-5 align-top text-stone-600 md:table-cell">
                      {tier.perk}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="mt-8 space-y-3">
            {PRICING_NOTES.map((note) => (
              <li key={note} className="flex gap-3 text-sm text-stone-600">
                <span className="mt-1 text-gold" aria-hidden>
                  —
                </span>
                {note}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------------- How it works ---------------- */}
      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.15em] text-stone-500">
            How It Works
          </p>
          <h2 className="max-w-2xl font-serif text-3xl text-navy md:text-5xl">
            From first message to first booking
          </h2>
          <p className="mt-6 max-w-2xl text-lg text-stone-600">
            No paperwork-heavy onboarding — most partners start sending
            clients within a week.
          </p>

          <ol className="mt-12 divide-y divide-teal/20 border-t border-teal/40">
            {STEPS.map((step) => (
              <li
                key={step.number}
                className="grid gap-2 py-8 md:grid-cols-[100px_1fr] md:gap-8"
              >
                <p className="font-serif text-3xl text-teal">{step.number}</p>
                <div>
                  <h3 className="text-xl font-semibold text-navy">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-stone-600">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------------- FAQ ---------------- */}
      <FaqSection />

      {/* ---------------- Trust badges ---------------- */}
      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <div className="grid gap-x-10 gap-y-8 border-t border-stone-200 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_BADGES.map((badge) => (
              <div key={badge.title}>
                <h3 className="font-serif text-xl text-navy">{badge.title}</h3>
                <p className="mt-2 text-sm text-stone-600">
                  {badge.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Get in touch + form ---------------- */}
      <section id="partner-form" className="bg-cream">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.15em] text-stone-500">
            Get In Touch
          </p>
          <h2 className="max-w-2xl font-serif text-3xl text-navy md:text-5xl">
            Two ways to start the conversation
          </h2>
          <p className="mt-6 max-w-2xl text-lg text-stone-600">
            Message us directly for a quick reply, or share your details
            below — we&apos;ll follow up on WhatsApp within 24 hours.
          </p>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-start">
            <div className="flex flex-col gap-6">
              <div className="border-l-4 border-teal bg-white p-8">
                <h3 className="font-semibold text-navy">
                  Prefer to just talk?
                </h3>
                <p className="mt-3 text-stone-600">
                  Tap below to open WhatsApp with a message already started.
                </p>
                <a
                  href={buildWhatsAppLink(DEFAULT_PARTNER_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center justify-center rounded bg-saffron px-6 py-4 font-semibold text-navy transition hover:brightness-95"
                >
                  Chat on WhatsApp
                </a>
              </div>

              <ul className="space-y-2 text-sm font-semibold text-teal">
                <li className="flex items-center gap-2">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-teal"
                    aria-hidden
                  />
                  We typically respond within 24 hours
                </li>
              </ul>
            </div>

            <PartnerForm />
          </div>
        </div>
      </section>
    </main>

      {/* TODO(dev): replace this placeholder footer with the site's real
          <SiteFooter /> component. */}
      <footer className="bg-navy text-cream">
        <div className="mx-auto max-w-6xl px-6 py-10 text-sm text-cream/60">
          <p>© {new Date().getFullYear()} Gotrek Travels, Pithoragarh, Uttarakhand.</p>
        </div>
      </footer>
    </div>
  );
}

// ---------------------------------------------------------------------------
// FAQ accordion (needs its own state, kept as a small local component)
// ---------------------------------------------------------------------------
function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-navy text-cream">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.15em] text-gold">
          Common Questions
        </p>
        <h2 className="font-serif text-3xl md:text-5xl">
          Before you reach out
        </h2>

        <div className="mt-12 divide-y divide-cream/15 border-t border-cream/15">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="text-lg font-semibold md:text-xl">
                    {faq.question}
                  </span>
                  <span className="shrink-0 text-2xl text-saffron" aria-hidden>
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <p className="max-w-2xl pb-6 text-cream/70">{faq.answer}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Partner enquiry form (needs its own state, kept as a small local component)
// ---------------------------------------------------------------------------
function PartnerForm() {
  const [formData, setFormData] = useState<PartnerFormData>(initialFormState);

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const message = buildPartnerEnquiryMessage(formData);
    window.open(buildWhatsAppLink(message), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 shadow-sm ring-1 ring-stone-200">
      <h3 className="font-serif text-2xl text-navy">Partner enquiry form</h3>
      <p className="mt-2 text-stone-600">
        Fill this in and we&apos;ll message you on WhatsApp with next steps.
      </p>

      <div className="mt-8 space-y-6">
        <Field label="Company / Agency Name">
          <input
            type="text"
            name="companyName"
            value={formData.companyName}
            onChange={handleChange}
            placeholder="e.g. Himalaya Holidays"
            required
            className="input"
          />
        </Field>

        <Field label="Contact Person">
          <input
            type="text"
            name="contactPerson"
            value={formData.contactPerson}
            onChange={handleChange}
            placeholder="Your name"
            required
            className="input"
          />
        </Field>

        <Field label="WhatsApp Number">
          <input
            type="tel"
            name="whatsappNumber"
            value={formData.whatsappNumber}
            onChange={handleChange}
            placeholder="10-digit mobile number"
            pattern="[0-9]{10}"
            required
            className="input"
          />
        </Field>

        <Field label="City">
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleChange}
            placeholder="e.g. Delhi"
            required
            className="input"
          />
        </Field>

        <Field label="Business Type">
          <select
            name="businessType"
            value={formData.businessType}
            onChange={handleChange}
            required
            className="input"
          >
            <option value="" disabled>
              Select one
            </option>
            {BUSINESS_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Expected Monthly Volume">
          <select
            name="monthlyVolume"
            value={formData.monthlyVolume}
            onChange={handleChange}
            required
            className="input"
          >
            <option value="" disabled>
              Select one
            </option>
            {MONTHLY_VOLUMES.map((volume) => (
              <option key={volume} value={volume}>
                {volume}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <button
        type="submit"
        className="mt-8 flex w-full items-center justify-center gap-2 rounded bg-navy px-6 py-4 font-semibold text-cream transition hover:brightness-110"
      >
        <span aria-hidden>📞</span> Send via WhatsApp
      </button>

      <p className="mt-4 text-center text-sm text-stone-500">
        Submitting opens WhatsApp with your details pre-filled — nothing is
        sent automatically.
      </p>
    </form>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block font-semibold text-navy">{label}</span>
      {children}
    </label>
  );
}
