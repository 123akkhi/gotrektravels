"use client";

import React, { useState, useEffect, useCallback } from "react";

// ─── EmailJS Config ────────────────────────────────────────────────────────────
// Replace these with your actual EmailJS credentials
const EMAILJS_SERVICE_ID = "service_b75htck";       // e.g. "service_abc123"
const EMAILJS_TEMPLATE_ID = "template_h7uig1b";     // e.g. "template_xyz789"
const EMAILJS_PUBLIC_KEY = "sNNgSKKQKMTcn_e1h";       // e.g. "abcDEFghiJKL"

// ─── Types ────────────────────────────────────────────────────────────────────

interface Job {
  id: string;
  icon: string;
  color: string;
  type: string;
  title: string;
  location: string;
  salary: string;
  mode: string;
  experience: string;
  desc: string;
  responsibilities: string[];
  skills: string[];
  perks: string[];
}

interface FormState {
  name: string;
  phone: string;
  location: string;
  experience: string;
  post: string;
  availability: string;
  message: string;
  fileName: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const JOBS: Job[] = [
  {
    id: "bda",
    icon: "📊",
    color: "#EEF2FF",
    type: "Business · Sales",
    title: "Business Development Associate",
    location: "Remote / Uttarakhand",
    salary: "₹2–4 LPA",
    mode: "Full-Time",
    experience: "0–2 Years",
    desc: "Drive GoTrek's growth by identifying new B2B partnerships, nurturing leads, and converting prospects into long-term trekking clients across India.",
    responsibilities: [
      "Identify and outreach to corporate clients for group trek packages",
      "Manage CRM pipeline and track conversion metrics",
      "Work with founders on pricing, pitches & proposals",
      "Attend virtual events, webinars, and travel expos",
    ],
    skills: ["Lead Generation", "CRM Tools", "Communication", "MS Office"],
    perks: ["Performance bonuses", "Complimentary treks", "Fast-track promotion"],
  },
  {
    id: "bdm",
    icon: "💼",
    color: "#EDF2FF",
    type: "Senior · Leadership",
    title: "Business Development Manager",
    location: "Remote / On-site Pithoragarh",
    salary: "₹3–8 LPA",
    mode: "Full-Time",
    experience: "3+ Years",
    desc: "Lead our BD function, own revenue targets, and build strategic alliances with tour operators, hotels, and corporate clients across India.",
    responsibilities: [
      "Own monthly & quarterly revenue targets",
      "Build and manage a team of BDAs",
      "Negotiate partnerships with hotels, airlines & operators",
      "Develop market expansion strategy for new geographies",
    ],
    skills: ["P&L Ownership", "Team Management", "Strategic Sales", "Negotiations"],
    perks: ["Equity participation", "Leadership perks", "Travel allowance"],
  },
  {
    id: "guide",
    icon: "⛰️",
    color: "#FFFBEB",
    type: "Field · Adventure",
    title: "Himalayan Tour Guide Expert",
    location: "Uttarakhand (Field Role)",
    salary: "₹3–6 LPA + Tips",
    mode: "Seasonal / Full-Time",
    experience: "2+ Years in Trekking",
    desc: "Lead trekking groups through India's most iconic routes. You are the face of GoTrek — knowledgeable, safe, and unforgettable.",
    responsibilities: [
      "Lead groups of 5–25 trekkers on multi-day Himalayan routes",
      "Ensure safety protocols and first-aid readiness at all times",
      "Share cultural, ecological & historical knowledge of the terrain",
      "Coordinate with base camp for logistics, permits & gear",
    ],
    skills: ["Wilderness First Aid", "Navigation", "Physical Fitness", "Local Languages"],
    perks: ["Free gear", "Accommodation on trips", "Insurance coverage"],
  },
  {
    id: "creator",
    icon: "🎬",
    color: "#FFF1F2",
    type: "Creative · Media",
    title: "Content Creator / Video Editor",
    location: "Remote / Hybrid",
    salary: "₹3–4 LPA",
    mode: "Full-Time",
    experience: "1–3 Years",
    desc: "Craft stunning visual stories from our trek footage — reels, films, blog content — that inspire thousands to pack their bags and hit the mountains.",
    responsibilities: [
      "Edit raw trek footage into engaging reels, shorts and long-form films",
      "Write and design blogs, newsletters & trek guides",
      "Ideate and execute seasonal content calendars",
      "Collaborate with guide team to capture live content during treks",
    ],
    skills: ["Premiere Pro / CapCut", "Photography", "Copywriting", "Canva / Figma"],
    perks: ["Trek trips for shoots", "Creative freedom", "Equipment support"],
  },
  {
    id: "social",
    icon: "📱",
    color: "#F5F3FF",
    type: "Digital · Marketing",
    title: "Social Media Manager",
    location: "Remote",
    salary: "₹1.2–3.5 LPA",
    mode: "Full-Time",
    experience: "1–3 Years",
    desc: "Own GoTrek's digital voice. Grow our Instagram, YouTube and LinkedIn to become the most trusted adventure travel brand in the Himalayas.",
    responsibilities: [
      "Plan, schedule & publish daily content across all platforms",
      "Run paid campaigns on Meta & Google Ads",
      "Monitor analytics and optimize engagement and conversion",
      "Engage with community — respond to DMs, comments & reviews",
    ],
    skills: ["Instagram / YouTube", "Meta Ads", "Analytics", "Trend Spotting"],
    perks: ["Flexible hours", "Work from anywhere", "Access to trek media"],
  },
  {
    id: "office",
    icon: "🏢",
    color: "#F0FDF4",
    type: "Operations · Support",
    title: "Office Executive (Support)",
    location: "Pithoragarh, Uttarakhand",
    salary: "₹1.8–3 LPA",
    mode: "Full-Time",
    experience: "Fresher–2 Years",
    desc: "Be the backbone of our Pithoragarh HQ — handle bookings, customer communication, vendor coordination, and smooth daily operations.",
    responsibilities: [
      "Handle customer inquiries via phone, WhatsApp & email",
      "Coordinate bookings, permits and logistics for upcoming treks",
      "Manage vendor invoices, inventory & expense reports",
      "Support HR with onboarding and documentation",
    ],
    skills: ["MS Office", "Customer Service", "Organization", "Hindi & English"],
    perks: ["On-site meals", "PF & ESI benefits", "Local transport"],
  },
];

const WHATSAPP_NUMBER = "917248285767";

// ─── Load EmailJS from CDN ────────────────────────────────────────────────────
// Dynamically loads the EmailJS SDK if not already present
function loadEmailJS(): Promise<void> {
  return new Promise((resolve, reject) => {
    if ((window as any).emailjs) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";
    script.onload = () => {
      (window as any).emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
      resolve();
    };
    script.onerror = () => reject(new Error("Failed to load EmailJS"));
    document.head.appendChild(script);
  });
}

// ─── Arrow Icon ───────────────────────────────────────────────────────────────

function Arrow({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

// ─── Modal ────────────────────────────────────────────────────────────────────

function Modal({ job, onClose }: { job: Job | null; onClose: () => void }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  const [form, setForm] = useState<FormState>({
    name: "", phone: "", location: "", experience: "",
    post: "", availability: "Immediately", message: "", fileName: "",
  });

  useEffect(() => {
    if (job) setForm((f) => ({ ...f, post: job.title }));
    setSubmitted(false);
    setResumeFile(null);
  }, [job]);

  useEffect(() => {
    document.body.style.overflow = job ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [job]);

  const onKey = useCallback(
    (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onKey]);

  const set = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  // ── EmailJS send ─────────────────────────────────────────────────────────
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await loadEmailJS();

      // Template variables — match these to your EmailJS template
      const templateParams = {
        from_name: form.name,
        phone: form.phone,
        location: form.location,
        experience: form.experience || "Not specified",
        post: form.post,
        availability: form.availability,
        message: form.message,
        resume_name: resumeFile ? resumeFile.name : "Not uploaded (will send via WhatsApp)",
        // to_email is set in your EmailJS template → mailgotrek@gmail.com
      };

      await (window as any).emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams
      );

      setSubmitted(true);
    } catch (error) {
      console.error("EmailJS error:", error);
      alert("Failed to send application. Please try again or contact us on WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // ── WhatsApp resume share ─────────────────────────────────────────────────
  const sendResumeOnWhatsApp = () => {
    const text = encodeURIComponent(
      `Hi GoTrek! I just applied for *${form.post}*. Here is my resume. — ${form.name}`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
  };

  if (!job) return null;

  const inp =
    "w-full px-4 py-3.5 rounded-xl border border-stone-200 bg-stone-50 text-[14px] text-stone-800 " +
    "focus:outline-none focus:border-amber-400 transition-colors";

  // ── Success screen ────────────────────────────────────────────────────────
  if (submitted) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75  px-4">
        <div className="bg-white rounded-[28px] p-10 max-w-md w-full text-center shadow-[0_40px_100px_rgba(0,0,0,0.4)]">
          <div className="text-5xl mb-5">🎉</div>
          <h3 className="font-black text-[24px] text-stone-900 mb-3" style={{ fontFamily: "'Playfair Display',serif" }}>
            Application Sent!
          </h3>
          <p className="text-stone-400 text-[14px] leading-relaxed mb-2">
            Your application for <strong className="text-stone-700">{form.post}</strong> has been emailed to{" "}
            <span className="text-amber-600 font-semibold">mailgotrek@gmail.com</span>.
          </p>
          <p className="text-stone-400 text-[13px] leading-relaxed mb-8">
            Our team will get back to you within 2–3 business days.
          </p>

          {/* WhatsApp resume CTA */}
          <div className="bg-green-50 border border-green-200 rounded-2xl p-5 mb-6">
            <p className="text-[13px] text-green-800 font-semibold mb-1">📎 Share your resume</p>
            <p className="text-[12px] text-green-600 mb-4">
              Email doesn&apos;t support file attachments. Send your resume directly via WhatsApp.
            </p>
            <button
              onClick={sendResumeOnWhatsApp}
              className="w-full py-3 rounded-xl bg-green-500 text-white text-[13px] font-bold hover:bg-green-600 transition-colors flex items-center justify-center gap-2"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Send Resume on WhatsApp
            </button>
          </div>

          <button
            onClick={onClose}
            className="w-full py-3 rounded-xl border border-stone-200 text-stone-500 text-[13px] font-medium hover:bg-stone-50 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end lg:items-center justify-center bg-black/75 "
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white w-full flex flex-col overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.4)] rounded-t-[28px] lg:rounded-[28px] lg:max-w-[1020px] lg:w-[96vw] lg:max-h-[90vh] max-h-[92vh]">
        {/* Header */}
        <div className="flex-shrink-0 flex items-start justify-between gap-4 px-6 pt-6 pb-5 lg:px-10 lg:pt-8 lg:pb-7 border-b border-stone-100 sticky top-0 bg-white z-10">
          <div>
            <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-amber-500 mb-1.5">{job.type}</p>
            <h2 className="font-black text-stone-900 leading-tight" style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(20px,2.5vw,30px)" }}>
              {job.title}
            </h2>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            <span className="hidden lg:block bg-amber-50 text-amber-700 font-mono text-[11px] font-bold px-4 py-2 rounded-full">
              {job.salary}
            </span>
            <button onClick={onClose} className="w-10 h-10 rounded-full border border-stone-200 flex items-center justify-center text-stone-400 text-lg hover:bg-stone-900 hover:text-white hover:border-stone-900 transition-all">
              ✕
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="flex flex-col lg:flex-row min-h-full divide-y lg:divide-y-0 lg:divide-x divide-stone-100">

            {/* LEFT — role details */}
            <div className="lg:w-[42%] flex-shrink-0 px-6 py-7 lg:px-9 lg:py-8">
              <div className="grid grid-cols-2 gap-2.5 mb-7">
                {[
                  { label: "Location", value: `📍 ${job.location}` },
                  { label: "Type", value: `🕐 ${job.mode}` },
                  { label: "Experience", value: `⭐ ${job.experience}` },
                  { label: "Salary", value: `💰 ${job.salary}` },
                ].map((d) => (
                  <div key={d.label} className="bg-stone-50 rounded-xl px-3.5 py-3">
                    <p className="font-mono text-[8px] uppercase tracking-[0.15em] text-stone-400 mb-0.5">{d.label}</p>
                    <p className="text-[12px] font-semibold text-stone-800">{d.value}</p>
                  </div>
                ))}
              </div>

              <p className="text-[13.5px] text-stone-500 leading-relaxed mb-6 font-light">{job.desc}</p>

              <div className="mb-6">
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-stone-400 mb-3">Responsibilities</p>
                <ul className="space-y-2">
                  {job.responsibilities.map((r) => (
                    <li key={r} className="flex items-start gap-2.5 text-[13px] text-stone-600">
                      <span className="text-amber-400 mt-0.5 flex-shrink-0">→</span>{r}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-6">
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-stone-400 mb-3">Key Skills</p>
                <div className="flex flex-wrap gap-2">
                  {job.skills.map((s) => (
                    <span key={s} className="px-3 py-1.5 rounded-full bg-stone-100 text-stone-600 text-[11px] font-medium">{s}</span>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-stone-400 mb-3">Perks</p>
                <div className="flex flex-wrap gap-2">
                  {job.perks.map((p) => (
                    <span key={p} className="px-3 py-1.5 rounded-full bg-amber-50 text-amber-700 text-[11px] font-medium">{p}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT — form */}
            <div className="flex-1 px-6 py-7 lg:px-9 lg:py-8 bg-[#FAFAF8]">
              <h4 className="text-[15px] font-bold text-stone-900 mb-6 flex items-center gap-2">
                <span>📋</span> Your Application
              </h4>

              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-stone-500">Full Name *</label>
                    <input name="name" required value={form.name} onChange={set} className={inp} placeholder="e.g. Rahul Sharma" type="text" />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-stone-500">Phone Number *</label>
                    <input name="phone" required value={form.phone} onChange={set} className={inp} placeholder="e.g. 7248285767" type="tel" />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-stone-500">Current Location *</label>
                    <input name="location" required value={form.location} onChange={set} className={inp} placeholder="e.g. Pithoragarh" type="text" />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-stone-500">Experience</label>
                    <input name="experience" value={form.experience} onChange={set} className={inp} placeholder="e.g. 3 Years" type="text" />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-stone-500">Applying For *</label>
                    <select name="post" required value={form.post} onChange={set} className={inp}
                      style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23888' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`, backgroundRepeat: "no-repeat", backgroundPosition: "right 14px center", appearance: "none" }}>
                      {JOBS.map((j) => (
                        <option key={j.id} value={j.title}>{j.title}</option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-stone-500">Availability *</label>
                    <select name="availability" required value={form.availability} onChange={set} className={inp}
                      style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23888' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`, backgroundRepeat: "no-repeat", backgroundPosition: "right 14px center", appearance: "none" }}>
                      <option>Immediately</option>
                      <option>Within 2 weeks</option>
                      <option>Within 1 month</option>
                      <option>After 1 month</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2 flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-stone-500">Why GoTrek? *</label>
                    <textarea name="message" required value={form.message} onChange={set}
                      className={inp + " resize-none"} rows={4}
                      placeholder="What makes you the right fit for this role?" />
                  </div>

                  {/* Resume upload (name captured for email; file sent via WhatsApp) */}
                  <label
                    htmlFor="resumeUpload"
                    className="sm:col-span-2 flex flex-col items-center justify-center gap-2 py-5 border-2 border-dashed border-stone-200 rounded-xl cursor-pointer hover:border-amber-400 hover:bg-amber-50/60 transition-all"
                  >
                    <span className="text-2xl">📎</span>
                    <span className="text-[13px] text-stone-400">
                      <strong className="text-amber-500">Click to attach</strong> your resume (PDF/DOC) — optional
                    </span>
                    <span className="text-[11px] text-stone-300 text-center">
                      Resume name will be included in the email. You&apos;ll be prompted to share the file on WhatsApp after submission.
                    </span>
                    {form.fileName && (
                      <span className="text-[11px] text-amber-600 font-semibold bg-amber-50 px-3 py-1 rounded-full">
                        ✓ {form.fileName}
                      </span>
                    )}
                    <input
                      id="resumeUpload"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          setResumeFile(file);
                          setForm((f) => ({ ...f, fileName: file.name }));
                        }
                      }}
                    />
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`mt-5 w-full flex items-center justify-center gap-3 py-4 rounded-[14px] text-white text-[14px] font-semibold transition-all
                    ${isSubmitting ? "bg-stone-400 cursor-not-allowed" : "bg-stone-950 hover:bg-amber-400 hover:text-stone-900"}`}
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                      </svg>
                      Sending via EmailJS…
                    </>
                  ) : (
                    <>Submit Application <Arrow size={16} /></>
                  )}
                </button>
                <p className="text-center text-[11px] text-stone-400 mt-2.5">
                  Sent via <span className="text-amber-600 font-semibold">EmailJS</span> to{" "}
                  <span className="text-amber-600 font-semibold">mailgotrek@gmail.com</span>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Job Card ─────────────────────────────────────────────────────────────────

function JobCard({ job, onApply }: { job: Job; onApply: (j: Job) => void }) {
  return (
    <div
      onClick={() => onApply(job)}
      className="group relative bg-white border-[1.5px] border-stone-100 rounded-[28px] p-8 cursor-pointer
        hover:-translate-y-2 hover:border-amber-400 hover:shadow-[0_28px_64px_rgba(232,160,32,0.13)]
        transition-all duration-500 overflow-hidden flex flex-col"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50 to-transparent opacity-0
        group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-[28px]" />

      <span className="absolute top-6 right-6 bg-amber-50 text-amber-700 font-mono text-[10px] font-bold px-3 py-1.5 rounded-full z-10">
        {job.salary}
      </span>

      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-6 flex-shrink-0 relative transition-transform duration-500 group-hover:scale-110"
        style={{ backgroundColor: job.color }}
      >
        {job.icon}
      </div>

      <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-stone-400 mb-2 relative z-10">
        {job.type}
      </p>
      <h3 className="font-black text-[21px] text-stone-900 leading-tight mb-3 relative z-10"
        style={{ fontFamily: "'Playfair Display', serif" }}>
        {job.title}
      </h3>
      <p className="text-[12px] text-stone-400 mb-4 flex items-center gap-1.5 flex-wrap relative z-10">
        <span>📍</span>{job.location}
        <span className="opacity-30 mx-0.5">·</span>
        <span>🕐</span>{job.mode}
      </p>
      <p className="text-[13.5px] text-stone-500 leading-relaxed mb-5 font-light line-clamp-2 flex-1 relative z-10">
        {job.desc}
      </p>
      <div className="flex flex-wrap gap-2 mb-7 relative z-10">
        {job.skills.slice(0, 3).map((s) => (
          <span key={s} className="px-3 py-1 rounded-full text-[11px] bg-stone-100 text-stone-500 font-medium group-hover:bg-white/50 transition-colors">
            {s}
          </span>
        ))}
      </div>
      <button
        onClick={(e) => { e.stopPropagation(); onApply(job); }}
        className="w-full flex items-center justify-center gap-2 py-3.5 rounded-[14px]
          bg-stone-950 text-white text-[13px] font-semibold
          group-hover:bg-amber-400 group-hover:text-stone-900 transition-all duration-300 relative z-10"
      >
        Apply Now <Arrow size={14} />
      </button>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function CareerPage() {
  const [activeJob, setActiveJob] = useState<Job | null>(null);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&family=Space+Mono:wght@400;700&display=swap');
        html { scroll-behavior: smooth; }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-thumb { background: #d1d5db; border-radius: 999px; }
        @keyframes scrollHint {
          0%  { opacity: 0; transform: scaleY(0); transform-origin: top; }
          50% { opacity: 1; }
          100%{ opacity: 0; transform: scaleY(1); transform-origin: bottom; }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-33.333%); }
        }
        .fade-1 { animation: fadeUp 0.8s ease 0.1s both; }
        .fade-2 { animation: fadeUp 0.8s ease 0.25s both; }
        .fade-3 { animation: fadeUp 0.8s ease 0.4s both; }
        .fade-4 { animation: fadeUp 0.8s ease 0.55s both; }
      `}</style>

      <main style={{ fontFamily: "'DM Sans', sans-serif" }} className="bg-[#FAFAF8] text-stone-900 overflow-x-hidden">

        {/* ══ HERO ══════════════════════════════════════════════════════════════ */}
        <section className="min-h-screen bg-[#0D1117] flex flex-col items-center justify-center relative overflow-hidden px-6 py-28 lg:py-32">
          <div className="absolute inset-0 pointer-events-none" style={{
            backgroundImage:
              "linear-gradient(rgba(232,160,32,0.07) 1px,transparent 1px)," +
              "linear-gradient(90deg,rgba(232,160,32,0.07) 1px,transparent 1px)",
            backgroundSize: "48px 48px",
          }} />
          <div className="absolute top-[-180px] left-1/2 -translate-x-1/2 pointer-events-none" style={{
            width: "800px", height: "800px", borderRadius: "50%",
            background: "radial-gradient(circle,rgba(232,160,32,0.12) 0%,transparent 65%)",
          }} />

          <div className="relative z-10 flex flex-col items-center text-center max-w-5xl mx-auto">
            <div className="fade-1 inline-flex items-center gap-2.5 bg-amber-500/15 border border-amber-500/30 text-amber-400 px-5 py-2.5 rounded-full font-mono text-[10px] tracking-[0.2em] uppercase mb-10">
              <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-pulse" />
              Now Hiring · 6 Open Roles · 2026
            </div>
            <h1 className="fade-2 text-white font-black leading-[0.88] tracking-[-3px] mb-4"
              style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(60px,11vw,130px)" }}>
              Build the<br /><em className="text-amber-400 italic">future</em><br />of travel
            </h1>
            <p className="fade-3 text-white/45 font-light leading-relaxed max-w-[560px] mt-7 mb-14"
              style={{ fontSize: "clamp(15px,1.8vw,18px)" }}>
              We&apos;re looking for mountain lovers, bold storytellers & relentless business minds
              to redefine Himalayan expeditions from Kumaon to the world.
            </p>
            <div className="fade-4 flex flex-wrap justify-center gap-10 lg:gap-16 px-10 lg:px-20 py-7 border border-white/[0.08] rounded-2xl bg-white/[0.03]">
              {[{ n: "6+", l: "Open Roles" }, { n: "500+", l: "Treks Annually" }, { n: "12K+", l: "Happy Trekkers" }, { n: "2022", l: "Founded in Kumaon" }].map((s) => (
                <div key={s.l} className="text-center">
                  <div className="text-amber-400 font-black" style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(26px,3vw,38px)" }}>{s.n}</div>
                  <div className="text-[10px] text-white/35 tracking-widest uppercase mt-1 font-mono">{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
            <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25">explore roles</span>
            <div className="w-px h-10 bg-gradient-to-b from-amber-400 to-transparent" style={{ animation: "scrollHint 2s ease-in-out infinite" }} />
          </div>
        </section>

        {/* ══ MARQUEE TICKER ════════════════════════════════════════════════════ */}
        <div className="bg-amber-400 overflow-hidden py-3.5 border-y border-amber-500">
          <div className="flex whitespace-nowrap" style={{ animation: "marquee 28s linear infinite" }}>
            {[...Array(3)].map((_, i) => (
              <span key={i} className="px-6 font-mono text-[11px] font-bold tracking-[0.18em] uppercase text-stone-900">
                {"⛰ Himalayan Expeditions · 🏕 Adventure Careers · 🚀 Join GoTrek · 🌿 Kumaon-Based · ❤️ Passion Over Degrees · 📍 Remote Friendly · ".repeat(2)}
              </span>
            ))}
          </div>
        </div>

        {/* ══ OPEN POSITIONS ════════════════════════════════════════════════════ */}
        <section className="py-24 lg:py-32 px-6">
          <div className="max-w-[1280px] mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16 lg:mb-20">
              <div>
                <p className="font-mono text-[10px] tracking-[0.25em] uppercase text-amber-500 mb-4">⛰ Open Positions</p>
                <h2 className="font-black leading-[1.02] tracking-[-2px] text-stone-900"
                  style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(38px,5.5vw,72px)" }}>
                  Where do you<br />fit in our <em className="text-amber-400">tribe?</em>
                </h2>
              </div>
              <p className="text-stone-400 font-light leading-relaxed lg:max-w-[360px] text-[15px] lg:text-right lg:pb-2">
                Every role here contributes to authentic, life-changing Himalayan experiences. Find the one that fits your passion.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6">
              {JOBS.map((job) => (
                <JobCard key={job.id} job={job} onApply={setActiveJob} />
              ))}
            </div>
            <div className="mt-12 lg:mt-16 flex flex-col sm:flex-row items-center justify-between gap-6 p-7 lg:p-9 rounded-[24px] bg-stone-950">
              <div>
                <p className="text-white font-semibold text-[17px] lg:text-[19px] mb-1">Don&apos;t see your role?</p>
                <p className="text-white/40 text-[13px] font-light">We&apos;re always looking for exceptional talent. Drop us a line.</p>
              </div>
              <button
                onClick={() => setActiveJob(JOBS[0])}
                className="flex-shrink-0 flex items-center gap-2.5 px-7 py-4 rounded-[14px] bg-amber-400 text-stone-900 text-[13px] font-bold tracking-wide hover:bg-white transition-all duration-300 whitespace-nowrap"
              >
                Send Open Application <Arrow size={14} />
              </button>
            </div>
          </div>
        </section>

        {/* ══ WHY GOTREK ════════════════════════════════════════════════════════ */}
        <section className="bg-[#0D1117] py-24 lg:py-32 px-6">
          <div className="max-w-[1280px] mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16 lg:mb-20">
              <div>
                <p className="font-mono text-[10px] tracking-[0.25em] uppercase text-amber-400 mb-4">✦ Why GoTrek?</p>
                <h2 className="font-black leading-[1.02] tracking-[-2px] text-white"
                  style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(38px,5.5vw,72px)" }}>
                  More than a <em className="text-amber-400">job.</em><br />A calling.
                </h2>
              </div>
              <p className="text-white/35 font-light leading-relaxed lg:max-w-[380px] text-[15px] lg:text-right lg:pb-2">
                A fast-growing Kumaon-based travel company with roots deep in the mountains and ambitions as high as our peaks.
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px_1fr] gap-5 lg:gap-6">
              <div className="flex flex-col gap-4">
                {[
                  { icon: "🏔", t: "Mountain-First Culture", d: "Work with people who live and breathe the Himalayas. Retreats, treks & altitude training included." },
                  { icon: "🚀", t: "Rapid Growth", d: "Scaling 3× year over year. Join early, grow fast, and own a meaningful piece of the journey." },
                  { icon: "❤️", t: "Passion Over Degrees", d: "We evaluate you by your hunger, not your resume. Bold ideas always beat credentials here." },
                  { icon: "🌐", t: "Remote Friendly", d: "Most roles are remote or hybrid from Uttarakhand. Work where you breathe best." },
                ].map((p) => (
                  <div key={p.t} className="flex items-start gap-4 p-5 rounded-2xl border border-white/[0.07] bg-white/[0.03] hover:border-amber-500/30 hover:bg-amber-500/[0.05] transition-all duration-300">
                    <span className="text-xl w-10 h-10 flex items-center justify-center flex-shrink-0">{p.icon}</span>
                    <div>
                      <h4 className="text-[14px] font-semibold text-white mb-1">{p.t}</h4>
                      <p className="text-[12.5px] text-white/35 leading-relaxed font-light">{p.d}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="rounded-[24px] overflow-hidden flex flex-col">
                <div className="flex-1 bg-gradient-to-br from-[#1A3A2A] to-[#0A1F14] flex flex-col items-center justify-center text-center p-8 lg:p-10 min-h-[240px]">
                  <span className="text-5xl mb-5">🏕</span>
                  <div className="text-amber-400 font-black mb-2" style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(44px,5vw,64px)" }}>8,000m</div>
                  <div className="text-[11px] text-white/45 tracking-widest uppercase font-mono">Highest Expedition</div>
                </div>
                <div className="grid grid-cols-2">
                  <div className="bg-gradient-to-br from-[#2A1A0A] to-[#150D02] flex flex-col items-center justify-center text-center p-5 min-h-[120px]">
                    <span className="text-2xl mb-2">🌿</span>
                    <div className="text-amber-400 font-black text-[26px]" style={{ fontFamily: "'Playfair Display',serif" }}>2022</div>
                    <div className="text-[9px] text-white/40 tracking-wider uppercase mt-1 font-mono">Founded</div>
                  </div>
                  <div className="bg-gradient-to-br from-[#1A1A2A] to-[#0A0A18] flex flex-col items-center justify-center text-center p-5 min-h-[120px]">
                    <span className="text-2xl mb-2">🤝</span>
                    <div className="text-amber-400 font-black text-[26px]" style={{ fontFamily: "'Playfair Display',serif" }}>98%</div>
                    <div className="text-[9px] text-white/40 tracking-wider uppercase mt-1 font-mono">Retention</div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                {[
                  { n: "500+", l: "Annual Treks Completed", sub: "Across Kumaon & Garhwal ranges" },
                  { n: "12K+", l: "Happy Trekkers", sub: "5-star rated experiences" },
                  { n: "3×", l: "Year-over-Year Growth", sub: "Fastest growing in the region" },
                  { n: "100%", l: "Transparent Culture", sub: "Open salaries, open books, open doors" },
                ].map((s) => (
                  <div key={s.l} className="p-5 rounded-2xl border border-white/[0.07] bg-white/[0.03] hover:border-amber-500/30 hover:bg-amber-500/[0.05] transition-all duration-300">
                    <div className="text-amber-400 font-black text-[28px] leading-none mb-1" style={{ fontFamily: "'Playfair Display',serif" }}>{s.n}</div>
                    <div className="text-white text-[13px] font-semibold mb-0.5">{s.l}</div>
                    <div className="text-white/35 text-[11.5px] font-light">{s.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ══ HIRING PROCESS ════════════════════════════════════════════════════ */}
        <section className="py-20 lg:py-24 px-6 border-t border-stone-100">
          <div className="max-w-[1280px] mx-auto">
            <p className="font-mono text-[10px] tracking-[0.25em] uppercase text-amber-500 mb-10 text-center">✦ How we hire</p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              {[
                { n: "01", t: "Apply Online", d: "Fill the form — your details go straight to our HR team via EmailJS." },
                { n: "02", t: "Intro Call", d: "A friendly 20-minute chat to understand your background and goals." },
                { n: "03", t: "Task / Assessment", d: "A short, relevant task to show us how you think and work." },
                { n: "04", t: "Offer & Onboarding", d: "Fast decisions. No ghosting. Warm welcome from day one." },
              ].map((step) => (
                <div key={step.n} className="p-6 lg:p-8 rounded-[24px] border border-stone-100 bg-white hover:border-amber-300 hover:shadow-[0_12px_40px_rgba(232,160,32,0.08)] transition-all duration-300">
                  <div className="font-mono text-[32px] font-bold text-stone-100 mb-4 leading-none">{step.n}</div>
                  <h4 className="text-[14px] lg:text-[15px] font-bold text-stone-900 mb-2">{step.t}</h4>
                  <p className="text-[13px] text-stone-400 leading-relaxed font-light">{step.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══ FOOTER ════════════════════════════════════════════════════════════ */}
        <footer className="bg-[#0D1117] border-t border-white/[0.06] py-14 px-6">
          <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
            <div>
              <div className="font-black text-white text-[28px] tracking-[-1px] mb-1" style={{ fontFamily: "'Playfair Display',serif" }}>
                GoTrek<span className="text-amber-400"> Travels</span>
              </div>
              <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25">GoTrek Travels · Uttarakhand · 2026</p>
            </div>
            <p className="text-white/20 text-[12px] font-light text-center lg:text-right max-w-[360px]">
              Redefining high-altitude adventure travel from the heart of the Himalayas. Built by mountain lovers, for mountain lovers.
            </p>
          </div>
        </footer>
      </main>

      {activeJob && <Modal job={activeJob} onClose={() => setActiveJob(null)} />}
    </>
  );
}