"use client";

import { memo } from 'react';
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

const ExpeditionCard = memo(({ title, location, price, duration, image, slug }: ExpeditionProps) => {
  const formattedPrice = price.replace('₹', '').trim();

  return (
    <div className="group relative bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-shadow duration-300 h-full flex flex-col md:flex-row transform-gpu">
      <div className="relative h-64 md:h-auto md:w-5/12 overflow-hidden shrink-0 bg-slate-100">
        <Image 
          src={image} 
          alt={title} 
          fill
          loading="lazy"
          decoding="async"
          className="object-cover transition-transform duration-300 ease-out group-hover:scale-105 transform-gpu"
          sizes="(max-width: 768px) 100vw, 40vw"
          quality={60}
        />
        <div className="absolute top-5 left-5 bg-slate-900/80 backdrop-blur-md text-amber-500 px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] z-10 pointer-events-none">
          {duration}
        </div>
      </div>
      
      <div className="p-6 md:p-8 flex flex-col justify-between flex-grow w-full md:w-7/12">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <span className="w-8 h-[2px] bg-amber-500 rounded-full transition-all duration-300 group-hover:w-12"></span>
            <p className="text-amber-600 text-[10px] font-black uppercase tracking-[0.25em]">
              {location}
            </p>
          </div>

          <h3 className="text-xl md:text-2xl font-black text-slate-900 leading-tight uppercase tracking-tighter mb-4 group-hover:text-amber-500 transition-colors duration-300">
            {title}
          </h3>
        </div>
        
        <div className="flex justify-between items-end pt-6 border-t border-slate-100 mt-4">
          <div>
            <p className="text-slate-400 text-[9px] uppercase font-black tracking-[0.2em] mb-1">Total Package</p>
            <p className="text-2xl md:text-3xl font-black text-slate-900 tracking-tighter flex items-start gap-0.5">
              <span className="text-sm mt-1 text-amber-500">₹</span>
              {formattedPrice}
            </p>
          </div>

          <Link 
            href={`/expeditions/${slug}`}
            className="relative overflow-hidden bg-slate-900 text-white px-6 h-14 rounded-[1.25rem] flex items-center justify-center gap-2 group-hover:bg-amber-500 group-hover:text-slate-900 transition-colors duration-300 active:scale-95 transform-gpu"
            aria-label={`View details for ${title}`}
          >
            <span className="text-xs font-black uppercase tracking-wider">
              Explore
            </span>

            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="w-5 h-5 fill-none stroke-current stroke-[3] transform transition-transform duration-300 group-hover:translate-x-1" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
});

ExpeditionCard.displayName = 'ExpeditionCard';

export default ExpeditionCard;