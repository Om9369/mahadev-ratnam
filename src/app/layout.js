import { Playfair_Display, Montserrat } from "next/font/google";

import Navbar from "@/components/Navbar";
import "../app/globals.css";

import dynamic from "next/dynamic";
import { CombinedProvider } from "@/contexts/CombinedProvider";
import { OrganizationJsonLd, WebSiteJsonLd } from "@/components/JsonLd";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import WhatsAppWidget from "@/components/WhatsAppWidget";






const CartDrawer = dynamic(() => import("@/components/CartDrawer"), {
  loading: () => null,
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "500", "600", "700"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata = {
  title: "Mahadev Ratnam | Gold Jewellery Wholesaler",
  description:
    "Premium Gold Jewellery Wholesaler. Bridal collections, rings, earrings, necklaces and wholesale jewellery solutions.",
  openGraph: {
    title: "Mahadev Ratnam | Gold Jewellery Wholesaler",
    description: "Premium Gold Jewellery Wholesaler. Bridal collections, rings, earrings, necklaces and wholesale jewellery solutions.",
    url: "https://mahadevratnam.com",
    siteName: "Mahadev Ratnam",
    images: [
      {
        url: "/images/hero1.jpg",
        width: 1200,
        height: 630,
        alt: "Mahadev Ratnam Gold Jewellery",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mahadev Ratnam | Gold Jewellery Wholesaler",
    description: "Premium Gold Jewellery Wholesaler. Bridal collections, rings, earrings, necklaces and wholesale jewellery solutions.",
    images: ["/images/hero1.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({ children }) {
  return (
    <html suppressHydrationWarning lang="en" className="scroll-smooth">
      <head>
        <OrganizationJsonLd />
        <WebSiteJsonLd />
        {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && (
          <GoogleAnalytics GA_MEASUREMENT_ID={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />
        )}
      </head>
      <body className={`${montserrat.variable} ${playfair.variable} font-sans relative min-h-screen bg-[#F3EAD8]`}>
        <CombinedProvider>
          <Navbar />
          {children}
          <CartDrawer />
          <WhatsAppWidget />
        </CombinedProvider>
      </body>
    </html>
  );
}