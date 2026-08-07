"use client";

import Image from "next/image";
import { useState } from "react";
import { 
  MapPin, Calendar, Clock, ChevronDown, 
  Car, Train, Plane, Star, Quote, Scale, Bell, PenTool, Gavel 
} from "lucide-react";

// ---- DATA STRUCTURE ---- //
const goluDevtaData = {
  title: "Chitai Golu Devta",
  location: "Almora, Uttarakhand",
  heroImage: "/temples/golu-devta.webp", // Ensure this exists in your public folder
  description:
    "Known as the 'God of Justice,' Chitai Golu Devta is one of the most sacred temples in the Kumaon Himalayas. It is world-renowned for the thousands of brass bells hanging in its premises and the thousands of handwritten letters of petition addressed to the deity by devotees seeking divine justice.",
  
  traditions: [
    { title: "The God of Justice", icon: <Scale size={20} />, desc: "Golu Devta is considered an incarnation of Lord Shiva and is believed to deliver swift justice." },
    { title: "Written Petitions", icon: <PenTool size={20} />, desc: "Devotees write their grievances on stamp paper or plain paper and pin them to the temple walls." },
    { title: "Bells of Gratitude", icon: <Bell size={20} />, desc: "When a wish is fulfilled, devotees return to hang a brass bell as a mark of thankfulness." }
  ],

  history: `Golu Devta was a legendary king of the Chand dynasty who ruled the Kumaon region. Known for his impeccable sense of justice, he is said to have dedicated his life to helping the oppressed. After his passing, he was deified as the 'Nyay ka Devta.' The Chitai temple, located about 9km from Almora, is the most prominent of his shrines, built amidst dense Chir Pine forests.`,

  keyFeatures: [
    { name: "Thousands of Bells", detail: "The temple is literally covered in bells of all sizes, creating a unique metallic symphony in the wind." },
    { name: "Legal Stamp Papers", detail: "It is common to see official court stamp papers pinned to the walls—devotees treat him as a living Judge." },
    { name: "Scenic Pine Forest", detail: "The temple is surrounded by a beautiful forest of old Pine trees, offering a peaceful atmosphere." }
  ],

  logistics: [
    { mode: "From Almora", icon: <Car size={20} />, details: "Just 9 km from Almora city. Local taxis and buses are available every 15 minutes." },
    { mode: "By Train", icon: <Train size={20} />, details: "Kathgodam (90 km) is the nearest station. A scenic 3-hour drive via Almora." },
    { mode: "By Flight", icon: <Plane size={20} />, details: "Pantnagar (125 km) is the nearest airport. Private cars take about 4-5 hours." }
  ],

  faqs: [
    { question: "Can I write a letter to Golu Devta?", answer: "Yes, it is a core tradition. You can write your petition in any language. Most people use Hindi or English." },
    { question: "What should I offer at the temple?", answer: "Common offerings include bells, white cloth (Paghadi), incense, and sweets (Batasha)." },
    { question: "Is there a specific day to visit?", answer: "While every day is sacred, many devotees prefer visiting on Mondays or during the Navratri season." }
  ]
};

// ---- FAQ COMPONENT ---- //
function FAQItem({ faq }: { faq: { question: string; answer: string } }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-slate-100 py-5">
      <button 
        onClick={() => setOpen(!open)}
        className="flex justify-between items-center w-full text-left font-black uppercase tracking-tighter text-base md:text-lg"
      >
        {faq.question}
        <ChevronDown className={`transition-transform duration-300 ${open ? "rotate-180 text-amber-500" : "text-slate-300"}`} size={20} />
      </button>
      <div className={`grid transition-all duration-300 ${open ? "grid-rows-[1fr] opacity-100 mt-4" : "grid-rows-[0fr] opacity-0"}`}>
        <p className="overflow-hidden text-slate-500 text-sm leading-relaxed">{faq.answer}</p>
      </div>
    </div>
  );
}

