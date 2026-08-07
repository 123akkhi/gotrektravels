"use client";

import Image from "next/image";
import { useState } from "react";
import { 
  MapPin, Calendar, Clock, Camera, ChevronDown, 
  Car, Train, Plane, Star, Quote, Info, CheckCircle2, 
  Sparkles, Heart, Coffee, Leaf
} from "lucide-react";

// ---- CMS DATA ---- //
const kainchiDhamData = {
  title: "Kainchi Dham",
  subtitle: "The Spiritual Epicenter of the Kumaon Himalayas",
  location: "Bhowali-Almora Road, Uttarakhand, India",
  heroImage: "/temples/kainchi-dham1.webp", 
  description:
    "Nestled in a serene valley carved by two hills that form a scissor (Kainchi) shape, Kainchi Dham is a global beacon of peace. Established by the miracle saint Neem Karoli Baba in 1964, this sanctuary remains a powerful center for meditation and spiritual awakening.",

  philosophy: [
    { 
      title: "Love All, Serve All", 
      desc: "Maharaj-ji's core teaching was simple yet profound. He believed in seeing the divine in every living being.",
      icon: <Heart size={20} className="text-amber-500" />
    },
    { 
      title: "The Blanket of Grace", 
      desc: "Always seen in a simple plaid blanket, Maharaj-ji symbolized humility and universal protection.",
      icon: <Leaf size={20} className="text-amber-500" />
    },
    { 
      title: "Anna Seva (Feeding)", 
      desc: "In Kainchi, no one leaves hungry. Serving Prasad is considered the highest form of worship.",
      icon: <Coffee size={20} className="text-amber-500" />
    }
  ],

  history: `
    The spiritual vibration of this valley dates back centuries. In 1962, Neem Karoli Baba envisioned a temple here, precisely where two great saints, Sadhu Premi Baba and Sombari Maharaj, had performed penance. 
    
    The ashram was formally inaugurated on June 15, 1964, with the installation of the Hanuman idol. This day is now celebrated globally as the 'Kainchi Dham Foundation Day,' attracting millions who seek the 'Jagrut' (awake) energy of the deity and the Saint.
  `,

  celebrityVisits: [
    {
      name: "Steve Jobs",
      context: "Arrived in 1974 with a backpack, seeking spiritual intuition.",
      impact: "His experiences here shaped the philosophy of simplicity that built Apple."
    },
    {
      name: "Mark Zuckerberg",
      context: "Visited in 2008 on the personal recommendation of Steve Jobs.",
      impact: "Credited this visit for giving him the clarity to scale Facebook's mission."
    },
    {
      name: "Julia Roberts",
      context: "A lifelong devotee of Neem Karoli Baba's teachings.",
      impact: "Her journey into Hinduism was deeply inspired by the 'Miracle Baba'."
    }
  ],

  howToReach: [
    {
      mode: "From Delhi by Road",
      icon: <Car className="text-amber-500" />,
      details: "Approx. 320 km (7-9 hours). Scenic drive via Moradabad, Haldwani, and Bhowali."
    },
    {
      mode: "By Train",
      icon: <Train className="text-amber-500" />,
      details: "Reach Kathgodam Station (37 km away). We arrange private pickups for a smooth 1-hour mountain drive."
    },
    {
      mode: "By Flight",
      icon: <Plane className="text-amber-500" />,
      details: "Pantnagar Airport (70 km) is the nearest. Daily flights connect from Delhi and Dehradun."
    }
  ],

  bestTime: "March to June & September to November",
  timings: "Open 7:00 AM to 6:30 PM (Varies slightly by season)",

  gallery: [
    "/temples/Kainchi.jpg",
    "/temples/Kainchi-dham1.webp",
    "/temples/kainchi-dham1.jpg",
  ],

  faqs: [
    {
      question: "Why is it called 'Kainchi'?",
      answer: "The name comes from the local term for 'scissors,' referring to the two sharp hairpin bends on the road and the intersection of two hills where the ashram is situated.",
    },
    {
      question: "Is there a specific dress code?",
      answer: "While there is no rigid uniform, visitors are expected to dress modestly (shoulders and knees covered) to respect the sanctity of the ashram.",
    },
    {
      question: "Can I take photos inside?",
      answer: "Photography is strictly prohibited inside the main temple and Maharaj-ji's room to preserve the meditative atmosphere.",
    },
  ],
};

function FAQ({ faq }: any) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-slate-100 py-6 group">
      <button
        className="flex justify-between items-center w-full text-left font-black text-slate-900 uppercase tracking-tighter text-lg md:text-xl"
        onClick={() => setOpen(!open)}
      >
        {faq.question}
        <div className={`p-2 rounded-full transition-all duration-500 ${open ? "bg-amber-500 text-white rotate-180" : "bg-slate-50 text-slate-400 group-hover:bg-slate-100"}`}>
          <ChevronDown size={20} />
        </div>
      </button>
      <div className={`grid transition-all duration-500 ease-in-out ${open ? "grid-rows-[1fr] opacity-100 mt-4" : "grid-rows-[0fr] opacity-0"}`}>
        <div className="overflow-hidden text-slate-500 font-medium leading-relaxed">
          {faq.answer}
        </div>
      </div>
    </div>
  );
}

