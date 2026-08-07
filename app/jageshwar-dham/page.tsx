"use client";

import Image from "next/image";
import { useState } from "react";
import { 
  MapPin, Calendar, Clock, ChevronDown, 
  Car, Train, Plane, Star, Quote, TreePine, Construction, Moon, History, ShieldCheck, Zap, MessageCircle
} from "lucide-react";

// ---- DATA STRUCTURE ---- //
const jageshwarData = {
  title: "Jageshwar Dham",
  location: "Jageshwar Valley, Almora",
  heroImage: "/temples/jageshwar.jpg", 
  description:
    "A majestic cluster of 124 ancient stone temples, Jageshwar Dham is a portal to the 7th century. Surrounded by a forest of towering Deodars, it is the legendary 'Darukavane'—the 8th Jyotirlinga where Lord Shiva performed penance.",
  
  significance: [
    { title: "8th Jyotirlinga", icon: <Moon size={20} />, desc: "Recognized as 'Nagesham Darukavane', the eighth manifestation of Lord Shiva's light." },
    { title: "Katyuri Architecture", icon: <Construction size={20} />, desc: "Masterpieces of Nagara style, built by the Katyuri and Chand dynasties." },
    { title: "Maha Mrityunjaya", icon: <Zap size={20} />, desc: "The world's most powerful center for the chant that conquers death." }
  ],

  historicalDepth: [
    {
      title: "The Katyuri & Chand Legacy",
      icon: <History className="text-amber-500" />,
      content: "Archaeological evidence dates the core structures to the Katyuri Dynasty (7th–11th Century CE). These monoliths are a feat of engineering, carved from massive stones transported through rugged terrain. Later, the Chand Kings of Kumaon added the intricate brass idols and 'Deep-Jyoti' (eternal lamps) that still burn today."
    },
    {
      title: "The Darukavane Legend",
      icon: <TreePine className="text-amber-500" />,
      content: "The Skanda Purana identifies this as 'Darukavane' (Forest of Deodars). Legend states that Shiva meditated here in isolation. The presence of 'Lakulisha' carvings—the 28th avatar of Shiva—suggests this was once a global hub for the ancient Pashupata sect of Shaivism."
    },
    {
      title: "Adi Shankaracharya's Revival",
      icon: <ShieldCheck className="text-amber-500" />,
      content: "In the 8th Century, the great saint Adi Shankaracharya visited Jageshwar during his trek to the Himalayas. He restored the Maha Mrityunjaya rituals and re-consecrated the shrines, ensuring Jageshwar remained the spiritual heart of the Kumaon region."
    }
  ],

  keyTemples: [
    { name: "Maha Mrityunjaya", detail: "The largest temple, where the deity faces East. Dedicated to healing and longevity." },
    { name: "Dandeshwar Temple", detail: "The tallest stone temple in Kumaon, located slightly upstream from the main cluster." },
    { name: "Jageshwar Mahadev", detail: "The main sanctuary housing the dual 'Swayambhu' Lingam (Shiva-Shakti union)." }
  ],

  logistics: [
    { mode: "From Almora", icon: <Car size={20} />, details: "36 km / 1.5 hours. A stunning drive through dense Pine and Oak canopies." },
    { mode: "By Train", icon: <Train size={20} />, details: "Kathgodam (125 km). The final 4 hours of the drive are through high mountain ridges." },
    { mode: "By Flight", icon: <Plane size={20} />, details: "Pantnagar (150 km). Private luxury transfers available from the airport." }
  ],

  faqs: [
    { 
      question: "Is Jageshwar the 'Real' Nagesh Jyotirlinga?", 
      answer: "The Sanskrit Shloka says 'Nagesham Darukavane'. Since 'Daruka' means Deodar, scholars consider Jageshwar the authentic 8th Jyotirlinga over sites in Gujarat or Maharashtra." 
    },
    { 
      question: "What is the mystery of the 'Pair of Lingams'?", 
      answer: "The main sanctum houses a Swayambhu Lingam split into two halves, representing Ardhanareshwar (The union of Shiva and Parvati)." 
    },
    { 
      question: "Can I perform special Pujas here?", 
      answer: "Yes. Jageshwar is the premier site for Maha Mrityunjaya Jaap and Parthiv Puja. We recommend booking a morning slot for a private ceremony led by local priests." 
    },
    { 
      question: "What are the hidden spots nearby?", 
      answer: "Trek 3km uphill to 'Vriddha Jageshwar' (Old Jageshwar) for a 360-degree view of the Himalayan peaks, including Nanda Devi." 
    },
    { 
      question: "Is there cash/network connectivity?", 
      answer: "Mobile network is patchy inside the valley. There are no reliable ATMs in Jageshwar; carry sufficient cash from Almora or Pithoragarh." 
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
export default function JageshwarDhamPage() {
  const d = jageshwarData;
  const WHATSAPP_NUMBER = "917248235767"; // REPLACE WITH YOUR NUMBER

  const getWhatsAppURL = (msg: string) => {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="bg-white text-slate-900 selection:bg-amber-100 overflow-x-hidden">
      
      {/* Hero Section */}
      <section className="relative h-[90vh] w-full flex items-end justify-center overflow-hidden">
        <Image src={d.heroImage} alt="Jageshwar Dham" fill priority className="object-cover scale-110 animate-[ken-burns_20s_ease_infinite]" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent z-10" />
        <div className="relative z-20 max-w-7xl w-full px-6 pb-16 md:pb-24">
           <div className="flex items-center gap-3 mb-6 animate-fade-in-up">
              <div className="h-px w-12 bg-amber-500" />
              <span className="text-amber-400 font-black uppercase tracking-[0.4em] text-[10px] md:text-xs">The Eternal Stone City</span>
           </div>
           <h1 className="text-5xl md:text-[11rem] font-black text-white uppercase tracking-tighter leading-[0.85] mb-8 animate-fade-in-up">
             Jageshwar <br className="md:hidden" /> <span className="text-amber-500 italic font-serif lowercase tracking-normal md:ml-48">Dham</span>
           </h1>
           <div className="flex flex-wrap items-center gap-6 text-white/70 font-bold uppercase tracking-widest text-[10px] md:text-xs">
             <span className="flex items-center gap-2"><MapPin size={16} className="text-amber-500" /> {d.location}</span>
             <span className="flex items-center gap-2"><Star size={16} className="text-amber-500" /> 8th Jyotirlinga</span>
           </div>
        </div>
      </section>

      {/* Philosophy Grid */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-slate-50">
        {d.significance.map((s, i) => (
          <div key={i} className="flex flex-col gap-5">
            <div className="w-14 h-14 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-500">{s.icon}</div>
            <h3 className="text-xl font-black uppercase tracking-tight">{s.title}</h3>
            <p className="text-slate-500 text-sm leading-relaxed font-medium">{s.desc}</p>
          </div>
        ))}
      </section>

      {/* Historical Depth Section */}
      <section className="py-24 md:py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">Deep <span className="text-amber-500 italic font-serif lowercase">Chronicles</span></h2>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px] mt-4">The Puranic & Archaeological Journey</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {d.historicalDepth.map((item, i) => (
              <div key={i} className="bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100 flex flex-col gap-6 hover:shadow-xl transition-shadow">
                <div className="flex items-center gap-4">
                  {item.icon}
                  <h3 className="font-black uppercase tracking-tight text-lg leading-none">{item.title}</h3>
                </div>
                <p className="text-slate-500 text-sm leading-relaxed font-medium">{item.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture Section */}
      <section className="py-24 md:py-32 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
         <div className="relative group">
            <div className="absolute -inset-4 bg-amber-500/10 rounded-[3.5rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative h-[500px] md:h-[750px] w-full rounded-[3rem] overflow-hidden shadow-2xl">
               <Image src="/temples/jageshwar.jpg" alt="Ancient Carvings" fill className="object-cover" />
            </div>
         </div>
         <div>
            <span className="text-amber-500 font-black text-[10px] uppercase tracking-[0.4em] mb-6 block">Divine Masonry</span>
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none mb-10">
              A Symphony <br /> in <span className="text-slate-300 italic font-serif lowercase tracking-normal">Stone</span>
            </h2>
            <div className="space-y-4 mb-12">
               {d.keyTemples.map((t, i) => (
                 <div key={i} className="p-6 bg-slate-900 rounded-[2rem] text-white flex gap-6 items-center border border-white/5 hover:border-amber-500/50 transition-colors">
                    <span className="text-amber-500 font-serif italic text-2xl">0{i+1}</span>
                    <div>
                       <h4 className="font-black uppercase text-sm tracking-widest">{t.name}</h4>
                       <p className="text-slate-400 text-xs mt-1">{t.detail}</p>
                    </div>
                 </div>
               ))}
            </div>
            <div className="bg-amber-500 p-10 rounded-[3rem] text-slate-950 italic font-serif text-2xl relative">
               <Quote className="absolute top-6 right-8 opacity-20" size={60} />
               "Where the ancient Deodars whisper, and the stone temples sing—Shiva awaits."
            </div>
         </div>
      </section>

      {/* Logistics */}
      <section className="py-24 max-w-7xl mx-auto px-6">
         <div className="flex items-center gap-4 mb-16">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none">Your <span className="text-amber-500">Arrival</span></h2>
            <div className="h-px flex-1 bg-slate-100 hidden md:block" />
         </div>
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {d.logistics.map((l, i) => (
               <div key={i} className="p-10 bg-white rounded-[3rem] border border-slate-100 hover:shadow-2xl transition-all group">
                  <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-amber-500 group-hover:text-white transition-colors">
                     {l.icon}
                  </div>
                  <h4 className="text-xl font-black uppercase mb-4">{l.mode}</h4>
                  <p className="text-slate-500 text-sm font-medium leading-relaxed">{l.details}</p>
               </div>
            ))}
         </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 md:py-32 bg-slate-950 text-white rounded-t-[4rem]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">Advanced <span className="text-amber-500 italic font-serif lowercase">Wisdom</span></h2>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px] mt-6">Traveler's Guide & Protocol</p>
          </div>
          <div className="bg-white/5 p-8 md:p-16 rounded-[4rem] border border-white/10 ">
            {d.faqs.map((f, i) => <FAQItem key={i} faq={f} />)}
          </div>
        </div>
      </section>

      {/* Final CTA with WhatsApp Integration */}
      <section className="py-24 md:py-32 bg-slate-950 text-center px-6 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <h2 className="text-6xl md:text-[8rem] font-black text-white uppercase tracking-tighter mb-10 leading-[0.85]">
            Experience <br/> <span className="text-amber-500 italic font-serif lowercase tracking-normal">Timelessness</span>
          </h2>
          <p className="text-slate-400 font-medium text-lg mb-12 max-w-2xl mx-auto italic">"Let the 8th Jyotirlinga awaken your spirit. Join Go Trek Travels for an expertly guided Vedic experience."</p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
             {/* WhatsApp: Custom Itinerary */}
             <a 
               href={getWhatsAppURL("Hi Go Trek Travels! 👋\n\nI'm interested in a *Custom Itinerary* for Jageshwar Dham. Could you please help me plan my spiritual journey?\n\nOrigin: [Enter City]\nDate: [Enter Date]")}
               target="_blank"
               rel="noopener noreferrer"
               className="w-full sm:w-auto bg-amber-500 text-slate-950 px-12 py-6 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:scale-105 transition-transform shadow-[0_20px_50px_rgba(245,158,11,0.3)] flex items-center justify-center gap-3"
             >
                <MessageCircle size={18} />
                Customize Itinerary
             </a>

             {/* WhatsApp: Download Guide */}
             <a 
               href={getWhatsAppURL("Hello! I would like to download the *Jageshwar Dham Travel Guide* PDF. Please share the file with me. 🙏")}
               target="_blank"
               rel="noopener noreferrer"
               className="w-full sm:w-auto bg-white/10 text-white border border-white/20 px-12 py-6 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-white hover:text-slate-900 transition-all flex items-center justify-center gap-3"
             >
                Download Travel Guide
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