"use client";

import { motion } from "framer-motion";
import Image from "next/image";

/**
 * VisualGallery — mosaïque de visuels Midjourney (style 3D illustratif).
 *
 * Place les images dans /public/images/ avec ces noms :
 *   mj-route-night.png       (route de nuit avec trainées lumineuses)
 *   mj-atelier-mecanique.png (atelier MAN avec ouvriers)
 *   mj-formation-3d.png      (formation classroom avec écran)
 *   mj-scania-blanc.png      (Scania blanc trois quarts)
 *   mj-tilt-shift-route.png  (route miniature tilt-shift)
 *   mj-chauffeur-portrait.png(portrait chauffeur cabine)
 *   mj-flotte-depot.png      (flotte alignée au dépôt)
 *   mj-detail-roue.png       (close-up de la roue)
 *   mj-formateur.png         (formateur de dos)
 *   mj-convoi-paysage.png    (convoi dans paysage vallonné)
 */

const tiles = [
  { src: "/images/mj-route-night.png",        cap: "Nos routes, 24h/24",        emoji: "✨", span: "md:col-span-2 md:row-span-2" },
  { src: "/images/mj-atelier-mecanique.png",  cap: "Notre atelier",              emoji: "🔧", span: "" },
  { src: "/images/mj-formation-3d.png",       cap: "Centre de formation",        emoji: "🎓", span: "" },
  { src: "/images/mj-flotte-depot.png",       cap: "Notre flotte au dépôt",      emoji: "🚛", span: "md:col-span-2" },
  { src: "/images/mj-chauffeur-portrait.png", cap: "Nos chauffeurs experts",     emoji: "👷", span: "" },
  { src: "/images/mj-convoi-paysage.png",     cap: "France entière",             emoji: "🇫🇷", span: "" },
  { src: "/images/mj-scania-blanc.png",       cap: "Flotte Euro 6 récente",      emoji: "⚡", span: "md:col-span-2" },
];

export default function VisualGallery() {
  return (
    <section className="relative py-24 lg:py-32 bg-[#161922] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mb-14">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-sm font-bold tracking-[0.2em] uppercase text-[#78b742]"
          >
            Plongez dans notre univers
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-3 text-4xl md:text-6xl font-black tracking-tight"
          >
            La logistique{" "}
            <span className="bg-gradient-to-r from-[#78b742] to-[#a8d978] bg-clip-text text-transparent">
              version GAF.
            </span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-3 md:gap-4">
          {tiles.map((t, i) => (
            <motion.div
              key={t.src}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              whileHover={{ scale: 1.02 }}
              className={`relative rounded-2xl overflow-hidden group cursor-pointer ${t.span}`}
            >
              <Image
                src={t.src}
                alt={t.cap}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#161922]/90 via-[#161922]/30 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                <p className="text-white font-bold text-lg drop-shadow-lg">{t.cap}</p>
                <span className="text-2xl">{t.emoji}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
