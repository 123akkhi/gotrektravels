import type { Metadata } from "next";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";

export const metadata: Metadata = {
  title: "GoTrekTravels | Premium Himalayan Expeditions",
  description: "Expert-led journeys to Adi Kailash, Om Parvat, and Mansarovar. Experience the sacred beauty of the Himalayas with Gotrek.",
  // --- Updated Favicon Metadata ---
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Mobile Browser Theme Color */}
        <meta name="theme-color" content="#f59e0b" />
      </head>
      <body className="antialiased bg-white text-slate-900">
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}