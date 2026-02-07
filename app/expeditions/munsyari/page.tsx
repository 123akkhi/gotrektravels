"use client";
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  Mountain, Clock, Shield, Wind, ChevronDown, 
  MapPin, CheckCircle2, Camera, Thermometer, 
  Sun, CloudSnow, Footprints, Eye
} from 'lucide-react';

export default function MunsyariPage() {
  const [activeDay, setActiveDay] = useState<number | null>(0);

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
    <main className="min-h-screen bg-white font-sans selection:bg-amber-200 pb-20 md:pb-0">
      
      {/* 1. SEO OPTIMIZED HERO */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <Image 
          src="/gallery/khaliya-top.jpg" 
          alt="Panoramic view of Panchachuli peaks from Khaliya Top, Munsyari" 
          fill 
          className="object-cover scale-105 animate-slow-zoom" 
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-white" />
        
        <div className="relative z-10 text-center px-6 max-w-5xl">
          <div className="reveal inline-flex items-center gap-2 bg-amber-500 text-slate-900 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
            <MapPin size={12} /> Pithoragarh, Uttarakhand
          </div>
          <h1 className="reveal text-6xl md:text-9xl font-[1000] text-white uppercase tracking-tighter leading-none mb-4 drop-shadow-2xl">
            Khaliya Top
          </h1>
          <p className="reveal text-white/90 text-sm md:text-xl font-medium tracking-wide uppercase mb-8 max-w-2xl mx-auto border-t border-white/20 pt-4">
            The Ultimate 360° Himalayan Viewpoint
          </p>
          
          <div className="reveal flex flex-wrap justify-center gap-4">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 px-6 py-3 rounded-2xl flex items-center gap-3">
              <Mountain className="text-amber-400" size={18} />
              <span className="text-white text-xs font-black uppercase tracking-widest">3,500m Altitude</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/20 px-6 py-3 rounded-2xl flex items-center gap-3">
              <Footprints className="text-amber-400" size={18} />
              <span className="text-white text-xs font-black uppercase tracking-widest">Moderate Grade</span>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce text-white/50">
          <ChevronDown size={32} />
        </div>
      </section>

      {/* 2. CORE CONTENT GRID */}
      <section className="max-w-7xl mx-auto px-6 -mt-24 relative z-20 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <div className="lg:col-span-8 space-y-12">
            
            {/* SEO Text Section */}
            <article className="bg-white p-10 md:p-16 rounded-[3rem] shadow-xl border border-slate-100 reveal">
              <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter mb-6">
                Trek Through the <span className="text-amber-500 italic font-serif lowercase tracking-normal">hidden</span> Paradise
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-8">
                Khaliya Top is not just a trek; it is a gateway to the giants. Located in the <strong>Munsyari</strong> region of Uttarakhand, this trek is famous for providing one of the most accessible views of the <strong>Panchachuli peaks, Nanda Devi, Rajramba, and Hardeol</strong>. 
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                <div className="flex gap-4 p-6 bg-slate-50 rounded-3xl border border-slate-100">
                  <Eye className="text-amber-500 shrink-0" />
                  <div>
                    <h5 className="font-black text-slate-900 uppercase text-xs tracking-widest mb-1">The View</h5>
                    <p className="text-xs text-slate-500">Witness the sun rising behind the five peaks of Panchachuli.</p>
                  </div>
                </div>
                <div className="flex gap-4 p-6 bg-slate-50 rounded-3xl border border-slate-100">
                  <Wind className="text-amber-500 shrink-0" />
                  <div>
                    <h5 className="font-black text-slate-900 uppercase text-xs tracking-widest mb-1">The Terrain</h5>
                    <p className="text-xs text-slate-500">Dense forest trails opening into massive alpine bugyals (meadows).</p>
                  </div>
                </div>
              </div>

              {/* ITINERARY */}
              <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-8">Detailed Itinerary</h3>
              <div className="space-y-4">
                {itinerary.map((item, i) => (
                  <div key={i} className={`rounded-3xl border-2 transition-all duration-500 ${activeDay === i ? 'border-amber-500 bg-amber-50/30' : 'border-slate-50 bg-white'}`}>
                    <button onClick={() => setActiveDay(activeDay === i ? null : i)} className="w-full flex items-center justify-between p-6 text-left">
                      <div className="flex items-center gap-6">
                        <span className={`text-2xl font-black ${activeDay === i ? 'text-amber-500' : 'text-slate-200'}`}>{item.day}</span>
                        <h4 className="text-lg font-black text-slate-900 uppercase tracking-tight">{item.title}</h4>
                      </div>
                      <ChevronDown className={`transition-transform duration-500 ${activeDay === i ? 'rotate-180 text-amber-500' : 'text-slate-300'}`} />
                    </button>
                    <div className={`overflow-hidden transition-all duration-500 ${activeDay === i ? 'max-h-48' : 'max-h-0'}`}>
                      <div className="p-6 pt-0 ml-16 text-slate-500 text-sm leading-relaxed">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </article>

            {/* GEAR & CLOTHING GUIDE (Interactive Icons) */}
            <div className="bg-slate-950 p-10 md:p-16 rounded-[3rem] text-white reveal">
              <h2 className="text-3xl font-black uppercase tracking-tighter mb-10 text-center">Trek <span className="text-amber-500 font-serif lowercase italic">essentials</span> & Gear</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                <div className="text-center group">
                  <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-amber-500 group-hover:text-slate-900 transition-all">
                    <Sun size={28} />
                  </div>
                  <h5 className="text-[10px] font-black uppercase tracking-widest mb-2">Base Layers</h5>
                  <p className="text-[9px] text-slate-400 leading-tight uppercase">Quick-dry T-shirts & thermals for night.</p>
                </div>
                <div className="text-center group">
                  <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-amber-500 group-hover:text-slate-900 transition-all">
                    <CloudSnow size={28} />
                  </div>
                  <h5 className="text-[10px] font-black uppercase tracking-widest mb-2">Insulation</h5>
                  <p className="text-[9px] text-slate-400 leading-tight uppercase">Heavy down jacket (Required even in May).</p>
                </div>
                <div className="text-center group">
                  <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-amber-500 group-hover:text-slate-900 transition-all">
                    <Footprints size={28} />
                  </div>
                  <h5 className="text-[10px] font-black uppercase tracking-widest mb-2">Footwear</h5>
                  <p className="text-[9px] text-slate-400 leading-tight uppercase">High-ankle boots with deep lugs.</p>
                </div>
                <div className="text-center group">
                  <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-amber-500 group-hover:text-slate-900 transition-all">
                    <Shield size={28} />
                  </div>
                  <h5 className="text-[10px] font-black uppercase tracking-widest mb-2">Outer Shell</h5>
                  <p className="text-[9px] text-slate-400 leading-tight uppercase">Windcheater & Rain poncho.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Booking Sidebar */}
          <aside className="lg:col-span-4 space-y-8 reveal">
            <div className="sticky top-24 bg-white border-2 border-slate-900 p-10 rounded-[3rem] shadow-2xl overflow-hidden group">
               <div className="relative z-10">
                  <p className="text-amber-600 font-black text-[10px] uppercase tracking-[0.3em] mb-4">Package Cost</p>
                  <div className="flex items-baseline gap-2 mb-8">
                    <span className="text-5xl font-black italic text-slate-900">₹12,500</span>
                    <span className="text-slate-400 text-xs font-bold">/ person</span>
                  </div>
                  <div className="space-y-4 mb-10 text-slate-700">
                    {['Certified Trek Leaders', 'High-Altitude Tents', 'Organic Kumaoni Food', 'Inner Line Permits'].map((feat) => (
                      <div key={feat} className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-wider">
                        <CheckCircle2 className="text-green-500" size={14} /> {feat}
                      </div>
                    ))}
                  </div>
                  <Link href="/booking" className="block w-full bg-slate-900 text-white text-center py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-amber-500 hover:text-slate-900 transition-all shadow-lg">
                    Request Itinerary
                  </Link>
               </div>
            </div>

            <div className="bg-amber-500 p-8 rounded-[3rem] text-slate-900">
              <h4 className="font-black uppercase tracking-tighter text-xl mb-4">Need Help?</h4>
              <p className="text-sm font-bold opacity-80 mb-6">Talk to our Munsyari expert for customized winter snow treks.</p>
              <a href="tel:+917248285767" className="flex items-center justify-center gap-3 bg-slate-900 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest">
                Call Now
              </a>
            </div>
          </aside>

        </div>
      </section>

      {/* 4. VISUAL SEO FOOTER SECTION */}
      <section className="bg-slate-50 py-24 px-6">
        <div className="max-w-4xl mx-auto text-center reveal">
           <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter mb-8 italic">The <span className="text-amber-500">View</span> from the Top</h2>
           <p className="text-slate-500 leading-relaxed mb-12">
             From the Khaliya Top Zero Point, the peaks feel close enough to touch. On a clear day, you can see the trail leading into the Milam Glacier and the borders of Tibet. It is a photographer's sanctuary and a trekker's spiritual home.
           </p>
           <div className="relative aspect-video rounded-[3rem] overflow-hidden shadow-2xl">
              <Image src="/gallery/khaliya-top.jpg" alt="Sunrise over Panchachuli Range" fill className="object-cover" />
           </div>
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