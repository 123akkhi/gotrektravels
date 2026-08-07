"use client";
import { useState, useTransition } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  Mountain, Calendar, Gauge, ShieldCheck, ArrowRight, 
  Sparkles, Globe, Compass, Info, Wind, Thermometer, 
  AlertTriangle, TrendingUp, Map as MapIcon, Anchor, Layers
} from 'lucide-react';

// --- THE DATA ENGINE (EXPANDED DETAILS) ---
const kailashData = [
  {
    id: "mansarovar",
    title: "Kailash Mansarovar",
    region: "Ngari Prefecture, Tibet",
    elevation: "6,638m (Summit) | 5,640m (Dolma La)",
    difficulty: "Elite / Grade V",
    duration: "14D-13N",
    tagline: "The Axis Mundi of Buddhist & Hindu Cosmology",
    image: "/gallery/mansarovar.jpg", 
    description: "The ultimate pilgrimage. To the north lies the source of the Indus, to the east the Brahmaputra, to the west the Sutlej, and to the south the Karnali. This is the 'Precious Snow Mountain' where time and space are said to converge.",
    permit: "Tibet Entry Permit + Military Area Pass",
    itinerary: ["Lhasa/Kathmandu", "Lake Mansarovar (4,590m)", "Darchen", "Dirapuk (North Face)", "Zuthulpuk via Dolma La"],
    weather: { temp: "-15°C to 10°C", window: "May - June | Sept - Oct", warning: "Extreme UV radiation & hypoxia risk." },
    gear: ["-25°C Sleeping Bag", "Glacier Glasses", "Diamox/Oxygen", "Double-Layer Mountaineering Boots"],
    capacity: 65,
    status: "Filling Fast",
    coordinates: "31.0675° N, 81.3119° E"
  },
  {
    id: "adi-kailash",
    title: "Adi Kailash",
    region: "Byans Valley, Pithoragarh, India",
    elevation: "5,945m",
    difficulty: "High / Grade IV",
    duration: "08D-07N",
    tagline: "The Primordial Abode in the Kumaon Himalayas",
    image: "/gallery/adi-kailash.webp",
    description: "Deep in the Vyas Valley, Adi Kailash stands near the Indo-Tibetan border. It is famous for Om Parvat, where snow settles in the shape of the sacred syllable 'OM'. The trek passes through the historic Silk Road trading outposts.",
    permit: "Inner Line Permit (SDM Dharchula)",
    itinerary: ["Dharchula", "Gunji (Confluence)", "Kala Pani", "Nabhidhang (Om Parvat View)", "Jolingkong"],
    weather: { temp: "-5°C to 15°C", window: "June & September", warning: "Monsoon landslides frequent in July/Aug." },
    gear: ["Heavyweight Thermals", "4-Season Tent", "Trekking Poles", "Water Purification Tabs"],
    capacity: 88,
    status: "Limited Slots",
    coordinates: "30.2522° N, 80.6414° E"
  },
  {
    id: "kinnaur-kailash",
    title: "Kinnaur Kailash",
    region: "Kalpa, Himachal Pradesh, India",
    elevation: "6,050m",
    difficulty: "Strenuous / Grade IV+",
    duration: "07 Days",
    tagline: "The Mythical Peak of the Kinnauras",
    image: "/gallery/kinnaur-kailash.jpg",
    description: "Known for the 79-foot high vertical rock monolith (Shiva Lingam) that changes colors as the sun moves. The trek involves a steep vertical ascent from the banks of the Sutlej River through dense apple orchards into alpine scree.",
    permit: "Local Registration (Reckong Peo)",
    itinerary: ["Shimla", "Reckong Peo", "Tangling Village", "Maling Khata (Base Camp)", "Kailash Peak View"],
    weather: { temp: "0°C to 18°C", window: "July - August", warning: "High risk of rockfall on the final ridge." },
    gear: ["Technical Approach Shoes", "Climbing Helmet", "Light Harness", "Electrolyte Salts"],
    capacity: 40,
    status: "Open",
    coordinates: "31.5300° N, 78.3100° E"
  },
  {
    id: "shrikhand-mahadev",
    title: "Shrikhand Mahadev",
    region: "Kullu District, HP, India",
    elevation: "5,227m",
    difficulty: "Extreme / Grade VI",
    duration: "06 Days",
    tagline: "The Most Rigorous Foot-Pilgrimage",
    image: "/gallery/shrikhand-mahadev.jpg",
    description: "A trek not for the faint-hearted. It traverses through the Great Himalayan National Park, crossing glaciers that never melt. The 75-foot natural rock Shivaling at the summit is surrounded by a kingdom of eternal snow.",
    permit: "Mandatory Health Cert (MBBS)",
    itinerary: ["Jaon", "Thachru (Vertical Ascent)", "Bhim Dwar", "Parvati Bagh", "Summit Push (Midnight Start)"],
    weather: { temp: "-8°C to 12°C", window: "July Only", warning: "Frequent white-outs and blizzard conditions." },
    gear: ["Micro-spikes", "Waterproof Poncho", "Energy Gels", "Emergency Foil Blanket"],
    capacity: 94,
    status: "Last 3 Seats",
    coordinates: "31.5000° N, 77.6333° E"
  },
  {
    id: "manimahesh",
    title: "Manimahesh",
    region: "Bharmour, Chamba, India",
    elevation: "5,653m (Peak) | 3,950m (Lake)",
    difficulty: "Moderate / Grade III",
    duration: "4D-3N Days",
    tagline: "The Sacred Reflection of the Mani",
    image: "/gallery/mani-mahesh.jpg",
    description: "The peak remains unclimbed out of religious reverence. Legend says the 'Mani' (Jewel) on the peak glows at sunrise. The trek follows the Budhil River and terminates at the glacial Manimahesh Lake.",
    permit: "Online Yatra Registration",
    itinerary: ["Bharmour", "Hadsar", "Dhancho (Waterfall)", "Gauri Kund", "Manimahesh Lake"],
    weather: { temp: "2°C to 22°C", window: "August - September", warning: "Crowded during Janmashtami festival." },
    gear: ["Quick-dry Gear", "Comfortable Trekking Boots", "Sunscreen", "Daypack (30L)"],
    capacity: 30,
    status: "Open",
    coordinates: "32.4033° N, 76.6433° E"
  }
];

