"use client";
import React, { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Mountain, ShieldCheck, Camera, ArrowRight, Zap, MapPin, 
  ShieldAlert, ThermometerSnowflake, HeartPulse, Stethoscope, 
  Wind, Shirt, Footprints, AlertCircle, Compass, Info, CheckCircle2
} from 'lucide-react';

export default function OmParvatPage() {
  useEffect(() => {
    const observerOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-active');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.reveal-up, .reveal-scale, .reveal-left').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const itinerary = [
    { day: 1, title: "Kumaon Gateway", subtitle: "Kathgodam to Pithoragarh", desc: "Ascend through pine forests to the 'Little Kashmir' basecamp.", highlight: "Altitude: 1,600m" },
    { day: 2, title: "Kali Frontier", subtitle: "Drive to Dharchula", desc: "Trace the Indo-Nepal border gorge for military clearances.", highlight: "Permit Verification" },
    { day: 3, title: "The Great Ascent", subtitle: "4x4 to Gunji", desc: "Adrenaline-fueled climb through the Chhialekh hanging meadows.", highlight: "Off-road Excellence" },
    { day: 4, title: "Divine Signature", subtitle: "Darshan at Nabhidhang", desc: "Witness the natural 'ॐ' etched in snow on the black rock face.", highlight: "Peak Point: 14,000ft" }
  ];

  return (
    <>
      <title>Om Parvat 2026 | Full Guide: Gear, Medical & Itinerary</title>
      
      <main className="bg-white font-sans antialiased selection:bg-amber-200 overflow-x-hidden text-slate-900">
        
        {/* 1. CINEMATIC HERO */}
        <section className="relative min-h-[85vh] flex items-center pt-20 pb-16 px-6 bg-slate-950">
          <Image 
            src="/gallery/om-parvat.jpg"
            alt="Om Parvat Peak Darshan 2026"
            fill priority className="object-cover opacity-40 animate-slow-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent z-10" />
          <div className="relative max-w-7xl mx-auto w-full z-20 reveal-up">
            <div className="flex items-center gap-4 mb-6">
              <span className="w-12 h-px bg-amber-500" />
              <span className="text-amber-500 font-bold uppercase tracking-[0.3em] text-xs">Expedition 2026</span>
            </div>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-white uppercase tracking-tight leading-[0.85] mb-8">
              OM <br /> <span className="text-amber-500 italic font-serif lowercase tracking-normal">Parvat</span>
            </h1>
            <p className="text-slate-300 text-lg md:text-xl max-w-xl font-medium border-l-4 border-amber-500 pl-6 opacity-90">
              A sacred journey to 14,000ft where geology meets divinity. Native logistics for a seamless darshan.
            </p>
          </div>
        </section>

        {/* 2. EXPEDITION STATS */}
        <section className="bg-slate-950 py-12 md:py-16 border-y border-white/5 relative z-30">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8 reveal-scale">
            {[
              { label: "Vantage", value: "Nabhidhang", icon: <MapPin size={16}/> },
              { label: "Altitude", value: "14,000 FT", icon: <Mountain size={16}/> },
              { label: "Difficulty", value: "Moderate", icon: <Footprints size={16}/> },
              { label: "Permits", value: "ILP Req.", icon: <ShieldCheck size={16}/> }
            ].map((stat, i) => (
              <div key={i} className="border-l border-white/10 pl-5">
                <div className="flex items-center gap-2 text-amber-500 mb-1">
                  {stat.icon}
                  <p className="text-[10px] font-black uppercase tracking-widest">{stat.label}</p>
                </div>
                <p className="text-xl md:text-2xl font-black text-white">{stat.value}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. OM PARVAT BRIEF & REALITY */}
        <section className="py-20 md:py-32 bg-slate-50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="reveal-up">
                <h2 className="text-4xl md:text-5xl font-black text-slate-900 uppercase tracking-tight mb-8">The Sacred <br/><span className="text-amber-600 italic font-serif lowercase">Geology</span></h2>
                
                {/* BRIEF ABOUT OM PARVAT */}
                <p className="text-slate-700 text-lg mb-6 leading-relaxed font-medium">
                  <strong>Om Parvat</strong> is an extraordinary Himalayan peak situated in the Vyas Valley of the Pithoragarh district, standing at an elevation of approximately 5,590 meters. It is globally renowned for its unique natural phenomenon where the snow deposition on its black rock face forms the sacred syllable <strong>'ॐ' (Om)</strong>. This tri-nation frontier peak, bordering India, Nepal, and Tibet, holds immense spiritual significance as one of the 'Kailash' peaks and is a pinnacle of the 2026 Kumaon pilgrimage circuit.
                </p>

                <p className="text-slate-600 text-base mb-8 leading-relaxed">
                  While primarily a vehicle-based Yatra, reaching the Nabhidhang vantage point involves traversing high-altitude hanging meadows. Physical readiness for rapid elevation gains is essential.
                </p>

                <div className="space-y-4">
                  <div className="flex gap-5 p-6 bg-white rounded-3xl border border-slate-200 shadow-sm">
                    <Zap className="text-amber-500 shrink-0" />
                    <div>
                      <h4 className="font-black text-slate-900 uppercase text-xs tracking-widest mb-1">Altitude Jump</h4>
                      <p className="text-sm text-slate-500">You climb from 2,000ft to 14,000ft in 48 hours. Acclimatization is key.</p>
                    </div>
                  </div>
                  <div className="flex gap-5 p-6 bg-white rounded-3xl border border-slate-200 shadow-sm">
                    <AlertCircle className="text-amber-500 shrink-0" />
                    <div>
                      <h4 className="font-black text-slate-900 uppercase text-xs tracking-widest mb-1">Terrain Check</h4>
                      <p className="text-sm text-slate-500">Expect 6-8 hours of bumpy 4x4 travel. Not recommended for spinal issues.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative aspect-square lg:aspect-[4/5] rounded-[3rem] overflow-hidden reveal-scale shadow-2xl">
                <Image src="/gallery/om-parvat.jpg" fill className="object-cover" alt="Om Parvat Peak View" />
              </div>
            </div>
          </div>
        </section>

        {/* 4. WHAT TO WEAR (ANIMATED GEAR SECTION) */}
        <section className="py-24 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 reveal-up">
              <div className="max-w-xl">
                <h2 className="text-4xl md:text-6xl font-black text-slate-900 uppercase tracking-tight">What to <span className="text-amber-600">Wear</span></h2>
                <p className="text-slate-500 mt-4 font-medium">The Vyas Valley experiences drastic temperature shifts from 25°C to -5°C. Follow the mandatory 3-layer system.</p>
              </div>
              <div className="hidden md:block pb-2">
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-300">Technical Protocol</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* BASE LAYER */}
              <div className="group p-10 rounded-[3rem] bg-indigo-50 border border-indigo-100 hover:bg-indigo-600 transition-all duration-700 reveal-up">
                <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 transition-transform">
                  <Shirt className="text-indigo-600" size={32} />
                </div>
                <h4 className="font-black uppercase text-xl mb-4 group-hover:text-white transition-colors">01. Base Layer</h4>
                <p className="text-sm text-slate-600 group-hover:text-indigo-50 leading-relaxed mb-8 transition-colors">
                  Moisture-wicking thermals (Merino wool or synthetic). This layer prevents sweat from cooling on your skin during rest.
                </p>
                <ul className="space-y-3">
                  {['Thermal Top/Bottom', 'Moisture-wicking Tees', 'Liner Socks'].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-indigo-900/40 group-hover:text-white/60">
                      <CheckCircle2 size={12} /> {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* MID LAYER */}
              <div className="group p-10 rounded-[3rem] bg-amber-50 border border-amber-100 hover:bg-amber-500 transition-all duration-700 reveal-up" style={{transitionDelay: '100ms'}}>
                <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 transition-transform">
                  <Wind className="text-amber-600" size={32} />
                </div>
                <h4 className="font-black uppercase text-xl mb-4 group-hover:text-white transition-colors">02. Insulation</h4>
                <p className="text-sm text-slate-600 group-hover:text-amber-50 leading-relaxed mb-8 transition-colors">
                  Heavy fleece or a 700-fill down jacket. Traps body heat against the Himalayan chill, especially at Nabhidhang.
                </p>
                <ul className="space-y-3">
                  {['Fleece Jacket', 'Down Puffer', 'Woolen Cap'].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-amber-900/40 group-hover:text-white/60">
                      <CheckCircle2 size={12} /> {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* OUTER LAYER */}
              <div className="group p-10 rounded-[3rem] bg-slate-900 hover:bg-slate-800 transition-all duration-700 reveal-up text-white" style={{transitionDelay: '200ms'}}>
                <div className="w-16 h-16 rounded-2xl bg-slate-800 flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 transition-transform">
                  <ThermometerSnowflake className="text-amber-500" size={32} />
                </div>
                <h4 className="font-black uppercase text-xl mb-4 transition-colors">03. Shell</h4>
                <p className="text-sm text-slate-400 group-hover:text-slate-300 leading-relaxed mb-8 transition-colors">
                  Gore-Tex or windproof technical shell. Must be capable of blocking 50km/h freezing winds at the ridge.
                </p>
                <ul className="space-y-3">
                  {['Hard-shell Jacket', 'Waterproof Pants', 'Gore-Tex Boots'].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-white/20 group-hover:text-white/40">
                      <CheckCircle2 size={12} /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 5. ITINERARY & MEDICAL SIDEBAR */}
        <section className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-8 space-y-12 reveal-up">
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 uppercase tracking-tight">The <span className="text-amber-600">Route</span></h2>
            <div className="space-y-6">
              {itinerary.map((step) => (
                <div key={step.day} className="relative pl-10 pb-10 border-l-2 border-slate-100 last:border-0">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-4 border-amber-500 z-10" />
                  <div className="bg-slate-50 p-8 rounded-3xl border border-transparent hover:border-amber-100 transition-all">
                    <span className="text-[10px] font-black bg-amber-100 text-amber-700 px-3 py-1 rounded-full uppercase mb-4 inline-block">Day 0{step.day}</span>
                    <h3 className="text-xl font-black text-slate-900 uppercase mb-2">{step.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed mb-4">{step.desc}</p>
                    <div className="text-[10px] font-bold text-amber-900 uppercase tracking-widest flex items-center gap-2">
                      <Zap size={14} className="text-amber-500" /> {step.highlight}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-8">
            <div className="sticky top-24 space-y-8 reveal-scale">
              {/* MEDICAL PROTOCOL */}
              <div className="bg-slate-950 p-10 rounded-[3rem] text-white shadow-2xl">
                <HeartPulse className="text-amber-500 mb-6" size={32} />
                <h4 className="text-xl font-black uppercase mb-6 tracking-tight">Medical Protocol</h4>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <Stethoscope className="text-slate-500 shrink-0" size={18} />
                    <p className="text-xs text-slate-400">MBBS Fitness Certificate is mandatory for Inner Line Permit (ILP) processing.</p>
                  </div>
                  <div className="flex gap-4">
                    <ShieldAlert className="text-slate-500 shrink-0" size={18} />
                    <p className="text-xs text-slate-400">AMS Alert: We carry oxygen cylinders. Consult your doctor for Diamox.</p>
                  </div>
                </div>
                <div className="mt-8 pt-8 border-t border-white/10">
                  <div className="flex justify-between items-baseline mb-4">
                    <span className="text-4xl font-black tracking-tighter">₹35,000</span>
                    <span className="text-[10px] text-slate-500 uppercase font-bold">Base Cost</span>
                  </div>
                  <Link href="/contact" className="flex items-center justify-center gap-3 w-full bg-amber-500 text-slate-950 py-5 rounded-full font-black text-xs uppercase tracking-widest hover:bg-white transition-all">
                    Reserve 2026 Batch <ArrowRight size={16} />
                  </Link>
                </div>
              </div>

              {/* DOCUMENT CHECKLIST */}
              <div className="bg-amber-50 p-8 rounded-[2.5rem] border border-amber-200">
                <h4 className="font-black text-slate-900 uppercase text-xs tracking-widest mb-6">Required Paperwork</h4>
                <ul className="space-y-4">
                  {["Original Aadhar Card", "4 Passport Photos", "Police Verification", "Blood Group Report"].map((doc, i) => (
                    <li key={i} className="flex justify-between text-[10px] font-bold uppercase text-slate-600 border-b border-amber-200/50 pb-2">
                      <span>{doc}</span>
                      <ShieldCheck size={14} className="text-amber-600" />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </section>

        {/* 6. NATIVE ADVANTAGE */}
        <section className="bg-slate-950 py-24 rounded-t-[4rem] md:rounded-t-[8rem]">
          <div className="max-w-5xl mx-auto px-6 text-center reveal-up">
            <h2 className="text-4xl md:text-7xl font-black text-white uppercase tracking-tight mb-8">
              Native <span className="text-amber-500 italic font-serif lowercase tracking-normal">Logistics</span>
            </h2>
            <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-16 font-medium leading-relaxed">
              Gotrek Travels is the only agency with direct logistical roots in Pithoragarh. We handle your security clearances natively without third-party delays.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-10 bg-white/5 rounded-[3rem] border border-white/10 text-left hover:border-amber-500/50 transition-colors duration-500">
                <Compass className="text-amber-500 mb-4" size={32} />
                <h4 className="text-white font-black uppercase text-lg mb-2">Border Mastery</h4>
                <p className="text-slate-400 text-sm leading-relaxed font-medium">Direct processing of Inner Line Permits at the SDM office and local police stations.</p>
              </div>
              <div className="p-10 bg-white/5 rounded-[3rem] border border-white/10 text-left hover:border-amber-500/50 transition-colors duration-500">
                <Zap className="text-amber-500 mb-4" size={32} />
                <h4 className="text-white font-black uppercase text-lg mb-2">Modified Fleet</h4>
                <p className="text-slate-400 text-sm leading-relaxed font-medium">Our 4x4 vehicles are tuned for the high-altitude, low-oxygen conditions of the Vyas Valley.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <style jsx global>{`
        .reveal-up { opacity: 0; transform: translateY(40px); transition: all 1s cubic-bezier(0.16, 1, 0.3, 1); }
        .reveal-scale { opacity: 0; transform: scale(0.95); transition: all 1.2s cubic-bezier(0.16, 1, 0.3, 1); }
        .reveal-left { opacity: 0; transform: translateX(-40px); transition: all 1s cubic-bezier(0.16, 1, 0.3, 1); }
        .reveal-active { opacity: 1; transform: translate(0) scale(1); }
        .animate-slow-zoom { animation: slow-zoom 30s linear infinite alternate; }
        @keyframes slow-zoom { from { transform: scale(1); } to { transform: scale(1.15); } }
      `}</style>
    </>
  );
}