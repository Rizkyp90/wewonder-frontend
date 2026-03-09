"use client";

import { useState, useEffect } from "react";
import { getTemplates, getCategories, addToCart } from "@/lib/api";
import { Template, Category } from "../types";
import { toast } from "react-hot-toast";
import TemplateCard from "@/components/TemplateCard";
import LoadingState from "@/components/LoadingState"; // Pastikan path ini benar

export default function HomePage() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [cats, tpl] = await Promise.all([getCategories(), getTemplates()]);
        setCategories(cats);
        setTemplates(tpl.data);
      } catch (err) {
        console.error("Fetch Error:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const handleAddToCart = async (templateId: number) => {
    let identifier = localStorage.getItem("cart_identifier");
    if (!identifier) {
      identifier = `user_${Math.random().toString(36).substring(7)}`;
      localStorage.setItem("cart_identifier", identifier);
    }

    try {
      await addToCart(identifier, templateId);
      window.dispatchEvent(new Event("cart-updated"));
      toast.success("Berhasil masuk keranjang!", {
        icon: "🛒",
        style: {
          borderRadius: "15px",
          background: "#000000",
          color: "#ffffff",
          fontSize: "12px",
          fontWeight: "bold",
        },
      });
    } catch (error) {
      toast.error("Gagal menambah ke keranjang");
    }
  };

  const filteredTemplates = selectedCategory === "All" 
    ? templates 
    : templates.filter(t => t.category?.name === selectedCategory);

  // Bagian loading diganti ke components LoadingState
  if (loading) return <LoadingState message="Loading Wonders..." />;

  return (
    <main className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="bg-white pt-24 pb-12 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-[#FF3131] font-black text-[10px] uppercase tracking-[0.4em] mb-4 block">
            Premium Digital Assets
          </span>
          <h1 className="text-5xl md:text-6xl font-black text-black mb-6 tracking-tighter leading-tight">
            Bikin Projectmu <span className="text-[#FF3131]">Jadi Mewah</span> Tanpa Ribet.
          </h1>
          <p className="text-black/60 text-lg mb-10 font-medium max-w-xl mx-auto leading-relaxed">
            Koleksi template premium siap pakai untuk bantu kamu bangun branding <span className="text-black font-bold underline decoration-[#FF3131] decoration-2 underline-offset-4">We Wonder</span> impianmu.
          </p>

          {/* Search Form */}
          <div className="max-w-2xl mx-auto mb-8">
            <form className="relative group">
              <input
                type="text"
                placeholder="Cari template favoritmu..."
                className="w-full pl-14 pr-6 py-5 rounded-2xl bg-white border-2 border-black text-black font-bold shadow-[6px_6px_0px_0px_rgba(255,49,49,1)] focus:outline-none focus:shadow-[8px_8px_0px_0px_rgba(255,49,49,1)] transition-all duration-300 placeholder:text-black/30"
              />
              <div className="absolute left-6 top-1/2 -translate-y-1/2 text-black group-focus-within:text-[#FF3131] transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </form>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-3 max-w-2xl mx-auto">
            <button
              onClick={() => setSelectedCategory("All")}
              className={`px-6 py-2 rounded-xl text-[11px] font-black uppercase tracking-widest border-2 border-black transition-all ${
                selectedCategory === "All"
                  ? "bg-[#FF3131] text-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                  : "bg-white text-black hover:bg-slate-50"
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.name)}
                className={`px-6 py-2 rounded-xl text-[11px] font-black uppercase tracking-widest border-2 border-black transition-all ${
                  selectedCategory === cat.name
                    ? "bg-[#FF3131] text-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                    : "bg-white text-black hover:bg-slate-50"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Catalog Grid */}
      <section className="max-w-[1400px] mx-auto py-16 px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredTemplates.map((item) => (
            <TemplateCard 
              key={item.id} 
              item={item} 
              onAddToCart={handleAddToCart}
              onBuyNow={(id) => {
                 handleAddToCart(id);
              }}
            />
          ))}
        </div>
      </section>
    </main>
  );
}