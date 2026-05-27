import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";
import { CONTACT_INFO } from "@/lib/constants";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight:  ["300", "400", "500", "600", "700"],
  style:   ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight:  ["300", "400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default:  "Neelay's Nest — Luxury Farmhouse Retreat",
    template: "%s | Neelay's Nest",
  },
  description:
    "Escape to Neelay's Nest — a handcrafted luxury farmhouse retreat surrounded by nature. Bespoke suites, curated experiences, and unmatched tranquility.",
  keywords: ["luxury farmhouse", "farmstay", "nature retreat", "Neelay's Nest", "weekend getaway", "Pune", "Maharashtra"],
  openGraph: {
    type:     "website",
    siteName: "Neelay's Nest",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingWhatsApp phoneNumber={CONTACT_INFO.whatsapp} />
      </body>
    </html>
  );
}
