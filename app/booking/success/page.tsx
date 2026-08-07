"use client";

import React, { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, MessageSquare, ArrowRight, Loader2 } from "lucide-react";

function SuccessContent() {
  const searchParams = useSearchParams();
  const [countdown, setCountdown] = useState(5);
  const [bookingData, setBookingData] = useState<any>(null);

  const paymentId = searchParams.get("razorpay_payment_id") || "SUCCESS";

  useEffect(() => {
    // Read user details saved before payment
    const stored = localStorage.getItem("gotrek_booking_details");
    if (stored) {
      try {
        setBookingData(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse saved booking details:", e);
      }
    }
  }, []);

  const name = bookingData?.name || searchParams.get("name") || "Pilgrim";
  const trek = bookingData?.trek || "Adi Kailash Yatra 2026";
  const date = bookingData?.date || "As Selected";
  const guests = bookingData?.guests || "1";
  const departure = bookingData?.departure || "Not specified";

  const phoneNumber = "917248285767";

  const whatsappMessage =
    `*✅ PAYMENT CONFIRMED — GOTREK TRAVELS 2026*%0A` +
    `━━━━━━━━━━━━━━━━━━━━━━━━━━%0A` +
    `*💳 PAYMENT ID:* ${paymentId}%0A` +
    `*👤 PILGRIM NAME:* ${name}%0A` +
    `*🗺️ EXPEDITION:* ${trek}%0A` +
    `*📅 TRAVEL DATE:* ${date}%0A` +
    `*🚌 DEPARTURE FROM:* ${departure}%0A` +
    `*👥 GROUP SIZE:* ${guests} Person(s)%0A` +
    `━━━━━━━━━━━━━━━━━━━━━━━━━━%0A` +
    `_My deposit payment is completed. Please verify and issue my booking receipt & Inner Line Permit checklist._`;

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${whatsappMessage}`;

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          window.location.href = whatsappUrl;
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [whatsappUrl]);

  return (
    <div className="max-w-md w-full bg-slate-900 border border-white/10 p-8 rounded-[2.5rem] text-center shadow-2xl relative overflow-hidden">
      <div className="w-16 h-16 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-6 border border-emerald-500/20">
        <CheckCircle2 size={36} />
      </div>

      <h1 className="text-3xl text-white uppercase tracking-tight mb-2" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
        Payment Successful!
      </h1>
      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">
        Opening WhatsApp in <span className="text-amber-400">{countdown}s</span>
      </p>

      {/* Summary Box */}
      <div className="bg-slate-950/60 p-5 rounded-2xl border border-white/5 text-left space-y-2 mb-6">
        <div className="flex justify-between text-xs">
          <span className="text-slate-500 font-bold uppercase">Payment ID:</span>
          <span className="text-amber-400 font-mono font-bold">{paymentId}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-slate-500 font-bold uppercase">Pilgrim:</span>
          <span className="text-slate-200 font-bold">{name}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-slate-500 font-bold uppercase">Trek:</span>
          <span className="text-slate-200 font-bold truncate max-w-[180px]">{trek}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-slate-500 font-bold uppercase">Date:</span>
          <span className="text-slate-200 font-bold">{date}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-slate-500 font-bold uppercase">Departure:</span>
          <span className="text-amber-400 font-bold">{departure}</span>
        </div>
      </div>

      <a
        href={whatsappUrl}
        className="w-full py-4 px-6 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs uppercase tracking-widest rounded-2xl inline-flex items-center justify-center gap-3 transition-all shadow-lg"
      >
        <MessageSquare size={16} />
        <span>Open WhatsApp Now</span>
        <ArrowRight size={16} />
      </a>
    </div>
  );
}

export default function BookingSuccessPage() {
  return (
    <main className="min-h-screen bg-[#0a0f1e] flex items-center justify-center p-6">
      <Suspense fallback={<Loader2 className="animate-spin text-amber-500" size={24} />}>
        <SuccessContent />
      </Suspense>
    </main>
  );
}