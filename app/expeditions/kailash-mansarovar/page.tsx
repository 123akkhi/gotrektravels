"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Moon, ShieldCheck, ClipboardCheck, Timer, Compass, 
  ArrowRight, HeartPulse, MapPin, Coffee, BedDouble, 
  Headphones, Wind, Shirt, Mountain, Utensils, ThermometerSnowflake,
  Star, CheckCircle2, XCircle, ChevronDown, Plus, Minus
} from 'lucide-react';

export default function MansarovarPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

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

  const inclusions = [
    "Tibet Group Visa & Permit Fees",
    "5-Star Stay in Kathmandu (Twin Sharing)",
    "Deluxe Guest Houses in Tibet",
    "Private Kitchen Caravan & Satvik Meals",
    "Oxygen Cylinders & Medical Kit Bag",
    "Certified Sherpa & Bhotiya Guides",
    "All Ground Transfers in Luxury Coach"
  ];

  const exclusions = [
    "International Flight to Kathmandu",
    "Personal Horse/Pony for Parikrama",
    "Travel & Evacuation Insurance",
    "Personal Laundry & Tips",
    "Emergency Rescue Costs"
  ];

  const reviews = [
    { name: "Amitav Ghosh", location: "Mumbai", text: "The spiritual energy at Mansarovar is indescribable. Gotrek handled the Tibet border logistics flawlessly.", rating: 5 },
    { name: "Priya Sharma", location: "Delhi", text: "Safety was my main concern. The O2 checks and the kitchen team were life-savers at 18,000ft.", rating: 5 },
    { name: "Rajesh Iyer", location: "Bangalore", text: "Best decision for 2024 batch. Looking forward to sending my parents with them in 2026.", rating: 5 }
  ];

  const faqs = [
    { q: "What is the age limit for the 2026 Yatra?", a: "The official age bracket is 18 to 70 years. However, a strict medical fitness certificate is mandatory for all pilgrims." },
    { q: "Is the Tibet Group Visa guaranteed?", a: "We handle 100% of the permit paperwork. While subject to embassy regulations, our success rate in 2024-25 was 99%." },
    { q: "Can I do the Parikrama on a horse?", a: "Yes, horses/ponies are available for hire locally in Tibet for Day 1 and Day 3 of the Kora. Day 2 is highly steep." }
  ];

  const batches = [
    { moon: "May Full Moon", date: "May 24 - June 06, 2026", status: "Filling Fast", accent: "bg-indigo-50" },
    { moon: "June Full Moon", date: "June 22 - July 05, 2026", status: "Open", accent: "bg-slate-50" },
    { moon: "July Full Moon", date: "July 21 - Aug 03, 2026", status: "Open", accent: "bg-slate-50" },
    { moon: "Aug Full Moon", date: "Aug 20 - Sept 02, 2026", status: "Limited", accent: "bg-amber-50" },
  ];

  const itinerary = [
    { day: 1, title: "Kathmandu Orientation", subtitle: "Arrival & Briefing", desc: "Team briefing at 1,400m. Distribution of high-altitude kits and document verification for Tibet Group Visa.", highlight: "Gear Check & Briefing" },
    { day: 2, title: "Spiritual Preparation", subtitle: "Pashupatinath Darshan", desc: "Visit the holy Shiva temple for pre-yatra rituals while we process final embassy formalities.", highlight: "Pre-Yatra Rituals" },
    { day: 3, title: "The Tibet Threshold", subtitle: "Border Crossing", desc: "Cross into Kerung. Experience the dramatic shift as we enter the Tibetan plateau landscape.", highlight: "First night in Tibet" },
    { day: 4, title: "Saga Plateau", subtitle: "Acclimatization", desc: "A critical rest day at 4,450m. Oxygen saturation checks and light walks to prepare for the pass.", highlight: "Health Protocol" },
    { day: 5, title: "Mansarovar Arrival", subtitle: "Holy Lake Rituals", desc: "First darshan of the Lake of the Mind. Perform holy rituals and witness the sunset over turquoise waters.", highlight: "Holy Dip & Puja" },
    { day: 6, title: "North Face Trek", subtitle: "Outer Parikrama", desc: "The start of the 52km Kora. Trek to Dirapuk for an intimate view of Kailash's massive North Face.", highlight: "Kora Base" },
    { day: 7, title: "Gateway of Mercy", subtitle: "Dolma La Pass", desc: "Cross the highest point at 18,600ft. A physical and spiritual test leading to emerald Gauri Kund.", highlight: "Summit of Journey" }
  ];

  return (
    <>
      <title>Kailash Mansarovar Yatra 2026 | Full Moon Batches</title>
      
      <main className="bg-white font-sans antialiased overflow-x-hidden">
        
        {/* HERO */}
        <section className="relative min-h-[80vh] flex items-center pt-32 pb-16 px-6 overflow-hidden bg-slate-950">
          <Image 
            src="/gallery/mansarovar.jpg"
            alt="Mount Kailash"
            fill
            priority
            className="object-cover opacity-40 animate-slow-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent z-10" />
          
          <div className="relative max-w-7xl mx-auto w-full z-20 reveal-up">
            <div className="inline-flex items-center gap-2 bg-indigo-500/20 border border-indigo-500/30 px-4 py-2 rounded-full mb-6">
              <span className="h-2 w-2 rounded-full bg-indigo-400 animate-pulse" />
              <span className="text-indigo-300 font-bold uppercase tracking-widest text-[10px]">Expedition 2026</span>
            </div>
            <h1 className="text-4xl md:text-7xl lg:text-8xl font-black text-white uppercase tracking-tight leading-[0.9] mb-6">
              Kailash Mansarovar Yatra <br /> <span className="text-indigo-500 italic font-serif lowercase">2026 booking</span>
            </h1>
            <p className="text-slate-300 text-base md:text-xl max-w-2xl font-medium leading-relaxed opacity-90">
               Kailash Mansarovar Yatra 2026 booking The ultimate 14-day odyssey to the center of the universe. Engineered for safety, layered for the plateau, and spiritually curated.
            </p>
          </div>
        </section>

        {/* LOGISTICS STRIP */}
        <section className="bg-slate-950 py-8 md:py-12 border-y border-white/5 relative z-30">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-6 reveal-scale">
            {[
              { label: "Apex Point", value: "18,600 FT", icon: <Compass size={16}/> },
              { label: "Visa Route", value: "Group Permit", icon: <ShieldCheck size={16}/> },
              { label: "Duration", value: "14 Days", icon: <Timer size={16}/> },
              { label: "Safety", value: "O2 Support", icon: <HeartPulse size={16}/> }
            ].map((stat, i) => (
              <div key={i} className="border-l border-white/10 pl-4">
                <div className="flex items-center gap-2 text-indigo-500 mb-1">
                  {stat.icon}
                  <p className="text-[9px] font-black uppercase tracking-widest">{stat.label}</p>
                </div>
                <p className="text-xl md:text-2xl font-black text-white tracking-tight">{stat.value}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SPIRITUAL OVERVIEW */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-4xl mx-auto px-6 reveal-up">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-12 bg-indigo-600" />
              <p className="text-xs font-black uppercase tracking-[0.3em] text-indigo-600">The Lake of Consciousness</p>
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 uppercase tracking-tight mb-8">
              Where the Mind Meets <span className="text-indigo-600 italic font-serif lowercase">Infinity</span>
            </h2>
            <p className="text-slate-600 text-lg md:text-xl leading-relaxed mb-6">
              Situated at an altitude of 15,015 feet, **Lake Mansarovar** is more than just the highest freshwater body in the world; it is the spiritual crucible of the Tibetan plateau. For the seeker, a holy dip in its crystalline turquoise waters is believed to cleanse the karma of lifetimes. 
            </p>
            <p className="text-slate-500 text-sm md:text-base leading-relaxed">
              Under the light of the full moon, the lake transforms into a mirror for the stars, offering a profound sense of stillness that prepares the pilgrim for the final trek around Mount Kailash.
            </p>
          </div>
        </section>

        {/* BATCHES */}
        <section className="py-16 md:py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="mb-12 reveal-left text-center md:text-left">
              <h2 className="text-3xl md:text-5xl font-black text-slate-900 uppercase tracking-tight mb-4">
                Full Moon <span className="text-indigo-600 italic font-serif lowercase">Batches</span>
              </h2>
              <div className="h-1 w-20 bg-indigo-600 rounded-full mx-auto md:mx-0" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 reveal-up">
              {batches.map((batch, i) => (
                <div key={i} className={`${batch.accent} p-8 rounded-[2.5rem] border border-slate-100 group transition-all`}>
                  <Moon className="text-indigo-600 mb-6" size={20} />
                  <p className="text-indigo-600 font-bold text-[10px] uppercase tracking-widest mb-1">{batch.moon}</p>
                  <h4 className="text-lg font-black text-slate-900 mb-6 leading-tight">{batch.date}</h4>
                  <div className="flex items-center justify-between mt-auto">
                    <span className="text-[9px] font-bold uppercase text-slate-400">{batch.status}</span>
                    <ArrowRight size={14} className="text-indigo-600 group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ITINERARY & PRICING */}
        <section className="max-w-7xl mx-auto px-6 py-16 md:py-24 lg:grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 reveal-left">
            <h3 className="text-3xl md:text-5xl font-black text-slate-900 uppercase tracking-tight mb-12">The <span className="text-indigo-600">Parikrama</span> Path</h3>
            <div className="space-y-6">
              {itinerary.map((step) => (
                <div key={step.day} className="relative pl-6 md:pl-12 pb-10 border-l-2 border-slate-100 last:border-0 reveal-up">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-4 border-indigo-600 z-10" />
                  <div className="bg-slate-50 p-6 md:p-8 rounded-3xl border border-transparent hover:border-indigo-100 transition-all">
                    <div className="flex flex-col md:flex-row gap-4">
                      <div className="text-4xl font-black text-slate-200">0{step.day}</div>
                      <div>
                        <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest mb-2 block">{step.subtitle}</span>
                        <h4 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-2">{step.title}</h4>
                        <p className="text-slate-500 text-sm leading-relaxed mb-4">{step.desc}</p>
                        <div className="inline-flex items-center gap-2 text-[10px] font-bold text-indigo-900 uppercase bg-indigo-100 px-3 py-1.5 rounded-lg">
                          <MapPin size={12} /> {step.highlight}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-4 mt-12 lg:mt-0">
            <div className="lg:sticky lg:top-24 space-y-6 reveal-right">
              <div className="bg-slate-950 p-8 md:p-10 rounded-[2.5rem] text-white shadow-xl">
                <p className="text-indigo-400 font-bold uppercase text-[10px] tracking-widest mb-6 text-center">Investment</p>
                <div className="text-center mb-8">
                  <span className="text-4xl md:text-5xl font-black tracking-tighter">₹2,50,000</span>
                  <p className="text-slate-500 text-[10px] font-bold uppercase mt-2">All-Inclusive Package</p>
                </div>
                <div className="space-y-4 mb-8">
                  {["Tibet Group Visa", "Sherpa Support", "Oxygen Kits", "Medical Gear Bag"].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 text-[10px] uppercase font-bold text-slate-300">
                      <ShieldCheck size={14} className="text-indigo-500" /> {item}
                    </div>
                  ))}
                </div>
                <Link href="/booking" className="flex items-center justify-center gap-2 w-full bg-indigo-600 py-5 rounded-full font-bold text-[11px] uppercase tracking-widest hover:bg-white hover:text-slate-950 transition-all">
                  Apply Now <ArrowRight size={16} />
                </Link>
              </div>

              <div className="bg-indigo-600 p-8 rounded-[2.5rem] text-white">
                <HeartPulse size={24} className="mb-4" />
                <h4 className="font-black uppercase tracking-tight mb-2">Health Notice</h4>
                <p className="text-indigo-100 text-xs leading-relaxed">Ensure a BMI under 27 and start 5km daily walks. High-altitude medical clearance is mandatory for 2026 batches.</p>
              </div>
            </div>
          </aside>
        </section>

        {/* --- ADDED SECTIONS START HERE --- */}

        {/* 1. INCLUSIONS & EXCLUSIONS */}
        <section className="py-16 md:py-24 bg-slate-950 text-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16">
              <div className="reveal-left">
                <h3 className="text-3xl font-black uppercase tracking-tight mb-8 flex items-center gap-3">
                  <CheckCircle2 className="text-indigo-500" /> What's <span className="text-indigo-500">Included</span>
                </h3>
                <div className="grid gap-4">
                  {inclusions.map((item, i) => (
                    <div key={i} className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                      <div className="h-2 w-2 rounded-full bg-indigo-500 mt-2" />
                      <p className="text-sm font-bold text-slate-300 uppercase tracking-wide">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="reveal-right">
                <h3 className="text-3xl font-black uppercase tracking-tight mb-8 flex items-center gap-3">
                  <XCircle className="text-rose-500" /> What's <span className="text-rose-500">Excluded</span>
                </h3>
                <div className="grid gap-4">
                  {exclusions.map((item, i) => (
                    <div key={i} className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                      <div className="h-2 w-2 rounded-full bg-rose-500/50 mt-2" />
                      <p className="text-sm font-bold text-slate-500 uppercase tracking-wide">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. REVIEWS SECTION */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16 reveal-up">
              <h2 className="text-3xl md:text-5xl font-black text-slate-900 uppercase tracking-tight">Pilgrim <span className="text-indigo-600">Testimonials</span></h2>
              <p className="text-slate-500 mt-4 uppercase text-[10px] font-black tracking-widest">Verified 2024-25 Batch Reviews</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {reviews.map((rev, i) => (
                <div key={i} className="reveal-up p-8 rounded-[2.5rem] bg-slate-50 border border-slate-100 flex flex-col">
                  <div className="flex gap-1 mb-6">
                    {[...Array(rev.rating)].map((_, idx) => (
                      <Star key={idx} size={14} className="fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-slate-600 italic mb-8 leading-relaxed">"{rev.text}"</p>
                  <div className="mt-auto">
                    <p className="font-black text-slate-900 uppercase text-xs">{rev.name}</p>
                    <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">{rev.location}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. FAQ SECTION (NOW LAST) */}
        <section className="py-16 md:py-24 bg-slate-50">
          <div className="max-w-3xl mx-auto px-6">
            <div className="text-center mb-16 reveal-up">
              <h2 className="text-3xl md:text-5xl font-black text-slate-900 uppercase tracking-tight">Expedition <span className="text-indigo-600">FAQ</span></h2>
            </div>
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <div key={i} className="reveal-up border border-slate-200 bg-white rounded-2xl overflow-hidden transition-all duration-300">
                  <button 
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full p-6 text-left flex justify-between items-center bg-white hover:bg-slate-50 transition-colors"
                  >
                    <span className="font-black uppercase text-xs tracking-tight text-slate-900">{faq.q}</span>
                    {openFaq === i ? <Minus size={16} /> : <Plus size={16} />}
                  </button>
                  {openFaq === i && (
                    <div className="p-6 bg-white border-t border-slate-100 text-slate-500 text-sm leading-relaxed animate-in fade-in slide-in-from-top-1">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="py-20 md:py-32 text-center bg-slate-950 text-white rounded-t-[3rem] relative overflow-hidden">
          <div className="relative z-10 px-6">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-8">
              The Journey of <br/> <span className="text-indigo-500 italic font-serif lowercase">a Lifetime</span>
            </h2>
            <Link 
              href="/booking" 
              className="bg-white text-slate-950 px-10 py-5 rounded-full font-black text-xs uppercase tracking-widest hover:bg-indigo-600 hover:text-white transition-all inline-block"
            >
              Start Your 2026 Odyssey
            </Link>
          </div>
        </section>
      </main>

      <style jsx global>{`
        @keyframes slow-zoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.05); }
        }
        .animate-slow-zoom { animation: slow-zoom 20s linear infinite alternate; }
        .reveal-up { opacity: 0; transform: translateY(20px); transition: all 0.8s ease-out; }
        .reveal-left { opacity: 0; transform: translateX(-20px); transition: all 0.8s ease-out; }
        .reveal-right { opacity: 0; transform: translateX(20px); transition: all 0.8s ease-out; }
        .reveal-scale { opacity: 0; transform: scale(0.98); transition: all 1s ease-out; }
        .reveal-active { opacity: 1; transform: translate(0) scale(1); }
      `}</style>
    </>
  );
}