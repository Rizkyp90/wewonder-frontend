import { getTemplates, getCategories } from "@/lib/api";
import { Template, Category } from "../types";

export default async function HomePage() {
    const categoriesData = await getCategories();
    const templatesData = await getTemplates();
    
    const templates: Template[] = templatesData.data;
    const categories: Category[] = categoriesData;

    return (
        <main className="bg-white min-h-screen">
            {/* Header / Hero We Wonder Digital */}
            <section className="bg-slate-50 py-28 px-6 border-b border-slate-100">
                <div className="max-w-4xl mx-auto text-center">
                    {/* Tagline */}
                    <span className="text-blue-600 font-black text-xs uppercase tracking-[0.3em] mb-4 block animate-pulse">
                        We Create Digital Wonders
                    </span>
                    
                    <h1 className="text-6xl md:text-7xl font-black text-slate-900 mb-6 tracking-tighter leading-tight">
                        Transforming <span className="text-blue-600">Complexity</span> into Clarity.
                    </h1>
                    
                    <p className="text-slate-500 text-xl mb-12 font-medium max-w-2xl mx-auto leading-relaxed">
                        Kami mengurai kebingungan dunia digital menjadi langkah terarah melalui aset digital premium untuk project <span className="text-slate-900 font-bold underline decoration-blue-500 underline-offset-4">We Wonder</span> kamu.
                    </p>

                    {/* NEW: Search Form - Posisi di atas Category */}
                    <div className="max-w-2xl mx-auto mb-10">
                        <form className="relative group">
                            <input 
                                type="text" 
                                placeholder="Search premium templates, UI kits, or assets..." 
                                className="w-full pl-14 pr-6 py-6 rounded-[2rem] bg-white border border-slate-200 text-slate-900 font-medium shadow-2xl shadow-slate-200/50 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all duration-300 placeholder:text-slate-400"
                            />
                            <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>
                            <button className="absolute right-3 top-1/2 -translate-y-1/2 bg-slate-900 text-white px-8 py-3.5 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-blue-600 transition-all shadow-lg shadow-slate-200">
                                Find
                            </button>
                        </form>
                    </div>
                    
                    {/* Category Chips - Filter Eksplorasi */}
                    <div className="flex flex-wrap justify-center gap-3">
                        <span className="w-full text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Or browse by category:</span>
                        {categories.map((cat) => (
                            <button 
                                key={cat.id} 
                                className="px-8 py-3 rounded-full bg-white border border-slate-200 text-slate-600 font-bold text-sm hover:border-blue-600 hover:text-blue-600 hover:shadow-lg hover:shadow-blue-50/50 transition-all duration-300"
                            >
                                {cat.name}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Catalog Grid */}
            <section className="max-w-7xl mx-auto py-24 px-6">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h2 className="text-3xl font-black text-slate-900 tracking-tighter">Explore Wonders</h2>
                        <p className="text-slate-400 font-medium">Temukan solusi digital yang sederhana dan berdampak.</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    {templates.map((item) => (
                        <div key={item.id} className="group cursor-pointer">
                            <div className="relative aspect-[16/10] rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-2xl shadow-slate-200/40 mb-8 transition-transform duration-500 group-hover:-translate-y-2">
                                <img 
                                    src={`${process.env.NEXT_PUBLIC_STORAGE_URL}/${item.thumbnail}`} 
                                    alt={item.title}
                                    className="object-cover w-full h-full group-hover:scale-110 transition duration-700"
                                />
                                <div className="absolute top-6 right-6">
                                    <span className="px-5 py-2 rounded-2xl bg-white/95 backdrop-blur-md text-slate-900 text-[11px] font-black uppercase tracking-widest shadow-xl">
                                        {item.price_type === 'free' ? 'FREE' : `Rp ${item.price.toLocaleString()}`}
                                    </span>
                                </div>
                            </div>
                            
                            <div className="px-2">
                                <h3 className="text-2xl font-black text-slate-900 mb-2 group-hover:text-blue-600 transition tracking-tight">
                                    {item.title}
                                </h3>
                                <div className="flex items-center gap-3">
                                    <span className="w-8 h-[2px] bg-blue-600"></span>
                                    <p className="text-slate-400 font-bold text-xs uppercase tracking-[0.15em]">{item.category.name}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    );
}