import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  breadcrumb,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  breadcrumb?: { label: string; href?: string }[];
}) {
  return (
    <section className="relative bg-navy-gradient text-white pt-32 pb-20 md:pt-40 md:pb-24 overflow-hidden">
      <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,.15)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.15)_1px,transparent_1px)] [background-size:48px_48px]" />
      <div className="container-wide relative">
        {breadcrumb && (
          <nav
            aria-label="Fil d'Ariane"
            className="flex items-center gap-1.5 text-xs text-white/55 mb-5"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-1 hover:text-accent"
            >
              <Home className="h-3 w-3" />
              Accueil
            </Link>
            {breadcrumb.map((b, i) => (
              <span key={i} className="flex items-center gap-1.5">
                <ChevronRight className="h-3 w-3" />
                {b.href ? (
                  <Link href={b.href} className="hover:text-accent">
                    {b.label}
                  </Link>
                ) : (
                  <span className="text-white/80">{b.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        {eyebrow && <div className="eyebrow text-accent">{eyebrow}</div>}
        <h1 className="mt-3 text-4xl md:text-6xl font-extrabold tracking-tight text-balance leading-[1.05]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-5 max-w-2xl text-base md:text-lg leading-relaxed text-white/70">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
