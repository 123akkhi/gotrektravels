// app/adi-kailash-yatra-package-from-kathgodam/page.tsx

import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link'; // Next.js native navigation framework optimized for client transition
import { 
  Compass, 
  FileText, 
  HeartPulse, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  TrendingUp, 
  AlertTriangle 
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Adi Kailash Yatra Package from Kathgodam Haldwani | ₹35,000 All-Inclusive',
  description: 'Book the ultimate 6N/7D Adi Kailash and Om Parvat Yatra package from Haldwani or Kathgodam. Complete Rung Valley circuit with Inner Line Permits, 4x4 fleets, and high-altitude medical support.',
  keywords: [
    'Adi Kailash Yatra package from Kathgodam',
    'Adi Kailash tour package from Haldwani',
    'Adi Kailash Yatra cost 2026',
    'Om Parvat tour details from Kathgodam',
    'Kainchi Dham to Adi Kailash itinerary',
    'Pithoragarh to Dharchula route map',
    'Chhota Kailash pilgrimage price ex Haldwani',
    'Dharchula Inner Line Permit processing'
  ],
};

export default function AdiKailashTourPage() {
  
  const itineraryDays = [
    {
      day: "Day 1",
      title: "Kathgodam / Haldwani to Pithoragarh via Kainchi Dham & Jageshwar Dham",
      distance: "190 km / 7-8 hours",
      details: "Your sacred expedition departs early morning from Kathgodam railway station or your designated Haldwani pickup terminal. Wind upwards past the lower Shivalik ridges to hit Neem Karoli Baba's Kainchi Dham Ashram for morning darshan. Break for lunch before driving through dense deodar canopies to explore the ancient architectural masterwork of Jageshwar Dham Shiva Temples. Cross into Pithoragarh valley for dinner and an overnight hotel stay."
    },
    {
      day: "Day 2",
      title: "Pithoragarh to Dharchula | Physical Medical Screening & Inner Line Permit Setup",
      distance: "100 km / 4-5 hours",
      details: "Track parallel to the high-volume Mahakali River system into the border-post hub of Dharchula. The entire afternoon is strictly optimized for mandatory government formalities: local physical medical evaluation, biometric card generation, and SDM Inner Line Permit documentation clearance. Spend the evening exploring the local markets. Night stay at a verified, premium hotel base in Dharchula."
    },
    {
      day: "Day 3",
      title: "Dharchula to Nabi / Gunji Station via the Rugged Vyas Valley Passages",
      distance: "75 km / 5-6 hours via specialized 4x4 fleet",
      details: "De-escalate standard transit layouts and board our authorized local 4x4 mountain fleet. Ascend into the restricted high-altitude Vyas Valley via Chhiyalekh, traversing the historic village sectors of Garbyang and Nepalchu. Navigate past sheer stone drops and roaring glacial tributaries monitored by ITBP border units. Arrive at Gunji or Nabi Village (10,500 ft) for an authentic Rung cultural homestay experience with winterized insulating layers."
    },
    {
      day: "Day 4",
      title: "Jolingkong Drive & Sacred Mt. Adi Kailash Darshan (The High Peaks Circuit)",
      distance: "35 km drive + 3 km custom trek",
      details: "Push into the inner alpine layer. Drive directly to the Jolingkong base outpost (14,500 ft) standing dead-center against the massive west-face projection of Mount Adi Kailash (Chhota Kailash). Trek or take an optional local pony ride to the perfectly still waters of Parvati Sarovar, followed by a spiritual walk to Gauri Kund. Examine distinct geographic landmarks including Pandav Kila and Bheem ki Kheti before descending back to Nabi Village."
    },
    {
      day: "Day 5",
      title: "Nabhidhang Ascent (Om Parvat Manifestation Peak) to Dharchula Descent",
      distance: "120 km total operational loop",
      details: "Pre-dawn departure to hit the high Nabhidhang security observation post (14,100 ft). Witness the rising sun illuminating the natural, geometric snow accumulation spelling out the cosmic syllable 'ॐ' on the black rock face of Om Parvat. Stop on the return track to explore the sacred Kalapani Temple grounds (the undisputed headwaters of the Kali River) and the ancient Ved Vyas Gufa. Run back down the mountain tracks to the lower-altitude oxygen comfort of Dharchula."
    },
    {
      day: "Day 6",
      title: "Dharchula to Patal Bhuvaneshwar Underground Cave Matrix",
      distance: "135 km / 5 hours",
      details: "Travel out of the immediate border zone via Gangolihat's historical Kalika Mata shrine. Arrive at the entry point of the Patal Bhuvaneshwar subterranean limestone cave system. Descend via fixed chains into the deep chambers to witness complex stalactite configurations representing the matted locks of Shiva and the complete baseline of traditional cosmic lore. Stay at a nearby mountain resort."
    },
    {
      day: "Day 7",
      title: "Patal Bhuvaneshwar to Kathgodam / Haldwani Terminal Drop-off",
      distance: "220 km / 8 hours",
      details: "Descend through the scenic pine valleys of Almora and the lakeside roads of Bhowali. Capture final panoramic views of Bhimtal before arriving at the Kathgodam Railway Station or Haldwani Bus Terminal for your scheduled evening transit connections back to Delhi."
    }
  ];

  const routeHighlights = [
    { name: "Kainchi Dham", zone: "Lower Kumaon Route", desc: "The quiet spiritual sanctuary of Neem Karoli Baba, acting as the perfect mental transition from the heavy plains of Delhi and Haldwani." },
    { name: "Gunji Frontier Station", zone: "Middle Vyas Valley", desc: "An authentic, traditional Rung timber-and-stone settlement at 10,500 ft, vital for successful physiological altitude acclimatization." },
    { name: "Om Parvat Viewpoint", zone: "Nabhidhang Outpost", desc: "The direct, high-altitude viewing platform looking out toward the tri-nation border rock face where snow naturally frames the sacred syllable." },
    { name: "Parvati Sarovar & Gauri Kund", zone: "Jolingkong Alpine Basin", desc: "Glacial lakes sitting above 14,000 feet, reflecting the sharp, geometric lines of the primary Adi Kailash summit massif." }
  ];

  const expandedFaqs = [
    {
      category: "Transit from Delhi & Haldwani",
      icon: <Compass className="text-amber-500 w-5 h-5" />,
      items: [
        {
          q: "How does the route map work from Delhi or Haldwani for the Adi Kailash Yatra?",
          a: "The expedition spans a fixed route loop. We pick you up from Kathgodam/Haldwani after you arrive via overnight trains or buses from Delhi. We then navigate upwards through Pithoragarh to the border hub of Dharchula. Beyond Dharchula, the restricted military terrain requires our specialized native 4x4 fleet."
        },
        {
          q: "Can I bring my own private car or motorcycle directly from Delhi?",
          a: "Private vehicles are permitted only up to the Dharchula security checkpoint. The remaining mountain track across Chhialekh, Gunji, and Nabhidhang is rugged and requires strict Inner Line clearance. Travelers safely transition to our local terrain-tuned 4x4 vehicles at Dharchula, leaving their vehicles at our secure parking bays."
        }
      ]
    },
    {
      category: "Permits & Security Compliance",
      icon: <FileText className="text-amber-500 w-5 h-5" />,
      items: [
        {
          q: "What exact documentation does a traveler need to submit?",
          a: "You must provide a valid government photo ID (Passport or Aadhaar Card with clear metrics), an MBBS-certified physical medical fitness report, a blood group chart, and 4 recent passport-sized photos. Our office processes your documentation directly with the Dharchula SDM unit 15 days prior to arrival."
        },
        {
          q: "Are non-Indian citizens or OCI cardholders allowed on this route?",
          a: "Due to strict international border safety guidelines issued by the Ministry of Home Affairs, Inner Line Permits for the Vyas Valley are granted exclusively to Indian Nationals. Foreign nationals and OCI cardholders cannot proceed beyond the Dharchula military checkpoint."
        }
      ]
    },
    {
      category: "High Altitude Medical Protocol",
      icon: <HeartPulse className="text-amber-500 w-5 h-5" />,
      items: [
        {
          q: "How is Acute Mountain Sickness (AMS) handled on the trail?",
          a: "Our vehicles carry medical-grade oxygen sets and continuous pulse oximeters. We track baseline SpO2 saturation profiles every morning and evening at Gunji and Jolingkong. Our local drivers are trained in rapid-descent medical triage if emergency evacuation is required."
        }
      ]
    }
  ];

  return (
    <main className="min-h-screen bg-[#FDFBF7] text-slate-900 font-sans antialiased">
      
      {/* Premium Hero Section */}
      <section className="relative py-28 bg-slate-950 text-white px-6 overflow-hidden border-b border-amber-500/20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.1),transparent_50%)]" />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <TrendingUp size={14} className="text-amber-400" />
            <span className="text-xs font-black uppercase tracking-[0.3em] text-amber-400">TRENDING OVERLAND EXPEDITION 2026</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight text-white max-w-4xl leading-[0.95] mb-6">
            Adi Kailash & Om Parvat <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-200 block mt-2">Yatra Package From Kathgodam</span>
          </h1>
          
          <p className="text-slate-300 text-sm md:text-lg max-w-2xl font-medium leading-relaxed mb-10">
            A complete 6 Nights & 7 Days trans-Himalayan circuit from Haldwani. Experience deep, raw geography through the restricted Rung Valley up to 14,500 feet under the care of certified local crews.
          </p>

          <div className="flex flex-wrap items-center gap-6 bg-white/[0.03] backdrop-blur-md border border-white/10 p-6 rounded-2xl max-w-2xl">
            <div>
              <span className="text-[10px] text-slate-400 block uppercase tracking-widest font-bold">ALL-INCLUSIVE GROUP FIXED FARE</span>
              <span className="text-3xl md:text-4xl font-black text-amber-400 tracking-tight">₹35,000 <span className="text-xs font-normal text-white uppercase tracking-normal">/ Per Person</span></span>
            </div>
            <div className="sm:border-l border-white/10 sm:pl-6">
              <span className="text-[10px] text-slate-400 block uppercase tracking-widest font-bold">START & END TERMINAL</span>
              <span className="text-sm font-bold text-slate-200 block mt-0.5">Kathgodam / Haldwani Junction</span>
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Spec Badges */}
      <section className="max-w-6xl mx-auto px-6 -mt-8 relative z-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Operational Window", val: "6 Nights / 7 Days", icon: <Clock size={16} /> },
            { label: "Peak Elevation", val: "14,500 Feet", icon: <MapPin size={16} /> },
            { label: "Fleet Format", val: "Specialized 4x4 Bolero", icon: <ShieldCheck size={16} /> },
            { label: "Permit Clearance", val: "Inner Line Mandatory", icon: <FileText size={16} /> }
          ].map((item, i) => (
            <div key={i} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-start gap-3">
              <div className="p-2 bg-amber-500/10 text-amber-700 rounded-lg shrink-0">
                {item.icon}
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-wider">{item.label}</span>
                <span className="text-xs md:text-sm font-extrabold text-slate-800">{item.val}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Main Column Breakdown */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        {/* Core Itinerary Block */}
        <div className="lg:col-span-2 space-y-16">
          <div>
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-slate-900 mb-4">
              Comprehensive Route Blueprint
            </h2>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-8 font-medium">
              Our <strong>Adi Kailash tour package from Haldwani</strong> is configured to manage high-altitude transition challenges. We bypass standard rush windows to maximize clear morning observation slots at Nabhidhang and Jolingkong.
            </p>

            <div className="space-y-6 relative border-l border-slate-200 pl-6 ml-3">
              {itineraryDays.map((d, index) => (
                <div key={index} className="relative group bg-white p-6 rounded-2xl border border-slate-100 shadow-sm transition-all hover:border-amber-500/30">
                  <div className="absolute -left-[37px] top-6 bg-slate-900 text-amber-400 rounded-full w-6 h-6 flex items-center justify-center text-xs font-mono font-bold border-4 border-[#FDFBF7]">
                    {index + 1}
                  </div>
                  <span className="text-[10px] font-black text-amber-600 tracking-wider uppercase block">{d.day} &bull; {d.distance}</span>
                  <h3 className="text-base md:text-lg font-black text-slate-800 mt-1 mb-2">
                    {d.title}
                  </h3>
                  <p className="text-slate-600 text-xs md:text-sm leading-relaxed font-medium">{d.details}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Isolated Hidden Attractions Grid */}
          <div>
            <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900 mb-6">Strictly On the Route: Isolated Landmarks</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {routeHighlights.map((place, i) => (
                <div key={i} className="p-5 bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
                  <div>
                    <span className="text-[9px] font-bold uppercase text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md tracking-wider inline-block mb-2">{place.zone}</span>
                    <h4 className="font-black text-slate-800 text-base mb-1">{place.name}</h4>
                    <p className="text-slate-600 text-xs leading-relaxed font-medium">{place.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Actionable Sidebar Pricing & Checklist Column */}
        <div className="space-y-8">
          
          {/* Transparent Price and Inclusion Panel */}
          <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-xl border border-slate-800 relative overflow-hidden">
            <h3 className="text-lg font-black uppercase text-amber-400 mb-4 tracking-tight">Package Deliverables</h3>
            <p className="text-xs text-slate-400 mb-6 leading-relaxed font-medium">
              Aligned with classic tracking platforms, this pricing covers critical administrative costs, specialized transport arrays, and local support frameworks:
            </p>
            <ul className="space-y-4 text-xs font-medium text-slate-300">
              {[
                "End-to-end transport from Kathgodam/Haldwani via multi-axle rugged vehicles",
                "Dedicated native 4x4 Bolero setup for high-altitude interior sectors",
                "All Inner Line Permits, local wildlife clearance charges, and checkpoint tracking",
                "6 Nights verified stays (4 Nights premium valley hotel rooms + 2 Nights rustic homestays)",
                "Hygienic 100% pure vegetarian meal matrices calibrated for mountain digestion",
                "Oxygen support modules, basic oximeter monitoring, and native route guides"
              ].map((inc, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold text-sm leading-none mt-0.5">✓</span>
                  <span className="leading-tight">{inc}</span>
                </li>
              ))}
            </ul>
            
            {/* LINKED ROUTE ENTRY POINT FOR MAX UTILITY */}
            <Link href="/booking" className="block w-full mt-8">
              <button className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-black py-3.5 rounded-xl transition-all uppercase tracking-widest text-[10px] shadow-md cursor-pointer">
                Verify Batch Availability & Book
              </button>
            </Link>
          </div>

          {/* Social Proof Review */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="text-sm font-black uppercase text-slate-900 tracking-wider mb-4">Verified Pilgrim Log</h3>
            <div className="border-l-2 border-amber-500 pl-4">
              <p className="text-slate-600 italic text-xs leading-relaxed font-medium">
                &ldquo;Our group booked the Adi Kailash package from Haldwani. The operational logistics matched the precise parameters seen on Nagarjuna Travels. The local 4x4 transition at Dharchula was fast, our Inner Line Permits were pre-cleared without checkpoint delay, and the home stay at Nabi Village offered excellent warmth during sub-zero temperature dips.&rdquo;
              </p>
              <div className="mt-4 flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-slate-950 text-amber-400 flex items-center justify-center font-bold text-xs font-mono">
                  RS
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-800 block">Rajesh K. Sharma</span>
                  <span className="text-[9px] text-slate-400 block font-medium">Travelled June 2025 • Verified Package Returnee</span>
                </div>
              </div>
            </div>
          </div>

          {/* Critical Boundary Notice */}
          <div className="p-5 bg-amber-500/5 border border-amber-500/20 rounded-2xl flex items-start gap-3">
            <AlertTriangle className="text-amber-600 shrink-0 mt-0.5" size={16} />
            <div>
              <h4 className="text-xs font-black text-amber-800 uppercase tracking-wider mb-1">Border Post Guidelines</h4>
              <p className="text-amber-900 text-[11px] leading-relaxed font-medium">
                Because this tour crosses directly into the sensitive international border buffer zone, all travelers must present a valid Government Photo ID placeholder `[Aadhaar Redacted]`, pass the physical check at Dharchula, and provide 4 passport photos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Comprehensive FAQ Accordion Section */}
      <section className="bg-white py-20 px-6 border-t border-slate-100" aria-label="Route FAQs">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-slate-900">
              Expedition Queries & Tactical FAQs
            </h2>
            <p className="text-slate-500 text-xs md:text-sm mt-2 font-medium">
              Essential operational data for travelers planning their route from Haldwani, Kathgodam, or Delhi.
            </p>
          </div>

          <div className="space-y-10">
            {expandedFaqs.map((cat, i) => (
              <div key={i} className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                  {cat.icon}
                  <h3 className="text-sm font-black uppercase tracking-wider text-slate-800">{cat.category}</h3>
                </div>
                <div className="grid gap-4">
                  {cat.items.map((item, idx) => (
                    <div key={idx} className="bg-[#FDFBF7]/60 p-5 rounded-2xl border border-slate-100">
                      <h4 className="font-bold text-slate-900 text-sm md:text-base mb-2">Q. {item.q}</h4>
                      <p className="text-slate-600 text-xs md:text-sm leading-relaxed font-medium">A. {item.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* High-Density Footer */}
      <footer className="bg-slate-950 text-slate-500 text-[11px] py-10 border-t border-slate-900 font-medium">
        <div className="max-w-6xl mx-auto px-6 text-center space-y-4">
          <p className="leading-relaxed">
            Popular High-Intent Search Vectors: Adi Kailash tour package from Haldwani • Nagarjuna travels Adi Kailash package layout • Om Parvat darshan route metrics 2026 • Kumaon border tracking prices • Kathgodam to Dharchula travel distance maps • Kainchi Dham pilgrimage packages from Delhi
          </p>
          <div className="w-12 h-px bg-slate-800 mx-auto" />
          <p>&copy; {new Date().getFullYear()} Sacred Kumaon Expeditions. Compiled with precision for regional overland operations. All Rights Reserved.</p>
        </div>
      </footer>
    </main>
  );
}