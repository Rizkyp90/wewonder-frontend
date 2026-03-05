import { getTemplates } from "@/lib/api";
import { Template } from "@/types";
import Link from "next/link";

export default async function DetailTemplate({ 
    params 
}: { 
    params: Promise<{ slug: string }> 
}) {
    const { slug } = await params;
    
    // Fetch data detail dari API Laravel
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/templates/${slug}`, { 
        cache: 'no-store' 
    });
    
    if (!res.ok) return <div className="py-20 text-center font-bold">Template tidak ditemukan.</div>;

    const json = await res.json();
    const item: Template = json.data;

    return (
        <main className="bg-white min-h-screen pb-20">
            {/* Navigation / Breadcrumb */}
            <nav className="max-w-7xl mx-auto px-6 py-8">
                <Link href="/" className="text-slate-400 hover:text-blue-600 font-bold text-sm transition">
                    ← Back to Catalog
                </Link>
            </nav>

            <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16">
                
                {/* KOLOM KIRI: Gallery (Visual BASE) */}
                <div className="lg:col-span-7 space-y-6">
                    {/* Main Image */}
                    <div className="rounded-[3rem] overflow-hidden border border-slate-100 shadow-2xl shadow-slate-200/50 group">
                        <img 
                            src={`${process.env.NEXT_PUBLIC_STORAGE_URL}/${item.thumbnail}`} 
                            alt={item.title}
                            className="w-full object-cover"
                        />
                    </div>

                    {/* Additional Gallery (Max 5 Images) */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {item.images?.map((img) => (
                            <div key={img.id} className="aspect-video rounded-2xl overflow-hidden border border-slate-100 hover:border-blue-500 transition-all cursor-zoom-in">
                                <img 
                                    src={`${process.env.NEXT_PUBLIC_STORAGE_URL}/${img.image_path}`} 
                                    alt="Detail Screenshot"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        ))}
                    </div>
                </div>

                {/* KOLOM KANAN: Pricing & Info */}
                <div className="lg:col-span-5 py-4">
                    <div className="sticky top-10 space-y-8">
                        <div>
                            <span className="bg-blue-50 text-blue-600 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">
                                {item.category.name}
                            </span>
                            <h1 className="text-5xl font-black text-slate-900 mt-4 leading-tight tracking-tighter">
                                {item.title}
                            </h1>
                        </div>

                        <div className="flex items-center gap-4 py-6 border-y border-slate-100">
                            <div className="text-3xl font-black text-slate-900">
                                {item.price_type === 'free' ? 'FREE' : `Rp ${item.price.toLocaleString()}`}
                            </div>
                            {item.price_type === 'premium' && (
                                <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-tighter">
                                    One-time payment
                                </span>
                            )}
                        </div>

                        <div className="prose prose-slate max-w-none">
                            <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-3">Description</h3>
                            <p className="text-slate-500 text-lg leading-relaxed italic">
                                "{item.description}"
                            </p>
                        </div>

                        {/* CTA Button */}
                        <div className="pt-6">
                            <button className="w-full bg-slate-900 text-white font-bold py-6 rounded-[2rem] shadow-2xl shadow-slate-300 hover:bg-blue-600 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3">
                                <span>{item.price_type === 'free' ? 'Download Assets' : 'Unlock Template Now'}</span>
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </button>
                            <p className="text-center text-slate-400 text-[10px] mt-4 font-medium uppercase tracking-widest">
                                Secure payment via Midtrans • Instant access
                            </p>
                        </div>
                    </div>
                </div>

            </section>
        </main>
    );
}