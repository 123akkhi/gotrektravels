"use client";

import React, { useState, useEffect, useTransition } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  Plane, MapPin, Clock, CheckCircle2, ShieldCheck, 
  PlaneTakeoff, Mountain, ArrowRight, Phone,
  Sparkles, Award, Star, Camera, ChevronRight,
  ExternalLink, Users, Globe, Eye, Heart, HelpCircle,
  Zap, AlertCircle, Quote
} from 'lucide-react';

/**
 * GOTREK TRAVELS - AERIAL KAILASH EXPEDITION 2026
 * Features: High-conversion UI, Senior-friendly Comparison, 
 * Dynamic Feature Selector, and WhatsApp Integration.
 */

const experienceFeatures = [
  {
    id: "orbit",
    label: "The Orbit",
    title: "Celestial Flight Path",
    description: "Our chartered aircraft executes a perfect 60-minute orbit at 25,000ft, offering an unobstructed view of Mt. Kailash's South and West faces.",
    icon: <PlaneTakeoff size={18} />,
    image: "/gallery/kailash-view.jpg",
    specs: ["Max Altitude: 25,000 FT", "Orbit Time: 60 Mins", "Oxygen Level: Pressurized"]
  },
  {
    id: "comfort",
    label: "The Comfort",
    title: "Senior-First Design",
    description: "Designed for those who cannot undertake the physical Kora. From luxury coach transfers to 4-star Nepalgunj stays, every step is effortless.",
    icon: <Heart size={18} />,
    image: "/gallery/window.webp",
    specs: ["4-Star Hotel Stay", "AC Luxury Coaches", "Medical Support On-call"]
  },
  {
    id: "vision",
    label: "The Vision",
    title: "Photography Optimized",
    description: "Every passenger is guaranteed a window seat. Aircraft windows are treated with anti-reflective coating for the clearest divine captures.",
    icon: <Camera size={18} />,
    image: "/gallery/window2.webp",
    specs: ["Anti-Glare Glass", "High-Res Opportunity", "Window Seat Guarantee"]
  }
];

const reviews = [
  {
    name: "Dr. Ramesh Iyer",
    location: "Chennai",
    text: "At 72, I thought I'd never see Kailash. This flight made the impossible possible. The window seat view is a blessing.",
    rating: 5
  },
  {
    name: "Meera Deshmukh",
    location: "Mumbai",
    text: "Zero trekking, zero breathing issues. We flew from Nepalgunj and were back for a hot dinner. Highly recommend.",
    rating: 5
  },
  {
    name: "Anil Kapoor",
    location: "Delhi",
    text: "The Pandit ji on board chanting Shiva Chalisa while we orbited... the energy in that cabin was electric.",
    rating: 5
  }
];

const faqs = [
  {
    q: "Is a Passport or Visa required?",
    a: "No. For Indian citizens, an Aadhar card is sufficient as we operate within the Nepalgunj-Lucknow corridor for this specific aerial darshan."
  },
  {
    q: "What is the age limit for this flight?",
    a: "There is no age limit. Our pressurized cabin and medical protocols make this safe for both children and senior citizens."
  },
  {
    q: "Will I get a window seat?",
    a: "Yes. We guarantee every single pilgrim a window seat. Our aircraft is configured specifically for 1-1 seating during the orbit."
  }
];

