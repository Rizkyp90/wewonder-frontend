"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 bg-white/80 backdrop-blur-md border-b border-slate-100 ${
      isScrolled ? "py-4 shadow-sm" : "py-6"
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        
        {/* Logo WE WONDER DIGITAL */}
        <Link href="/" className="group flex items-center gap-1">
          <span className="text-2xl font-black text-slate-900 tracking-tighter group-hover:text-blue-600 transition duration-300">
            WE WONDER
          </span>
          <span className="text-blue-600 text-3xl font-black leading-none">.</span>
        </Link>

        {/* Menu Links */}
        <div className="hidden md:flex items-center gap-10">
          <Link href="/articles" className="text-[13px] font-bold text-slate-500 hover:text-blue-600 transition tracking-wide">Blog</Link>
          <Link href="/about" className="text-[13px] font-bold text-slate-500 hover:text-blue-600 transition tracking-wide">About Us</Link>
          <Link href="/contact" className="text-[13px] font-bold text-slate-500 hover:text-blue-600 transition tracking-wide">Contact Us</Link>
          
          <Link 
            href="/" 
            className="bg-slate-900 text-white px-7 py-3 rounded-full text-[10px] font-black uppercase tracking-[0.15em] hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-200 transition-all duration-300"
          >
            Browse Templates
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-slate-900 font-black text-[10px] uppercase tracking-widest border-2 border-slate-900 px-4 py-2 rounded-full">
          Menu
        </button>
      </div>
    </nav>
  );
}