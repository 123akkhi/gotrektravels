"use client";
import React, { useEffect, useState, useTransition } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  Mountain, Clock, Shield, Wind, ChevronDown, 
  MapPin, CheckCircle2, Camera, Thermometer, 
  Sun, CloudSnow, Footprints, Eye, Sparkles,
  Zap, AlertCircle, HelpCircle, Phone, ArrowRight,
  Star
} from 'lucide-react';

export default function MunsyariPage() {
  const [activeDay, setActiveDay] = useState<number | null>(0);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('reveal-active');
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const itinerary = [
    { day: "01", title: "Arrival in Munsyari (Base Camp)", desc: "Reach the 'Little Kashmir'. Acclimatization walk to the ancient Nanda Devi Temple. Evening briefing on high-altitude safety and terrain mapping.", elevation: "2,200m" },
    { day: "02", title: "Trek to Khaliya Top Meadows", desc: "A 6km gradual ascent through dense Rhododendron and Oak forests. Transition from forest cover to sprawling alpine meadows.", elevation: "3,200m" },
    { day: "03", title: "Khaliya Summit & Zero Point", desc: "Push to the highest point for a 360° view of the Kumaon Himalayas including Nanda Devi and Panchachuli. Descent back to Munsyari.", elevation: "3,500m" },
    { day: "04", title: "Birthi Falls & Local Exploration", desc: "Visit the iconic 126m high Birthi Falls. Explore Munsyari's local market for hand-woven Pashmina and organic herbs before departure.", elevation: "1,800m" }
  ];

  return (
    <main className="min-h-screen bg-[#fafafa] font-sans selection:bg-amber-200">
      
      {/* 1. HERO SECTION (Refined) */}
      <section className="relative h-[90vh] md:h-[95vh] flex items-center justify-center overflow-hidden bg-slate-950">
        <Image 
          src="/gallery/khaliya-top.jpg" 
          alt="Panoramic view of Panchachuli peaks" 
          fill 
          className="object-cover opacity-60 scale-105 animate-slow-zoom" 
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
        
        <div className="relative z-10 text-center px-6 max-w-5xl">
          <div className="reveal inline-flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 text-white px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.4em] mb-8 shadow-xl">
            <MapPin size={14} className="text-amber-500" /> Kumaon &bull; Uttarakhand &bull; India
          </div>
          
          <h1 className="reveal text-[clamp(3rem,12vw,8rem)] font-[1000] text-white uppercase tracking-[-0.05em] leading-[0.85] mb-8 drop-shadow-2xl">
            Khaliya Top <span className="text-amber-500 italic font-serif lowercase tracking-tight">trek</span> <br/> 2026
          </h1>
          
          <p className="reveal text-white/80 text-lg md:text-xl max-w-2xl mx-auto font-medium mb-12 leading-relaxed tracking-wide text-balance px-4">
            The crown jewel of Kumaon. A gateway to the 360° Himalayan amphitheater where the peaks feel close enough to touch.
          </p>
          
          <div className="reveal flex flex-wrap justify-center gap-4">
             <div className="bg-white/5 backdrop-blur-md border border-white/10 px-8 py-4 rounded-2xl text-white/90 flex items-center gap-3">
                <Mountain size={16} className="text-amber-500" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em]">3,500M Summit</span>
             </div>
             <div className="bg-white/5 backdrop-blur-md border border-white/10 px-8 py-4 rounded-2xl text-white/90 flex items-center gap-3">
                <Clock size={16} className="text-amber-500" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em]">4 Days Journey</span>
             </div>
          </div>
        </div>
      </section>

      {/* 2.5 ABOUT THE JOURNEY: THE TRANSITION */}
