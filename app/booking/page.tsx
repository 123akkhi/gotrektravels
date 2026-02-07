"use client";
import { useState, Suspense, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { MapPin, Calendar, Users, Info, Mountain, ShieldCheck, Clock, Loader2, ArrowRight } from 'lucide-react';

/**
 * GOTREK TRAVELS - PROFESSIONAL BOOKING SYSTEM 2026
 * Features:
 * - Dynamic WhatsApp Message Construction
 * - SEO Semantic HTML structure
 * - Real-time UI feedback (Loading states)
 * - Automatic URL Param sync
 */

function BookingForm() {
  const searchParams = useSearchParams();
  const [isRedirecting, setIsRedirecting] = useState(false);
  
  // Default selection logic
  const initialTrek = searchParams.get('trek') || "Khaliya Top";

  const [formData, setFormData] = useState({
    name: '',
    trek: initialTrek,
    date: '',
    guests: '1',
    message: ''
  });

  // Keep state in sync with URL if user navigates back/forth
  useEffect(() => {
    const trekParam = searchParams.get('trek');
    if (trekParam) {
      setFormData(prev => ({ ...prev, trek: trekParam }));
    }
  }, [searchParams]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleWhatsAppRedirect = (e: React.FormEvent) => {
    e.preventDefault();
    setIsRedirecting(true);

    const phoneNumber = "917248285767"; // REPLACE WITH YOUR ACTUAL BUSINESS NUMBER
    
    /**
     * PROFESSIONAL WHATSAPP MESSAGE STRUCTURE
     * Uses %0A for new lines and * for Bold text
     */
    const text = `*🚨 NEW EXPEDITION INQUIRY - 2026*%0A` +
                 `--------------------------------%0A` +
                 `*👤 Full Name:* ${formData.name}%0A` +
                 `*🏔️ Selected:* ${formData.trek}%0A` +
                 `*📅 Start Date:* ${formData.date}%0A` +
                 `*👥 Group Size:* ${formData.guests} Persons%0A` +
                 `*💬 Note:* ${formData.message || 'Standard Package'}%0A` +
                 `--------------------------------%0A` +
                 `_Sent via Gotrek Travels Official Web Portal_`;

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${text}`;

    // Professional UX delay before opening tab
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      setIsRedirecting(false);
    }, 1000);
  };

  return (
    <div className="grid lg:grid-cols-5 gap-12 items-start">
      
      {/* 1. EXPEDITION SUMMARY CARD (Left Side) */}
      <aside className="lg:col-span-2 space-y-6 order-2 lg:order-1">
        <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden border border-white/5">
          <div className="relative z-10">
            <div className="bg-amber-500 text-slate-900 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest w-fit mb-4">
              Selected Adventure
            </div>
            <h2 className="text-4xl font-black uppercase tracking-tighter mb-2 leading-none">
              {formData.trek}
            </h2>
            <div className="flex items-center gap-2 text-amber-500 text-xs font-bold uppercase tracking-widest mb-8">
              <MapPin size={14} /> Kumaon, Pithoragarh, UK
            </div>
            
            <div className="space-y-6 border-t border-white/10 pt-8">
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-amber-500 border border-white/10">
                  <Clock size={22} />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest">Availability</p>
                  <p className="text-sm font-bold uppercase">2026 Season Open</p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-amber-500 border border-white/10">
                  <ShieldCheck size={22} />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest">Expedition Safety</p>
                  <p className="text-sm font-bold uppercase">Native Ground Team</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Decorative Mountain Icon */}
          <Mountain className="absolute -bottom-12 -right-12 text-white/5 w-48 h-48 pointer-events-none" />
        </div>

        {/* Informational Note */}
        <div className="bg-white p-6 rounded-[2rem] border border-slate-200 flex gap-4 shadow-sm">
          <div className="bg-amber-100 p-2 rounded-lg h-fit">
            <Info className="text-amber-600" size={18} />
          </div>
          <div>
            <h4 className="text-xs font-black uppercase text-slate-900 mb-1">Permit Requirements</h4>
            <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
              Inner Line Permits and Border transit clearances are managed by our Pithoragarh office once booking is locked.
            </p>
          </div>
        </div>
      </aside>

      {/* 2. REGISTRATION FORM (Right Side) */}
      <section className="lg:col-span-3 bg-white p-8 md:p-12 rounded-[3.5rem] shadow-2xl border border-slate-100 order-1 lg:order-2">
        <form onSubmit={handleWhatsAppRedirect} className="space-y-8">
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase text-slate-400 ml-1 tracking-[0.15em]">Guest Name</label>
              <input 
                required 
                type="text" 
                name="name" 
                value={formData.name} 
                onChange={handleChange} 
                placeholder="Enter Full Name" 
                className="w-full p-5 rounded-2xl bg-slate-50 border-2 border-slate-50 focus:border-amber-500 focus:bg-white transition-all outline-none font-bold text-slate-900 placeholder:text-slate-300" 
              />
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase text-slate-400 ml-1 tracking-[0.15em]">Expedition</label>
              <div className="relative">
                <select 
                  name="trek" 
                  value={formData.trek} 
                  onChange={handleChange} 
                  className="w-full p-5 rounded-2xl bg-slate-50 border-2 border-slate-50 focus:border-amber-500 focus:bg-white transition-all outline-none font-bold text-slate-900 appearance-none cursor-pointer"
                >
                   <option value="Adi Kailash">Adi Kailash</option>
                  <option value="Khaliya Top">Khaliya Top (Munsyari)</option>
                  <option value="Om Parvat">Om Parvat Darshan</option>
                  <option value="Darma Valley">Darma Valley</option>
                  <option value="Kailash Mansarovar">Kailash Mansarovar</option>
                  
                </select>
                <ArrowRight className="absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 pointer-events-none rotate-90" />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <label className="flex items-center gap-2 text-[10px] font-black uppercase text-slate-400 ml-1 tracking-[0.15em]">
                <Calendar size={14} className="text-amber-500" /> Planned Start Date
              </label>
              <input 
                required 
                type="date" 
                name="date" 
                value={formData.date} 
                onChange={handleChange} 
                className="w-full p-5 rounded-2xl bg-slate-50 border-2 border-slate-50 focus:border-amber-500 focus:bg-white transition-all outline-none font-bold text-slate-900" 
              />
            </div>
            <div className="space-y-3">
              <label className="flex items-center gap-2 text-[10px] font-black uppercase text-slate-400 ml-1 tracking-[0.15em]">
                <Users size={14} className="text-amber-500" /> Total Travelers
              </label>
              <input 
                type="number" 
                name="guests" 
                min="1" 
                value={formData.guests} 
                onChange={handleChange} 
                className="w-full p-5 rounded-2xl bg-slate-50 border-2 border-slate-50 focus:border-amber-500 focus:bg-white transition-all outline-none font-bold text-slate-900" 
              />
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase text-slate-400 ml-1 tracking-[0.15em]">Additional Requests / Medical</label>
            <textarea 
              name="message" 
              value={formData.message} 
              onChange={handleChange} 
              rows={4} 
              placeholder="Tell us about food preferences or health conditions..." 
              className="w-full p-5 rounded-2xl bg-slate-50 border-2 border-slate-50 focus:border-amber-500 focus:bg-white transition-all outline-none font-medium text-slate-700 placeholder:text-slate-300"
            ></textarea>
          </div>

          <button 
            type="submit" 
            disabled={isRedirecting}
            className={`w-full py-6 rounded-2xl font-black text-xs uppercase tracking-[0.25em] flex items-center justify-center gap-4 transition-all transform active:scale-[0.98] shadow-2xl ${
              isRedirecting 
              ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
              : 'bg-[#25D366] text-white hover:bg-slate-900 shadow-green-500/20 hover:shadow-slate-900/30'
            }`}
          >
            {isRedirecting ? (
              <Loader2 className="w-6 h-6 animate-spin" />
            ) : (
              <>
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.415-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                Secure Slot on WhatsApp
              </>
            )}
          </button>
        </form>
      </section>
    </div>
  );
}

export default function BookingPage() {
  return (
    <main className="min-h-screen pt-32 pb-20 bg-slate-50 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* SEO Header Section */}
        <header className="max-w-3xl mb-16">
          <h1 className="text-5xl md:text-8xl font-[1000] text-slate-900 uppercase tracking-tighter leading-[0.85] mb-8">
            Start Your <span className="text-amber-500 italic font-serif lowercase tracking-normal">journey</span>
          </h1>
          <p className="text-slate-500 text-lg md:text-xl font-medium leading-relaxed border-l-4 border-amber-500 pl-6">
            Official registration portal for Gotrek Travels. Complete your details below to receive a customized itinerary and availability report on your WhatsApp.
          </p>
        </header>
        
        {/* Form with Fallback */}
        <Suspense fallback={
          <div className="h-96 flex flex-col items-center justify-center gap-4">
            <Loader2 className="animate-spin text-amber-500" size={40} />
            <p className="font-black uppercase tracking-[0.3em] text-slate-400 animate-pulse text-xs">Synchronizing Portal...</p>
          </div>
        }>
          <BookingForm />
        </Suspense>

        {/* Professional Footer */}
        <footer className="mt-32 border-t border-slate-200 pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="space-y-2">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">© 2026 Gotrek Travels Pithoragarh</p>
            <p className="text-[9px] font-bold text-slate-300 uppercase tracking-tight">Regd. Uttarakhand Adventure Tourism Unit</p>
          </div>
          <div className="flex gap-10">
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-amber-500 transition-colors cursor-pointer border-b border-transparent hover:border-amber-500">Security Policy</span>
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-amber-500 transition-colors cursor-pointer border-b border-transparent hover:border-amber-500">Refund Terms</span>
          </div>
        </footer>
      </div>
    </main>
  );
}