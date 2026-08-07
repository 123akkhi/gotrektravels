"use client";
import React, { useState, Suspense, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  MapPin, Calendar, Mountain,
  ShieldCheck, Clock, Loader2, ArrowRight,
  Globe, HeartPulse, CheckCircle2,
  Star, Phone, FileText, Compass, CreditCard
} from 'lucide-react';

function BookingForm() {
  const searchParams = useSearchParams();
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [liveViewers, setLiveViewers] = useState(14);
  const [paymentMethod, setPaymentMethod] = useState<'whatsapp' | 'razorpay'>('whatsapp');

  const initialTrek = searchParams.get('trek') || "Adi Kailash & Om Parvat — Chhota Kailash";

  const [formData, setFormData] = useState({
    name: '',
    trek: initialTrek,
    package: 'Standard',
    date: '',
    guests: '1',
    departure: '',
    message: ''
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveViewers(Math.floor(Math.random() * (22 - 9 + 1) + 9));
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      alert("Please enter Pilgrim Full Name.");
      return false;
    }
    if (!formData.date) {
      alert("Please select a Preferred Start Date.");
      return false;
    }
    if (!formData.departure) {
      alert("Please select your Departure City.");
      return false;
    }
    return true;
  };

  const handleWhatsAppRedirect = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsRedirecting(true);
    const phoneNumber = "917248285767";

    const text =
      `*🏔️ NEW YATRA REGISTRATION — GOTREK TRAVELS 2026*%0A` +
      `━━━━━━━━━━━━━━━━━━━━━━━━━━%0A` +
      `*👤 PILGRIM NAME:* ${formData.name}%0A` +
      `*🗺️ EXPEDITION:* ${formData.trek}%0A` +
      `*🎯 PACKAGE:* ${formData.package} Package%0A` +
      `*📅 PREFERRED DATE:* ${formData.date}%0A` +
      `*🚌 DEPARTURE FROM:* ${formData.departure}%0A` +
      `*👥 GROUP SIZE:* ${formData.guests} Traveller(s)%0A` +
      `*💬 SPECIAL REQUESTS:* ${formData.message || 'None'}%0A` +
      `━━━━━━━━━━━━━━━━━━━━━━━━━━%0A` +
      `_Please share the 2026 itinerary PDF, Inner Line Permit checklist & pricing._`;

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${text}`;
    setTimeout(() => {
      window.location.href = whatsappUrl;
      setIsRedirecting(false);
    }, 8000);
  };

  const handleRazorpayRedirect = () => {
    if (!validateForm()) return;

    // Save full booking details to local storage for the success page
    if (typeof window !== "undefined") {
      localStorage.setItem("gotrek_booking_details", JSON.stringify(formData));
    }

    const razorpayUrl = "https://razorpay.me/@gotrektravels";
    
    // Production-safe redirect to bypass aggressive mobile pop-up blockers
    window.location.href = razorpayUrl;
  };

  const trekOptions = [
    { value: "Adi Kailash & Om Parvat Standard Package— Chhota Kailash", label: "Adi Kailash & Om Parvat Standard Package — Chhota Kailash (Most Popular)" },
    { value: "Adi Kailash & Om Parvat Premium Package— Chhota Kailash", label: "Adi Kailash & Om Parvat Premium Package — Chhota Kailash (Most Popular)" },
    { value: "Kailash Mansarovar Yatra 2026", label: "Kailash Mansarovar Yatra 2026 — Lipulekh Pass" },
    { value: "Aerial Kailash Mansarovar Darshan", label: "Aerial Kailash Mansarovar Darshan — Lucknow" },
    { value: "Darma Valley & Panchachuli Expedition", label: "Darma Valley & Panchachuli Expedition" },
    { value: "Khaliya Top Trek — Munsyari", label: "Khaliya Top Trek — Munsyari, Kumaon" },
    { value: "Char Dham Yatra 2026", label: "Char Dham Yatra 2026 — Badrinath · Kedarnath · Gangotri · Yamunotri" },
  ];

  const departureOptions = [
    "Delhi / NCR",
    "Kathgodam / Haldwani",
    "Pithoragarh",
    "Tanakpur",
    "Lucknow",
    "Mumbai",
    "Bangalore",
    "Other City",
  ];

  const trekMeta: Record<string, { altitude: string; duration: string; permit: string; opens: string }> = {
    default: { altitude: "5,945 m (19,505 ft)", duration: "5 Days · 4 Nights", permit: "Inner Line Permit (ILP)", opens: "May 8, 2026" },
  };
  const meta = trekMeta[formData.trek] ?? trekMeta["default"];

  return (
    <div className="grid lg:grid-cols-12 gap-8 items-start">
      {/* LEFT SIDEBAR — 5 COLS */}
      <aside className="lg:col-span-5 space-y-5 order-2 lg:order-1">
        <div
          className="group relative rounded-[3rem] overflow-hidden p-10 shadow-2xl transition-all duration-700 border border-white/10"
          style={{ background: "linear-gradient(135deg,#0a0f1e 0%,#0f1a10 100%)" }}
        >
          <div className="absolute top-0 right-0 w-72 h-72 rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle,rgba(245,158,11,0.12),transparent)", filter: "blur(60px)" }} />
          <Mountain className="absolute -bottom-14 -right-14 text-white/[0.04] w-64 h-64 rotate-12 pointer-events-none" />

          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-7 px-4 py-2.5 rounded-2xl w-fit"
              style={{ background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.18)" }}>
              <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse"
                style={{ boxShadow: "0 0 8px rgba(245,158,11,0.9)" }} />
              <p className="text-[9px] font-black text-amber-400 uppercase tracking-widest">
                {liveViewers} pilgrims viewing this right now
              </p>
            </div>

            <span className="inline-block px-4 py-1.5 rounded-full text-amber-500 text-[9px] font-black uppercase tracking-[0.2em] mb-4"
              style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}>
              2026 Season · Opens May 8
            </span>

            <h2
              className="text-white uppercase tracking-tighter leading-none mb-2 group-hover:text-amber-400 transition-colors duration-500"
              style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(36px,5vw,56px)" }}
            >
              {formData.trek.split('—')[0].trim()}
            </h2>
            <p className="text-amber-400/70 font-medium text-sm mb-8 italic">
              {formData.trek.split('—')[1]?.trim() || "Kumaon Himalayas, Uttarakhand"}
            </p>

            <div className="grid grid-cols-2 gap-3 mb-8">
              {[
                { icon: <Mountain size={16} />, label: "Max Altitude", val: meta.altitude },
                { icon: <Clock size={16} />, label: "Duration", val: meta.duration },
                { icon: <FileText size={16} />, label: "Permit", val: meta.permit },
                { icon: <Calendar size={16} />, label: "Season Opens", val: meta.opens },
              ].map((item) => (
                <div key={item.label}
                  className="p-4 rounded-2xl transition-colors"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}>
                  <div className="text-amber-500 mb-1.5">{item.icon}</div>
                  <p className="text-[8px] text-slate-500 uppercase font-black tracking-widest mb-0.5">{item.label}</p>
                  <p className="text-[11px] font-black text-slate-200 leading-tight">{item.val}</p>
                </div>
              ))}
            </div>

            <div className="mb-8 p-5 rounded-2xl"
              style={{ background: "rgba(245,158,11,0.06)", border: "1px solid rgba(245,158,11,0.14)" }}>
              <p className="text-[9px] font-black uppercase tracking-[0.22em] text-amber-500 mb-3">
                Sacred Sites on This Route
              </p>
              <div className="flex flex-wrap gap-2">
                {["Jolingkong", "Parvati Sarovar", "Gauri Kund", "Nabhidhang", "Om Symbol Darshan", "Vyas Cave", "Pandav Fort", "Gunji Village"].map((site) => (
                  <span key={site}
                    className="text-[9px] font-black uppercase tracking-wider text-slate-300 px-2.5 py-1 rounded-full"
                    style={{ background: "rgba(255,255,255,0.06)" }}>
                    {site}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-3 border-t pt-7" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
              {[
                { icon: <ShieldCheck size={16} />, text: "Inner Line Permit — fully managed" },
                { icon: <Compass size={16} />, text: "IMF-Certified native Kumaoni guides" },
                { icon: <HeartPulse size={16} />, text: "Oxygen + AMS protocol on every vehicle" },
                { icon: <Clock size={16} />, text: "24/7 satellite phone at ITBP checkposts" },
                { icon: <Star size={16} />, text: "4.9★ Google · 1,000+ verified pilgrim reviews" },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-3 group/row">
                  <div className="text-amber-500 flex-shrink-0">{item.icon}</div>
                  <span className="text-xs font-bold text-slate-400 group-hover/row:text-slate-200 transition-colors">
                    {item.text}
                  </span>
                  <CheckCircle2 size={14} className="text-emerald-500 ml-auto opacity-0 group-hover/row:opacity-100 transition-opacity" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="p-7 rounded-[2.5rem] flex items-center gap-6 shadow-xl"
          style={{ background: "linear-gradient(135deg,#f59e0b,#d97706)", boxShadow: "0 20px 40px rgba(245,158,11,0.3)" }}>
          <div className="w-14 h-14 bg-slate-900 rounded-2xl flex items-center justify-center flex-shrink-0">
            <Phone className="text-amber-500" size={24} />
          </div>
          <div>
            <h4 className="text-slate-900 font-black uppercase text-sm tracking-tight mb-0.5">
              Need Help Planning?
            </h4>
            <p className="text-slate-900/70 text-xs font-bold leading-snug mb-2">
              Call our Pithoragarh office directly
            </p>
            <a href="tel:+917248285767"
              className="text-slate-900 font-black text-sm tracking-tight hover:underline">
              +91 72482 85767
            </a>
          </div>
        </div>
      </aside>

      {/* RIGHT FORM CONTAINER — 7 COLS */}
      <section className="lg:col-span-7 bg-white p-8 md:p-14 rounded-[3.5rem] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.08)] border border-slate-100 order-1 lg:order-2">
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-4">
            <span className="h-px w-8 bg-amber-500 inline-block" />
            <span className="text-[9px] font-black uppercase tracking-[0.3em] text-amber-500">
              Adi Kailash · Om Parvat · Kailash Mansarovar 2026
            </span>
          </div>
          <h3
            className="text-slate-900 uppercase tracking-tighter mb-2"
            style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(32px,5vw,48px)" }}
          >
            Yatra <span className="text-amber-500">Registration</span>
          </h3>
          <p className="text-slate-400 text-sm font-bold uppercase tracking-widest">
            Inner Line Permit · ITBP Clearance · Custom Itinerary — All Handled
          </p>
        </div>

        <div className="space-y-8">
          {/* Row 1: Name + Expedition */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="group space-y-2">
              <label className="text-[9px] font-black uppercase text-slate-400 ml-1 tracking-[0.2em] group-focus-within:text-amber-600 transition-colors block">
                Pilgrim Full Name *
              </label>
              <input
                required
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Ex. Rahul Sharma"
                className="w-full pb-3 bg-transparent border-b-2 border-slate-100 focus:border-amber-500 transition-all outline-none font-black text-lg text-slate-900 placeholder:text-slate-200"
              />
            </div>

            <div className="group space-y-2">
              <label className="text-[9px] font-black uppercase text-slate-400 ml-1 tracking-[0.2em] group-focus-within:text-amber-600 transition-colors block">
                Select Sacred Route *
              </label>
              <div className="relative">
                <select
                  name="trek"
                  value={formData.trek}
                  onChange={handleChange}
                  className="w-full pb-3 bg-transparent border-b-2 border-slate-100 focus:border-amber-500 transition-all outline-none font-black text-base text-slate-900 appearance-none cursor-pointer"
                >
                  {trekOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
                <ArrowRight className="absolute right-0 top-2 w-4 h-4 text-amber-500 pointer-events-none rotate-90" />
              </div>
            </div>
          </div>

          {/* Row 2: Date + Departure City */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="group space-y-2">
              <label className="text-[9px] font-black uppercase text-slate-400 ml-1 tracking-[0.2em] group-focus-within:text-amber-600 transition-colors block">
                Preferred Start Date *
              </label>
              <input
                required
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                min="2026-05-08"
                max="2026-10-31"
                className="w-full pb-3 bg-transparent border-b-2 border-slate-100 focus:border-amber-500 transition-all outline-none font-black text-lg text-slate-900"
              />
            </div>
            <div className="group space-y-2">
              <label className="text-[9px] font-black uppercase text-slate-400 ml-1 tracking-[0.2em] group-focus-within:text-amber-600 transition-colors block">
                Departure City *
              </label>
              <div className="relative">
                <select
                  name="departure"
                  value={formData.departure}
                  onChange={handleChange}
                  className="w-full pb-3 bg-transparent border-b-2 border-slate-100 focus:border-amber-500 transition-all outline-none font-black text-base text-slate-900 appearance-none cursor-pointer"
                >
                  <option value="">Select Departure City</option>
                  {departureOptions.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
                <ArrowRight className="absolute right-0 top-2 w-4 h-4 text-amber-500 pointer-events-none rotate-90" />
              </div>
            </div>
          </div>

          {/* Row 3: Travellers */}
          <div className="group space-y-2">
            <label className="text-[9px] font-black uppercase text-slate-400 ml-1 tracking-[0.2em] group-focus-within:text-amber-600 transition-colors block">
              Number of Travellers *
            </label>
            <div className="flex flex-wrap gap-3 pt-1">
              {["1", "2", "3–5", "6–10", "11–20", "20+"].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setFormData({ ...formData, guests: n })}
                  className="px-5 py-2.5 rounded-xl font-black text-[11px] uppercase tracking-widest transition-all border-2"
                  style={{
                    background: formData.guests === n ? "#f59e0b" : "#f8f9fb",
                    borderColor: formData.guests === n ? "#f59e0b" : "#e8eaf0",
                    color: formData.guests === n ? "#0f172a" : "#94a3b8",
                  }}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          {/* Row 4: Special requests */}
          <div className="group space-y-2 pt-2">
            <label className="text-[9px] font-black uppercase text-slate-400 ml-1 tracking-[0.2em] group-focus-within:text-amber-600 transition-colors block">
              Special Requests / Medical Notes
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={3}
              placeholder="Medical fitness details, food preferences, VIP pickup from Delhi/Kathgodam, budget range..."
              className="w-full p-5 rounded-[1.5rem] bg-slate-50 border-2 border-slate-50 focus:border-amber-500 focus:bg-white transition-all outline-none font-medium text-slate-700 placeholder:text-slate-300 text-sm leading-relaxed resize-none"
            />
          </div>

          {/* PAYMENT ACTION CHOICE */}
          <div className="space-y-4 pt-2">
            <label className="text-[9px] font-black uppercase text-slate-400 ml-1 tracking-[0.2em] block">
              Choose Booking Method
            </label>
            
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPaymentMethod('whatsapp')}
                className={`p-4 rounded-2xl flex items-center justify-center gap-2 font-black text-xs uppercase tracking-wider border-2 transition-all ${
                  paymentMethod === 'whatsapp'
                    ? "border-amber-500 bg-amber-50 text-amber-950"
                    : "border-slate-100 bg-slate-50 text-slate-400"
                }`}
              >
                <Phone size={14} /> Inquiry / WhatsApp
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('razorpay')}
                className={`p-4 rounded-2xl flex items-center justify-center gap-2 font-black text-xs uppercase tracking-wider border-2 transition-all ${
                  paymentMethod === 'razorpay'
                    ? "border-amber-500 bg-amber-50 text-amber-950"
                    : "border-slate-100 bg-slate-50 text-slate-400"
                }`}
              >
                <CreditCard size={14} /> Direct Online Pay
              </button>
            </div>

            {paymentMethod === 'whatsapp' ? (
              <div>
                <button
                  type="button"
                  onClick={handleWhatsAppRedirect}
                  disabled={isRedirecting}
                  className={`w-full group/btn relative overflow-hidden py-6 rounded-[2rem] font-black text-[11px] uppercase tracking-[0.35em] transition-all active:scale-[0.98] ${
                    isRedirecting
                      ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                      : "bg-slate-950 text-white"
                  }`}
                >
                  <div className="relative z-10 flex items-center justify-center gap-4">
                    {isRedirecting ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <>
                        <span>Confirm & Book on WhatsApp</span>
                        <ArrowRight size={16} />
                      </>
                    )}
                  </div>
                </button>
              </div>
            ) : (
              <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100 space-y-4">
                <button
                  type="button"
                  onClick={handleRazorpayRedirect}
                  className="inline-flex items-center justify-center w-full px-6 py-4 bg-[#d99a2b] text-[#0a120a] font-bold text-xs uppercase tracking-wider rounded-xl hover:brightness-110 transition-all shadow-lg focus:outline-none"
                >
                  <span>Pay Deposit & Book via Razorpay</span>
                  <ArrowRight size={16} className="ml-2" />
                </button>
                <p className="text-center text-[9px] font-black text-slate-400 uppercase tracking-widest">
                  🔒 Requires complete details before proceeding
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default function BookingPage() {
  return (
    <main className="min-h-screen pt-28 pb-24 px-6 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <Suspense fallback={<Loader2 className="animate-spin text-amber-500 mx-auto" size={32} />}>
          <BookingForm />
        </Suspense>
      </div>
    </main>
  );
}