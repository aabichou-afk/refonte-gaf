"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import LiquidBlob from "../components/LiquidBlob";

const PHONE_DISPLAY = "07 66 71 48 80";
const PHONE_LINK = "tel:+33766714880";
const WHATSAPP = `https://wa.me/33766714880?text=${encodeURIComponent(
  "Bonjour, je souhaite échanger sur un projet de transport."
)}`;

export default function CTA() {
  return (
    <section id="contact" className="relative py-24 lg:py-32 bg-gradient-to-br from-[#243040] via-[#161922] to-[#243040] overflow-hidden">
      <LiquidBlob variant="green" opacity={0.35} />

      {/* halo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#78b742]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-6 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#78b742]/20 border border-[#78b742]/40 backdrop-blur-sm mb-6"
        >
          <span className="text-2xl">🚀</span>
          <span className="text-sm font-bold tracking-wider uppercase text-[#a8d978]">
            Prêt à passer à la vitesse supérieure ?
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl md:text-7xl font-black tracking-tight leading-[0.95]"
        >
          Parlons de votre <br />
          <span className="bg-gradient-to-r from-[#78b742] to-[#a8d978] bg-clip-text text-transparent">
            prochain transport.
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 text-xl text-white/70 max-w-2xl mx-auto leading-relaxed"
        >
          Réponse sous <span className="text-[#78b742] font-bold">2 heures ouvrées</span>.
          Échangez avec un expert, sans engagement.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            href="/contact"
            className="group relative inline-flex items-center gap-3 px-8 py-5 rounded-full bg-[#78b742] text-[#161922] font-black text-lg shadow-2xl shadow-[#78b742]/40 hover:shadow-[#78b742]/60 transition-all overflow-hidden"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-[#a8d978] to-[#78b742] opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="relative">Prendre contact</span>
            <motion.span
              animate={{ x: [0, 6, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
              className="relative inline-flex"
            >
              <ArrowRight className="w-6 h-6" strokeWidth={2.5} />
            </motion.span>
          </Link>

          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-7 py-5 rounded-full bg-[#25D366] text-white font-black text-lg shadow-2xl shadow-[#25D366]/30 hover:shadow-[#25D366]/50 transition-all"
          >
            <MessageCircle className="w-6 h-6" />
            <span>WhatsApp direct</span>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-white/60"
        >
          <a
            href={PHONE_LINK}
            className="inline-flex items-center gap-2 hover:text-white transition-colors"
          >
            <Phone className="w-4 h-4 text-[#78b742]" />
            <span className="font-semibold">{PHONE_DISPLAY}</span>
          </a>
          <span className="hidden md:inline text-white/30">·</span>
          <span className="text-sm">Lun-Ven 8h-19h · Sam 8h-12h</span>
          <span className="hidden md:inline text-white/30">·</span>
          <span className="text-sm">Ris-Orangis · Île-de-France</span>
        </motion.div>
      </div>
    </section>
  );
}