export default function AerialKailashPage() {
  const [scrolled, setScrolled] = useState(false);
  const [activeFeature, setActiveFeature] = useState(experienceFeatures[0]);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleFeatureSwitch = (feature: typeof experienceFeatures[0]) => {
    startTransition(() => {
      setActiveFeature(feature);
    });
  };

  return (
    <main className="min-h-screen bg-[#fafafa] selection:bg-amber-500 overflow-x-hidden font-sans text-slate-900">
      
      {/* 1. FLOATING ACTION BAR (MOBILE) */}
      <div className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] w-[92%] max-w-md md:hidden transition-all duration-700 ${scrolled ? 'translate-y-0 opacity-100' : 'translate-y-24 opacity-0'}`}>
        <div className="bg-slate-900/95 backdrop-blur-2xl border border-white/10 p-3 rounded-[2rem] flex items-center justify-between gap-4 shadow-2xl">
          <div className="pl-5">
            <span className="text-[9px] font-black text-amber-400 uppercase tracking-widest block mb-0.5">2026 Slots</span>
            <span className="text-xl font-black text-white leading-none">₹70,001</span>
          </div>
          <Link href="/booking" className="bg-amber-500 text-slate-900 px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest active:scale-95 transition-all">
            Book Now
          </Link>
        </div>
      </div>

      {/* 2. HERO SECTION */}
<section className="relative h-[90vh] md:h-[95vh] flex items-center justify-center overflow-hidden bg-slate-950">
  <Image 
    src="/gallery/kailash-view.jpg" 
    alt="Aerial View of Mt Kailash" 
    fill 
    className={`object-cover opacity-50 scale-105 animate-slow-pan transition-opacity duration-1000 ${isPending ? 'opacity-30' : 'opacity-50'}`}
    priority
  />
  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
  
  <div className="relative z-10 text-center px-6 max-w-5xl">
    <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 text-white px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.4em] mb-8 animate-fade-in shadow-xl">
      <Globe size={14} className="text-amber-500" /> Nepalgunj &bull; Mansarovar &bull; Lucknow
    </div>
    
    <h1 className="text-[clamp(2.8rem,10vw,7rem)] font-[1000] text-white uppercase tracking-[-0.05em] leading-[0.85] mb-8 drop-shadow-2xl">
      Aerial <span className="text-amber-500 italic font-serif lowercase tracking-tight">kailash</span> <br/> Expedition
    </h1>
    
    {/* Shortened lead text for better readability */}
    <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto font-medium mb-12 leading-relaxed tracking-wide text-balance px-4">
      The world's most accessible pilgrimage. A 3-day high-altitude aerial orbit designed for all ages, departing from the heart of Uttar Pradesh.
    </p>
    
    <div className="flex flex-wrap justify-center gap-4">
       <div className="bg-white/5 backdrop-blur-md border border-white/10 px-8 py-4 rounded-2xl text-white/90 flex items-center gap-3">
          <Clock size={16} className="text-amber-500" />
          <span className="text-[10px] font-black uppercase tracking-[0.2em]">3 Day Journey</span>
       </div>
       <div className="bg-white/5 backdrop-blur-md border border-white/10 px-8 py-4 rounded-2xl text-white/90 flex items-center gap-3">
          <Mountain size={16} className="text-amber-500" />
          <span className="text-[10px] font-black uppercase tracking-[0.2em]">25,000 FT Orbit</span>
       </div>
    </div>
  </div>
</section>

{/* 2.5 ABOUT THE JOURNEY SECTION */}
<section className="py-24 bg-white border-b border-slate-100">
  <div className="max-w-4xl mx-auto px-6">
    <div className="flex items-center gap-4 mb-8">
      <div className="h-[2px] w-12 bg-amber-500"></div>
      <span className="text-amber-500 text-[10px] font-black uppercase tracking-[0.5em]">The Divine Perspective</span>
    </div>

    <p className="text-slate-600 text-lg md:text-2xl leading-[1.7] font-medium text-pretty first-letter:text-8xl first-letter:font-black first-letter:text-slate-900 first-letter:mr-4 first-letter:float-left first-letter:leading-[0.8] first-letter:mt-2">
      The <span className="text-slate-900 font-bold">Aerial Kailash Expedition</span> redefines the boundaries of spiritual travel, 
      transforming a grueling 14-day trek into a seamless, 3-day celestial odyssey. Departing from the 
      historic heart of Uttar Pradesh, this journey is meticulously engineered for those who carry the 
      devotion for Mahadev in their hearts but find the physical rigors of the traditional Kora out 
      of reach. By bypassing the extreme exhaustion of high-altitude trekking and the complexities 
      of international border crossings, we provide a barrier-free "Darshan" that welcomes every generation.
    </p>

    <div className="grid md:grid-cols-2 gap-10 mt-16 pt-16 border-t border-slate-50">
      <div className="space-y-6">
        <h4 className="text-slate-900 font-black uppercase text-sm tracking-widest flex items-center gap-2">
          <Sparkles className="text-amber-500" size={16}/> Choreographed Spirit
        </h4>
        <p className="text-slate-500 text-sm leading-relaxed">
          Your experience centers around a 60-minute high-altitude orbit at 25,000 feet. From the 
          pressurized comfort of our specialized aircraft, every pilgrim is guaranteed a front-row 
          window seat to witness the staggering South and West faces of Mt. Kailash.
        </p>
      </div>
      <div className="space-y-6">
        <h4 className="text-slate-900 font-black uppercase text-sm tracking-widest flex items-center gap-2">
          <ShieldCheck className="text-amber-500" size={16}/> Inclusive Devotion
        </h4>
        <p className="text-slate-500 text-sm leading-relaxed">
          At GoTrek, we believe that the path to the divine should be defined by your devotion, 
          not your physical endurance. Experience the unreachable, and return with blessings 
          that last a lifetime—all within a single weekend.
        </p>
      </div>
    </div>
  </div>
</section>

      {/* 3. PRICING CARD */}
      <section className="px-6 -mt-16 relative z-30 max-w-5xl mx-auto">
        <div className="bg-white rounded-[3rem] shadow-2xl border border-slate-100 p-8 md:p-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="flex items-center gap-8">
              <div className="w-20 h-20 bg-slate-950 rounded-[2rem] flex items-center justify-center text-amber-500 shadow-2xl rotate-3">
                <Star size={32} fill="currentColor" />
              </div>
              <div>
                <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.4em] mb-2">Introductory Package</p>
                <div className="flex items-baseline gap-3">
                   <h2 className="text-5xl md:text-6xl font-[1000] text-slate-900 tracking-tighter leading-none">₹70,001</h2>
                   <span className="text-slate-400 font-bold text-[11px] uppercase tracking-widest">All Inclusive</span>
                </div>
              </div>
            </div>
            <Link href="/booking" className="group w-full md:w-auto bg-slate-950 text-white px-12 py-6 rounded-2xl font-black text-[11px] uppercase tracking-[0.3em] flex items-center justify-center gap-5 hover:bg-amber-500 hover:text-slate-900 transition-all duration-500 shadow-xl active:scale-95">
              Reserve My Seat <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. EXPERIENCE SELECTOR */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-80 flex lg:flex-col gap-3 overflow-x-auto pb-6 lg:pb-0 scrollbar-hide snap-x">
            {experienceFeatures.map((f) => (
              <button
                key={f.id}
                onClick={() => handleFeatureSwitch(f)}
                className={`flex-shrink-0 snap-center flex items-center gap-5 px-8 py-6 rounded-[2rem] font-black text-[11px] uppercase tracking-widest transition-all duration-500 text-left border-2 ${
                  activeFeature.id === f.id 
                  ? 'bg-slate-950 text-white border-slate-950 shadow-2xl translate-x-2' 
                  : 'bg-white text-slate-400 border-slate-50 hover:border-slate-200'
                }`}
              >
                <span className={`p-2 rounded-lg ${activeFeature.id === f.id ? 'bg-amber-500 text-slate-900' : 'bg-slate-50 text-slate-400'}`}>
                  {f.icon}
                </span>
                {f.label}
              </button>
            ))}
          </div>

          <div key={activeFeature.id} className="flex-1 bg-white border border-slate-100 rounded-[3.5rem] p-10 md:p-16 shadow-sm animate-slide-up flex flex-col xl:flex-row gap-16 overflow-hidden min-h-[500px]">
            <div className="xl:w-1/2 flex flex-col justify-center">
              <span className="text-amber-500 text-[10px] font-black uppercase tracking-[0.5em] mb-6 block">The GoTrek Standard</span>
              <h3 className="text-4xl md:text-6xl font-[1000] text-slate-900 uppercase tracking-tighter leading-[0.9] mb-8">
                {activeFeature.title}
              </h3>
              <p className="text-base md:text-lg text-slate-500 leading-relaxed font-medium mb-10">
                {activeFeature.description}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {activeFeature.specs.map((spec, i) => (
                  <div key={i} className="flex items-center gap-4 text-[11px] font-black uppercase tracking-widest text-slate-500 bg-slate-50 p-4 rounded-xl">
                    <CheckCircle2 size={16} className="text-amber-500" />
                    {spec}
                  </div>
                ))}
              </div>
            </div>
            <div className="xl:w-1/2 relative min-h-[400px] rounded-[3rem] overflow-hidden shadow-2xl rotate-1 group">
               <Image 
                 src={activeFeature.image} 
                 alt={activeFeature.title} 
                 fill 
                 className="object-cover transition-transform duration-1000 group-hover:scale-110" 
               />
            </div>
          </div>
        </div>
      </section>

      {/* 5. COMPARISON SECTION */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-amber-500 text-[11px] font-black uppercase tracking-[0.5em] mb-6 block">The Choice</span>
          <h3 className="text-4xl md:text-6xl font-[1000] uppercase tracking-tighter">Aerial vs. <span className="text-slate-400">Traditional</span></h3>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white border border-slate-200 rounded-[3rem] p-10 opacity-60 hover:opacity-100 transition-opacity">
            <h4 className="text-xl font-black uppercase tracking-widest mb-8 flex items-center gap-3">
              <AlertCircle className="text-slate-400" /> Traditional Trek
            </h4>
            <ul className="space-y-6">
              {["14 - 18 Days Duration", "Age Limit (Usually <70)", "Complex Visa/Permits", "High Physical Fatigue"].map((item, i) => (
                <li key={i} className="flex items-center gap-4 text-sm font-bold text-slate-500">
                  <div className="w-1.5 h-1.5 bg-slate-300 rounded-full" /> {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-slate-950 rounded-[3rem] p-10 text-white shadow-2xl border-t-4 border-amber-500 relative overflow-hidden">
            <Zap className="absolute -right-4 -top-4 w-32 h-32 text-white/5 rotate-12" />
            <h4 className="text-xl font-black uppercase tracking-widest mb-8 flex items-center gap-3">
              <Sparkles className="text-amber-500" /> GoTrek Aerial
            </h4>
            <ul className="space-y-6">
              {["3 Days (Lucknow Return)", "No Age Limit (Seniors)", "No Passport/Visa Required", "Guaranteed Window Seat"].map((item, i) => (
                <li key={i} className="flex items-center gap-4 text-sm font-bold text-white/90">
                  <CheckCircle2 className="text-amber-500" size={18} /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 6. REVIEWS SECTION */}
      <section className="py-32 bg-amber-500">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="text-slate-900">
              <span className="text-[11px] font-black uppercase tracking-[0.5em] mb-4 block opacity-70">Testimonials</span>
              <h3 className="text-5xl md:text-7xl font-[1000] uppercase tracking-tighter leading-none">Voices of <br/> Devotion</h3>
            </div>
            <div className="bg-slate-900 text-white p-8 rounded-3xl hidden md:block">
              <p className="text-4xl font-black italic mb-2">4.9/5</p>
              <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">Avg. Pilgrim Rating</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((rev, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-md border border-white/20 p-10 rounded-[3rem] relative group hover:bg-white transition-all duration-500">
                <Quote className="text-slate-900/10 absolute top-8 right-8 w-12 h-12" />
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" className="text-slate-900" />)}
                </div>
                <p className="text-lg font-bold text-slate-900 mb-8 italic">"{rev.text}"</p>
                <div>
                  <p className="font-black text-[11px] uppercase tracking-widest text-slate-900">{rev.name}</p>
                  <p className="text-[10px] font-bold uppercase text-slate-900/60">{rev.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ SECTION */}
      <section className="py-32 px-6 max-w-4xl mx-auto">
        <div className="text-center mb-20">
          <HelpCircle size={48} className="mx-auto text-amber-500 mb-6" />
          <h3 className="text-4xl font-[1000] uppercase tracking-tighter">Common Questions</h3>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <details key={i} className="group bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm">
              <summary className="flex items-center justify-between p-8 cursor-pointer list-none">
                <span className="font-black text-[11px] uppercase tracking-widest text-slate-900">{faq.q}</span>
                <ChevronRight className="group-open:rotate-90 transition-transform text-amber-500" />
              </summary>
              <div className="px-8 pb-8 text-slate-500 font-medium text-sm border-t border-slate-50 pt-6">
                {faq.a}
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* 8. FINAL CTA */}
      <section className="bg-slate-950 py-40 relative overflow-hidden text-center px-6">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#f59e0b_1.5px,transparent_1.5px)] [background-size:32px_32px]" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-8xl font-[1000] text-white uppercase tracking-tighter mb-12 leading-[0.85]">
            Experience the <br/><span className="text-amber-500 italic font-serif lowercase tracking-tight">unreachable.</span>
          </h2>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link href="/booking" className="bg-amber-500 text-slate-900 px-16 py-6 rounded-2xl font-black text-[12px] uppercase tracking-[0.3em] hover:bg-white transition-all shadow-2xl active:scale-95">
              Secure My Window Seat
            </Link>
            <a href="tel:+917248285767" className="bg-white/10 backdrop-blur-xl border border-white/20 text-white px-16 py-6 rounded-2xl font-black text-[12px] uppercase tracking-[0.3em] flex items-center justify-center gap-3 hover:bg-white/20 transition-all">
              <Phone size={18} /> Talk to Experts
            </a>
          </div>
        </div>
      </section>

      <style jsx global>{`
        @keyframes slow-pan { 
          0% { transform: scale(1.05) translate(0, 0); } 
          100% { transform: scale(1.15) translate(-2%, -1%); } 
        }
        .animate-slow-pan { animation: slow-pan 30s ease-in-out infinite alternate; }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fade-in 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(40px); filter: blur(10px); }
          to { opacity: 1; transform: translateY(0); filter: blur(0); }
        }
        .animate-slide-up { animation: slide-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </main>
  );
}