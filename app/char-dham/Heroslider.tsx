"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Dham } from "./data";

export default function HeroSlider({ dhams }: { dhams: Dham[] }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % dhams.length);
    }, 4500);
    return () => clearInterval(id);
  }, [dhams.length]);

  return (
    <div className="relative h-72 w-full overflow-hidden sm:h-[26rem]">
      {dhams.map((d, i) => (
        <div
          key={d.slug}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            i === active ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden={i !== active}
        >
          <Image
            src={d.image}
            alt={d.imageAlt}
            fill
            priority={i === 0}
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a120a] via-[#0a120a]/50 to-[#0a120a]/20" />
        </div>
      ))}

      <div className="relative mx-auto flex h-full max-w-4xl flex-col justify-end px-4 pb-10">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D4A94A]">
          GoTrek Travels
        </p>
        <h1 className="mt-2 text-4xl font-bold text-[#FBF9F4] sm:text-5xl">
          Char Dham Yatra
        </h1>
        <p className="mt-3 max-w-2xl text-[#c9d4c9] leading-relaxed">
          A complete guide to Yamunotri, Gangotri, Kedarnath, and Badrinath —
          route, itinerary, best time to travel, and everything else you
          need to plan your yatra.
        </p>

        <div className="mt-5 flex items-center gap-4">
          <Link
            href={`/char-dham/${dhams[active].slug}`}
            className="rounded-full bg-[#D4A94A] px-5 py-2.5 text-sm font-semibold text-[#0a120a] transition-colors duration-200 hover:bg-[#e6bf63]"
          >
            Explore {dhams[active].name}
          </Link>

          <div className="flex gap-2">
            {dhams.map((d, i) => (
              <button
                key={d.slug}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show ${d.name}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === active ? "w-6 bg-[#D4A94A]" : "w-2 bg-[#FBF9F4]/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}