<section className="py-24 bg-white border-b border-slate-100 reveal">
  <div className="max-w-4xl mx-auto px-6">
    <div className="flex items-center gap-4 mb-8">
      <div className="h-[2px] w-12 bg-amber-500"></div>
      <span className="text-amber-500 text-[10px] font-black uppercase tracking-[0.5em]">The Alpine Gateway</span>
    </div>

    <p className="text-slate-600 text-lg md:text-2xl leading-[1.7] font-medium text-pretty first-letter:text-8xl first-letter:font-black first-letter:text-slate-900 first-letter:mr-4 first-letter:float-left first-letter:leading-[0.8] first-letter:mt-2">
      The <span className="text-slate-900 font-bold">Khaliya Top trail</span> is a masterclass in Himalayan biodiversity. 
      The journey begins at Balati Farm, where you enter a world of ancient, twisted **Rhododendron trees** and 
      giant Oaks. As you gain altitude, the air thins and the canopy opens up into the legendary 
      **Khaliya Bugyal**—a high-altitude meadow that stretches toward the horizon like a green velvet 
      carpet. Here, the sheer scale of the Kumaon ranges becomes apparent, offering a silent, 
      uninterrupted dialogue with the peaks of Panchachuli.
    </p>
    
    {/* TREK IMAGE 1: THE FOREST TRAIL */}
    <div className="relative aspect-[21/9] rounded-[2.5rem] overflow-hidden my-16 shadow-2xl group">
      <Image 
        src="/gallery/khaliya-trek.webp" 
        alt="Trekking through Rhododendron forests in Munsyari" 
        fill 
        className="object-cover group-hover:scale-105 transition-transform duration-700" 
      />
      <div className="absolute bottom-6 left-6 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full text-[9px] font-black text-white uppercase tracking-widest">
        Phase 1: The Enchanted Forest (2,500m)
      </div>
    </div>
  </div>
