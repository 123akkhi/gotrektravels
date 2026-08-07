import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { dhams, getDhamBySlug } from "../data";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return dhams.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const dham = getDhamBySlug(slug);
  if (!dham) {
    return { title: "Char Dham | GoTrek Travels" };
  }
  const url = `https://gotrektravels.com/char-dham/${dham.slug}`;
  const imageUrl = `https://gotrektravels.com${dham.image}`;
  return {
    title: `${dham.name} Temple Guide 2026 — Timings, Route & Legend | GoTrek Travels`,
    description: `${dham.significance} Route, trek distance, best time to visit, nearby attractions and travel tips for ${dham.name}.`,
    keywords: [
      dham.name,
      `${dham.name} temple`,
      `${dham.name} yatra`,
      `${dham.name} trek`,
      `how to reach ${dham.name}`,
      "Char Dham Yatra",
      "GoTrek Travels",
    ],
    alternates: { canonical: url },
    openGraph: {
      title: `${dham.name} Yatra Guide | GoTrek Travels`,
      description: dham.significance,
      url,
      siteName: "GoTrek Travels",
      images: [{ url: imageUrl, width: 1200, height: 800, alt: dham.name }],
      locale: "en_IN",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${dham.name} Yatra Guide | GoTrek Travels`,
      description: dham.significance,
      images: [imageUrl],
    },
  };
}

export default async function DhamDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const dham = getDhamBySlug(slug);

  if (!dham) {
    notFound();
  }

  const otherDhams = dhams.filter((d) => d.slug !== dham.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    name: dham.name,
    description: dham.significance,
    image: `https://gotrektravels.com${dham.image}`,
    url: `https://gotrektravels.com/char-dham/${dham.slug}`,
    address: {
      "@type": "PostalAddress",
      addressRegion: "Uttarakhand",
      addressLocality: dham.district,
      addressCountry: "IN",
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Char Dham Yatra",
        item: "https://gotrektravels.com/char-dham",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: dham.name,
        item: `https://gotrektravels.com/char-dham/${dham.slug}`,
      },
    ],
  };

  return (
    <main className="bg-[#FBF9F4] text-[#161f16]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {/* Hero */}
      <header className="bg-[#0a120a] text-[#FBF9F4]">
        <div className="mx-auto max-w-4xl px-4 py-14">
          <Link
            href="/char-dham"
            className="text-sm font-medium text-[#c9d4c9] underline underline-offset-2 transition-colors duration-200 hover:text-[#D4A94A]"
          >
            ← Back to Char Dham Yatra
          </Link>

          <p className="mt-5 text-sm font-semibold uppercase tracking-[0.2em] text-[#D4A94A]">
            {dham.order}
          </p>
          <h1 className="mt-1 text-4xl font-bold sm:text-5xl">{dham.name}</h1>
          <p className="mt-4 max-w-2xl text-[#c9d4c9] leading-relaxed">
            {dham.significance}
          </p>
          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-[#D4A94A]">
                Deity
              </dt>
              <dd className="mt-1 text-sm">{dham.deity}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-[#D4A94A]">
                Elevation
              </dt>
              <dd className="mt-1 text-sm">{dham.elevation}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-[#D4A94A]">
                District
              </dt>
              <dd className="mt-1 text-sm">{dham.district}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-[#D4A94A]">
                Ideal Duration
              </dt>
              <dd className="mt-1 text-sm">{dham.facts.idealDuration}</dd>
            </div>
          </dl>

          <div className="mt-7 flex flex-wrap gap-3 text-sm">
            <Link
              href="/booking"
              className="rounded-full bg-[#D4A94A] px-5 py-2.5 font-semibold text-[#0a120a] transition-colors duration-200 hover:bg-[#e6bf63]"
            >
              Book Now
            </Link>
            <a
              href={`https://wa.me/917248285767?text=${encodeURIComponent(
                `Hi, I'm interested in the ${dham.name} Yatra package`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 font-semibold text-[#0a120a] transition-colors duration-200 hover:opacity-90"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-[#0a120a]">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12.004 2.003c-5.514 0-9.997 4.483-9.997 9.997 0 1.762.462 3.479 1.34 4.997L2 22l5.116-1.334a9.96 9.96 0 0 0 4.888 1.247h.004c5.514 0 9.997-4.483 9.997-9.997 0-2.67-1.04-5.18-2.929-7.07a9.935 9.935 0 0 0-7.072-2.923zm5.842 15.839a8.293 8.293 0 0 1-5.842 2.418h-.003a8.29 8.29 0 0 1-4.226-1.157l-.303-.18-3.037.792.811-2.96-.198-.304a8.284 8.284 0 0 1-1.269-4.412c0-4.581 3.73-8.31 8.316-8.31a8.26 8.26 0 0 1 5.878 2.435 8.26 8.26 0 0 1 2.432 5.878 8.293 8.293 0 0 1-2.559 5.8z" />
              </svg>
              WhatsApp
            </a>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-4 py-12">
        {/* Hero image */}
        <section className="mb-14">
          <div className="relative h-64 w-full overflow-hidden rounded-2xl shadow-sm sm:h-96">
            <Image
              src={dham.image}
              alt={dham.name}
              fill
              priority
              sizes="(min-width: 768px) 900px, 100vw"
              className="object-cover"
            />
          </div>
        </section>

        {/* Full description */}
        <section className="mb-14">
          <h2 className="mb-1 text-2xl font-bold text-[#0a120a]">
            About {dham.name}
          </h2>
          <div className="h-1 w-12 rounded-full bg-[#D4A94A] mb-4" />
          <div className="space-y-4 text-[#3c463c] leading-relaxed">
            {dham.fullDescription.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
        </section>

        {/* Legend */}
        <section className="mb-14">
          <h2 className="mb-1 text-2xl font-bold text-[#0a120a]">
            Legend &amp; Mythology
          </h2>
          <div className="h-1 w-12 rounded-full bg-[#D4A94A] mb-4" />
          <p className="rounded-lg border-l-4 border-[#D4A94A] bg-white px-5 py-4 text-[#3c463c] leading-relaxed shadow-sm">
            {dham.facts.legend}
          </p>
        </section>

        {/* How to reach */}
        <section className="mb-14">
          <h2 className="mb-1 text-2xl font-bold text-[#0a120a]">
            How to Reach
          </h2>
          <div className="h-1 w-12 rounded-full bg-[#D4A94A] mb-4" />
          <p className="text-[#3c463c] leading-relaxed">{dham.access}</p>
        </section>

        {/* Quick facts grid */}
        <section className="mb-14">
          <h2 className="mb-1 text-2xl font-bold text-[#0a120a]">
            Quick Facts
          </h2>
          <div className="h-1 w-12 rounded-full bg-[#D4A94A] mb-6" />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-[#e4ddc9] bg-white p-4 shadow-sm transition-shadow duration-200 hover:shadow-md">
              <p className="text-xs font-medium uppercase tracking-wide text-[#8a7a4a]">
                Trek Distance
              </p>
              <p className="mt-1 text-sm text-[#3c463c]">
                {dham.facts.trekDistance}
              </p>
            </div>
            <div className="rounded-lg border border-[#e4ddc9] bg-white p-4 shadow-sm transition-shadow duration-200 hover:shadow-md">
              <p className="text-xs font-medium uppercase tracking-wide text-[#8a7a4a]">
                Trek Difficulty
              </p>
              <p className="mt-1 text-sm text-[#3c463c]">
                {dham.facts.trekDifficulty}
              </p>
            </div>
            <div className="rounded-lg border border-[#e4ddc9] bg-white p-4 shadow-sm transition-shadow duration-200 hover:shadow-md">
              <p className="text-xs font-medium uppercase tracking-wide text-[#8a7a4a]">
                Nearest Railway
              </p>
              <p className="mt-1 text-sm text-[#3c463c]">
                {dham.facts.nearestRailway}
              </p>
            </div>
            <div className="rounded-lg border border-[#e4ddc9] bg-white p-4 shadow-sm transition-shadow duration-200 hover:shadow-md">
              <p className="text-xs font-medium uppercase tracking-wide text-[#8a7a4a]">
                Nearest Airport
              </p>
              <p className="mt-1 text-sm text-[#3c463c]">
                {dham.facts.nearestAirport}
              </p>
            </div>
            <div className="rounded-lg border border-[#e4ddc9] bg-white p-4 shadow-sm transition-shadow duration-200 hover:shadow-md">
              <p className="text-xs font-medium uppercase tracking-wide text-[#8a7a4a]">
                Portal Open/Close
              </p>
              <p className="mt-1 text-sm text-[#3c463c]">
                {dham.facts.openingClosing}
              </p>
            </div>
            <div className="rounded-lg border border-[#e4ddc9] bg-white p-4 shadow-sm transition-shadow duration-200 hover:shadow-md">
              <p className="text-xs font-medium uppercase tracking-wide text-[#8a7a4a]">
                Temple Architecture
              </p>
              <p className="mt-1 text-sm text-[#3c463c]">
                {dham.facts.templeArchitecture}
              </p>
            </div>
          </div>
        </section>

        {/* Rituals and puja */}
        <section className="mb-14">
          <h2 className="mb-1 text-2xl font-bold text-[#0a120a]">
            Rituals &amp; Puja
          </h2>
          <div className="h-1 w-12 rounded-full bg-[#D4A94A] mb-4" />
          <ul className="list-disc pl-5 text-[#3c463c] space-y-1">
            {dham.ritualsAndPuja.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </section>

        {/* Highlights */}
        <section className="mb-14">
          <h2 className="mb-1 text-2xl font-bold text-[#0a120a]">
            Highlights
          </h2>
          <div className="h-1 w-12 rounded-full bg-[#D4A94A] mb-4" />
          <ul className="list-disc pl-5 text-[#3c463c] space-y-1">
            {dham.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </section>

        {/* Nearby attractions */}
        <section className="mb-14">
          <h2 className="mb-1 text-2xl font-bold text-[#0a120a]">
            Nearby Attractions
          </h2>
          <div className="h-1 w-12 rounded-full bg-[#D4A94A] mb-6" />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {dham.nearbyAttractions.map((a) => (
              <div
                key={a.name}
                className="rounded-lg border border-[#e4ddc9] bg-white p-4 shadow-sm transition-shadow duration-200 hover:shadow-md"
              >
                <p className="font-semibold text-[#0a120a]">{a.name}</p>
                <p className="mt-1 text-sm text-[#3c463c]">{a.note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Where to stay */}
        <section className="mb-14">
          <h2 className="mb-1 text-2xl font-bold text-[#0a120a]">
            Where to Stay
          </h2>
          <div className="h-1 w-12 rounded-full bg-[#D4A94A] mb-4" />
          <p className="text-[#3c463c] leading-relaxed">
            {dham.whereToStay}
          </p>
        </section>

        {/* Weather */}
        <section className="mb-14">
          <h2 className="mb-1 text-2xl font-bold text-[#0a120a]">
            Weather
          </h2>
          <div className="h-1 w-12 rounded-full bg-[#D4A94A] mb-4" />
          <p className="text-[#3c463c] leading-relaxed">
            {dham.weatherNote}
          </p>
        </section>

        {/* Tips */}
        <section className="mb-14">
          <h2 className="mb-1 text-2xl font-bold text-[#0a120a]">
            Travel Tips
          </h2>
          <div className="h-1 w-12 rounded-full bg-[#D4A94A] mb-6" />
          <ul className="space-y-3">
            {dham.tips.map((tip) => (
              <li
                key={tip}
                className="rounded-lg border-l-4 border-[#D4A94A] bg-white px-4 py-3 text-[#3c463c] shadow-sm"
              >
                {tip}
              </li>
            ))}
          </ul>
        </section>

        {/* Other dhams */}
        <section className="mb-14">
          <h2 className="mb-1 text-2xl font-bold text-[#0a120a]">
            Other Dhams
          </h2>
          <div className="h-1 w-12 rounded-full bg-[#D4A94A] mb-6" />
          <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {otherDhams.map((d) => (
              <Link
                key={d.slug}
                href={`/char-dham/${d.slug}`}
                className="group relative h-40 w-64 shrink-0 snap-start overflow-hidden rounded-xl shadow-sm transition-shadow duration-200 hover:shadow-lg"
              >
                <Image
                  src={d.image}
                  alt={d.name}
                  fill
                  sizes="256px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a120a]/80 via-[#0a120a]/10 to-transparent" />
                <span className="absolute bottom-3 left-4 text-lg font-bold text-[#FBF9F4]">
                  {d.name}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Contact / CTA */}
        <section className="rounded-2xl bg-[#0a120a] p-8 text-[#FBF9F4]">
          <h2 className="mb-2 text-xl font-bold">
            Plan Your {dham.name} Visit with GoTrek Travels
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
              href={`https://wa.me/917248285767?text=${encodeURIComponent(
                `Hi, I'm interested in the ${dham.name} Yatra package`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 font-semibold text-[#0a120a] transition-colors duration-200 hover:opacity-90"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-[#0a120a]">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12.004 2.003c-5.514 0-9.997 4.483-9.997 9.997 0 1.762.462 3.479 1.34 4.997L2 22l5.116-1.334a9.96 9.96 0 0 0 4.888 1.247h.004c5.514 0 9.997-4.483 9.997-9.997 0-2.67-1.04-5.18-2.929-7.07a9.935 9.935 0 0 0-7.072-2.923zm5.842 15.839a8.293 8.293 0 0 1-5.842 2.418h-.003a8.29 8.29 0 0 1-4.226-1.157l-.303-.18-3.037.792.811-2.96-.198-.304a8.284 8.284 0 0 1-1.269-4.412c0-4.581 3.73-8.31 8.316-8.31a8.26 8.26 0 0 1 5.878 2.435 8.26 8.26 0 0 1 2.432 5.878 8.293 8.293 0 0 1-2.559 5.8z" />
              </svg>
              WhatsApp
            </a>
            <Link
              href="/booking"
              className="rounded-full bg-white px-5 py-2.5 font-semibold text-[#0a120a] transition-colors duration-200 hover:bg-[#F5EFDD]"
            >
              Book Now
            </Link>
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