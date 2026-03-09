"use client";

import { useState, useEffect } from "react";
import LoadingState from "@/components/LoadingState";

export default function AboutPage() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulasi loading singkat agar transisi antar halaman terasa smooth dan konsisten
        const timer = setTimeout(() => {
            setLoading(false);
        }, 800); // 0.8 detik

        return () => clearTimeout(timer);
    }, []);

    if (loading) return <LoadingState message="Discovering Our Story..." />;

    return (
        <main className="bg-[#FDFDFD] min-h-screen pb-20 text-black">
            {/* Section 1: Hero - The Vision */}
            <section className="py-32 px-6 border-b-4 border-black bg-white relative overflow-hidden">
                <div className="max-w-6xl mx-auto text-center relative z-10">
                    <span className="bg-[#FF3131] text-white font-black text-[10px] uppercase tracking-[0.4em] px-4 py-2 border-2 border-black inline-block mb-10 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                        Our Story
                    </span>
                    <h1 className="text-6xl md:text-9xl font-black mb-10 tracking-tighter leading-[0.85] uppercase italic">
                        We Create <br /> <span className="text-[#FF3131]">Digital Wonders.</span>
                    </h1>
                    <p className="text-black text-xl md:text-2xl font-bold leading-tight max-w-3xl mx-auto uppercase italic opacity-80">
                        "Dunia digital seharusnya menjadi ruang yang memudahkan, bukan membingungkan."
                    </p>
                </div>
                {/* Decorative Background Text */}
                <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center opacity-[0.03] select-none pointer-events-none">
                    <span className="text-[20vw] font-black italic">WONDER</span>
                </div>
            </section>

            {/* Section 2: Definition - We & Wonder */}
            <section className="max-w-6xl mx-auto py-32 px-6 grid grid-cols-1 md:grid-cols-2 gap-0 border-x-4 border-black">
                <div className="p-10 border-b-4 md:border-b-0 md:border-r-4 border-black space-y-8 bg-white group hover:bg-black hover:text-white transition-colors duration-300">
                    <h2 className="text-6xl font-black tracking-tighter italic uppercase text-[#FF3131] group-hover:text-white transition-colors">"We"</h2>
                    <p className="text-xl leading-snug font-bold uppercase italic">
                        Merepresentasikan <span className="text-[#FF3131]">kolaborasi dan komitmen</span> kami sebagai tim yang bergerak bersama. Kami tidak bekerja sendiri; kami membangun solusi yang relevan dan berkelanjutan untuk masa depan digital kamu.
                    </p>
                </div>
                <div className="p-10 space-y-8 bg-white group hover:bg-[#FF3131] hover:text-white transition-colors duration-300">
                    <h2 className="text-6xl font-black tracking-tighter italic uppercase text-black group-hover:text-white transition-colors">"Wonder"</h2>
                    <p className="text-xl leading-snug font-bold uppercase italic">
                        Adalah <span className="text-[#FF3131] group-hover:text-black transition-colors font-black">semangat eksplorasi</span>. Rasa ingin tahu membawa kemampuan untuk menemukan kejelasan di tengah kompleksitas. Kami tidak hanya melihat masalah, kami menemukan keajaiban di baliknya.
                    </p>
                </div>
            </section>

            {/* Section 3: The Philosophy - Complexity to Clarity */}
            <section className="bg-black py-32 px-6 text-center border-y-4 border-black">
                <div className="max-w-5xl mx-auto">
                    <h3 className="text-white text-5xl md:text-7xl font-black mb-12 tracking-tighter uppercase italic leading-none">
                        Dari Kebingungan Menjadi <br /> 
                        <span className="bg-[#FF3131] px-4 py-2 inline-block mt-4 shadow-[8px_8px_0px_0px_rgba(255,255,255,0.2)]">Langkah Terarah.</span>
                    </h3>
                    <p className="text-white/70 text-xl md:text-2xl leading-relaxed font-bold mb-16 uppercase italic">
                        Dalam dunia digital yang terus berkembang dan seringkali membingungkan, kami memilih untuk tidak menambah kerumitan, tetapi mengubah kebingungan tersebut menjadi solusi yang sederhana dan berdampak.
                    </p>
                    <div className="inline-block px-10 py-5 border-4 border-[#FF3131] text-[#FF3131] text-sm font-black uppercase tracking-[0.3em] italic">
                        We don't just sell, we guide.
                    </div>
                </div>
            </section>

            {/* Section 4: The Hidden History (WW) */}
            <section className="max-w-4xl mx-auto py-32 px-6 text-center">
                <div className="space-y-12">
                    <div className="relative inline-block">
                        <span className="text-black font-black text-[120px] md:text-[200px] leading-none select-none opacity-5 block">
                            WW
                        </span>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <h4 className="text-2xl font-black text-black tracking-[0.5em] uppercase border-y-4 border-black py-2">The Genesis</h4>
                        </div>
                    </div>
                    <p className="text-xl md:text-2xl font-bold leading-tight uppercase italic text-black/80">
                        Semula dikenal sebagai <span className="text-[#FF3131]">WW (We Will)</span>, sebuah janji akan tekad yang kuat. Kini berevolusi menjadi <span className="bg-black text-white px-2">We Wonder Digital</span> — melampaui sekadar tekad, kami merayakan eksplorasi untuk mengurai setiap kerumitan menjadi sebuah karya digital yang bermakna.
                    </p>
                </div>
            </section>

            {/* CTA Section */}
            <section className="max-w-6xl mx-auto px-6 mb-20">
                <div className="bg-[#FF3131] border-4 border-black p-12 md:p-24 text-center text-white shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden">
                    <div className="relative z-10">
                        <h2 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter uppercase italic leading-none">Siap Menemukan <br/>Kejelasan Digital?</h2>
                        <p className="text-white font-black text-lg mb-12 uppercase italic max-w-2xl mx-auto opacity-90">
                            Mari berkolaborasi dengan We Wonder untuk menciptakan solusi yang sederhana namun berdampak bagi bisnis kamu.
                        </p>
                        <button className="bg-black text-white px-12 py-6 border-4 border-black font-black text-lg uppercase tracking-widest hover:bg-white hover:text-black transition-all shadow-[8px_8px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-2 hover:translate-y-2">
                            Mulai Kolaborasi
                        </button>
                    </div>
                    {/* Background Graphic */}
                    <div className="absolute bottom-[-20%] right-[-5%] text-[300px] font-black opacity-10 italic select-none">!</div>
                </div>
            </section>
        </main>
    );
}