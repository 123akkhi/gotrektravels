"use client";
import React from 'react';
import Link from 'next/link';

export default function TermsPage() {
  const lastUpdated = "October 2025";

  const sections = [
    {
      title: "1. Registration & Booking",
      content: "A booking is only confirmed once a 25% non-refundable advance payment is received. The remaining balance must be cleared at least 30 days before the departure date. For last-minute bookings (within 15 days), 100% payment is required upfront."
    },
    {
      title: "2. Medical Fitness & Age",
      content: "Pilgrims must be between 18 and 70 years of age. All participants must provide a medical fitness certificate from a registered MBBS doctor. High-altitude trekking (above 14,000ft) involves inherent risks; Gotrek Travels is not responsible for complications arising from pre-existing conditions."
    },
    {
      title: "3. Permits & Identification",
      content: "As most Yatras are in border regions, Inner Line Permits (ILP) are mandatory. Clients must submit valid Aadhaar Cards, Police Verification (if applicable), and Passport-sized photos 20 days in advance. Failure to secure permits due to late submission is not the responsibility of the agency."
    },
    {
      title: "4. Cancellation & Refund Policy",
      content: "Cancellations made 30+ days before: 50% refund (minus advance). 15-30 days: 25% refund. Less than 15 days: No refund. No refunds are provided for missed sights due to weather, road blocks, or health issues."
    },
    {
      title: "5. Itinerary Changes",
      content: "The Himalayas are unpredictable. Gotrek Travels reserves the right to modify the itinerary for safety reasons (landslides, snow, or government restrictions). Any additional costs incurred (hotels, transport) due to delays beyond our control are to be borne by the client."
    }
  ];

  return (
    <main className="min-h-screen bg-white">
      {/* HEADER */}
      <section className="bg-slate-900 pt-32 pb-20 px-6 text-center">
        <h1 className="text-4xl md:text-7xl font-black text-amber-500 uppercase tracking-tighter leading-none mb-6">
          Terms & <span className="text-white">Conditions</span>
        </h1>
        <p className="text-amber-500/80 font-bold uppercase tracking-[0.2em] text-[10px] md:text-xs">
          Last Updated: {lastUpdated} • Gotrek Travels Pithoragarh
        </p>
      </section>

      {/* CONTENT */}
      <section className="max-w-4xl mx-auto px-6 py-20">
        <div className="space-y-12">
          {sections.map((item, index) => (
            <div key={index} className="border-b border-slate-100 pb-10 last:border-0">
              <h2 className="text-xl md:text-2xl font-black text-amber-500 uppercase tracking-tight mb-4">
                {item.title}
              </h2>
              <p className="text-slate-600 font-medium leading-relaxed text-lg">
                {item.content}
              </p>
            </div>
          ))}
        </div>

        {/* IMPORTANT NOTICE BOX */}
        <div className="mt-16 bg-amber-50 border-2 border-amber-200 p-8 rounded-[2rem]">
          <h3 className="text-amber-600 font-black uppercase text-sm tracking-widest mb-4 flex items-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            Agreement
          </h3>
          <p className="text-slate-700 font-bold text-sm leading-relaxed">
            By paying the booking amount, you acknowledge that you have read, understood, and agreed to be bound by these Terms and Conditions. Gotrek Travels operates in some of the most remote parts of the world, and we prioritize safety above all else.
          </p>
        </div>

        {/* BACK TO HOME */}
        <div className="mt-20 text-center">
          <Link href="/" className="inline-block bg-slate-900 text-amber-500 px-10 py-4 rounded-full font-black uppercase text-xs tracking-widest active:scale-95 transition-all shadow-xl">
            Return to Home
          </Link>
        </div>
      </section>
    </main>
  );
}