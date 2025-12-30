import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Birgit Kabashi - Lebendigkeitsberatung | Energetische Gesundheitspraxis",
  description:
    "Energetische Gesundheitspraxis für Mensch & Tier in Oberschlierbach, Oberösterreich. Zirbeldrüsenbehandlung, Craniosacrale Körperarbeit, Access Bars, und mehr.",
  keywords: [
    "Energetische Behandlung",
    "Lebendigkeitsberatung",
    "Zirbeldrüsenbehandlung",
    "Craniosacrale Körperarbeit",
    "Access Bars",
    "Klopfakupressur",
    "Oberschlierbach",
    "Oberösterreich",
    "Energetiker",
  ],
  authors: [{ name: "Birgit Kabashi" }],
  openGraph: {
    title: "Birgit Kabashi - Lebendigkeitsberatung",
    description: "Energetische Gesundheitspraxis für Mensch & Tier",
    locale: "de_AT",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className="scroll-smooth">
      <body className={`${inter.variable} ${cormorant.variable} antialiased`}>
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
