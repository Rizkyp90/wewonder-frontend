import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Toaster } from 'react-hot-toast';
import Script from "next/script"; // 1. Import komponen Script
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* 2. Tambahkan script Midtrans di sini */}
        {/* Gunakan 'https://app.midtrans.com/snap/snap.js' jika sudah Production */}
        <Script
          src="https://app.sandbox.midtrans.com/snap/snap.js"
          data-client-key={process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY}
          strategy="beforeInteractive"
        />
      </head>
      <body className="antialiased selection:bg-blue-100 selection:text-blue-600">
        <Navbar />
        {/* Berikan padding top agar konten tidak tertutup Navbar fixed */}
        <div className="pt-20">
            {children}
            <Toaster position="bottom-right" reverseOrder={false} />
        </div>
        <Footer />
      </body>
    </html>
  );
}