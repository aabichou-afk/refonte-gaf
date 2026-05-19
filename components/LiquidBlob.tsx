"use client";

import { motion } from "framer-motion";

/**
 * LiquidBlob — fond animé "liquid motion" en SVG
 * À placer dans les sections clés (hero, services, CTA)
 * pour donner le mouvement organique premium type Linear/Vercel.
 */

interface LiquidBlobProps {
  className?: string;
  variant?: "navy" | "green" | "mix";
  opacity?: number;
}

export default function LiquidBlob({
  className = "",
  variant = "mix",
  opacity = 0.55,
}: LiquidBlobProps) {
  const colors =
    variant === "navy"
      ? { a: "#243040", b: "#3A4D6B" }
      : variant === "green"
      ? { a: "#78b742", b: "#a8d978" }
      : { a: "#243040", b: "#78b742" };

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      <svg
        viewBox="0 0 800 600"
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="xMidYMid slice"
        style={{ opacity }}
      >
        <defs>
          <linearGradient id={`grad-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={colors.a} />
            <stop offset="100%" stopColor={colors.b} />
          </linearGradient>
          <filter id={`goo-${variant}`}>
            <feGaussianBlur in="SourceGraphic" stdDeviation="40" />
            <feColorMatrix
              type="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10"
            />
          </filter>
        </defs>

        <g filter={`url(#goo-${variant})`}>
          <motion.circle
            cx="200"
            cy="200"
            r="120"
            fill={`url(#grad-${variant})`}
            animate={{
              cx: [200, 280, 220, 200],
              cy: [200, 260, 180, 200],
              r: [120, 140, 115, 120],
            }}
            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.circle
            cx="600"
            cy="300"
            r="100"
            fill={`url(#grad-${variant})`}
            animate={{
              cx: [600, 540, 620, 600],
              cy: [300, 360, 280, 300],
              r: [100, 130, 95, 100],
            }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.circle
            cx="400"
            cy="450"
            r="90"
            fill={`url(#grad-${variant})`}
            animate={{
              cx: [400, 460, 380, 400],
              cy: [450, 400, 480, 450],
              r: [90, 110, 85, 90],
            }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          />
        </g>
      </svg>
    </div>
  );
}
