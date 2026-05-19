"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

const PHONE = "33766714880"; // 07 66 71 48 80 — frère
const MESSAGE = "Bonjour, je souhaite obtenir des informations sur vos services de transport.";

export default function WhatsAppFloat() {
  const href = `https://wa.me/${PHONE}?text=${encodeURIComponent(MESSAGE)}`;

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Discuter sur WhatsApp"
      initial={{ opacity: 0, scale: 0, y: 60 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 200, damping: 16 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 group"
    >
      {/* Pulse rings */}
      <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-60 animate-ping" />
      <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-30 animate-ping [animation-delay:0.4s]" />

      <div className="relative flex items-center gap-3 bg-[#25D366] text-white pl-4 pr-5 py-3.5 rounded-full shadow-2xl shadow-[#25D366]/40 transition-all">
        <MessageCircle className="w-6 h-6" strokeWidth={2.2} />
        <span className="font-semibold text-sm hidden sm:inline-block whitespace-nowrap">
          WhatsApp
        </span>
      </div>

      {/* Tooltip */}
      <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-2 bg-[#243040] text-white text-xs font-medium rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
        On vous répond en moins de 5 min
        <span className="absolute left-full top-1/2 -translate-y-1/2 w-0 h-0 border-l-4 border-l-[#243040] border-y-4 border-y-transparent" />
      </div>
    </motion.a>
  );
}
