import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased selection:bg-blue-100 selection:text-blue-600">
        <Navbar />
        {/* Berikan padding top agar konten tidak tertutup Navbar fixed */}
        <div className="pt-20">
            {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}