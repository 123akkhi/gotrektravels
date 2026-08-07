import React from "react";

export default function BookingButton({ 
  paymentUrl = "https://razorpay.me/@gotrektravels", 
  buttonText = "Book Now via Razorpay", 
  depositAmount 
}) {
  return (
    <a
      href={paymentUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center w-full px-6 py-3.5 bg-[#d99a2b] text-[#0a120a] font-bold text-xs uppercase tracking-wider rounded-xl hover:brightness-110 transition-all shadow-lg focus:outline-none focus:ring-2 focus:ring-[#d99a2b] focus:ring-offset-2 focus:ring-offset-[#0a120a]"
    >
      <span>{buttonText}</span>
      {depositAmount && (
        <span className="ml-2 font-black">
          (₹{depositAmount.toLocaleString("en-IN")})
        </span>
      )}
    </a>
  );
}