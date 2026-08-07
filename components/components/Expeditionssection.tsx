import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Clock } from "lucide-react";

/**
 * Matches the real `expeditions` data shape.
 */
export type Expedition = {
  slug: string;
  title: string;
  location: string;
  price: string; // e.g. "38,000" or "38,000/ 28000" for was/now pricing
  duration?: string;
  image: string;
  imageAlt?: string;
};

function PriceBlock({ price }: { price: string }) {
  if (price.includes("/")) {
    const [was, now] = price.split("/").map((p) => p.trim());
    return (
      <div>
        <p className="text-[10px] uppercase tracking-wide text-slate-500">From</p>
        <div className="flex items-baseline gap-2">
          <p className="text-xl font-black text-amber-400">₹{now}</p>
          <p className="text-xs font-medium text-slate-500 line-through">₹{was}</p>
        </div>
      </div>
    );
  }
  return (
    <div>
      <p className="text-[10px] uppercase tracking-wide text-slate-500">From</p>
      <p className="text-xl font-black text-amber-400">₹{price}</p>
    </div>
  );
}

export default function ExpeditionsSection({ expeditions }: { expeditions: Expedition[] }) {
  return (
    <section className="relative py-24 md:py-32 bg-slate-950" id="packages">
      <div className="relative mx-auto max-w-7xl px-6">
        {/* Section header */}
        <div className="mb-16 flex flex-col justify-between gap-8 border-b border-slate-800/60 pb-8 md:mb-24 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-8 rounded-full bg-amber-500" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-amber-400/90">
                2026 Season · Booking Slots Open
              </span>
            </div>
            <h2 className="text-5xl font-black uppercase leading-[0.85] tracking-tighter text-white md:text-7xl lg:text-8xl">
              Sacred <span className="text-amber-500">Expeditions</span>
            </h2>
            <p className="mt-6 max-w-xl text-sm font-medium leading-relaxed text-slate-400 md:text-base">
              Immersive, high-altitude pilgrimage journeys structured for safety and profound inner connection.
            </p>
          </div>

          <div className="flex min-w-[280px] flex-col items-start justify-between gap-6 sm:flex-row lg:flex-col lg:items-end">
            <p className="max-w-xs text-[10px] font-bold uppercase leading-relaxed tracking-[0.25em] text-slate-500 lg:text-right">
              Adi Kailash · Om Parvat · Kailash Mansarovar · Darma Valley · Khaliya Top
            </p>
            <Link
              href="/destinations"
              className="flex w-full items-center justify-center gap-3 rounded-2xl border border-slate-800 bg-slate-900 px-6 py-4 text-xs font-black uppercase tracking-widest text-white transition-colors duration-300 hover:border-amber-500/40 hover:text-amber-400 sm:w-auto"
            >
              All Packages
              <ArrowRight size={14} className="text-amber-500" />
            </Link>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8 lg:grid-cols-3 xl:grid-cols-4">
          {expeditions.map((trek) => (
            <Link
              key={trek.slug}
              href={`/expeditions/${trek.slug}`}
              className="relative overflow-hidden rounded-[2rem] border border-slate-900 bg-slate-900/40 transition-colors duration-300 hover:border-slate-700"
            >
              <div className="relative h-44 w-full overflow-hidden">
                <Image
                  src={trek.image}
                  alt={trek.imageAlt ?? trek.title}
                  fill
                  sizes="(min-width: 1280px) 320px, (min-width: 768px) 45vw, 90vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
              </div>

              <div className="p-5">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  <MapPin size={12} className="text-amber-500" />
                  {trek.location}
                </div>

                <h3 className="mt-2 text-lg font-bold text-white">{trek.title}</h3>

                {trek.duration && (
                  <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-400">
                    <Clock size={12} />
                    {trek.duration}
                  </div>
                )}

                <div className="mt-4 flex items-center justify-between border-t border-slate-800/60 pt-4">
                  <PriceBlock price={trek.price} />
                  <span className="flex items-center gap-1 text-xs font-semibold text-slate-300 hover:text-amber-400">
                    Details
                    <ArrowRight size={13} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}