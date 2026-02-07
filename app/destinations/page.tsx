"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';

const destinationData = [
  {
    id: "kailash-mansarovar",
    title: "Kailash Mansarovar",
    tagline: "The Ultimate Pilgrimage",
    location: "Ngari Prefecture, Tibet Border",
    image: "/gallery/mansarovar.jpg",
    details: "The most sacred journey on Earth. Circumambulate Mount Kailash and take a holy dip in the serene waters of Lake Mansarovar. A life-changing spiritual quest through the roof of the world.",
    highlights: ["Lake Mansarovar Dip", "Mount Kailash Parikrama", "Dolma La Pass"],
    duration: "14 Days",
    difficulty: "Challenging",
    price: "2,50,000",
    fullItinerary: [
      { day: "Day 1", activity: "Arrival in Kathmandu/Lucknow" },
      { day: "Day 2", activity: "Flight/Drive to Nepalgunj" },
      { day: "Day 3", activity: "Simikot to Hilsa Border Crossing" },
      { day: "Day 4", activity: "Acclimatization in Purang" },
      { day: "Day 5", activity: "Drive to Mansarovar Lake" },
      { day: "Day 6", activity: "Holy Dip & Puja at Mansarovar" },
      { day: "Day 7", activity: "Start Kailash Kora (Yam Dwar)" },
      { day: "Day 8", activity: "Trek to Dirapuk (Views of North Face)" },
      { day: "Day 9", activity: "Cross Dolma La Pass to Zuthulpuk" },
      { day: "Day 10", activity: "Finish Kora & Return to Purang" }
    ]
  },
  {
    id: "adi-kailash",
    title: "Adi Kailash Yatra",
    tagline: "The Spiritual Mirror of Mt. Kailash",
    location: "Kutti Valley, Pithoragarh, Uttarakhand",
    image: "/gallery/adi-kailash.jpg",
    details: "Experience the sacred Adi Kailash Yatra, known as Chhota Kailash. This pilgrimage in the Kumaon Himalayas offers a spiritual journey to Gauri Kund and Parvati Sarovar near the Indo-Tibet border.",
    highlights: ["Gauri Kund", "Parvati Sarovar", "Pithoragarh Heritage"],
    duration: "10 Days",
    difficulty: "Moderate",
    price: "35,000",
    fullItinerary: [
      { day: "Day 1", activity: "Kathgodam to Pithoragarh" },
      { day: "Day 2", activity: "Dharchula Acclimatization" },
      { day: "Day 3", activity: "Inner Line Permit Processing" },
      { day: "Day 4", activity: "Gunji Village Arrival" },
      { day: "Day 5", activity: "Adi Kailash Darshan" },
      { day: "Day 6", activity: "Return to Gunji" }
    ]
  },
  {
    id: "om-parvat",
    title: "Om Parvat Darshan",
    tagline: "The Miracle of Nature",
    location: "Nabhidhang, Uttarakhand",
    image: "/gallery/om-parvat.jpg",
    details: "Om Parvat is a miracle of nature where snow forms the 'OM' symbol naturally. This trek provides a unique view of the sacred peak from Nabhidhang, located at the junction of India, Nepal, and Tibet.",
    highlights: ["Natural OM Symbol", "Nabhidhang Camp", "Indo-Nepal Border"],
    duration: "8 Days",
    difficulty: "Moderate",
    price: "35,000",
    fullItinerary: [
      { day: "Day 1", activity: "Kathgodam to Chaukori" },
      { day: "Day 2", activity: "Drive to Dharchula" },
      { day: "Day 3", activity: "Permit Work" },
      { day: "Day 4", activity: "Drive to Nabhi Village" },
      { day: "Day 5", activity: "Om Parvat Darshan" }
    ]
  },
  {
    id: "darma-valley",
    title: "Darma Valley Trek",
    tagline: "The Hidden Jewel of Kumaon",
    location: "Dharchula Tehsil, Pithoragarh",
    image: "/gallery/darma-valley.jpg",
    details: "The Darma Valley trek in Pithoragarh is famous for its views of the Panchachuli peaks and the unique culture of the Bhotia tribe. Explore Dantu village and the Meola glacier in this pristine Himalayan valley.",
    highlights: ["Panchachuli Views", "Dantu Village", "Dhauli Ganga River"],
    duration: "7 Days",
    difficulty: "Easy to Moderate",
    price: "25,000",
    fullItinerary: [
      { day: "Day 1", activity: "Kathgodam to Pithoragarh" },
      { day: "Day 2", activity: "Drive to Dharchula" },
      { day: "Day 3", activity: "Arrival at Dantu Village" },
      { day: "Day 4", activity: "Panchachuli Base Camp Trek" },
      { day: "Day 5", activity: "Glacier Exploration" }
    ]
  }
];

