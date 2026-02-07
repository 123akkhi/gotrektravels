"use client";
import { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, MessageCircle, Send, CheckCircle2, ArrowRight, Instagram, Globe, Sparkles, ShieldCheck } from 'lucide-react';

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");

  // --- CONFIGURATION ---
  const WHATSAPP_NUMBER = "917248285767"; // Replace with your actual 12-digit number (including country code, no '+')

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('reveal-active');
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal-up').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");

    // 1. Extract data from form
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('fullname'),
      phone: formData.get('phone'),
      peak: formData.get('expedition'),
      details: formData.get('details'),
    };

    // 2. Format the WhatsApp Message
    const message = `*New Expedition Inquiry*%0A` +
                    `--------------------------%0A` +
                    `*Name:* ${data.name}%0A` +
                    `*Phone:* ${data.phone}%0A` +
                    `*Peak:* ${data.peak}%0A` +
                    `*Details:* ${data.details}`;

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

    // 3. Simulate dispatch delay then redirect
    setTimeout(() => {
      setStatus("success");
      window.open(whatsappUrl, '_blank');
    }, 1500);
  };

  return (
    <main className="min-h-screen bg-white font-sans antialiased selection:bg-amber-200 selection:text-slate-900 overflow-x-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-32 pb-16 md:pt-48 md:pb-24 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_120%,rgba(245,158,11,0.08),rgba(255,255,255,0))] -z-10" />
        
        <div className="max-w-7xl mx-auto reveal-up">
          <div className="flex flex-col items-start gap-4 md:gap-6">
            <div className="flex items-center gap-4">
              <span className="w-8 md:w-12 h-px bg-amber-500" />
              <span className="text-amber-600 font-black uppercase tracking-[0.5em] text-[10px]">
                Inquiry Portal 2026
              </span>
            </div>
            
            <h1 className="text-5xl md:text-[10rem] font-heading font-[1000] text-slate-950 leading-[0.8] uppercase tracking-[-0.05em]">
              Start <br />
              <span className="text-amber-500 italic font-serif lowercase tracking-tight pr-2 md:pr-4">the</span>
              Journey.
            </h1>
            
            <div className="max-w-xl border-l-4 border-slate-950 pl-6 md:pl-8 mt-8 md:mt-12">
              <p className="text-slate-500 text-lg md:text-2xl font-medium leading-tight italic">
                Whether you're seeking the silence of Vyas Gufa or the heights of Om Parvat, your ascent begins with a single conversation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTION HUB */}
      <section className="max-w-7xl mx-auto px-6 pb-40">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 lg:gap-32 items-stretch">
          
          {/* LEFT: Information Architecture */}
          <div className="lg:col-span-5 flex flex-col justify-between py-4 reveal-up">
            <div className="space-y-20">
              
              <div className="group">
                <p className="text-[10px] font-black text-amber-600 uppercase tracking-[0.3em] mb-6">The Basecamp</p>
                <div className="space-y-4">
                  <h3 className="text-4xl font-heading font-black uppercase tracking-tighter text-slate-950 group-hover:text-amber-500 transition-colors duration-500">Pithoragarh</h3>
                  <div className="flex gap-4">
                    <MapPin className="text-amber-500 shrink-0" size={20} />
                    <p className="text-slate-500 text-lg font-medium leading-snug">
                      Roadways Workshop Road,<br />
                      Opp. Joshi Bhawan, Chandrabhaga,<br />
                      Pithoragarh, Uttarakhand — 262501
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-10">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] border-l-2 border-slate-200 pl-6">Instant Connection</p>
                <div className="space-y-8">
                  <a href={`tel:+${WHATSAPP_NUMBER}`} className="block text-4xl md:text-5xl font-heading font-black text-slate-950 hover:text-amber-500 transition-all tracking-tighter">
                    +91 7248285767
                  </a>
                  <div className="flex flex-wrap gap-4">
                    <a href={`https://wa.me/${WHATSAPP_NUMBER}`} className="flex items-center gap-3 bg-emerald-50 text-emerald-700 px-8 py-4 rounded-full text-[11px] font-black uppercase tracking-widest hover:bg-emerald-600 hover:text-white transition-all shadow-sm">
                      <MessageCircle size={16} strokeWidth={3} /> WhatsApp
                    </a>
                    <a href="mailto:hello@gotrek.com" className="flex items-center gap-3 bg-slate-950 text-white px-8 py-4 rounded-full text-[11px] font-black uppercase tracking-widest hover:bg-amber-500 hover:text-slate-950 transition-all shadow-xl">
                      <Mail size={16} strokeWidth={3} /> Email Dispatch
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-24 p-12 rounded-[4rem] bg-slate-950 text-white relative overflow-hidden group">
               <Globe className="absolute -right-12 -bottom-12 w-56 h-56 text-white/5 group-hover:rotate-45 transition-transform duration-[3000ms]" />
               <Sparkles className="text-amber-500 mb-6" size={32} />
               <p className="text-amber-500 font-black text-[10px] uppercase tracking-[0.3em] mb-3 italic">Verified Expeditions</p>
               <h4 className="text-2xl font-heading font-black leading-tight uppercase tracking-tight">Guiding Seekers <br/>Across the Inner Line <br/>Since 2024</h4>
               <div className="mt-6 flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                 <ShieldCheck size={14} className="text-emerald-500" /> Government Registered
               </div>
            </div>
          </div>

          {/* RIGHT: High-Performance Form */}
          <div className="lg:col-span-7 reveal-up">
            <div className="bg-slate-50/80 backdrop-blur-xl p-10 md:p-20 rounded-[5rem] border border-slate-200 shadow-2xl relative overflow-hidden">
              {status === "success" ? (
                <div className="text-center py-24 animate-in fade-in zoom-in duration-1000">
                  <div className="bg-emerald-500 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-10 shadow-3xl">
                    <CheckCircle2 className="w-12 h-12 text-white" strokeWidth={3} />
                  </div>
                  <h2 className="text-5xl font-heading font-black text-slate-950 uppercase tracking-tighter">Redirecting...</h2>
                  <p className="text-slate-500 mt-6 text-xl font-medium leading-relaxed">
                    Opening WhatsApp to complete your dispatch. <br />
                    Check your new tab.
                  </p>
                  <button onClick={() => setStatus("idle")} className="mt-16 text-slate-400 font-black uppercase text-[10px] tracking-[0.4em] hover:text-amber-600 transition-colors border-b-2 border-transparent hover:border-amber-600 pb-1">← New Inquiry</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-16 relative z-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
                    <div className="group relative">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block group-focus-within:text-amber-600 transition-colors">Full Name</label>
                      <input name="fullname" required type="text" className="w-full bg-transparent border-b-2 border-slate-200 focus:border-amber-500 outline-none py-4 transition-all font-bold text-xl text-slate-950 placeholder:text-slate-200" placeholder="Rahul Sharma" />
                    </div>
                    <div className="group relative">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block group-focus-within:text-amber-600 transition-colors">Contact Number</label>
                      <input name="phone" required type="tel" className="w-full bg-transparent border-b-2 border-slate-200 focus:border-amber-500 outline-none py-4 transition-all font-bold text-xl text-slate-950 placeholder:text-slate-200" placeholder="+91" />
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Select Your Peak</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {["Adi Kailash", "Om Parvat", "Kailash Mansarovar", "Darma Valley","Khaliya Top Munsyari"].map((item) => (
                        <label key={item} className="relative flex items-center p-6 rounded-3xl bg-white border-2 border-slate-100 cursor-pointer hover:border-amber-500 transition-all group has-[:checked]:border-amber-500 has-[:checked]:shadow-lg">
                          <input type="radio" name="expedition" value={item} className="peer hidden" defaultChecked={item === "Adi Kailash"} />
                          <div className="w-5 h-5 rounded-full border-2 border-slate-200 mr-4 group-hover:border-amber-500 peer-checked:bg-amber-500 peer-checked:border-amber-500 transition-all shadow-inner" />
                          <span className="text-xs font-black uppercase tracking-wider text-slate-400 peer-checked:text-slate-950 transition-colors">{item}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Expedition Details</label>
                    <textarea name="details" rows={4} className="w-full bg-white p-8 rounded-[3rem] border-2 border-slate-100 focus:border-amber-500 outline-none transition-all font-medium text-slate-950 resize-none shadow-sm text-lg" placeholder="Group size, preferred month, or special requirements..." />
                  </div>

                  <button 
                    disabled={status === "sending"}
                    className="w-full bg-slate-950 text-white py-10 rounded-full font-black text-[11px] uppercase tracking-[0.5em] hover:bg-emerald-600 hover:text-white transition-all shadow-3xl active:scale-95 flex items-center justify-center gap-6 group"
                  >
                    {status === "sending" ? "Processing Dispatch..." : (
                      <>
                        Dispatch to WhatsApp
                        <ArrowRight size={20} className="group-hover:translate-x-3 transition-transform duration-500" strokeWidth={3} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. VISUAL FOOTER */}
      <footer className="bg-slate-50 border-t border-slate-200 py-16 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex flex-col items-center md:items-start gap-2">
             <h2 className="text-2xl font-heading font-black tracking-tighter uppercase text-slate-950">Gotrek Expeditions</h2>
             <p className="text-slate-400 font-black uppercase tracking-[0.3em] text-[9px]">The Native Mountain Authority</p>
          </div>
          
          <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">© 2026 GoTrek India. All Rights Reserved.</p>
          
          <div className="flex gap-10">
            <Instagram size={20} className="text-slate-400 hover:text-amber-600 cursor-pointer transition-colors" strokeWidth={2.5} />
            <Globe size={20} className="text-slate-400 hover:text-amber-600 cursor-pointer transition-colors" strokeWidth={2.5} />
          </div>
        </div>
      </footer>

      <style jsx global>{`
        :root {
          --font-syne: 'Syne', sans-serif;
          --font-inter: 'Inter', sans-serif;
        }
        
        .font-heading { font-family: var(--font-syne); }
        
        .reveal-up { 
          opacity: 0; 
          transform: translateY(40px); 
          transition: all 1.2s cubic-bezier(0.16, 1, 0.3, 1); 
        }
        .reveal-active { 
          opacity: 1; 
          transform: translateY(0); 
        }
        .shadow-3xl { 
          box-shadow: 0 40px 80px -15px rgba(16, 185, 129, 0.3); 
        }
      `}</style>
    </main>
  );
}