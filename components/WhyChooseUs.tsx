"use client";
import { ShieldCheck, Map, Users, Mountain, ArrowUpRight } from 'lucide-react'; 

export default function WhyChooseUs() {
  const features = [
    {
      title: "Local Expertise",
      desc: "Authentic Kumaoni perspective from guides born and raised in these sacred mountains. We don't just know the trails; we belong to them.",
      icon: <Map className="w-10 h-10 text-amber-500" />,
      tag: "Native Wisdom"
    },
    {
      title: "Certified Safety",
      desc: "Equipped with satellite communication, high-altitude medical kits, and industry-leading oxygen support. Your life is our primary mission.",
      icon: <ShieldCheck className="w-10 h-10 text-amber-500" />,
      tag: "Zero Compromise"
    },
    {
      title: "Tactical Logistics",
      desc: "From Inner Line Permits (ILP) to military checkpoints and rugged 4x4 transport, we navigate the red tape so you can focus on the peak.",
      icon: <Users className="w-10 h-10 text-amber-500" />,
      tag: "Seamless Flow"
    }
  ];

  return (
    <section className="py-32 bg-slate-50 relative overflow-hidden group/section">
      {/* WORLD CLASS DECOR: Topography Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zm56-76c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c3.314 0 6-2.686 6-6s-2.686-6-6-6-6 2.686-6 6 2.686 6 6 6zm-45 46c3.314 0 6-2.686 6-6s-2.686-6-6-6-6 2.686-6 6 2.686 6 6 6zm57 31c3.314 0 6-2.686 6-6s-2.686-6-6-6-6 2.686-6 6 2.686 6 6 6zM32 6c2.761 0 5-2.239 5-5s-2.239-5-5-5-5 2.239-5 5 2.239 5 5 5zm57 70c2.761 0 5-2.239 5-5s-2.239-5-5-5-5 2.239-5 5 2.239 5 5 5z' fill='%23000000' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")` }}>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-[2px] w-12 bg-amber-500"></div>
              <span className="text-amber-600 font-black tracking-[0.5em] uppercase text-[10px] md:text-xs">
                The Gotrek Advantage
              </span>
            </div>
            <h2 className="text-5xl md:text-8xl font-[1000] text-slate-900 uppercase tracking-tighter leading-[0.85]">
              Beyond <br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-600">Standard.</span>
            </h2>
          </div>
          <div className="md:w-1/3">
            <p className="text-slate-500 font-bold text-lg leading-tight uppercase tracking-tight">
              We don't just organize trips; we engineer life-changing Himalayan experiences.
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((item, index) => (
            <div key={index} className="group relative bg-white p-10 md:p-12 rounded-[3rem] border border-slate-100 shadow-[0_20px_50px_rgba(0,0,0,0.02)] transition-all duration-700 hover:shadow-[0_40px_80px_rgba(0,0,0,0.08)] hover:-translate-y-4">
              
              {/* Counter Number (World Class Detail) */}
              <span className="absolute top-10 right-12 text-8xl font-[1000] text-slate-50 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity">
                0{index + 1}
              </span>

              <div className="relative z-10">
                {/* Floating Icon Logic */}
                <div className="mb-12 relative w-20 h-20 flex items-center justify-center">
                   <div className="absolute inset-0 bg-amber-500/10 rounded-2xl rotate-12 group-hover:rotate-[25deg] transition-transform duration-700"></div>
                   <div className="relative w-full h-full bg-slate-950 rounded-2xl flex items-center justify-center shadow-2xl transition-transform duration-500 group-hover:-translate-y-2 group-hover:-rotate-6">
                      {item.icon}
                   </div>
                </div>

                <div className="inline-block px-3 py-1 bg-amber-50 text-amber-600 text-[9px] font-black uppercase tracking-widest rounded-full mb-4">
                  {item.tag}
                </div>

                <h3 className="text-3xl font-[1000] text-slate-900 uppercase tracking-tighter mb-6 leading-none">
                  {item.title}
                </h3>
                
                <p className="text-slate-500 text-base leading-relaxed font-semibold mb-8 opacity-80 group-hover:opacity-100 transition-opacity">
                  {item.desc}
                </p>

                {/* Animated Link Style Detail */}
                <div className="flex items-center gap-2 text-slate-900 font-black text-[10px] uppercase tracking-widest group-hover:text-amber-500 transition-colors">
                  Learn Our Process <ArrowUpRight size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </div>

              {/* Hover Bottom Accent */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-1.5 bg-amber-500 rounded-full transition-all duration-700 group-hover:w-1/3"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}