export default function DestinationsPage() {
  const [activeItinerary, setActiveItinerary] = useState<typeof destinationData[0] | null>(null);

  // --- Animation Logic: Intersection Observer ---
  useEffect(() => {
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-active');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="pt-24 min-h-screen bg-slate-50 selection:bg-amber-500 overflow-x-hidden">
      
      {/* 1. HEADER SECTION (Fades in immediately) */}
      <section className="max-w-7xl mx-auto px-6 py-16 text-center reveal">
        <h1 className="text-5xl md:text-8xl font-black text-slate-900 mb-6 tracking-tighter uppercase leading-none">
          Sacred <span className="text-amber-500">Himalayan</span> <br className="hidden md:block"/> Destinations
        </h1>
        <div className="w-24 h-2 bg-amber-500 mx-auto rounded-full mb-8"></div>
        <p className="text-slate-500 max-w-3xl mx-auto text-lg leading-relaxed font-medium">
          Experience the pinnacle of spiritual trekking. From the world-renowned <span className="text-slate-900 font-bold">Kailash Mansarovar</span> to the hidden gems of <span className="text-slate-900 font-bold">Pithoragarh</span>.
        </p>
      </section>

      {/* 2. DESTINATIONS LIST */}
      <section className="max-w-7xl mx-auto px-6 pb-24 space-y-32 md:space-y-40">
        {destinationData.map((dest, index) => (
          <article 
            key={dest.id} 
            className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center reveal`}
          >
            {/* Image Box with Parallax & Hover Logic */}
            <div className="w-full lg:w-1/2 h-[450px] md:h-[600px] overflow-hidden rounded-[2.5rem] md:rounded-[4rem] shadow-2xl relative group">
              <img 
                src={dest.image} 
                className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110" 
                alt={dest.title} 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="absolute top-6 left-6 bg-amber-500 text-slate-900 px-5 py-2.5 rounded-2xl text-[10px] md:text-xs font-black uppercase tracking-[0.2em] shadow-xl">
                {dest.duration} • {dest.difficulty}
              </div>
              <div className="absolute bottom-8 left-8 bg-white/95 backdrop-blur-md px-5 py-3 rounded-2xl text-slate-900 font-black text-xs uppercase tracking-widest shadow-2xl border border-white/20">
                  📍 {dest.location}
              </div>
            </div>

            {/* Content Box with Staggered Slide */}
            <div className="w-full lg:w-1/2 space-y-8 px-2">
              <div>
                <span className="text-amber-500 font-black uppercase tracking-[0.3em] text-xs mb-2 block">{dest.tagline}</span>
                <h2 className="text-4xl md:text-7xl font-black text-slate-900 uppercase tracking-tighter leading-[0.9]">
                  {dest.title}
                </h2>
              </div>
              
              <p className="text-slate-600 text-lg md:text-xl leading-relaxed font-medium italic border-l-4 border-amber-500 pl-6">
                "{dest.details}"
              </p>
              
              <div className="flex flex-wrap gap-3">
                {dest.highlights.map((h, i) => (
                  <span key={h} className="bg-white text-slate-900 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border border-slate-200 shadow-sm transition-all hover:border-amber-500 hover:text-amber-600">
                    {h}
                  </span>
                ))}
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center gap-8">
                <button 
                  onClick={() => setActiveItinerary(dest)}
                  className="group w-full sm:w-auto bg-slate-900 text-white px-12 py-6 rounded-2xl font-black hover:bg-amber-500 hover:text-slate-900 transition-all shadow-[0_20px_40px_rgba(0,0,0,0.2)] active:scale-95 uppercase tracking-[0.2em] text-xs flex items-center justify-center gap-3"
                >
                  View Full Itinerary
                  <svg className="w-4 h-4 transition-transform group-hover:translate-x-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
                </button>
                <div className="flex items-center gap-4">
                    <div className="w-12 h-px bg-slate-200 hidden sm:block" />
                    <div>
                        <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">Package Starts</p>
                        <p className="text-3xl font-black text-slate-900">₹{dest.price}</p>
                    </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* 3. PERMIT GUIDE SECTION (Dark Themed High Impact) */}
      <section className="reveal bg-slate-900 py-24 md:py-32 text-white relative overflow-hidden">
        {/* Background Decorative Element */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 blur-[120px] rounded-full -mr-48 -mt-48" />
        
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter leading-none">Essential <br/> <span className="text-amber-500">Permit</span> Guide</h2>
              <p className="text-slate-400 text-lg leading-relaxed">Most of our destinations lie in sensitive border zones (Indo-Tibet/Nepal). Our team handles the heavy lifting of paperwork so you can focus on your pilgrimage.</p>
              <div className="grid grid-cols-1 gap-6">
                {[
                  "Inner Line Permit (ILP) Processing",
                  "Medical Fitness Certification",
                  "Tibet Travel Permit (for Mansarovar)",
                  "Liability & Insurance Assistance"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 group">
                    <div className="w-10 h-10 bg-amber-500/20 rounded-xl flex items-center justify-center text-amber-500 font-black group-hover:bg-amber-500 group-hover:text-slate-900 transition-all">0{i+1}</div>
                    <span className="text-sm font-black uppercase tracking-widest text-slate-200">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-slate-800/50 backdrop-blur-xl p-10 md:p-14 rounded-[3rem] border border-white/5 shadow-2xl">
                <h3 className="text-2xl font-black text-amber-500 uppercase mb-8 tracking-widest flex items-center gap-3">
                  <span className="w-8 h-1 bg-amber-500 rounded-full" />
                  Route Map
                </h3>
                <div className="space-y-8">
                  <div className="flex gap-6">
                    <div className="text-amber-500 font-black text-xl">🚂</div>
                    <div>
                      <h4 className="font-black uppercase text-sm tracking-widest text-white mb-1">Via Train</h4>
                      <p className="text-slate-400 text-sm">Kathgodam (KGM) is the nearest railhead.</p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="text-amber-500 font-black text-xl">✈️</div>
                    <div>
                      <h4 className="font-black uppercase text-sm tracking-widest text-white mb-1">Via Flight</h4>
                      <p className="text-slate-400 text-sm">Pantnagar (PGH) or Pithoragarh Airport.</p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="text-amber-500 font-black text-xl">🚗</div>
                    <div>
                      <h4 className="font-black uppercase text-sm tracking-widest text-white mb-1">The Drive</h4>
                      <p className="text-slate-400 text-sm">Scenic 10-12 hour mountain journey to Dharchula.</p>
                    </div>
                  </div>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ITINERARY MODAL (World Class UI) */}
      {activeItinerary && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-xl animate-in fade-in duration-500" onClick={() => setActiveItinerary(null)} />
          <div className="relative bg-white w-full max-w-2xl rounded-[3.5rem] overflow-hidden shadow-2xl animate-in zoom-in slide-in-from-bottom-10 duration-500">
            <div className="bg-amber-500 p-10 flex justify-between items-center">
              <div>
                <h3 className="text-3xl font-[1000] uppercase text-slate-900 tracking-tighter">{activeItinerary.title}</h3>
                <p className="text-slate-900/60 text-[11px] font-black uppercase tracking-[0.2em] mt-1">Expedition Roadmap</p>
              </div>
              <button onClick={() => setActiveItinerary(null)} className="bg-slate-900 text-white p-3 rounded-full hover:rotate-90 transition-all shadow-lg">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12"/></svg>
              </button>
            </div>
            
            <div className="p-10 max-h-[60vh] overflow-y-auto custom-scrollbar bg-white">
              <div className="space-y-10 relative">
                <div className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-slate-100" />
                {activeItinerary.fullItinerary.map((item, i) => (
                  <div key={i} className="relative pl-10 group">
                    <div className="absolute left-0 top-1.5 w-4 h-4 rounded-full bg-white border-4 border-amber-500 group-hover:scale-125 transition-transform z-10" />
                    <p className="text-[10px] font-black text-amber-600 uppercase tracking-[0.2em] mb-1">{item.day}</p>
                    <p className="text-slate-900 font-extrabold text-xl leading-tight group-hover:text-amber-500 transition-colors">{item.activity}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-10 bg-slate-50 border-t border-slate-100">
                <Link 
                  href="/booking" 
                  className="block w-full text-center bg-slate-900 text-white py-6 rounded-2xl font-black uppercase tracking-[0.2em] text-xs hover:bg-amber-500 hover:text-slate-900 transition-all shadow-xl active:scale-95"
                >
                  Talk To Travel Expert Now • ₹{activeItinerary.price}
                </Link>
            </div>
          </div>
        </div>
      )}

      {/* --- GLOBAL STYLES FOR REVEALS --- */}
      <style jsx global>{`
        .reveal {
          opacity: 0;
          transform: translateY(50px);
          transition: all 1.2s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .reveal-active {
          opacity: 1;
          transform: translateY(0);
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #f59e0b;
          border-radius: 10px;
        }
      `}</style>
    </main>
  );
}