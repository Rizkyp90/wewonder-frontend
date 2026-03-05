export default function AboutPage() {
    return (
        <main className="bg-white min-h-screen pb-20">
            {/* Section 1: Hero - The Vision */}
            <section className="py-24 px-6 border-b border-slate-100 bg-slate-50">
                <div className="max-w-4xl mx-auto text-center">
                    <span className="text-blue-600 font-black text-xs uppercase tracking-[0.3em] mb-6 block">
                        Our Story
                    </span>
                    <h1 className="text-6xl md:text-7xl font-black text-slate-900 mb-8 tracking-tighter leading-tight">
                        We Create <br /> <span className="text-blue-600">Digital Wonders.</span>
                    </h1>
                    <p className="text-slate-500 text-xl font-medium leading-relaxed italic">
                        "Dunia digital seharusnya menjadi ruang yang memudahkan, bukan membingungkan."
                    </p>
                </div>
            </section>

            {/* Section 2: Definition - We & Wonder */}
            <section className="max-w-6xl mx-auto py-32 px-6 grid grid-cols-1 md:grid-cols-2 gap-20">
                <div className="space-y-6">
                    <div className="w-16 h-1 bg-blue-600 mb-8"></div>
                    <h2 className="text-4xl font-black text-slate-900 tracking-tighter italic">"We"</h2>
                    <p className="text-slate-500 text-lg leading-relaxed font-medium">
                        Merepresentasikan **kolaborasi dan komitmen** kami sebagai tim yang bergerak bersama. Kami tidak bekerja sendiri; kami membangun solusi yang relevan dan berkelanjutan untuk masa depan digital kamu.
                    </p>
                </div>
                <div className="space-y-6">
                    <div className="w-16 h-1 bg-slate-200 mb-8"></div>
                    <h2 className="text-4xl font-black text-slate-900 tracking-tighter italic">"Wonder"</h2>
                    <p className="text-slate-500 text-lg leading-relaxed font-medium">
                        Adalah **semangat eksplorasi**. Rasa ingin tahu kami membawa kemampuan untuk menemukan kejelasan di tengah kompleksitas. Kami tidak hanya melihat masalah, kami menemukan keajaiban di baliknya.
                    </p>
                </div>
            </section>

            {/* Section 3: The Philosophy - Complexity to Clarity */}
            <section className="bg-slate-900 py-32 px-6 text-center relative overflow-hidden">
                <div className="max-w-4xl mx-auto relative z-10">
                    <h3 className="text-white text-4xl md:text-5xl font-black mb-10 tracking-tighter">
                        Dari Kebingungan Menjadi <br /> <span className="text-blue-500 underline decoration-white underline-offset-8">Langkah yang Terarah.</span>
                    </h3>
                    <p className="text-slate-400 text-xl leading-relaxed font-medium mb-12">
                        Dalam dunia digital yang terus berkembang dan seringkali membingungkan, kami memilih untuk tidak menambah kerumitan, tetapi mengubah kebingungan tersebut menjadi solusi yang sederhana dan berdampak.
                    </p>
                    <div className="inline-block px-8 py-4 border border-slate-700 rounded-full text-slate-500 text-xs font-black uppercase tracking-widest">
                        We don't just sell, we guide.
                    </div>
                </div>
                {/* Decorative background element */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-blue-600/10 blur-[120px] rounded-full"></div>
            </section>

            {/* Section 4: The Hidden History (WW) */}
            <section className="max-w-4xl mx-auto py-32 px-6 text-center">
                <div className="space-y-8">
                    <span className="text-slate-300 font-black text-[100px] leading-none select-none opacity-20 block">
                        WW
                    </span>
                    <h4 className="text-xl font-black text-slate-900 tracking-widest uppercase">The Genesis</h4>
                    <p className="text-slate-500 font-medium leading-relaxed">
                        Semula dikenal sebagai **WW (We Will)**, sebuah janji akan tekad yang kuat. Kini berevolusi menjadi **We Wonder Digital** — melampaui sekadar tekad, kami merayakan eksplorasi untuk mengurai setiap kerumitan menjadi sebuah karya digital yang bermakna.
                    </p>
                </div>
            </section>

            {/* CTA Section */}
            <section className="max-w-7xl mx-auto px-6 mb-20">
                <div className="bg-blue-600 rounded-[3rem] p-12 md:p-20 text-center text-white shadow-2xl shadow-blue-200">
                    <h2 className="text-4xl font-black mb-6 tracking-tighter">Siap Menemukan Kejelasan Digital?</h2>
                    <p className="text-blue-100 text-lg mb-10 font-medium max-w-2xl mx-auto">
                        Mari berkolaborasi dengan We Wonder untuk menciptakan solusi yang sederhana namun berdampak bagi bisnis kamu.
                    </p>
                    <button className="bg-white text-blue-600 px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-all duration-300">
                        Mulai Kolaborasi
                    </button>
                </div>
            </section>
        </main>
    );
}