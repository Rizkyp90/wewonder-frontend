"use client";

import Link from "next/link";
import { Template } from "../types";

interface TemplateCardProps {
  item: Template;
  onAddToCart: (id: number) => void;
  onBuyNow?: (id: number) => void; 
}

export default function TemplateCard({ item, onAddToCart, onBuyNow }: TemplateCardProps) {
  return (
    <div className="group bg-white border-2 border-black hover:shadow-[5px_5px_0px_0px_rgba(255,49,49,1)] transition-all duration-300 relative flex flex-col h-full overflow-hidden rounded-sm">
      
      {/* Area Klik ke Detail */}
      <Link href={`/templates/${item.slug}`} className="flex-1 flex flex-col">
        {/* Card Image */}
        <div className="relative aspect-video overflow-hidden border-b-2 border-black bg-slate-50">
          <img
            src={`${process.env.NEXT_PUBLIC_STORAGE_URL}/${item.thumbnail}`}
            alt={item.title}
            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
          />
          
          {/* Badge Kategori - Sekarang lebih kontras */}
          <div className="absolute top-2 left-2">
             <span className="bg-[#FF3131] text-white text-[7px] font-black uppercase tracking-widest px-2 py-1 border border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                {item.category?.name || "General"}
             </span>
          </div>
        </div>

        {/* Card Info */}
        <div className="p-3 flex flex-col flex-1">
          {/* Harga - Di luar gambar, mencolok */}
          <div className="mb-1">
            <span className="text-[14px] font-black text-black tracking-tighter">
              {item.price === 0 ? "FREE" : `Rp ${item.price.toLocaleString()}`}
            </span>
          </div>

          {/* Judul */}
          <h3 className="text-[11px] font-bold text-black/70 group-hover:text-[#FF3131] transition-colors tracking-tight uppercase line-clamp-1 leading-tight mb-2">
            {item.title}
          </h3>

          <div className="mt-auto flex justify-between items-center border-t border-black/5 pt-2">
            <p className="text-[7px] font-black text-black/30 uppercase tracking-[0.2em]">
              Premium Asset
            </p>
            <span className="text-[10px] text-black font-black group-hover:translate-x-1 transition-transform">→</span>
          </div>
        </div>
      </Link>

      {/* Button Action Group */}
      <div className="p-3 pt-0 flex gap-1.5">
        {/* Add to Cart */}
        <button
          onClick={(e) => {
            e.preventDefault();
            onAddToCart(item.id);
          }}
          className="flex-none bg-white border-2 border-black text-black p-1.5 hover:bg-black hover:text-white transition-all active:translate-y-0.5"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        </button>

        {/* Buy Now */}
        <button
          onClick={(e) => {
            e.preventDefault();
            if (onBuyNow) onBuyNow(item.id);
            else onAddToCart(item.id);
          }}
          className="flex-1 bg-black border-2 border-black text-white py-1.5 font-black text-[8px] uppercase tracking-[0.1em] hover:bg-[#FF3131] hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-all active:translate-y-0.5 active:shadow-none"
        >
          Buy Now
        </button>
      </div>
    </div>
  );
}