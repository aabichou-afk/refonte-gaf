/**
 * GAF v2 — Home page
 * Drop ce fichier dans app/page.tsx de ton repo Next.js 15.
 *
 * Adapte les imports si tu changes l'arborescence — par défaut on suppose :
 *   app/page.tsx
 *   components/Navbar.tsx
 *   components/Footer.tsx
 *   components/WhatsAppFloat.tsx
 *   components/LiquidBlob.tsx
 *   components/CountUp.tsx
 *   sections/Hero.tsx
 *   sections/ClientLogos.tsx
 *   sections/Stats.tsx
 *   sections/Services.tsx
 *   sections/Certifications.tsx
 *   sections/VisualGallery.tsx
 *   sections/CTA.tsx
 */

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

import Hero from "@/sections/Hero";
import ClientLogos from "@/sections/ClientLogos";
import Stats from "@/sections/Stats";
import Services from "@/sections/Services";
import Certifications from "@/sections/Certifications";
import VisualGallery from "@/sections/VisualGallery";
import CTA from "@/sections/CTA";

export const metadata = {
  title: "Groupe À Fret — Le transport routier réinventé en Île-de-France",
  description:
    "Commissionnaire de transport basé à Ris-Orangis. Porte-caisses, semi-remorques, formation Qualiopi. 15 ensembles routiers au service de DPD, DHL, La Poste, Amazon.",
};

export default function Page() {
  return (
    <main className="bg-white text-[#161922] antialiased">
      <Navbar />
      <Hero />
      <ClientLogos />
      <Services />
      <Stats />
      <VisualGallery />
      <Certifications />
      <CTA />
      <Footer />
      <WhatsAppFloat />
    </main>
  );
}
