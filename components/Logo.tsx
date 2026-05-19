import { cn } from "@/lib/utils";

export function Logo({
  className,
  variant = "dark",
}: {
  className?: string;
  variant?: "dark" | "light";
}) {
  const bg = variant === "dark" ? "#243040" : "#FFFFFF";
  const fg = variant === "dark" ? "#FFFFFF" : "#243040";
  return (
    <svg
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="GAF — Groupe À Fret"
      className={cn("shrink-0", className)}
    >
      <rect width="64" height="64" rx="8" fill={bg} />
      {/* Accent corner */}
      <path d="M48 6 L58 6 L58 16 Z" fill="#78b742" />
      <text
        x="32"
        y="40"
        textAnchor="middle"
        fontFamily="Montserrat, system-ui, sans-serif"
        fontWeight="800"
        fontSize="22"
        letterSpacing="0.5"
        fill={fg}
      >
        GAF
      </text>
    </svg>
  );
}
