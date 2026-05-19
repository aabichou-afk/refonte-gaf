/**
 * GAF v2 — Root layout
 * Drop ce fichier dans app/layout.tsx (remplace l'ancien après backup).
 */

import type { Metadata } from "next";
import { Inter, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.groupegaf.fr"),
  title: {
    default: "Groupe À Fret — Commissionnaire de transport en Île-de-France",
    template: "%s · GAF",
  },
  description:
    "Spécialiste du transport routier : porte-caisses, tracteurs semi-remorques, remorques et formations. 15 ensembles routiers au service de DPD, DHL, Amazon, La Poste.",
  keywords: [
    "transport routier",
    "commissionnaire de transport",
    "porte-caisse",
    "semi-remorque",
    "formation chauffeur poids lourd",
    "Qualiopi",
    "Île-de-France",
    "Ris-Orangis",
    "Groupe À Fret",
    "GAF",
  ],
  openGraph: {
    title: "Groupe À Fret — Le transport, réinventé.",
    description:
      "15 ensembles routiers · 20 collaborateurs · 1,5 M€ de CA. Le partenaire transport des plus grandes enseignes logistiques de France.",
    type: "website",
    locale: "fr_FR",
    siteName: "Groupe À Fret",
  },
  twitter: {
    card: "summary_large_image",
    title: "Groupe À Fret — Commissionnaire de transport",
    description: "Le transport, réinventé. 15 ensembles routiers, certifié FNTR et Qualiopi.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${inter.variable} ${display.variable}`}>
      <body className="font-sans antialiased bg-white text-[#161922]">{children}</body>
    </html>
  );
}
