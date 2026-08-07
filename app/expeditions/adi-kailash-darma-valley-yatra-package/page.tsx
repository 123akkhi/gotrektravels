"use client";
import React, { useState } from "react";
import { 
  Calendar, MapPin, Clock, ShieldCheck, ArrowRight, 
  ChevronDown, CheckCircle2, AlertCircle, Compass, 
  Mountain, Phone, Info
} from "lucide-react";

export default function AdiKailashDarmaValleyPage() {
  const [activeTab, setActiveTab] = useState<"overview" | "itinerary" | "inclusions">("overview");
  const [expandedDay, setExpandedDay] = useState<number | null>(0);

  const itinerary = [
    { day: 1, title: "Kathgodam to Dharchula via Almora", desc: "A long, scenic mountain drive tracing the valleys of Kumaon. We cross historic settlements and run along the Kali River before arriving at the border town of Dharchula for an overnight stay." },
    { day: 2, title: "Inner Line Permit & Acclimatization", desc: "A mandatory administrative day in Dharchula to present medical documents and process military Inner Line Permits for both the Vyas and Darma valley sectors." },
    { day: 3, title: "Dharchula to Gunji / Nabi Village (Vyas Valley)", desc: "Navigate rough off-road terrain cut into massive rock faces running parallel to the international border. Cross high-altitude checkpoints to settle in a traditional valley homestay." },
    { day: 4, title: "Sacred Darshan of Adi Kailash & Om Parvat", desc: "Drive up to Jolingkong for an intimate view of the sacred Adi Kailash peak and the mystical Parvati Sarovar. On the return, witness the miraculous snow-formed 'Om' structure on Om Parvat." },
    { day: 5, title: "Gunji to Darma Valley (Dantu / Dugtu Village)", desc: "Backtrack down the valley and branch off into the wild, pristine Darma Valley circuit. Navigate deep gorges along the Dhauliganga River to arrive at Dantu village, sitting directly underneath the Panchachuli massif." },
    { day: 6, title: "Exploration of Darma Valley & Panchachuli Base Glacier", desc: "Spend a mesmerizing day trekking or driving closer to the terminal moraine of the Panchachuli glacier. Experience the raw, untamed culture of the Marchha communities." },
    { day: 7, title: "Darma Valley to Dharchula / Jauljibi", desc: "Begin the return descent out of the high glacial valley, winding down through high-altitude cascading waterfalls and dense pine forests back to lower elevations." },
    { day: 8, title: "Dharchula to Kathgodam Departure", desc: "Final day driving back across the Kumaon highway network to Kathgodam railway station for your onward journey." }
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 font-sans antialiased">
      
      {/* Hero Section */}
      <section className="relative h-[85vh] w-full flex items-end justify-start overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent z-10" />
          <div className="absolute inset-0 bg-neutral-950/20 z-10" />
          <div className="w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neutral-800 via-neutral-950 to-neutral-950 absolute inset-0 z-0 opacity-40" />
          <div className="w-full h-full bg-neutral-900 flex items-center justify-center text-neutral-700">
            <Compass className="w-40 h-40 animate-spin-slow opacity-10" />
          </div>
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 w-full">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wider bg-orange-500/10 text-orange-400 border border-orange-500/20 mb-4 uppercase">
            <Mountain className="w-3.5 h-3.5" /> Extreme Double-Valley Circuit
          </span>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white max-w-5xl uppercase">
            Adi Kailash <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-200 to-white font-light">&amp; Darma Valley</span>
          </h1>
          <p className="mt-4 text-neutral-400 text-lg md:text-xl max-w-2xl font-light">
            An elite overland expedition combining the spiritual sovereignty of Baba Kailash with the raw, glacial isolation of the untamed Darma Valley landscape.
          </p>

          {/* Quick Info Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-8 border-t border-neutral-800 max-w-4xl">
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-orange-400 flex-shrink-0" />
              <div>
                <p className="text-xs text-neutral-500 uppercase tracking-wider">Duration</p>
                <p className="text-sm font-medium text-neutral-200">8 Days / 7 Nights</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-orange-400 flex-shrink-0" />
              <div>
                <p className="text-xs text-neutral-500 uppercase tracking-wider">Start/End</p>
                <p className="text-sm font-medium text-neutral-200">Kathgodam, UK</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Mountain className="w-5 h-5 text-orange-400 flex-shrink-0" />
              <div>
                <p className="text-xs text-neutral-500 uppercase tracking-wider">Max Altitude</p>
                <p className="text-sm font-medium text-neutral-200">14,950 ft (4,557m)</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-orange-400 flex-shrink-0" />
              <div>
                <p className="text-xs text-neutral-500 uppercase tracking-wider">Terrain</p>
                <p className="text-sm font-medium text-neutral-200">Off-Road / Glacial</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Left Column: Tabs & Content */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* Tabs Bar */}
            <div className="flex border-b border-neutral-800 sticky top-0 bg-neutral-950/80 z-30 pt-2">
              {(["overview", "itinerary", "inclusions"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-4 px-6 text-sm font-semibold tracking-wider uppercase border-b-2 transition-all duration-200 ${
                    activeTab === tab 
                      ? "border-orange-500 text-orange-400 bg-neutral-900/40" 
                      : "border-transparent text-neutral-500 hover:text-neutral-300"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Overview Section */}
            {activeTab === "overview" && (
              <div className="space-y-6">
                <h3 className="text-2xl font-bold tracking-tight text-white uppercase">The Ultimate Himalayan Frontier</h3>
                <p className="text-neutral-400 leading-relaxed font-light">
                  Why settle for one valley when you can map two of the most rugged corridors on earth? This combined circuit takes you up the historic Vyas Valley to stand face-to-face with the holy Adi Kailash and the enigmatic Om Parvat, before diving deep into the less-traveled Darma Valley.
                </p>
                <p className="text-neutral-400 leading-relaxed font-light">
                  Darma Valley offers an encounter with pure geographical isolation. Here, you sleep in ancient stone-and-wood villages like Dantu, directly across from the dramatic eastern walls of the five Panchachuli peaks, far away from commercial tourist footprints.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                  <div className="p-4 bg-neutral-900/50 border border-neutral-800 rounded-lg flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-neutral-300"><span className="font-semibold text-white">Dual Valley Access:</span> Complete permits managed for both Vyas and Darma military zones.</p>
                  </div>
                  <div className="p-4 bg-neutral-900/50 border border-neutral-800 rounded-lg flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-neutral-300"><span className="font-semibold text-white">True Off-Road Transport:</span> High-clearance 4x4 vehicles engineered for severe Himalayan tracks.</p>
                  </div>
                </div>
              </div>
            )}

            {/* Itinerary Section */}
            {activeTab === "itinerary" && (
              <div className="space-y-4">
                <h3 className="text-2xl font-bold tracking-tight text-white uppercase mb-6">Expedition Blueprint</h3>
                <div className="space-y-4 border-l-2 border-neutral-800 ml-4 pl-6">
                  {itinerary.map((item, idx) => (
                    <div key={idx} className="relative group">
                      <span className={`absolute -left-[33px] top-1.5 w-4 h-4 rounded-full border-2 transition-colors duration-200 ${expandedDay === idx ? 'bg-orange-500 border-orange-500' : 'bg-neutral-900 border-neutral-700'}`} />
                      
                      <button 
                        onClick={() => setExpandedDay(expandedDay === idx ? null : idx)}
                        className="w-full text-left bg-neutral-900/30 border border-neutral-800 p-4 rounded-lg hover:bg-neutral-900/60 transition duration-200 flex items-center justify-between"
                      >
                        <div>
                          <span className="text-xs font-mono text-orange-400 tracking-widest uppercase block mb-1">Day 0{item.day}</span>
                          <h4 className="font-bold text-white text-base md:text-lg">{item.title}</h4>
                        </div>
                        <ChevronDown className={`w-5 h-5 text-neutral-500 transition-transform duration-300 ${expandedDay === idx ? 'transform rotate-180 text-orange-400' : ''}`} />
                      </button>
                      
                      {expandedDay === idx && (
                        <div className="bg-neutral-900/10 border-x border-b border-neutral-800/80 p-5 rounded-b-lg -mt-1 text-sm text-neutral-400 leading-relaxed font-light">
                          {item.desc}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Inclusions Section */}
            {activeTab === "inclusions" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-emerald-400 font-bold uppercase tracking-wider text-sm mb-4">Expedition Includes</h4>
                  <ul className="space-y-3">
                    {["End-to-end transport from Kathgodam in rugged 4x4s", "Dual-valley Inner Line Permits and processing fees", "Traditional homestays & remote guesthouse accommodations", "Freshly cooked hot vegetarian meals across all valley days", "Expert local navigator and high-altitude field guide"].map((inc, i) => (
                      <li key={i} className="flex gap-2 text-sm text-neutral-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" /> {inc}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-red-400 font-bold uppercase tracking-wider text-sm mb-4">Not Included</h4>
                  <ul className="space-y-3">
                    {["Personal high-altitude clothing and sleeping bags", "Porters or mules for personal luggage handling", "Any emergency extraction, medical expenses, or delays due to weather", "Any items or snacks outside the planned group menu"].map((exc, i) => (
                      <li key={i} className="flex gap-2 text-sm text-neutral-400">
                        <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" /> {exc}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Sticky Booking Widget */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-gradient-to-b from-neutral-900 to-neutral-950 border border-neutral-800 rounded-xl p-6 shadow-2xl space-y-6">
              <div>
                <span className="text-xs font-mono text-neutral-500 uppercase tracking-widest block mb-1">Combined Circuit Price</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-white">₹36,800</span>
                  <span className="text-xs text-neutral-400">/ per person</span>
                </div>
              </div>

              <hr className="border-neutral-800" />

              <div className="space-y-4">
                <div className="p-3 bg-neutral-950 border border-neutral-800 rounded-lg flex items-start gap-3">
                  <Info className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                  <p className="text-xs text-neutral-400 leading-normal">
                    Military clearances for this double-valley crossing require advance document submission. Bookings firmly close <span className="text-neutral-200 font-semibold">18 days prior</span> to departure.
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <a 
                  href="https://wa.me/917617561066" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white font-bold py-3.5 px-4 rounded-lg transition duration-200 text-sm tracking-wide uppercase shadow-lg shadow-orange-500/10"
                >
                  Book Twin Valley Expedition <ArrowRight className="w-4 h-4" />
                </a>
                <a 
                  href="tel:+917617561066" 
                  className="w-full inline-flex items-center justify-center gap-2 bg-neutral-900 border border-neutral-800 hover:bg-neutral-800 text-neutral-200 font-semibold py-3 px-4 rounded-lg transition duration-200 text-sm"
                >
                  <Phone className="w-4 h-4" /> Consult Route Expert
                </a>
              </div>

              <div className="text-center pt-2">
                <p className="text-[11px] font-mono text-neutral-500 tracking-wider">
                  Operated with oxygen canisters and satellite track checkpoints.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}