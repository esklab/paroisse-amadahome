import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Paroisse Jésus Miséricordieux d’Amadahomé",
    template: "%s | Paroisse Jésus Miséricordieux d’Amadahomé",
  },
  description:
    "Site officiel de la Paroisse Jésus Miséricordieux d’Amadahomé (Lomé, Togo) : horaires des messes, projet de construction de la nouvelle église, actualités, galerie et dons.",
  openGraph: {
    title: "Paroisse Jésus Miséricordieux d’Amadahomé",
    description:
      "Bâtissons ensemble la Maison de Dieu à Amadahomé. Horaires des messes, suivi du chantier, actualités et dons.",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-slate-900`}
      >
        {children}
      </body>
    </html>
  );
}
