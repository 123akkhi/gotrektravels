"use client";
import React, { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Calendar, MapPin, Users, ShieldCheck, Check, X, 
  ArrowRight, HeartPulse, FileText, Utensils,
  Activity, Mountain, Compass, Shield, Info, HelpCircle
} from 'lucide-react';

export default function AdiKailashPage() {
  useEffect(() => {
    const observerOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-scale').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const itinerary = [
    { 
      day: "01", 
      title: "The Sacred Gateways", 
      loc: "Kathgodam — Pithoragarh", 
      metric: "1,645m", 
      desc: "An immersive start at Kainchi Dham, the world-renowned ashram of Neem Karoli Baba, a sanctuary of peace that inspired global leaders. Followed by a spiritual stop at Chitai Golu Devta Temple—the temple of a thousand bells—where we offer a bell to the 'God of Justice' for a safe Himalayan passage." 
    },
    { day: "02", title: "Frontier Corridor", loc: "Pithoragarh — Dharchula", metric: "915m", desc: "Strategic riverside navigation along the Mahakali river bordering Nepal." },
    { day: "03", title: "Permit Clearance", loc: "Inner Line Protocol", metric: "Legal", desc: "Mandatory administrative day for SDM permits and high-altitude medical screening." },
    { day: "04", title: "Vyas Wilderness", loc: "Dharchula — Gunji", metric: "3,200m", desc: "Technical 4x4 expedition through high-altitude canyons and glacial waterfalls." },
    { day: "05", title: "The Sacred Apex", loc: "Adi Kailash — Jolingkong", metric: "4,491m", desc: "Reach the foot of Adi Kailash and the reflective waters of Parvati Kund." },
    { day: "06", title: "Divine Signature", loc: "Om Parvat — Nabhidhang", metric: "4,246m", desc: "Witness the tri-nation peak and the natural snow-formed Om symbol." },
    { day: "07", title: "Expedition Close", loc: "Return — Dharchula", metric: "Descent", desc: "Final valley descent followed by a traditional Kumaoni cultural briefing." }
  ];

  // --- SEO STRUCTURED DATA (JSON-LD) ---
  const schemaData = {
    "@context": "https://schema.org/",
    "@type": "Trip",
    "name": "Adi Kailash & Om Parvat Expedition 2026",
    "description": "7-Day professional expedition to Adi Kailash and Om Parvat. Includes visits to Kainchi Dham and Chitai Golu Devta.",
    "itinerary": itinerary.map(item => ({
      "@type": "ItemList",
      "name": `Day ${item.day}: ${item.title}`,
      "description": item.desc
    })),
    "offers": {
      "@type": "Offer",
      "priceCurrency": "INR",
      "price": "35000",
      "availability": "https://schema.org/InStock",
      "validFrom": "2026-01-01"
    },
    "provider": {
      "@type": "Organization",
      "name": "Gotrek Travels",
      "areaServed": "Kumaon Himalayas"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      <main className="bg-white font-sans antialiased text-slate-900 selection:bg-amber-500 selection:text-slate-950">
        
        {/* --- 1. MINIMALIST HERO --- */}
        <section className="relative h-[80vh] flex items-center px-6 overflow-hidden bg-slate-950">
          <Image 
            src="/gallery/adi-kailash.jpg" 
            alt="Adi Kailash Peak at 14731ft in Pithoragarh Uttarakhand" 
            fill priority className="object-cover opacity-40 animate-slow-zoom" 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/40 to-transparent z-10" />
          
          <div className="relative max-w-7xl mx-auto w-full z-20 reveal-up">
            <div className="flex items-center gap-4 mb-8">
              <span className="h-[1px] w-12 bg-amber-500" />
              <span className="text-amber-500 font-black uppercase tracking-[0.5em] text-[10px]">Expedition Series 2026</span>
            </div>
            <h1 className="text-5xl md:text-8xl font-[1000] text-white uppercase tracking-[-0.04em] leading-none mb-10">
              ADI KAILASH <br/> <span className="text-white/30 tracking-tight font-light italic text-4xl md:text-7xl">& Om Parvat</span>
            </h1>
            <div className="flex flex-wrap gap-4">
               <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-5 py-2.5 rounded-sm backdrop-blur-md">
                  <Activity size={12} className="text-amber-500" />
                  <span className="text-white/60 font-bold uppercase tracking-[0.2em] text-[9px]">Medical Grade Support</span>
               </div>
               <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-5 py-2.5 rounded-sm backdrop-blur-md">
                  <MapPin size={12} className="text-amber-500" />
                  <span className="text-white/60 font-bold uppercase tracking-[0.2em] text-[9px]">Kumaon Frontier</span>
               </div>
            </div>
          </div>
        </section>

        {/* --- 2. EXPEDITION ABOUT (MISSION BRIEFING) --- */}
        <section className="max-w-7xl mx-auto px-6 py-20 md:py-32">
          <div className="grid md:grid-cols-12 gap-12 items-start">
            <div className="md:col-span-4 reveal-left">
              <div className="flex items-center gap-3 mb-6">
                <Info size={14} className="text-amber-600" />
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Expedition Overview</span>
              </div>
              <h2 className="text-3xl font-[1000] uppercase tracking-tighter leading-[0.9] text-slate-900">
                The Chota <br/>Kailash Circuit
              </h2>
            </div>
            <div className="md:col-span-8 reveal-right">
              <p className="text-sm md:text-base text-slate-500 font-medium leading-relaxed max-w-2xl">
                The <strong>Adi Kailash expedition 2026</strong> is a technical high-altitude traverse into the heart of the Kumaon Himalayas. Beyond the physical climb, this journey is a pilgrimage through the spiritual gateways of Uttarakhand. It begins with the tranquil energy of <strong>Kainchi Dham</strong>—the sacred ashram of Neem Karoli Baba—and the legal-spiritual heritage of <strong>Chitai Golu Devta</strong>, known for its thousands of bells representing fulfilled prayers. Reaching an elevation of 14,731ft, the peak serves as a spiritual mirror to the Tibetan Mount Kailash. This journey navigates the ancient Vyas Valley, providing travelers an opportunity to witness the <strong>Om Parvat</strong>, a natural snow-formed 'Om' symbol. Managed by native Kumaoni experts, this journey combines 4x4 frontier logistics with profound cultural heritage.
              </p>
            </div>
          </div>
        </section>

        {/* --- 3. TECHNICAL SPECS GRID --- */}
        <section className="bg-slate-50 border-y border-slate-200">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-px bg-slate-200">
            {[
              { icon: Compass, label: "Logistics", value: "Native 4x4 Fleet" },
              { icon: Mountain, label: "Peak Alt", value: "15,000+ Feet" },
              { icon: Shield, label: "Safety", value: "O2 Monitored" },
              { icon: Users, label: "Management", value: "Direct Native" }
            ].map((spec, i) => (
              <div key={i} className="bg-white p-8 md:p-10 reveal-up">
                <spec.icon size={16} className="text-slate-400 mb-6" />
                <p className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-400 mb-2">{spec.label}</p>
                <p className="text-sm font-black uppercase tracking-widest text-slate-950">{spec.value}</p>
              </div>
            ))}
          </div>
        </section>

        {/* --- 4. ITINERARY & PRICING --- */}
        <section className="max-w-7xl mx-auto px-6 py-24 md:py-32 grid lg:grid-cols-12 gap-20">
          <div className="lg:col-span-8">
            <div className="mb-16 reveal-left">
              <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-amber-600 mb-4">The Technical Path</h2>
              <h3 className="text-3xl md:text-4xl font-[1000] text-slate-900 uppercase tracking-tighter">Expedition Protocol</h3>
            </div>
            <div className="space-y-1">
              {itinerary.map((item) => (
                <article key={item.day} className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 p-6 md:p-10 border-b border-slate-100 hover:bg-slate-50 transition-colors duration-500 reveal-up">
                  <div className="md:col-span-1 flex items-start">
                    <span className="text-xs font-black text-slate-300 group-hover:text-amber-500 transition-colors">{item.day}</span>
                  </div>
                  <div className="md:col-span-8">
                    <p className="text-[9px] font-black uppercase tracking-[0.2em] text-amber-600 mb-2">{item.loc}</p>
                    <h4 className="text-lg font-black uppercase tracking-tight text-slate-950 mb-3">{item.title}</h4>
                    <p className="text-slate-500 text-[13px] leading-relaxed max-w-md font-medium">{item.desc}</p>
                  </div>
                  <div className="md:col-span-3 flex md:justify-end items-start">
                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 border border-slate-200 px-3 py-1.5 rounded-sm bg-white">{item.metric}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-8 reveal-right">
              <div className="bg-slate-950 p-10 md:p-12 rounded-sm text-white relative overflow-hidden">
                <div className="relative z-10">
                  <p className="text-[9px] font-black uppercase tracking-[0.4em] text-amber-500 mb-8">Base Fare</p>
                  <div className="flex items-baseline gap-2 mb-10">
                    <span className="text-5xl font-[1000] tracking-tighter">₹35,000</span>
                    <span className="text-white/30 font-bold text-[10px] uppercase">/ Person</span>
                  </div>
                  <div className="space-y-4 mb-10">
                     {["All Border Permits", "Medical Clearances", "Native Homestays", "4x4 Fleet Support"].map((feat, i) => (
                       <div key={i} className="flex justify-between items-center border-b border-white/5 pb-3">
                          <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/50">{feat}</span>
                          <Check size={10} className="text-amber-500" />
                       </div>
                     ))}
                  </div>
                  <Link href="/contact" className="flex items-center justify-center w-full bg-white text-slate-950 py-5 rounded-sm font-black text-[10px] uppercase tracking-[0.3em] hover:bg-amber-500 transition-all duration-500 shadow-xl">
                    Reserve 2026 Slot <ArrowRight size={14} className="ml-3" />
                  </Link>
                </div>
              </div>
            </div>
          </aside>
        </section>

        {/* --- 5. FAQ (SEO BOOSTER) --- */}
        <section className="max-w-7xl mx-auto px-6 py-20 border-t border-slate-100">
            <div className="flex items-center gap-3 mb-12 reveal-up">
              <HelpCircle size={14} className="text-amber-600" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Common Queries</span>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { q: "Is a passport required for Adi Kailash?", a: "No, Indian citizens only need an Aadhar Card. However, an Inner Line Permit is mandatory, which we facilitate." },
                { q: "What is the best time for Om Parvat?", a: "The 2026 season runs from May to June and September to October for maximum visibility and safety." },
                { q: "What is the age limit for this trek?", a: "Typically 12-65 years. All participants must pass a medical fitness test in Dharchula on Day 3." }
              ].map((faq, i) => (
                <div key={i} className="p-8 border border-slate-100 bg-white hover:border-amber-200 transition-colors reveal-up">
                  <p className="text-[11px] font-black uppercase text-slate-950 mb-3">{faq.q}</p>
                  <p className="text-[12px] font-medium text-slate-500 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
        </section>

        {/* --- 6. PERMIT & MEDICAL PROTOCOL --- */}
        <section className="max-w-7xl mx-auto px-6 py-20 border-t border-slate-100 bg-slate-50/30">
          <div className="reveal-up mb-12">
            <h3 className="text-2xl font-[1000] text-slate-900 uppercase tracking-tighter">Compliance Requirements</h3>
          </div>
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="reveal-left">
              <h4 className="text-[11px] font-black uppercase tracking-widest text-slate-950 mb-6 flex items-center gap-2"><FileText size={14}/> Administrative Docs</h4>
              <table className="w-full text-left">
                <tbody className="divide-y divide-slate-100">
                  {[
                    { name: "Inner Line Permit (ILP)", status: "Issued via SDM Dharchula" },
                    { name: "Valid ID Proof", status: "Aadhar or Passport Only" },
                    { name: "Affidavit", status: "Signed Liability Waiver" }
                  ].map((row, i) => (
                    <tr key={i} className="group">
                      <td className="py-4 text-[11px] font-black text-slate-900 uppercase tracking-tight">{row.name}</td>
                      <td className="py-4 text-[11px] font-medium text-slate-500">{row.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="reveal-right">
              <h4 className="text-[11px] font-black uppercase tracking-widest text-slate-950 mb-6 flex items-center gap-2"><HeartPulse size={14}/> Biometric Checklist</h4>
              <table className="w-full text-left">
                <tbody className="divide-y divide-slate-100">
                  {[
                    { vital: "BP Level", threshold: "Below 140/90 mmHg" },
                    { vital: "Oxygen Saturation", threshold: "Min 90% (At Base Camp)" },
                    { vital: "Physical Fitness", threshold: "MBBS Physician Sign-off" }
                  ].map((row, i) => (
                    <tr key={i} className="group">
                      <td className="py-4 text-[11px] font-black text-slate-900 uppercase tracking-tight">{row.vital}</td>
                      <td className="py-4 text-[11px] font-medium text-slate-500">{row.threshold}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* --- 7. TECHNICAL GEAR (SEO LONG-TAIL) --- */}
        <section className="max-w-7xl mx-auto px-6 py-24 border-t border-slate-100 bg-white">
          <div className="grid lg:grid-cols-12 gap-16">
            <div className="lg:col-span-4 reveal-left">
              <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-amber-600 mb-6 flex items-center gap-2">
                <Mountain size={14}/> Equipment Protocol
              </h3>
              <h4 className="text-3xl font-[1000] text-slate-900 uppercase tracking-tighter leading-none mb-6">
                Alpine <br/>Essentials
              </h4>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest leading-loose">
                Standard 2026 technical requirements for high-altitude Kumaon frontiers.
              </p>
            </div>
            
            <div className="lg:col-span-8 grid md:grid-cols-2 gap-x-12 gap-y-10 reveal-right">
              {[
                { 
                  cat: "Thermal Layering", 
                  items: ["-10°C Grade Down Jacket", "Merino Wool Base Layers", "Windproof Technical Shell"] 
                },
                { 
                  cat: "Footwear & Grip", 
                  items: ["Waterproof Trekking Boots", "Micro-spikes (Seasonal)", "Woolen Expedition Socks"] 
                },
                { 
                  cat: "Personal Med-Kit", 
                  items: ["Diamox (Acclimatization)", "Portable Oximeter", "Sun Protection (SPF 50+)"] 
                },
                { 
                  cat: "Technical Utility", 
                  items: ["30L Daypack with Raincover", "UV Protection Sunglasses", "Insulated Water Flask"] 
                }
              ].map((group, i) => (
                <div key={i} className="space-y-4">
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 border-l-2 border-amber-500 pl-4">
                    {group.cat}
                  </p>
                  <ul className="space-y-2 pl-5">
                    {group.items.map((item, idx) => (
                      <li key={idx} className="text-[12px] font-medium text-slate-500 flex items-center gap-2">
                        <span className="h-1 w-1 bg-slate-300 rounded-full" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- STICKY MOBILE CTA --- */}
        <div className="md:hidden fixed bottom-8 left-6 right-6 z-[100] reveal-up">
           <Link href="/contact" className="flex items-center justify-between bg-slate-950 text-white p-2 pl-8 rounded-sm shadow-2xl">
             <span className="text-[10px] font-black uppercase tracking-[0.3em]">Reserve 2026 Batch</span>
             <div className="bg-white text-slate-950 p-4 rounded-sm"><ArrowRight size={16} /></div>
           </Link>
        </div>

      </main>

      <style jsx global>{`
        .reveal-up { opacity: 0; transform: translateY(30px); transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1); }
        .reveal-left { opacity: 0; transform: translateX(-30px); transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1); }
        .reveal-right { opacity: 0; transform: translateX(30px); transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1); }
        .reveal-visible { opacity: 1; transform: translate(0); }
        @keyframes slow-zoom { 0% { transform: scale(1); } 100% { transform: scale(1.1); } }
        .animate-slow-zoom { animation: slow-zoom 30s ease-in-out infinite alternate; }
      `}</style>
    </>
  );
}