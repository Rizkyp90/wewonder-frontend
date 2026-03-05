export default function ContactPage() {
    return (
        <main className="bg-white min-h-screen pb-20">
            {/* Header Section */}
            <section className="py-24 px-6 bg-slate-50 border-b border-slate-100">
                <div className="max-w-4xl mx-auto text-center">
                    <span className="text-blue-600 font-black text-xs uppercase tracking-[0.3em] mb-4 block">
                        Get In Touch
                    </span>
                    <h1 className="text-6xl md:text-7xl font-black text-slate-900 mb-8 tracking-tighter leading-tight">
                        Let’s Create <br /> <span className="text-blue-600">Clarity Together.</span>
                    </h1>
                    <p className="text-slate-500 text-xl font-medium max-w-2xl mx-auto leading-relaxed">
                        Punya ide yang kompleks atau masalah digital yang membingungkan? Mari kita urai bersama menjadi solusi yang berdampak.
                    </p>
                </div>
            </section>

            <section className="max-w-7xl mx-auto py-24 px-6 grid grid-cols-1 lg:grid-cols-12 gap-20">
                
                {/* KOLOM KIRI: Info Kontak */}
                <div className="lg:col-span-5 space-y-12">
                    <div>
                        <h2 className="text-3xl font-black text-slate-900 tracking-tighter mb-6">Talk to We Wonder.</h2>
                        <p className="text-slate-500 font-medium leading-relaxed">
                            Kami percaya pada kolaborasi yang jujur dan transparan. Tim kami siap mendengarkan visi kamu.
                        </p>
                    </div>

                    <div className="space-y-8">
                        {/* Email */}
                        <div className="flex items-start gap-6">
                            <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 shrink-0">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                            </div>
                            <div>
                                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Email Us</h4>
                                <p className="text-slate-900 font-black text-lg">hello@wewonder.digital</p>
                            </div>
                        </div>

                        {/* Location */}
                        <div className="flex items-start gap-6">
                            <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-900 shrink-0">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                            </div>
                            <div>
                                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Our Studio</h4>
                                <p className="text-slate-900 font-black text-lg italic">Remote First Team — Based in Indonesia.</p>
                            </div>
                        </div>
                    </div>

                    {/* Badge Formerly WW */}
                    <div className="pt-10 border-t border-slate-100">
                        <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">
                            Formerly WW (We Will) — Driven by Wonder.
                        </p>
                    </div>
                </div>

                {/* KOLOM KANAN: Form */}
                <div className="lg:col-span-7">
                    <div className="bg-white border border-slate-100 shadow-2xl shadow-slate-200/60 rounded-[3rem] p-10 md:p-14">
                        <form className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-900 uppercase tracking-widest ml-1">Your Name</label>
                                    <input type="text" placeholder="John Doe" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-blue-600 transition font-medium" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-900 uppercase tracking-widest ml-1">Email Address</label>
                                    <input type="email" placeholder="john@example.com" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-blue-600 transition font-medium" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-900 uppercase tracking-widest ml-1">How can we help?</label>
                                <select className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-blue-600 transition font-medium text-slate-500 appearance-none">
                                    <option>Custom Template Project</option>
                                    <option>Digital Asset Inquiry</option>
                                    <option>Collaboration / Partnership</option>
                                    <option>Just want to say Hi!</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-900 uppercase tracking-widest ml-1">Message</label>
                                <textarea rows={5} placeholder="Tell us about your digital complexity..." className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-blue-600 transition font-medium resize-none"></textarea>
                            </div>

                            <button className="w-full bg-slate-900 text-white font-black py-5 rounded-2xl shadow-xl hover:bg-blue-600 hover:-translate-y-1 transition-all duration-300 uppercase text-xs tracking-[0.2em]">
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>

            </section>
        </main>
    );
}