"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Calendar, MapPin, Clock, ShieldCheck, ArrowRight,  
  ChevronDown, CheckCircle2, AlertCircle, Compass, 
  Mountain, Phone, Info
} from "lucide-react";

export default function AdiKailashMunsyariPage() {
  const [activeTab, setActiveTab] = useState<"overview" | "itinerary" | "inclusions">("overview");
  const [expandedDay, setExpandedDay] = useState<number | null>(0);

  const itinerary = [
    { day: 1, title: "Kathgodam to Dharchula via Almora", desc: "Scenic drive along the valleys of Kumaon, passing through historical towns and stopping for traditional local lunch. Stay at a guest house in Dharchula." },
    { day: 2, title: "Acclimatization & Inner Line Permit Formalities", desc: "A mandatory rest and administrative day in Dharchula to secure military permits for the high-altitude border zone." },
    { day: 3, title: "Dharchula to Gunji / Nabi Village", desc: "Drive along the ferocious Kali River, crossing off-road terrain into the high Himalayan valleys. Stay in traditional homestays." },
    { day: 4, title: "Sacred Darshan of Adi Kailash & Parvati Sarovar", desc: "Trek/drive to Jolingkong for a breathtaking view of Adi Kailash (Baba Kailash). Visit the sacred Parvati Sarovar and Om Parvat viewpoint." },
    { day: 5, title: "Gunji to Munsyari via Jauljibi", desc: "Descend from the high border tracks and drive toward the pristine alpine country of Munsyari, the gateway to the Panchachuli peaks." },
    { day: 6, title: "Munsyari Exploration & Khaliya Top Trek", desc: "Acclimatize among alpine meadows. Opt for a day trek to Khaliya Top for a massive 360-degree panorama of snow-capped peaks." },
    { day: 7, title: "Munsyari to Kathgodam Departure", desc: "Drive back through the winding mountain highways, capturing final views of the Kumaon ranges before catching your evening train/ride." }
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 font-sans antialiasedSelection">
      
      {/* Hero Section */}
      <section className="relative h-[85vh] w-full flex items-end justify-start overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent z-10" />
          <div className="absolute inset-0 bg-neutral-950/20 z-10" />
          <div className="w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neutral-800 via-neutral-950 to-neutral-950 absolute inset-0 z-0 opacity-40" />
          {/* Replace src with your high-res background image */}
          <div className="w-full h-full bg-neutral-900 flex items-center justify-center text-neutral-700">
            <Compass className="w-40 h-40 animate-spin-slow opacity-10" />
          </div>
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 w-full">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wider bg-orange-500/10 text-orange-400 border border-orange-500/20 mb-4 uppercase">
            <Mountain className="w-3.5 h-3.5" /> Premium Expedition Circuit
          </span>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white max-w-4xl uppercase">
            Adi Kailash Yatra <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-200 to-white font-light">&amp; Munsyari</span>
          </h1>
          <p className="mt-4 text-neutral-400 text-lg md:text-xl max-w-2xl font-light">
            Journey deep into the sacred Vyas Valley to witness the majestic Om Parvat and Adi Kailash, paired with the alpine grandeur of Munsyari's Panchachuli range.
          </p>

          {/* Quick Info Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-8 border-t border-neutral-800 max-w-4xl">
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-orange-400 flex-shrink-0" />
              <div>
                <p className="text-xs text-neutral-500 uppercase tracking-wider">Duration</p>
                <p className="text-sm font-medium text-neutral-200">7 Days / 6 Nights</p>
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
                <p className="text-xs text-neutral-500 uppercase tracking-wider">Grade</p>
                <p className="text-sm font-medium text-neutral-200">Strenuous / Rugged</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Left Column: Details & Itinerary */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* Custom Navigation Tabs */}
            <div className="flex border-b border-neutral-800 sticky top-0 bg-neutral-950/80 backdrop-blur-md z-30 pt-2">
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

            {/* Overview Tab Content */}
            {activeTab === "overview" && (
              <div className="space-y-6 animate-fadeIn">
                <h3 className="text-2xl font-bold tracking-tight text-white uppercase">The Sacred Mountain Circuit</h3>
                <p className="text-neutral-400 leading-relaxed font-light">
                  This unique expedition weaves together spiritual devotion and extreme Himalayan adventure. Skirting close to the international borders, the route takes you deep inside the Kumaon region along dramatic mountain paths, towering waterfalls, and timeless indigenous high-altitude villages. 
                </p>
                <p className="text-neutral-400 leading-relaxed font-light">
                  Following the spiritual darshan of the eternal Adi Kailash, the journey shifts westward to the beautiful alpine valley of Munsyari, exposing you to unmatched up-close vistas of the legendary Panchachuli peaks.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                  <div className="p-4 bg-neutral-900/50 border border-neutral-800 rounded-lg flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-neutral-300"><span className="font-semibold text-white">Full Permit Support:</span> Complete management of Inner Line Permits and administrative clearance.</p>
                  </div>
                  <div className="p-4 bg-neutral-900/50 border border-neutral-800 rounded-lg flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-neutral-300"><span className="font-semibold text-white">Rugged transport:</span> Handled entirely by heavy-duty 4x4 Bolero / Camper category mountain vehicles.</p>
                  </div>
                </div>
              </div>
            )}

            {/* Itinerary Tab Content */}
            {activeTab === "itinerary" && (
              <div className="space-y-4 animate-fadeIn">
                <h3 className="text-2xl font-bold tracking-tight text-white uppercase mb-6">Day-by-Day Route Blueprint</h3>
                <div className="space-y-4 border-l-2 border-neutral-800 ml-4 pl-6">
                  {itinerary.map((item, idx) => (
                    <div key={idx} className="relative group">
                      {/* Timeline dot */}
                      <span className={`absolute -left-[33px] top-1.5 w-4 h-4 rounded-full border-2 transition-colors duration-200 ${expandedDay === idx ? 'bg-orange-500 border-orange-500 animate-pulse' : 'bg-neutral-900 border-neutral-700'}`} />
                      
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
                        <div className="bg-neutral-900/10 border-x border-b border-neutral-800/80 p-5 rounded-b-lg -mt-1 text-sm text-neutral-400 leading-relaxed font-light animate-slideDown">
                          {item.desc}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Inclusions Tab Content */}
            {activeTab === "inclusions" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fadeIn">
                <div>
                  <h4 className="text-emerald-400 font-bold uppercase tracking-wider text-sm mb-4">Expedition Includes</h4>
                  <ul className="space-y-3">
                    {["All transport from Kathgodam via 4x4 vehicles", "Inner Line Permit processing & liaison fees", "Homestay / Guesthouse accommodations (Triple/Double sharing)", "All veg meals during the core expedition days", "Experienced local mountain guide and group driver"].map((inc, i) => (
                      <li key={i} className="flex gap-2 text-sm text-neutral-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" /> {inc}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-red-400 font-bold uppercase tracking-wider text-sm mb-4">Not Included</h4>
                  <ul className="space-y-3">
                    {["Personal trekking gear, thermal layers, and backpacks", "Any personal porter expenses or pony rides", "Emergency evacuation costs or medical expenses", "Any meals not explicitly listed in the blueprint"].map((exc, i) => (
                      <li key={i} className="flex gap-2 text-sm text-neutral-400">
                        <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" /> {exc}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Dynamic Booking / Inquiry Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-gradient-to-b from-neutral-900 to-neutral-950 border border-neutral-800 rounded-xl p-6 shadow-2xl space-y-6">
              <div>
                <span className="text-xs font-mono text-neutral-500 uppercase tracking-widest block mb-1">All-Inclusive Base Price</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-white">₹32,500</span>
                  <span className="text-xs text-neutral-400">/ per person</span>
                </div>
              </div>

              <hr className="border-neutral-800" />

              <div className="space-y-4">
                <div className="p-3 bg-neutral-950 border border-neutral-800 rounded-lg flex items-start gap-3">
                  <Info className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                  <p className="text-xs text-neutral-400 leading-normal">
                    Due to high-altitude border regulations, bookings must close at least <span className="text-neutral-200 font-semibold">15 days prior</span> to the departure date to secure military permits.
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
                  Book This Expedition <ArrowRight className="w-4 h-4" />
                </a>
                <a 
                  href="tel:+917617561066" 
                  className="w-full inline-flex items-center justify-center gap-2 bg-neutral-900 border border-neutral-800 hover:bg-neutral-800 text-neutral-200 font-semibold py-3 px-4 rounded-lg transition duration-200 text-sm"
                >
                  <Phone className="w-4 h-4" /> Talk to Coordinator
                </a>
              </div>

              <div className="text-center pt-2">
                <p className="text-[11px] font-mono text-neutral-500 tracking-wider">
                  Expeditions operated under rigorous safety protocols.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}