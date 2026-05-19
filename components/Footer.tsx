import Link from "next/link";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { brand, nav } from "@/lib/content";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-ink-900 text-white/80 mt-24">
      <div className="container-wide py-16 grid grid-cols-1 md:grid-cols-12 gap-10">
        {/* Brand col */}
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <Logo className="h-12 w-12" />
            <div>
              <div className="text-lg font-bold tracking-wide text-white">
                {brand.legalName}
              </div>
              <div className="text-xs uppercase tracking-wider2 text-white/50">
                Transport · Commission · Formation
              </div>
            </div>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-white/65 max-w-md">
            {brand.description}
          </p>
          <div className="mt-6 flex flex-wrap gap-2 text-xs uppercase tracking-wider2 text-white/60">
            {brand.kpis.map((k) => (
              <span
                key={k.label}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5"
              >
                <span className="font-bold text-white">{k.value}</span>
                <span>{k.label}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Sitemap */}
        <div className="md:col-span-3">
          <h4 className="text-sm font-semibold uppercase tracking-wider2 text-white">
            Navigation
          </h4>
          <ul className="mt-5 space-y-2.5 text-sm">
            {nav.flatMap((n) =>
              n.children
                ? [
                    { label: n.label, href: n.href },
                    ...n.children.map((c) => ({
                      label: "↳ " + c.label,
                      href: c.href,
                    })),
                  ]
                : [{ label: n.label, href: n.href }]
            ).map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-white/65 hover:text-accent transition"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="md:col-span-4">
          <h4 className="text-sm font-semibold uppercase tracking-wider2 text-white">
            Contact
          </h4>
          <ul className="mt-5 space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <Phone className="h-4 w-4 mt-0.5 text-accent" strokeWidth={2.2} />
              <a
                href={`tel:${brand.phone.replace(/\s+/g, "")}`}
                className="hover:text-accent"
              >
                {brand.phoneDisplay}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="h-4 w-4 mt-0.5 text-accent" strokeWidth={2.2} />
              <a href={`mailto:${brand.email}`} className="hover:text-accent">
                {brand.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin
                className="h-4 w-4 mt-0.5 text-accent"
                strokeWidth={2.2}
              />
              <span>
                {brand.address.line1}
                <br />
                {brand.address.zip} {brand.address.city}, {brand.address.country}
              </span>
            </li>
          </ul>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-accent transition"
          >
            Demander un devis
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-wide py-6 flex flex-col-reverse md:flex-row items-center justify-between gap-3 text-xs text-white/55">
          <p>
            © {new Date().getFullYear()} {brand.legalName}. Tous droits réservés.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link
              href="/mentions-legales"
              className="hover:text-white transition"
            >
              Mentions légales
            </Link>
            <Link
              href="/politique-de-confidentialite"
              className="hover:text-white transition"
            >
              Politique de confidentialité
            </Link>
            <Link
              href="/termes-et-conditions"
              className="hover:text-white transition"
            >
              Termes et conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