</section>

      {/* 3. CORE CONTENT GRID (Side-by-Side) */}
      <section className="max-w-7xl mx-auto px-6 py-24 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-8 space-y-12">
            {/* ITINERARY */}
            <div className="reveal">
                <h3 className="text-3xl font-black text-slate-900 uppercase tracking-tighter mb-10">The Ascent Path</h3>
                <div className="space-y-4">
                    {itinerary.map((item, i) => (
                    <div key={i} className={`rounded-[2rem] border-2 transition-all duration-500 ${activeDay === i ? 'border-amber-500 bg-white shadow-xl' : 'border-slate-100 bg-white/50'}`}>
                        <button onClick={() => setActiveDay(activeDay === i ? null : i)} className="w-full flex items-center justify-between p-8 text-left">
                        <div className="flex items-center gap-6">
                            <span className={`text-2xl font-black ${activeDay === i ? 'text-amber-500' : 'text-slate-200'}`}>{item.day}</span>
                            <div>
                                <h4 className="text-lg font-black text-slate-900 uppercase tracking-tight">{item.title}</h4>
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{item.elevation} Peak Elevation</span>
                            </div>
                        </div>
                        <ChevronDown className={`transition-transform duration-500 ${activeDay === i ? 'rotate-180 text-amber-500' : 'text-slate-300'}`} />
                        </button>
                        <div className={`overflow-hidden transition-all duration-500 ${activeDay === i ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'}`}>
                        <div className="p-8 pt-0 ml-16 text-slate-500 text-base leading-relaxed border-t border-slate-50 mt-4 pt-6">{item.desc}</div>
                        </div>
                    </div>
                    ))}
                </div>
            </div>

            {/* GEAR SECTION */}
            <div className="bg-slate-950 p-12 md:p-20 rounded-[3.5rem] text-white reveal overflow-hidden relative">
              <Zap className="absolute -right-10 -top-10 w-40 h-40 text-white/5 rotate-12" />
              <h2 className="text-3xl font-black uppercase tracking-tighter mb-12 text-center">Peak <span className="text-amber-500 font-serif lowercase italic">readiness</span> Guide</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
                {[
                    { icon: <Sun />, label: "Base Layers", desc: "Moisture wicking" },
                    { icon: <CloudSnow />, label: "Insulation", desc: "Down Jackets" },
                    { icon: <Footprints />, label: "Footwear", desc: "Ankle Support" },
                    { icon: <Shield />, label: "Protection", desc: "UV/Wind Shield" }
                ].map((gear, i) => (
                    <div key={i} className="text-center group">
                        <div className="w-20 h-20 bg-white/5 rounded-[2rem] flex items-center justify-center mx-auto mb-6 group-hover:bg-amber-500 group-hover:text-slate-900 transition-all border border-white/10">
                            {gear.icon}
                        </div>
                        <h5 className="text-[11px] font-black uppercase tracking-widest mb-2">{gear.label}</h5>
                        <p className="text-[9px] text-slate-500 uppercase tracking-tight">{gear.desc}</p>
                    </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Booking Sidebar (Refined) */}
          <aside className="lg:col-span-4 space-y-8 reveal">
            <div className="sticky top-24 bg-white border border-slate-100 p-10 rounded-[3rem] shadow-2xl">
                <div className="flex justify-between items-start mb-8">
                    <div>
                        <p className="text-amber-600 font-black text-[10px] uppercase tracking-[0.3em] mb-2">Adventure Base</p>
                        <h3 className="text-4xl font-black italic text-slate-900 tracking-tighter">₹17,000</h3>
                    </div>
                    <div className="bg-slate-900 text-white p-3 rounded-2xl rotate-3">
                        <Star size={20} fill="currentColor" className="text-amber-500" />
                    </div>
                </div>
                
                <div className="space-y-5 mb-10">
                {['Trek Permits Included', 'Kumaoni Organic Meals', 'High-Altitude Tents', 'Certified Local Guides'].map((feat) => (
                    <div key={feat} className="flex items-center gap-4 text-[11px] font-black uppercase tracking-wider text-slate-600">
                    <CheckCircle2 className="text-amber-500" size={16} /> {feat}
                    </div>
                ))}
                </div>
                
                <Link href="/booking" className="group block w-full bg-slate-950 text-white text-center py-6 rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-amber-500 hover:text-slate-900 transition-all shadow-xl flex items-center justify-center gap-4">
                Join Expedition <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                </Link>
            </div>

            <div className="bg-amber-500 p-10 rounded-[3rem] text-slate-900 relative overflow-hidden group">
              <Phone className="absolute -right-4 -bottom-4 w-24 h-24 text-slate-900/10 group-hover:scale-110 transition-transform" />
              <h4 className="font-[1000] uppercase tracking-tighter text-2xl mb-4 leading-none">Need Expert <br/>Advice?</h4>
              <p className="text-sm font-bold opacity-80 mb-8 max-w-[200px]">Talk to our Munsyari trek leads for custom winter routes.</p>
              <a href="tel:+917617561066" className="inline-flex items-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-xl font-black text-[10px] uppercase tracking-widest hover:scale-105 transition-all">
                Call Guide
              </a>
            </div>
          </aside>

        </div>
      </section>

      {/* 4. COMPARISON: WINTER VS SUMMER */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-amber-500 text-[11px] font-black uppercase tracking-[0.5em] mb-4 block">Peak Seasons</span>
          <h3 className="text-4xl md:text-6xl font-[1000] uppercase tracking-tighter">Choose Your <span className="text-slate-300">Vibe</span></h3>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white border border-slate-100 rounded-[3rem] p-12 hover:shadow-xl transition-all">
                <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-600 mb-8"><Sun /></div>
                <h4 className="text-2xl font-black uppercase tracking-tight mb-4 text-slate-900">Summer Meadows</h4>
                <p className="text-slate-500 text-sm mb-8">April - June: Sprawling green bugyals, clear blue skies, and blooming rhododendrons. Ideal for beginners.</p>
                <div className="flex items-center gap-3 text-[10px] font-black text-amber-600 uppercase tracking-widest"><Thermometer size={14}/> 10°C to 25°C</div>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-[3rem] p-12 text-white shadow-2xl relative overflow-hidden">
                <CloudSnow className="absolute right-8 top-8 text-white/5 w-24 h-24" />
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-amber-500 mb-8"><CloudSnow /></div>
                <h4 className="text-2xl font-black uppercase tracking-tight mb-4">Winter Snowfall</h4>
                <p className="text-slate-400 text-sm mb-8">Dec - March: A white paradise. Knee-deep snow treks and pristine views of the frozen peaks. Requires technical gear.</p>
                <div className="flex items-center gap-3 text-[10px] font-black text-amber-500 uppercase tracking-widest"><Thermometer size={14}/> -10°C to 5°C</div>
            </div>
        </div>
      </section>

      {/* 3.5 THE ZERO POINT SUMMIT */}
<section className="py-32 bg-slate-50 overflow-hidden">
  <div className="max-w-7xl mx-auto px-6">
    <div className="grid lg:grid-cols-2 gap-16 items-center">
      <div className="reveal">
        <span className="text-amber-500 text-[11px] font-black uppercase tracking-[0.5em] mb-6 block">The Ultimate Peak</span>
        <h2 className="text-5xl md:text-7xl font-[1000] text-slate-900 uppercase tracking-tighter leading-[0.85] mb-8">
          The <span className="italic font-serif text-amber-500 lowercase">zero</span> Point <br/> Experience
        </h2>
        <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
          <p>
            While many stop at the Khaliya Top meadows, the **GoTrek experience** pushes further to the actual **Zero Point (3,500m)**. This is a jagged ridge-line that marks the end of the accessible trail and the beginning of the high-altitude wilderness.
          </p>
          <div className="grid grid-cols-1 gap-4 mt-8">
             <div className="flex items-start gap-4 bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                <Sparkles className="text-amber-500 shrink-0" size={20} />
                <div>
                   <h5 className="font-black text-slate-900 uppercase text-xs tracking-widest mb-1">360° Panorama</h5>
                   <p className="text-sm">From here, you don't just see the peaks; you are surrounded by them. Nanda Devi, Rajramba, and the entire Panchachuli range form a massive white wall in front of you.</p>
                </div>
             </div>
             <div className="flex items-start gap-4 bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                <Camera className="text-amber-500 shrink-0" size={20} />
                <div>
                   <h5 className="font-black text-slate-900 uppercase text-xs tracking-widest mb-1">Photographer's Hour</h5>
                   <p className="text-sm">We timed the Zero Point summit for the "Golden Hour," where the snow on the peaks turns a deep crimson-gold as the sun sets over the Johar Valley.</p>
                </div>
             </div>
          </div>
        </div>
      </div>
      
      {/* TREK IMAGE 2: THE SUMMIT VIEW */}
      <div className="relative aspect-square md:aspect-[4/5] rounded-[4rem] overflow-hidden shadow-[-40px_40px_80px_rgba(0,0,0,0.1)] reveal">
         <Image 
           src="/gallery/zero-point-view.webp" 
           alt="View of Panchachuli from Zero Point Munsyari" 
           fill 
           className="object-cover hover:scale-110 transition-transform duration-[2s]" 
         />
         <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
         <div className="absolute bottom-10 left-10 text-white">
            <p className="text-[10px] font-black uppercase tracking-[0.4em] mb-2 opacity-70">Summit Altitude</p>
            <h4 className="text-5xl font-[1000] tracking-tighter">11,482 FT</h4>
         </div>
      </div>
    </div>
  </div>
</section>

      {/* 5. REFINED FAQ SECTION */}
      <section className="py-32 px-6 max-w-4xl mx-auto reveal">
        <div className="text-center mb-20">
          <HelpCircle size={48} className="mx-auto text-amber-500 mb-6" />
          <h3 className="text-4xl font-[1000] uppercase tracking-tighter">Essential Info</h3>
        </div>
        <div className="space-y-4">
          {[
            { q: "How difficult is the Khaliya Top trek?", a: "It is rated as Moderate. While the climb is steep in sections, the well-marked trail through the forest makes it accessible for fit beginners and families." },
            { q: "Is mobile connectivity available at the top?", a: "Signal is intermittent. You will likely get Jio/Airtel at Munsyari, but once you reach the top, expect a complete digital detox with only emergency range." },
            { q: "What is the best time for photography?", a: "October to November offers the crispest views with minimal haze. For snow lovers, late January provides a dramatic white-out landscape." }
          ].map((faq, i) => (
            <details key={i} className="group bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm">
              <summary className="flex items-center justify-between p-8 cursor-pointer list-none font-black text-[11px] uppercase tracking-widest text-slate-900">
                {faq.q} <ChevronDown className="group-open:rotate-180 transition-transform text-amber-500" />
              </summary>
              <div className="px-8 pb-8 text-slate-500 text-sm leading-relaxed border-t border-slate-50 pt-6">{faq.a}</div>
            </details>
          ))}
        </div>
      </section>

      <style jsx global>{`
        .reveal { opacity: 0; transform: translateY(40px); transition: all 1s cubic-bezier(0.16, 1, 0.3, 1); }
        .reveal-active { opacity: 1; transform: translateY(0); }
        @keyframes slow-zoom { from { transform: scale(1); } to { transform: scale(1.15); } }
        .animate-slow-zoom { animation: slow-zoom 30s linear infinite alternate; }
      `}</style>
    </main>
  );
}