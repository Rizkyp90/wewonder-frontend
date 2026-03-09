"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import LoadingState from "@/components/LoadingState";

export default function ArticlesPage() {
    const [articles, setArticles] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchArticles = async () => {
            try {
                setLoading(true);
                const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/articles`, {
                    headers: {
                        "ngrok-skip-browser-warning": "true",
                    },
                });
                const result = await response.json();
                // Sesuaikan result.data jika API kamu membungkusnya dalam objek data
                setArticles(result.data || result);
            } catch (error) {
                console.error("Error fetching articles:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchArticles();
    }, []);

    if (loading) return <LoadingState message="Reading the Journal..." />;

    return (
        <main className="bg-[#FDFDFD] min-h-screen pb-20 text-black">
            {/* Hero Section - Brutalist Style */}
            <section className="bg-white border-b-4 border-black py-32 px-6">
                <div className="max-w-6xl mx-auto">
                    <span className="bg-[#FF3131] text-white font-black text-[10px] uppercase tracking-[0.4em] px-4 py-2 border-2 border-black inline-block mb-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                        We Wonder Journal
                    </span>
                    <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter uppercase italic leading-[0.85]">
                        Insights & <br/><span className="text-[#FF3131]">Wonders.</span>
                    </h1>
                    <p className="text-xl font-bold max-w-2xl leading-tight uppercase italic text-black/60">
                        Eksplorasi ide, panduan teknologi, dan pemikiran kami dalam menciptakan kejelasan di dunia digital.
                    </p>
                </div>
            </section>

            {/* Articles List */}
            <section className="max-w-6xl mx-auto py-24 px-6">
                <div className="grid grid-cols-1 gap-16">
                    {articles.length > 0 ? (
                        articles.map((post) => (
                            <article key={post.id} className="group grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-b-4 border-black pb-16">
                                {/* Date & Category */}
                                <div className="lg:col-span-3">
                                    <div className="flex flex-col gap-2">
                                        <span className="text-[#FF3131] font-black text-xs uppercase tracking-widest italic">
                                            {post.category?.name || post.category || "General"}
                                        </span>
                                        <span className="text-black font-black text-xs uppercase tracking-tighter opacity-40">
                                            {new Date(post.created_at).toLocaleDateString('en-US', { 
                                                month: 'long', 
                                                day: 'numeric', 
                                                year: 'numeric' 
                                            })}
                                        </span>
                                    </div>
                                </div>

                                {/* Content Preview */}
                                <div className="lg:col-span-9 space-y-6">
                                    <Link href={`/articles/${post.slug}`}>
                                        <h2 className="text-3xl md:text-5xl font-black hover:text-[#FF3131] transition-colors duration-300 leading-none tracking-tighter uppercase italic">
                                            {post.title}
                                        </h2>
                                    </Link>
                                    <p className="text-lg font-bold leading-snug uppercase italic text-black/80 max-w-3xl">
                                        "{post.excerpt || post.content?.substring(0, 150)}..."
                                    </p>
                                    <Link 
                                        href={`/articles/${post.slug}`}
                                        className="inline-flex items-center gap-4 bg-black text-white px-6 py-3 font-black text-xs uppercase tracking-widest hover:bg-[#FF3131] transition-all shadow-[6px_6px_0px_0px_rgba(0,0,0,0.2)] hover:shadow-none translate-x-0 translate-y-0 hover:translate-x-1 hover:translate-y-1"
                                    >
                                        Read Full Story 
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="4">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </Link>
                                </div>
                            </article>
                        ))
                    ) : (
                        <div className="text-center py-20">
                            <h2 className="text-2xl font-black uppercase italic">No articles found.</h2>
                        </div>
                    )}
                </div>

                {/* Newsletter Box */}
                <div className="mt-40 p-10 md:p-20 bg-[#FF3131] border-4 border-black shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden">
                    <div className="relative z-10 flex flex-col items-center text-center">
                        <h3 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter uppercase italic leading-none">Stay <br/>Wondered.</h3>
                        <p className="text-white font-black uppercase italic mb-10 max-w-md text-sm tracking-wide">Dapatkan update mingguan untuk mengurai kompleksitas digital kamu.</p>
                        
                        <div className="flex flex-col md:flex-row w-full max-w-xl gap-4">
                            <input 
                                type="email" 
                                placeholder="YOUR EMAIL ADDRESS" 
                                className="flex-1 px-6 py-5 border-4 border-black bg-white text-black font-black uppercase placeholder:text-black/30 focus:outline-none"
                            />
                            <button className="bg-black text-white px-10 py-5 border-4 border-black font-black text-sm uppercase tracking-widest hover:bg-white hover:text-black transition-all shadow-[6px_6px_0px_0px_rgba(255,255,255,0.3)]">
                                Subscribe
                            </button>
                        </div>
                    </div>
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                         <svg className="w-64 h-64 text-white" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M13 14.725V21h-2v-6.275L5.039 18.5 4 16.768l6-3.464V6.304L4 2.84 5.039 1.107 11 4.544V2h2v2.544l5.961-3.437L20 2.84l-6 3.464v6.999l6 3.465-1.039 1.732L13 14.725z"/>
                         </svg>
                    </div>
                </div>
            </section>
        </main>
    );
}