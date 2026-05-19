import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { brand } from "@/lib/content";

export function CTA({
  title = "Parlons de votre prochain plan de transport.",
  subtitle = "Notre exploitation est joignable 24h/24, 7j/7. Réponse sous 24h ouvrées pour toute demande de devis.",
  primaryLabel = "Demander un devis",
  primaryHref = "/contact",
}: {
  title?: string;
  subtitle?: string;
  primaryLabel?: string;
  primaryHref?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-ink-900 text-white">
      <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_20%_50%,#78b742_0,transparent_45%),radial-gradient(circle_at_80%_50%,#243040_0,transparent_50%)]" />
      <div className="container-wide relative py-20 md:py-24">
        <div className="max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-balance">
            {title}
          </h2>
          <p className="mt-5 text-base md:text-lg leading-relaxed text-white/70">
            {subtitle}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link href={primaryHref} className="btn-accent">
              {primaryLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={`tel:${brand.phone.replace(/\s+/g, "")}`}
              className="btn-light"
            >
              <Phone className="h-4 w-4" />
              {brand.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
