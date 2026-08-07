"use client";

import Image from "next/image";
import { useState } from "react";
import { 
  MapPin, Calendar, Clock, ChevronDown, 
  Car, Train, Plane, Star, Quote, Mountain, Eye, MoveDown, MessageCircle, Info
} from "lucide-react";

// ---- DATA STRUCTURE ---- //
const patalData = {
  title: "Patal Bhuvaneshwar",
  location: "Bhuvaneshwar Village, Pithoragarh",
  heroImage: "/temples/patal-bhuvaneshwar.webp", 
  description:
    "Hidden 90 feet below the surface, Patal Bhuvaneshwar is a limestone cave temple like no other. It is believed that the cave holds the presence of 33 crore Hindu deities, with natural stalactite and stalagmite formations representing Ganesha, Sheshnag, and the hair locks of Lord Shiva.",
  
  mysteries: [
    { title: "The Narrow Descent", icon: <MoveDown size={20} />, desc: "A thrilling crawl through a narrow tunnel leads you into a massive illuminated underground world." },
    { title: "Divine Formations", icon: <Eye size={20} />, desc: "Every rock here has a story—from the tongue of Kalabhairav to the 1000-legged elephant, Airavat." },
    { title: "The Four Yugas", icon: <Mountain size={20} />, desc: "The cave houses four 'stones' representing the Yugas. Legend says the Kaliyuga stone is slowly rising." }
  ],

  historicalDepth: [
    {
      title: "The First Discovery",
      content: "The cave was first discovered in the Treta Yuga by King Rituparna of the Sun Dynasty. It is said he was guided here by the King of Snakes, Sheshnag, to witness the divine assembly of gods."
    },
    {
      title: "Adi Shankaracharya's Entry",
      content: "After being hidden for centuries, Adi Shankaracharya rediscovered the cave in 1191 AD. He established the tradition of regular worship, which is still carried out by the Bhandari family of the village."
    },
    {
      title: "The Kashi Connection",
      content: "Vedic texts claim that an underground path from this cave leads directly to the holy city of Kashi and even to Mount Kailash, used by the Pandavas during their final journey."
    }
  ],

  caveHighlights: [
    { name: "Sheshnag", detail: "The massive formation of the thousand-headed serpent holding the earth on its hood." },
    { name: "Ganesh's Severed Head", detail: "A stone formation of a lotus with a dripping water source over a small head, representing the birth of Ganesha." },
    { name: "Saptarishi Mandal", detail: "Seven natural stalactites representing the seven great sages of Hindu mythology." }
  ],

  logistics: [
    { mode: "From Pithoragarh", icon: <Car size={20} />, details: "90 km / 3.5 hours. A winding mountain road through the heart of East Kumaon." },
    { mode: "From Almora", icon: <Car size={20} />, details: "115 km / 4.5 hours. Best traveled via Sheraghat for the best views." },
    { mode: "By Train", icon: <Train size={20} />, details: "Kathgodam (190 km). A full day's drive through the changing landscapes of Kumaon." }
  ],

  faqs: [
    { 
      question: "Is it safe for claustrophobic people?", 
      answer: "The entrance is narrow and requires a bit of a crawl, but the interior cave is massive and well-oxygenated. However, if you have severe claustrophobia, we suggest consulting with our guide first." 
    },
    { 
      question: "What is the rising Kaliyuga Stone?", 
      answer: "There is a stalagmite representing Kaliyuga. Legend says when it touches the ceiling, the world as we know it will end. It is currently just a few inches away." 
    },
    { 
      question: "Are cameras allowed inside?", 
      answer: "Photography is strictly prohibited inside the cave to maintain its sanctity. You can take photos at the temple entrance and the surrounding cedar forests." 
    },
    { 
      question: "What should I wear?", 
      answer: "The cave floor can be slippery and damp. Wear sturdy shoes with good grip and comfortable clothing that allows for a bit of crawling at the start." 
    }
  ]
};