export default function PanchaKailashPage() {
  const [activeTab, setActiveTab] = useState(kailashData[1]);
  const [isPending, startTransition] = useTransition();

  const WHATSAPP_NUMBER = "91XXXXXXXXXX";

  const triggerWhatsApp = (mode: 'PERMIT' | 'DOSSIER') => {
    const baseUrl = `https://wa.me/${WHATSAPP_NUMBER}`;
    const message = mode === 'PERMIT' 
      ? `Registration Request: *${activeTab.title}* (2026 Batch). Please provide permit requirements for the ${activeTab.region} sector.`
      : `Dossier Request: I require the full technical itinerary and safety manual for *${activeTab.title}*.`;
    window.open(`${baseUrl}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <main className="bg-[#010204] text-white min-h-screen selection:bg-amber-500 selection:text-black font-sans overflow-x-hidden text-[13px]">
      
      {/* --- BACKGROUND --- */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <Image src="/gallery/Panch-Kailash.jpg" alt="Backdrop" fill className="object-cover opacity-30 animate-slow-zoom" priority />
        <div className="absolute inset-0 bg-gradient-to-b from-[#010204]/80 via-transparent to-[#010204]" />
      </div>

      {/* --- HERO --- */}
      <section className="relative h-[80vh] flex items-center justify-center z-10">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-6">
            <Sparkles className="text-amber-500" size={12} />
            <span className="text-[8px] font-black uppercase tracking-[0.5em]">Expedition Protocol 2026</span>
          </div>
          <h1 className="text-6xl md:text-[10rem] font-black uppercase tracking-tighter leading-[0.8] mb-6">
            Pancha <br /> <span className="text-amber-500 italic font-serif tracking-normal lowercase">Kailash</span>
          </h1>
        </div>
      </section>

      {/* --- EXPLORER --- */}
      <section className="relative z-20 pb-32 px-4 max-w-[1600px] mx-auto">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* SIDEBAR */}
          <div className="lg:w-72 w-full space-y-2 lg:sticky lg:top-10">
            <p className="text-slate-500 font-black text-[8px] uppercase tracking-[0.4em] mb-4 ml-2">Mission Selector</p>
            {kailashData.map((item) => (
              <button 
                key={item.id}
                onClick={() => startTransition(() => setActiveTab(item))}
                className={`w-full text-left p-4 rounded-xl transition-all border ${
                  activeTab.id === item.id 
                    ? 'bg-amber-500 border-amber-400 text-black shadow-lg shadow-amber-500/20' 
                    : 'bg-white/5 border-white/5 text-slate-400 hover:bg-white/10'
                }`}
              >
                <p className="text-[7px] font-bold uppercase tracking-widest opacity-60">{item.region.split(',')[0]}</p>
                <h4 className="font-black uppercase text-[11px] tracking-tight">{item.title}</h4>
              </button>
            ))}
          </div>

          {/* CONTENT CARD */}
          <div key={activeTab.id} className="flex-1 bg-white/[0.02] backdrop-blur-3xl border border-white/10 rounded-[2rem] overflow-hidden animate-slide-up shadow-2xl">
            
            <div className="relative h-[400px] overflow-hidden">
              <Image src={activeTab.image} alt={activeTab.title} fill className="object-cover grayscale-[0.3] hover:grayscale-0 transition-all duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#010204] via-transparent to-transparent" />
              <div className="absolute bottom-8 left-10">
                <div className="flex items-center gap-2 mb-2 text-amber-500">
                  <Anchor size={12} />
                  <span className="text-[9px] font-bold tracking-[0.3em] uppercase">{activeTab.coordinates}</span>
                </div>
                <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter">{activeTab.title}</h2>
              </div>
            </div>

            <div className="p-10">
              {/* STATS */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 py-8 border-y border-white/5">
                <Stat icon={<Gauge size={12}/>} label="Grade" value={activeTab.difficulty} />
                <Stat icon={<Mountain size={12}/>} label="Peak" value={activeTab.elevation} />
                <Stat icon={<Calendar size={12}/>} label="Cycle" value={activeTab.duration} />
                <Stat icon={<ShieldCheck size={12}/>} label="Permit" value={activeTab.permit} />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2">
                  <h5 className="text-amber-500 font-black text-[9px] uppercase tracking-[0.4em] mb-4 flex items-center gap-2">
                    <Info size={12} /> Geographical Brief
                  </h5>
                  <p className="text-slate-300 text-lg leading-relaxed mb-10 font-light">
                    {activeTab.description}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                      <div className="flex items-center gap-2 text-amber-500 mb-4 text-[9px] font-bold uppercase tracking-widest"><Wind size={14}/> Environment</div>
                      <div className="space-y-2 text-[11px]">
                        <div className="flex justify-between border-b border-white/5 pb-1"><span className="text-slate-500">Temp Range</span><span>{activeTab.weather.temp}</span></div>
                        <div className="flex justify-between border-b border-white/5 pb-1"><span className="text-slate-500">Optimum Window</span><span>{activeTab.weather.window}</span></div>
                        <p className="text-red-400 text-[10px] mt-2 italic">Note: {activeTab.weather.warning}</p>
                      </div>
                    </div>
                    <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                      <div className="flex items-center gap-2 text-slate-400 mb-4 text-[9px] font-bold uppercase tracking-widest"><Layers size={14}/> Technical Gear</div>
                      <div className="flex flex-wrap gap-2">
                        {activeTab.gear.map((g, i) => (
                          <span key={i} className="px-2 py-1 bg-white/5 rounded text-[9px] text-slate-300 border border-white/10">{g}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* ITINERARY */}
                <div className="bg-black/40 p-8 rounded-3xl border border-white/5">
                  <h5 className="text-[9px] font-bold uppercase tracking-[0.3em] mb-6 flex items-center gap-2"><Compass size={14} /> Mission Route</h5>
                  <div className="space-y-6 relative">
                    <div className="absolute left-[5px] top-2 bottom-2 w-[1px] bg-white/10" />
                    {activeTab.itinerary.map((stop, i) => (
                      <div key={i} className="flex gap-4 relative">
                        <div className="w-[11px] h-[11px] rounded-full bg-amber-500 border-4 border-[#010204] z-10 mt-1" />
                        <div>
                          <p className="text-[8px] text-slate-500 font-bold uppercase">Phase 0{i+1}</p>
                          <p className="text-[11px] font-bold text-slate-200 uppercase tracking-wide">{stop}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* ACTIONS */}
              <div className="mt-16 pt-10 border-t border-white/5 flex flex-wrap gap-4">
                <button 
                  onClick={() => triggerWhatsApp('PERMIT')} 
                  className="bg-amber-500 text-black px-10 py-4 rounded-xl font-black text-[10px] uppercase tracking-[0.3em] hover:bg-white transition-all shadow-xl shadow-amber-500/10"
                >
                  Apply For Permit
                </button>
                <Link 
                  href={`/tours/${activeTab.id}`}
                  className="px-10 py-4 rounded-xl border border-white/10 font-black text-[10px] uppercase tracking-[0.3em] hover:border-amber-500 transition-all flex items-center gap-3"
                >
                  Full Dossier <ArrowRight size={14} className="text-amber-500" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx global>{`
        @keyframes slide-up { from { opacity: 0; transform: translateY(30px); filter: blur(10px); } to { opacity: 1; transform: translateY(0); filter: blur(0); } }
        .animate-slide-up { animation: slide-up 0.6s cubic-bezier(0.2, 1, 0.3, 1) forwards; }
        @keyframes slow-zoom { 0% { transform: scale(1); } 100% { transform: scale(1.1); } }
        .animate-slow-zoom { animation: slow-zoom 30s ease-in-out infinite alternate; }
      `}</style>
    </main>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div>
      <div className="flex items-center gap-2 text-slate-500 font-bold text-[8px] uppercase tracking-widest mb-1">
        {icon} {label}
      </div>
      <div className="text-[12px] font-black uppercase text-white truncate">{value}</div>
    </div>
  );
}