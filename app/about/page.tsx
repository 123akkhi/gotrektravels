"use client";
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Bebas_Neue, DM_Serif_Display, Outfit, Cormorant_Garamond } from 'next/font/google';
import {
  Target, Heart, ShieldCheck, Mountain, Award, Star,
  MapPin, Leaf, CheckCircle2, Compass, Zap, Plus, Minus
} from 'lucide-react';

// Self-hosted via next/font: no external request, no render-blocking
// <link>, no layout shift from late-loading web fonts.
const bebasNeue = Bebas_Neue({ subsets: ['latin'], weight: '400', variable: '--font-display' });
const dmSerif = DM_Serif_Display({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-serif' });
const outfit = Outfit({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700', '800'], variable: '--font-body' });
const cormorant = Cormorant_Garamond({ subsets: ['latin'], weight: ['400', '500'], style: ['normal', 'italic'], variable: '--font-script' });

const FONTS = {
  display: 'var(--font-display)',
  serif: 'var(--font-serif)',
  body: 'var(--font-body)',
  script: 'var(--font-script)',
};

const GOLD = "#d99a2b";
const GOLD_SOFT = "#C49A4A";
const FOREST = "#0a120a";
const IVORY = "#F7F4EC";
const IVORY_CARD = "#FDFBF5";
const SAGE = "#93a191";

// ─────────────────────────────────────────────────────────────
// ROTATING TEXT — lightweight vertical slide, no layout thrash.
// ─────────────────────────────────────────────────────────────
function RouteSlider() {
  const routes = ["Elite Reach.", "Adi Kailash.", "Om Parvat.", "Kailash Mansarovar.", "Darma Valley."];
  const [i, setI] = useState(0);

  return (
    <span
      className="inline-block overflow-hidden align-bottom relative"
      style={{ height: "1.05em", verticalAlign: "bottom" }}
      onAnimationEnd={() => setI((prev) => (prev + 1) % routes.length)}
    >
      <span
        key={i}
        className="inline-block text-transparent bg-clip-text italic font-normal lowercase tracking-normal px-2 route-fade"
        style={{
          backgroundImage: `linear-gradient(90deg, ${GOLD} 0%, ${GOLD_SOFT} 100%)`,
          fontFamily: FONTS.serif,
        }}
      >
        {routes[i]}
      </span>
    </span>
  );
}

export default function AboutPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "Is GoTrekTravels a local Uttarakhand agency for Adi Kailash Yatra?",
      a: "Yes, we are 100% native. Headquartered in Pithoragarh, our entire ground team, from high-altitude guides to logistics managers, belongs to the Kumaon region. We operate all our Adi Kailash Yatra packages from Kathgodam directly without outsourcing to third-party vendors."
    },
    {
      q: "How do you handle Inner Line Permits (ILP) for the Om Parvat circuit?",
      a: "Permit handling is our core operational strength. Our dedicated administrative liaison team in Pithoragarh coordinates directly with the SDM office and military authorities to ensure all mandatory Inner Line Permits and clearances for the Adi Kailash and Om Parvat frontier are secured well in advance."
    },
    {
      q: "What medical and safety measures are included in your fixed departures?",
      a: "Every single trekking batch is equipped with medical-grade oxygen cylinders, specialized high-altitude first-aid kits, and automated pulse oximeters. Our expedition leaders are extensively trained in Himalayan high-altitude sickness (AMS) mitigation protocols and emergency evacuation procedures."
    },
    {
      q: "Do you offer customized Kumaon spiritual tourism packages?",
      a: "Absolutely. Beyond our fixed high-altitude expeditions, we design bespoke heritage and spiritual routes across Almora, Bageshwar, Munsyari, and Chaukori, seamlessly incorporating offbeat Kumaoni culture, local eco-stay hospitality, and visits to sacred nodes like Kainchi Dham and Jageshwar Dham."
    }
  ];

  return (
    <>
      {/* SEO FAQ SCHEMA */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": faqs.map(faq => ({
              "@type": "Question",
              "name": faq.q,
              "acceptedAnswer": { "@type": "Answer", "text": faq.a }
            }))
          })
        }}
      />

      <main
        className={`${bebasNeue.variable} ${dmSerif.variable} ${outfit.variable} ${cormorant.variable} pt-16 md:pt-20 min-h-screen antialiased`}
        style={{ backgroundColor: IVORY, fontFamily: FONTS.body }}
      >

        {/* 1. HERO — flat forest background, no blur/glow layers, no giant pulsing icon */}
        <header className="relative py-24 md:py-32 px-4 md:px-6" style={{ backgroundColor: FOREST }}>
          <div className="max-w-6xl mx-auto text-center relative">
            <div className="inline-flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-full mb-8 border" style={{ backgroundColor: "rgba(217,154,43,0.08)", borderColor: "rgba(217,154,43,0.25)" }}>
              <MapPin size={12} style={{ color: GOLD }} />
              <span className="font-semibold uppercase tracking-[0.2em] text-[8px] md:text-[10px]" style={{ color: GOLD }}>
                Native Adventure &amp; Pilgrimage Operators — Pithoragarh, Uttarakhand
              </span>
            </div>

            <h1 className="uppercase tracking-tight leading-[0.95] text-5xl sm:text-6xl md:text-8xl lg:text-9xl" style={{ color: IVORY, fontFamily: FONTS.display, letterSpacing: "0.01em" }}>
              Native Soul. <br />
              <RouteSlider />
            </h1>
            <p className="mt-8 md:mt-10 max-w-3xl mx-auto text-base md:text-xl leading-relaxed px-2" style={{ color: SAGE }}>
              We aren't just tour managers. We are a collective of native Kumaoni explorers dedicated to curating premium, sustainable Adi Kailash and Om Parvat tour packages with unmatched local authority.
            </p>
          </div>
        </header>

        {/* 2. MISSION & HERITAGE */}
        <section className="py-16 md:py-28 px-4 md:px-6" style={{ backgroundColor: IVORY }}>
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row gap-12 md:gap-20 items-center">

              <div className="w-full lg:w-1/2 relative order-2 lg:order-1">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-sm z-10 border-4" style={{ borderColor: IVORY_CARD }}>
                  <Image
                    src="/gallery/native-soul.webp"
                    alt="Gotrek Expedition Team leading an experiential trek in Kumaon region"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                    priority
                  />
                </div>

                <div className="absolute -bottom-6 -right-4 p-6 md:p-10 rounded-2xl shadow-sm z-20 max-w-[200px] md:max-w-[300px]" style={{ backgroundColor: FOREST, color: IVORY }}>
                  <Star size={22} style={{ color: GOLD }} className="mb-3" fill="currentColor" />
                  <p className="text-4xl md:text-5xl tracking-tighter leading-none mb-2" style={{ color: GOLD, fontFamily: FONTS.display }}>2026</p>
                  <p className="text-[9px] md:text-[10px] uppercase font-semibold tracking-[0.15em] leading-relaxed" style={{ color: SAGE }}>
                    Leading a safer, high-value era of spiritual tourism and high-altitude adventure travel in Uttarakhand.
                  </p>
                </div>
              </div>

              <article className="w-full lg:w-1/2 space-y-6 order-1 lg:order-2">
                <div className="inline-block px-4 py-1.5 rounded-full" style={{ backgroundColor: "rgba(217,154,43,0.12)" }}>
                   <p className="font-semibold text-[10px] uppercase tracking-[0.2em]" style={{ color: GOLD_SOFT }}>Our Manifesto</p>
                </div>

                <h2 className="uppercase tracking-tight leading-tight text-4xl md:text-6xl" style={{ color: FOREST, fontFamily: FONTS.display }}>
                  Born in the <br /><span style={{ color: GOLD }}>Mountains.</span>
                </h2>

                <div className="space-y-5 text-lg leading-relaxed pl-6 border-l-4" style={{ color: "#5b6459", borderColor: GOLD }}>
                  <p className="font-semibold" style={{ color: FOREST }}>
                    Gotrek Travels was founded on an unshakeable truth: You cannot responsibly manage high-altitude Himalayan pilgrimages from a distant city office.
                  </p>
                  <p>
                    Deeply rooted in Pithoragarh, we direct every structural detail in-house—from custom paperwork for restricted borders to complex high-altitude medical logistics. No middle-tier agencies, no outsourced operations. Just pure Kumaoni expertise.
                  </p>
                  <p style={{ fontFamily: FONTS.script, fontStyle: "italic", color: "#7a8378" }}>
                    "When you map your route with us, you explore as a sacred guest of the peaks, not just another reference number on a commercial permit."
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-6 pt-6 border-t" style={{ borderColor: "rgba(10,18,10,0.08)" }}>
                  <div className="flex items-start gap-3">
                    <Compass className="shrink-0" size={22} style={{ color: GOLD }} />
                    <div>
                      <h3 className="text-2xl tracking-tighter" style={{ color: FOREST, fontFamily: FONTS.display }}>Native</h3>
                      <p className="text-[10px] uppercase font-semibold tracking-widest" style={{ color: GOLD_SOFT }}>100% Direct Ground Ops</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Zap className="shrink-0" size={22} style={{ color: GOLD }} />
                    <div>
                      <h3 className="text-2xl tracking-tighter" style={{ color: FOREST, fontFamily: FONTS.display }}>Elite</h3>
                      <p className="text-[10px] uppercase font-semibold tracking-widest" style={{ color: GOLD_SOFT }}>Premium Safety Infrastructure</p>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 3. SUSTAINABILITY PLEDGE — flat forest, no topo pattern */}
        <section className="py-16 px-4" style={{ backgroundColor: FOREST, color: IVORY }}>
          <div className="max-w-5xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <Leaf size={36} style={{ color: "#8fae7a" }} />
            </div>
            <h2 className="uppercase tracking-tight mb-8 text-3xl md:text-5xl" style={{ fontFamily: FONTS.display }}>The Himalayan Green Protocol</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              <div className="p-6 md:p-8 rounded-2xl border" style={{ backgroundColor: "rgba(217,154,43,0.04)", borderColor: "rgba(244,239,227,0.1)" }}>
                <CheckCircle2 className="mb-3" style={{ color: GOLD }} />
                <h3 className="text-xl font-semibold mb-2 uppercase tracking-tight">Eco-Tourism Waste Management</h3>
                <p className="text-sm leading-relaxed" style={{ color: SAGE }}>We maintain a strict zero-single-use-plastic mandate across all high-altitude base camps. We exclusively employ high-grade filtration solutions to fully safeguard the vulnerable Vyas Valley ecosystem.</p>
              </div>
              <div className="p-6 md:p-8 rounded-2xl border" style={{ backgroundColor: "rgba(217,154,43,0.04)", borderColor: "rgba(244,239,227,0.1)" }}>
                <CheckCircle2 className="mb-3" style={{ color: GOLD }} />
                <h3 className="text-xl font-semibold mb-2 uppercase tracking-tight">Community-Centric Local Homestays</h3>
                <p className="text-sm leading-relaxed" style={{ color: SAGE }}>Every pilgrimage package directly impacts the rural Pithoragarh economy. We partner exclusively with native eco-stays and indigenous Kumaoni guides to preserve regional livelihoods.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. CORE STRENGTHS GRID */}
        <section className="py-16 md:py-24 px-4 md:px-6" style={{ backgroundColor: "#F1ECDF" }}>
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: <ShieldCheck size={30} style={{ color: GOLD }} />,
                title: "Safety First Infrastructure",
                desc: "Equipped with dedicated medical oxygen cylinders, automated pulse oximeters, and comprehensive high-altitude trauma kits on every fixed departure."
              },
              {
                icon: <Heart size={30} style={{ color: FOREST }} />,
                title: "Immersive Spiritual Routes",
                desc: "We balance pacing with spiritual depth. Our custom itineraries preserve space for meditation, reflection, and raw, unaltered cultural immersion."
              },
              {
                icon: <Target size={30} style={{ color: GOLD }} />,
                title: "Flawless Remote Clearance",
                desc: "Inner Line Permits, border coordination checkpoints, and difficult high-altitude travel authorizations are processed seamlessly by our admin team."
              }
            ].map((card, i) => (
              <div key={i} className="p-8 md:p-10 rounded-2xl shadow-sm border" style={{ backgroundColor: IVORY_CARD, borderColor: "rgba(10,18,10,0.06)" }}>
                <div className="mb-6">{card.icon}</div>
                <h4 className="text-2xl uppercase tracking-tight mb-3" style={{ color: FOREST, fontFamily: FONTS.display }}>{card.title}</h4>
                <p className="font-medium text-base leading-relaxed" style={{ color: "#5b6459" }}>{card.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. FAQ SECTION */}
        <section className="py-16 md:py-24 px-4 md:px-6" style={{ backgroundColor: IVORY }}>
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-block px-4 py-1.5 rounded-full mb-5" style={{ backgroundColor: FOREST }}>
                <p className="font-semibold text-[10px] uppercase tracking-[0.2em]" style={{ color: GOLD }}>Common Queries</p>
              </div>
              <h2 className="uppercase tracking-tight text-4xl md:text-6xl" style={{ color: FOREST, fontFamily: FONTS.display }}>
                Everything You <br /><span style={{ color: GOLD }}>Need to Know.</span>
              </h2>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, index) => {
                const isOpen = openIndex === index;
                return (
                  <div
                    key={index}
                    className="rounded-2xl border overflow-hidden"
                    style={{ backgroundColor: "#F1ECDF", borderColor: isOpen ? "rgba(217,154,43,0.4)" : "rgba(10,18,10,0.06)" }}
                  >
                    <button
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="w-full flex items-center justify-between p-5 md:p-7 text-left focus:outline-none select-none"
                      aria-expanded={isOpen}
                    >
                      <span className="text-lg font-semibold pr-8" style={{ color: isOpen ? GOLD_SOFT : FOREST }}>
                        {faq.q}
                      </span>
                      <div
                        className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: isOpen ? GOLD : "rgba(10,18,10,0.08)", color: isOpen ? FOREST : "#5b6459" }}
                      >
                        {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                      </div>
                    </button>

                    {/* Static server-rendered answer for crawlers, hidden visually when collapsed */}
                    <div className={`grid transition-[grid-template-rows] duration-200 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                      <div className="overflow-hidden">
                        <div className="px-5 md:px-7 pb-7 text-base leading-relaxed border-t pt-4" style={{ color: "#5b6459", borderColor: "rgba(10,18,10,0.08)" }}>
                          <p>{faq.a}</p>
                        </div>
                      </div>
                    </div>
                    {!isOpen && <p className="sr-only">{faq.a}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. FINAL CTA — flat gold block, no oversized decorative icon */}
        <section className="mt-8 py-20 md:py-32 px-4 rounded-t-[3rem] md:rounded-t-[5rem]" style={{ backgroundColor: GOLD }}>
          <div className="max-w-6xl mx-auto text-center relative">
            <h2 className="uppercase tracking-[-0.03em] mb-10 leading-[0.85] text-5xl sm:text-7xl md:text-8xl" style={{ color: FOREST, fontFamily: FONTS.display }}>
              Experience <br />
              <span style={{ color: IVORY }}>The Divine.</span>
            </h2>
            <Link
              href="/booking"
              className="px-10 py-5 md:px-14 md:py-7 rounded-full font-semibold uppercase tracking-widest inline-flex items-center gap-3 text-xs md:text-sm"
              style={{ backgroundColor: FOREST, color: IVORY }}
            >
              Consult an Expedition Expert
              <Award size={16} />
            </Link>
          </div>
        </section>
      </main>

      <style jsx global>{`
        .route-fade {
          animation: route-fade-in 2.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes route-fade-in {
          0% { opacity: 0; transform: translateY(10%); }
          10% { opacity: 1; transform: translateY(0); }
          90% { opacity: 1; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(-10%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .route-fade { animation: none; }
        }
      `}</style>
    </>
  );
}