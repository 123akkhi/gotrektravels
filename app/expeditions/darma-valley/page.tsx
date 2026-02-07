"use client";
import React, { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Mountain, Users, ShieldCheck, MapPin, Wind, 
  ArrowRight, Star, Coffee, BedDouble, HeartPulse, 
  Waves, ThermometerSnowflake, Shovel, Shirt, 
  Utensils, FileText, Stethoscope, Check
} from 'lucide-react';

export default function DarmaValleyPage() {
  // --- Glacial Reveal Engine ---
  useEffect(() => {
    const observerOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-active');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.reveal-up, .reveal-scale, .reveal-left, .reveal-right').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const itinerary = [
    { day: 1, title: "The Kumaon Traverse", subtitle: "Kathgodam to Pithoragarh", desc: "A 190km drive through ancient pine forests and the temple architecture of Jageshwar. We settle into the 'Little Kashmir' of the East.", highlight: "Gateway to the High Himalayas" },
    { day: 2, title: "The Kali River Gorge", subtitle: "Pithoragarh to Dharchula", desc: "Descend into the dramatic valley of the Kali River, tracing the border of Nepal. Today we finalize the Inner Line Permits (ILP).", highlight: "Border Culture Immersion" },
    { day: 3, title: "Road to the Last Frontier", subtitle: "Dharchula to Dantu", desc: "A rugged 4x4 journey through the Dhauliganga gorge. Witness the landscape transform from lush green to high-altitude alpine.", highlight: "Deep Gorge Landscapes" },
    { day: 4, title: "Heart of the Rung", subtitle: "Dantu & Dugtu Exploration", desc: "A day for acclimatization and cultural immersion. Stay in traditional stone-carved homestays in the most beautiful villages of the valley.", highlight: "Rung Heritage Sites" },
    { day: 5, title: "The Five Peaks Apex", subtitle: "Panchachuli Base Camp Trek", desc: "A 4km moderate hike to the Meola Glacier. Stand at the zero point of the five legendary peaks where the Pandavas cooked their last meal.", highlight: "13,970 ft Elevation" },
    { day: 6, title: "Forbidden Valley Walk", subtitle: "Tidang & Go Exploration", desc: "Explore the last outposts of India. Visit Tidang and witness the ancient weaving arts still practiced by the valley's elders.", highlight: "Indo-Tibetan Frontier" },
    { day: 7, title: "Return to Dharchula", subtitle: "The Scenic Descent", desc: "Trace your steps back through the valley, stopping at hidden glacial waterfalls and high-altitude meadows for final photos.", highlight: "Expedition Wrap-up" }
  ];

  return (
    <>
      <title>Panchachuli Base Camp Trek 2026 | Darma Valley Expedition</title>
      
      <main className="bg-white font-sans antialiased overflow-x-hidden text-slate-900">
        
        {/* 1. HERO SECTION */}
        <section className="relative h-[85vh] md:h-[90vh] flex items-end pb-16 md:pb-24 px-4 md:px-6 overflow-hidden bg-slate-950">
          <Image 
            src="/gallery/darma-valley.jpg"
            alt="Panchachuli Peaks"
            fill priority className="object-cover opacity-40 scale-105 animate-slow-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent z-10" />
          
          <div className="relative max-w-7xl mx-auto w-full z-20 reveal-up">
            <div className="inline-flex items-center gap-3 bg-blue-500/10 border border-blue-500/20 px-3 md:px-4 py-2 rounded-full mb-6 md:mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              <span className="text-blue-400 font-black uppercase tracking-[0.3em] text-[9px] md:text-[10px]">Offbeat Kumaon Series</span>
            </div>
            <h1 className="text-5xl md:text-[10rem] font-[1000] text-white uppercase tracking-[-0.06em] leading-[0.85] md:leading-[0.75] mb-6 md:mb-10">
              DARMA <br className="md:hidden" /> <span className="text-blue-500 italic font-serif lowercase tracking-normal">Valley</span>
            </h1>
            <p className="text-slate-300 text-lg md:text-3xl max-w-3xl font-medium leading-relaxed opacity-90">
              A 7-day high-altitude odyssey to the heart of the <span className="text-white border-b-2 border-blue-500">Panchachuli range.</span>
            </p>
          </div>
        </section>

        {/* 2. EXPEDITION STATS */}
        <section className="bg-slate-950 py-12 md:py-16 border-y border-white/5 relative z-30">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 reveal-scale">
            {[
              { label: "Trek Grade", value: "Moderate", icon: <Mountain size={18}/> },
              { label: "Peak Altitude", value: "4,260M", icon: <Wind size={18}/> },
              { label: "Community", value: "Rung Tribe", icon: <Users size={18}/> },
              { label: "Season", value: "May - Oct", icon: <Star size={18}/> }
            ].map((stat, i) => (
              <div key={i} className="group border-l border-white/10 pl-4 md:pl-8 hover:border-blue-500 transition-all duration-500">
                <div className="flex items-center gap-2 text-blue-500 mb-2 md:mb-3">
                  {stat.icon}
                  <p className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em]">{stat.label}</p>
                </div>
                <p className="text-xl md:text-5xl font-[1000] text-white tracking-tighter group-hover:text-blue-400 transition-colors">{stat.value}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. CORE LOGISTICS GRID (MEAL, WEAR, MEDICAL, PERMIT) */}
        <section className="py-20 md:py-32 bg-slate-50 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              
              {/* MEALS */}
              <div className="reveal-up bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
                <Utensils className="text-blue-600 mb-6" size={20}/>
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 text-slate-400">Rung Meal Plan</h3>
                <ul className="text-[11px] text-slate-600 space-y-3 font-bold uppercase tracking-tight">
                  <li className="flex items-center gap-2 text-slate-950"><Check size={12} className="text-blue-500"/> Local Satvik Diet</li>
                  <li>• Salt-Butter Tea (Jya)</li>
                  <li>• Buckwheat Pancakes</li>
                  <li>• Organic Himalayan Dal</li>
                  <li>• Glacial Mineral Water</li>
                </ul>
              </div>

              {/* WEAR */}
              <div className="reveal-up delay-75 bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
                <Shirt className="text-blue-600 mb-6" size={20}/>
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 text-slate-400">Layering Guide</h3>
                <ul className="text-[11px] text-slate-600 space-y-3 font-bold uppercase tracking-tight">
                  <li className="flex items-center gap-2 text-slate-950"><Check size={12} className="text-blue-500"/> 3-Layer System</li>
                  <li>• Thermal Base Layer</li>
                  <li>• Heavy Down Jacket</li>
                  <li>• Gore-Tex Shell</li>
                  <li>• High-Ankle Boots</li>
                </ul>
              </div>

              {/* MEDICAL */}
              <div className="reveal-up delay-150 bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
                <Stethoscope className="text-blue-600 mb-6" size={20}/>
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 text-slate-400">Medical Protocol</h3>
                <ul className="text-[11px] text-slate-600 space-y-3 font-bold uppercase tracking-tight">
                  <li className="flex items-center gap-2 text-slate-950"><Check size={12} className="text-blue-500"/> Physical Fitness</li>
                  <li>• MBBS Medical Form</li>
                  <li>• Blood Group Report</li>
                  <li>• Oxygen Saturation</li>
                  <li>• Pulse Rate Log</li>
                </ul>
              </div>

              {/* PERMITS */}
              <div className="reveal-up delay-225 bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
                <FileText className="text-blue-600 mb-6" size={20}/>
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 text-slate-400">Border Permits</h3>
                <ul className="text-[11px] text-slate-600 space-y-3 font-bold uppercase tracking-tight">
                  <li className="flex items-center gap-2 text-slate-950"><Check size={12} className="text-blue-500"/> Inner Line Permit</li>
                  <li>• Aadhar Card Copy</li>
                  <li>• 4 Passport Photos</li>
                  <li>• Police Verification</li>
                  <li>• Self-Declaration Form</li>
                </ul>
              </div>

            </div>
          </div>
        </section>

        {/* 4. VALLEY ECOSYSTEM (SUPPORT, STAY, MEALS) */}
        <section className="py-24 md:py-40 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
              
              <div className="reveal-up bg-slate-50 p-12 rounded-[3.5rem] border border-slate-100">
                <div className="bg-blue-600 w-16 h-16 rounded-3xl flex items-center justify-center mb-8 text-white shadow-lg">
                  <BedDouble size={28} />
                </div>
                <h3 className="text-2xl font-[950] uppercase tracking-tighter mb-4 text-slate-950">Dantu Stone-Houses</h3>
                <p className="text-slate-500 font-medium leading-relaxed mb-6">Stay in traditional 'Rung' architecture—homes built with hand-carved stone and wood, designed for the high-altitude chill.</p>
                <div className="space-y-3 border-t border-slate-200 pt-6">
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-400"><span>Vibe</span> <span className="text-blue-600">Ancestral</span></div>
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-400"><span>Heating</span> <span className="text-blue-600">Traditional Bukharis</span></div>
                </div>
              </div>

              <div className="reveal-up delay-100 bg-slate-50 p-12 rounded-[3.5rem] border border-slate-100">
                <div className="bg-blue-600 w-16 h-16 rounded-3xl flex items-center justify-center mb-8 text-white shadow-lg">
                  <Coffee size={28} />
                </div>
                <h3 className="text-2xl font-[950] uppercase tracking-tighter mb-4 text-slate-950">Rung Gastronomy</h3>
                <p className="text-slate-500 font-medium leading-relaxed mb-6">Taste the valley’s soul through salt-butter tea (Jya) and organic honey harvested from the Meola cliffs.</p>
                <ul className="text-[10px] font-black uppercase tracking-widest text-slate-400 space-y-3 border-t border-slate-200 pt-6">
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-blue-500 rounded-full"/> 100% Organic Local Produce</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-blue-500 rounded-full"/> Authentic Tribal Recipes</li>
                </ul>
              </div>

              <div className="reveal-up delay-200 bg-slate-50 p-12 rounded-[3.5rem] border border-slate-100">
                <div className="bg-blue-600 w-16 h-16 rounded-3xl flex items-center justify-center mb-8 text-white shadow-lg">
                  <HeartPulse size={28} />
                </div>
                <h3 className="text-2xl font-[950] uppercase tracking-tighter mb-4 text-slate-950">Glacial Safety</h3>
                <p className="text-slate-500 font-medium leading-relaxed mb-6">Proximity to the Meola Glacier requires expertise. Our guides carry oxygen reserves for all Base Camp attempts.</p>
                <div className="mt-6 bg-slate-950 text-white p-4 rounded-2xl text-[9px] font-black uppercase tracking-[0.2em] text-center">
                    Certified High-Altitude Team
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* 5. ITINERARY SECTION */}
        <section className="max-w-7xl mx-auto px-4 md:px-6 py-20 md:py-32 grid grid-cols-1 lg:grid-cols-12 gap-16 md:gap-24">
          <div className="lg:col-span-8 order-2 lg:order-1 reveal-left">
            <div className="mb-12 md:mb-20">
              <span className="text-blue-600 font-black uppercase tracking-[0.4em] text-[10px]">Strategic Timeline</span>
              <h2 className="text-4xl md:text-[7rem] font-[1000] text-slate-900 uppercase tracking-tighter leading-[0.9] mt-4 mb-6">
                The Expedition <br/><span className="text-blue-600 italic font-serif lowercase tracking-normal">Timeline</span>
              </h2>
            </div>

            <div className="space-y-6">
              {itinerary.map((step) => (
                <div key={step.day} className="group relative pl-8 md:pl-12 pb-10 border-l border-slate-100 last:border-0 reveal-up">
                  <div className="absolute -left-[5.5px] top-0 w-2.5 h-2.5 rounded-full bg-slate-200 group-hover:bg-blue-600 transition-colors duration-500" />
                  <div className="bg-slate-50 p-6 md:p-14 rounded-[2.5rem] md:rounded-[4rem] hover:bg-white border border-transparent hover:border-blue-100 hover:shadow-2xl transition-all duration-700">
                    <div className="flex items-center gap-3 mb-6">
                      <span className="bg-slate-950 text-white px-4 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest">Day 0{step.day}</span>
                      <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{step.subtitle}</span>
                    </div>
                    <h4 className="text-2xl md:text-4xl font-[1000] text-slate-950 uppercase tracking-tighter mb-4">{step.title}</h4>
                    <p className="text-slate-500 text-sm md:text-lg leading-relaxed font-medium mb-8">{step.desc}</p>
                    <div className="flex items-center gap-3 text-slate-900 font-black text-[9px] uppercase tracking-widest bg-white shadow-sm border border-slate-100 px-6 py-3 rounded-2xl w-fit">
                      <MapPin size={12} className="text-blue-500" /> {step.highlight}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Booking Sidebar */}
          <aside className="lg:col-span-4 order-1 lg:order-2">
            <div className="sticky top-24 md:top-32 space-y-8 reveal-right">
              <div className="bg-slate-950 p-10 md:p-14 rounded-[3.5rem] text-white shadow-3xl relative overflow-hidden group">
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-500/20 rounded-full blur-[80px]" />
                <div className="relative z-10">
                  <p className="text-blue-400 font-black uppercase text-[10px] tracking-[0.3em] mb-8 text-center">Batch 2026</p>
                  <div className="flex flex-col items-center mb-10">
                    <span className="text-5xl md:text-7xl font-[1000] tracking-tighter">₹25,000</span>
                    <span className="text-slate-500 font-black uppercase text-[10px] mt-4 tracking-widest">Per Traveler • Local Direct</span>
                  </div>
                  <div className="space-y-5 mb-10 border-t border-white/10 pt-10">
                    {["All-Terrain 4x4 Support", "Dantu Village Homestays", "Inner Line Permits", "Local Rung Guides"].map((item, i) => (
                      <div key={i} className="flex items-center gap-4 text-slate-300">
                        <Check size={14} className="text-blue-500 shrink-0" />
                        <span className="tracking-widest text-[10px] uppercase font-black">{item}</span>
                      </div>
                    ))}
                  </div>
                  <Link href="/booking" className="flex items-center justify-center gap-3 w-full bg-blue-600 text-white py-6 rounded-full font-black text-[11px] uppercase tracking-[0.3em] hover:bg-white hover:text-slate-950 transition-all duration-500">
                    Check Availability <ArrowRight size={16} />
                  </Link>
                </div>
              </div>

              <div className="bg-blue-600 p-10 rounded-[3rem] text-white shadow-xl">
                <Users size={28} className="mb-6 opacity-60" />
                <p className="text-lg leading-snug font-[950] uppercase tracking-tight italic">
                  "GoTrek is owned by locals from Pithoragarh. We don't just visit the valley; we belong to it."
                </p>
              </div>
            </div>
          </aside>
        </section>

        {/* 6. FINAL CTA */}
        <section className="py-24 md:py-40 bg-slate-950 rounded-t-[4rem] md:rounded-t-[6rem] text-center relative overflow-hidden reveal-scale">
          <div className="absolute inset-0 opacity-10 flex items-center justify-center">
              <Mountain size={800} className="text-blue-500 shrink-0" strokeWidth={0.5} />
          </div>
          <div className="relative z-10 px-6">
            <h2 className="text-4xl md:text-[10rem] font-[1000] text-white uppercase tracking-tighter mb-12 leading-[0.8]">
              Stand Beneath <br/> <span className="text-blue-500">The Apex</span>
            </h2>
            <Link href="/booking" className="bg-white text-slate-950 px-12 md:px-24 py-8 rounded-full font-[1000] text-xs md:text-lg uppercase tracking-[0.4em] hover:bg-blue-600 hover:text-white transition-all duration-700 inline-block">
              Secure My 2026 Batch
            </Link>
          </div>
        </section>
      </main>

      <style jsx global>{`
        @keyframes slow-zoom { 0% { transform: scale(1); } 100% { transform: scale(1.15); } }
        .animate-slow-zoom { animation: slow-zoom 30s linear infinite alternate; }
        .reveal-up { opacity: 0; transform: translateY(40px); transition: all 1s cubic-bezier(0.16, 1, 0.3, 1); }
        .reveal-left { opacity: 0; transform: translateX(-40px); transition: all 1s cubic-bezier(0.16, 1, 0.3, 1); }
        .reveal-right { opacity: 0; transform: translateX(40px); transition: all 1s cubic-bezier(0.16, 1, 0.3, 1); }
        .reveal-scale { opacity: 0; transform: scale(0.97); transition: all 1.2s cubic-bezier(0.16, 1, 0.3, 1); }
        .reveal-active { opacity: 1; transform: translate(0) scale(1); }
      `}</style>
    </>
  );
}