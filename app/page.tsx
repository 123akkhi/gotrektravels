"use client";
import { useState, useEffect, memo } from 'react';
import Link from 'next/link';
import Image from 'next/image'; 
import ExpeditionCard from '../components/ExpeditionCard';
import WhyChooseUs from '../components/WhyChooseUs';
import { X, CheckCircle2, ArrowRight, Loader2, Landmark, Sparkles, Map, Compass } from 'lucide-react';

// --- 0. LIVE RUNNING TEXT COMPONENT ---
const LiveTicker = memo(() => (
  <div className="fixed top-0 left-0 w-full bg-slate-900 border-b border-white/10 z-[110] py-2.5 overflow-hidden select-none">
    <div className="flex animate-marquee whitespace-nowrap will-change-transform">
      {[...Array(8)].map((_, i) => (
        <div key={i} className="flex items-center gap-8 px-4">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 bg-red-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
            <span className="text-[10px] font-black text-amber-500 uppercase tracking-[0.2em]">
              2026 Bookings Open
            </span>
          </div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            • Limited Permits for Adi Kailash & Om Parvat
          </span>
        </div>
      ))}
    </div>
  </div>
));
LiveTicker.displayName = "LiveTicker";

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeReview, setActiveReview] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [showPopup, setShowPopup] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [dontShowAgain, setDontShowAgain] = useState(false);

  const PLACE_ID = "ChIJC769V8T-sCUREwEgJEDTXCM";
  const WHATSAPP_NUMBER = "917248285767"; 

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
  

  const slides = [
    { title: "Adi Kailash", subtitle: "The Chhota Kailash", image: "/gallery/adi-kailash.jpg" },
    { title: "Om Parvat", subtitle: "The Miraculous 'Om'", image: "/gallery/om-parvat.jpg" },
    { title: "Kailash Mansarovar", subtitle: "The Sacred Journey", image: "/gallery/mansarovar.jpg" },
    { title: "Darma Valley", subtitle: "The Hidden Gem", image: "/gallery/darma-valley.jpg" }
  ];

  const expeditions = [
    { title: "Khaliya Top Trek", location: "Munsyari, UK", duration: "4 Days", price: "12,500", slug: "munsyari", image: "/gallery/khaliya-top.jpg" },
    { title: "Adi Kailash Yatra", location: "Pithoragarh, UK", duration: "5 Days", price: "35,000", slug: "adi-kailash", image: "/gallery/adi-kailash.jpg" },
    { title: "Om Parvat Darshan", location: "Dharchula, UK", duration: "5 Days", price: "35,000", slug: "om-parvat", image: "/gallery/om-parvat.jpg" },
    { title: "Kailash Mansarovar", location: "Tibet Border", duration: "14 Days", price: "2,50,000", slug: "kailash-mansarovar", image: "/gallery/mansarovar.jpg" },
    { title: "Darma Valley", location: "Kumaon Himalayas", duration: "4 Days", price: "25,000", slug: "darma-valley", image: "/gallery/darma-valley.jpg" }
  ];

  const reviews = [
    { name: "Sakshi Karnwal", text: 	"The staff was friendly, responsive, and truly cared about our comfort.", date: "2 months ago", initial: "A" },
    { name: "Manasi Mehrotra", text: "Best possible accommodation was arranged and every small concern was addressed."
, date: "1 month ago", initial: "R" },
    { name: "Lokesh Chandra", text: "Had an unforgettable trip with Gotrek on the Adi Kailash and Om Parvat Yatra! The planning was spot-on, the weather was clear, and every highlight was beautifully visible. Even in freezing temperatures, the team’s warm hospitality and comfortable accommodations made the journey amazing. The pricing was absolutely worth it, and the overall experience from start to finish was just perfect. Highly recommend Gotrek for anyone looking for a well-organized and memorable trip!", date: "3 weeks ago", initial: "S" },
  ];

  const faqs = [
    { q: "When is the best time to visit Adi Kailash?", a: "The most favorable time is from June to September when the weather is clear and roads are accessible." },
    { q: "Is a medical certificate required?", a: "Yes, due to the high altitude (above 14,000ft), a physical fitness certificate from a registered doctor is mandatory for your safety." },
    { q: "Are permits included in the package?", a: "Absolutely. Gotrek Travels manages all Inner Line Permits (ILP) and forest clearances required for these border region expeditions." },
    { q: "What kind of clothing should I carry?", a: "Layering is key. We recommend heavy woolens, a waterproof down jacket, trekking shoes with good grip, and thermal inners." }
  ];

  useEffect(() => {
    const isHidden = localStorage.getItem('hideExpeditionPopup');
    if (!isHidden) {
      const timer = setTimeout(() => setShowPopup(true), 2500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClosePopup = () => {
    if (dontShowAgain) {
      localStorage.setItem('hideExpeditionPopup', 'true');
    }
    setShowPopup(false);
  };

  const sacredTemples = [
    { 
      name: "Kainchi Dham", 
      deity: "Neem Karoli Baba", 
      image: "/temples/kainchi.jpg",
      desc: "The world-renowned ashram that inspired global leaders. A sanctuary of peace and the first stop on our spiritual journey.",
      icon: <Sparkles className="text-amber-500" /> 
    },
    { 
      name: "Chitai Golu Devta", 
      deity: "God of Justice", 
      image: "/temples/chitai.jpg",
      desc: "The temple of a thousand bells. Pilgrims leave bells here to seek divine justice and a safe passage through the Himalayas.",
      icon: <CheckCircle2 className="text-amber-500" /> 
    },
    { 
      name: "Jageshwar Dham", 
      deity: "Lord Shiva", 
      image: "/temples/jageshwar.jpg",
      desc: "A complex of 124 ancient stone temples nestled in a dense cedar forest. One of the 12 Jyotirlingas as per local belief.",
      icon: <Landmark className="text-amber-500" /> 
    },
    { 
      name: "Patal Bhuvaneshwar", 
      deity: "Cave Temple", 
      image: "/temples/patal.jpg",
      desc: "A limestone cave temple where it is believed 33 crore deities reside. A mystical journey into the earth's core.",
      icon: <Map className="text-amber-500" /> 
    }
  ];

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const name = formData.get("fullName");
    const phone = formData.get("phone");
    const destination = formData.get("destination");

    const message = `*New Inquiry: Gotrek Travels*%0A%0A` +
                    `*Name:* ${name}%0A` +
                    `*WhatsApp:* ${phone}%0A` +
                    `*Destination:* ${destination}%0A%0A` +
                    `_Please share the 2026 PDF itinerary and permit details._`;

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);
      window.open(whatsappUrl, '_blank');
    }, 1500);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  useEffect(() => {
    const reviewTimer = setInterval(() => {
      setActiveReview((prev) => (prev + 1) % reviews.length);
    }, 4000);
    return () => clearInterval(reviewTimer);
  }, [reviews.length]);

  return (
    <main className="min-h-screen bg-white overflow-x-hidden selection:bg-amber-500">
      
      <LiveTicker />

      {/* --- LEAD GENERATION MODAL --- */}
      {showPopup && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-xl animate-in fade-in duration-500" onClick={handleClosePopup} />
          <div className="relative bg-white w-full max-w-4xl min-h-[550px] rounded-[3rem] overflow-hidden shadow-[0_32px_64px_-15px_rgba(0,0,0,0.3)] flex flex-col md:flex-row animate-in zoom-in slide-in-from-bottom-12 duration-700">
            <div className="hidden md:flex w-[40%] bg-slate-900 relative p-12 flex-col justify-between overflow-hidden">
                <div className="absolute inset-0 opacity-40">
                   <Image src="/gallery/adi-kailash.jpg" alt="Adi Kailash" fill className="object-cover scale-110" />
                   <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-transparent to-slate-900" />
                </div>
                <div className="relative z-10">
                  <div className="w-12 h-1.5 bg-amber-500 mb-6 rounded-full" />
                  <h3 className="text-4xl font-[1000] text-white uppercase tracking-tighter leading-[0.9]">
                    Your Sacred <br/> <span className="text-amber-500 font-serif italic lowercase tracking-normal">journey</span> <br/> Begins Here.
                  </h3>
                </div>
                <div className="relative z-10 space-y-6">
                   <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10">
                     <div className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
                     <span className="text-[10px] text-white font-black uppercase tracking-[0.2em]">2026 Permits Now Open</span>
                   </div>
                   <p className="text-slate-400 text-xs font-bold leading-relaxed uppercase tracking-widest">Join 5,000+ pilgrims in the Himalayas.</p>
                </div>
            </div>

            <div className="flex-1 p-8 md:p-14 bg-white relative flex flex-col justify-center">
              <button onClick={handleClosePopup} className="absolute top-8 right-8 p-2 text-slate-300 hover:text-slate-900 hover:rotate-90 transition-all duration-300">
                <X size={28} strokeWidth={2.5} />
              </button>

              {!formSubmitted ? (
                <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                  <span className="text-amber-500 font-black text-[10px] uppercase tracking-[0.4em] mb-3 block">Personalized Planning</span>
                  <h2 className="text-4xl md:text-5xl font-[1000] text-slate-900 uppercase tracking-tighter mb-8 leading-none">Get Trek <span className="text-amber-500">Itinerary</span></h2>
                  <form className="space-y-5" onSubmit={handleFormSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">Full Name</label>
                        <input required name="fullName" type="text" placeholder="Enter name" className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold focus:border-amber-500 focus:bg-white transition-all outline-none" />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">WhatsApp No.</label>
                        <input required name="phone" type="tel" placeholder="+91 00000 00000" className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold focus:border-amber-500 focus:bg-white transition-all outline-none" />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">Choose Destination</label>
                      <div className="relative">
                        <select name="destination" className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold focus:border-amber-500 focus:bg-white transition-all outline-none appearance-none cursor-pointer">
                          <option value="Adi Kailash & Om Parvat">Adi Kailash & Om Parvat</option>
                          <option value="Kailash Mansarovar (via Nepal)">Kailash Mansarovar (via Nepal)</option>
                          <option value="Darma Valley & Panchachuli">Darma Valley & Panchachuli</option>
                          <option value="Winter Snow Treks">Winter Snow Treks</option>
                        </select>
                        <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                            <ArrowRight size={16} className="rotate-90" />
                        </div>
                      </div>
                    </div>
                    <div className="pt-4">
                      <button disabled={isSubmitting} type="submit" className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black text-xs uppercase tracking-[0.3em] hover:bg-amber-500 hover:text-slate-900 transition-all shadow-xl flex items-center justify-center gap-3 disabled:opacity-70 group">
                        {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <><span>Get Details on WhatsApp</span><ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" /></>}
                      </button>
                    </div>
                    <div className="flex items-center justify-center gap-3 mt-8">
                      <input type="checkbox" id="dontShowModal" className="w-4 h-4 rounded border-slate-300 text-amber-500 focus:ring-amber-500 cursor-pointer" onChange={(e) => setDontShowAgain(e.target.checked)} />
                      <label htmlFor="dontShowModal" className="text-[9px] font-bold text-slate-400 uppercase tracking-widest cursor-pointer hover:text-slate-600 transition-colors">Don't show this again</label>
                    </div>
                  </form>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center animate-in zoom-in duration-700">
                  <div className="w-20 h-20 md:w-24 md:h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mb-8">
                    <CheckCircle2 strokeWidth={1.5} className="w-10 h-10 md:w-12 md:h-12" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-[1000] text-slate-900 uppercase tracking-tighter mb-3">Connecting...</h2>
                  <p className="text-slate-500 font-medium text-sm md:text-base leading-relaxed mb-10 max-w-[280px]">Opening WhatsApp to share your personalized itinerary.</p>
                  <button onClick={handleClosePopup} className="px-10 py-4 bg-slate-100 text-slate-600 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-all">Back to Website</button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* --- HERO SECTION --- */}
      <section className="relative h-screen flex items-center justify-center text-white overflow-hidden bg-slate-900 pt-8">
        {slides.map((slide, index) => (
          <div key={index} className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"}`}>
            <div className="absolute inset-0 bg-black/50 z-10" />
            <Image src={slide.image} alt={slide.title} fill priority={index === 0} className={`object-cover transition-transform duration-[7000ms] ${index === currentSlide ? "scale-110" : "scale-100"}`} sizes="100vw" />
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6">
              <div className={`transition-all duration-1000 transform ${index === currentSlide ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}>
                <span className="text-amber-500 font-bold tracking-[0.5em] uppercase mb-4 text-[10px] md:text-sm block">{slide.subtitle}</span>
                <h1 className="text-5xl md:text-9xl font-black mb-8 tracking-tighter leading-[0.95] uppercase text-white drop-shadow-2xl">{slide.title}</h1>
                <Link href="/booking" className="inline-block bg-amber-500 hover:bg-white text-slate-900 px-10 py-4 md:px-12 md:py-5 rounded-full font-black text-sm md:text-lg transition-all shadow-2xl tracking-widest uppercase">Talk To Our Expert</Link>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* --- EXPEDITIONS GRID --- */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-6">
        <div className="reveal flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16 border-b border-slate-100 pb-10">
          <div>
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 uppercase tracking-tighter leading-none">Popular <span className="text-amber-500">Treks</span></h2>
            <div className="w-16 md:w-24 h-2 bg-amber-500 mt-4 rounded-full"></div>
          </div>
          <p className="text-slate-400 max-w-sm text-[10px] md:text-sm font-bold uppercase tracking-widest mt-6 md:mt-0 md:text-right">Meticulously planned expeditions for the spiritual soul</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {expeditions.map((trek, i) => (
            <div key={trek.slug} className="reveal" style={{ transitionDelay: `${i * 150}ms` }}>
              <ExpeditionCard {...trek} />
            </div>
          ))}
        </div>
      </section>

      {/* --- SACRED TEMPLES SECTION --- */}
      <section className="py-20 md:py-32 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="reveal mb-16 md:mb-24">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-12 bg-amber-500" />
              <span className="text-amber-500 font-black uppercase tracking-[0.4em] text-[10px]">The Sacred Circuit</span>
            </div>
            <h2 className="text-5xl md:text-8xl font-[1000] text-slate-900 uppercase tracking-tighter leading-[0.85] mb-8">
              The Temples <br/> <span className="text-amber-500 italic font-serif lowercase tracking-normal">of</span> Kumaon
            </h2>
            <p className="text-slate-500 max-w-2xl font-medium text-lg leading-relaxed">
              Your journey to Adi Kailash is incomplete without seeking blessings at these ancient portals. We curate your route to include the most significant spiritual landmarks of the Himalayas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {sacredTemples.map((temple, i) => (
              <div key={i} className="reveal group rounded-[3rem] bg-slate-50 border border-slate-100 overflow-hidden hover:bg-slate-900 transition-all duration-500" style={{ transitionDelay: `${i * 100}ms` }}>
                
                {/* Temple Image Header */}
                <div className="relative h-48 w-full overflow-hidden">
                  <Image 
                    src={temple.image} 
                    alt={temple.name} 
                    fill 
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-4 left-6 w-10 h-10 bg-white group-hover:bg-amber-500 rounded-xl flex items-center justify-center shadow-lg transition-colors duration-500">
                    {temple.icon}
                  </div>
                </div>

                <div className="p-8 pt-6">
                  <h3 className="text-2xl font-black text-slate-900 group-hover:text-white uppercase tracking-tighter mb-2">{temple.name}</h3>
                  <p className="text-amber-500 text-[10px] font-black uppercase tracking-widest mb-4">{temple.deity}</p>
                  <p className="text-slate-500 group-hover:text-slate-400 text-sm font-medium leading-relaxed">{temple.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="reveal"><WhyChooseUs /></div>

      {/* --- GOOGLE REVIEWS SECTION --- */}
      <section className="reveal py-20 md:py-24 bg-slate-50 overflow-hidden relative">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-2 md:gap-3 mb-4">
             <Image src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png" alt="Google" width={60} height={20} className="object-contain" />
            <span className="text-slate-400 font-black uppercase tracking-[0.2em] text-[9px] md:text-[10px]">Official Reviews</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-black text-slate-900 uppercase tracking-tighter mt-2 mb-12 md:mb-16">Trusted by <span className="text-amber-500">Pilgrims</span></h2>

          <div className="relative h-[400px] md:h-[320px]">
            {reviews.map((review, index) => (
              <div key={index} className={`absolute inset-0 transition-all duration-700 ease-in-out transform ${index === activeReview ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-95 pointer-events-none"}`}>
                <div className="bg-white p-6 md:p-12 rounded-[2rem] md:rounded-[2.5rem] shadow-xl border border-slate-100 text-left">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-slate-100 rounded-full flex items-center justify-center font-black text-slate-400 text-base md:text-lg border border-slate-200">{review.initial}</div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-slate-900 font-black text-xs md:text-sm uppercase tracking-tight">{review.name}</h4>
                        <CheckCircle2 className="w-4 h-4 text-blue-500 fill-blue-500" />
                      </div>
                      <p className="text-slate-400 text-[10px] font-bold">{review.date}</p>
                    </div>
                  </div>
                  <div className="flex gap-0.5 mb-4 text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-4 h-4 md:w-5 md:h-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                    ))}
                  </div>
                  <p className="text-base md:text-xl text-slate-700 font-medium leading-relaxed italic">"{review.text}"</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex justify-center gap-3 mt-6">
            {reviews.map((_, i) => (
              <button key={i} onClick={() => setActiveReview(i)} className={`h-1.5 transition-all duration-500 rounded-full ${i === activeReview ? "w-10 bg-amber-500" : "w-3 bg-slate-200"}`} />
            ))}
          </div>

          <div className="mt-12 md:mt-16 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-10 border-t border-slate-200 pt-10 md:pt-12">
            <div className="text-center md:text-left">
              <p className="text-slate-900 font-black text-3xl md:text-4xl tracking-tighter">4.9/5.0</p>
              <div className="flex justify-center md:justify-start gap-1 text-amber-500 my-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                ))}
              </div>
              <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Verified by Google Maps</p>
            </div>
            <div className="h-12 w-px bg-slate-200 hidden md:block" />
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <a 
                href={`https://www.google.com/maps/place/?q=place_id:${PLACE_ID}`} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-slate-900 text-white px-8 py-4 rounded-xl md:rounded-2xl font-black text-[10px] md:text-xs uppercase tracking-widest active:scale-95 md:hover:bg-amber-500 transition-all flex items-center justify-center gap-3 shadow-xl group"
              >
                <span>Read All Reviews</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href={`https://search.google.com/local/writereview?placeid=${PLACE_ID}`} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-white border-2 border-slate-900 text-slate-900 px-8 py-4 rounded-xl md:rounded-2xl font-black text-[10px] md:text-xs uppercase tracking-widest active:scale-95 md:hover:bg-slate-900 md:hover:text-white transition-all text-center"
              >
                Write a Review
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* --- FAQ SECTION --- */}
      <section className="py-20 md:py-24 max-w-3xl mx-auto px-6">
        <div className="reveal text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 uppercase tracking-tighter">Travel <span className="text-amber-500">FAQ</span></h2>
          <div className="w-12 h-1.5 bg-amber-500 mx-auto mt-4 rounded-full"></div>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="reveal" style={{ transitionDelay: `${index * 100}ms` }}>
                <div className={`border-2 rounded-2xl transition-all duration-300 ${openFaq === index ? 'border-amber-500 bg-amber-50/20' : 'border-slate-100'}`}>
                    <button onClick={() => setOpenFaq(openFaq === index ? null : index)} className="w-full flex items-center justify-between p-6 text-left">
                        <span className="font-black text-slate-900 uppercase tracking-tight text-sm md:text-base">{faq.q}</span>
                        <ArrowRight className={`transition-all duration-300 ${openFaq === index ? 'rotate-90 text-amber-500' : 'text-slate-400 rotate-0'}`} />
                    </button>
                    <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openFaq === index ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'}`}><div className="p-6 pt-0 text-slate-600 font-medium leading-relaxed">{faq.a}</div></div>
                </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- FINAL CTA --- */}
      <section className="reveal py-20 md:py-24 bg-slate-900 text-center px-6">
        <h2 className="text-3xl md:text-6xl font-black text-white uppercase tracking-tighter mb-8 leading-tight">Ready to begin your <br/> <span className="text-amber-500 italic font-serif lowercase tracking-normal">sacred</span> Quest?</h2>
        <Link href="/booking" className="inline-block bg-white text-slate-900 px-10 py-4 md:px-14 md:py-5 rounded-full font-black text-base md:text-lg hover:bg-amber-500 transition-all uppercase tracking-widest shadow-2xl">Reserve a Slot</Link>
      </section>

      <style jsx global>{`
        .reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.8s cubic-bezier(0.5, 1, 0.89, 1), transform 0.8s cubic-bezier(0.5, 1, 0.89, 1);
        }
        .reveal-active {
          opacity: 1;
          transform: translateY(0);
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
      `}</style>
    </main>
  );
}