export default function KainchiDhamPage() {
  const data = kainchiDhamData;

  return (
    <div className="bg-white text-slate-900 selection:bg-amber-100 overflow-x-hidden">
      {/* SEO Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "TouristAttraction",
            "name": "Kainchi Dham Ashram",
            "description": data.description,
            "location": {
              "@type": "Place",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Bhowali",
                "addressRegion": "Uttarakhand",
                "addressCountry": "India"
              }
            },
            "url": "https://gotrektravels.com/kainchi-dham"
          })
        }}
      />

      {/* ---- HERO SECTION ---- */}
      <section className="relative h-screen min-h-[750px] w-full flex items-end justify-center overflow-hidden">
        <Image
          src={data.heroImage}
          alt={data.title}
          fill
          priority
          className="object-cover scale-110 animate-[ken-burns_20s_ease_infinite]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent z-10" />
        
        <div className="relative z-20 max-w-7xl w-full px-6 pb-24">
           <div className="flex items-center gap-3 mb-6 animate-fade-in-up">
              <div className="h-px w-12 bg-amber-500" />
              <span className="text-amber-400 font-black uppercase tracking-[0.4em] text-[10px] md:text-xs">The Sacred Scissor Valley</span>
           </div>
           <h1 className="text-7xl md:text-[11rem] font-black text-white uppercase tracking-tighter leading-[0.8] mb-8 animate-fade-in-up delay-100">
             {data.title.split(' ')[0]} <br/> 
             <span className="text-amber-500 italic font-serif lowercase tracking-normal md:ml-40">{data.title.split(' ')[1]}</span>
           </h1>
           <div className="flex flex-wrap items-center gap-8 text-white/70 font-bold uppercase tracking-[0.2em] text-[10px] md:text-xs animate-fade-in-up delay-200">
             <span className="flex items-center gap-2"><MapPin size={16} className="text-amber-500" /> {data.location}</span>
             <span className="flex items-center gap-2"><Star size={16} className="text-amber-500" /> The Miracle Saint's Abode</span>
           </div>
        </div>
      </section>

      {/* ---- PHILOSOPHY SECTION ---- */}
      <section className="py-24 max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12 border-b border-slate-50">
        {data.philosophy.map((item, i) => (
          <div key={i} className="flex flex-col gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center">
              {item.icon}
            </div>
            <h3 className="text-xl font-black uppercase tracking-tight text-slate-900">{item.title}</h3>
            <p className="text-slate-500 font-medium leading-relaxed text-sm">{item.desc}</p>
          </div>
        ))}
      </section>

      {/* ---- INTRODUCTION & HISTORY ---- */}
      <section className="py-32 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
         <div className="relative group">
            <div className="absolute -inset-4 bg-amber-500/10 rounded-[3.5rem] blur-2xl group-hover:bg-amber-500/20 transition-all duration-700" />
            <div className="relative h-[600px] rounded-[3rem] overflow-hidden shadow-2xl">
               <Image src="/temples/Kainchi-dham1.webp" alt="Kainchi Dham Architecture" fill className="object-cover transition-transform duration-1000 group-hover:scale-110" />
            </div>
         </div>
         <div className="flex flex-col justify-center">
            <span className="text-amber-500 font-black text-[10px] uppercase tracking-[0.4em] mb-6 block">Legacy of a Saint</span>
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none mb-10">
              Where Love <br/> Becomes <span className="text-slate-300 italic font-serif lowercase tracking-normal">Infinite</span>
            </h2>
            <div className="space-y-6 text-slate-600 text-lg leading-relaxed font-medium">
               <p>{data.description}</p>
               <div className="h-px w-20 bg-amber-500/30 my-8" />
               <p className="text-base whitespace-pre-line text-slate-500">{data.history}</p>
            </div>
            <div className="mt-12 bg-slate-900 p-10 rounded-[2.5rem] text-white relative overflow-hidden group">
               <Quote className="absolute top-6 right-8 text-white/5 group-hover:text-amber-500/10 transition-colors" size={80} />
               <p className="italic font-serif text-2xl relative z-10">"Love all, serve all, feed all, remember God."</p>
               <p className="text-xs font-black uppercase tracking-[0.3em] text-amber-500 mt-6">— Maharaj-ji</p>
            </div>
         </div>
      </section>

      {/* ---- CELEBRITY LEGACY ---- */}
      <section className="py-32 bg-slate-950 text-white relative">
         <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
               <div>
                  <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4">The <span className="text-amber-500 italic font-serif lowercase tracking-normal">Silicon Valley</span> <br/> Connection</h2>
                  <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Why Global Leaders travel to Kumaon</p>
               </div>
               <Info className="text-amber-500 hidden md:block" size={40} />
            </div>
            <div className="grid md:grid-cols-3 gap-8">
               {data.celebrityVisits.map((celeb, i) => (
                 <div key={i} className="bg-white/5  p-12 rounded-[3rem] border border-white/10 hover:border-amber-500/40 transition-all duration-500 group">
                    <h3 className="text-2xl font-black uppercase tracking-tight mb-4 text-amber-500">{celeb.name}</h3>
                    <p className="text-slate-400 text-sm font-medium leading-relaxed mb-8 italic">"{celeb.context}"</p>
                    <p className="text-slate-200 text-[11px] font-black uppercase tracking-widest leading-loose">
                       {celeb.impact}
                    </p>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* ---- HOW TO REACH ---- */}
      <section className="py-32 max-w-7xl mx-auto px-6">
         <div className="flex items-center gap-4 mb-16">
            <h2 className="text-5xl font-black uppercase tracking-tighter">Your <span className="text-amber-500">Path</span></h2>
            <div className="h-px flex-1 bg-slate-100" />
         </div>
         <div className="grid md:grid-cols-3 gap-8">
            {data.howToReach.map((item, i) => (
              <div key={i} className="group p-12 bg-white rounded-[3rem] border border-slate-100 hover:shadow-2xl hover:border-transparent transition-all duration-500">
                 <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-10 group-hover:bg-amber-500 group-hover:text-white transition-colors duration-500">
                    {item.icon}
                 </div>
                 <h4 className="text-xl font-black uppercase tracking-tight mb-4">{item.mode}</h4>
                 <p className="text-slate-500 text-sm font-medium leading-relaxed">{item.details}</p>
              </div>
            ))}
         </div>
      </section>

      {/* ---- QUICK INFO ---- */}
      <section className="pb-32 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-8">
         <div className="bg-amber-500 p-16 rounded-[4rem] text-slate-950 group">
            <Clock size={48} className="mb-10 group-hover:rotate-12 transition-transform" />
            <h4 className="text-xs font-black uppercase tracking-[0.4em] mb-4 opacity-70">Visiting Hours</h4>
            <p className="text-4xl font-black uppercase tracking-tighter leading-tight">{data.timings}</p>
         </div>
         <div className="bg-slate-900 p-16 rounded-[4rem] text-white group">
            <Calendar size={48} className="mb-10 text-amber-500 group-hover:-rotate-12 transition-transform" />
            <h4 className="text-xs font-black uppercase tracking-[0.4em] mb-4 opacity-50">Best Time to Visit</h4>
            <p className="text-4xl font-black uppercase tracking-tighter leading-tight">{data.bestTime}</p>
         </div>
      </section>

      {/* ---- FAQ ---- */}
      <section className="py-32 bg-slate-50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-black uppercase tracking-tighter">Essential <span className="text-amber-500">Wisdom</span></h2>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px] mt-6">Frequently Asked Questions</p>
          </div>
          <div className="bg-white p-10 md:p-16 rounded-[4rem] shadow-sm border border-slate-100">
            {data.faqs.map((faq, i) => (
              <FAQ key={i} faq={faq} />
            ))}
          </div>
        </div>
      </section>

      {/* ---- FINAL CTA ---- */}
      <section className="py-32 bg-slate-950 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
           <Image src="/temples/Kainchi-dham.webp" alt="Background" fill className="object-cover blur-sm" />
        </div>
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <h2 className="text-6xl md:text-8xl font-black text-white uppercase tracking-tighter mb-10 leading-[0.9]">
            Begin your <br/> <span className="text-amber-500 italic font-serif lowercase tracking-normal">Pilgrimage</span>
          </h2>
          <p className="text-slate-400 font-medium text-lg mb-12 max-w-2xl mx-auto italic">"The journey to Kainchi is a journey to oneself. Let Go Trek Travels guide you to the valley of miracles."</p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
             <button className="bg-amber-500 text-slate-950 px-12 py-6 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-white transition-all shadow-[0_20px_50px_rgba(245,158,11,0.3)]">
                Inquire for Private Tour
             </button>
             <button className="bg-white/5 text-white backdrop-blur-md border border-white/10 px-12 py-6 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-white hover:text-slate-900 transition-all">
                Download Guide PDF
             </button>
          </div>
        </div>
      </section>

      {/* CSS Animations */}
      <style jsx global>{`
        @keyframes ken-burns {
          0% { transform: scale(1); }
          50% { transform: scale(1.15); }
          100% { transform: scale(1); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 1s ease-out forwards;
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .delay-100 { animation-delay: 100ms; }
        .delay-200 { animation-delay: 200ms; }
      `}</style>
    </div>
  );
}