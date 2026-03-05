import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-100 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
        
        {/* Brand Section */}
        <div className="md:col-span-2 space-y-6">
          <Link href="/" className="group inline-flex items-center gap-1">
            <span className="text-3xl font-black text-slate-900 tracking-tighter group-hover:text-blue-600 transition">
              WE WONDER
            </span>
            <span className="text-blue-600 text-4xl font-black leading-none">.</span>
          </Link>
          <p className="text-slate-500 max-w-sm leading-relaxed font-medium text-sm">
            We Create Digital Wonders. Mengubah kompleksitas menjadi kejelasan melalui solusi digital yang sederhana, berdampak, dan terarah.
          </p>
          <div className="flex gap-4">
            <span className="px-3 py-1 bg-white border border-slate-200 rounded-md text-[10px] font-black uppercase text-slate-400">Simplified</span>
            <span className="px-3 py-1 bg-white border border-slate-200 rounded-md text-[10px] font-black uppercase text-slate-400">Impactful</span>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-[0.3em] mb-8">Explore</h4>
          <ul className="space-y-4">
            <li><Link href="/articles" className="text-slate-400 hover:text-blue-600 text-sm font-bold transition">Digital Articles</Link></li>
            <li><Link href="/" className="text-slate-400 hover:text-blue-600 text-sm font-bold transition">Curated Templates</Link></li>
            <li><Link href="/" className="text-slate-400 hover:text-blue-600 text-sm font-bold transition">UI Kits & Assets</Link></li>
          </ul>
        </div>

        {/* Connect Section */}
        <div>
          <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-[0.3em] mb-8">Company</h4>
          <ul className="space-y-4">
            <li><Link href="/about" className="text-slate-400 hover:text-blue-600 text-sm font-bold transition">Our Philosophy</Link></li>
            <li><Link href="/contact" className="text-slate-400 hover:text-blue-600 text-sm font-bold transition">Work With Us</Link></li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto px-6 pt-10 border-t border-slate-200/50 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col gap-1">
          <p className="text-slate-900 text-[11px] font-black uppercase tracking-widest">
            © {new Date().getFullYear()} WE WONDER DIGITAL.
          </p>
          <p className="text-slate-400 text-[10px] font-bold uppercase tracking-tighter">
            We Create Digital Wonders — Formerly WW.
          </p>
        </div>
        
        <div className="flex items-center gap-4">
            <div className="h-1 w-8 bg-blue-600 rounded-full"></div>
            <span className="text-slate-400 text-[10px] font-black uppercase tracking-tighter">Powered by Next.js & We Wonder Team</span>
        </div>
      </div>
    </footer>
  );
}