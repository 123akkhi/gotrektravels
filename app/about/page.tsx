"use client";
import React, { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Target, Heart, ShieldCheck, Mountain, Award, Star, MapPin } from 'lucide-react';

export default function AboutPage() {
  // --- Animation Engine: Intersection Observer ---
  useEffect(() => {
    const observerOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-active');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.reveal-up, .reveal-down, .reveal-left, .reveal-right, .reveal-scale').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <main className="pt-20 min-h-screen bg-white font-sans antialiased overflow-hidden">
        
        {/* 1. HERO SECTION - SEO Focused */}
        <header className="relative bg-slate-950 py-24 md:py-36 px-6 overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
             <div className="absolute bottom-0 left-0 w-full h-96 bg-gradient-to-t from-slate-950 to-transparent z-10" />
             <Mountain size={600} className="absolute -bottom-10 -right-10 text-slate-700 animate-pulse-slow" strokeWidth={0.5} />
          </div>

          <div className="max-w-7xl mx-auto text-center relative z-20">
            <div className="reveal-down inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 px-4 py-2 rounded-full mb-8">
              <MapPin size={14} className="text-amber-500" />
              <span className="text-amber-500 font-black uppercase tracking-[0.3em] text-[10px]">
                Headquartered in Pithoragarh
              </span>
            </div>
            
            <h1 className="reveal-up text-5xl md:text-7xl lg:text-8xl font-[1000] text-white uppercase tracking-tighter leading-tight">
              The Native Pulse of <br /> 
              <span className="text-amber-500 italic font-serif lowercase tracking-normal">Kumaon</span> Expeditions
            </h1>
            <p className="reveal-up mt-8 text-slate-400 max-w-3xl mx-auto text-base md:text-lg font-medium tracking-wide leading-relaxed">
              Gotrek Travels is the region's premier trekking agency, specializing in high-altitude 
              pilgrimages and off-beat Himalayan exploration across the Pithoragarh-Kailash frontier.
            </p>
          </div>
        </header>

        {/* 2. THE LOCAL ADVANTAGE (Brand Story) */}
        <section className="py-20 md:py-32 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
              
              <div className="w-full lg:w-1/2 relative">
                <div className="reveal-left relative aspect-square md:aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl z-10 border-[12px] border-slate-50">
                  <Image 
                    src="/gallery/trek5.jpg" 
                    alt="Gotrek Travels Team - Native Pithoragarh Guides" 
                    fill
                    className="object-cover transition-transform duration-[2s] hover:scale-110"
                  />
                </div>
                
                <div className="reveal-right absolute -bottom-8 -right-4 bg-slate-950 text-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl z-20 max-w-[200px] md:max-w-[280px]">
                  <Star size={24} className="text-amber-500 mb-4" fill="currentColor" />
                  <p className="text-4xl md:text-5xl font-black tracking-tighter leading-none mb-2 text-amber-500">Native</p>
                  <p className="text-[10px] uppercase font-bold tracking-[0.2em] leading-relaxed text-slate-400">
                    Deep-rooted expertise in Adi Kailash & Om Parvat logistics.
                  </p>
                </div>
              </div>

              <article className="w-full lg:w-1/2 space-y-8">
                <div className="reveal-up inline-block px-4 py-1.5 bg-amber-500/10 rounded-lg">
                   <p className="text-amber-600 font-black text-[10px] uppercase tracking-[0.3em]">Our Identity</p>
                </div>
                
                <h2 className="reveal-up text-4xl md:text-6xl font-[1000] text-slate-950 uppercase tracking-tighter leading-tight">
                  Beyond Travel. <br /><span className="text-amber-500">Local Heritage.</span>
                </h2>

                <div className="reveal-up space-y-6 text-slate-600 text-lg leading-relaxed border-l-2 border-amber-500/30 pl-6">
                  <p>
                    <strong>Gotrek Travels</strong> was founded on a simple principle: high-altitude travel shouldn't be managed from a city office. We are a team of native mountaineers and logistics experts who call Pithoragarh home.
                  </p>
                  <p>
                    From managing <strong>Inner Line Permits</strong> to coordinating with border authorities for <strong>Adi Kailash Yatra</strong>, we provide a seamless bridge between modern comfort and rugged Himalayan spirituality. 
                  </p>
                  <p className="italic text-slate-500 font-medium">
                    "We don't just guide you; we introduce you to our ancestors' home."
                  </p>
                </div>

                <div className="reveal-up grid grid-cols-2 gap-8 pt-8 border-t border-slate-100">
                  <div>
                    <p className="text-4xl font-[1000] text-slate-950 tracking-tighter">100%</p>
                    <p className="text-amber-600 text-[9px] uppercase font-black tracking-[0.2em] mt-1">Safety Track Record</p>
                  </div>
                  <div>
                    <p className="text-4xl font-[1000] text-slate-950 tracking-tighter">Native</p>
                    <p className="text-amber-600 text-[9px] uppercase font-black tracking-[0.2em] mt-1">Ground Operations</p>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 3. CORE VALUES - Better Spacing */}
        <section className="py-24 bg-slate-50 relative">
          <div className="max-w-7xl mx-auto px-6 relative z-10 text-center mb-16">
            <h2 className="reveal-up text-3xl md:text-5xl font-black uppercase tracking-tighter text-slate-950">
              Why Expedition With Us?
            </h2>
          </div>

          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { 
                  icon: <ShieldCheck className="text-amber-500" size={32} />, 
                  title: "Strategic Safety", 
                  desc: "Satellite-linked communication and medical oxygen kits are standard on every high-altitude batch." 
                },
                { 
                  icon: <Heart className="text-slate-950" size={32} />, 
                  title: "Local Economy", 
                  desc: "We prioritize homestays and native porters, ensuring your travel helps preserve Kumaoni mountain culture." 
                },
                { 
                  icon: <Target className="text-amber-500" size={32} />, 
                  title: "Expert Logistics", 
                  desc: "Permit clearances and military-zone transit are handled entirely by our in-house administrative team." 
                }
              ].map((card, i) => (
                <div key={i} className={`reveal-up p-10 bg-white rounded-[2.5rem] shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-700 group stagger-${i}`}>
                  <div className="mb-6 transition-transform duration-500 group-hover:scale-110">
                    {card.icon}
                  </div>
                  <h4 className="text-2xl font-black uppercase tracking-tighter mb-4 text-slate-950">{card.title}</h4>
                  <p className="text-slate-500 font-medium text-base leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. FINAL CTA - Refined Scaling */}
        <section className="reveal-scale py-24 md:py-32 bg-amber-500 relative overflow-hidden rounded-t-[3rem] md:rounded-t-[5rem]">
          <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-[1000] uppercase tracking-tighter mb-12 text-slate-950 leading-[0.9]">
              Adventure Awaits <br /> 
              <span className="text-white underline decoration-slate-950 decoration-4">In Our Peaks.</span>
            </h2>
            <Link 
              href="/contact" 
              className="group bg-slate-950 text-white px-12 py-6 rounded-full font-black uppercase tracking-[0.2em] hover:bg-white hover:text-slate-950 transition-all shadow-2xl inline-flex items-center gap-4 text-xs"
            >
              Start Planning
              <Award size={16} className="group-hover:rotate-12 transition-transform" />
            </Link>
          </div>
          <Mountain className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-slate-950/5 w-full h-auto pointer-events-none" size={400} />
        </section>
      </main>

      <style jsx global>{`
        .reveal-up { opacity: 0; transform: translateY(50px); transition: all 1s cubic-bezier(0.16, 1, 0.3, 1); }
        .reveal-down { opacity: 0; transform: translateY(-50px); transition: all 1s cubic-bezier(0.16, 1, 0.3, 1); }
        .reveal-left { opacity: 0; transform: translateX(-50px); transition: all 1s cubic-bezier(0.16, 1, 0.3, 1); }
        .reveal-right { opacity: 0; transform: translateX(50px); transition: all 1s cubic-bezier(0.16, 1, 0.3, 1); }
        .reveal-scale { opacity: 0; transform: scale(0.95); transition: all 1.2s cubic-bezier(0.16, 1, 0.3, 1); }

        .reveal-active { opacity: 1 !important; transform: translate(0) scale(1) !important; }

        .stagger-1 { transition-delay: 0.1s; }
        .stagger-2 { transition-delay: 0.2s; }

        @keyframes pulse-slow {
          0%, 100% { opacity: 0.1; }
          50% { opacity: 0.15; }
        }
        .animate-pulse-slow { animation: pulse-slow 6s ease-in-out infinite; }
      `}</style>
    </>
  );
}