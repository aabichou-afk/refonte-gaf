"use client";

import { motion } from "framer-motion";
import Image from "next/image";

/**
 * ClientLogos — Marquee infinite scroll
 * Logos en grisaille → couleur au hover, pause au survol.
 *
 * Place les logos dans /public/logos/ avec ces noms exacts :
 *   dpd.svg dhl.svg colissimo.svg laposte.svg chronopost.svg
 *   amazon.svg fedex.svg gls.svg viapo.svg warning-services.svg
 *   xpo.svg andco-transport.svg
 *
 * Tu peux les chopper sur :
 *   https://worldvectorlogo.com  ou  https://seeklogo.com
 *   (cherche "DPD logo svg", "DHL logo svg", etc.)
 */

const clients = [
  { name: "DPD",              src: "/logos/dpd.svg" },
  { name: "DHL",              src: "/logos/dhl.svg" },
  { name: "Colissimo",        src: "/logos/colissimo.svg" },
  { name: "La Poste",         src: "/logos/laposte.svg" },
  { name: "Chronopost",       src: "/logos/chronopost.svg" },
  { name: "Amazon Logistics", src: "/logos/amazon.svg" },
  { name: "FedEx",            src: "/logos/fedex.svg" },
  { name: "GLS",              src: "/logos/gls.svg" },
  { name: "Viapo",            src: "/logos/viapo.svg" },
  { name: "Warning Services", src: "/logos/warning-services.svg" },
  { name: "XPO Logistics",    src: "/logos/xpo.svg" },
  { name: "AndCo Transport",  src: "/logos/andco-transport.svg" },
];

export default function ClientLogos() {
  // duplicate for seamless loop
  const loop = [...clients, ...clients];

  return (
    <section className="relative py-20 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-sm font-bold tracking-[0.2em] uppercase text-[#78b742]"
        >
          Ils nous font confiance
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-3 text-3xl md:text-5xl font-black text-[#161922] tracking-tight"
        >
          Les leaders du transport et de la logistique{" "}
          <span className="bg-gradient-to-r from-[#243040] to-[#78b742] bg-clip-text text-transparent">
            roulent avec nous.
          </span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-4 text-[#565969] max-w-2xl mx-auto"
        >
          12 partenaires majeurs · plus de 2 millions de kilomètres parcourus chaque année
        </motion.p>
      </div>

      {/* Fade masks */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        {/* Marquee row 1 — left to right */}
        <div className="flex overflow-hidden group">
          <div className="flex shrink-0 animate-marquee group-hover:[animation-play-state:paused]">
            {loop.map((c, i) => (
              <LogoCard key={`r1-${i}`} client={c} />
            ))}
          </div>
        </div>

        {/* Marquee row 2 — right to left */}
        <div className="flex overflow-hidden group mt-6">
          <div className="flex shrink-0 animate-marquee-reverse group-hover:[animation-play-state:paused]">
            {[...loop].reverse().map((c, i) => (
              <LogoCard key={`r2-${i}`} client={c} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function LogoCard({ client }: { client: { name: string; src: string } }) {
  return (
    <div className="mx-3 flex-shrink-0 group/logo">
      <div className="relative w-44 h-24 rounded-2xl bg-white border border-[#161922]/5 hover:border-[#78b742]/30 hover:shadow-xl hover:shadow-[#78b742]/10 transition-all duration-300 flex items-center justify-center p-5 overflow-hidden">
        {/* fallback text-based logo if SVG missing */}
        <div className="absolute inset-0 flex items-center justify-center text-[#243040] font-bold text-lg group-hover/logo:text-[#78b742] transition-colors">
          {client.name}
        </div>
        <Image
          src={client.src}
          alt={client.name}
          fill
          className="object-contain p-6 grayscale opacity-60 group-hover/logo:grayscale-0 group-hover/logo:opacity-100 group-hover/logo:scale-110 transition-all duration-300"
          // si le fichier n'existe pas, l'<Image> ne s'affiche pas et le fallback texte reste
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = "none";
          }}
        />
      </div>
    </div>
  );
}
