"use client";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { getCart, removeFromCart, checkout } from "@/lib/api";
import { toast } from "react-hot-toast";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
  });

  const fetchCartData = async () => {
    const identifier = localStorage.getItem("cart_identifier");
    if (identifier) {
      try {
        const response = await getCart(identifier);
        const actualItems = response.data || [];
        setCartItems(actualItems);
        setCartCount(actualItems.length);
      } catch (error) {
        console.error("Gagal mengambil data keranjang");
      }
    }
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    fetchCartData();
    window.addEventListener("cart-updated", fetchCartData);

    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("cart-updated", fetchCartData);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleRemove = async (id: number) => {
    try {
      await removeFromCart(id);
      fetchCartData();
      toast.success("Item dihapus", {
        style: { border: '2px solid #000', fontWeight: 'bold' }
      });
    } catch (error) {
      toast.error("Gagal menghapus");
    }
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    const identifier = localStorage.getItem("cart_identifier");
    if (!identifier) return;

    setIsLoading(true);

    try {
      const res = await checkout({
        identifier,
        ...formData
      });

      if (res.snap_token) {
        (window as any).snap.pay(res.snap_token, {
          onSuccess: function() { 
            setShowCheckout(false);
            setShowSuccess(true); 
            fetchCartData();
          },
          onPending: function() { toast.error("Menunggu Pembayaran..."); },
          onError: function() { toast.error("Pembayaran Gagal!"); },
          onClose: function() { setIsLoading(false); }
        });
      }
    } catch (error) {
      toast.error("Gagal memproses checkout");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 bg-white/90 backdrop-blur-md border-b-2 border-black ${
        isScrolled ? "py-3 shadow-[0px_4px_0px_0px_rgba(0,0,0,0.05)]" : "py-5"
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center relative">
          
          <Link href="/" className="group flex items-center gap-1">
            <span className="text-2xl font-black text-black tracking-tighter group-hover:text-[#FF3131] transition duration-300">
              WE WONDER
            </span>
            <span className="text-[#FF3131] text-3xl font-black">.</span>
          </Link>

          <div className="flex items-center gap-6 md:gap-10">
            <div className="hidden md:flex items-center gap-10">
              <Link href="/articles" className="text-[11px] uppercase font-black text-black hover:text-[#FF3131] transition tracking-widest">Blog</Link>
              <Link href="/about" className="text-[11px] uppercase font-black text-black hover:text-[#FF3131] transition tracking-widest">About Us</Link>
            </div>

            <div className="relative" ref={dropdownRef}>
              <button onClick={() => setIsOpen(!isOpen)} className="relative group p-2 focus:outline-none">
                <svg xmlns="http://www.w3.org/2000/svg" className={`h-7 w-7 transition-colors ${isOpen ? 'text-[#FF3131]' : 'text-black'} group-hover:text-[#FF3131]`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 bg-[#FF3131] text-white text-[9px] font-black w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                    {cartCount}
                  </span>
                )}
              </button>

              {isOpen && (
                <div className="absolute right-0 mt-4 w-80 bg-white border-2 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rounded-[1.5rem] overflow-hidden animate-in fade-in slide-in-from-top-2">
                  <div className="p-5 bg-white border-b-2 border-black flex justify-between items-center">
                    <h3 className="font-black text-black text-xs uppercase tracking-widest">My Wonders</h3>
                    <span className="text-[9px] font-black text-white bg-black px-3 py-1 rounded-full uppercase">{cartCount} Items</span>
                  </div>

                  <div className="max-h-[350px] overflow-y-auto">
                    {cartItems.length > 0 ? (
                      cartItems.map((item) => (
                        <div key={item.id} className="p-4 flex gap-4 hover:bg-slate-50 transition border-b border-slate-100 group">
                          <img src={`${process.env.NEXT_PUBLIC_STORAGE_URL}/${item.template.thumbnail}`} className="w-16 h-12 rounded-lg object-cover bg-slate-100 border border-black/10" />
                          <div className="flex-1 min-w-0">
                            <h4 className="text-[12px] font-black text-black truncate uppercase tracking-tighter">{item.template.title}</h4>
                            <p className="text-[11px] font-black text-[#FF3131]">Rp {parseInt(item.template.price).toLocaleString()}</p>
                          </div>
                          <button onClick={() => handleRemove(item.id)} className="text-black/20 hover:text-[#FF3131] transition-colors"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" /></svg></button>
                        </div>
                      ))
                    ) : (
                      <div className="p-12 text-center text-black font-bold uppercase tracking-widest text-[10px]">Your cart is empty.</div>
                    )}
                  </div>

                  {cartItems.length > 0 && (
                    <div className="p-5">
                      <button 
                        onClick={() => { setShowCheckout(true); setIsOpen(false); }}
                        className="w-full bg-[#FF3131] text-white text-center py-4 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-black transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)]"
                      >
                        Checkout Now
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* --- MODAL CHECKOUT --- */}
      {showCheckout && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-lg rounded-[2rem] shadow-[15px_15px_0px_0px_rgba(255,49,49,1)] border-2 border-black overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="p-8 border-b-2 border-black flex justify-between items-center bg-white">
              <div>
                <h2 className="text-2xl font-black text-black tracking-tighter uppercase">Checkout</h2>
                <p className="text-[10px] font-black text-[#FF3131] uppercase tracking-[0.2em] mt-1">Ready for the wonders?</p>
              </div>
              <button onClick={() => setShowCheckout(false)} className="bg-white border-2 border-black p-2 rounded-full hover:bg-[#FF3131] hover:text-white transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>

            <form onSubmit={handleCheckout} className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-black uppercase tracking-widest ml-1">First Name</label>
                  <input required type="text" placeholder="John" 
                    className="w-full px-5 py-3 rounded-xl bg-white border-2 border-black focus:outline-none focus:shadow-[4px_4px_0px_0px_rgba(255,49,49,1)] transition-all text-sm font-bold text-black" 
                    onChange={(e) => setFormData({...formData, first_name: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-black uppercase tracking-widest ml-1">Last Name</label>
                  <input required type="text" placeholder="Doe" 
                    className="w-full px-5 py-3 rounded-xl bg-white border-2 border-black focus:outline-none focus:shadow-[4px_4px_0px_0px_rgba(255,49,49,1)] transition-all text-sm font-bold text-black" 
                    onChange={(e) => setFormData({...formData, last_name: e.target.value})} />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-black text-black uppercase tracking-widest ml-1">Email Address</label>
                  <input required type="email" placeholder="john@wonder.com" 
                    className="w-full px-5 py-3 rounded-xl bg-white border-2 border-black focus:outline-none focus:shadow-[4px_4px_0px_0px_rgba(255,49,49,1)] transition-all text-sm font-bold text-black" 
                    onChange={(e) => setFormData({...formData, email: e.target.value})} />
                </div>
                
                <div className="bg-[#FF3131]/5 p-4 rounded-xl border-2 border-[#FF3131]/20 flex gap-3">
                  <p className="text-[11px] leading-relaxed font-bold text-black uppercase">
                    <span className="text-[#FF3131] font-black">PENTING:</span> Link download akan dikirim otomatis ke email di atas.
                  </p>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full bg-[#FF3131] text-white py-5 rounded-xl text-xs font-black uppercase tracking-[0.2em] hover:bg-black transition-all shadow-[6px_6px_0px_0px_rgba(0,0,0,0.1)] flex justify-center items-center active:scale-[0.98]"
              >
                {isLoading ? "Processing..." : "Pay & Download"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* --- MODAL SUCCESS --- */}
      {showSuccess && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-white/90 backdrop-blur-md animate-in fade-in duration-500">
          <div className="bg-white w-full max-w-md rounded-[2.5rem] border-4 border-black shadow-[20px_20px_0px_0px_rgba(255,49,49,1)] p-10 text-center animate-in zoom-in-90 duration-300">
            <div className="w-20 h-20 bg-[#FF3131] text-white rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-black shadow-lg">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={4}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-3xl font-black text-black mb-4 uppercase tracking-tighter">SUCCESS!</h2>
            <div className="space-y-4">
              <p className="text-black text-[13px] font-bold leading-relaxed uppercase tracking-wider">
                Pembayaran diterima. Cek email kamu secara berkala:
              </p>
              <p className="text-[#FF3131] text-lg font-black truncate border-b-2 border-black pb-2 inline-block w-full">{formData.email}</p>
              <p className="text-black/40 text-[10px] font-black uppercase tracking-widest mt-4">
                Link terkirim dalam 1 - 5 menit.
              </p>
            </div>
            <button 
              onClick={() => setShowSuccess(false)}
              className="mt-10 w-full bg-black text-white py-4 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-[#FF3131] transition-all active:scale-[0.95]"
            >
              Back to Wonders
            </button>
          </div>
        </div>
      )}
    </>
  );
}