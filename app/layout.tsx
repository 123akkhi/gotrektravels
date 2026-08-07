import type { Metadata } from "next";
// @ts-ignore: side-effect global CSS import
import "./globals.css";
import Script from "next/script";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";

export const metadata: Metadata = {
  // --- Enhanced SEO Title ---
  title: {
    default: "GoTrekTravels | Adi Kailash, Om Parvat & Mansarovar Yatra Experts",
    template: "%s | GoTrekTravels Uttarakhand"
  },

  // --- Comprehensive Description ---
  description: "Official GoTrekTravels: Uttarakhand's premier agency for Adi Kailash & Om Parvat expeditions, Mansarovar Yatra, and spiritual Kumaon tours. Native experts from Pithoragarh.",

  // --- Canonical & Theme Color (Fixed here to avoid Head errors) ---
  alternates: {
    canonical: "https://gotrektravels.com",
  },
  category: 'travel',

  keywords: [
    "Adi Kailash Yatra 2026",
    "Om Parvat Yatra 2026",
    "Kailash Mansarovar Yatra 2026",
    "Neem Karoli Baba Ashram Uttarakhand",
    "Best travel agency in Pithoragarh",
    "Kumaon Heritage Tours",
    "Chota Kailash Expedition",
    "Parvati Sarovar",
    "Gunji Village",
    "Mount Kailash",
    "Mount Kaiash Kora(Parirama)",
    "Kailash Mansarovar Helicopter Tour",
    "Mansarovar Lake holy dip",
    "Nbhidhang",
    "Dharchula",
    "Pithoragarh",
    "Neem Karoli Baba (Maharaj-ji)",
    "Neem Karoli Baba Ashram Uttarakhand",
    "Khaliya Top Trek",
    "Panchachuli Peaks",
    "winter paradise",
    "Munsyari tourism",
    "Zero Point Khaliya Top",
    "Darma Valley trek (or Panchachuli Base Camp)",
    "Pithoragarh Tourism",
     "Kumaon Himalayas",
     "Sobla to Dantuu Trek",
     "Hidden Gems Of Uttarakhand",
     "Darma Valley Trek 2026",
     "Remote Uttarakhand Villages",
     "Sino-Indian Border Trekking",
     "Chitai Golu Devta",
     "Chita Temple Almora",
     "Nyay ke Devta",
     "Letter To God",
     "Almora Bells",


  ],

  openGraph: {
    title: "GoTrekTravels | Sacred Himalayan Expeditions 2026",
    description: "Book your sacred journey to Adi Kailash, Om Parvat & Kainchi Dham with local experts.",
    url: "https://gotrektravels.com",
    siteName: "GoTrekTravels",
    images: [
      {
        url: "/gallery/adi-Kailash.webp",
        width: 1200,
        height: 630,
        alt: "Adi Kailash and Om Parvat Expedition",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "GoTrekTravels | Uttarakhand's Top Trekking Experts",
    description: "Specializing in Adi Kailash, Om Parvat, and Kainchi Dham expeditions.",
    images: ["/gallery/adi-Kailash.webp"],
  },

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
  // JSON-LD structured data for Google Rich Snippets
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "name": "GoTrekTravels",
    "alternateName": "Go Trek Travels Pithoragarh",
    "image": "https://gotrektravels.com/favicon.png",
    "@id": "https://gotrektravels.com",
    "url": "https://gotrektravels.com",
    "telephone": "+917617561066",
    "priceRange": "₹₹₹",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Pithoragarh",
      "addressLocality": "Pithoragarh",
      "addressRegion": "Uttarakhand",
      "postalCode": "262501",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "29.5892",
      "longitude": "80.2182"
    },
    "areaServed": ["Pithoragarh", "Munsyari", "Dharchula", "Almora", "Uttarakhand"],
    "knowsAbout": [
      "Adi Kailash Yatra",
      "Om Parvat Yatra",
      "Neem Karoli Baba Kainchi Dham",
      "Kumaoni Culture",
      "Kailash Mansrovar Yatra",
      "Khaliya top Munsyari",
      "Chitai Golu Devta Almora",
      "Kianchi-dham ",
      "Neem Karoli Baba Uttarakhand",

    ]
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* We keep the head as clean as possible to avoid hydration errors */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased bg-white text-slate-900 selection:bg-amber-500 selection:text-slate-950">
        {/* Google Tag Manager — loaded via next/script, deferred until
            after the page is interactive so it doesn't compete with
            hydration or the main bundle for main-thread time. */}
        <Script id="gtm-init" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-N96XTJR2');`}
        </Script>
        {/* Google Tag Manager (noscript) */}
        <noscript dangerouslySetInnerHTML={{__html: '<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-N96XTJR2" height="0" width="0" style="display:none;visibility:hidden"></iframe>'}} />
        <Navbar />
        {/* main tag helps search engines identify primary content */}
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}