"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const PHONE_DISPLAY = "07 66 71 48 80";
const PHONE_LINK = "tel:+33766714880";

const navLinks = [
  { label: "Services",     href: "#services" },
  { label: "Flotte",       href: "#flotte" },
  { label: "Formations",   href: "/formations" },
  { label: "Recrutement",  href: "/rejoindre" },
  { label: "À propos",     href: "/a-propos" },
];

export default function Navbar() {
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 100], [0, 0.9]);
  const blur = useTransform(scrollY, [0, 100], [0, 20]);
  const [open, setOpen] = useState(false);

  return (
    <>
      <motion.header
        style={{
          backgroundColor: useTransform(bgOpacity, (o) => `rgba(22, 25, 34, ${o})`),
          backdropFilter: useTransform(blur, (b) => `blur(${b}px)`),
        }}
        className="fixed top-0 left-0 right-0 z-40 border-b border-transparent"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-12 h-12 rounded-xl bg-[#243040] flex items-center justify-center shadow-lg overflow-hidden">
              {/* fallback if /logo-gaf.svg is missing */}
              <span className="absolute inset-0 flex items-center justify-center text-white font-black text-lg tracking-tight">
                GAF
              </span>
              <Image
                src="/logo-gaf.svg"
                alt="GAF"
                fill
                className="object-contain p-2"
                onError={(e) => ((e.target as HTMLImageElement).style.display = "none")}
              />
            </div>
            <div className="hidden sm:flex flex-col leading-tight">
              <span className="text-white font-black text-base tracking-tight">Groupe À Fret</span>
              <span className="text-white/50 text-[10px] tracking-[0.2em] uppercase">
                Commissionnaire de transport
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="relative text-white/80 hover:text-white text-sm font-semibold transition-colors group"
              >
                {l.label}
                <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#78b742] group-hover:w-full transition-all" />
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <a
              href={PHONE_LINK}
              className="hidden md:inline-flex items-center gap-2 text-white/80 hover:text-white text-sm font-semibold transition-colors"
            >
              <Phone className="w-4 h-4 text-[#78b742]" />
              {PHONE_DISPLAY}
            </a>
            <Link
              href="#contact"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#78b742] hover:bg-[#a8d978] text-[#161922] font-bold text-sm transition-all shadow-lg shadow-[#78b742]/30 group"
            >
              Prendre contact
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden p-2 text-white"
              aria-label="Menu"
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed inset-x-0 top-[72px] z-30 bg-[#161922]/98 backdrop-blur-xl border-b border-white/10 lg:hidden"
        >
          <nav className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-2">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="px-4 py-3 rounded-xl text-white/85 hover:bg-white/5 font-semibold"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-4 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#78b742] text-[#161922] font-bold"
            >
              Prendre contact
              <ArrowRight className="w-5 h-5" />
            </Link>
          </nav>
        </motion.div>
      )}
    </>
  );
}