// ---- MAIN PAGE ---- //
export default function GoluDevtaPage() {
  const d = goluDevtaData;

  return (
    <div className="bg-white text-slate-900 selection:bg-amber-100 overflow-x-hidden">
      
      {/* SEO Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "PlaceOfWorship",
            "name": "Chitai Golu Devta Temple",
            "description": d.description,
            "address": { "@type": "PostalAddress", "addressLocality": "Almora", "addressRegion": "Uttarakhand", "addressCountry": "IN" }
          })
        }}
      />

      {/* Hero Section */}
      <section className="relative h-[85vh] md:h-screen w-full flex items-end justify-center overflow-hidden">
        <Image src={d.heroImage} alt="Golu Devta Temple" fill priority className="object-cover scale-110 animate-[ken-burns_20s_ease_infinite]" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent z-10" />
        <div className="relative z-20 max-w-7xl w-full px-6 pb-12 md:pb-24">
           <div className="flex items-center gap-3 mb-4 animate-fade-in-up">
              <div className="h-px w-10 bg-amber-500" />
              <span className="text-amber-400 font-black uppercase tracking-[0.3em] text-[10px]">Almora's Divine Court</span>
           </div>
           <h1 className="text-5xl md:text-[10rem] font-black text-white uppercase tracking-tighter leading-[0.9] mb-6 animate-fade-in-up">
             Golu <br className="md:hidden" /> <span className="text-amber-500 italic font-serif lowercase tracking-normal md:ml-32">Devta</span>
           </h1>
           <div className="flex flex-col md:flex-row gap-4 md:gap-8 text-white/70 font-bold uppercase tracking-widest text-[10px]">
             <span className="flex items-center gap-2"><MapPin size={14} className="text-amber-500" /> {d.location}</span>
             <span className="flex items-center gap-2"><Gavel size={14} className="text-amber-500" /> The God of Justice</span>
           </div>
        </div>
      </section>

      {/* Traditions Grid */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-slate-50">
        {d.traditions.map((p, i) => (
          <div key={i} className="flex flex-col gap-4">
            <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-500">{p.icon}</div>
            <h3 className="text-lg font-black uppercase tracking-tight">{p.title}</h3>
            <p className="text-slate-500 text-sm leading-relaxed font-medium">{p.desc}</p>
          </div>
        ))}
      </section>

      {/* History & Letters Section */}
      <section className="py-16 md:py-32 max-w-7xl mx-auto px-6 flex flex-col lg:grid lg:grid-cols-2 gap-16 items-center">
         <div className="relative h-[400px] md:h-[650px] w-full rounded-[2.5rem] overflow-hidden shadow-2xl order-2 lg:order-1">
            <Image src="/temples/golu-devta-bells.webp" alt="Thousands of Bells" fill className="object-cover" />
            <div className="absolute inset-0 bg-black/20" />
         </div>
         <div className="order-1 lg:order-2">
            <span className="text-amber-500 font-black text-[10px] uppercase tracking-[0.4em] mb-4 block">The Eternal Legend</span>
            <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter leading-none mb-8">
              The Court of <br /> <span className="text-slate-300 italic font-serif lowercase tracking-normal">Bells</span>
            </h2>
            <p className="text-slate-600 text-base md:text-lg leading-relaxed mb-8 font-medium">{d.history}</p>
            <div className="bg-slate-900 p-8 md:p-12 rounded-[3rem] text-white relative">
               <Quote className="absolute top-6 right-8 text-white/10" size={60} />
               <p className="italic font-serif text-2xl relative z-10 leading-snug">"In this court, justice is not delayed. Every letter is read, and every bell is a testament to faith."</p>
               <p className="text-[10px] font-black uppercase tracking-[0.4em] text-amber-500 mt-6">— Local Devotee Belief</p>
            </div>
         </div>
      </section>

      {/* Logistics */}
      <section className="py-16 md:py-32 max-w-7xl mx-auto px-6">
         <div className="flex items-center gap-4 mb-16">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">Plan Your <span className="text-amber-500">Visit</span></h2>
            <div className="h-px flex-1 bg-slate-100" />
         </div>
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {d.logistics.map((l, i) => (
               <div key={i} className="group p-10 bg-white rounded-[2.5rem] border border-slate-100 hover:shadow-2xl hover:border-transparent transition-all duration-500">
                  <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-amber-500 group-hover:text-white transition-colors duration-500">
                     {l.icon}
                  </div>
                  <h4 className="text-xl font-black uppercase tracking-tight mb-4">{l.mode}</h4>
                  <p className="text-slate-500 text-sm font-medium leading-relaxed">{l.details}</p>
               </div>
            ))}
         </div>
      </section>

      {/* Quick Info & FAQ */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">Spiritual <span className="text-amber-500">Protocol</span></h2>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px] mt-6">Frequently Asked Questions</p>
          </div>
          <div className="bg-white p-8 md:p-16 rounded-[4rem] shadow-sm border border-slate-100">
            {d.faqs.map((f, i) => <FAQItem key={i} faq={f} />)}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-slate-950 text-center px-6 relative overflow-hidden">
        <div className="relative z-10 max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-8xl font-black text-white uppercase tracking-tighter mb-10 leading-[0.9]">Experience <br/> <span className="text-amber-500 italic font-serif lowercase tracking-normal">Divine Justice</span></h2>
          <p className="text-slate-400 font-medium text-lg mb-12 max-w-2xl mx-auto italic">"Go Trek Travels provides guided spiritual circuits from Delhi to Chitai, Jageshwar, and beyond."</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
             <button className="w-full sm:w-auto bg-amber-500 text-slate-950 px-12 py-5 rounded-2xl font-black uppercase tracking-widest text-[10px]">Book Kumaon Darshan</button>
             <button className="w-full sm:w-auto bg-white/5 text-white border border-white/20 px-12 py-5 rounded-2xl font-black uppercase tracking-widest text-[10px]">Contact Native Guide</button>
          </div>
        </div>
      </section>

      <style jsx global>{`
        @keyframes ken-burns { 0% { transform: scale(1); } 50% { transform: scale(1.1); } 100% { transform: scale(1); } }
        @keyframes fade-in-up { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in-up { animation: fade-in-up 0.8s ease-out forwards; }
      `}</style>
    </div>
  );
}