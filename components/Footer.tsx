"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white border-t-4 border-black pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        
        {/* Brand Section */}
        <div className="md:col-span-2 space-y-6">
          <Link href="/" className="group inline-flex items-center gap-1">
            <span className="text-4xl font-black text-black tracking-tighter group-hover:text-[#FF3131] transition-colors">
              WE WONDER
            </span>
            <span className="text-[#FF3131] text-5xl font-black leading-none">.</span>
          </Link>
          <p className="text-black/60 max-w-sm leading-relaxed font-bold text-sm uppercase tracking-tight">
            We Create Digital Wonders. Mengubah kompleksitas menjadi kejelasan melalui solusi digital yang <span className="text-black underline decoration-[#FF3131] decoration-2">sederhana, berdampak, dan terarah.</span>
          </p>
          <div className="flex gap-3">
            <span className="px-3 py-1 bg-black text-white border-2 border-black text-[10px] font-black uppercase tracking-widest shadow-[4px_4px_0px_0px_rgba(255,49,49,1)]">
              Simplified
            </span>
            <span className="px-3 py-1 bg-white text-black border-2 border-black text-[10px] font-black uppercase tracking-widest shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              Impactful
            </span>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-[12px] font-black text-black uppercase tracking-[0.3em] mb-8 bg-[#FF3131] text-white inline-block px-2">
            Explore
          </h4>
          <ul className="space-y-4">
            <li>
              <Link href="/articles" className="text-black/40 hover:text-black text-sm font-black uppercase transition-all hover:translate-x-2 inline-block">
                Digital Articles
              </Link>
            </li>
            <li>
              <Link href="/" className="text-black/40 hover:text-black text-sm font-black uppercase transition-all hover:translate-x-2 inline-block">
                Curated Templates
              </Link>
            </li>
            <li>
              <Link href="/" className="text-black/40 hover:text-black text-sm font-black uppercase transition-all hover:translate-x-2 inline-block">
                UI Kits & Assets
              </Link>
            </li>
          </ul>
        </div>

        {/* Connect Section */}
        <div>
          <h4 className="text-[12px] font-black text-black uppercase tracking-[0.3em] mb-8 bg-black text-white inline-block px-2">
            Company
          </h4>
          <ul className="space-y-4">
            <li>
              <Link href="/about" className="text-black/40 hover:text-black text-sm font-black uppercase transition-all hover:translate-x-2 inline-block">
                Our Philosophy
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-black/40 hover:text-black text-sm font-black uppercase transition-all hover:translate-x-2 inline-block">
                Work With Us
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright Section - Centered & Compact */}
      <div className="max-w-7xl mx-auto px-6 pt-8 border-t-2 border-black">
        <div className="flex flex-col items-center text-center gap-1">
          <p className="text-black text-[11px] font-black uppercase tracking-[0.2em]">
            © {new Date().getFullYear()} WE WONDER DIGITAL.
          </p>
          <p className="text-black/40 text-[9px] font-black uppercase tracking-tighter">
            We Create Digital Wonders — Formerly WW.
          </p>
        </div>
      </div>
    </footer>
  );
}