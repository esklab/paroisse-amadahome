import type { Metadata } from "next";
import { Cormorant_Garamond, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { PARISH_INFO } from "@/lib/parish-config";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cormorantSerif = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default: `${PARISH_INFO.name} (${PARISH_INFO.acronym})`,
    template: `%s | ${PARISH_INFO.name}`,
  },
  description:
    "Site officiel de la Paroisse Jésus Miséricordieux d’Amadahomé (Archidiocèse de Lomé, Togo) : horaires des messes sur nos 3 lieux de culte, vie spirituelle, projet de construction de la nouvelle église, actualités et dons.",
  openGraph: {
    title: `${PARISH_INFO.name} — ${PARISH_INFO.mottos.trilogy}`,
    description: PARISH_INFO.bio,
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${cormorantSerif.variable} antialiased bg-ivory text-slate-900`}
      >
        {children}
      </body>
    </html>
  );
}