// ---- HELPER COMPONENTS ---- //
function FAQItem({ faq }: { faq: { question: string; answer: string } }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-slate-100 py-6">
      <button 
        onClick={() => setOpen(!open)}
        className="flex justify-between items-center w-full text-left font-black uppercase tracking-tighter text-base md:text-xl"
      >
        {faq.question}
        <div className={`p-2 rounded-full transition-all duration-300 ${open ? "bg-amber-500 text-white rotate-180" : "bg-slate-50 text-slate-400"}`}>
          <ChevronDown size={20} />
        </div>
      </button>
      <div className={`grid transition-all duration-500 ease-in-out ${open ? "grid-rows-[1fr] opacity-100 mt-4" : "grid-rows-[0fr] opacity-0"}`}>
        <p className="overflow-hidden text-slate-500 font-medium leading-relaxed">{faq.answer}</p>
      </div>
    </div>
  );
}

// ---- MAIN PAGE COMPONENT ---- //
export default function PatalBhuvaneshwarPage() {
  const d = patalData;
  const WHATSAPP_NUMBER = "91917248235767"; // SUMIT: Replace with your actual number

  const getWhatsAppURL = (msg: string) => {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="bg-white text-slate-900 selection:bg-amber-100 overflow-x-hidden">
      
      {/* Hero Section */}
      <section className="relative h-[95vh] w-full flex items-end justify-center overflow-hidden">
        <Image src={d.heroImage} alt="Patal Bhuvaneshwar Cave" fill priority className="object-cover scale-110 animate-[ken-burns_20s_ease_infinite]" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent z-10" />
        <div className="relative z-20 max-w-7xl w-full px-6 pb-16 md:pb-24">
           <div className="flex items-center gap-3 mb-6 animate-fade-in-up">
              <div className="h-px w-12 bg-amber-500" />
              <span className="text-amber-400 font-black uppercase tracking-[0.4em] text-[10px] md:text-xs">The Underworld of Gods</span>
           </div>
           <h1 className="text-5xl md:text-[10rem] font-black text-white uppercase tracking-tighter leading-[0.85] mb-8 animate-fade-in-up">
             Patal <br className="md:hidden" /> <span className="text-amber-500 italic font-serif lowercase tracking-normal md:ml-48">Bhuvaneshwar</span>
           </h1>
           <div className="flex flex-wrap items-center gap-6 text-white/70 font-bold uppercase tracking-widest text-[10px] md:text-xs">
             <span className="flex items-center gap-2"><MapPin size={16} className="text-amber-500" /> {d.location}</span>
             <span className="flex items-center gap-2"><Info size={16} className="text-amber-500" /> 90 Feet Underground</span>
           </div>
        </div>
      </section>

      {/* Mystery Grid */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-slate-50">
        {d.mysteries.map((m, i) => (
          <div key={i} className="flex flex-col gap-5">
            <div className="w-14 h-14 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-500">{m.icon}</div>
            <h3 className="text-xl font-black uppercase tracking-tight">{m.title}</h3>
            <p className="text-slate-500 text-sm leading-relaxed font-medium">{m.desc}</p>
          </div>
        ))}
      </section>

      {/* Historical Context */}
      <section className="py-24 bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-6">
           <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-16">The <span className="text-amber-500">Unwritten</span> History</h2>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {d.historicalDepth.map((h, i) => (
                <div key={i} className="border-l border-amber-500/30 pl-8">
                   <h3 className="text-amber-500 font-black uppercase text-sm mb-4 tracking-widest">{h.title}</h3>
                   <p className="text-slate-400 text-sm leading-relaxed font-medium">{h.content}</p>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Cave Formations Section */}
      <section className="py-24 md:py-32 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
         <div className="relative order-2 lg:order-1">
            <div className="relative h-[500px] md:h-[700px] w-full rounded-[3rem] overflow-hidden shadow-2xl">
               <Image src="/temples/patal-bhuvaneshwar.webp" alt="Inside the Cave" fill className="object-cover" />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-amber-500 p-8 rounded-[2rem] hidden md:block">
               <p className="text-slate-950 font-black uppercase text-xs tracking-widest">Adventure Level</p>
               <p className="text-slate-950 font-serif italic text-3xl">Intense</p>
            </div>
         </div>
         <div className="order-1 lg:order-2">
            <span className="text-amber-500 font-black text-[10px] uppercase tracking-[0.4em] mb-6 block">Subterranean Wonders</span>
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none mb-10">
              Echoes of <br /> <span className="text-slate-300 italic font-serif lowercase tracking-normal">Eternity</span>
            </h2>
            <div className="space-y-6 mb-12">
               {d.caveHighlights.map((t, i) => (
                 <div key={i} className="flex gap-6 items-start">
                    <div className="h-2 w-2 rounded-full bg-amber-500 mt-2 shrink-0" />
                    <div>
                       <h4 className="font-black uppercase text-sm tracking-widest text-slate-900">{t.name}</h4>
                       <p className="text-slate-500 text-xs mt-1 leading-relaxed">{t.detail}</p>
                    </div>
                 </div>
               ))}
            </div>
            <div className="bg-slate-50 p-10 rounded-[3rem] text-slate-600 italic font-serif text-2xl relative">
               <Quote className="absolute top-6 right-8 text-amber-500/20" size={60} />
               "Seeing is believing, but at Patal Bhuvaneshwar, seeing is witnessing the impossible."
            </div>
         </div>
      </section>

      {/* Logistics */}
      <section className="py-24 max-w-7xl mx-auto px-6">
         <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-16">The <span className="text-amber-500">Road</span> Below</h2>
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {d.logistics.map((l, i) => (
               <div key={i} className="p-10 bg-white rounded-[3rem] border border-slate-100 hover:border-amber-500/30 transition-all">
                  <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-8 text-amber-500">
                     {l.icon}
                  </div>
                  <h4 className="text-xl font-black uppercase mb-4">{l.mode}</h4>
                  <p className="text-slate-500 text-sm font-medium leading-relaxed">{l.details}</p>
               </div>
            ))}
         </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">Cave <span className="text-amber-500">Secrets</span></h2>
          </div>
          <div className="bg-white p-8 md:p-16 rounded-[4rem] shadow-sm border border-slate-100">
            {d.faqs.map((f, i) => <FAQItem key={i} faq={f} />)}
          </div>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="py-24 md:py-32 bg-slate-950 text-center px-6 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <h2 className="text-6xl md:text-[8rem] font-black text-white uppercase tracking-tighter mb-10 leading-[0.85]">
            Witness the <br/> <span className="text-amber-500 italic font-serif lowercase tracking-normal">Unbelievable</span>
          </h2>
          <p className="text-slate-400 font-medium text-lg mb-12 max-w-2xl mx-auto italic">"Ready to explore East Kumaon's greatest mystery? Let our native guides lead you into the heart of Patal."</p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
             <a 
               href={getWhatsAppURL("Hi Go Trek Travels! 🏔️\n\nI want to book a trip to *Patal Bhuvaneshwar*. I'm coming from [My City] on [Date]. Can you provide a native guide and transport?")}
               target="_blank"
               rel="noopener noreferrer"
               className="w-full sm:w-auto bg-amber-500 text-slate-950 px-12 py-6 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:scale-105 transition-transform flex items-center justify-center gap-3 shadow-[0_20px_50px_rgba(245,158,11,0.3)]"
             >
                <MessageCircle size={18} />
                Book Adventure Now
             </a>
             <a 
               href={getWhatsAppURL("Hello! Please share the detailed itinerary for the *East Kumaon Circuit* (Pithoragarh, Patal Bhuvaneshwar, Jageshwar).")}
               target="_blank"
               rel="noopener noreferrer"
               className="w-full sm:w-auto bg-white/10 text-white border border-white/20 px-12 py-6 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-white hover:text-slate-900 transition-all flex items-center justify-center gap-3"
             >
                Request Itinerary
             </a>
          </div>
        </div>
      </section>

      <style jsx global>{`
        @keyframes ken-burns { 0% { transform: scale(1); } 50% { transform: scale(1.1); } 100% { transform: scale(1); } }
        @keyframes fade-in-up { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in-up { animation: fade-in-up 1s ease-out forwards; }
      `}</style>
    </div>
  );
}