"use client";
import Link from 'next/link';
import Image from 'next/image';

interface ExpeditionProps {
  title: string;
  location: string;
  price: string;
  duration: string;
  image: string;
  slug: string;
}

const ExpeditionCard = ({ title, location, price, duration, image, slug }: ExpeditionProps) => {
  return (
    <div className="group bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] transition-all duration-700 h-full flex flex-col">
      
      {/* 1. Image Container with Next.js Optimization */}
      <div className="relative h-72 w-full overflow-hidden">
        <Image 
          src={image} 
          alt={title} 
          fill
          className="object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110 group-hover:rotate-1"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          quality={85}
        />
        
        {/* Floating Duration Tag - Glassmorphism */}
        <div className="absolute top-5 right-5 bg-slate-900/80 backdrop-blur-md text-amber-500 px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl border border-white/10 z-10">
          {duration}
        </div>

        {/* Hover Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
      
      {/* 2. Content Area */}
      <div className="p-8 flex flex-col flex-grow">
        <div className="flex items-center gap-3 mb-3">
          <span className="w-8 h-[2px] bg-amber-500 rounded-full"></span>
          <p className="text-amber-600 text-[10px] font-black uppercase tracking-[0.25em]">
            {location}
          </p>
        </div>

        <h3 className="text-2xl font-[950] text-slate-900 leading-tight uppercase tracking-tighter mb-auto group-hover:text-amber-500 transition-colors duration-300">
          {title}
        </h3>
        
        {/* 3. Footer Area */}
        <div className="flex justify-between items-end pt-8 mt-6 border-t border-slate-50">
          <div>
            <p className="text-slate-400 text-[9px] uppercase font-black tracking-[0.2em] mb-1">Total Package</p>
            <p className="text-3xl font-[950] text-slate-900 tracking-tighter flex items-start gap-0.5">
              <span className="text-sm mt-1 text-amber-500">₹</span>
              {price.replace('₹', '')}
            </p>
          </div>

          <Link 
            href={`/expeditions/${slug}`}
            className="bg-slate-900 text-white w-14 h-14 rounded-[1.25rem] flex items-center justify-center group-hover:bg-amber-500 group-hover:text-slate-900 group-hover:rotate-[15deg] transition-all duration-500 shadow-xl active:scale-90"
            aria-label={`View details for ${title}`}
          >
            {/* Professional Arrow Icon */}
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 fill-none stroke-current stroke-[3]" viewBox="0 0 24 24">
               <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ExpeditionCard;