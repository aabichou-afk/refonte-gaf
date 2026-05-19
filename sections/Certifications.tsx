"use client";

import { motion } from "framer-motion";
import { Award, GraduationCap, Leaf, Building2 } from "lucide-react";

const certs = [
  {
    Icon: Award,
    name: "FNTR",
    full: "Fédération Nationale des Transports Routiers",
    color: "#243040",
  },
  {
    Icon: GraduationCap,
    name: "Qualiopi",
    full: "Organisme de formation certifié Qualiopi",
    color: "#78b742",
  },
  {
    Icon: Leaf,
    name: "Objectif CO₂",
    full: "Engagement de réduction des émissions de CO₂",
    color: "#a8d978",
  },
  {
    Icon: Building2,
    name: "OPCO Mobilités",
    full: "Partenaire OPCO Mobilités — financement formation",
    color: "#3A4D6B",
  },
];

export default function Certifications() {
  return (
    <section className="relative py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-sm font-bold tracking-[0.2em] uppercase text-[#78b742]"
          >
            Labels & Certifications
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-3 text-3xl md:text-4xl font-black text-[#161922]"
          >
            Des engagements reconnus
          </motion.h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {certs.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6, rotate: -1 }}
              className="group relative p-6 rounded-2xl border-2 border-[#161922]/10 hover:border-[#78b742]/50 hover:shadow-xl transition-all bg-gradient-to-br from-white to-[#F7F8FA] overflow-hidden"
            >
              <div
                className="absolute -top-10 -right-10 w-28 h-28 rounded-full opacity-10 group-hover:opacity-20 transition-opacity"
                style={{ background: c.color }}
              />
              <div
                className="relative w-14 h-14 rounded-xl flex items-center justify-center mb-4"
                style={{ background: `${c.color}15`, color: c.color }}
              >
                <c.Icon className="w-7 h-7" strokeWidth={2} />
              </div>
              <h3 className="relative font-black text-lg text-[#161922]">{c.name}</h3>
              <p className="relative mt-2 text-sm text-[#565969] leading-snug">{c.full}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
