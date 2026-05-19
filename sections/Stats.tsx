"use client";

import { motion } from "framer-motion";
import CountUp from "../components/CountUp";
import LiquidBlob from "../components/LiquidBlob";

const stats = [
  { emoji: "💶", to: 1.5, suffix: " M€", decimals: 1,  label: "Chiffre d'affaires annuel" },
  { emoji: "🚛", to: 15,  suffix: "",     decimals: 0,  label: "Ensembles routiers en flotte" },
  { emoji: "📅", to: 5,   suffix: " ans", decimals: 0,  label: "D'expertise et de fiabilité" },
  { emoji: "👥", to: 20,  suffix: "",     decimals: 0,  label: "Collaborateurs engagés" },
  { emoji: "🛣️", to: 2,   suffix: " M",   decimals: 0,  label: "Kilomètres parcourus par an" },
  { emoji: "📦", to: 98,  suffix: "%",    decimals: 0,  label: "Livraisons à l'heure" },
];

export default function Stats() {
  return (
    <section className="relative py-24 lg:py-32 bg-[#161922] text-white overflow-hidden">
      <LiquidBlob variant="navy" opacity={0.4} />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-sm font-bold tracking-[0.2em] uppercase text-[#78b742]"
          >
            Les chiffres qui parlent
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-3 text-4xl md:text-6xl font-black tracking-tight"
          >
            Une croissance{" "}
            <span className="bg-gradient-to-r from-[#78b742] to-[#a8d978] bg-clip-text text-transparent">
              maîtrisée
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-5 text-lg text-white/65"
          >
            Une équipe à taille humaine, des moyens à l'échelle des plus grands.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-5 lg:gap-6">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="group relative p-7 lg:p-9 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-[#78b742]/40 backdrop-blur-sm transition-all duration-300 overflow-hidden"
            >
              {/* hover glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#78b742]/0 to-[#78b742]/0 group-hover:from-[#78b742]/10 group-hover:to-transparent transition-all duration-500" />

              <div className="relative">
                <div className="text-4xl mb-4">{s.emoji}</div>
                <div className="text-5xl lg:text-6xl font-black bg-gradient-to-br from-white to-white/60 bg-clip-text text-transparent leading-none">
                  <CountUp
                    to={s.to}
                    suffix={s.suffix}
                    decimals={s.decimals}
                  />
                </div>
                <p className="mt-4 text-white/70 leading-snug">{s.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
