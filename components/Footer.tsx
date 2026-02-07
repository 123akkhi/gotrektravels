"use client";
import Link from 'next/link';
import Image from 'next/image';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white pt-24 pb-10 border-t border-amber-500/10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* Brand Column - Perfectly Aligned Branding */}
        <div className="md:col-span-1">
          <Link href="/" className="flex items-center gap-4 group">
            {/* Logo Icon */}
            <div className="relative h-14 w-14 transition-transform group-hover:scale-105">
              <Image 
                src="/gallery/logo.png" 
                alt="Gotrek Logo" 
                fill 
                className="object-contain"
              />
            </div>
            {/* Branding with precise T-under-G alignment */}
            <div className="flex flex-col leading-[0.8] border-l border-amber-500/20 pl-4">
              <span className="text-2xl font-[1000] tracking-tighter text-amber-500 uppercase">GOTREK</span>
              <span className="text-[8.5px] font-black tracking-[0.55em] text-amber-500 uppercase mt-1">TRAVELS</span>
            </div>
          </Link>
          <p className="mt-6 text-slate-400 font-medium leading-relaxed">
            Authentic Himalayan expeditions and spiritual pilgrimages to the world's most sacred peaks. Experience the Kumaon Himalayas like never before.
          </p>
        </div>

        {/* Expeditions Column - Added Khaliya Top */}
        <div>
          <h4 className="font-black text-xs uppercase tracking-[0.2em] mb-8 text-amber-500">Expeditions</h4>
          <ul className="space-y-4 text-slate-400 font-bold text-sm uppercase tracking-wider">
            <li><Link href="/expeditions/adi-kailash" className="hover:text-amber-500 transition-colors">Adi Kailash</Link></li>
            <li><Link href="/expeditions/om-parvat" className="hover:text-amber-500 transition-colors">Om Parvat</Link></li>
            <li><Link href="/expeditions/kailash-mansarovar" className="hover:text-amber-500 transition-colors">Kailash Mansarovar</Link></li>
            <li><Link href="/expeditions/darma-valley" className="hover:text-amber-500 transition-colors">Darma Valley</Link></li>
            <li><Link href="/expeditions/munsyari" className="hover:text-amber-500 transition-colors text-amber-500/80">Khaliya Top</Link></li>
          </ul>
        </div>

        {/* Company Column */}
        <div>
          <h4 className="font-black text-xs uppercase tracking-[0.2em] mb-8 text-amber-500">Company</h4>
          <ul className="space-y-4 text-slate-400 font-bold text-sm uppercase tracking-wider">
            <li><Link href="/about" className="hover:text-amber-500 transition-colors">About Us</Link></li>
            <li><Link href='/gallery' className="hover:text-amber-500 transition-colors">Blogs</Link></li>
            <li><Link href="/contact" className="hover:text-amber-500 transition-colors">Contact</Link></li>
            <li><Link href="/terms" className="hover:text-amber-500 transition-colors">Terms & Conditions</Link></li>
          </ul>
        </div>

        {/* Contact Column */}
        <div>
          <h4 className="font-black text-xs uppercase tracking-[0.2em] mb-8 text-amber-500">Get in Touch</h4>
          <ul className="space-y-5 text-slate-400 font-bold text-sm">
            <li className="flex items-start gap-3 group">
              <span className="text-amber-500 text-lg">📍</span>
              <span className="group-hover:text-white transition-colors">Roadways workshop road, opposite joshi bhawan, Chandrabhaga, Pithoragarh, Uttarakhand 262501</span>
            </li>
            <li className="flex items-center gap-3 group">
              <span className="text-amber-500 text-lg">📞</span>
              <a href="tel:+917248285767" className="group-hover:text-white transition-colors">+91 72482 85767</a>
            </li>
            <li className="flex items-center gap-3 group">
              <span className="text-amber-500 text-lg">✉️</span>
              <a href="mailto:support@gotrektravels.com" className="group-hover:text-white transition-colors lowercase tracking-tighter">support@gotrektravels.com</a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
        <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest text-center md:text-left">
          © {currentYear} <span className="text-amber-500/50 uppercase">Gotrek Travels Pithoragarh</span>. All rights reserved.
        </p>

        {/* SOCIAL LINKS */}
        <div className="flex gap-8 items-center">
          <Link href="https://www.instagram.com/gotrek.travels/" target="_blank" className="text-slate-400 hover:text-amber-500 transition-all transform hover:scale-125">
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </Link>
          
          <Link href="https://www.facebook.com/people/GoTrekTravels/61579709714457/" target="_blank" className="text-slate-400 hover:text-amber-500 transition-all transform hover:scale-125">
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/>
            </svg>
          </Link>

          <Link href="https://youtube.com" target="_blank" className="text-slate-400 hover:text-amber-500 transition-all transform hover:scale-125">
            <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;