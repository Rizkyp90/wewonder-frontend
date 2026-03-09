"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import LoadingState from "@/components/LoadingState"; 

export default function TemplateDetail() {
  const params = useParams();
  const slug = params?.slug;

  const [item, setItem] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTemplate = async () => {
      if (!slug) return;
      try {
        setLoading(true);
        // Menambahkan header ngrok-skip-browser-warning agar API bisa diakses via ngrok
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/templates/${slug}`, {
          headers: {
            "ngrok-skip-browser-warning": "true",
          },
        });
        
        if (!response.ok) throw new Error("Asset not found");
        const result = await response.json();
        setItem(result.data || result);
      } catch (error) {
        console.error("Error:", error);
        setItem(null);
      } finally {
        setLoading(false);
      }
    };
    fetchTemplate();
  }, [slug]);

  // Menggunakan Komponen LoadingState yang baru dibuat
  if (loading) return <LoadingState message="Fetching Premium Asset..." />;

  // State 404 / Not Found
  if (!item) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white p-6 text-center">
      <h1 className="text-6xl font-black mb-2 text-black">404</h1>
      <p className="font-bold uppercase tracking-widest text-black mb-8 text-xs">Asset vanishes into the void</p>
      <Link href="/" className="px-8 py-3 bg-black text-white font-black uppercase text-xs border-2 border-black hover:bg-[#FF3131] transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        Back to Catalog
      </Link>
    </div>
  );

  const isFree = parseFloat(item.price) === 0;

  return (
    <main className="min-h-screen bg-[#FDFDFD] pt-24 pb-20 px-6 text-black">
      <div className="max-w-6xl mx-auto">

        {/* Navigation - Bold & Highly Visible */}
        <Link href="/" className="inline-flex items-center gap-3 mb-10 group">
          <div className="bg-black text-white p-2 border-2 border-black group-hover:bg-[#FF3131] transition-colors shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group-hover:shadow-none">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </div>
          <span className="text-sm font-black uppercase tracking-[0.2em] text-black group-hover:text-[#FF3131] transition-colors">
            Back to Catalog
          </span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

          {/* Left Column: Media & Features */}
          <div className="lg:col-span-7 space-y-10">
            {/* Main Thumbnail */}
            <div className="border-2 border-black bg-white overflow-hidden shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
              <img
                src={`${process.env.NEXT_PUBLIC_STORAGE_URL}/${item.thumbnail}`}
                alt={item.title}
                className="w-full h-auto object-cover"
              />
            </div>

            {/* Gallery Grid */}
            {item.images && item.images.length > 0 && (
              <div className="grid grid-cols-4 gap-4">
                {item.images.map((img: any, idx: number) => (
                  <div key={idx} className="border-2 border-black aspect-video overflow-hidden hover:border-[#FF3131] transition-all cursor-pointer bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none">
                    <img
                      src={`${process.env.NEXT_PUBLIC_STORAGE_URL}/${img.image_path}`}
                      className="w-full h-full object-cover"
                      alt={`Detail ${idx}`}
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Features & Specs Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              {/* Premium Benefits */}
              <div className="p-6 border-2 border-black bg-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                <h4 className="font-black text-[11px] uppercase tracking-[0.2em] mb-4 text-[#FF3131] border-b-2 border-black inline-block">
                  Premium Benefits
                </h4>
                <ul className="space-y-3">
                  {['Fully Editable', 'Commercial Use', 'Instant Access'].map((f) => (
                    <li key={f} className="flex items-center gap-3 text-[14px] font-black uppercase italic">
                      <svg className="w-4 h-4 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technical Specs */}
              <div className="p-6 border-2 border-black bg-black text-white shadow-[6px_6px_0px_0px_rgba(255,49,49,1)]">
                <h4 className="font-black text-[11px] uppercase tracking-[0.2em] mb-4 text-[#FF3131]">
                  Technical Specs
                </h4>
                <div className="space-y-2">
                  <div className="flex justify-between text-[12px] font-bold uppercase border-b border-white/20 pb-1">
                    <span className="text-white/50">Category</span>
                    <span>{item.category?.name}</span>
                  </div>
                  <div className="flex justify-between text-[12px] font-bold uppercase border-b border-white/20 pb-1">
                    <span className="text-white/60">License</span>
                    <span>Standard</span>
                  </div>
                  <div className="flex justify-between text-[12px] font-bold uppercase">
                    <span className="text-white/50">Asset ID</span>
                    <span>#{item.id}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: CTA & Pricing - Sticky */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24 space-y-8">
              <div className="space-y-4">
                <span className="inline-block bg-black text-white text-[10px] font-black uppercase tracking-[0.3em] px-3 py-1">
                  {item.category?.name}
                </span>
                <h1 className="text-4xl md:text-5xl font-black leading-[0.85] uppercase italic tracking-tighter text-black">
                  {item.title}
                </h1>
              </div>

              {/* Price Tag */}
              <div className="inline-block px-6 py-3 border-4 border-black bg-[#FF3131] text-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                <span className="text-3xl font-black tracking-tighter">
                  {isFree ? "FREE DOWNLOAD" : `Rp ${parseFloat(item.price).toLocaleString()}`}
                </span>
              </div>

              {/* Description Box with Red Label */}
              <div className="p-6 border-2 border-black bg-white relative shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                <div className="absolute -top-3 left-4 bg-[#FF3131] border-2 border-black px-2 py-0.5 text-[10px] font-black text-white uppercase tracking-wider">
                  Product Info
                </div>
                <p className="text-[14px] font-bold text-black leading-relaxed uppercase italic">
                  {item.description || "No description available for this premium asset."}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="space-y-4 pt-4">
                <button className="w-full bg-black text-white py-5 font-black text-lg uppercase tracking-widest border-2 border-black hover:bg-[#FF3131] transition-all shadow-[8px_8px_0px_0px_rgba(0,0,0,0.2)] hover:shadow-none active:translate-x-1 active:translate-y-1">
                  {isFree ? "Get It Now" : "Secure Checkout"}
                </button>
                <button className="w-full bg-white text-black py-4 font-black text-xs uppercase tracking-[0.2em] border-2 border-black hover:bg-black hover:text-white transition-all">
                  Save to Collection
                </button>
              </div>

              {/* Footer Stats */}
              <div className="flex items-center justify-between pt-6 text-[10px] font-black uppercase text-black/40 tracking-[0.2em] border-t-2 border-black/10">
                <span>Views: {item.clicks}</span>
                <span className="text-[#FF3131]">Verified Asset</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}