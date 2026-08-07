"use client";
import Link from 'next/link';
import { ShieldCheck, Map, Users, ArrowUpRight } from 'lucide-react';

export default function WhyChooseUs() {
  const features = [
    {
      title: "Local Kumaoni Expertise",
      desc: "Authentic perspective from guides born and raised in the Kumaon Himalayas. As the best travel agency in Uttarakhand, we offer deep cultural insights you won't find elsewhere.",
      icon: <Map className="w-10 h-10 text-amber-500" />,
      tag: "Native Wisdom"
    },
    {
      title: "Certified Safety First",
      desc: "Your safety is our primary mission. We are equipped with satellite comms and oxygen support, making us the most reliable choice for Adi Kailash and high-altitude treks.",
      icon: <ShieldCheck className="w-10 h-10 text-amber-500" />,
      tag: "Zero Compromise"
    },
    {
      title: "Tactical Red-Tape Logistics",
      desc: "We navigate the complex Inner Line Permits (ILP) and military checkpoints seamlessly. Experience a stress-free journey with the top Uttarakhand travel experts.",
      icon: <Users className="w-10 h-10 text-amber-500" />,
      tag: "Seamless Flow"
    }
  ];

  return (
    <section className="py-24 md:py-32 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
          <div className="max-w-2xl">
            <header className="flex items-center gap-3 mb-4">
              <div className="h-[2px] w-12 bg-amber-500"></div>
              <span className="text-amber-600 font-black tracking-[0.5em] uppercase text-[10px] md:text-xs">
                The Best Travel Agency in Uttarakhand
              </span>
            </header>
            <h2 className="text-5xl md:text-8xl font-[1000] text-slate-900 uppercase tracking-tighter leading-[0.85]">
              Beyond <br />
              <span className="text-amber-500">Standard.</span>
            </h2>
          </div>
          <div className="md:w-1/3">
            <p className="text-slate-500 font-bold text-lg leading-tight uppercase tracking-tight mb-6">
              Engineering life-changing Himalayan experiences through local heritage and tactical precision.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {features.map((item, index) => (
            <article
              key={index}
              className="relative bg-white p-10 md:p-12 rounded-[3rem] border border-slate-100 transition-colors duration-300 hover:border-amber-200"
            >
              <span className="absolute top-10 right-12 text-8xl font-[1000] text-slate-50 opacity-[0.03]">
                0{index + 1}
              </span>

              <div className="relative z-10">
                <div className="mb-12 relative w-20 h-20 flex items-center justify-center">
                  <div className="absolute inset-0 bg-amber-500/10 rounded-2xl rotate-12"></div>
                  <div className="relative w-full h-full bg-slate-950 rounded-2xl flex items-center justify-center">
                    {item.icon}
                  </div>
                </div>

                <div className="inline-block px-3 py-1 bg-amber-50 text-amber-600 text-[9px] font-black uppercase tracking-widest rounded-full mb-4">
                  {item.tag}
                </div>

                <h3 className="text-3xl font-[1000] text-slate-900 uppercase tracking-tighter mb-6 leading-none">
                  {item.title}
                </h3>

                <p className="text-slate-500 text-base leading-relaxed font-semibold mb-8">
                  {item.desc}
                </p>

                <Link href="/about" className="flex items-center gap-2 text-slate-900 font-black text-[10px] uppercase tracking-widest hover:text-amber-500 transition-colors">
                  Learn Our Process <ArrowUpRight size={14} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}