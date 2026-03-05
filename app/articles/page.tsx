import { getTemplates } from "@/lib/api"; // Kamu bisa buat getArticles di lib/api nanti
import Link from "next/link";

// Mock data sementara jika API Articles belum siap, agar kamu bisa lihat hasilnya
const mockArticles = [
    {
        id: 1,
        title: "Mengubah Kompleksitas Digital Menjadi Solusi Sederhana",
        excerpt: "Dunia digital seringkali membingungkan. Di We Wonder, kami percaya kejelasan adalah kunci utama kesuksesan.",
        date: "March 1, 2026",
        category: "Philosophy",
        slug: "complexity-to-clarity"
    },
    {
        id: 2,
        title: "Kenapa Template Next.js 15 Begitu Cepat?",
        excerpt: "Eksplorasi fitur terbaru Next.js 15 dan bagaimana ia membantu performa bisnis digital kamu.",
        date: "Feb 28, 2026",
        category: "Tech Update",
        slug: "nextjs-15-performance"
    },
    {
        id: 3,
        title: "Membangun Brand Identity yang Berdampak",
        excerpt: "Lebih dari sekadar logo, brand adalah komitmen. Simak cara We Wonder membangun identitas.",
        date: "Feb 25, 2026",
        category: "Branding",
        slug: "impactful-branding"
    }
];

export default async function ArticlesPage() {
    // Nantinya di sini: const articles = await getArticles();
    const articles = mockArticles; 

    return (
        <main className="bg-white min-h-screen pb-20">
            {/* Hero Section Articles */}
            <section className="bg-slate-50 py-24 px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <span className="text-blue-600 font-black text-xs uppercase tracking-[0.3em] mb-4 block">
                        We Wonder Journal
                    </span>
                    <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-6 tracking-tighter">
                        Insights & <span className="text-blue-600">Wonders.</span>
                    </h1>
                    <p className="text-slate-500 text-lg font-medium max-w-xl mx-auto leading-relaxed">
                        Eksplorasi ide, panduan teknologi, dan pemikiran kami dalam menciptakan kejelasan di dunia digital.
                    </p>
                </div>
            </section>

            {/* Articles List */}
            <section className="max-w-5xl mx-auto py-20 px-6">
                <div className="space-y-20">
                    {articles.map((post) => (
                        <article key={post.id} className="group grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                            {/* Date & Category */}
                            <div className="md:col-span-3 pt-2">
                                <div className="flex flex-col gap-1">
                                    <span className="text-slate-900 font-black text-xs uppercase tracking-widest">{post.category}</span>
                                    <span className="text-slate-400 text-xs font-bold uppercase tracking-tighter">{post.date}</span>
                                </div>
                            </div>

                            {/* Content Preview */}
                            <div className="md:col-span-9">
                                <Link href={`/articles/${post.slug}`}>
                                    <h2 className="text-3xl font-black text-slate-900 mb-4 group-hover:text-blue-600 transition-colors duration-300 leading-tight tracking-tight">
                                        {post.title}
                                    </h2>
                                </Link>
                                <p className="text-slate-500 text-lg leading-relaxed mb-6 font-medium italic">
                                    "{post.excerpt}"
                                </p>
                                <Link 
                                    href={`/articles/${post.slug}`}
                                    className="inline-flex items-center gap-2 text-blue-600 font-black text-xs uppercase tracking-widest group-hover:gap-4 transition-all"
                                >
                                    Read Full Story 
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>

                {/* Newsletter Box - Mengurai Kebingungan */}
                <div className="mt-32 p-12 bg-slate-900 rounded-[3rem] text-center relative overflow-hidden shadow-2xl shadow-blue-200">
                    <div className="relative z-10">
                        <h3 className="text-3xl font-black text-white mb-4 tracking-tighter">Stay Wondered.</h3>
                        <p className="text-slate-400 max-w-sm mx-auto mb-8 font-medium">Dapatkan update mingguan untuk mengurai kompleksitas digital kamu.</p>
                        <div className="flex max-w-md mx-auto gap-2">
                            <input 
                                type="email" 
                                placeholder="Your email address" 
                                className="flex-1 px-6 py-4 rounded-2xl bg-white/10 border border-white/10 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-600"
                            />
                            <button className="bg-blue-600 text-white px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-white hover:text-blue-600 transition">
                                Join
                            </button>
                        </div>
                    </div>
                    {/* Efek dekoratif abstrak */}
                    <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-600/20 blur-3xl rounded-full"></div>
                </div>
            </section>
        </main>
    );
}