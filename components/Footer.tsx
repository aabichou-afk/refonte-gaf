"use client";

import { Linkedin, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const PHONE_DISPLAY = "07 66 71 48 80";
const PHONE_LINK = "tel:+33766714880";

const cols = [
  {
    title: "Services",
    links: [
      { label: "Porte-caisses",       href: "#services" },
      { label: "Tracteurs semi",      href: "#services" },
      { label: "Remorques",           href: "#services" },
      { label: "Citernes & pompes",   href: "#services" },
      { label: "Centre de formation", href: "/formations" },
    ],
  },
  {
    title: "L'entreprise",
    links: [
      { label: "À propos",      href: "/a-propos" },
      { label: "Nos chauffeurs",href: "/rejoindre" },
      { label: "Rejoignez-nous",href: "/rejoindre" },
      { label: "Engagements",   href: "/engagements" },
    ],
  },
  {
    title: "Ressources",
    links: [
      { label: "Mentions légales",    href: "/legal" },
      { label: "Politique cookies",   href: "/cookies" },
      { label: "RGPD",                href: "/rgpd" },
      { label: "Contact presse",      href: "#contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#0F1117] text-white pt-20 pb-10 overflow-hidden">
      {/* glow line top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#78b742]/50 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          {/* Brand block */}
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <div className="relative w-14 h-14 rounded-xl bg-[#243040] flex items-center justify-center shadow-lg overflow-hidden">
                <span className="absolute inset-0 flex items-center justify-center text-white font-black text-xl tracking-tight">
                  GAF
                </span>
                <Image
                  src="/logo-gaf.svg"
                  alt="GAF"
                  fill
                  className="object-contain p-2.5"
                  onError={(e) => ((e.target as HTMLImageElement).style.display = "none")}
                />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-white font-black text-lg">Groupe À Fret</span>
                <span className="text-white/50 text-[10px] tracking-[0.2em] uppercase">
                  Commissionnaire de transport
                </span>
              </div>
            </Link>
            <p className="mt-6 text-white/65 leading-relaxed max-w-md">
              Spécialiste du transport routier en Île-de-France. 15 ensembles routiers,
              20 collaborateurs, et la confiance des plus grands noms de la logistique.
            </p>

            <div className="mt-6 space-y-3 text-sm text-white/70">
              <a href={PHONE_LINK} className="flex items-center gap-3 hover:text-white">
                <span className="w-9 h-9 rounded-lg bg-[#78b742]/15 flex items-center justify-center">
                  <Phone className="w-4 h-4 text-[#78b742]" />
                </span>
                <span className="font-semibold">{PHONE_DISPLAY}</span>
              </a>
              <a href="mailto:contact@groupegaf.fr" className="flex items-center gap-3 hover:text-white">
                <span className="w-9 h-9 rounded-lg bg-[#78b742]/15 flex items-center justify-center">
                  <Mail className="w-4 h-4 text-[#78b742]" />
                </span>
                <span>contact@groupegaf.fr</span>
              </a>
              <div className="flex items-start gap-3">
                <span className="w-9 h-9 rounded-lg bg-[#78b742]/15 flex items-center justify-center mt-0.5">
                  <MapPin className="w-4 h-4 text-[#78b742]" />
                </span>
                <span>Ris-Orangis · Essonne · Île-de-France</span>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://www.linkedin.com/company/groupe-a-fret/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-11 h-11 rounded-xl bg-white/5 hover:bg-[#0A66C2] border border-white/10 hover:border-[#0A66C2] flex items-center justify-center transition-all group"
              >
                <Linkedin className="w-5 h-5 text-white/70 group-hover:text-white" />
              </a>
            </div>
          </div>

          {/* Nav columns */}
          <div className="lg:col-span-7 grid sm:grid-cols-3 gap-8">
            {cols.map((c) => (
              <div key={c.title}>
                <h3 className="text-white font-bold mb-5 text-sm tracking-wider uppercase">
                  {c.title}
                </h3>
                <ul className="space-y-3">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="text-white/65 hover:text-[#78b742] text-sm transition-colors inline-flex items-center gap-1.5 group"
                      >
                        <span className="w-0 group-hover:w-3 h-px bg-[#78b742] transition-all" />
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications strip */}
        <div className="py-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-xs text-white/50 font-semibold tracking-wider uppercase">
          <span>🏛️ FNTR</span>
          <span>🎓 Qualiopi</span>
          <span>🌱 Objectif CO₂</span>
          <span>🤝 OPCO Mobilités</span>
        </div>

        {/* Bottom */}
        <div className="pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <p>© {new Date().getFullYear()} Groupe À Fret — Tous droits réservés.</p>
          <p>Conçu avec passion en Île-de-France · SIRET XXX XXX XXX</p>
        </div>
      </div>
    </footer>
  );
}
