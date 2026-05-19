"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, Phone, ShieldCheck, Truck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import LiquidBlob from "../components/LiquidBlob";

const PHONE_DISPLAY = "07 66 71 48 80";
const PHONE_LINK = "tel:+33766714880";
const WHATSAPP = `https://wa.me/33766714880?text=${encodeURIComponent(
  "Bonjour, je souhaite échanger sur un projet de transport."
)}`;

export default function Hero() {
  return (
    <section className="relative isolate min-h-[92vh] flex items-center overflow-hidden bg-[#161922] text-white">
      {/* Liquid background */}
      <LiquidBlob variant="mix" opacity={0.45} />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Glow halo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-[#78b742]/10 rounded-full blur-3xl" />

      <div className="relative mx-auto w-full max-w-7xl px-6 py-20 lg:py-28 grid lg:grid-cols-12 gap-10 items-center">
        {/* Left side — text */}
        <div className="lg:col-span-7 z-10">
          {/* Eyebrow badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#78b742] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#78b742]" />
            </span>
            <span className="text-xs font-medium tracking-wider uppercase text-white/80">
              Commissionnaire de transport · Île-de-France
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-black leading-[0.95] tracking-tight"
          >
            Le transport,{" "}
            <span className="relative inline-block">
              <span className="relative z-10 bg-gradient-to-r from-[#78b742] to-[#a8d978] bg-clip-text text-transparent">
                réinventé
              </span>
              <motion.svg
                viewBox="0 0 300 12"
                className="absolute -bottom-2 left-0 w-full h-3"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2, delay: 0.8, ease: "easeInOut" }}
              >
                <motion.path
                  d="M 5 6 Q 75 0 150 6 T 295 6"
                  stroke="#78b742"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.2, delay: 0.8 }}
                />
              </motion.svg>
            </span>
            <br />
            <span className="text-white/90">par GAF.</span>
          </motion.h1>

          {/* Subhead */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-7 text-lg md:text-xl text-white/70 max-w-xl leading-relaxed"
          >
            Porte-caisses, tracteurs semi-remorques, remorques et pompes —
            une flotte premium et des chauffeurs experts au service des
            <span className="text-white font-medium"> plus grandes enseignes logistiques de France</span>.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link
              href="#contact"
              className="group relative inline-flex items-center gap-3 px-7 py-4 rounded-full bg-[#78b742] text-[#161922] font-bold text-base shadow-2xl shadow-[#78b742]/30 hover:shadow-[#78b742]/50 transition-all overflow-hidden"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-[#a8d978] to-[#78b742] opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative">Prendre contact</span>
              <motion.span
                className="relative inline-flex"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
              </motion.span>
            </Link>

            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 px-6 py-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold transition-all backdrop-blur-sm"
            >
              <MessageCircle className="w-5 h-5 text-[#25D366]" />
              <span>WhatsApp direct</span>
            </a>

            <a
              href={PHONE_LINK}
              className="hidden md:inline-flex items-center gap-2 text-white/60 hover:text-white text-sm font-medium transition-colors ml-2"
            >
              <Phone className="w-4 h-4" />
              {PHONE_DISPLAY}
            </a>
          </motion.div>

          {/* Trust micro-bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-12 flex flex-wrap items-center gap-6 text-sm text-white/60"
          >
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#78b742]" />
              <span>Certifié FNTR · Qualiopi</span>
            </div>
            <div className="hidden md:block w-px h-5 bg-white/15" />
            <div className="flex items-center gap-2">
              <Truck className="w-5 h-5 text-[#78b742]" />
              <span>15 ensembles routiers</span>
            </div>
            <div className="hidden md:block w-px h-5 bg-white/15" />
            <div className="flex items-center gap-2">
              <span className="text-[#78b742]">★★★★★</span>
              <span>DPD · DHL · Amazon · La Poste</span>
            </div>
          </motion.div>
        </div>

        {/* Right side — visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotateY: -15 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          className="lg:col-span-5 relative z-10"
          style={{ perspective: "1200px" }}
        >
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-gradient-to-br from-[#243040] to-[#161922]">
            {/* Replace src by one of the Midjourney images once dropped in public/images */}
            <Image
              src="/images/hero-truck.png"
              alt="Tracteur semi-remorque GAF"
              fill
              priority
              className="object-cover"
            />
            {/* Floating info card */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-5 left-5 right-5 rounded-2xl bg-white/95 backdrop-blur-xl text-[#161922] p-4 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-[#565969] uppercase tracking-wider font-semibold">
                    En direct
                  </p>
                  <p className="text-lg font-bold">15 véhicules en mission</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#78b742]/15">
                  <span className="text-2xl">🚛</span>
                </div>
              </div>
              <div className="mt-3 h-1.5 rounded-full bg-[#161922]/10 overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#78b742] to-[#a8d978]"
                  initial={{ width: "0%" }}
                  animate={{ width: "85%" }}
                  transition={{ duration: 1.5, delay: 1 }}
                />
              </div>
              <p className="mt-2 text-xs text-[#565969]">85% de la flotte mobilisée aujourd'hui</p>
            </motion.div>
          </div>

          {/* Floating emoji badges */}
          <motion.div
            animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-6 -left-6 w-16 h-16 rounded-2xl bg-[#78b742] flex items-center justify-center text-3xl shadow-xl shadow-[#78b742]/30"
          >
            ⚡
          </motion.div>
          <motion.div
            animate={{ y: [0, 10, 0], rotate: [0, -5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute -bottom-4 -right-4 w-16 h-16 rounded-2xl bg-white flex items-center justify-center text-3xl shadow-xl"
          >
            🇫🇷
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/40 text-xs font-medium tracking-widest uppercase flex flex-col items-center gap-2"
      >
        <span>Défiler</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-white/30"
        />
      </motion.div>
    </section>
  );
}
