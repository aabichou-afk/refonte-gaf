"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const services = [
  {
    emoji: "📦",
    title: "Porte-caisses mobiles",
    desc: "Solutions de transport modulaires pour vos caisses mobiles, idéales pour les flux e-commerce et messagerie haut volume.",
    image: "/images/service-portecaisse.png",
    accent: "from-[#78b742] to-[#a8d978]",
  },
  {
    emoji: "🚛",
    title: "Tracteurs semi-remorques",
    desc: "Notre flotte de tracteurs récents (Euro 6) pour le transport longue distance et l'attelage de remorques 40T.",
    image: "/images/service-semi.png",
    accent: "from-[#243040] to-[#3A4D6B]",
  },
  {
    emoji: "🚚",
    title: "Remorques & fourgons",
    desc: "Remorques bâchées, frigorifiques ou plateau selon les besoins. Capacité de stockage flexible jusqu'à 120m³.",
    image: "/images/service-remorque.png",
    accent: "from-[#78b742] to-[#243040]",
  },
  {
    emoji: "⛽",
    title: "Citernes & pompes",
    desc: "Transport spécialisé de liquides et matières dangereuses. Équipements certifiés ADR, conducteurs formés.",
    image: "/images/service-pompe.png",
    accent: "from-[#243040] to-[#78b742]",
  },
  {
    emoji: "🎓",
    title: "Centre de formation",
    desc: "Organisme Qualiopi : permis C/CE, FIMO/FCO, ADR, CACES. Plus de 200 stagiaires formés chaque année.",
    image: "/images/service-formation.png",
    accent: "from-[#a8d978] to-[#78b742]",
  },
  {
    emoji: "🔧",
    title: "Atelier mécanique",
    desc: "Maintenance préventive et curative de votre flotte. Diagnostic Euro 6, contrôles techniques, pneumatiques.",
    image: "/images/service-atelier.png",
    accent: "from-[#3A4D6B] to-[#243040]",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-24 lg:py-32 bg-[#F7F8FA] overflow-hidden">
      {/* decorative dots */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(#243040 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-sm font-bold tracking-[0.2em] uppercase text-[#78b742]"
          >
            Nos services
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-3 text-4xl md:text-6xl font-black text-[#161922] tracking-tight"
          >
            Une expertise complète,{" "}
            <span className="bg-gradient-to-r from-[#243040] to-[#78b742] bg-clip-text text-transparent">
              sous un seul toit.
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-5 text-lg text-[#565969] max-w-2xl"
          >
            Du transport haut volume à la formation de vos chauffeurs, GAF couvre toute
            la chaîne logistique avec la rigueur d'un commissionnaire institutionnel.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.article
              key={s.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              whileHover={{ y: -8 }}
              className="group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-[#243040]/10 border border-[#161922]/5 transition-all duration-500"
            >
              {/* image header */}
              <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-[#243040] to-[#161922]">
                <Image
                  src={s.image}
                  alt={s.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${s.accent} mix-blend-overlay opacity-30 group-hover:opacity-50 transition-opacity`} />
                <div className="absolute top-4 left-4 w-14 h-14 rounded-2xl bg-white/90 backdrop-blur-md flex items-center justify-center text-3xl shadow-lg">
                  {s.emoji}
                </div>
              </div>

              {/* body */}
              <div className="p-7">
                <h3 className="text-2xl font-black text-[#161922] tracking-tight">{s.title}</h3>
                <p className="mt-3 text-[#565969] leading-relaxed">{s.desc}</p>

                <Link
                  href="#contact"
                  className="mt-6 inline-flex items-center gap-2 text-[#78b742] font-bold group/link"
                >
                  <span className="border-b border-transparent group-hover/link:border-[#78b742] transition-colors">
                    En savoir plus
                  </span>
                  <motion.span
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                    className="inline-flex"
                  >
                    <ArrowUpRight className="w-5 h-5" strokeWidth={2.5} />
                  </motion.span>
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
